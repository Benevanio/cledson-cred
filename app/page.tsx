import { config, linkWhatsApp, mensagemSimulacao } from "@/lib/config";

function IconeWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
    </svg>
  );
}

function IconeInstagram() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

const passos = [
  {
    titulo: "1. Chama no WhatsApp",
    texto:
      "Você manda uma mensagem contando quanto quer transformar do limite do cartão. Sem formulário complicado.",
  },
  {
    titulo: "2. Recebe a simulação",
    texto:
      "A gente passa as condições com clareza: valor, parcelas, taxas e prazos — tudo antes de você decidir.",
  },
  {
    titulo: "3. Você decide com calma",
    texto:
      "Gostou das condições? A gente combina os próximos passos. Não gostou? Sem compromisso nenhum.",
  },
];

const vantagens = [
  {
    titulo: "Usa o limite que você já tem",
    texto:
      "É o limite do seu próprio cartão de crédito virando dinheiro pra você usar como precisar.",
  },
  {
    titulo: "Simulação antes de fechar",
    texto:
      "Você sabe quanto vai pagar por mês antes de aceitar qualquer coisa. Sem surpresa depois.",
  },
  {
    titulo: "Atendimento de pessoa pra pessoa",
    texto:
      "Nada de robô enrolando: você fala direto com o Cledson pelo WhatsApp e tira suas dúvidas.",
  },
  {
    titulo: "Pra quem é daqui",
    texto:
      "Atendimento no Povoado Linda França, em Porto da Folha/SE, com linguagem simples e sem juridiquês.",
  },
];

const perguntas = [
  {
    pergunta: "Como funciona transformar o limite do cartão em dinheiro?",
    resposta:
      "Você usa parte do limite disponível do seu cartão de crédito e recebe esse valor em dinheiro. O pagamento volta pro cartão em parcelas, como uma compra parcelada. As condições exatas são passadas na simulação, antes de fechar.",
  },
  {
    pergunta: "Quanto custa? Quais são as taxas?",
    resposta:
      "Depende do valor e do número de parcelas. Por isso a simulação é feita caso a caso no WhatsApp: você recebe o valor da parcela, o total e as taxas com clareza, e só fecha se fizer sentido pra você.",
  },
  {
    pergunta: "Preciso ter cartão de crédito?",
    resposta:
      "Sim. O serviço usa o limite disponível do seu cartão de crédito. Se você não sabe quanto tem de limite, a gente ajuda você a conferir.",
  },
  {
    pergunta: "A aprovação é garantida?",
    resposta:
      "Não trabalhamos com promessa de aprovação garantida. Cada caso é analisado na simulação, e você só segue se as condições forem boas pra você.",
  },
  {
    pergunta: "Como começo?",
    resposta: `É só chamar no WhatsApp ${config.whatsappExibicao} ou tocar em qualquer botão verde desta página. Você conta quanto quer simular e recebe as condições.`,
  },
];

export default function Home() {
  const linkSimulacao = linkWhatsApp(mensagemSimulacao);

  return (
    <>
      <header className="topo">
        <span className="logo">
          CLEDSON <span>CRED</span>
        </span>
        <a
          className="topo__instagram"
          href={config.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram @${config.instagram}`}
        >
          <IconeInstagram /> @{config.instagram}
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero__texto">
            <p className="hero__selo">Simulação rápida pelo WhatsApp</p>
            <h1>
              Transforme seu <span className="destaque">crédito em dinheiro</span> na hora
            </h1>
            <p className="hero__sub">
              Use o limite do seu cartão de crédito e receba em dinheiro.
              Faça a simulação, veja quanto fica por mês e decida com calma —
              sem compromisso.
            </p>
            <div className="hero__acoes">
              <a className="btn btn--whatsapp btn--grande" href={linkSimulacao} target="_blank" rel="noopener noreferrer">
                <IconeWhatsApp /> Fazer minha simulação
              </a>
              <a className="btn btn--claro btn--grande" href="#como-funciona">
                Como funciona
              </a>
            </div>
            <p className="hero__nota">
              Taxas e condições informadas na simulação, antes de fechar.
            </p>
          </div>

          <div className="hero__arte" aria-hidden="true">
            <div className="cartao">
              <span className="cartao__nome">CARTÃO DE CRÉDITO</span>
              <span className="cartao__chip" />
              <span className="cartao__numero">•••• •••• •••• ••••</span>
              <span className="cartao__faixa" />
            </div>
            <div className="celular">
              <span className="celular__check">
                <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 12.5 9.5 18 20 6.5" />
                </svg>
              </span>
              <strong>Simulação pronta!</strong>
              <span>Veja as condições e decida com calma.</span>
            </div>
          </div>
        </section>

        <section className="secao" aria-labelledby="como-funciona">
          <h2 id="como-funciona">Como funciona</h2>
          <p className="secao__sub">Três passos simples, tudo pelo WhatsApp.</p>
          <div className="passos">
            {passos.map((p) => (
              <article className="passo" key={p.titulo}>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="secao secao--cta" aria-labelledby="titulo-simulacao">
          <h2 id="titulo-simulacao">Faça sua simulação</h2>
          <p className="secao__sub">
            Chama no WhatsApp, diz quanto você quer transformar em dinheiro e
            recebe as condições. Simples assim, sem compromisso.
          </p>
          <a className="btn btn--whatsapp btn--grande" href={linkSimulacao} target="_blank" rel="noopener noreferrer">
            <IconeWhatsApp /> Simular no WhatsApp
          </a>
        </section>

        <section className="secao" aria-labelledby="vantagens">
          <h2 id="vantagens">Por que simular com a Cledson Cred?</h2>
          <div className="vantagens">
            {vantagens.map((v) => (
              <article className="vantagem" key={v.titulo}>
                <h3>{v.titulo}</h3>
                <p>{v.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="secao" aria-labelledby="perguntas">
          <h2 id="perguntas">Perguntas frequentes</h2>
          <div className="faq">
            {perguntas.map((item) => (
              <details key={item.pergunta}>
                <summary>{item.pergunta}</summary>
                <p>{item.resposta}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cta-final">
          <h2>Quer saber quanto do seu limite vira dinheiro?</h2>
          <p>Chama no WhatsApp, faz a simulação e decide com calma. Sem compromisso.</p>
          <a className="btn btn--whatsapp btn--grande" href={linkSimulacao} target="_blank" rel="noopener noreferrer">
            <IconeWhatsApp /> Chamar no WhatsApp {config.whatsappExibicao}
          </a>
        </section>
      </main>

      <footer className="rodape">
        <p className="logo logo--rodape">
          CLEDSON <span>CRED</span>
        </p>
        <p>
          WhatsApp:{" "}
          <a href={linkSimulacao} target="_blank" rel="noopener noreferrer">
            {config.whatsappExibicao}
          </a>{" "}
          • Instagram:{" "}
          <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer">
            @{config.instagram}
          </a>
        </p>
        <p className="rodape__aviso">
          A Cledson Cred não é banco nem instituição financeira. É um serviço de
          intermediação e simulação: as condições, taxas e prazos são
          confirmados com você antes de qualquer contratação, e nada é fechado
          sem o seu aceite. Use o crédito com consciência — só transforme o
          limite que cabe no seu bolso pagar.
        </p>
      </footer>

      <a
        className="whatsapp-flutuante"
        href={linkSimulacao}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Cledson Cred no WhatsApp"
      >
        <IconeWhatsApp />
      </a>
    </>
  );
}
