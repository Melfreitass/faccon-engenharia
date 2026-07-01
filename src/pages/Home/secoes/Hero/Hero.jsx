import styles from "./Hero.module.css";
import { HERO } from "../../../../data/hero";
import { FaArrowRight } from "react-icons/fa";

import obraHero from "../../../../assets/images/hero.jpeg";

function Hero() {
    return (
        <section className={styles.hero}>

            {/* Background decorativo */}
            <div className={styles.background}></div>

            <div className={`container ${styles.container}`}>

                {/* Lado esquerdo */}
                <div className={styles.content}>

                    <span className={styles.badge}>
                        {HERO.badge}
                    </span>

                    <h1 className={styles.title}>
                        Sua obra,
                        <br />
                        do planejamento à
                        <span> entrega.</span>
                    </h1>

                    <p className={styles.description}>
                        {HERO.descricao}
                    </p>

                    <div className={styles.buttons}>

                        <a href="#contato" className={styles.primaryButton}>
                            Fale com a Faccon
                        </a>

                        <a href="#servicos" className={styles.secondaryButton}>
                            Conheça os serviços
                            <FaArrowRight />
                        </a>

                    </div>

                    <div className={styles.stats}>

                        {HERO.estatisticas.map((item) => (

                            <div
                                key={item.numero}
                                className={styles.stat}
                            >
                                <h3>{item.numero}</h3>
                                <p>{item.texto}</p>
                            </div>

                        ))}

                    </div>

                </div>

                {/* Card lateral */}

                <div className={styles.card}>

                    <span className={styles.cardStatus}>
                        ● Em andamento
                    </span>

                    <h3>
                        Panobianco
                        <br />
                        Nova Europa
                    </h3>

                    <p>
                        Gerenciamento completo da obra,
                        desde o planejamento até a entrega.
                    </p>

                </div>

            </div>

            {/* Imagem principal */}

            <div className={`container ${styles.imageContainer}`}>

                <img
                    src={obraHero}
                    alt="Obra Faccon Engenharia"
                    className={styles.image}
                />

            </div>

        </section>
    );
}

export default Hero;