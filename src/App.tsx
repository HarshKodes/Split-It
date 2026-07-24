import { useState } from 'react'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [dark, setDark] = useState(false)

  return (
    <div className={`App ${dark ? 'dark' : ''}`}>
      <header className="App-header">
        <img src={viteLogo} className="App-logo" alt="logo" />
        <h1>🚀 Welcome to Split‑it Demo</h1>
        <img src={heroImg} className="Hero-img" alt="hero" />

        <p>
          <button type="button" onClick={() => setCount(count + 1)}>
            You clicked {count} times
          </button>
        </p>

        <p>
          <button type="button" onClick={() => setDark(!dark)}>
            Toggle {dark ? 'Light' : 'Dark'} Mode
          </button>
        </p>

        <p className="tagline">
          Built with <strong>React + Vite</strong>
        </p>
      </header>
    </div>
  )
}

export default App
