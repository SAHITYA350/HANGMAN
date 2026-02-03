import { useCallback, useEffect, useState, useRef } from "react"
import { HangmanDrawing } from "./HangmanDrawing"
import { HangmanWord } from "./HangmanWord"
import { Keyboard } from "./Keyboard"
import { IntroScreen } from "./IntroScreen"
import { GameOverModal } from "./GameOverModal"
import { useSound } from "./hooks/useSound"
import words from "./wordList.json"

type GamePhase = "intro" | "playing" | "won" | "lost"
type Difficulty = "easy" | "medium" | "hard"

const DIFFICULTY_CONFIG = {
  easy:   { maxWrong: 8, minLen: 3, maxLen: 5 },
  medium: { maxWrong: 6, minLen: 5, maxLen: 7 },
  hard:   { maxWrong: 5, minLen: 7, maxLen: 15 },
}

function getWord(difficulty: Difficulty): string {
  const { minLen, maxLen } = DIFFICULTY_CONFIG[difficulty]
  const filtered = words.filter(w => w.length >= minLen && w.length <= maxLen)
  const pool = filtered.length ? filtered : words
  return pool[Math.floor(Math.random() * pool.length)].toLowerCase()
}

export default function App() {
  const [phase, setPhase]               = useState<GamePhase>("intro")
  const [difficulty, setDifficulty]     = useState<Difficulty>("medium")
  const [wordToGuess, setWordToGuess]   = useState(() => getWord("medium"))
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  const [streak, setStreak]             = useState(0)
  const [bestStreak, setBestStreak]     = useState(0)
  const containerRef                    = useRef<HTMLDivElement>(null)

  // ── sounds ──────────────────────────────────────────────
  const playKeyClick   = useSound("keyclick")
  const playCorrect    = useSound("correct")
  const playWrong      = useSound("wrong")
  const playWin        = useSound("win")
  const playLose       = useSound("lose")
  const playIntro      = useSound("intro")

  const maxWrong = DIFFICULTY_CONFIG[difficulty].maxWrong

  const incorrectLetters = guessedLetters.filter(l => !wordToGuess.includes(l))
  const isWinner         = wordToGuess.split("").every(l => guessedLetters.includes(l))
  const isLoser          = incorrectLetters.length >= maxWrong

  // ── phase transitions on win / lose ─────────────────────
  useEffect(() => {
    if (phase !== "playing") return
    if (isWinner) {
      playWin()
      const newStreak = streak + 1
      setStreak(newStreak)
      if (newStreak > bestStreak) setBestStreak(newStreak)
      setPhase("won")
    }
  }, [isWinner, phase])

  useEffect(() => {
    if (phase !== "playing") return
    if (isLoser) {
      playLose()
      setStreak(0)
      setPhase("lost")
    }
  }, [isLoser, phase])

  // ── keyboard input ──────────────────────────────────────
  const addGuessedLetter = useCallback((letter: string) => {
    if (phase !== "playing") return
    if (guessedLetters.includes(letter) || isLoser || isWinner) return

    playKeyClick()
    setGuessedLetters(prev => [...prev, letter])

    // schedule correct / wrong sound after state updates
    setTimeout(() => {
      if (wordToGuess.includes(letter)) playCorrect()
      else                              playWrong()
    }, 60)
  }, [guessedLetters, phase, isLoser, isWinner, wordToGuess])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!e.key.match(/^[a-z]$/i)) return
      e.preventDefault()
      addGuessedLetter(e.key.toLowerCase())
    }
    document.addEventListener("keypress", handler)
    return () => document.removeEventListener("keypress", handler)
  }, [addGuessedLetter])

  // ── helpers ─────────────────────────────────────────────
  const startGame = (diff: Difficulty = difficulty) => {
    setDifficulty(diff)
    setWordToGuess(getWord(diff))
    setGuessedLetters([])
    setPhase("playing")
    playIntro()
  }

  const playAgain = () => {
    setWordToGuess(getWord(difficulty))
    setGuessedLetters([])
    setPhase("playing")
    playIntro()
  }

  // ── INTRO ───────────────────────────────────────────────
  if (phase === "intro") {
    return (
      <IntroScreen
        onStart={startGame}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        bestStreak={bestStreak}
      />
    )
  }

  // ── GAME + MODALS ───────────────────────────────────────
  return (
    <div
      ref={containerRef}
      className="game-root"
    >
      {/* ── animated bg particles (CSS only) ── */}
      <div className="bg-particles" aria-hidden="true">
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i} className="particle" style={{ "--i": i } as any} />
        ))}
      </div>

      {/* ── header bar ── */}
      <header className="game-header">
        <div className="header-inner">
          <span className="header-title">⚔️ HANGMAN</span>
          <div className="header-stats">
            <span className="stat-pill">🔥 Streak: <strong>{streak}</strong></span>
            <span className="stat-pill">🏆 Best: <strong>{bestStreak}</strong></span>
            <span className={`stat-pill diff-pill diff-${difficulty}`}>
              {difficulty.toUpperCase()}
            </span>
          </div>
        </div>
      </header>

      {/* ── lives bar ── */}
      <div className="lives-bar">
        {Array.from({ length: maxWrong }, (_, i) => (
          <span
            key={i}
            className={`life-heart ${i < incorrectLetters.length ? "lost" : "alive"}`}
          >
            {i < incorrectLetters.length ? "🖤" : "❤️"}
          </span>
        ))}
      </div>

      {/* ── wrong letters ── */}
      <div className="wrong-letters">
        {incorrectLetters.map(l => (
          <span key={l} className="wrong-letter-chip">{l.toUpperCase()}</span>
        ))}
      </div>

      {/* ── hangman drawing ── */}
      <div className="drawing-wrap">
        <HangmanDrawing numberOfGuesses={incorrectLetters.length} maxGuesses={maxWrong} />
      </div>

      {/* ── word slots ── */}
      <HangmanWord
        reveal={phase === "lost"}
        guessedLetters={guessedLetters}
        wordToGuess={wordToGuess}
      />

      {/* ── on-screen keyboard ── */}
      <div className="keyboard-wrap">
        <Keyboard
          disabled={phase !== "playing"}
          activeLetters={guessedLetters.filter(l => wordToGuess.includes(l))}
          inactiveLetters={incorrectLetters}
          addGuessedLetter={addGuessedLetter}
        />
      </div>

      {/* ── WIN / LOSE modals ── */}
      {(phase === "won" || phase === "lost") && (
        <GameOverModal
          won={phase === "won"}
          word={wordToGuess}
          streak={streak}
          bestStreak={bestStreak}
          onPlayAgain={playAgain}
          onChangeMode={() => { setPhase("intro"); setStreak(0) }}
        />
      )}
    </div>
  )
}