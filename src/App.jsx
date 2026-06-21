import React from 'react'
import Navbar from './components/Navbar.jsx'
import AllPages from './Pages/AllPages.jsx'

const App = () => {
  return (
    <div className='m-h-screen pt-25 bg-gradient-to-b from-slate-700 via-slate-900 to-slate-950'>
      <Navbar />
      <AllPages />  
    </div>
  )
}

export default App