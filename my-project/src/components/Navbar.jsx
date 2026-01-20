import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useClerk, UserButton } from "@clerk/clerk-react";

/* ---------------- ICON ---------------- */
const BookingsIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

/* ---------------- NAVBAR ---------------- */
const Navbar = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Hotels", path: "/rooms" },
    { name: "Experiences", path: "/" },
    { name: "About", path: "/" },
  ];

  const { openSignIn, user } = useClerk();
  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /* ---------------- SCROLL LOGIC ---------------- */
  useEffect(() => {
    if (location.pathname !== "/") {
      setIsScrolled(true);
      return;
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  /* ---------------- LOGO ---------------- */
  const logoSrc =
    isScrolled || location.pathname !== "/"
      ? assets.logoDark 
      : assets.logo;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500
        ${
          isScrolled
            ? "bg-white/80 backdrop-blur-lg shadow-md py-3 text-gray-700"
            : "py-5 text-white"
        }
      `}
    >
      <div className="flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32">
        {/* ---------------- LOGO ---------------- */}
        <Link to="/">
          <img src={logoSrc} alt="Logo" className="h-8 transition-all" />
        </Link>

        {/* ---------------- DESKTOP NAV ---------------- */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link, i) => (
            <Link key={i} to={link.path} className="group flex flex-col">
              {link.name}
              <span
                className={`h-0.5 w-0 group-hover:w-full transition-all duration-300 ${
                  isScrolled ? "bg-gray-700" : "bg-white"
                }`}
              />
            </Link>
          ))}

          {user && (
            <button
              onClick={() => navigate("/owner")}
              className={`border px-4 py-1 text-sm rounded-full transition ${
                isScrolled
                  ? "border-black text-black"
                  : "border-white text-white"
              }`}
            >
              Dashboard
            </button>
          )}
        </div>

        {/* ---------------- DESKTOP RIGHT ---------------- */}
        <div className="hidden md:flex items-center gap-4">
          <img
            src={assets.searchIcon}
            alt="Search"
            className={`h-6 cursor-pointer transition ${
              isScrolled ? "invert" : ""
            }`}
          />

          {user ? (
            <UserButton>
              <UserButton.MenuItems>
                <UserButton.Action
                  label="My Bookings"
                  labelIcon={BookingsIcon}
                  onClick={() => navigate("/my-bookings")}
                />
              </UserButton.MenuItems>
            </UserButton>
          ) : (
            <button
              onClick={openSignIn}
              className={`px-8 py-2 rounded-full transition ${
                isScrolled
                  ? "bg-black text-white"
                  : "bg-white text-black"
              }`}
            >
              Login
            </button>
          )}
        </div>

        {/* ---------------- MOBILE BUTTON ---------------- */}
        <div className="md:hidden flex items-center gap-4">
          {user && <UserButton />}
          <img
            src={assets.menuIcon}
            alt="Menu"
            onClick={() => setIsMenuOpen(true)}
            className={`h-6 w-6 cursor-pointer ${
              isScrolled ? "invert" : ""
            }`}
          />
        </div>
      </div>

      {/* ---------------- MOBILE MENU ---------------- */}
      <div
        className={`fixed inset-0 bg-white flex flex-col items-center justify-center gap-6
          transition-transform duration-500 md:hidden
          ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <button
          className="absolute top-4 right-4 text-3xl"
          onClick={() => setIsMenuOpen(false)}
        >
          ✕
        </button>

        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            onClick={() => setIsMenuOpen(false)}
            className="text-lg"
          >
            {link.name}
          </Link>
        ))}

        {user ? (
          <button
            onClick={() => navigate("/owner")}
            className="border px-4 py-2 rounded-full"
          >
            Dashboard
          </button>
        ) : (
          <button
            onClick={openSignIn}
            className="bg-black text-white px-8 py-2 rounded-full"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
