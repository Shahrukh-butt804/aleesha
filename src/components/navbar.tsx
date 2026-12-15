import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#77aee9]";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Main"
        className={`pointer-events-auto relative flex w-full items-center justify-between gap-3 rounded-full border border-[#5b8bcc]/14 bg-[#06162b]/95 py-2 pl-5 pr-2 backdrop-blur-[14px] backdrop-saturate-150 transition-[max-width,box-shadow] duration-500 motion-reduce:transition-none md:gap-6 md:pl-6 ${
          scrolled
            ? "md:max-w-190 shadow-[0_12px_32px_-14px_rgba(35,18,59,0.35)]"
            : "md:max-w-240"
        }`}
      >
        <NavLink
          to="/"
          end
          onClick={close}
          className={`text-[0.95rem] font-extrabold tracking-[0.22em] text-[#6f96bf] no-underline ${focusRing}`}
        >
          ALEESHA
        </NavLink>

        <div
          id="nav-links"
          className={`absolute left-0 right-0 top-[calc(100%+8px)] flex flex-col items-stretch gap-1 rounded-[28px] border border-[#23123b]/10 bg-white/90 p-2.5 shadow-[0_18px_40px_-16px_rgba(35,18,59,0.4)] backdrop-blur-[14px] transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none md:static md:visible md:translate-y-0 md:flex-row md:items-center md:gap-1 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:opacity-100 md:shadow-none md:backdrop-blur-none md:pointer-events-auto ${
            open
              ? "visible translate-y-0 opacity-100"
              : "pointer-events-none invisible -translate-y-2 opacity-0"
          }`}
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={close}
              className={({ isActive }) =>
                `rounded-full px-4.5 py-3.5 text-[1.05rem] font-semibold no-underline transition-colors duration-200 motion-reduce:transition-none md:px-4 md:py-2 md:text-[0.95rem] ${focusRing} ${
                  isActive
                    ? "bg-[#0b2a4d] text-[#91b9e7]"
                    : "text-[#7894b1] hover:bg-[#5b8bcc]/10 hover:text-[#a9cbea]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <NavLink
          to="/contact"
          onClick={close}
          className={`ml-auto whitespace-nowrap rounded-full bg-[#2777c5] bg-[linear-gradient(#15518f,#15518f)] bg-size-[0%_100%] bg-no-repeat px-4 py-2.5 text-[0.95rem] font-semibold text-white no-underline transition-[background-size] duration-300 hover:bg-size-[100%_100%] motion-reduce:transition-none md:ml-0 md:px-5.5 md:py-3 ${focusRing}`}
        >
          Let’s talk
        </NavLink>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className={`relative h-11 w-11 shrink-0 rounded-full bg-[#23123b]/[0.07] md:hidden ${focusRing}`}
        >
          <span
            className={`absolute left-3.25 h-0.5 w-4.5 rounded-sm bg-[#87acd1] transition-transform duration-200 motion-reduce:transition-none ${
              open ? "top-5.25 rotate-45" : "top-4.25"
            }`}
          />
          <span
            className={`absolute left-3.25 h-0.5 w-4.5 rounded-sm bg-[#87acd1] transition-transform duration-200 motion-reduce:transition-none ${
              open ? "top-5.25 -rotate-45" : "top-4.25"
            }`}
          />
        </button>
      </nav>
    </header>
  );
}
