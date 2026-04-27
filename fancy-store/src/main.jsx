import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

console.log("Checking for rootPromotionpage...");
const rootElement = document.getElementById('rootPromotionpage');

if (rootElement) {
    console.log("Found rootPromotionpage, initializing React...");
    try {
        const root = ReactDOM.createRoot(rootElement);
        root.render(
            <React.StrictMode>
                <App />
            </React.StrictMode>
        );
        console.log("React render call completed.");
    } catch (err) {
        console.error("Error during React initialization:", err);
    }
} else {
    console.error("CRITICAL: rootPromotionpage element NOT FOUND in the DOM.");
    // Fallback search for any root element if this fails
    const rootFallback = document.getElementById('root');
    if (rootFallback) {
        console.warn("Found 'root' instead. Attempting fallback mount.");
        const root = ReactDOM.createRoot(rootFallback);
        root.render(<App />);
    }
}
