import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IMAGES } from "../../assets/images/images";
import { gsap } from "gsap";
import { Menu, X } from "lucide-react";
import SearchBar from "./Searchbar";
import { CustomDropdown } from "../re_usables/Dropdown";
import { getMenuItems } from "../../constants/menu-items";
import { useAppSelector } from "../../redux/hooks/hook";
const NavBar = () => {
  const navRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const navigate = useNavigate();
  const menuItems = getMenuItems(navigate);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    timeline.fromTo(
      navRef.current,
      {
        y: -100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.3,
      }
    );
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      const mobileMenuItems = document.querySelectorAll(".mobile-menu-item");
      gsap.fromTo(
        mobileMenuItems,
        {
          x: -20,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        }
      );
    }
  }, [isMenuOpen]);
  return (
    <nav
      className={`fixed w-screen z-50 transition-all duration-300  ${
        isScrolled
          ? "bg-gradient-to-b from-[#86a8e7] via-[#86a8e7] to-[#b8c9d2] "
          : "bg-transparent "
      }`}
    >
      <div ref={navRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        <div className="flex justify-between h-18 mt-2 mb-2 items-center">
          <div className="flex-shrink-0">
            <Link className="flex flex-col items-center" to="/">
              <img
                src={IMAGES.ExpertEase_Logo}
                alt=""
                className="w-20 bg-transparent"
              />{" "}
              <p className="font-extrabold text-lg menu-item bg-gradient-to-r from-[#0b45b1] via-[#3b70d3] to-green-600 bg-clip-text text-transparent">
                ExpertEase
              </p>
            </Link>
          </div>
          <div className="hidden md:flex space-x-8">
            {["Home", "About"].map((item) => (
              <Link
                key={item}
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="menu-item text-lg text-foreground hover:text-primary  hover:scale-110 transition-colors duration-300 font-medium"
              >
                {item}
              </Link>
            ))}
            <SearchBar />
          </div>

          <div className="hidden md:flex space-x-4">
            {isAuthenticated ? (
              <CustomDropdown
                label={
                  <div className="flex items-center rounded-full gap-2">
                    <img
                      src="https://static.vecteezy.com/system/resources/previews/003/715/527/non_2x/picture-profile-icon-male-icon-human-or-people-sign-and-symbol-vector.jpg"
                      alt="profile"
                      className="w-10 h-10 rounded-full"
                    />
                  </div>
                }
                items={menuItems}
              />
            ) : (
              <Link
                to="/login"
                className="menu-item bg-primary text-black   font-semibold py-2 px-4 rounded transition-all duration-300  transform hover:scale-105"
              >
                Login
              </Link>
            )}

            <div className="menu-item bg-transparent"></div>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-foreground hover:text-primary transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}
      >
        <div className="px-4 pt-2 pb-3 space-y-3 bg-card">
          {["Home", "Pricing", "Contact", "About"].map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="mobile-menu-item block px-3 py-2 text-foreground hover:text-primary hover:bg-muted  rounded-md transition-colors duration-300"
            >
              {item}
            </Link>
          ))}

          {!isAuthenticated ? (
            <Link
              to="/login"
              className="mobile-menu-item  block px-3 py-2 text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors duration-300"
            >
              Login
            </Link>
          ) : (
            <Link
              to="/logout"
              className="mobile-menu-item  block px-3 py-2 text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors duration-300"
            >
              Logout
            </Link>
          )}

          <div className="mobile-menu-item px-3 py-2"></div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
