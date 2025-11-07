import { createElement, useState } from 'react'
import './App.css';
import { NavLink, Outlet } from 'react-router-dom';

function Saludo() {
    const [lista, setLista] = useState([])
    return (
        <><div id="saludo">
            <h1 id='título'>BIENVENIDOS</h1>
            <p id='subtitulo'>Esto te permite anotar los producots que debes ir comprando y tambien los que ya vas comprando</p>
            <p>    </p>
            <NavLink to={'/pendientes'}>Pendientes</NavLink>
            <p>    </p>
            <NavLink to={'/comprados'}>Comprados</NavLink >
            <Outlet context={[lista,setLista]} />
        </div>
        </>
    )
}


export default Saludo

