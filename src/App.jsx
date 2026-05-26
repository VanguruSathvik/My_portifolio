import Navbar from "./components/layout/Navbar"
import HeroSection from "./sections/HeroSection"
import FlagshipSection from "./sections/FlagshipSection"
import DashboardGallery from "./sections/DashboardGallery"
import MLSystemsSection from "./sections/MLSystemsSection"
import ContactSection from "./sections/ContactSection"
import executiveDashboardData from "./data/executiveDashboardData"

console.log(executiveDashboardData)
function App() {
  return (
    <div className="overflow-hidden bg-[#050816] text-white">
      <Navbar />
      <HeroSection />
      <FlagshipSection />
      <DashboardGallery />
      <MLSystemsSection />
      <ContactSection />
    </div>
  )
}

export default App