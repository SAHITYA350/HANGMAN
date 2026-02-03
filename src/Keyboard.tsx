const ROWS = [
  ["q","w","e","r","t","y","u","i","o","p"],
  ["a","s","d","f","g","h","j","k","l"],
  ["z","x","c","v","b","n","m"],
]

interface KeyboardProps {
  disabled:         boolean
  activeLetters:    string[]
  inactiveLetters:  string[]
  addGuessedLetter: (letter: string) => void
}

export function Keyboard({ activeLetters, inactiveLetters, addGuessedLetter, disabled }: KeyboardProps) {
  return (
    <div className="keyboard-root">
      {ROWS.map((row, ri) => (
        <div key={ri} className="keyboard-row">
          {row.map(key => {
            const isActive   = activeLetters.includes(key)
            const isInactive = inactiveLetters.includes(key)
            const isDisabled = isActive || isInactive || disabled

            let state = ""
            if (isActive)   state = "active"
            if (isInactive) state = "inactive"

            return (
              <button
                key={key}
                className={`key-btn ${state}`}
                disabled={isDisabled}
                onClick={() => addGuessedLetter(key)}
                aria-label={`Letter ${key}`}
              >
                {key.toUpperCase()}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}