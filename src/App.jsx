import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LandingPage from './pages/LandingPage'
import MateriPage from './pages/MateriPage'
import Tugas1 from './pages/Tugas1'

function App() {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  return (
    <div className="app">
      {!isLanding && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/materi" element={<MateriPage />} />
          <Route path="/tugas/1" element={<Tugas1 />} />
          {/* Tambahkan route baru di sini untuk tugas berikutnya */}
          {/* <Route path="/tugas/2" element={<Tugas2 />} /> */}
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
