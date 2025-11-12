import { useState } from 'react'
import ColorPalette from './ColorPallette'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ColorPalette/>
    </>
  )
}

export default App;
