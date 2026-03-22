import React from "react";
import "./RadioButton.css";

const RadioButton = (props) => {
  const aoEscolhido = (evento) => {
    props.aoAlterado(evento.target.value);
  };

  return (
    <div className="RadioButton">
      <label>
        <input
          type="radio"
          name="USO" 
          value="NOVO"
          checked={props.valor === 'NOVO'} 
          onChange={aoEscolhido}
        />
        NOVO
      </label>
      <label>
        <input
          type="radio"
          name="USO"
          value="USADO"
          checked={props.valor === 'USADO'}
          onChange={aoEscolhido}
        />
        USADO
      </label>
    </div>
  );
};

export default RadioButton;
