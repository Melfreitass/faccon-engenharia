import styles from "./BarraInstitucional.module.css";

function BarraInstitucional() {
    const itens = [
        "Planejamento",
        "Controle",
        "Gestão",
        "Engenharia",
        "Qualidade",
        "Cronograma",
    ];

    return (
        <section className={styles.barra}>
            <div className={styles.marca}>
                {itens.map((item, index) => (
                    <div className={styles.item} key={index}>
                        <span>{item}</span>
                        <strong>•</strong>
                    </div>
                ))}

                {/* Repetição para criar o movimento contínuo */}
                {itens.map((item, index) => (
                    <div className={styles.item} key={`duplicado-${index}`}>
                        <span>{item}</span>
                        <strong>•</strong>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default BarraInstitucional;