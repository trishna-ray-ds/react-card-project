import React from "react";
import "./App.css";
import Card from "./Component/Card";

const App = () => {
  return (
    <div className="container">

      <div className="card1">
        <Card />
      </div>

      <div className="card2">
        <Card />
      </div>

      <div className="card3">
        <Card />
      </div>

    </div>
  );
};

export default App;
