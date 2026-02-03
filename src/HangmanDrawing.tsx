interface HangmanDrawingProps {
  numberOfGuesses: number
  maxGuesses:      number
}

export function HangmanDrawing({ numberOfGuesses, maxGuesses }: HangmanDrawingProps) {
  // Visibility booleans driven by wrong-guess count
  // We always show 6 body parts regardless of maxGuesses; they just appear sooner on harder diffs
  const thresholds = maxGuesses <= 5
    ? [1, 2, 3, 4, 4, 5]          // hard  – arms appear together
    : maxGuesses <= 6
      ? [1, 2, 3, 3, 5, 6]        // medium
      : [1, 2, 3, 4, 6, 7]        // easy

  const show = thresholds.map(t => numberOfGuesses >= t)
  const [showHead, showBody, showArmL, showArmR, showLegL, showLegR] = show

  return (
    <div className="hangman-svg-wrap">
      <svg viewBox="0 0 220 280" className="hangman-svg" aria-label="Hangman drawing">
        {/* ── gallows (always visible) ── */}
        <line x1="10"  y1="270" x2="210" y2="270" stroke="#cbd5e1" strokeWidth="7" strokeLinecap="round" />
        <line x1="40"  y1="270" x2="40"  y2="10"  stroke="#cbd5e1" strokeWidth="7" strokeLinecap="round" />
        <line x1="40"  y1="10"  x2="150" y2="10"  stroke="#cbd5e1" strokeWidth="7" strokeLinecap="round" />
        {/* brace */}
        <line x1="40"  y1="50"  x2="75"  y2="10"  stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
        {/* rope */}
        <line x1="150" y1="10"  x2="150" y2="55"  stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 3" />

        {/* ── HEAD ── */}
        <g className={`body-part ${showHead ? "visible" : ""}`}>
          <circle
            cx="150" cy="75" r="20"
            stroke="#f1f5f9" strokeWidth="5" fill="none"
            className={showHead && numberOfGuesses >= maxGuesses ? "head-dead" : ""}
          />
          {/* eyes */}
          {numberOfGuesses < maxGuesses ? (
            <>
              <circle cx="143" cy="73" r="2.5" fill="#f1f5f9" />
              <circle cx="157" cy="73" r="2.5" fill="#f1f5f9" />
            </>
          ) : (
            <>
              {/* X eyes */}
              <line x1="140" y1="70" x2="146" y2="76" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="146" y1="70" x2="140" y2="76" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="154" y1="70" x2="160" y2="76" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="160" y1="70" x2="154" y2="76" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
            </>
          )}
          {/* mouth */}
          {numberOfGuesses >= maxGuesses ? (
            <line x1="143" y1="82" x2="157" y2="82" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
          ) : (
            <path d="M143 82 Q150 87 157 82" stroke="#f1f5f9" strokeWidth="2" fill="none" />
          )}
        </g>

        {/* ── BODY ── */}
        <g className={`body-part ${showBody ? "visible" : ""}`}>
          <line x1="150" y1="95" x2="150" y2="175" stroke="#f1f5f9" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* ── LEFT ARM ── */}
        <g className={`body-part ${showArmL ? "visible" : ""}`}>
          <line x1="150" y1="115" x2="118" y2="148" stroke="#f1f5f9" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* ── RIGHT ARM ── */}
        <g className={`body-part ${showArmR ? "visible" : ""}`}>
          <line x1="150" y1="115" x2="182" y2="148" stroke="#f1f5f9" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* ── LEFT LEG ── */}
        <g className={`body-part ${showLegL ? "visible" : ""}`}>
          <line x1="150" y1="175" x2="120" y2="220" stroke="#f1f5f9" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* ── RIGHT LEG ── */}
        <g className={`body-part ${showLegR ? "visible" : ""}`}>
          <line x1="150" y1="175" x2="180" y2="220" stroke="#f1f5f9" strokeWidth="5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}