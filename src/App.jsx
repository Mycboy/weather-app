import { useState } from 'react'
import Nav from './component/Nav'
import Body from './component/body'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Body />
    </>
  )
}

export default App
