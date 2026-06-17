import { useState } from 'react';
import './Calculator.css';

const BUTTONS = [
  ['C', '+/-', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];

const OPS = new Set(['÷', '×', '−', '+']);

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [stored, setStored] = useState(null);
  const [op, setOp] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  function calculate(a, b, operator) {
    switch (operator) {
      case '+': return a + b;
      case '−': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 'Error';
      default: return b;
    }
  }

  function handleButton(label) {
    if (label === 'C') {
      setDisplay('0');
      setStored(null);
      setOp(null);
      setWaitingForOperand(false);
      return;
    }

    if (label === '+/-') {
      setDisplay(d => String(parseFloat(d) * -1));
      return;
    }

    if (label === '%') {
      setDisplay(d => String(parseFloat(d) / 100));
      return;
    }

    if (OPS.has(label)) {
      const current = parseFloat(display);
      if (stored !== null && !waitingForOperand) {
        const result = calculate(stored, current, op);
        setDisplay(String(result));
        setStored(result);
      } else {
        setStored(current);
      }
      setOp(label);
      setWaitingForOperand(true);
      return;
    }

    if (label === '=') {
      if (op === null || stored === null) return;
      const result = calculate(stored, parseFloat(display), op);
      setDisplay(String(result));
      setStored(null);
      setOp(null);
      setWaitingForOperand(false);
      return;
    }

    if (label === '.') {
      if (waitingForOperand) {
        setDisplay('0.');
        setWaitingForOperand(false);
        return;
      }
      if (!display.includes('.')) setDisplay(d => d + '.');
      return;
    }

    // digit
    if (waitingForOperand) {
      setDisplay(label);
      setWaitingForOperand(false);
    } else {
      setDisplay(d => d === '0' ? label : d + label);
    }
  }

  return (
    <div className="calc">
      <div className="display">{display}</div>
      <div className="buttons">
        {BUTTONS.map((row, r) => (
          <div key={r} className="row">
            {row.map(label => (
              <button
                key={label}
                className={`btn ${OPS.has(label) || label === '=' ? 'op' : ''} ${label === '0' ? 'wide' : ''} ${label === 'C' || label === '+/-' || label === '%' ? 'fn' : ''}`}
                onClick={() => handleButton(label)}
              >
                {label}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
