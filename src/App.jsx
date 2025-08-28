import Timer from "./Components/Timer/Timer";
import Calculator from "./Components/Calculator/Calculator";
import useClock from "./customHooks/useClock";
import "./App.css";

function App() {
  const date = useClock();

  return (
    <>
      <Timer date={date} />
      <Calculator />
    </>
  );
}

export default App;
