import styles from "./Navbar.module.css";
import { NavLink } from "react-router-dom";
import { EMPRESA } from "../../constants/empresa.js";
import logo from "../../assets/logos/logoFaccon.png";
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";

function Navbar() {
    return (
        <header className={styles.header}>
            <div className={`container ${styles.container}`}>

                <NavLink to="/" className={styles.logo}>
                    <img src={logo} alt="Faccon Engenharia" />
                </NavLink>

                <nav className={styles.nav}>

                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? `${styles.link} ${styles.active}` : styles.link
                        }
                    >
                        Início
                    </NavLink>

                    <a href="#sobre" className={styles.link}>
                        Sobre
                    </a>

                    <a href="#servicos" className={styles.link}>
                        Serviços
                    </a>

                    <NavLink
                        to="/obras"
                        className={({ isActive }) =>
                            isActive ? `${styles.link} ${styles.active}` : styles.link
                        }
                    >
                        Obras
                    </NavLink>

                    <a href="#contato" className={styles.link}>
                        Contato
                    </a>

                </nav>

                <div className={styles.acoes}>
                    <a
                        href={`https://wa.me/${EMPRESA.whatsapp}`}
                        className={styles.botao}
                    >
                        <FaWhatsapp className={styles.icone}/>
                        <span>Fale com a Faccon</span>
                        <FaArrowRight className={styles.seta}/>
                    </a>
                </div>

            </div>
        </header>
    );
}

export default Navbar;