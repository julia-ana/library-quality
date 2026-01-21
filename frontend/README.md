My Library App - Fullstack MERN
Une application web complète de gestion de bibliothèque permettant de gérer un catalogue de livres en temps réel. Le projet utilise la pile MERN (MongoDB, Express, React, Node.js).

Fonctionnalités
Côté Utilisateur (Public)
Consultation : Visualisation de tous les livres sous forme de cartes modernes.

Recherche : Filtrage dynamique par titre ou par auteur.

Disponibilité : Indicateur visuel (Vert/Rouge) pour savoir si un livre est disponible.


Côté Administrateur (Privé)
Authentification : Accès sécurisé via JWT (JSON Web Token).

CRUD Complet :

Create : Ajouter de nouveaux livres au catalogue.

Read : Liste détaillée des ouvrages.

Update : Modifier le statut de disponibilité.

Delete : Supprimer un livre de la base de données.

technologies utilisées :
front:React.js, Axios, CSS3 (Flexbox/Grid)
Backend: Node.js, Express.jsBase de donnéesMongoDB Atlas (Cloud)SécuritéBcrypt.js (hachage de mots de passe), JWT

Installation et Lancement
1. Cloner le projet
Bash

git clone 
2. Configuration du Backend
Aller dans le dossier backend.

Installer les dépendances : npm install.

Créer un fichier .env avec ta clé MongoDB : MONGO_URI=votre_lien_mongodb_atlas

Lancer le serveur : npm start (écoute sur le port 5000).

3. Configuration du Frontend
Aller dans le dossier frontend.

Installer les dépendances : npm install.

Lancer l'application : npm start (écoute sur le port 3000).

Sécurité
Les mots de passe des administrateurs sont hachés avant d'être enregistrés dans MongoDB à l'aide de Bcrypt, garantissant qu'aucune donnée sensible ne soit stockée en clair. Les routes d'administration sont protégées par un jeton d'authentification unique.

Auteur
Projet réalisé par Andrea dans le cadre d'un apprentissage Fullstack.