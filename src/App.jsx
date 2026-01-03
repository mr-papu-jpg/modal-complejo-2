import { useState } from 'react';
import Modal from './Modal';

function App() {
    const [ modalAbierto, setModalAbierto ]=useState(null);

    const cerrar= ()=> setModalAbierto(null);

    return(
        <div>
            <button onClick={()=> setModalAbierto('login')}>
                Entrar
            </button>
            <button onClick={()=> setModalAbierto('ayuda')}>
                Ayuda 
            </button>
            <Modal abierto={modalAbierto === 'login'} cerrar={cerrar}>
                <h2>Inicia Secion</h2>
                <input type="text" placeholder="Usuario"/>
            </Modal>
            <Modal abierto={modalAbierto ==='ayuda'} cerrar={cerrar}>
                <h2>Necesitas ayuda?</h2>
                <p>Llama al soporte tecnico: mr-papu-jpg en su git</p>
            </Modal>
        </div>
    );
}

export default App
