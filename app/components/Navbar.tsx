import { NavLink, Link, useLocation } from "react-router";
import { Search, X, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // ตรวจสอบว่าเป็นหน้า Home หรือไม่
  const isHomePage = location.pathname === "/";

  // จัดการการ Scroll เพื่อเปลี่ยนสี Navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ปิดเมนูเมื่อมีการเปลี่ยนหน้า
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // กำหนดสีพื้นหลัง: ถ้าอยู่หน้า Home และยังไม่ Scroll ให้โปร่งใส
  const navBg = isHomePage && !isScrolled ? "bg-transparent border-transparent" : "bg-white border-slate-100 shadow-sm";
  const textColor = isHomePage && !isScrolled ? "text-black" : "text-slate-900";
  const linkColor = isHomePage && !isScrolled ? "text-black hover:text-orange-600" : "text-slate-500 hover:text-slate-900";

  const navLinks = [
    { to: "/", label: "หน้าหลัก" },
    { to: "/blog", label: "บทความ" },
    { to: "/about", label: "รู้จัก แมนแชร์โปร" },
    { to: "/contact", label: "ติดต่อทีมงาน" },
  ];

  return (
    <motion.nav
      initial={false}
      animate={{
        backgroundColor: isHomePage && !isScrolled ? "rgba(255, 255, 255, 0)" : "rgba(255, 255, 255, 1)",
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${navBg}`}
      style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <NavLink to="/" className="flex-shrink-0 group relative z-50 flex items-center gap-3">
            <img 
              src="/favicon.png" 
              alt="Mansharepro Logo" 
              className="w-10 h-10 object-contain group-hover:rotate-12 transition-all duration-300"
            />
            <span className={`text-2xl font-black tracking-tighter transition-colors ${textColor}`}>
              แมนแชร์<span className="text-orange-500">โปร</span>
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-[14px] font-bold tracking-tight transition-all relative py-2 ${
                    isActive
                      ? "text-orange-500 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-orange-500"
                      : linkColor
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* Search Icon */}
            <Link
              to="/search"
              aria-label="ค้นหา"
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-all active:scale-95 ${
                isHomePage && !isScrolled ? "bg-slate-200 text-zinc-600 hover:bg-[#FF8A00]" : "bg-slate-100 text-slate-600 hover:bg-[#FF8A00] hover:text-white"
              }`}
            >
              <Search className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/search" className={`p-2 ${textColor}`}>
              <Search className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors relative z-50 ${textColor}`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-0 left-0 w-full h-screen bg-white z-40 pt-24 px-6 flex flex-col gap-4"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `text-2xl font-black block py-4 border-b border-slate-50 ${
                      isActive ? "text-orange-500" : "text-slate-900"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
            
           
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}