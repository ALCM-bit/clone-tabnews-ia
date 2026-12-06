import Confetti from "./confetti";

const TABNEWS_URL = 'https://www.tabnews.com.br';

async function getTotalContents() {
  try {
    // A estratégia padrão ("relevant") conta só os conteúdos em destaque;
    // "new" retorna o total de todos os conteúdos publicados.
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?per_page=1&strategy=new`,
      {
        // O total não precisa ser em tempo real: com revalidate a página é
        // pré-renderizada (ISR) e servida do cache, sem esperar a API do
        // TabNews a cada requisição. A cada 60s ela é regenerada em segundo plano.
        next: { revalidate: 60 },
        // Evita que uma API lenta trave o build ou a regeneração da página.
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalContents = await getTotalContents();

  return (
    <main>
      <Confetti />
      <h1>Em "construção"</h1>
      <p className="description">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p className="total">
        {totalContents !== null ? (
          <>
            <strong>{totalContents.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos do TabNews."
        )}
      </p>
      <a
        className="button-primary"
        href={TABNEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
