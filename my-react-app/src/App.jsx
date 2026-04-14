import { useCallback, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Demo} from './component/Demo'
import { Rishika } from './component/Rishika'
import {Arrow} from './component/Arrow'
import Hook from './component/Hook'
import Toggle from './component/Toggle'

function App() {
 
   const name ="Rishika";
   let x=10;
    let y=20;
    var a=45;
    var b=44;
    const r=23;
    const p=12;
    function fun(){
      return "inside the function"
    }
    function sum(a,b){
      return a+b;
    }
    function cal(a, b ,op){
      
      if(op== '+'){
        return a+b;
      }
      else if(op== '-'){
        return a-b;
      }
      else{
        return a*b;
      }
    }
  return (
    <div>
      <h1>heyy!, this is rishika</h1>
      <h1>user vairiable with jsx</h1>
      <h1>value of variable{name}</h1>
      <h3>{x+y }</h3>
      <h3>{a+b }</h3>
      <h3>{r+p }</h3>
      <h4>{fun()}</h4>
      <h5> this is parameterized function{sum(4,6)}</h5>
      <h6>addition {cal(5,6, '+')}</h6>

      <Example></Example>
      <Demo></Demo>
    <Rishika></Rishika>
    <Arrow></Arrow>
    <State></State>
    <Hook></Hook>
    <Toggle></Toggle>
    
    
    </div>
  )
}

export default App
function Example(){
  return(
    <button>click ok</button>
  )
}

  <h1> example of Arrow function</h1>

