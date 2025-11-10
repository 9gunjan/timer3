import { useRef, useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [timerRunning, setIsTimerRunning] = useState(false);

  const timerRef = useRef(null);

  const handleCancel = () => {
    clearTimeout(timerRef.current);
    setIsTimerRunning(false);
    setMessage("Cancelled");
  };

  const handleClick = () => {
    setIsTimerRunning(true);
    setMessage("Waiting");
    timerRef.current = setTimeout(() => {
      setMessage("Hello Gunjan!!");
      setIsTimerRunning(false);
    }, 3000);
  };
  return (
    <div>
      <button onClick={handleClick}>Show message</button>
      <button onClick={handleCancel}>Cancel</button>
      <h3>{message}</h3>
    </div>
  );
}

export default App;
