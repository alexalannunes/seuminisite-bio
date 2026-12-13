import { notFound } from "next/navigation";
import { modelos } from "../../lib/modelos";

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

export default async function ModeloPage({ params }) {
  const { slug } = await params;
  const modelo = modelos.find((m) => m.slug === slug);
  if (!modelo) notFound();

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
        <a className="preview-voltar" href="/#modelos">
          ← Todos os modelos
        </a>
        <a
          className="btn btn-comprar preview-comprar"
          href={modelo.comprar}
          target="_blank"
          rel="noopener noreferrer"
        >
          Quero esse por R$ 10
        </a>
      </div>
    </main>
  );
}
