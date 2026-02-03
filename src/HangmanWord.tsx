interface HangmanWordProps {
  guessedLetters: string[]
  wordToGuess:    string
  reveal:         boolean
}

export function HangmanWord({ guessedLetters, wordToGuess, reveal }: HangmanWordProps) {
  return (
    <div className="word-row">
      {wordToGuess.split("").map((letter, i) => {
        const guessed  = guessedLetters.includes(letter)
        const revealed = !guessed && reveal

        return (
          <span
            key={i}
            className={`letter-slot ${guessed ? "guessed" : ""} ${revealed ? "revealed" : ""}`}
          >
            <span className="letter-char">
              {guessed || reveal ? letter.toUpperCase() : "\u00A0"}
            </span>
          </span>
        )
      })}
    </div>
  )
}