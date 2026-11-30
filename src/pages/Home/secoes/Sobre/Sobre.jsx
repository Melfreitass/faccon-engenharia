
import styles from "./Sobre.module.css";
import { FaArrowRight } from "react-icons/fa";

import fotoPrincipal from "../../../../assets/images/sobre/engenheiros.avif";
import fotoSecundaria from "../../../../assets/images/sobre/obras.jpg";
import { EMPRESA } from "../../../../constants/empresa.js";

function Sobre() {
    return (
        <section className={styles.sobre} id="sobre">
            <div className="container">
                <div className={styles.content}>

                    {/* Lado esquerdo */}
                    <div className={styles.images}>
                        <div className={styles.imagePrincipal}>
                            <img
                                src={fotoPrincipal}
                                alt="Equipe Faccon Engenharia"
                                loading="lazy"
                            />
                        </div>

                        <div className={styles.imageSecundaria}>
                            <img
                                src={fotoSecundaria}
                                alt="Obra gerenciada pela Faccon Engenharia"
                                loading="lazy"
                            />
                        </div>
                    </div>

                    {/* Lado direito */}
                    <div className={styles.info}>
                        <span className={styles.badge}>
                            SOBRE A FACCON ENGENHARIA
                        </span>

                        <h2>
                            Engenharia com planejamento,
                            <span> gestão e compromisso.</span>
                        </h2>

                        <p>
                            A Faccon Engenharia é especializada no gerenciamento de obras comerciais,
                            atuando de forma estratégica para que cada projeto seja executado com
                            organização, controle e eficiência do início ao fim.
                        </p>

                        <p>
                            Mais do que acompanhar a obra, coordenamos todas as etapas, conectando
                            fornecedores, prazos, custos e qualidade. Com planejamento, buscamos evitar
                            desperdícios ao longo da execução.
                        </p>

                        <p>
                            Cada obra recebe acompanhamento personalizado, com atenção às
                            necessidades do cliente e do empreendimento. Cuidamos da sua obra como se
                            fosse nossa.
                        </p>

                        <a
                            href={`https://wa.me/${EMPRESA.whatsapp}`}
                            className={styles.botao}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Fale com a Faccon
                            <FaArrowRight />
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Sobre;
