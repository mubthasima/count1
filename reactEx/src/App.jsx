import React, { useState } from 'react'

function App() {
  let [count,setCount]=useState(0)
  function increase()
  {
    setCount(count+1)
  }
  function decrease()
  {
    setCount(count-1)
  }
  return (
    <>
    <h1>{count}</h1>
    <button onClick={increase}>add</button>
    <button onClick={decrease}>substract</button>
    </>
  )
}

export default App