import Loja from "./Loja";
import { linkWhats, modelos } from "../lib/modelos";

const whatsGeral = linkWhats(
  "Oi! Vi a lojinha do Seu MiniSite e quero saber mais sobre os modelos de página de bio."
);

export default function Home() {
  const destaque = [modelos[8], modelos[0], modelos[7]]; // manicure, cabeleireiro, barbearia

  return (
    <main>
      <header className="topo">
        <div className="wrap topo-inner">
          <a className="logo" href="#">
            <span className="logo-icone">✦</span> Seu&nbsp;MiniSite
          </a>
          <nav className="menu">
            <a href="#modelos">Modelos</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#preco">Preço</a>
            <a
              className="btn btn-comprar btn-topo"
              href={whatsGeral}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-texto">
            <span className="etiqueta">20 modelos prontos pra usar</span>
            <h1>
              Sua bio, mas <span className="destaque">profissional</span> de
              verdade
            </h1>
            <p>
              Nada de link pelado na bio. Escolhe o modelo da sua profissão,
              coloca suas fotos, seus serviços e seu WhatsApp, e recebe o
              cliente já convencido.
            </p>
            <div className="hero-acoes">
              <a className="btn btn-grande btn-roxo" href="#modelos">
                Ver os modelos
              </a>
              <a
                className="btn btn-grande btn-comprar"
                href={whatsGeral}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir pelo WhatsApp
              </a>
            </div>
            <p className="hero-nota">
              Editável no Canva gratuito, sem precisar saber programar.
            </p>
          </div>

          <div className="hero-fones" aria-hidden="true">
            {destaque.map((m, i) => (
              <div className={`fone fone-${i}`} key={m.slug}>
                <span className="notch" />
                <img src={m.foto} alt="" />
              </div>
            ))}
            <span className="adesivo adesivo-1">pronto em minutos!</span>
            <span className="adesivo adesivo-2">sem programar</span>
            <img
              className="hero-celular"
              src="/celular.webp"
              alt=""
            />
          </div>
        </div>
      </section>

      <div className="letreiro" aria-hidden="true">
        <div className="letreiro-trilho">
          {[0, 1].map((volta) => (
            <span key={volta}>
              {modelos.map((m) => (
                <span className="letreiro-item" key={`${volta}-${m.slug}`}>
                  {m.nome} <i>✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <Loja />

      <section className="passos" id="como-funciona">
        <div className="wrap">
          <h2 className="titulo-secao">Como funciona</h2>
          <div className="passos-grade">
            <div className="passo">
              <span className="passo-num">1</span>
              <h3>Escolhe o modelo</h3>
              <p>
                Navega aqui em cima e acha o modelo feito para a sua
                profissão. Dá pra abrir e testar cada um antes de pedir.
              </p>
            </div>
            <div className="passo">
              <span className="passo-num">2</span>
              <h3>Chama no WhatsApp</h3>
              <p>
                Toca em <strong>Quero esse</strong> que a mensagem já vai
                pronta, com o nome do modelo. A gente combina tudo por lá.
              </p>
            </div>
            <div className="passo">
              <span className="passo-num">3</span>
              <h3>Personaliza e publica</h3>
              <p>
                Você recebe o modelo editável no Canva, troca fotos, textos e
                links, publica e cola o endereço na bio do Instagram.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="preco" id="preco">
        <div className="wrap">
          <h2 className="titulo-secao">
            Quanto custa? <span className="rabisco">Dez conto.</span>
          </h2>
          <p className="sub-secao">
            Os R$ 10 são só do template editável no Canva. Você personaliza
            com suas fotos, seus textos e seus links, e publica. Sem
            mensalidade escondida.
          </p>
          <div className="preco-card">
            <span className="preco-etiqueta">preço de lançamento</span>
            <div className="preco-valor">
              <span className="preco-cifrao">R$</span>10
              <span className="preco-unidade">por template</span>
            </div>
            <ul className="preco-lista">
              <li>Template completo da sua profissão</li>
              <li>Você edita no Canva gratuito, do seu jeito</li>
              <li>Você publica e cola o endereço na bio</li>
              <li>Não inclui a montagem feita por mim</li>
              <li>Atendimento direto no WhatsApp</li>
            </ul>
            <a
              className="btn btn-grande btn-comprar"
              href={linkWhats(
                "Oi! Vi a lojinha do Seu MiniSite e quero o template por R$ 10. Pode me passar os detalhes?"
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Quero o template por R$ 10
            </a>
          </div>
        </div>
      </section>

      <section className="chamada">
        <div className="wrap chamada-inner">
          <h2>Quer seu minisite pronto ainda hoje?</h2>
          <p>
            Se você não sabe mexer no Canva ou está sem tempo, deixa comigo:
            eu monto tudo para você, com suas fotos, seus serviços e seus
            links, prontinho para colar na bio. Esse serviço de montagem é
            separado do template de R$ 10 e o valor a gente combina no
            WhatsApp.
          </p>
          <a
            className="btn btn-grande btn-comprar"
            href={linkWhats(
              "Oi! Vi a lojinha do Seu MiniSite e quero meu minisite pronto ainda hoje. Você monta para mim?"
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar comigo no WhatsApp
          </a>
        </div>
      </section>

      <footer className="rodape">
        <div className="wrap rodape-inner">
          <span className="logo">
            <span className="logo-icone">✦</span> Seu&nbsp;MiniSite
          </span>
          <p>Páginas de bio bonitas, rápidas e sem complicação.</p>
          <a href={whatsGeral} target="_blank" rel="noopener noreferrer">
            Falar no WhatsApp
          </a>
        </div>
      </footer>

      <a
        className="whats-flutuante"
        href={whatsGeral}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
      >
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4.6 28l6.6-1.7c1.5.8 3.1 1.2 4.8 1.2 6.6 0 12-5.3 12-11.9C28 8.3 22.6 3 16 3zm0 21.7c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2.8.9-3.1-.2-.3c-.9-1.4-1.3-3-1.3-4.7C7.6 10.7 11.4 7 16 7s8.4 3.7 8.4 8.2-3.8 9.5-8.4 9.5zm4.6-6.9c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-2.3-1.1-3.8-2.6-4.7-4.2-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9 1.1 2.2 2.7 4 4.9 5.2 1.7.9 2.4 1 3.2.8.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3z"
          />
        </svg>
      </a>
    </main>
  );
}
