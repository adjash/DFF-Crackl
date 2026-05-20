import type { GameState } from "../App";
interface IProcessRowGuess {
  word: Array<string>;
  characterInputs: React.RefObject<HTMLInputElement | null>[];
  updateFn: (
    cb: (prevState: GameState) => {
      attempts: number;
      guessedCharacters: string[];
    },
  ) => void;
}

export const processRowGuess = ({
  word,
  characterInputs,
  updateFn,
}: IProcessRowGuess) => {
  const guessedWord = characterInputs;

  word.forEach((character, idx) => {
    const isCurrentGuessSameCharacter = () =>
      character.toLowerCase() ===
      guessedWord[idx]?.current?.value.toLowerCase();

    const isCurrentGuessInWord = () =>
      !isCurrentGuessSameCharacter() &&
      word.join("").includes(guessedWord[idx]?.current?.value);

    //when the current letter is in the right place
    if (isCurrentGuessSameCharacter() && guessedWord[idx].current) {
      return (guessedWord[idx].current.classList =
        `border-2 rounded-sm h-62.5 inset bg-green-500`);
    }
    //when the current letter is in the word but not the right place
    if (isCurrentGuessInWord() && guessedWord[idx].current) {
      return (guessedWord[idx].current.classList =
        `border-2 rounded-sm h-62.5 inset bg-yellow-500`);
    }
    //otherwise keep it white
    guessedWord[idx].current.classList =
      `border-2 rounded-sm h-62.5 inset bg-white`;
  });
  const guessedWordValues = guessedWord.map(
    (character) => character.current && character.current?.value,
  );
  updateFn((prevState: GameState) => ({
    attempts: prevState.attempts + 1,
    guessedCharacters: prevState.guessedCharacters.concat(guessedWordValues),
    guessedWords: prevState.guessedWords.concat(
      guessedWord.map((character) => character?.current?.value).join(""),
    ),
  }));
};
