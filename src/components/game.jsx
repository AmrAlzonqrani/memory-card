import { useState } from "react";
import { MemoryCard } from "./card";

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default function Game({ initialData, onCardClick }) {
  const [cards, setCards] = useState(shuffle(initialData));

  function handleCardClick(id) {
    onCardClick(id);
    setCards(shuffle(cards));
  }

  return (
    <div className="game">
      {cards.map((data) => {
        return (
          <MemoryCard
            key={data.id}
            id={data.id}
            src={data.webformatURL}
            desc={data.heading}
            onClick={() => handleCardClick(data.id)}
          />
        );
      })}
    </div>
  );
}
