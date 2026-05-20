import { useRef, type SubmitEventHandler } from "react";
import type { GameState } from "../App";
import { processRowGuess } from "../utils/FormEvents";

const GuessRow: React.FC<{
  gameState: GameState;
  updateGameState: (
    cb: (prevState: GameState) => {
      attempts: number;
      guessedCharacters: string[];
    },
  ) => void;
}> = ({ gameState, updateGameState }) => {
  const firstRef = useRef<HTMLInputElement>(null);
  const secondRef = useRef<HTMLInputElement>(null);
  const thirdRef = useRef<HTMLInputElement>(null);
  const fourthRef = useRef<HTMLInputElement>(null);
  const fifthRef = useRef<HTMLInputElement>(null);

  const handleRowSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    processRowGuess({
      word: gameState.word,
      characterInputs: [firstRef, secondRef, thirdRef, fourthRef, fifthRef],
      updateFn: updateGameState,
    });
  };
  return (
    <section className="block max-w-7xl w-full">
      <form onSubmit={handleRowSubmit}>
        <fieldset className="flex flex-wrap gap-2">
          <label htmlFor="first"></label>
          <input
            type="text"
            name="first"
            className="border-2 rounded-sm h-62.5 inset"
            id="first"
            maxLength={1}
            ref={firstRef}
            required
          />
          <label htmlFor="second"></label>
          <input
            type="text"
            name="second"
            className="border-2 rounded-sm h-62.5 inset"
            id="second"
            maxLength={1}
            ref={secondRef}
            required
          />
          <label htmlFor="third"></label>
          <input
            type="text"
            name="third"
            className="border-2 rounded-sm h-62.5 inset"
            id="third"
            maxLength={1}
            ref={thirdRef}
            required
          />
          <label htmlFor="fourth"></label>
          <input
            type="text"
            name="fourth"
            className="border-2 rounded-sm h-62.5 inset"
            id="fourth"
            maxLength={1}
            ref={fourthRef}
            required
          />
          <label htmlFor="fifth"></label>
          <input
            type="text"
            name="fifth"
            className="border-2 rounded-sm h-62.5 inset"
            id="fifth"
            maxLength={1}
            ref={fifthRef}
            required
          />
        </fieldset>
        <button type="submit" className="outline p-2">
          Guess
        </button>
      </form>
    </section>
  );
};
export default GuessRow;
