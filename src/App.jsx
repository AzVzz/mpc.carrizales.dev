import { BrowserRouter } from 'react-router-dom';
import './styles/pages/App.css'

import Router from './routes/Router.jsx';

export function App() {
    return(
        <div className ="App">
            <BrowserRouter>
                <Router />
            </BrowserRouter>    
        </div>
    )
}