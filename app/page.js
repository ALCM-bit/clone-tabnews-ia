const nomes = ["Felipe", "Pedro", "Lais", "Raphael", "Gabriele"];

export default function Home() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
