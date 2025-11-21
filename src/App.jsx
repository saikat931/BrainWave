import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import ButtonGradient from './assets/svg/ButtonGradient'
import Button from './assets/components/button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='text-3xl font-bold underline'>Hello World</h1>
      <div className="pt-19 lg:pt-21 overflow-hidden">
        <Button className="mt-10" href="#login">
          Something
        </Button>
      </div>
      <ButtonGradient />


      <h2>Hiii</h2>
    </>
  )
}

export default App
