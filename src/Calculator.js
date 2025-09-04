import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(String(digit));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  const equals = () => {
    if (!previousValue || !operation) {
      return;
    }

    const inputValue = parseFloat(display);
    const newValue = calculate(previousValue, inputValue, operation);

    setDisplay(String(newValue));
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  return (
    <div className="calculator">
      <div className="display">
        <div className="display-value">{display}</div>
      </div>
      <div className="keypad">
        <div className="input-keys">
          <div className="function-keys">
            <button className="key-clear" onClick={clear}>AC</button>
          </div>
          <div className="digit-keys">
            <button className="key-0" onClick={() => inputDigit(0)}>0</button>
            <button className="key-dot" onClick={inputDecimal}>.</button>
            <button className="key-1" onClick={() => inputDigit(1)}>1</button>
            <button className="key-2" onClick={() => inputDigit(2)}>2</button>
            <button className="key-3" onClick={() => inputDigit(3)}>3</button>
            <button className="key-4" onClick={() => inputDigit(4)}>4</button>
            <button className="key-5" onClick={() => inputDigit(5)}>5</button>
            <button className="key-6" onClick={() => inputDigit(6)}>6</button>
            <button className="key-7" onClick={() => inputDigit(7)}>7</button>
            <button className="key-8" onClick={() => inputDigit(8)}>8</button>
            <button className="key-9" onClick={() => inputDigit(9)}>9</button>
          </div>
        </div>
        <div className="operator-keys">
          <button className="key-divide" onClick={() => performOperation('÷')}>÷</button>
          <button className="key-multiply" onClick={() => performOperation('×')}>×</button>
          <button className="key-subtract" onClick={() => performOperation('-')}>−</button>
          <button className="key-add" onClick={() => performOperation('+')}>+</button>
          <button className="key-equals" onClick={equals}>=</button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
