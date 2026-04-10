import { NavLink, Outlet } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { HiHome, HiLightBulb, HiPlayCircle, HiChartBar, HiSparkles } from 'react-icons/hi2';
import { IoLanguage } from 'react-icons/io5';
import { useState } from 'react';

export default function Layout() {
    const { t, lang, changeLang } = useLanguage();
    const [langOpen, setLangOpen] = useState(false);

    const navItems = [
        { path: '/', icon: <HiHome />, label: t('nav_home') },
        { path: '/tips', icon: <HiLightBulb />, label: t('nav_tips') },
        { path: '/videos', icon: <HiPlayCircle />, label: t('nav_videos') },
        { path: '/tracker', icon: <HiChartBar />, label: t('nav_tracker') },
        { path: '/recommendations', icon: <HiSparkles />, label: t('nav_recommendations') },
    ];

    const languages = [
        { code: 'en', label: t('lang_english') },
        { code: 'te', label: t('lang_telugu') },
        { code: 'hi', label: t('lang_hindi') },
    ];

    return (
        <div className="app-layout">
            {/* Header */}
            <header className="app-header">
                <div className="header-left">
                    <div className="app-logo">
                        <span className="logo-icon">⚡</span>
                        <div>
                            <h1 className="logo-text">{t('app_name')}</h1>
                            <p className="logo-tagline">{t('app_tagline')}</p>
                        </div>
                    </div>
                </div>
                <div className="header-right">
                    <div className="lang-switcher">
                        <button className="lang-btn" onClick={() => setLangOpen(!langOpen)} aria-label="Switch language">
                            <IoLanguage />
                            <span>{languages.find(l => l.code === lang)?.label}</span>
                        </button>
                        {langOpen && (
                            <div className="lang-dropdown">
                                {languages.map(l => (
                                    <button
                                        key={l.code}
                                        className={`lang-option ${lang === l.code ? 'active' : ''}`}
                                        onClick={() => { changeLang(l.code); setLangOpen(false); }}
                                    >
                                        {l.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Desktop Sidebar */}
            <aside className="sidebar">
                <nav className="sidebar-nav">
                    {navItems.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                        >
                            <span className="sidebar-icon">{item.icon}</span>
                            <span className="sidebar-label">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                <Outlet />
            </main>

            {/* Mobile Bottom Navigation */}
            <nav className="bottom-nav">
                {navItems.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
                    >
                        <span className="bottom-nav-icon">{item.icon}</span>
                        <span className="bottom-nav-label">{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </div>
    );
}
