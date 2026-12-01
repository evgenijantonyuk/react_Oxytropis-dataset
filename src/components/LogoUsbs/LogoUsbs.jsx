import logoUsbs from '../../assets/logoUsbs/logo-usbs-new.png';

export default function LogoUsbs() {
    return (
        <a
            className="header-logo header-logo--reverse"
            href="http://asu.ru"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Официальный сайт Южно-Сибирского ботанического сада"
        >
            <span className="header-logo__text header-logo__text--right">
                Южно-Сибирский<br />
                ботанический<br />
                сад
            </span>
            <img
                className="header-logo__img"
                src={logoUsbs}
                alt="Логотип ЮСБС"
            />
        </a>
    );
}
