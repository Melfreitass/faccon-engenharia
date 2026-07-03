import styles from "./Diferenciais.module.css";

import { FaArrowRight } from "react-icons/fa";

import { diferenciais } from "../../../../data/diferenciais.js";

import CardDiferencial from "./components/CardDiferencial/CardDiferencial.jsx";

function Diferenciais() {
    return (
        <section
            className={styles.diferenciais}
            id="diferenciais"
        >
            <div className={`container ${styles.container}`}>

                <div className={styles.left}>

                    <span className={styles.badge}>
                        Diferenciais
                    </span>

                    <h2>
                        O que faz
                        <br />
                        a <span>diferença.</span>
                    </h2>

                    <p>
                        Mais do que construir, nós gerenciamos cada etapa da sua
                        obra com método, transparência e responsabilidade para
                        entregar resultados que superam expectativas.
                    </p>

                    <a
                        href="#contato"
                        className={styles.button}
                    >
                        <FaArrowRight />

                        Fale com a Faccon
                    </a>

                </div>

                <div className={styles.right}>

                    {diferenciais.map((item) => (
                        <CardDiferencial
                            key={item.id}
                            diferencial={item}
                        />
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Diferenciais;