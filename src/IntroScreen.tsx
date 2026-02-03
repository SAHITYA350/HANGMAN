import { useState, useRef, useEffect } from "react"
import * as Tone from "tone"

type Difficulty = "easy" | "medium" | "hard"

interface IntroScreenProps {
  onStart:        (diff: Difficulty) => void
  difficulty:     Difficulty
  setDifficulty:  (d: Difficulty) => void
  bestStreak:     number
}

export function IntroScreen({ onStart, difficulty, setDifficulty, bestStreak }: IntroScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoLoaded, setVideoLoaded] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onLoad = () => setVideoLoaded(true)
    v.addEventListener("loadeddata", onLoad)
    return () => v.removeEventListener("loadeddata", onLoad)
  }, [])

  const handleStart = async () => {
    // Start Tone.js audio context on user interaction
    try {
      await Tone.start()
      console.log("🔊 Audio enabled!")
    } catch (err) {
      console.warn("Audio blocked:", err)
    }
    onStart(difficulty)
  }

  return (
    <div className="intro-root">
      {/* ── floating bg glows ── */}
      <div className="intro-glow intro-glow-1" aria-hidden />
      <div className="intro-glow intro-glow-2" aria-hidden />
      <div className="intro-glow intro-glow-3" aria-hidden />

      {/* ── video hero ── */}
      <div className="intro-video-container">
        {/*
          ───────────────────────────────────────────────────
          PUT YOUR VIDEO FILE HERE
          Replace the `src` attribute with your video path:
            src="/videos/intro.mp4"
          Supported formats: mp4, webm, ogv
          ───────────────────────────────────────────────────
        */}
        <video
          ref={videoRef}
          className="intro-video"
          autoPlay
          muted
          loop
          playsInline
          src="/videos/intro.mp4"        
        />

        {/* Fallback / overlay when no video or while loading */}
        <div className={`intro-video-fallback ${videoLoaded ? "hidden" : ""}`}>
          {/* Animated hangman silhouette */}
          <svg viewBox="0 0 200 260" className="intro-silhouette" aria-hidden>
            {/* gallows */}
            <line x1="20"  y1="250" x2="180" y2="250" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
            <line x1="40"  y1="250" x2="40"  y2="10"  stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
            <line x1="40"  y1="10"  x2="140" y2="10"  stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
            <line x1="140" y1="10"  x2="140" y2="50"  stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
            {/* head */}
            <circle cx="140" cy="68" r="18" stroke="currentColor" strokeWidth="5" fill="none" className="silhouette-head"/>
            {/* body */}
            <line x1="140" y1="86"  x2="140" y2="160" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className="silhouette-body"/>
            {/* arms */}
            <line x1="140" y1="110" x2="105" y2="140" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className="silhouette-arm-l"/>
            <line x1="140" y1="110" x2="175" y2="140" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className="silhouette-arm-r"/>
            {/* legs */}
            <line x1="140" y1="160" x2="108" y2="200" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className="silhouette-leg-l"/>
            <line x1="140" y1="160" x2="172" y2="200" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className="silhouette-leg-r"/>
          </svg>
        </div>

        {/* dark overlay so text is always readable */}
        <div className="intro-video-overlay" />
      </div>

      {/* ── centred content ── */}
      <div className="intro-content">
        {/* Streak badge */}
        {bestStreak > 0 && (
          <div className="intro-streak-badge">🏆 Best Streak: {bestStreak}</div>
        )}

        {/* Title */}
        <h1 className="intro-title">
          <span className="intro-title-line intro-title-line-1">HANG</span>
          <span className="intro-title-line intro-title-line-2">MAN</span>
        </h1>

        {/* Tagline */}
        <p className="intro-tagline">Can you guess the word before time runs out?</p>

        {/* Difficulty chooser */}
        <div className="intro-diff-group">
          {(["easy", "medium", "hard"] as Difficulty[]).map(d => (
            <button
              key={d}
              className={`intro-diff-btn diff-opt-${d} ${difficulty === d ? "active" : ""}`}
              onClick={() => setDifficulty(d)}
            >
              {d === "easy"   && "🟢 "}
              {d === "medium" && "🟡 "}
              {d === "hard"   && "🔴 "}
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>

        {/* How-to tiny */}
        <p className="intro-howto">
          Type a letter or tap the keyboard below.. <br /> <kbd>RESTART</kbd> anytime
        </p>

        {/* Play button */}
        <button className="intro-play-btn" onClick={handleStart}>
          <span className="intro-play-icon">▶</span>
          <span>PLAY NOW</span>
        </button>
      </div>
    </div>
  )
}