
import { Route, Routes } from 'react-router-dom'
import './App.css'

import Home from './assets/compenents/Routes/Home'
import MovieDetailes from './assets/compenents/Routes/MovieDetailes'
import Favorites from './assets/compenents/Routes/Favorites'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/poli/:id" element={<MovieDetailes />} />
      <Route path="*" element={<h1>404 Not Found okkkkkknp</h1>} />
    </Routes>
  )
}

export default App
