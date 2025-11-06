import {useState} from 'react'

const AlteraDados = () => {
    let soma = 15;

    const[numero, setNumero] = useState(20);

    console.log(numero);
    return(
        <div>
            <p>Valor: {soma}</p>
            <button onClick={() => {soma=20}}>Muda Valor!</button>

            <p>Valor: {numero}</p>
            <button onClick={() => setNumero(25)}>Muda Valor!</button>

        </div>
    )
}

export default AlteraDados