import React from "react";
import StuffForm from "./components/StuffForm";
import StuffCard from "./components/StuffCard";

const INITIAL_STUFFS = [
  { name: "Banana", price: 54.5 },
  { name: "Computer", price: 100.5 },
  { name: "Table", price: 60 },
];

export default function App() {
  const [stuffs, setStuffs] = React.useState(INITIAL_STUFFS);

  const handleAddStuff = (newStuff) => {
    setStuffs((prev) => [...prev, newStuff]);
  };

  return (
    <>
      <header>
        <h1>Lab 7: My Stuff</h1>
      </header>

      <StuffForm onAdd={handleAddStuff} />

      <div className="stuff-list">
        {stuffs.map((stuff, index) => (
          <StuffCard key={index} name={stuff.name} price={stuff.price} />
        ))}
      </div>
    </>
  );
}
