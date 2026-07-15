# Royal Pairs 🃏 — Neumorphic Memory Matching Game

A beautifully designed, tactile, and highly responsive **6x6 Memory Card Matching Game** built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. 

The app features a modern **neumorphic visual style** (soft inset and outset shadows), sleek pastel color accents, and interactive **3D card-flip animations**.

---

## 🎮 Game Rules
1. **The Grid**: The board consists of a 6x6 grid of 36 face-down cards (representing 18 matching pairs).
2. **Flipping Cards**: Clicking a card flips it face-up to reveal its playing card suit and rank. You flip two cards at a time.
3. **Finding Matches**:
   - If the two flipped cards match, they stay face-up and are marked as "solved" with a tactile pressed-down (inset shadow) state.
   - If they don't match, they flip back face-down after a brief 1-second delay.
4. **Moves Counter**: One "Move" is counted for each pair of cards flipped.
5. **The Timer**: A running timer starts automatically on your very first card flip and stops when you match all 18 pairs.
6. **Victory Screen**: Once all pairs are matched, a congratulatory modal pop-up shows your final stats (moves and time taken) with a tactile button to play again and reshuffle.
7. **Restart Anytime**: A "Restart Game" button allows you to reset the board, timer, and move count at any point.

---

## 🛠️ Tech Stack & Key Features
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + Custom Neumorphic shadow utilities
- **State Management**: Built-in React Hooks (`useState`, `useEffect`, `useCallback`, `useRef`) for clean, decoupled game state.
- **Edge-Case Prevention**:
  - Click-lockouts to prevent flipping a 3rd card during match evaluations.
  - Ignoring clicks on already matched or face-up cards.
  - Efficient random deck shuffling using the **Fisher-Yates Shuffle** algorithm.
- **Responsive Layout**: Designed mobile-first, adapting gracefully from small screens up to 4K monitors.

---

## 🚀 How to Run Locally

### 1. Clone the repository (or go to the project directory)
```bash
cd flipGame
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the local development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to play the game!

### 4. Build for production
```bash
npm run build
npm start
```

---

## ☁️ How to Deploy

### Option A: Deploy via GitHub (Recommended)
This is the easiest way to deploy and automatically sets up continuous deployment (CD).

1. **Create a GitHub Repository**:
   - Go to [github.com/new](https://github.com/new).
   - Name your repository (e.g., `neumorphic-memory-game`) and click **Create repository**.
2. **Push your code to GitHub**:
   Run the following commands in your local project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Neumorphic Memory Matching Game"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```
3. **Import to Vercel**:
   - Log in to your [Vercel Dashboard](https://vercel.com).
   - Click **Add New...** -> **Project**.
   - Import your newly created GitHub repository.
   - Vercel will automatically detect Next.js settings. Click **Deploy**.
   - Every time you push updates to GitHub, Vercel will automatically redeploy!

### Option B: Deploy via Vercel CLI
If you want to deploy directly from your command line:

1. **Install Vercel CLI globally** (if not already installed):
   ```bash
   npm install -g vercel
   ```
2. **Run Vercel login** (if not logged in):
   ```bash
   vercel login
   ```
3. **Deploy the project**:
   Run the following command from the root of your project:
   ```bash
   vercel
   ```
   Follow the interactive prompts:
   - *Set up and deploy?* Yes
   - *Which scope?* (Choose your account)
   - *Link to existing project?* No
   - *What's your project's name?* `neumorphic-memory-game`
   - *In which directory?* `./`
   - *Want to modify settings?* No
4. **Deploy to Production**:
   Once the preview deployment completes, push to production using:
   ```bash
   vercel --prod
   ```

---

## 🗂️ Project Structure
```text
flipGame/
├── public/                 # Static assets (favicons, logos)
├── src/
│   ├── app/
│   │   ├── globals.css     # Tailwind styling + custom neumorphic shadows & 3D card animations
│   │   ├── layout.tsx      # Main layout wrapper
│   │   └── page.tsx        # Main game page & header wiring
│   ├── components/
│   │   ├── Board.tsx       # 6x6 responsive card grid container
│   │   ├── Card.tsx        # Card face/back rendering with 3D flip effect
│   │   ├── Stats.tsx       # Moves counter & timer component
│   │   └── WinModal.tsx    # Victory status & statistics popup
│   └── hooks/
│       └── useMemoryGame.ts # Decoupled memory matching logic, shuffle, and timer hook
├── package.json
├── tsconfig.json
└── README.md
```
