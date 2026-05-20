import { create } from "zustand";
export type GuessesStateObject = {
  guesses: Array<string>;
};
export const useGuesses = create((set) => ({
  guesses: ["tester"],
  incrementGuesses: (guess: string) =>
    set((state: GuessesStateObject) => ({
      guesses: state.guesses.push(guess),
    })),
  clearGuesses: () => set({ guesses: [] }),
}));
