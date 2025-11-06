import { useState } from 'react'
import './App.css'

import Nitro from './assets/nitro.jpg'
import AlteraDados from './components/AlteraDados'

function App() {
  const [count, setCount] = useState(0)

  return (
      <div>
        {/*Imagem em public*/}
        <img src="/carro.jpg" alt="Paisagem de um rodovia com um carro."/>
        {/*Imagem em assets*/}
        <img src={Nitro} alt="Textura em vermelho."/>

        <AlteraDados/>
      </div>
  )
}

export default App
