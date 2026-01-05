import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './app/store';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { SignalRProvider } from './context/SignalRContext';
import './styles/globals.css';
import { Toaster } from 'react-hot-toast';

console.log('Main.tsx executing with App...');

const rootElement = document.getElementById('root');
if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            <Provider store={store}>
                <BrowserRouter>
                    <AuthProvider>
                        <SignalRProvider>
                            <App />
                        </SignalRProvider>
                    </AuthProvider>
                    <Toaster position="top-right" />
                </BrowserRouter>
            </Provider>
        </React.StrictMode>
    );
}



