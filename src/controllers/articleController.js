const db = require('../models/database');

// 1. Créer un article 
exports.createArticle = (req, res) => {
    const { titre, contenu, auteur, categorie, tags } = req.body;
    const date = new Date().toISOString().split('T')[0]; 
    
    if (!titre || !contenu || !auteur) {
        return res.status(400).json({ error: 'Le titre, le contenu et l\'auteur sont obligatoires' });
    }
    
    const sql = `INSERT INTO articles (titre, contenu, auteur, date, categorie, tags) 
                 VALUES (?, ?, ?, ?, ?, ?)`;
    const tagsStr = tags ? JSON.stringify(tags) : null;
    
    db.run(sql, [titre, contenu, auteur, date, categorie, tagsStr], function(err) {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.status(201).json({ 
            message: 'Article créé avec succès', 
            id: this.lastID 
        });
    });
};

// 2. Lire tous les articles 
exports.getAllArticles = (req, res) => {
    const { categorie, auteur, date } = req.query;
    let sql = 'SELECT * FROM articles';
    const params = [];
    const conditions = [];
    
    if (categorie) {
        conditions.push('categorie = ?');
        params.push(categorie);
    }
    if (auteur) {
        conditions.push('auteur = ?');
        params.push(auteur);
    }
    if (date) {
        conditions.push('date = ?');
        params.push(date);
    }
    
    if (conditions.length > 0) {
        sql += ' WHERE ' + conditions.join(' AND ');
    }
    
    db.all(sql, params, (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        
        const articles = rows.map(article => {
            if (article.tags) {
                article.tags = JSON.parse(article.tags);
            }
            return article;
        });
        res.status(200).json(articles);
    });
};

// 3. Lire un article par ID 
exports.getArticleById = (req, res) => {
    const { id } = req.params;
    
    db.get('SELECT * FROM articles WHERE id = ?', [id], (err, row) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        if (!row) {
            return res.status(404).json({ error: 'Article non trouvé' });
        }
        if (row.tags) {
            row.tags = JSON.parse(row.tags);
        }
        res.status(200).json(row);
    });
};

// 4. Modifier un article 
exports.updateArticle = (req, res) => {
    const { id } = req.params;
    const { titre, contenu, categorie, tags } = req.body;
    
    db.get('SELECT * FROM articles WHERE id = ?', [id], (err, row) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        if (!row) {
            return res.status(404).json({ error: 'Article non trouvé' });
        }
        
        // Préparer les champs à mettre à jour
        const newTitre = titre || row.titre;
        const newContenu = contenu || row.contenu;
        const newCategorie = categorie || row.categorie;
        const newTags = tags ? JSON.stringify(tags) : row.tags;
        
        const sql = `UPDATE articles 
                     SET titre = ?, contenu = ?, categorie = ?, tags = ? 
                     WHERE id = ?`;
        
        db.run(sql, [newTitre, newContenu, newCategorie, newTags, id], function(err) {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Erreur serveur' });
            }
            res.status(200).json({ message: 'Article modifié avec succès' });
        });
    });
};

// 5. Supprimer un article 
exports.deleteArticle = (req, res) => {
    const { id } = req.params;
    
    db.run('DELETE FROM articles WHERE id = ?', [id], function(err) {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Article non trouvé' });
        }
        res.status(200).json({ message: 'Article supprimé avec succès' });
    });
};

// 6. Rechercher des articles 
exports.searchArticles = (req, res) => {
    const { query } = req.query;
    
    if (!query) {
        return res.status(400).json({ error: 'Le paramètre query est requis' });
    }
    
    const searchTerm = `%${query}%`;
    const sql = `SELECT * FROM articles WHERE titre LIKE ? OR contenu LIKE ?`;
    
    db.all(sql, [searchTerm, searchTerm], (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        const articles = rows.map(article => {
            if (article.tags) {
                article.tags = JSON.parse(article.tags);
            }
            return article;
        });
        res.status(200).json(articles);
    });
};
