"""
Creates a realistic traffic forecasting dataset, trains ARIMA, XGBoost, and LSTM models,
and exports clean CSV files for Tableau/portfolio dashboards.

Outputs:
- src/data/traffic_forecasting_data.csv
- src/data/traffic_model_predictions.csv
- src/data/traffic_model_metrics.csv
- src/data/traffic_congestion_heatmap.csv
"""

from pathlib import Path
import warnings

warnings.filterwarnings("ignore")

import numpy as np
import pandas as pd
from sklearn.metrics import mean_absolute_error, mean_squared_error
from sklearn.preprocessing import MinMaxScaler

# Optional models
try:
    from statsmodels.tsa.arima.model import ARIMA
except Exception:
    ARIMA = None

try:
    from xgboost import XGBRegressor
except Exception:
    XGBRegressor = None

try:
    import tensorflow as tf
    from tensorflow.keras.models import Sequential
    from tensorflow.keras.layers import LSTM, Dense
except Exception:
    tf = None
    Sequential = None
    LSTM = None
    Dense = None


RANDOM_SEED = 42
np.random.seed(RANDOM_SEED)

BASE_DIR = Path(__file__).resolve().parents[1]
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)


def generate_traffic_data():
    """
    Generates realistic hourly smart-city traffic data with:
    - morning/evening rush hour spikes
    - weekend traffic reduction
    - weather impact
    - congestion levels
    - average speed changes
    """

    timestamps = pd.date_range(
        start="2025-01-01",
        periods=24 * 120,
        freq="h"
    )

    df = pd.DataFrame({"timestamp": timestamps})
    df["hour"] = df["timestamp"].dt.hour
    df["day_of_week"] = df["timestamp"].dt.dayofweek
    df["is_weekend"] = df["day_of_week"].isin([5, 6]).astype(int)

    # Weather simulation
    df["temperature"] = (
        55
        + 18 * np.sin(2 * np.pi * np.arange(len(df)) / (24 * 60))
        + np.random.normal(0, 5, len(df))
    ).round(2)

    df["rainfall"] = np.random.choice(
        [0, 0, 0, 0.05, 0.1, 0.25, 0.5, 1.0],
        size=len(df),
        p=[0.55, 0.15, 0.10, 0.08, 0.05, 0.04, 0.02, 0.01]
    )

    # Rush hour patterns
    morning_rush = np.exp(-0.5 * ((df["hour"] - 8) / 2) ** 2) * 750
    evening_rush = np.exp(-0.5 * ((df["hour"] - 17) / 2.5) ** 2) * 900
    midday_load = np.exp(-0.5 * ((df["hour"] - 13) / 4) ** 2) * 250

    base_volume = 850
    weekend_discount = np.where(df["is_weekend"] == 1, -350, 0)
    rain_impact = df["rainfall"] * 180
    noise = np.random.normal(0, 90, len(df))

    df["traffic_volume"] = (
        base_volume
        + morning_rush
        + evening_rush
        + midday_load
        + weekend_discount
        + rain_impact
        + noise
    ).clip(lower=250).round().astype(int)

    df["avg_speed"] = (
        72
        - (df["traffic_volume"] / 55)
        - (df["rainfall"] * 6)
        + np.random.normal(0, 3, len(df))
    ).clip(lower=15, upper=75).round(2)

    df["congestion_level"] = pd.cut(
        df["traffic_volume"],
        bins=[0, 900, 1300, 1700, 10000],
        labels=["Low", "Moderate", "High", "Severe"]
    )

    return df


def add_forecasting_features(df):
    """
    Adds lag and rolling features for machine learning models.
    These features help XGBoost learn recent traffic patterns.
    """

    df = df.copy()

    for lag in [1, 2, 3, 6, 12, 24]:
        df[f"traffic_lag_{lag}"] = df["traffic_volume"].shift(lag)

    df["rolling_mean_3h"] = df["traffic_volume"].shift(1).rolling(3).mean()
    df["rolling_mean_6h"] = df["traffic_volume"].shift(1).rolling(6).mean()
    df["rolling_mean_24h"] = df["traffic_volume"].shift(1).rolling(24).mean()
    df["rolling_std_6h"] = df["traffic_volume"].shift(1).rolling(6).std()

    df = df.dropna().reset_index(drop=True)

    return df


def calculate_metrics(actual, predicted, model_name):
    """
    Calculates model performance metrics for dashboard comparison.
    """

    rmse = np.sqrt(mean_squared_error(actual, predicted))
    mae = mean_absolute_error(actual, predicted)
    mape = np.mean(np.abs((actual - predicted) / actual)) * 100

    return {
        "model": model_name,
        "rmse": round(rmse, 2),
        "mae": round(mae, 2),
        "mape": round(mape, 2)
    }


def train_arima(train_series, test_series):
    """
    Trains a simple ARIMA baseline model.
    ARIMA is used as the classical statistical forecasting benchmark.
    """

    if ARIMA is None:
        return np.repeat(train_series.iloc[-1], len(test_series))

    model = ARIMA(train_series, order=(3, 1, 2))
    fitted_model = model.fit()
    predictions = fitted_model.forecast(steps=len(test_series))

    return np.array(predictions)


def train_xgboost(train_df, test_df, feature_cols):
    """
    Trains XGBoost using engineered lag, rolling, weather, and calendar features.
    This is the main feature-based ML benchmark.
    """

    if XGBRegressor is None:
        return np.repeat(train_df["traffic_volume"].mean(), len(test_df))

    model = XGBRegressor(
        n_estimators=250,
        learning_rate=0.05,
        max_depth=4,
        subsample=0.9,
        colsample_bytree=0.9,
        random_state=RANDOM_SEED,
        objective="reg:squarederror"
    )

    model.fit(train_df[feature_cols], train_df["traffic_volume"])

    return model.predict(test_df[feature_cols])


def create_lstm_sequences(values, window_size=24):
    """
    Converts one-dimensional time-series values into LSTM sequences.
    Each input sequence uses the previous 24 hours to predict the next hour.
    """

    X, y = [], []

    for i in range(window_size, len(values)):
        X.append(values[i - window_size:i])
        y.append(values[i])

    return np.array(X), np.array(y)


def train_lstm(train_series, test_series):
    """
    Trains a lightweight LSTM model for sequence-based deep learning forecasting.
    """

    if tf is None:
        return np.repeat(train_series.iloc[-1], len(test_series))

    scaler = MinMaxScaler()

    full_series = pd.concat([train_series, test_series]).values.reshape(-1, 1)
    scaled_full = scaler.fit_transform(full_series)

    train_size = len(train_series)
    window_size = 24

    X_all, y_all = create_lstm_sequences(scaled_full, window_size)

    X_train = X_all[:train_size - window_size]
    y_train = y_all[:train_size - window_size]
    X_test = X_all[train_size - window_size:]
    y_test = y_all[train_size - window_size:]

    model = Sequential([
        LSTM(32, activation="tanh", input_shape=(window_size, 1)),
        Dense(16, activation="relu"),
        Dense(1)
    ])

    model.compile(optimizer="adam", loss="mse")

    model.fit(
        X_train,
        y_train,
        epochs=8,
        batch_size=32,
        verbose=0
    )

    predictions_scaled = model.predict(X_test, verbose=0)
    predictions = scaler.inverse_transform(predictions_scaled).flatten()

    return predictions[:len(test_series)]


def main():
    print("Generating traffic data...")

    raw_df = generate_traffic_data()
    model_df = add_forecasting_features(raw_df)

    split_index = int(len(model_df) * 0.8)
    train_df = model_df.iloc[:split_index].copy()
    test_df = model_df.iloc[split_index:].copy()

    feature_cols = [
        "hour",
        "day_of_week",
        "is_weekend",
        "temperature",
        "rainfall",
        "traffic_lag_1",
        "traffic_lag_2",
        "traffic_lag_3",
        "traffic_lag_6",
        "traffic_lag_12",
        "traffic_lag_24",
        "rolling_mean_3h",
        "rolling_mean_6h",
        "rolling_mean_24h",
        "rolling_std_6h"
    ]

    actual = test_df["traffic_volume"].values

    print("Training ARIMA...")
    arima_pred = train_arima(
        train_df["traffic_volume"],
        test_df["traffic_volume"]
    )

    print("Training XGBoost...")
    xgb_pred = train_xgboost(train_df, test_df, feature_cols)

    print("Training LSTM...")
    lstm_pred = train_lstm(
        train_df["traffic_volume"],
        test_df["traffic_volume"]
    )

    prediction_df = pd.DataFrame({
        "timestamp": test_df["timestamp"].values,
        "actual_traffic_volume": actual,
        "arima_prediction": np.round(arima_pred, 2),
        "xgboost_prediction": np.round(xgb_pred, 2),
        "lstm_prediction": np.round(lstm_pred, 2),
        "avg_speed": test_df["avg_speed"].values,
        "congestion_level": test_df["congestion_level"].values,
        "hour": test_df["hour"].values,
        "day_of_week": test_df["day_of_week"].values,
        "is_weekend": test_df["is_weekend"].values,
        "temperature": test_df["temperature"].values,
        "rainfall": test_df["rainfall"].values
    })

    metrics = [
        calculate_metrics(actual, arima_pred, "ARIMA"),
        calculate_metrics(actual, xgb_pred, "XGBoost"),
        calculate_metrics(actual, lstm_pred, "LSTM")
    ]

    metrics_df = pd.DataFrame(metrics)

    heatmap_df = raw_df.copy()
    heatmap_df["date"] = heatmap_df["timestamp"].dt.date
    heatmap_df = heatmap_df.groupby(
        ["date", "hour"], as_index=False
    ).agg(
        traffic_volume=("traffic_volume", "mean"),
        avg_speed=("avg_speed", "mean"),
        rainfall=("rainfall", "mean")
    )

    heatmap_df["traffic_volume"] = heatmap_df["traffic_volume"].round(2)
    heatmap_df["avg_speed"] = heatmap_df["avg_speed"].round(2)
    heatmap_df["rainfall"] = heatmap_df["rainfall"].round(2)

    raw_df.to_csv(DATA_DIR / "traffic_forecasting_data.csv", index=False)
    prediction_df.to_csv(DATA_DIR / "traffic_model_predictions.csv", index=False)
    metrics_df.to_csv(DATA_DIR / "traffic_model_metrics.csv", index=False)
    heatmap_df.to_csv(DATA_DIR / "traffic_congestion_heatmap.csv", index=False)

    print("\nDone. Files created:")
    print(DATA_DIR / "traffic_forecasting_data.csv")
    print(DATA_DIR / "traffic_model_predictions.csv")
    print(DATA_DIR / "traffic_model_metrics.csv")
    print(DATA_DIR / "traffic_congestion_heatmap.csv")
    print("\nModel metrics:")
    print(metrics_df)


if __name__ == "__main__":
    main()