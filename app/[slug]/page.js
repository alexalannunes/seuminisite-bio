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

  // Link de prospecção (?demo=1): mostra só a página, sem preço.
  // Quem chega pela home vê a barra de compra com o preço normalmente.
  const { demo } = (await searchParams) || {};
  const ehDemo = demo !== undefined;

  return (
    <main className="preview">
      <div className="preview-coluna">
        <img
          className="preview-foto"
          src={modelo.foto}
          alt={`Página de bio modelo para ${modelo.nome}`}
        />
      </div>

      <div className="preview-barra">
        {ehDemo ? (
          <>
            <span className="preview-voltar">Demonstração</span>
            <a
              className="btn btn-comprar preview-comprar"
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
            <a className="preview-voltar" href="/#modelos">
              ← Todos os modelos
            </a>
            <a
              className="btn btn-comprar preview-comprar"
              href={modelo.comprar}
              target="_blank"
              rel="noopener noreferrer"
            >
              Quero o template por R$ 10
            </a>
          </>
        )}
      </div>
    </main>
  );
}
