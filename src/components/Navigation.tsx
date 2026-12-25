import { useEffect, useState, useRef } from 'react';
import { Moon, Sun, Menu, X, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import OptionWheel from './OptionWheel';

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {}
  if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

export default function Navigation() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [showWheel, setShowWheel] = useState(false);
  const lastScrollY = useRef(0);
  const scrollStopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHoveringWheelRef = useRef(false);
  const isNavigatingRef = useRef(false);
  const { t, i18n } = useTranslation();

  const currentLang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      localStorage.setItem('theme', nextTheme);
    } catch {}
  };

  // Automatically sync with device system theme if user has not manually overridden
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleDeviceThemeChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('theme')) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mediaQuery.addEventListener('change', handleDeviceThemeChange);
    return () => mediaQuery.removeEventListener('change', handleDeviceThemeChange);
  }, []);

  useEffect(() => {
    const sections = ['experiences', 'projects', 'skills', 'faq', 'reach-out'];
    
    const handleScroll = () => {
      if (mobileMenuOpen) return;

      const currentScrollY = window.scrollY;

      // Update active section only when not in programmatic navigation
      if (!isNavigatingRef.current) {
        const scrollPosition = currentScrollY + 200;
        // Empty while the hero is on screen
        setActiveSection(sections.find((id) => {
          const el = document.getElementById(id);
          return el && scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.offsetHeight;
        }) ?? '');
      }

      // Hide header on slide down, show on slide up or at top
      if (currentScrollY <= 60) {
        setHeaderVisible(true);
        setShowWheel(false);
        if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
      } else {
        const delta = currentScrollY - lastScrollY.current;

        // User is scrolling -> show wheel
        setShowWheel(true);

        if (delta > 6 && currentScrollY > 80) {
          setHeaderVisible(false);
        } else if (delta < -10) {
          setHeaderVisible(true);
        }

        // Auto-hide wheel when user stops scrolling
        if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
        scrollStopTimerRef.current = setTimeout(() => {
          if (!isHoveringWheelRef.current && !isNavigatingRef.current) {
            setShowWheel(false);
          }
        }, 1300);
      }

      lastScrollY.current = currentScrollY;
    };

    let scrollRafId = 0;
    const onScroll = () => {
      if (scrollRafId) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = 0;
        handleScroll();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
      if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { label: t('nav.experiences'), href: '/#experiences', id: 'experiences' },
    { label: t('nav.projects'), href: '/#projects', id: 'projects' },
    { label: t('nav.skills'), href: '/#skills', id: 'skills' },
    { label: t('nav.faq'), href: '/#faq', id: 'faq' },
    { label: t('nav.contact'), href: '/#reach-out', id: 'reach-out' },
  ];

  const themeLabel = theme === 'dark' ? t('nav.theme_light') : t('nav.theme_dark');

  const activeIndex = navItems.findIndex(item => item.id === activeSection);
  const selectedWheelIndex = activeIndex >= 0 ? activeIndex : 0;

  const scrollToSectionTarget = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      isNavigatingRef.current = true;
      setHeaderVisible(false);
      
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });

      if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
      scrollStopTimerRef.current = setTimeout(() => {
        isNavigatingRef.current = false;
        if (!isHoveringWheelRef.current) {
          setShowWheel(false);
        }
      }, 850);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.replace('/#', '');
    // On the 404 page the section isn't there: let the link load the home page
    if (!document.getElementById(targetId)) return;
    e.preventDefault();
    scrollToSectionTarget(targetId);
  };

  const handleWheelChange = (index: number) => {
    const targetItem = navItems[index];
    if (targetItem) {
      setActiveSection(targetItem.id);
      scrollToSectionTarget(targetItem.id);
    }
  };

  return (
    <>
      <nav aria-label={t('nav.main')} className={`nav-header ${headerVisible ? '' : 'header-hidden'}`}>
      <a 
        href="/"
        className="nav-logo"
        onClick={(e) => {
          if (!document.getElementById('hero')) return;
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        MOHAMED AZIL
      </a>
      
      <div id="nav-links" className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={(e) => handleNavClick(e, item.href)}
            aria-current={activeSection === item.id ? 'true' : undefined}
            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
          >
            {item.label}
          </a>
        ))}
        <button onClick={toggleTheme} className="theme-toggle cursor-target" data-cursor-label="Theme" aria-label={themeLabel} title={themeLabel}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        {/* Language Option Switcher: EN / FR segmented pill */}
        <div className="lang-switcher-pill" role="group" aria-label={t('nav.language')}>
          <Languages size={14} className="lang-icon" aria-hidden="true" />
          <button
            type="button"
            className={`lang-pill-btn ${currentLang === 'en' ? 'active' : ''}`}
            onClick={() => i18n.changeLanguage('en')}
            aria-pressed={currentLang === 'en'}
            title="English"
          >
            EN
          </button>
          <span className="lang-pill-divider" aria-hidden="true">·</span>
          <button
            type="button"
            className={`lang-pill-btn ${currentLang === 'fr' ? 'active' : ''}`}
            onClick={() => i18n.changeLanguage('fr')}
            aria-pressed={currentLang === 'fr'}
            title="Français"
          >
            FR
          </button>
        </div>
      </div>

      <div className="mobile-nav-controls">
        <button onClick={toggleTheme} className="theme-toggle cursor-target" data-cursor-label="Theme" aria-label={themeLabel} title={themeLabel}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <div className="lang-switcher-pill" role="group" aria-label={t('nav.language')}>
          <button
            type="button"
            className={`lang-pill-btn ${currentLang === 'en' ? 'active' : ''}`}
            onClick={() => i18n.changeLanguage('en')}
            aria-pressed={currentLang === 'en'}
          >
            EN
          </button>
          <span className="lang-pill-divider" aria-hidden="true">·</span>
          <button
            type="button"
            className={`lang-pill-btn ${currentLang === 'fr' ? 'active' : ''}`}
            onClick={() => i18n.changeLanguage('fr')}
            aria-pressed={currentLang === 'fr'}
          >
            FR
          </button>
        </div>
        <button 
          className="mobile-nav-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? t('nav.menu_close') : t('nav.menu_open')}
          aria-expanded={mobileMenuOpen}
          aria-controls="nav-links"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>

    {/* Floating side navigation wheel (shown only when user scrolls down) */}
    {showWheel && (
      <div 
        className="floating-wheel-nav visible"
        onMouseEnter={() => {
          isHoveringWheelRef.current = true;
          setShowWheel(true);
          if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
        }}
        onMouseLeave={() => {
          isHoveringWheelRef.current = false;
          scrollStopTimerRef.current = setTimeout(() => {
            setShowWheel(false);
          }, 1300);
        }}
      >
        <OptionWheel
          items={navItems.map(item => item.label)}
          selected={selectedWheelIndex}
          side="right"
          fontSize={1.05}
          spacing={1.4}
          curve={0.5}
          tilt={4}
          blur={0}
          fade={0.18}
          minOpacity={0.55}
          smoothing={180}
          inset={24}
          loop={false}
          draggable={true}
          textColor={theme === 'dark' ? 'rgba(255, 255, 255, 0.75)' : 'rgba(15, 23, 42, 0.75)'}
          activeColor={theme === 'dark' ? '#ffffff' : '#0a0a0a'}
          onChange={(index) => handleWheelChange(index)}
        />
      </div>
    )}
  </>
);
}
