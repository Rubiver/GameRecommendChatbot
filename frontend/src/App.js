import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import { createContext, useEffect, useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';

export const ChatPageContext = createContext();


function App() {
  return (
    <div className="App">
      <Router>
        <AppRoutes />
      </Router>
    </div>    
  );
}

export default App;
