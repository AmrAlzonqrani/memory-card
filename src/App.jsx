import { useState } from "react";
import { useData } from "./useData.js";
import Game from "./components/game.jsx";
import "./styles/main.css";

const DIFFICULTIES = Object.freeze({
  easy: 9,
  medium: 12,
  hard: 16,
});

function App() {
  const [difficulty, setDifficulty] = useState("easy");
  const [score, setScore] = useState(0);
  const [highestScore, setHighestScore] = useState({});
  const [selectedIds, setSelectedIds] = useState([]);
  const data = useData(DIFFICULTIES[difficulty]);

  function onDifficultyChange(e) {
    setDifficulty(e.target.value);
    setScore(0);
    setSelectedIds([]);
  }

  function handleCardClick(id) {
    if (selectedIds.includes(id)) {
      setScore(0);
      setSelectedIds([]);
    } else {
      const newScore = score + 1;
      setScore(() => newScore);
      setSelectedIds((prev) => [...prev, id]);
      if (!highestScore[difficulty] || newScore > highestScore[difficulty])
        setHighestScore((prev) => ({ ...prev, [difficulty]: newScore }));
    }
  }

  return (
    <main>
      <div className="header">
        <h1>Cats Memory Game</h1>
        <div className="set-difficulty">
          <label htmlFor="difficulty" className="label">
            Difficulty{" "}
          </label>
          <select
            name="difficulty"
            id="difficulty"
            onChange={onDifficultyChange}
          >
            {Array.from(Object.entries(DIFFICULTIES)).map((pair) => {
              return (
                <option key={pair[0]} value={pair[0]}>
                  {pair[0]}
                </option>
              );
            })}
          </select>
        </div>
        <div className="score">
          <p className="current-score">
            <span className="label">Score: </span>
            <output aria-live="polite">{score}</output>
          </p>
          <p className="highest-score">
            <span className="label">Highest Score: </span>
            <output aria-live="polite">{highestScore[difficulty] ?? 0}</output>
          </p>
        </div>
      </div>
      {data ? (
        <Game initialData={data} onCardClick={handleCardClick} />
      ) : (
        <p className="loading">loading...</p>
      )}
    </main>
  );
}

export default App;
