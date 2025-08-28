import { useRef, useReducer, memo } from "react";

function historyReducer(state, action) {
  switch (action.type) {
    case "ADD_RESULT":
      return [...state, action.payload].sort((a, b) => b - a);
    default:
      return state;
  }
}

const Calculator = memo(() => {
  console.log("Render Calculator");
  const inputRef = useRef();
  const operatorRef = useRef(null);
  const firstNumberRef = useRef(null);

  const [history, dispatch] = useReducer(historyReducer, []);
  const lastResult = history.length ? history[0] : null;

  const handleOperator = (op) => {
    firstNumberRef.current = parseFloat(inputRef.current.value);
    operatorRef.current = op;
    inputRef.current.value = "";
  };

  const handleCalculate = () => {
    const secondNumber = parseFloat(inputRef.current.value);
    if (
      isNaN(firstNumberRef.current) ||
      isNaN(secondNumber) ||
      operatorRef.current === null
    )
      return;

    let result;
    switch (operatorRef.current) {
      case "+":
        result = firstNumberRef.current + secondNumber;
        break;
      case "-":
        result = firstNumberRef.current - secondNumber;
        break;
      case "x":
        result = firstNumberRef.current * secondNumber;
        break;
      case "/":
        result = firstNumberRef.current / secondNumber;
        break;
      case "%":
        result = firstNumberRef.current % secondNumber;
        break;
      default:
        return;
    }

    dispatch({ type: "ADD_RESULT", payload: result });
    inputRef.current.value = "";
    operatorRef.current = null;
    firstNumberRef.current = null;
  };

  return (
    <div>
      <input ref={inputRef} type="number" />

      <div>
        {["+", "-", "x", "/", "%"].map((op) => (
          <button key={op} onClick={() => handleOperator(op)}>
            {op}
          </button>
        ))}
        <button onClick={handleCalculate}>=</button>
      </div>

      <div>
        <h3>Último resultado: {lastResult !== null ? lastResult : "-"}</h3>
      </div>

      <div>
        <h4>Resultados históricos</h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {history.map((res, idx) => (
            <span key={idx}>{res}</span>
          ))}
        </div>
      </div>
    </div>
  );
});

export default Calculator;
