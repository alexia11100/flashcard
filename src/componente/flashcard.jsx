import { useState } from 'react';
import '../style/flashcard.css';

export function FlashCard({question, answer}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`card ${flipped ? 'flipped' : ''}`}
      onClick={() => setFlipped(f => !f)}
    >
      <div className="innerCard">
        <div className="face frontSide">
          <p className="question-text">{question}</p>
        </div>
        <div className="face backSide">
          <p className="question-text">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default FlashCard;
