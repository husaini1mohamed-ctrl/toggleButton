import { useState } from "react";

const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false);

  const toggle = () => {
    setIsOn(!isOn);
  };

  return (
    <div>
      <button onClick={toggle}>
        {isOn ? "ON" : "OFF"}
      </button>

      <p>The button is {isOn ? "ON" : "OFF"}</p>
    </div>
  );
};

export default ToggleButton;