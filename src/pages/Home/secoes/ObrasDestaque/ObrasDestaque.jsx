import styles from "./ObrasDestaque.module.css";

import {
    FaMapMarkerAlt,
    FaArrowRight,
    FaBuilding
} from "react-icons/fa";

import { OBRAS } from "../../../../data/obras";

function ObrasDestaque() {

    const obrasDestaque = OBRAS.filter((obra) => obra.destaque);

    return (
        <section className={styles.obras} id="obras">

            <div className={`container ${styles.container}`}>

                {/* CABEÇALHO */}
                <div className={styles.header}>

                    <div>
                        <span className={styles.eyebrow}>
                            OBRAS EM DESTAQUE
                        </span>

                        <h2>
                            Obras <span>realizadas</span>
                        </h2>

                        <p>
                            Conheça alguns dos projetos executados pela
                            Faccon Engenharia.
                        </p>
                    </div>

                    <a
                        href="/obras"
                        className={styles.verTodas}
                    >
                        Ver todas as obras
                        <FaArrowRight />
                    </a>

                </div>


                {/* GRID DE OBRAS */}
                <div className={styles.grid}>

                    {obrasDestaque.map((obra) => (

                        <article
                            className={styles.card}
                            key={obra.id}
                        >

                            {/* IMAGEM */}
                            <div className={styles.imagem}>

                                <img
                                    src={obra.imagem}
                                    alt={obra.nome}
                                />

                            </div>


                            {/* INFORMAÇÕES */}
                            <div className={styles.info}>

                                <h3>
                                    {obra.nome}
                                </h3>


                                <div className={styles.detalhes}>

                                    <span>
                                        <FaMapMarkerAlt />
                                        {obra.cidade} • {obra.estado}
                                    </span>

                                    <span>
                                        <FaBuilding />
                                        {obra.tipo}
                                    </span>

                                </div>


                                {/* VER PROJETO */}
                                <a
                                    href={`/obras/${obra.id}`}
                                    className={styles.verProjeto}
                                >
                                    <span>
                                        Ver projeto
                                    </span>

                                    <FaArrowRight />

                                </a>

                            </div>

                        </article>

                    ))}

                </div>


                {/* BOTÃO FINAL */}
                <a
                    href="/obras"
                    className={styles.botaoObras}
                >
                    Ver todas as obras
                    <FaArrowRight />
                </a>

            </div>

        </section>
    );
}

export default ObrasDestaque;