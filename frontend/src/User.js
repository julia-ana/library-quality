import React, { useState, useEffect } from 'react';
import axios from 'axios';

function User() {
    const [books, setBooks] = useState([]);
    const [searchTerm, setSearchTerm] = useState(''); // Pour la recherche

    useEffect(() => { fetchBooks(); }, []);

    const fetchBooks = async () => {
        const res = await axios.get('http://localhost:5000/api/books');
        setBooks(res.data);
    };

    // Filtrer les livres selon ce que l'utilisateur tape
    const filteredBooks = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>📚 Bibliothèque AVANA </h1>
            
            {/* Barre de recherche stylisée */}
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <input 
                    type="text" 
                    placeholder="Rechercher un titre ou un auteur..." 
                    style={{ width: '60%', padding: '12px', borderRadius: '25px', border: '1px solid #ddd' }}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="book-grid">
                {filteredBooks.map(book => (
                    <div key={book._id} className="book-card">
                        <div>
                            <h3>{book.title}</h3>
                            <p><i>par {book.author}</i></p>
                            <span className={`status-badge ${book.isAvailable ? 'available' : 'borrowed'}`}>
                                {book.isAvailable ? "● Disponible" : "● Emprunté"}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default User;