import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [newTodo, setNewTodo] = useState('')
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('todos')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    const text = newTodo.trim()
    if (!text) return
    setTodos((t) => [{ id: Date.now(), text, done: false }, ...t])
    setNewTodo('')
  }

  const toggleTodo = (id) => {
    setTodos((t) => t.map(x => x.id === id ? { ...x, done: !x.done } : x))
  }

  const removeTodo = (id) => {
    setTodos((t) => t.filter(x => x.id !== id))
  }

  return (
    <div className="app">
      <Header theme={theme} onToggleTheme={() => setTheme(t => t === 'light' ? 'dark' : 'light')} />

      <main className="container">
        <section className="logos">
          <a href="https://vite.dev" target="_blank" rel="noreferrer">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank" rel="noreferrer">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </section>

        <h1>Vite + React — Demo funcional</h1>

        <div className="card">
          <button className="btn" onClick={() => setCount((c) => c + 1)}>
            count is {count}
          </button>
          <p>
            Edit <code>src/App.jsx</code> and save to test HMR
          </p>
        </div>

        <section className="todo">
          <h2>Mini-todo (persistente)</h2>
          <form onSubmit={addTodo} className="todo-form">
            <input
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Añade una tarea y pulsa Enter"
              aria-label="Nueva tarea"
            />
            <button className="btn" type="submit">Añadir</button>
          </form>

          <ul className="todo-list">
            {todos.length === 0 && <li className="muted">No hay tareas</li>}
            {todos.map(t => (
              <li key={t.id} className={t.done ? 'done' : ''}>
                <label>
                  <input type="checkbox" checked={t.done} onChange={() => toggleTodo(t.id)} />
                  <span className="todo-text">{t.text}</span>
                </label>
                <button className="small" onClick={() => removeTodo(t.id)} aria-label={`Eliminar ${t.text}`}>✕</button>
              </li>
            ))}
          </ul>
        </section>

        <p className="read-the-docs">
          Click en los logos para documentacion. Tema actual: <strong>{theme}</strong>
        </p>
      </main>

      <Footer />
    </div>
  )
}

export default App
