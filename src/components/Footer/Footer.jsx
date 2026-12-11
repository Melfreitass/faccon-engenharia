
import styles from "./Footer.module.css";

import { Link } from "react-router-dom";
import { FaWhatsapp, FaArrowUp, FaArrowRight } from "react-icons/fa";

import { EMPRESA } from "../../constants/empresa.js";
import logo from "../../assets/logos/logoFaccon.png";

function Footer() {
    return (
        <footer className={styles.footer}>

            <div className={`container ${styles.container}`}>

                <div className={styles.content}>

                    {/* IDENTIDADE */}
                    <div className={styles.identidade}>
                        <Link to="/" className={styles.logo}>
                            <img src={logo} alt={EMPRESA.nome} />
                        </Link>

                        <p>
                            Gerenciamento de obras com planejamento,
                            controle e compromisso em cada etapa.
                        </p>
                    </div>

                    {/* NAVEGAÇÃO */}
                    <div className={styles.coluna}>
                        <h3>Navegação</h3>

                        <Link to="/">Início</Link>
                        <Link to="/#sobre">Sobre</Link>
                        <Link to="/#servicos">Serviços</Link>
                        <Link to="/obras">Obras</Link>
                        <Link to="/#contato">Contato</Link>
                    </div>

                    {/* CONTATO */}
                    <div className={styles.coluna}>
                        <h3>Fale com a Faccon</h3>

                        <a
                            href={`https://wa.me/${EMPRESA.whatsapp}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.whatsapp}
                        >
                            <FaWhatsapp />
                            WhatsApp
                            <FaArrowRight />
                        </a>
                    </div>

                </div>

                <div className={styles.bottom}>
                    <p>
                        © {new Date().getFullYear()} {EMPRESA.nome}.
                        Todos os direitos reservados.
                    </p>

                    <button
                        type="button"
                        className={styles.voltarTopo}
                        onClick={() => window.scrollTo({
                            top: 0,
                            behavior: "smooth"
                        })}
                    >
                        Voltar ao topo
                        <FaArrowUp />
                    </button>
                </div>

            </div>

        </footer>
    );
}

export default Footer;
