import React, { useState } from "react";
import "./Formulario.css";
import CampoTexto from "../CampoTexto/CampoTexto";
import ListaSuspensa from "../ListaSuspensa/ListaSuspensa";
import RadioButton from "../RadioButton/RadioButton";
import Botao from "../Botao/Botao";

const Formulario = (props) => {
  
  const [secao, setSecao] = useState("Computadores");
  const [marca, setMarca] = useState("HP");
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [uso, setUso] = useState("NOVO");
  const aoSalvar = (evento) => {
    evento.preventDefault();
    props.aoProdCadastrado({
        secao: secao,
        marca: marca,
        nome: nome,
        preco: preco,
        uso: uso,
    });
    setSecao("Computadores");
    setMarca("HP");
    setNome("");
    setPreco("");
    setUso("NOVO");
  };

  return (
    <section className="formulario">
      <form onSubmit={aoSalvar}>
        <h2>Dados do produto:</h2>
        <ListaSuspensa
          label="Seção"
          itens={props.secoes}
          valor={secao}
          aoAlterado={(valor) => setSecao(valor)}
        />
        <ListaSuspensa
          label="Marca"
          itens={props.marcas}
          valor={marca}
          aoAlterado={(valor) => setMarca(valor)}
        />
        <CampoTexto
          label="Nome"
          placeholder="Digite o nome do produto"
          valor={nome}
          aoAlterado={(valor) => setNome(valor)}
        />
        <CampoTexto
          label="Preço"
          placeholder="Digite o preço do produto"
          valor={preco}
          aoAlterado={(valor) => setPreco(valor)}
        />
        <RadioButton
            valor={uso}
            aoAlterado={(valor) => setUso(valor)}
        />
        <Botao>Criar Produto</Botao>
      </form>
    </section>
  );
};

export default Formulario;
