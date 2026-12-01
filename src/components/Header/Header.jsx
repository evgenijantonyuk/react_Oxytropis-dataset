import LogoAsu from '../LogoAsu/LogoAsu.jsx';
import LogoUsbs from '../LogoUsbs/LogoUsbs.jsx';
import HerbLogo from '../HerbLogo/HerbLogo.jsx';
import './Header.css';

export default function Header() {
    return (
        <header className="header">
            <div className="header__container">
                <div className="header__logos">
                    <LogoAsu />
                    <HerbLogo />
                    <LogoUsbs />
                </div>
            </div>
        </header>
    );
}
