import { useState } from 'react'

export const Counter = () => {
  const [count, setCount] = useState(0)

  const handleIncrement = () => {
    setCount((value) => value + 1)
    console.log(count)
  }

  const handleDecrement = () => {
    setCount((value) => value - 1)
    console.log(count)
  }

  console.log('Counter: ', count)

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  )
}
