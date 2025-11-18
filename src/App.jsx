import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Kanban from './pages/Kanban'
import About from './pages/About'
import Settings from './pages/Settings'

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Kanban />} />
        <Route path="/kanban" element={<Kanban />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  )
}
