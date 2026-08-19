import styles from "./Servicos.module.css";
import { SERVICOS } from "../../../../data/servicos";

function Servicos() {
    return (
        <section className={styles.servicos} id="servicos">

            <div className={`container ${styles.container}`}>

                <div className={styles.header}>

                    <div>
                        <span className={styles.eyebrow}>
                            NOSSOS SERVIÇOS
                        </span>

                        <h2>
                            Nossos <span>serviços</span>
                        </h2>
                    </div>

                    <a href="#contato" className={styles.verTodos}>
                        Ver todos os serviços →
                    </a>

                </div>


                <div className={styles.lista}>

                    {SERVICOS.map((servico) => {

                        const Icone = servico.icone;

                        return (
                            <article
                                className={styles.card}
                                key={servico.id}
                            >

                                <div className={styles.icone}>
                                    <Icone />
                                </div>

                                <h3>
                                    {servico.titulo}
                                </h3>

                                <p>
                                    {servico.descricao}
                                </p>

                            </article>
                        );

                    })}

                </div>

            </div>

        </section>
    );
}

export default Servicos;