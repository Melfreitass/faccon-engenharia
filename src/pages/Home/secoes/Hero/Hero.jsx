import styles from "./Hero.module.css";

import heroImage from "../../../../assets/images/hero/hero.png";

import { FaArrowRight } from "react-icons/fa";

function Hero() {
    return (
        <section
            className={styles.hero}
            style={{
                backgroundImage: `url(${heroImage})`,
            }}
        >
            <div className={styles.overlay}></div>

            <div className={`container ${styles.container}`}>
                <div className={styles.content}>

                    <span className={styles.badge}>
                        FACCON ENGENHARIA - GERENCIAMENTO DE OBRAS
                    </span>

                    <h1>
                        Sua obra, do planejamento à{" "}
                        <span>entrega</span>, com controle e tranquilidade.
                    </h1>

                    <p>
                        A Faccon Engenharia assume o gerenciamento completo
                        da sua obra, garantindo prazo, qualidade e o melhor uso
                        do seu investimento.
                    </p>

                    <div className={styles.buttons}>
                        <a href="#contato" className={styles.primary}>
                            Fale com a Faccon
                        </a>

                        <a href="#servicos" className={styles.secondary}>
                            Conheça os serviços
                            <FaArrowRight />
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Hero;