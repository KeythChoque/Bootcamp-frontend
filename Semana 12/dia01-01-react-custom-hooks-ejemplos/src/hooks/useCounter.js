import { useState } from "react"

export const useCounter = () => {
  const [count, setCount] = useState(0) // inicializamos la variable

  const decrement = () => setCount(count - 1)

  const increment = () => setCount(count + 1)

  return {
    count,
    decrement,
    increment
  }
}