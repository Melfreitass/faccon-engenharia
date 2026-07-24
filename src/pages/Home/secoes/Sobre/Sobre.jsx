import styles from "./Sobre.module.css";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";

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
                            />
                        </div>

                        <div className={styles.imageSecundaria}>
                            <img
                                src={fotoSecundaria}
                                alt="Obra Faccon Engenharia"
                            />
                        </div>

                        <div className={styles.numeros}>

                            <div className={styles.numero}>
                                <h3>12+</h3>
                                <span>Anos de experiência</span>
                            </div>

                            <div className={styles.numero}>
                                <h3>80+</h3>
                                <span>Obras entregues</span>
                            </div>

                        </div>

                    </div>

                    {/* Lado direito */}
                    <div className={styles.info}>

                        <span className={styles.badge}>
                            — SOBRE A FACCON ENGENHARIA
                        </span>

                        <h2>
                            Uma engenharia construída sobre
                            <span> organização, estratégia </span>
                            e resultado.
                        </h2>

                        <p>
                            A Faccon Engenharia é especializada no gerenciamento de
                            obras, atuando de forma estratégica para que cada projeto
                            seja executado com organização, controle e eficiência do
                            início ao fim.
                        </p>

                        <p>
                            Mais do que acompanhar uma obra, assumimos um papel
                            central na coordenação de todas as etapas, conectando
                            fornecedores, prazos, custos e qualidade em um único
                            fluxo bem estruturado.
                        </p>

                        <p>
                            Cada obra é tratada de forma personalizada, com atenção
                            às necessidades específicas do cliente e do
                            empreendimento. Cuidamos da sua obra como se fosse nossa.
                        </p>

                        <div className={styles.lista}>

                            <div>
                                <FaCheckCircle />
                                <span>Gerenciamento completo da obra</span>
                            </div>

                            <div>
                                <FaCheckCircle />
                                <span>Controle de custos e prazos</span>
                            </div>

                            <div>
                                <FaCheckCircle />
                                <span>Coordenação de fornecedores</span>
                            </div>

                            <div>
                                <FaCheckCircle />
                                <span>Acompanhamento técnico especializado</span>
                            </div>

                        </div>

                        <a
                            href={`https://wa.me/${EMPRESA.whatsapp}`}
                            className={styles.botao}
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