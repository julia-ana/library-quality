const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors'); // Ajoute cors pour que le futur React puisse parler au backend
const bookRoutes = require('./routes/bookRoutes');

dotenv.config();

const app = express();

// MIDDLEWARES
app.use(cors()); // Autorise les requêtes provenant d'autres ports (ex: React sur 3000)
app.use(express.json()); // Permet de lire le JSON envoyé dans les requêtes

// CONNEXION MONGODB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log(' MongoDB connecté avec succès'))
    .catch(err => console.log(' Erreur de connexion:', err));

// ROUTES
app.use('/api/books', bookRoutes);

// PORT
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(` Serveur lancé sur http://localhost:${PORT}`);
});

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);