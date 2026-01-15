import React from 'react'
import Counter from './Components/Counter'
import './App.css'
import useCounter from './Components/useCounter'

const App = () => {

  // custum Hook

  const {countHook,incrementHook,decrementHook} =useCounter()
  return (
    <div>
      <h1>Simple Counter</h1>
      <Counter render={({count,increment,deccrement,reset})=>(
        <>
            <h1>{count}</h1>
            <button style={{margin:'12px'}} onClick={increment}>+</button>
            <button style={{margin:'12px'}} onClick={deccrement}>-</button>
            <button style={{margin:'12px'}} onClick={reset}>Reset</button>
        </>
      )}/>

      <h2>Progresh Bar</h2>

      <Counter render={({count,increment})=>(
        <>
        <progress value={count} max={10}/>
        <p>Progress:{count}/10</p>
        <button onClick={increment}>Increment</button>
        </>
      )}/>

      <h2>Custom Hook</h2>
      <h1>{countHook}</h1>
      <button style={{margin:'12px'}} onClick={incrementHook}>+</button>
      <button style={{margin:'12px'}} onClick={decrementHook}>-</button>
    </div>
  )
}

export default App
