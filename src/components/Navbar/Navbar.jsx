
import { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

import styles from "./Navbar.module.css";

import { EMPRESA } from "../../constants/empresa.js";
import logo from "../../assets/logos/logoFaccon.png";

import {
    FaWhatsapp,
    FaArrowRight,
    FaBars,
    FaTimes
} from "react-icons/fa";

function Navbar() {
    const [menuAberto, setMenuAberto] = useState(false);

    const { pathname, hash } = useLocation();
    const navigate = useNavigate();

    const paginaInicial = pathname === "/";

    const fecharMenu = () => {
        setMenuAberto(false);
    };

    // Navegação para as seções da Home
    const irParaSecao = (secao) => {
        fecharMenu();

        if (pathname !== "/") {
            navigate(`/#${secao}`);
        } else {
            navigate(`/#${secao}`);
        }
    };

    // Depois de chegar à Home, rola até a seção solicitada
    useEffect(() => {
        if (pathname === "/" && hash) {
            const secao = hash.replace("#", "");

            const rolarParaSecao = () => {
                const elemento = document.getElementById(secao);

                if (elemento) {
                    elemento.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            };

            const timeout = setTimeout(rolarParaSecao, 150);

            return () => clearTimeout(timeout);
        }
    }, [pathname, hash]);

    // Controle do fundo do cabeçalho
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const verificarScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        verificarScroll();

        window.addEventListener("scroll", verificarScroll);

        return () => {
            window.removeEventListener("scroll", verificarScroll);
        };
    }, []);

    const headerComFundo =
        scrolled || menuAberto || !paginaInicial;

    const classeHeader = `
        ${styles.header}
        ${headerComFundo ? styles.headerScrolled : ""}
    `;

    return (
        <header className={classeHeader}>

            <div className={`container ${styles.container}`}>

                {/* LOGO */}

                <NavLink
                    to="/"
                    className={styles.logo}
                    onClick={fecharMenu}
                >
                    <img
                        src={logo}
                        alt="Faccon Engenharia"
                    />
                </NavLink>

                {/* MENU DESKTOP */}

                <nav className={styles.nav}>

                    <NavLink
                        to="/"
                        end
                        onClick={fecharMenu}
                        className={({ isActive }) =>
                            isActive
                                ? `${styles.link} ${styles.active}`
                                : styles.link
                        }
                    >
                        Início
                    </NavLink>

                    <button
                        type="button"
                        className={styles.link}
                        onClick={() => irParaSecao("sobre")}
                    >
                        Sobre
                    </button>

                    <button
                        type="button"
                        className={styles.link}
                        onClick={() => irParaSecao("servicos")}
                    >
                        Serviços
                    </button>

                    <NavLink
                        to="/obras"
                        onClick={fecharMenu}
                        className={({ isActive }) =>
                            isActive
                                ? `${styles.link} ${styles.active}`
                                : styles.link
                        }
                    >
                        Obras
                    </NavLink>

                    <button
                        type="button"
                        className={styles.link}
                        onClick={() => irParaSecao("contato")}
                    >
                        Contato
                    </button>

                </nav>

                {/* AÇÕES */}

                <div className={styles.acoes}>

                    <a
                        href={`https://wa.me/${EMPRESA.whatsapp}`}
                        className={styles.botao}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaWhatsapp className={styles.icone} />
                        <span>Fale com a Faccon</span>
                        <FaArrowRight className={styles.seta} />
                    </a>

                    {/* BOTÃO MOBILE */}

                    <button
                        type="button"
                        className={styles.menuButton}
                        onClick={() => setMenuAberto(!menuAberto)}
                        aria-label={
                            menuAberto
                                ? "Fechar menu"
                                : "Abrir menu"
                        }
                        aria-expanded={menuAberto}
                    >
                        {menuAberto ? <FaTimes /> : <FaBars />}
                    </button>

                </div>

            </div>

            {/* MENU MOBILE */}

            <div
                className={`${styles.menuMobile} ${
                    menuAberto ? styles.menuAberto : ""
                }`}
            >
                <nav>

                    <NavLink
                        to="/"
                        end
                        className={styles.mobileLink}
                        onClick={fecharMenu}
                    >
                        Início
                    </NavLink>

                    <button
                        type="button"
                        className={styles.mobileLink}
                        onClick={() => irParaSecao("sobre")}
                    >
                        Sobre
                    </button>

                    <button
                        type="button"
                        className={styles.mobileLink}
                        onClick={() => irParaSecao("servicos")}
                    >
                        Serviços
                    </button>

                    <NavLink
                        to="/obras"
                        className={styles.mobileLink}
                        onClick={fecharMenu}
                    >
                        Obras
                    </NavLink>

                    <button
                        type="button"
                        className={styles.mobileLink}
                        onClick={() => irParaSecao("contato")}
                    >
                        Contato
                    </button>

                    <a
                        href={`https://wa.me/${EMPRESA.whatsapp}`}
                        className={styles.mobileCta}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={fecharMenu}
                    >
                        <FaWhatsapp />
                        Fale com a Faccon
                        <FaArrowRight />
                    </a>

                </nav>
            </div>

        </header>
    );
}

export default Navbar;


