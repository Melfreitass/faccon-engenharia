import styles from "./CardDiferencial.module.css";

import { FaArrowUp } from "react-icons/fa6";

function CardDiferencial({ diferencial }) {

    const Icone = diferencial.icone;

    return (

        <article className={styles.card}>

            <div className={styles.top}>

                <div className={styles.icon}>

                    <Icone />

                </div>

                <FaArrowUp className={styles.arrow} />

            </div>

            <h3>{diferencial.titulo}</h3>

            <p>{diferencial.descricao}</p>

        </article>

    );
}

export default CardDiferencial;