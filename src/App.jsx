import React from 'react'
import NavBar from './components/NavBar'
import Banner from './components/Banner'
import Movies from './components/Movie'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import './index.css'
import WatchList from './components/WatchList'
function App() {
  return (
    <div>
      <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<>  <Banner/><Movies/> </>}/>
        <Route path="/watchlist" element={<><WatchList/></>}/>
      </Routes>
      </BrowserRouter></div>
  )
}

export default App