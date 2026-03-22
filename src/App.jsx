import React, { useState } from "react";
import Banner from "./componentes/Banner/Banner";
import Formulario from "./componentes/Formulario/Formulario";
import Secao from "./componentes/Secao/Secao";

function App() {
  
  const secoes = [
    {
      nome: "Computadores",
      corPrimaria: "#57c278",
      corSecundaria: "#d9f7e9",
    },
    {
      nome: "Acessórios",
      corPrimaria: "#82cffa",
      corSecundaria: "#e8f8ff",
    },
    {
      nome: "Impressoras",
      corPrimaria: "#a6d157",
      corSecundaria: "#f0f8e2",
    },
    {
      nome: "Games",
      corPrimaria: "#e06b69",
      corSecundaria: "#fde7e8",
    },
    {
      nome: "Gadgets",
      corPrimaria: "#b069e0",
      corSecundaria: "#fae7fd",
    },
  ];

  const marcas = [
    {
      nome: "HP",
      imagem: "/imagens/hp.png",
    },
    {
      nome: "Dell",
      imagem: "/imagens/dell.png",
    },
    {
      nome: "Positivo",
      imagem: "/imagens/positivo.png",
    },
    {
      nome: "Assus",
      imagem: "/imagens/assus.png",
    },
    {
      nome: "Xing Ling Genérico",
      imagem: "/imagens/xing_ling.png",
    },
  ];

  const listaSecoes = secoes.map((secao) => secao.nome);
  const listaMarcas = marcas.map((marca) => marca.nome);

  const [produtos, setProdutos] = useState([]);
  const adicionaProd = (prod) => {
    
    const listaNova = produtos.slice();
    const marca = marcas.filter((marca)=>marca.nome === prod.marca);

    const produto ={
        secao: prod.secao,
        marca: marca[0].imagem,
        alt: prod.marca,
        nome: prod.nome,
        preco: prod.preco,
        uso: prod.uso,
        };

    listaNova.push(produto);

    setProdutos(listaNova);
  };
  
  return (
    <div>
      <Banner />
      <Formulario
        secoes={listaSecoes}
        marcas={listaMarcas}
        aoProdCadastrado={(prod) => adicionaProd(prod)}
      />
      {secoes.map((secao) => (
        <Secao
          key={secao.nome}
          nome={secao.nome}
          corPrimaria={secao.corPrimaria}
          corSecundaria={secao.corSecundaria}
          produtos={produtos.filter((prod) => prod.secao === secao.nome)}
        />
      ))}
    </div>
  );
}

export default App
