import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Admin() {
    const [books, setBooks] = useState([]);
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');

    useEffect(() => { fetchBooks(); }, []);

    const fetchBooks = async () => {
        const res = await axios.get('http://localhost:5000/api/books');
        setBooks(res.data);
    };

    const addBook = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:5000/api/books', { title, author });
        setTitle(''); setAuthor('');
        fetchBooks();
    };

    // FONCTION POUR MODIFIER LA DISPONIBILITÉ
    const toggleAvailability = async (id, currentStatus) => {
        await axios.put(`http://localhost:5000/api/books/${id}`, { isAvailable: !currentStatus });
        fetchBooks();
    };

    const deleteBook = async (id) => {
        await axios.delete(`http://localhost:5000/api/books/${id}`);
        fetchBooks();
    };

    return (
        <div style={{ padding: '30px', maxWidth: '800px', margin: 'auto' }}>
            <h1>🛡️ Espace Admin</h1>
            
            <form onSubmit={addBook} style={{ marginBottom: '20px' }}>
                <input placeholder="Titre" value={title} onChange={e => setTitle(e.target.value)} required />
                <input placeholder="Auteur" value={author} onChange={e => setAuthor(e.target.value)} required />
                <button type="submit">➕ Ajouter</button>
            </form>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ background: '#eee' }}>
                        <th>Livre</th>
                        <th>Statut</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {books.map(book => (
                        <tr key={book._id} style={{ borderBottom: '1px solid #ccc' }}>
                            <td><strong>{book.title}</strong> ({book.author})</td>
                            <td>{book.isAvailable ? "✅ Disponible" : "❌ Emprunté"}</td>
                            <td>
                                <button onClick={() => toggleAvailability(book._id, book.isAvailable)}>
                                    Changer Statut
                                </button>
                                <button onClick={() => deleteBook(book._id)} style={{ color: 'red', marginLeft: '5px' }}>
                                    Supprimer
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Admin;