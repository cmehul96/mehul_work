
import React, { useState, useEffect } from 'react';
import { NavItem, ThemeMode } from '../types';
import { ProjectThemeColors } from '../theme';
import { SunIcon, MoonIcon } from '../constants'; // Import theme switcher icons

interface NavbarProps {
  navItems: NavItem[];
  theme: ProjectThemeColors;
  onLogoClick: () => void;
  onNavItemClick: (targetId: string) => void;
  themeMode: ThemeMode;
  toggleThemeMode: () => void;
  activeSectionId: string; // Added prop for active section
}

const Navbar: React.FC<NavbarProps> = ({ navItems, theme, onLogoClick, onNavItemClick, themeMode, toggleThemeMode, activeSectionId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navBackgroundColor = isScrolled ? theme.glassBg : 'transparent';
  const navTextColor = isScrolled ? theme.glassTextPrimary : theme.onBackground;
  const logoTextColor = theme.primary;
  const navBorderColor = isScrolled ? theme.glassBorder : 'transparent';
  const hoverTextColor = theme.primary;
  // Opacity '99' is ~0.6, '66' is ~0.4
  const hoverBgColor = isScrolled ? `${theme.primaryContainer}99` : `${theme.primaryContainer}66`; 
  // Opacity '4D' is ~0.3 for active background
  const activeBgColor = `${theme.primaryContainer}4D`; 


  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <nav
        className={`pointer-events-auto px-2 py-2 rounded-full transition-all duration-300 ease-in-out border shadow-2xl`}
        style={{
          backgroundColor: theme.glassBg,
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderColor: theme.glassBorder,
          boxShadow: isScrolled ? theme.shadows.xl : theme.shadows.md,
          transform: isScrolled ? 'scale(0.98)' : 'scale(1)',
        }}
      >
        <div className="flex items-center gap-1">
          <div className="flex items-center px-4 mr-2 border-r border-slate-200 dark:border-slate-800">
            <a
              href="#home"
              className="text-sm font-bold tracking-tight transition-colors duration-200"
              style={{ color: theme.primary }}
              onClick={(e) => {
                e.preventDefault();
                onLogoClick();
                setIsOpen(false);
              }}
            >
              Mehul.
            </a>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = item.href === `#${activeSectionId}`;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ease-in-out"
                  style={{
                    color: isActive ? theme.primary : navTextColor,
                    backgroundColor: isActive ? activeBgColor : 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = hoverTextColor;
                      e.currentTarget.style.backgroundColor = hoverBgColor;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = navTextColor;
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavItemClick(item.href);
                    setIsOpen(false);
                  }}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleThemeMode}
              className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors"
              style={{ color: navTextColor }}
              aria-label="Toggle theme"
            >
              {themeMode === 'light' ? <MoonIcon className="h-4 w-4" /> : <SunIcon className="h-4 w-4" />}
            </button>
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full transition-colors"
                style={{ color: navTextColor }}
              >
                <svg className="h-5 w-5" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
