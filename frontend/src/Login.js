import React, { useState } from 'react';
import axios from 'axios';

function Login({ setToken }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            localStorage.setItem('token', res.data.token); // On stocke le jeton
            setToken(res.data.token); // On informe l'App qu'on est connecté
            alert("Connexion réussie !");
        } catch (err) {
            alert("Erreur : " + err.response.data.message);
        }
    };
// ... imports
return (
    <div className="form-card">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>🔐 Connexion</h2>
        <form onSubmit={handleLogin}>
            <label>Email professionnel</label>
            <input type="email" placeholder="admin@bibli.com" value={email} onChange={e => setEmail(e.target.value)} required />
            
            <label>Mot de passe</label>
            <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
            
            <button type="submit" className="btn-primary" style={{ marginTop: '20px' }}>
                Entrer dans l'espace sécurisé
            </button>
        </form>
    </div>
);
}

export default Login;