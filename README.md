# 🎮 HANGMAN – The Ultimate Word Guessing Game
<img width="1524" height="881" alt="image" src="https://github.com/user-attachments/assets/87be2888-0d08-493d-ad06-20a4e162b899" />

A modern, incredibly fun Hangman game built with **React**, **TypeScript** and **Tone.js**. Features stunning animations, sound effects, multiple difficulty levels, and full responsive design for all devices.

![Hangman Game](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=for-the-badge&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite)

---

## ✨ Features

### 🎯 Game Features
- **3 Difficulty Levels**
  - 🟢 **Easy**: 8 lives, short words (3-5 letters)
  - 🟡 **Medium**: 6 lives, medium words (5-7 letters)
  - 🔴 **Hard**: 5 lives, long words (7-15 letters)

- **Smart Word Selection**: 1,121+ unique English words
- **Streak Tracking**: Current streak + all-time best streak
- **Lives System**: Visual heart-based lives counter
- **Wrong Letters Display**: See all your incorrect guesses at a glance

### 🎨 Visual Design
- **Dark Neon-Noir Theme**: Stunning gradient accents with cyan, violet, and pink
- **Animated Intro Screen**: Video background support with SVG fallback
- **Floating Background Particles**: Dynamic ambient animation
- **Smooth Transitions**: Every interaction feels polished
- **Confetti Animation**: Celebrate wins with particle effects
- **Body Part Reveals**: Hangman drawing animates in piece-by-piece
- **Responsive Letter Slots**: Beautiful word display with glow effects

### 🔊 Sound Design
- **6 Custom Sound Effects**:
  - 🎹 Key click (typing feedback)
  - ✅ Correct letter
  - ❌ Wrong letter
  - 🎉 Win jingle
  - 💀 Lose sound
  - 🎵 Game start intro

### 📱 Responsive Design
- **Desktop**: Full-screen immersive experience
- **Tablet**: Optimized layout for iPad & Surface
- **Mobile**: Perfect on iPhone, Android (tested down to 320px width)
- **Touch & Click**: Works with mouse, keyboard, and touch

### ⌨️ Keyboard Support
- **QWERTY Layout**: Natural typing experience
- **Physical Keyboard**: Type letters directly
- **Touch Keyboard**: On-screen buttons for mobile
- **Enter to Restart**: Quick replay shortcut

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or download this project**

2. **Install dependencies**
```bash
npm install
```

That's it! Only one extra package needed: **Tone.js** (for sound effects)

3. **Run the development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

---

## 📁 Project Structure

```
hangman/
├── public/
│   ├── sounds/                   # 🔊 Sound effects folder
│   │   ├── keyclick.mp3
│   │   ├── correct.mp3
│   │   ├── wrong.mp3
│   │   ├── win.mp3
│   │   ├── lose.mp3
│   │   └── intro.mp3
│   └── videos/                   # 🎬 Intro video (optional)
│       └── intro.mp4
│
├── src/
│   ├── hooks/
│   │   └── useSound.ts           # 🎵 Sound hook (Tone.js)
│   │
│   ├── App.tsx                   # 🎮 Main game logic & state
│   ├── IntroScreen.tsx           # 🎬 Welcome screen with video
│   ├── GameOverModal.tsx         # 🏆 Win/lose modal with confetti
│   ├── HangmanDrawing.tsx        # 🎨 Animated SVG hangman
│   ├── HangmanWord.tsx           # 🔤 Letter slots display
│   ├── Keyboard.tsx              # ⌨️ QWERTY keyboard component
│   ├── main.tsx                  # ⚛️ React entry point
│   ├── index.css                 # 💎 All styles (20KB of beauty)
│   └── wordList.json             # 📚 1,121 unique words
│
├── vite.config.ts                # ⚡ Vite + Tailwind config
├── package.json
├── README.md                     # 📖 You are here!
└── SETUP.md                      # 🛠️ Detailed setup guide
```

---

## 🔊 Sound Setup

### Step 1: Create the sounds folder
```bash
mkdir -p public/sounds
```

### Step 2: Download free sound effects

**Quick Links:**
- [Freesound.org](https://freesound.org) – Largest free sound library
- [Mixkit](https://mixkit.co/free-sound-effects/game/) – Game SFX pack
- [Pixabay](https://pixabay.com/sound-effects/) – Royalty-free sounds

**Required files** (rename after download):
```
public/sounds/
├── keyclick.mp3   ← Keyboard tap sound
├── correct.mp3    ← Success beep
├── wrong.mp3      ← Error buzz
├── win.mp3        ← Victory jingle
├── lose.mp3       ← Game over sound
└── intro.mp3      ← Game start music
```

### Step 3: Test sounds
1. Run `npm run dev`
2. Open browser DevTools (F12) → Console
3. Click "PLAY NOW"
4. You should see: `🔊 Audio enabled!` and `✓ Loaded: intro`

**Troubleshooting:**
- ❌ **"Failed to load"** → Check file paths & names match exactly
- ❌ **No sound on click** → Open DevTools Console for error messages
- ✅ **"Loaded" appears** → Sounds are working!

---

## 🎬 Video Setup (Optional)

The intro screen supports a background video for extra flair!

### Add your video:
1. Place video in `public/videos/intro.mp4`
2. Open `src/IntroScreen.tsx`
3. Find the `<video>` tag:
```tsx
<video
  src="/videos/intro.mp4"           // ← Your video path
  poster="/videos/poster.jpg"        // ← Optional poster image
  autoPlay
  muted
  loop
  playsInline
/>
```

**Supported formats:** `.mp4`, `.webm`, `.ogv`

**No video?** No problem! The intro has a beautiful animated SVG hangman as fallback.

---

## 🎨 Customization

### Change Colors

Open `src/index.css` and edit the CSS variables:

```css
:root {
  --accent-cyan:    #06b6d4;   /* Primary accent */
  --accent-violet:  #a855f7;   /* Gradient partner */
  --accent-pink:    #ec4899;   /* Tertiary accent */
  --accent-green:   #22c55e;   /* Correct / Win */
  --accent-red:     #ef4444;   /* Wrong / Lose */
  --accent-amber:   #f59e0b;   /* Medium difficulty */
  
  --bg-deep:        #0a0e1a;   /* Background */
  --bg-card:        #131828;   /* Card backgrounds */
}
```

### Change Fonts

Edit the `@import` at the top of `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;500;600;700&display=swap');
```

Then update the font families:
```css
.intro-title { font-family: 'Orbitron', sans-serif; }    /* Display font */
html, body   { font-family: 'Rajdhani', sans-serif; }    /* Body font */
```

### Add More Words

Edit `src/wordList.json` and add your words:
```json
[
  "able",
  "about",
  "your-custom-word"
]
```

### Adjust Difficulty

Edit `App.tsx` to change the difficulty settings:
```tsx
const DIFFICULTY_CONFIG = {
  easy:   { maxWrong: 8, minLen: 3, maxLen: 5 },
  medium: { maxWrong: 6, minLen: 5, maxLen: 7 },
  hard:   { maxWrong: 5, minLen: 7, maxLen: 15 },
}
```

---

## 🐛 Troubleshooting

### Sounds not playing?
1. **Check Console** (F12) for error messages
2. **Verify file paths**: Must be `/sounds/` not `./sounds/`
3. **Click "PLAY NOW" first**: Browsers require user interaction for audio
4. **Check file format**: Use `.mp3` (most compatible)

### Video not showing?
1. **Check path**: Use `/videos/intro.mp4` not `./videos/intro.mp4`
2. **Check format**: `.mp4` works best (H.264 codec)
3. **File too large?** Keep under 10MB for fast loading

### Build errors?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### TypeScript errors?
Make sure you have all type definitions:
```bash
npm install --save-dev @types/react @types/react-dom
```

---

## 📦 Build for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

Output goes to `dist/` folder – ready to deploy!

---

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
Drag & drop the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

### GitHub Pages
```bash
npm run build
# Push dist/ folder to gh-pages branch
```

---

## 🎮 How to Play

1. **Choose difficulty**: Easy, Medium, or Hard
2. **Click "PLAY NOW"**
3. **Guess letters**: Type on keyboard or click on-screen buttons
4. **Win**: Guess all letters before running out of lives
5. **Build streaks**: Try to win multiple games in a row!

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `A-Z` | Guess a letter |
| `Enter` | Restart / New word |

---

## 🏆 Features Roadmap

- [ ] Leaderboard (global high scores)
- [ ] Hints system (reveal random letter)
- [ ] Categories (Animals, Countries, Movies, etc.)
- [ ] Multiplayer mode
- [ ] Custom word lists upload
- [ ] Dark/Light theme toggle
- [ ] Achievement badges
- [ ] Timer mode (speed challenge)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework |
| **TypeScript** | Type safety |
| **Vite** | Build tool & dev server |
| **Tailwind CSS 4** | Styling framework |
| **Tone.js** | Audio playback |
| **Google Fonts** | Orbitron + Rajdhani |

---

## 📜 License

MIT License – Free to use, modify, and distribute!

---

## 🙏 Credits

**Design & Development**: Built with love and attention to every detail

**Fonts**:
- Orbitron by Matt McInerney
- Rajdhani by Indian Type Foundry

**Sound Effects**: Use free sounds from:
- [Freesound.org](https://freesound.org)
- [Mixkit](https://mixkit.co)
- [Pixabay](https://pixabay.com)

---

## 💬 Support

Having issues? Check:
1. **SETUP.md** – Detailed setup instructions
2. **Console (F12)** – Error messages
3. **GitHub Issues** – Report bugs

---

## ⭐ Show Your Support

If you enjoyed this game:
- ⭐ Star this repository
- 🐦 Share on social media
- 🎮 Challenge your friends!

---

**Built with ❤️ and a lot of ☕**

**[⬆ Back to Top](#-hangman--the-ultimate-word-guessing-game)**"# HANGMAN" 
