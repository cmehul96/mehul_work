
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
        className={`pointer-events-auto px-2 py-1 transition-all duration-300 ease-in-out border-black bg-white`}
        style={{
          borderWidth: theme.pixelBorderWidth,
          borderStyle: 'solid',
          boxShadow: isScrolled ? theme.pixelShadowMd : theme.pixelShadowSm,
          transform: isScrolled ? 'translateY(0)' : 'translateY(-4px)',
        }}
      >
        <div className="flex items-center gap-1">
          <div className="flex items-center px-4 mr-2 border-r-4 border-black">
            <a
              href="#home"
              className="text-base font-black tracking-tighter transition-colors duration-200 uppercase"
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
                  className="px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all duration-200 ease-in-out border-2 border-transparent hover:border-black hover:text-white hover:bg-[var(--hover-bg)]"
                  style={{
                    color: isActive ? 'white' : 'black',
                    backgroundColor: isActive ? 'black' : 'transparent',
                    '--hover-bg': theme.secondary,
                  } as any}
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
              className="p-2 border-2 border-transparent hover:border-black hover:bg-[#4285F4] hover:text-white transition-all"
              style={{ color: 'black' }}
              aria-label="Toggle theme"
            >
              {themeMode === 'light' ? <MoonIcon className="h-4 w-4" /> : <SunIcon className="h-4 w-4" />}
            </button>
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 transition-colors border-2 border-black ml-1"
                style={{ color: 'black' }}
              >
                <svg className="h-5 w-5" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-2 bg-white border-4 border-black p-4 flex flex-col gap-2" style={{ boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)' }}>
            {navItems.map((item) => {
              const isActive = item.href === `#${activeSectionId}`;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className="px-4 py-3 text-xs font-black uppercase tracking-widest border-2 border-black"
                  style={{
                    color: isActive ? 'white' : 'black',
                    backgroundColor: isActive ? 'black' : 'white',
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
        )}
      </nav>
    </div>
  );
};

export default Navbar;
