import { useState } from 'react';
import JokeItem from './components/JokeList/JokeItem';

const JOKES = [
  { id: 1, text: "Joke A" },
  { id: 2, text: "Joke B" }
];

function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="App">
      <h1>Lab 4: Selecting the Best Joke</h1>
      {JOKES.map(j => (
        <JokeItem
          key={j.id}
          joke={j}
          isSelected={selectedId === j.id}
          onSelect={setSelectedId}   
        />
      ))}
    </div>
  );
}

export default App;
