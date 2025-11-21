import { useState } from 'react'
import './App.css'

import Nitro from './assets/nitro.jpg'
import AlteraDados from './components/AlteraDados'
import ListRender from './components/ListRender'
import CondicionalRender from './components/CondicionalRender'

function App() {
  const [count, setCount] = useState(0)

  return (
      <div>
        {/*Imagem em public*/}
        <img src="/carro.jpg" alt="Paisagem de um rodovia com um carro."/>
        {/*Imagem em assets*/}
        <img src={Nitro} alt="Textura em vermelho."/>
        <AlteraDados/>
        <ListRender/>
        <CondicionalRender/>
      </div>
  )
}

export default App
