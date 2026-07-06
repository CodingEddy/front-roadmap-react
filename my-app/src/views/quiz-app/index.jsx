import { useState } from 'react'
import StartButtonComponent from './components/start-button.jsx'

function QuizApp() {
  const [count, setCount] = useState(0)

  return (
    <>
    <StartButtonComponent></StartButtonComponent>
    </>
  )
}

export default QuizApp