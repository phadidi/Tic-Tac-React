import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Entry point: Creates React root and mounts App component to the DOM
// ReactDOM.createRoot enables React 18's concurrent features
// Targets the <div id="root"> element in index.html
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);