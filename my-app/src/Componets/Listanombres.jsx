import { useState } from "react";
export const Listanombres = ()=>{
    const [nombre, setNombre] = useState ('');
    const [nombres, setNombres] = useState ([]);
    const Guardar = ()=>{
        setNombres([...nombres,nombre]);
        setNombre('');

    }
    return (
        <div>
            <p> Ingresar un nombre: </p>
            <input
                type='text'
                value={nombre}
                onChange={(e)=>{setNombre(e.target.value)}}
        />
        <button onClick={Guardar}>Enviar</button>
        <ul>

            {
                nombres.map((elemento,index)=> {
                    return(
                    <li key={index}>{elemento}</li>
                    )
                })
            }
        </ul>
        </div>
    )
}