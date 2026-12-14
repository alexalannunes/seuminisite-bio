import { notFound } from "next/navigation";
import { modelos, linkWhats } from "../../lib/modelos";

export function generateStaticParams() {
  return modelos.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const modelo = modelos.find((m) => m.slug === slug);
  if (!modelo) return {};
  return {
    title: `${modelo.nome} | Seu MiniSite`,
    description: `Veja o modelo de página de bio para ${modelo.nome}: ${modelo.desc}`,
  };
}

export default async function ModeloPage({ params, searchParams }) {
  const { slug } = await params;
  const modelo = modelos.find((m) => m.slug === slug);
  if (!modelo) notFound();

  // Link de prospecção (?demo=1): mostra só a página, sem preços.
  const { demo } = (await searchParams) || {};
  const ehDemo = demo !== undefined;

  const opcoes = [
    {
      titulo: "Só o template",
      preco: "R$ 10",
      texto:
        "Você recebe o template editável no Canva, troca fotos, textos e links do seu jeito e publica.",
      botao: "Quero o template",
      mensagem: `Oi! Vi o modelo de ${modelo.nome} e quero só o template por R$ 10.`,
      destaque: false,
    },
    {
      titulo: "Eu faço por você",
      preco: "R$ 50",
      texto:
        "Eu monto seu minisite com suas fotos, seus serviços e seu WhatsApp, prontinho para colar na bio.",
      botao: "Quero pronto",
      mensagem: `Oi! Vi o modelo de ${modelo.nome} e quero que você faça por mim por R$ 50.`,
      destaque: true,
    },
    {
      titulo: "Site completo + Google",
      preco: "R$ 149",
      texto:
        "Minisite completo, com páginas de serviços, fotos, preços e localização, mais seu perfil no Google configurado para aparecer nas buscas e no mapa.",
      botao: "Quero completo + Google",
      mensagem: `Oi! Vi o modelo de ${modelo.nome} e quero o site completo + Google por R$ 149.`,
      destaque: false,
    },
  ];

  return (
    <main className="preview">
      <div className="preview-coluna">
        <img
          className="preview-foto"
          src={modelo.foto}
          alt={`Página de bio modelo para ${modelo.nome}`}
        />
      </div>

      <section className="preview-opcoes">
        {ehDemo ? (
          <>
            <h2>Gostou? Posso fazer um assim para o seu perfil</h2>
            <p>
              Com seu nome, suas fotos, seus serviços e botão direto para o
              seu WhatsApp.
            </p>
            <a
              className="btn btn-grande btn-comprar"
              href={linkWhats(
                `Oi! Vi a demonstração do modelo de ${modelo.nome} e quero um assim pro meu perfil.`
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Quero um assim
            </a>
          </>
        ) : (
          <>
            <h2>Como você quer o seu?</h2>
            <div className="opcoes-grid">
              {opcoes.map((opcao) => (
                <article
                  key={opcao.titulo}
                  className={
                    "opcao-card" + (opcao.destaque ? " opcao-destaque" : "")
                  }
                >
                  {opcao.destaque && (
                    <span className="opcao-etiqueta">mais pedido</span>
                  )}
                  <h3>{opcao.titulo}</h3>
                  <div className="opcao-preco">{opcao.preco}</div>
                  <p>{opcao.texto}</p>
                  <a
                    className="btn btn-comprar"
                    href={linkWhats(opcao.mensagem)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {opcao.botao}
                  </a>
                </article>
              ))}
            </div>
            <a className="preview-voltar" href="/#modelos">
              ← Ver todos os modelos
            </a>
          </>
        )}
      </section>
    </main>
  );
}
