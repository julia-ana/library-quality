const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// --- CRÉER (Ajouter un livre) ---
router.post('/', async (req, res) => {
    try {
        const newBook = new Book(req.body);
        const savedBook = await newBook.save();
        res.status(201).json(savedBook);
    } catch (err) {
        res.status(400).json({ message: "Erreur lors de l'ajout", error: err.message });
    }
});

// --- LIRE TOUT (Voir tous les livres) ---
router.get('/', async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// --- MODIFIER (Mettre à jour un livre ou son statut d'emprunt) ---
router.put('/:id', async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } // Pour renvoyer l'objet modifié et non l'ancien
        );
        res.json(updatedBook);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// --- SUPPRIMER (Effacer un livre) ---
router.delete('/:id', async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.json({ message: "Livre supprimé avec succès" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;