
import styles from "./ObrasDestaque.module.css";

import {
    FaMapMarkerAlt,
    FaArrowRight
} from "react-icons/fa";

import { Link } from "react-router-dom";

import { OBRAS } from "../../../../data/obras";

function ObrasDestaque() {

    const obrasDestaque = OBRAS
        .filter((obra) => obra.destaque)
        .slice(0, 3);

    return (
        <section className={styles.obras} id="obras">

            <div className={`container ${styles.container}`}>

                {/* CABEÇALHO */}

                <div className={styles.header}>

                    <div className={styles.tituloArea}>

                        <span className={styles.eyebrow}>
                            PORTFÓLIO FACCON
                        </span>

                        <h2>
                            Obras <span>realizadas.</span>
                        </h2>

                        <p>
                            Conheça alguns dos projetos executados
                            pela Faccon Engenharia.
                        </p>

                    </div>

                    <Link
                        to="/obras"
                        className={styles.verTodas}
                    >
                        Ver todas as obras
                        <FaArrowRight />
                    </Link>

                </div>


                {/* OBRAS */}

                <div className={styles.lista}>

                    {obrasDestaque.map((obra) => (

                        <article
                            className={styles.card}
                            key={obra.slug}
                        >

                            {/* IMAGEM */}

                            <div className={styles.imagem}>

                                {obra.imagem ? (
                                    <img
                                        src={obra.imagem}
                                        alt={obra.nome}
                                        loading="lazy"
                                    />
                                ) : (
                                    <div className={styles.semImagem}>
                                        Imagem em breve
                                    </div>
                                )}

                            </div>


                            {/* INFORMAÇÕES */}

                            <div className={styles.info}>

                                <span className={styles.empresa}>
                                    {obra.tipo}
                                </span>

                                <h3>
                                    {obra.nome}
                                </h3>

                                <span className={styles.localizacao}>
                                    <FaMapMarkerAlt />
                                    {obra.cidade} • {obra.estado}
                                </span>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default ObrasDestaque;
