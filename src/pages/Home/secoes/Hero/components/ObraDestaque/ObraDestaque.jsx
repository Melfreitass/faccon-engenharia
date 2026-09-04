import styles from "./ObraDestaque.module.css";
import { NavLink } from "react-router-dom";
import { FaArrowRight, FaMapMarkerAlt } from "react-icons/fa";
import { OBRAS } from "../../../../../../data/obras";

function ObraDestaque() {

    const obra = OBRAS.find(item => item.destaque);

    return (

        <NavLink
            to={`/obras/${obra.slug}`}
            className={styles.card}
        >

            <div className={styles.imagemContainer}>

                <img
                    src={obra.imagem}
                    alt={obra.nome}
                    className={styles.imagem}
                />

                <span
                    className={`${styles.status} ${
                        obra.status === "concluida"
                            ? styles.concluida
                            : styles.andamento
                    }`}
                >
                    {obra.status === "concluida"
                        ? "Concluída"
                        : "Em andamento"}
                </span>

            </div>

            <div className={styles.informacoes}>

                <span className={styles.cliente}>
                    {obra.cliente}
                </span>

                <h3>

                    {obra.nome}

                    <br />

                </h3>

                <div className={styles.localizacao}>

                    <FaMapMarkerAlt />

                    <p>{obra.cidade}</p>

                </div>

                <span className={styles.link}>

                    Ver projeto

                    <FaArrowRight />

                </span>

            </div>

        </NavLink>

    );

}

export default ObraDestaque;