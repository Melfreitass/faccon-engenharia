
import styles from "./Obras.module.css";

import { FaMapMarkerAlt, FaBuilding } from "react-icons/fa";

import { OBRAS } from "../../data/obras";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer"

function Obras() {
    return (
        <main className={styles.paginaObras}>

            <Navbar />

            {/* BANNER */}
            <section className={styles.banner}>
                <div className={`container ${styles.bannerContainer}`}>
                    <span className={styles.eyebrow}>
                        PORTFÓLIO FACCON
                    </span>

                    <h1>
                        Nossas <span>obras.</span>
                    </h1>

                    <p>
                        Conheça alguns dos projetos executados pela
                        Faccon Engenharia.
                    </p>
                </div>
            </section>

            {/* LISTA DE OBRAS */}
            <section className={styles.portfolio}>
                <div className={`container ${styles.container}`}>

                    <div className={styles.cabecalho}>
                        <div>
                            <span className={styles.subtitulo}>
                                NOSSO PORTFÓLIO
                            </span>

                            <h2>
                                Projetos que <span>construímos.</span>
                            </h2>
                        </div>

                        <p>
                            Cada obra representa nosso compromisso com
                            planejamento, qualidade e execução.
                        </p>
                    </div>

                    <div className={styles.lista}>
                        {OBRAS.map((obra) => (
                            <article
                                className={styles.card}
                                key={obra.slug}
                            >
                                <div className={styles.imagem}>
                                    {obra.imagem ? (
                                        <img
                                            src={obra.imagem}
                                            alt={obra.nome}
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className={styles.placeholder}>
                                            <FaBuilding />
                                            <span>Imagem em breve</span>
                                        </div>
                                    )}
                                </div>

                                <div className={styles.info}>
                                    <span className={styles.empresa}>
                                        {obra.empresa}
                                    </span>

                                    <h3>{obra.nome}</h3>

                                    <span className={styles.localizacao}>
                                        <FaMapMarkerAlt />
                                        {obra.cidade} - {obra.estado}
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>

                </div>
            </section>

            <Footer/>
        </main>
    );
}

export default Obras;
