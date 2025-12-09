import { BrowserRouter } from 'react-router-dom';
import { useEffect } from 'react';
import './styles/pages/App.css'
import Router from './routes/Router.jsx';

export function App() {
    useEffect(() => {
        const fetchPublicToken = async () => {
            try {
                const response = await fetch('https://mpc.carrizales.dev/api/public/get-public-token');
                const data = await response.json();
                localStorage.setItem('publicToken', data.token); // Guardar el token en localStorage
            } catch (error) {
                console.error('Error al obtener el token público:', error);
            }
        };

        fetchPublicToken();
    }, []); 

    return(
        <div className ="App">
            <BrowserRouter>
                <Router />
            </BrowserRouter>    
        </div>
    )
}