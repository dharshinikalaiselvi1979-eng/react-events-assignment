import React, { useState } from 'react';
import ControlledInput from './components/ControlledInput';

function App() {
  const [showMessage, setShowMessage] = useState(true);

  const handleToggleClick = () => {
    setShowMessage(!showMessage);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Event Handling Assignment</h1>

      <button onClick={handleToggleClick}>
        Toggle Message
      </button>

      {showMessage && <p>Hello from React Events!</p>}

      <hr />

      <h2>Controlled Input</h2>
      <h1>React Event Handling Assignment - Updated</h1>

      <ControlledInput />
    </div>
  );
}

export default App;
