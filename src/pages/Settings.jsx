import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext'

export default function Settings() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  const handleChange = (event) => {
    toggleTheme(event.target.value)
  }

  return (
    <div style={{ padding: '1rem', textAlign: 'center' }}>
      <h1>Settings</h1>

      <label htmlFor="theme">Choose theme: </label>
      <select id="theme" value={theme} onChange={handleChange}>
        <option value="light">PK</option>
        <option value="dark">darkPK</option>
      </select>
    </div>
  )
}
