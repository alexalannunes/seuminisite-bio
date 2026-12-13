"use client";

import { useState } from "react";
import { categorias, modelos } from "../lib/modelos";

export default function Loja() {
  const [ativa, setAtiva] = useState("Todos");
  const lista =
    ativa === "Todos"
      ? modelos
      : modelos.filter((m) => m.categoria === ativa);

  return (
    <section className="loja" id="modelos">
      <div className="wrap">
        <h2 className="titulo-secao">
          Escolhe o da sua profissão <span className="rabisco">e pronto</span>
        </h2>
        <p className="sub-secao">
          São 20 modelos prontinhos. Toca em <strong>Ver modelo</strong> para
          abrir a página funcionando, do jeitinho que ela fica no celular do
          seu cliente.
        </p>

        <div className="filtros" role="tablist" aria-label="Filtrar por categoria">
          {categorias.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={ativa === c}
              className={`chip ${ativa === c ? "chip-ativo" : ""}`}
              onClick={() => setAtiva(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grade">
          {lista.map((m, i) => (
            <article
              className="card"
              key={m.slug}
              style={{ "--cor": m.cor, "--giro": `${(i % 3) - 1}deg` }}
            >
              <span className="selo">{m.categoria}</span>
              <a
                className="celular"
                href={m.preview}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver o modelo de ${m.nome} funcionando`}
              >
                <span className="notch" />
                <img
                  src={m.foto}
                  alt={`Página de bio modelo para ${m.nome}`}
                  loading="lazy"
                />
                <span className="dica">passa o mouse pra espiar</span>
              </a>
              <h3>{m.nome}</h3>
              <p>{m.desc}</p>
              <div className="acoes">
                <a
                  className="btn btn-ver"
                  href={m.preview}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver modelo
                </a>
                <a
                  className="btn btn-comprar"
                  href={m.comprar}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quero esse
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
