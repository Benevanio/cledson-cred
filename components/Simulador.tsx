"use client";

import { useState } from "react";
import { config, formatarBRL, linkWhatsApp } from "@/lib/config";

export default function Simulador() {
  const { simulador } = config;
  const [valor, setValor] = useState<number>(simulador.valorInicial);
  const [parcelas, setParcelas] = useState<number>(simulador.parcelasInicial);


  const mensagem = `Olá, Cledson! Fiz uma simulação no site da Cledson Cred: quero transformar ${formatarBRL(
    valor
  )} do limite do meu cartão em dinheiro, em ${parcelas}x. Pode me passar as condições?`;

  return (
    <div className="simulador">
      <div className="simulador__campo">
        <label htmlFor="valor">Quanto você quer transformar em dinheiro?</label>
        <div className="simulador__valor">
          <span>R$</span>
          <input
            id="valor"
            type="number"
            inputMode="numeric"
            min={simulador.valorMinimo}
            max={simulador.valorMaximo}
            step={50}
            value={valor}
            onChange={(e) => setValor(Number(e.target.value))}
          />
        </div>
        <input
          type="range"
          aria-label="Valor desejado"
          min={simulador.valorMinimo}
          max={simulador.valorMaximo}
          step={50}
          value={Math.min(Math.max(valor, simulador.valorMinimo), simulador.valorMaximo)}
          onChange={(e) => setValor(Number(e.target.value))}
        />
        <div className="simulador__limites">
          <span>{formatarBRL(simulador.valorMinimo)}</span>
          <span>{formatarBRL(simulador.valorMaximo)}</span>
        </div>
      </div>

      <div className="simulador__campo">
        <span className="simulador__rotulo" id="rotulo-parcelas">
          Em quantas parcelas no cartão?
        </span>
        <div className="simulador__parcelas" role="group" aria-labelledby="rotulo-parcelas">
          {simulador.parcelasOpcoes.map((n) => (
            <button
              key={n}
              type="button"
              className={n === parcelas ? "ativo" : ""}
              aria-pressed={n === parcelas}
              onClick={() => setParcelas(n)}
            >
              {n}x
            </button>
          ))}
        </div>
      </div>

      <div className="simulador__resultado" aria-live="polite">
        <p>
          Você quer: <strong>{formatarBRL(valor)} em {parcelas}x</strong>
        </p>
        <p className="simulador__aviso">
          As condições e o valor de cada parcela são passados pelo Cledson no
          WhatsApp, antes de fechar qualquer coisa.
        </p>
      </div>

      <a
        className="btn btn--whatsapp btn--grande"
        href={linkWhatsApp(mensagem)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Receber as condições no WhatsApp
      </a>
    </div>
  );
}
