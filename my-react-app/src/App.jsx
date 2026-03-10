import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Demo} from './component/Demo'
import { Rishika } from './component/Rishika'

function App() {
 

  return (
    <div>
      <h1>heyy!, this is rishika</h1>
      <Example></Example>
      <Demo></Demo>
    <Rishika></Rishika>
    
    </div>
  )
}

export default App
function Example(){
  return(
    <button>click ok</button>
  )
}
