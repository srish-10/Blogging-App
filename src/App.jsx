import { useState } from 'react'

import './App.css'
import Header from './Components/header/Header'
import BlogApp from './Components/BlogApp/BlogApp'

function App() {


  return (
    <>
      <Header />
      <main>
        <BlogApp />
      </main>
    </>
  )
}

export default App
