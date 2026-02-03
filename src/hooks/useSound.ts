import { useEffect, useRef, useCallback } from "react"
import * as Tone from "tone"

/**
 * ─────────────────────────────────────────────────────────
 *  SOUND MAP  –  put your audio file paths here.
 *  Supported: .mp3  .wav  .ogg  .webm
 *
 *  If a file is missing / empty the hook silently skips it.
 *  You can also swap in a CDN URL (must be CORS-enabled).
 * ─────────────────────────────────────────────────────────
 */
const SOUND_MAP: Record<string, string> = {
  keyclick:  "/sounds/keyclick.mp3",   // keyboard tap
  correct:   "/sounds/correct.mp3",    // right letter
  wrong:     "/sounds/wrong.mp3",      // wrong letter
  win:       "/sounds/win.mp3",        // you won!
  lose:      "/sounds/lose.mp3",       // you lost
  intro:     "/sounds/intro.mp3",      // game-start jingle
}

type SoundId = keyof typeof SOUND_MAP

let toneStarted = false

export function useSound(id: SoundId) {
  const playerRef = useRef<Tone.Player | null>(null)
  const loadedRef = useRef(false)

  useEffect(() => {
    const src = SOUND_MAP[id]
    if (!src) return

    let cancelled = false

    async function init() {
      if (cancelled) return
      
      try {
        const p = new Tone.Player({
          url: src,
          onload: () => {
            if (!cancelled) {
              loadedRef.current = true
              console.log(`✓ Loaded: ${id}`)
            }
          },
          onerror: (err) => {
            console.error(`✗ Failed to load ${id}:`, err)
          }
        }).toDestination()
        
        playerRef.current = p
      } catch (err) {
        console.error(`✗ Error creating player for ${id}:`, err)
      }
    }
    
    init()

    return () => {
      cancelled = true
      if (playerRef.current) {
        try {
          playerRef.current.dispose()
        } catch {}
      }
      playerRef.current = null
      loadedRef.current = false
    }
  }, [id])

  const play = useCallback(async () => {
    // Start Tone.js context on first interaction
    if (!toneStarted) {
      try {
        await Tone.start()
        toneStarted = true
        console.log("🔊 Tone.js started!")
      } catch (err) {
        console.error("Failed to start Tone.js:", err)
        return
      }
    }

    const p = playerRef.current
    if (!p || !loadedRef.current) {
      console.warn(`⚠️ Sound not ready: ${id}`)
      return
    }

    try {
      if (p.state === "started") {
        p.stop()
      }
      p.start()
    } catch (err) {
      console.error(`Error playing ${id}:`, err)
    }
  }, [id])

  return play
}