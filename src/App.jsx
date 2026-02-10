import "./App.css";
import { Header } from "./components/Header";
import { Banner } from "./components/Banner";
import { FormularioDeEvento } from "./components/FormularioDeEvento";
import { Tema } from "./components/Tema";
import { CardEvento } from "./components/CardEvento";
import { useState } from "react";

function App() {
  const temas = [
    { id: 1, nome: "Front-end" },
    { id: 2, nome: "Back-end" },
    { id: 3, nome: "DevOps" },
    { id: 4, nome: "Inteligência Artificial" },
    { id: 5, nome: "Data Science" },
    { id: 6, nome: "Cloud" },
  ];

  const [eventos, setEventos] = useState([
    {
      id: 1,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png",
      tema: temas[0],
      data: new Date(),
      titulo: "Mulheres no Front",
    },
    {
      id: 2,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_2.png",
      tema: temas[0],
      data: new Date(),
      titulo: "Pixel & Code",
    },
    {
      id: 3,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_3.png",
      tema: temas[1],
      data: new Date(),
      titulo: "Back-End Masters",
    },
    {
      id: 4,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_4.png",
      tema: temas[1],
      data: new Date(),
      titulo: "Code to Core",
    },
    {
      id: 5,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_5.png",
      tema: temas[1],
      data: new Date(),
      titulo: "Server Side Summit",
    },
    {
      id: 6,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_6.png",
      tema: temas[2],
      data: new Date(),
      titulo: "DevOps Evolution",
    },
    {
      id: 7,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_7.png",
      tema: temas[3],
      data: new Date(),
      titulo: "Deep Learning Days",
    },
    {
      id: 8,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_8.png",
      tema: temas[3],
      data: new Date(),
      titulo: "IA na palma da mão",
    },
    {
      id: 9,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_9.png",
      tema: temas[3],
      data: new Date(),
      titulo: "IA Segura e Acessível",
    },
    {
      id: 10,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_10.png",
      tema: temas[4],
      data: new Date(),
      titulo: "Data Pulse",
    },
    {
      id: 11,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_11.png",
      tema: temas[4],
      data: new Date(),
      titulo: "Data Revolution",
    },
    {
      id: 12,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_12.png",
      tema: temas[4],
      data: new Date(),
      titulo: "Driven by Data",
    },
    {
      id: 13,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_13.png",
      tema: temas[4],
      data: new Date(),
      titulo: "SQL Summit",
    },
    {
      id: 14,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_14.png",
      tema: temas[5],
      data: new Date(),
      titulo: "SkyTech Summit",
    },
    {
      id: 15,
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_15.png",
      tema: temas[5],
      data: new Date(),
      titulo: "Mundo Cloud",
    },
  ]);

  function adicionarEvento(evento) {
    setEventos([...eventos, evento]);
  }

  return (
    <main>
      <Header />
      <Banner />
      <FormularioDeEvento temas={temas} aoSubmeter={adicionarEvento} />
      <section className="container">
        {temas.map(function (tema) {
          if (
            !eventos.some(function (evento) {
              return evento.tema.id == tema.id;
            })
          ) {
            return null;
          }
          return (
            <section key={tema.id}>
              <Tema tema={tema} />
              <div className="eventos">
                {eventos.map(function (evento, index) {
                  if (evento.tema.id === tema.id) {
                    return <CardEvento key={index} evento={evento} />;
                  }
                })}
              </div>
            </section>
          );
        })}
      </section>
    </main>
  );
}

export default App;
