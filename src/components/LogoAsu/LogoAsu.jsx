import logoAsu from '../../assets/logoAsu/logo_Asu.png';

export default function LogoAsu() {
    return (
        <a
            className="header-logo"
            href="https://asu.ru"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Официальный сайт Алтайского государственного университета"
        >
            <img
                className="header-logo__img"
                src={logoAsu}
                alt="Логотип АлтГУ"
            />
            <span className="header-logo__text">
                Алтайский<br />
                государственный<br />
                университет
            </span>
        </a>
    );
}
