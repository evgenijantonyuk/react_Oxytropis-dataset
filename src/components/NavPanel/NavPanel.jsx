import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './NavPanel.css';

const NAV_ITEMS = [
    { path: '/', label: 'Главная' },
    { path: '/morphology', label: 'Морфология растений' },
    { path: '/key', label: 'Ключ для определения видов' },
    { path: '/species-list', label: 'Конспект видов' },
    { path: '/afterword', label: 'Заключение' },
    { path: '/literature', label: 'Литература' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);

    // Блокируем скролл основной страницы, когда открыто мобильное меню
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <nav className="navbar" aria-label="Основная навигация">
            <div className="navbar-container">
                <button
                    type="button"
                    className={`navbar-toggle ${isOpen ? 'open' : ''}`}
                    onClick={toggleMenu}
                    aria-expanded={isOpen}
                    aria-controls="primary-navigation"
                    aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
                >
                    <span className="bar" />
                    <span className="bar" />
                    <span className="bar" />
                </button>

                <ul
                    id="primary-navigation"
                    className={`navbar-links ${isOpen ? 'active' : ''}`}
                >
                    {NAV_ITEMS.map(({ path, label }) => (
                        <li key={path} className="navbar-item">
                            <NavLink
                                to={path}
                                end={path === '/'}
                                className={({ isActive }) =>
                                    `navbar-link ${isActive ? 'active' : ''}`
                                }
                                onClick={closeMenu}
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
