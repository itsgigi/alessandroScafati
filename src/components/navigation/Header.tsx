import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const mainLinks = [
    { to: "/casting", label: "Casting" },
    { to: "/showreel", label: "Showreel" },
    { to: "/curriculum", label: "Curriculum" },
    { to: "/book", label: "Book" },
    { to: "/press", label: "Press" },
    { to: "/coming-soon", label: "Coming soon" },
    { to: "/contatti", label: "Contatti" },
];

const eventsLink = { to: "/eventi", label: "Eventi" };

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-[0.95rem] font-lato font-medium tracking-wide transition-colors duration-200 hover:text-gold-light
     after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:bg-gold-light
     after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)]
     ${isActive ? "text-gold-light after:scale-x-100" : "text-gold after:scale-x-0 hover:after:scale-x-100"}`;

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { pathname } = useLocation();

    // Chiude il menu mobile a ogni cambio pagina
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    const allLinks = [...mainLinks, eventsLink];

  return (
    <header className="absolute top-0 left-0 right-0 z-50 lg:py-4">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <nav
                aria-label="Navigazione principale"
                className="relative flex items-center justify-between h-16 px-3 bg-primary/55 backdrop-blur-md border border-gold/25 rounded-lg lg:shadow-lg lg:shadow-black/30 lg:px-8 mt-4"
            >
                <div className="flex-shrink-0">
                    <Link to="/" aria-label="Alessandro Scafati — Home" className="flex relative">
                        <div className="absolute inset-0 p-3 rounded-full -z-10" style={{
                            background: 'radial-gradient(circle, rgba(194, 132, 64, 0.8) 50%, rgba(194, 132, 64, 0.6) 50%, rgba(194, 132, 64, 0.4) 80%, rgba(194, 132, 64, 0.1) 100%)',
                            filter: 'blur(7px)',
                            transform: 'scale(1)'
                        }}></div>
                        <img className="relative w-auto h-12 lg:h-12 color-gold z-10" src="/firmaAle.svg" alt="" />
                    </Link>
                </div>

                <button
                    type="button"
                    className="inline-flex p-2 ml-5 text-gold transition-colors duration-200 rounded-md lg:hidden hover:bg-gold/10 hover:text-gold-light"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-label={isOpen ? "Chiudi menu" : "Apri menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                >
                    <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        {isOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M6 6l12 12M18 6L6 18" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M4 6h16M4 12h16m-7 6h7" />
                        )}
                    </svg>
                </button>

                <div className="hidden ml-10 lg:flex lg:items-center lg:mr-auto lg:space-x-10">
                    {mainLinks.map((link) => (
                        <NavLink key={link.to} to={link.to} className={desktopLinkClass}>
                            {link.label}
                        </NavLink>
                    ))}
                </div>

                <div className="hidden lg:flex lg:items-center">
                    <NavLink
                        to={eventsLink.to}
                        className={({ isActive }) =>
                            `px-4 py-1.5 rounded-md border font-lato text-[0.95rem] font-medium tracking-wide transition-colors duration-200 ${
                                isActive
                                    ? "border-gold bg-gold text-primary"
                                    : "border-gold/40 text-gold hover:border-gold hover:text-gold-light"
                            }`
                        }
                    >
                        {eventsLink.label}
                    </NavLink>
                </div>
            </nav>

            <nav
                id="mobile-menu"
                aria-label="Navigazione mobile"
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`flex flex-col mt-2 space-y-1 lg:hidden bg-primary/95 backdrop-blur-md border border-gold/25 rounded-lg font-lato transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top overflow-hidden ${
                    isOpen
                        ? 'opacity-100 translate-y-0 max-h-[32rem] py-4'
                        : 'opacity-0 -translate-y-2 max-h-0 py-0 border-transparent'
            }`}>
                {allLinks.map((link, idx) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) =>
                            `py-2.5 text-base font-medium tracking-wide w-[80%] mx-auto transition-all duration-300 ${
                                idx < allLinks.length - 1 ? 'border-b border-gold/15' : ''
                            } ${isActive ? 'text-gold-light' : 'text-gold'} ${
                                isOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                            }`
                        }
                        style={{ transitionDelay: isOpen ? `${50 + idx * 40}ms` : '0ms' }}
                    >
                        {link.label}
                    </NavLink>
                ))}
            </nav>
        </div>
    </header>
  )
}

export default Header
