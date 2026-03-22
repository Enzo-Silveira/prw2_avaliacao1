import React from "react";
import "./Produto.css";
const Produto = (props) => {
  return (
    <div className="produto">
      <div className="cabecalho">
        <img src={props.marca} alt={props.alt} />
      </div>
      <div className="rodape">
        <h4>{props.nome}</h4>
        <h5>RS:{props.preco}</h5>
        <h5>{props.uso}</h5>
      </div>
    </div>
  );
};
export default Produto;
