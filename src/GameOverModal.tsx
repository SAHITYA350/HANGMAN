import { useEffect, useRef } from "react"

interface GameOverModalProps {
  won:            boolean
  word:           string
  streak:         number
  bestStreak:     number
  onPlayAgain:    () => void
  onChangeMode:   () => void
}

export function GameOverModal({
  won, word, streak, bestStreak, onPlayAgain, onChangeMode
}: GameOverModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // ── confetti rain on WIN ────────────────────────────────
  useEffect(() => {
    if (!won) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")!
    let w = canvas.width  = canvas.offsetWidth
    let h = canvas.height = canvas.offsetHeight
    let animId: number

    const colours = ["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#ff922b","#cc5de8","#fff"]
    const pieces: { x:number; y:number; vx:number; vy:number; r:number; col:string; rot:number; vr:number }[] = []
    for (let i = 0; i < 120; i++) {
      pieces.push({
        x: Math.random() * w,
        y: Math.random() * h - h,
        vx: (Math.random() - .5) * 3,
        vy: Math.random() * 4 + 2,
        r: Math.random() * 6 + 3,
        col: colours[Math.floor(Math.random() * colours.length)],
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - .5) * .2,
      })
    }

    function draw() {
      ctx.clearRect(0, 0, w, h)
      for (const p of pieces) {
        p.x  += p.vx
        p.y  += p.vy
        p.rot += p.vr
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w }
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.col
        ctx.fillRect(-p.r, -p.r * .4, p.r * 2, p.r * .8)
        ctx.restore()
      }
      animId = requestAnimationFrame(draw)
    }
    draw()

    const onResize = () => {
      w = canvas.width  = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    window.addEventListener("resize", onResize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", onResize) }
  }, [won])

  return (
    <div className="modal-backdrop">
      {/* confetti canvas (win only) */}
      {won && <canvas ref={canvasRef} className="modal-confetti" />}

      <div className={`modal-card ${won ? "modal-won" : "modal-lost"}`}>
        {/* emoji */}
        <div className="modal-emoji">{won ? "🎉" : "💀"}</div>

        {/* title */}
        <h2 className={`modal-title ${won ? "modal-title-won" : "modal-title-lost"}`}>
          {won ? "YOU WIN!" : "GAME OVER"}
        </h2>

        {/* word reveal */}
        <p className="modal-word-label">
          {won ? "You guessed" : "The word was"}
        </p>
        <p className="modal-word">{word.toUpperCase()}</p>

        {/* stats row */}
        <div className="modal-stats">
          <div className="modal-stat-item">
            <span className="modal-stat-num">🔥 {streak}</span>
            <span className="modal-stat-label">Streak</span>
          </div>
          <div className="modal-stat-item">
            <span className="modal-stat-num">🏆 {bestStreak}</span>
            <span className="modal-stat-label">Best</span>
          </div>
        </div>

        {/* buttons */}
        <div className="modal-buttons">
          <button className="modal-btn modal-btn-primary" onClick={onPlayAgain}>
            {won ? "▶ Play Again" : "🔄 Try Again"}
          </button>
          <button className="modal-btn modal-btn-secondary" onClick={onChangeMode}>
            ⚙️ Change Mode
          </button>
        </div>
      </div>
    </div>
  )
}