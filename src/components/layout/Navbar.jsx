import { useEffect, useMemo, useState } from "react";

const NAV_ITEMS = [
  { label: "Home", id: "hero" },
  { label: "Project", id: "platform" },
  { label: "Dashboards", id: "dashboards" },
  { label: "ML Systems", id: "ml-systems" },
  { label: "Contact", id: "contact" },
];

const NAVBAR_OFFSET = 104;

function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) {
      return undefined;
    }

    const visibleSections = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
            return;
          }

          visibleSections.delete(entry.target.id);
        });

        if (visibleSections.size === 0) {
          return;
        }

        const [nextActiveSection] = [...visibleSections.entries()].sort(
          (a, b) => b[1] - a[1],
        )[0];

        setActiveSection(nextActiveSection);
      },
      {
        root: null,
        rootMargin: `-${NAVBAR_OFFSET}px 0px -45% 0px`,
        threshold: [0.2, 0.35, 0.5, 0.65],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionIds]);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (!section) {
      return;
    }

    const top =
      section.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-white shadow-[0_2px_18px_rgba(15,23,42,0.08)]">
      <div className="mx-auto flex h-[92px] max-w-[1680px] items-center justify-between px-14">
        {/* BRAND */}
        <div>
          <h1 className="text-[20px] font-semibold tracking-[0.16em] text-[#007FAE]">
            VKS
          </h1>
        </div>

        {/* NAVIGATION */}
        <nav className="flex h-full items-center gap-9">
          {NAV_ITEMS.map((item) => (
            <button
              type="button"
              onClick={() => {
                scrollToSection(item.id);
              }}
              key={item.id}
              className={`group relative flex h-full items-center text-[18px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                activeSection === item.id
                  ? "text-[#007FAE]"
                  : "text-[#176B8F] hover:text-[#007FAE]"
              }`}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              {item.label}

              {/* UNDERLINE */}
              <span
                className={`absolute bottom-0 left-0 h-[4px] rounded-t-full bg-[#007FAE] transition-all duration-300 ${
                  activeSection === item.id
                    ? "w-full opacity-100"
                    : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                }`}
              />
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
