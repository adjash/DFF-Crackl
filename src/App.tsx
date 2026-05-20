import { useContext, useState } from "react";
import GuessRow from "./components/GuessRow";
import { gameContext } from "./utils/GameContext";
export type GameState = {
  word: Array<string>;
  attempts: number;
  guessedCharacters: Array<string>;
  guessedWords: Array<string>;
};
function App() {
  const game = useContext(gameContext);
  console.log(game);
  const [gameState, setGameState] = useState<GameState>({
    word: ["s", "t", "o", "r", "y"],
    attempts: 0,
    guessedCharacters: [],
    guessedWords: [],
  });

  if (gameState.attempts === 5) return <h1>Game Over</h1>;

  return (
    <section id="game">
      {JSON.stringify(gameState)}
      <GuessRow gameState={gameState} updateGameState={setGameState} />
    </section>
  );
}

export default App;
