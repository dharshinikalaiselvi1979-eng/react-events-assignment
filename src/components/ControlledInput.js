import React, { useState } from 'react';

function ControlledInput() {
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Type here..."
        value={inputValue}
        onChange={handleInputChange}
      />

      <p>Current input: {inputValue}</p>
    </div>
  );
}

export default ControlledInput;
