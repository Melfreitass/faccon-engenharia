import styles from "./Contato.module.css";

import { useState } from "react";
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";

import { EMPRESA } from "../../constants/empresa.js";

function Contato() {
  const [formulario, setFormulario] = useState({
    nome: "",
    telefone: "",
    email: "",
    tipoProjeto: "",
    mensagem: "",
  });

  function atualizarCampo(event) {
    const { name, value } = event.target;

    let valor = value;

    // Nome: não permite números
    if (name === "nome") {
      valor = value.replace(/[0-9]/g, "");
    }

    // Telefone: somente números
    if (name === "telefone") {
      valor = value.replace(/\D/g, "").slice(0, 11);

      // Formatação automática
      if (valor.length > 10) {
        valor = valor.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
      } else if (valor.length > 6) {
        valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
      } else if (valor.length > 2) {
        valor = valor.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
      } else {
        valor = valor.replace(/^(\d*)/, "($1");
      }
    }

    setFormulario((anterior) => ({
      ...anterior,
      [name]: valor,
    }));
  }

  function enviarFormulario(event) {
    event.preventDefault();

    const texto = `
Olá, Faccon Engenharia! Gostaria de entrar em contato sobre um projeto.

Nome: ${formulario.nome}
Telefone / WhatsApp: ${formulario.telefone}
E-mail: ${formulario.email}
Tipo de projeto: ${formulario.tipoProjeto || "Não informado"}

Mensagem:
${formulario.mensagem}
        `;

    const link = `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(texto)}`;

    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <section className={styles.contato} id="contato">
      <div className={`container ${styles.container}`}>
        {/* APRESENTAÇÃO */}

        <div className={styles.apresentacao}>
          <span className={styles.etiqueta}>ENTRE EM CONTATO</span>

          <h2>
            Vamos conversar sobre o seu <span>projeto?</span>
          </h2>

          <p>
            Entre em contato e descubra como a Faccon pode trazer mais controle
            e segurança para a sua obra.
          </p>

          <div className={styles.destaque}>
            <div className={styles.icone}>
              <FaWhatsapp />
            </div>

            <div>
              <strong>Fale com a Faccon</strong>
              <span>Estamos prontos para conhecer seu projeto.</span>
            </div>
          </div>
        </div>

        {/* FORMULÁRIO */}

        <form className={styles.formulario} onSubmit={enviarFormulario}>
          <div className={styles.linha}>
            <div className={styles.campo}>
              <label htmlFor="nome">Nome</label>

              <input
                type="text"
                id="nome"
                name="nome"
                placeholder="Seu nome completo"
                value={formulario.nome}
                onChange={atualizarCampo}
                maxLength={100}
                required
              />
            </div>

            <div className={styles.campo}>
              <label htmlFor="telefone">Telefone / WhatsApp</label>

              <input
                type="tel"
                id="telefone"
                name="telefone"
                placeholder="(00) 00000-0000"
                value={formulario.telefone}
                onChange={atualizarCampo}
                inputMode="numeric"
                maxLength={15}
                pattern="\(\d{2}\) \d{4,5}-\d{4}"
                title="Digite um telefone válido com DDD."
                required
              />
            </div>
          </div>

          <div className={styles.campo}>
            <label htmlFor="email">E-mail</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="seuemail@exemplo.com"
              value={formulario.email}
              onChange={atualizarCampo}
              required
            />
          </div>

          <div className={styles.campo}>
            <label htmlFor="tipoProjeto">
              Tipo de projeto <span>(opcional)</span>
            </label>

            <select
              id="tipoProjeto"
              name="tipoProjeto"
              value={formulario.tipoProjeto}
              onChange={atualizarCampo}
            >
              <option value="">Selecione uma opção</option>
              <option value="Reforma">Reforma</option>
              <option value="Obra nova">Obra nova</option>
              <option value="Expansão">Expansão</option>
              <option value="Outro">Outro</option>
            </select>
          </div>

          <div className={styles.campo}>
            <label htmlFor="mensagem">Mensagem</label>

            <textarea
              id="mensagem"
              name="mensagem"
              placeholder="Conte um pouco sobre seu projeto..."
              rows="4"
              value={formulario.mensagem}
              onChange={atualizarCampo}
              required
            />
          </div>

          <button type="submit" className={styles.enviar}>
            <span>Enviar mensagem</span>
            <FaArrowRight />
          </button>

          <p className={styles.observacao}>
            Ao enviar, você será direcionado ao WhatsApp para concluir o
            contato.
          </p>
        </form>
      </div>
    </section>
  );
}

export default Contato;
