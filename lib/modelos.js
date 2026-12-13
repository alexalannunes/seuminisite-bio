export const WHATSAPP = "5588982217760";

export function linkWhats(texto) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

const base = "https://podever.my.canva.site";

export const categorias = [
  "Todos",
  "Beleza",
  "Saúde",
  "Comércio",
  "Profissionais",
  "Criadores",
];

export const modelos = [
  { slug: "cabeleireiro", nome: "Cabeleireiro", categoria: "Beleza", desc: "Agenda, serviços, portfólio e WhatsApp em um só link.", cor: "#FF7BAC" },
  { slug: "confeitaria", nome: "Confeitaria", categoria: "Comércio", desc: "Catálogo de bolos, encomendas e pedidos diretos.", cor: "#FF9F68" },
  { slug: "corretor-de-imoveis", nome: "Corretor de Imóveis", categoria: "Profissionais", desc: "Imóveis em destaque, visitas e contato rápido.", cor: "#4EA8FF" },
  { slug: "petshop", nome: "Petshop", categoria: "Comércio", desc: "Banho e tosa, produtos e agendamento online.", cor: "#3ED6A5" },
  { slug: "nutricionista", nome: "Nutricionista", categoria: "Saúde", desc: "Consultas, planos alimentares e conteúdos.", cor: "#7BC96F" },
  { slug: "restaurante", nome: "Restaurante", categoria: "Comércio", desc: "Cardápio, delivery, reservas e localização.", cor: "#FF6B6B" },
  { slug: "loja-de-roupas", nome: "Loja de Roupas", categoria: "Comércio", desc: "Coleções, tabela de tamanhos e link da loja.", cor: "#C77DFF" },
  { slug: "barbearia", nome: "Barbearia", categoria: "Beleza", desc: "Cortes, preços e agendamento em segundos.", cor: "#5A6BFF" },
  { slug: "manicure", nome: "Manicure & Nail Designer", categoria: "Beleza", desc: "Portfólio de unhas, horários e valores.", cor: "#FF5D8F" },
  { slug: "criador-de-conteudo", nome: "Criador(a) de Conteúdo", categoria: "Criadores", desc: "Redes, parcerias, mídia kit e vídeos.", cor: "#FFC93C" },
  { slug: "dentista", nome: "Dentista", categoria: "Saúde", desc: "Especialidades, convênios e marcação de consulta.", cor: "#38C6D9" },
  { slug: "fotografo", nome: "Fotógrafo", categoria: "Criadores", desc: "Portfólio, pacotes e orçamento no WhatsApp.", cor: "#8D99AE" },
  { slug: "estetica", nome: "Estética", categoria: "Beleza", desc: "Protocolos, antes e depois e agendamento.", cor: "#F2A7C3" },
  { slug: "professor", nome: "Professor(a)", categoria: "Profissionais", desc: "Aulas, materiais, turmas e matrícula.", cor: "#FFB703" },
  { slug: "contador", nome: "Contador(a)", categoria: "Profissionais", desc: "Serviços contábeis, abertura de empresa e contato.", cor: "#2A9D8F" },
  { slug: "mentor", nome: "Mentor(a)", categoria: "Profissionais", desc: "Mentorias, depoimentos e aplicação.", cor: "#9B5DE5" },
  { slug: "advogado", nome: "Advogado(a)", categoria: "Profissionais", desc: "Áreas de atuação, artigos e consulta.", cor: "#4361EE" },
  { slug: "psicologa", nome: "Psicóloga / Terapeuta", categoria: "Saúde", desc: "Abordagem, sessões online e agenda.", cor: "#B8A9E8" },
  { slug: "musico", nome: "Músico", categoria: "Criadores", desc: "Shows, releases, streaming e contratação.", cor: "#F15BB5" },
  { slug: "personal-trainer", nome: "Personal Trainer", categoria: "Saúde", desc: "Treinos, planos, resultados e avaliação.", cor: "#00BBF9" },
].map((m) => ({
  ...m,
  foto: `/modelos/${m.slug}.webp`,
  preview: `/${m.slug}`,
  canva: `${base}/${m.slug}`,
  comprar: linkWhats(
    `Oi! Vi a lojinha do Seu MiniSite e quero o modelo de ${m.nome}. Pode me passar os detalhes?`
  ),
}));
