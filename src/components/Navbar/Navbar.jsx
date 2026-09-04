import { useState } from "react";

import styles from "./Navbar.module.css";

import { NavLink } from "react-router-dom";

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


    const fecharMenu = () => {
        setMenuAberto(false);
    };


    return (

        <header className={styles.header}>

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
                        className={({ isActive }) =>
                            isActive
                                ? `${styles.link} ${styles.active}`
                                : styles.link
                        }
                    >
                        Início
                    </NavLink>


                    <a
                        href="#sobre"
                        className={styles.link}
                    >
                        Sobre
                    </a>


                    <a
                        href="#servicos"
                        className={styles.link}
                    >
                        Serviços
                    </a>


                    <NavLink
                        to="/obras"
                        className={({ isActive }) =>
                            isActive
                                ? `${styles.link} ${styles.active}`
                                : styles.link
                        }
                    >
                        Obras
                    </NavLink>


                    <a
                        href="#contato"
                        className={styles.link}
                    >
                        Contato
                    </a>

                </nav>


                {/* AÇÕES */}

                <div className={styles.acoes}>

                    {/* BOTÃO DESKTOP */}

                    <a
                        href={`https://wa.me/${EMPRESA.whatsapp}`}
                        className={styles.botao}
                    >
                        <FaWhatsapp className={styles.icone} />

                        <span>
                            Fale com a Faccon
                        </span>

                        <FaArrowRight className={styles.seta} />
                    </a>


                    {/* BOTÃO MOBILE */}

                    <button
                        className={styles.menuButton}
                        onClick={() => setMenuAberto(!menuAberto)}
                        aria-label={
                            menuAberto
                                ? "Fechar menu"
                                : "Abrir menu"
                        }
                    >
                        {menuAberto
                            ? <FaTimes />
                            : <FaBars />
                        }
                    </button>

                </div>

            </div>


            {/* MENU MOBILE */}

            <div
                className={`${styles.menuMobile} ${
                    menuAberto
                        ? styles.menuAberto
                        : ""
                }`}
            >

                <nav>

                    <NavLink
                        to="/"
                        className={styles.mobileLink}
                        onClick={fecharMenu}
                    >
                        Início
                    </NavLink>


                    <a
                        href="/#sobre"
                        className={styles.mobileLink}
                        onClick={fecharMenu}
                    >
                        Sobre
                    </a>


                    <a
                        href="/#servicos"
                        className={styles.mobileLink}
                        onClick={fecharMenu}
                    >
                        Serviços
                    </a>


                    <NavLink
                        to="/obras"
                        className={styles.mobileLink}
                        onClick={fecharMenu}
                    >
                        Obras
                    </NavLink>


                    <a
                        href="/#contato"
                        className={styles.mobileLink}
                        onClick={fecharMenu}
                    >
                        Contato
                    </a>


                    <a
                        href={`https://wa.me/${EMPRESA.whatsapp}`}
                        className={styles.mobileCta}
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