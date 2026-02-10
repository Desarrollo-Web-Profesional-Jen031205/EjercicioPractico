import { useState } from "react";

function ClickButton() {
  const [texto, setTexto] = useState("Haz clic");

  const handleClick = () => {
    setTexto("¡Botón presionado!");
  };

  return (
    <div>
      <button onClick={handleClick}>{texto}</button>
    </div>
  );
}

export default ClickButton;
