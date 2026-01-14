import axios from "axios";
import { useEffect, useState } from "react";
import "./style.scss";

export default function App() {
  const [filmes, setFilmes] = useState([]);
  const [busca, setBusca] = useState("");

  const buscarDados = async () => {
    const dados = await axios.get(
      "https://api.themoviedb.org/3/movie/popular?api_key=6040fbaaf2352854942894b5b45b4729&language=pt-BR&page=1"
    );
    try {
      setFilmes(dados.data.results);
      console.log(dados);
    } catch (error) {
      alert(`Desculpe, houve uma falha ${error}`);
    }
  };

  useEffect(() => {
    buscarDados();
  }, []);

  const filtrados = filmes.filter((item) =>
    item.title.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <>
      <h1>Bom dia!!</h1>
      <input
        type="text"
        placeholder="buscar filmes..."
        onChange={(e) => setBusca(e.target.value)}
      />
      <section>
        {filtrados.map((item, id) => (
          <article key={id}>
            <img
              src={`https://image.tmdb.org/t/p/w500/${item.poster_path}`}
              alt={`Imagem do filme ${item.title}`}
            />
            <h2>{item.title}</h2>
          </article>
        ))}
      </section>
    </>
  );
}
