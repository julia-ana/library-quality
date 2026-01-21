import React, { useState, useEffect } from 'react';
import './App.css';
import Admin from './Admin';
import User from './User';
import Login from './Login';

function App() {
  const [view, setView] = useState('user');
  const [token, setToken] = useState(localStorage.getItem('token')); // On récupère le jeton stocké

  // Fonction pour se déconnecter
  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setView('user');
  };

  return (
    <div>
      <nav className="navbar">
        <button className={`nav-btn ${view === 'user' ? 'active' : ''}`} onClick={() => setView('user')}>
          📖 Bibliothèque
        </button>
        <button className={`nav-btn ${view === 'admin' ? 'active' : ''}`} onClick={() => setView('admin')}>
          🛡️ Espace Admin
        </button>
        {token && <button onClick={handleLogout} style={{ background: 'gray', color: 'white', marginLeft: '20px' }}>Déconnexion</button>}
      </nav>

      <div className="container">
        {view === 'user' ? (
          <User />
        ) : (
          // SI vue Admin : on vérifie si on a un token, sinon on affiche Login
          token ? <Admin token={token} /> : <Login setToken={setToken} />
        )}
      </div>
    </div>
  );
}

export default App;