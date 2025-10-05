import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Card } from "./components/Card";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [place, setPlace] = useState("");

  return (
    <>
      <Card name="Raj" age="25" place="London" />
    </>
  );
}

export default App;
