import { Link } from 'react-router-dom';
import herbLogo from '../../assets/herb-logo/herbarium_altg_altb.png';

export default function HerbLogo() {
    return (
        <Link
            to="/"
            className="header-logo header-logo--herb"
            aria-label="На главную — Гербарий АлтГУ (ALTB)"
            title="Гербарий Алтайского государственного университета (ALTB)"
        >
            <img
                className="header-logo__img header-logo__img--round"
                src={herbLogo}
                alt="Гербарий АлтГУ (ALTB)"
            />
        </Link>
    );
}
