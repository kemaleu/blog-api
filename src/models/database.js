const sqlite3 = require('sqlite3');
const path = require('path');

//connexion à la base de données
const db = new sqlite3.Database(path.join(__dirname, '../../database/blog.db'), (err) => {
    if (err) {
        console.error('Erreur de connexion à la BD:', err.message);
    } else {
        console.log('Connecté à la base de données SQLite');
    }
});

// creation table articles
db.run(`
    CREATE TABLE IF NOT EXISTS articles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titre TEXT NOT NULL,
        contenu TEXT NOT NULL,
        auteur TEXT NOT NULL,
        date TEXT NOT NULL,
        categorie TEXT,
        tags TEXT
    )
`, (err) => {
    if (err) {
        console.error('Erreur création table:', err.message);
    } else {
        console.log('Table "articles" prête');
    }
});

module.exports = db;