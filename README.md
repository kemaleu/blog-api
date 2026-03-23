I- Blog API

API REST pour la gestion d'articles de blog.

Projet réalisé dans le cadre du TAF INF222 - Développement Backend.

II- Technologies utilisées

 Technologie          Description 

 Node.js              Environnement d'exécution JavaScript 
 Express.js           Framework pour créer l'API REST 
 SQLite3              Base de données légère (fichier .db) 
 Swagger              Documentation interactive de l'API 
 Postman              Tests des endpoints 

III- Fonctionnalités de l'API

-  Créer un article (POST)
-  Lister tous les articles (GET)
-  Filtrer les articles par catégorie, auteur ou date (GET avec paramètres)
-  Lire un article par son ID (GET)
-  Modifier un article (PUT)
-  Supprimer un article (DELETE)
-  Rechercher un article par titre ou contenu (GET /search)
-  Validation des données d'entrée
-  Codes HTTP appropriés (200, 201, 400, 404, 500)
-  Architecture MVC (routes, contrôleurs, modèles)
-  Documentation Swagger interactive

IV- Installation

IV.1- Prérequis

- Node.js (version 14 ou supérieure)
- npm (installé avec Node.js)

IV.2- Étapes d'installation

1- Cloner le dépôt
   git clone https://github.com/kemaleu/blog-api.git
   cd blog-api

2- INSTALLER LES DEPENDANCES
    npm install

3- DEMARRER LE SERVEUR
   npm run dev

4- LE SERVEUR EST LANCE SUR 
   http://localhost:3000

V-ENDPOINTS DE l'API

Méthode	       URL	                                        Description

POST	       /api/articles	                            Créer un nouvel article
GET	           /api/articles	                            Lister tous les articles
GET	           /api/articles?categorie=Tech	                Filtrer par catégorie
GET	           /api/articles?auteur=Charles	                Filtrer par auteur
GET	           /api/articles?date=2026-03-23	            Filtrer par date
GET	           /api/articles/search?query=texte	            Rechercher dans titre/contenu
GET	           /api/articles/:id	                        Lire un article par ID
PUT	           /api/articles/:id	                        Modifier un article
DELETE	       /api/articles/:id	                        Supprimer un article

VI-EXEMPLES D'UTILISATION
1- Créer un article (POST)
Requête:
        curl -X POST http://localhost:3000/api/articles \
            -H "Content-Type: application/json" \
            -d '{
                "titre": "Mon premier article",
                "contenu": "Ceci est le contenu de mon article de blog",
                "auteur": "Charles",
                "categorie": "Tech",
               "tags": ["Node.js", "Express", "API"]
            }' 
Réponse:
    {
        "message": "Article créé avec succès",
        "id": 1
    }
2- Lister tous les articles (GET)
Requête:
    curl http://localhost:3000/api/articles
Réponse:
    [
        {
            "id": 1,
            "titre": "Mon premier article",
            "contenu": "Ceci est le contenu de mon article de blog",
            "auteur": "Charles",
            "date": "2026-03-23",
            "categorie": "Tech",
            "tags": ["Node.js", "Express", "API"]
        }
    ]
3- Filtrer par catégorie (GET)
Requête:
   curl http://localhost:3000/api/articles?categorie=Tech
4- Rechercher un article (GET)
Requête:
    curl "http://localhost:3000/api/articles/search?query=premier"
5- Modifier un article (PUT)
Requête:
    curl -X PUT http://localhost:3000/api/articles/1 \
      -H "Content-Type: application/json" \
      -d '{
        "titre": "Titre modifié",
        "categorie": "JavaScript"
      }'
Réponse:
    {
        "message": "Article modifié avec succès"
    }
6- Supprimer un article (DELETE)
Requête:
    curl -X DELETE http://localhost:3000/api/articles/1
Réponse:
    {
        "message": "Article supprimé avec succès"
    }
VII-CODES HTTP utilisés

Code	                             Signification
200 OK	                             Requête réussie (GET, PUT, DELETE)
201 Created	                         Article créé avec succès (POST)
400 Bad Request	                     Données invalides (titre, contenu ou auteur manquant)
404 Not Found	                     Article non trouvé
500 Internal Server Error	         Erreur serveur

VIII-DOCUMENTATION Swagger
La documentation interactive de l'API est disponible à l'adresse :
http://localhost:3000/api-docs

*Swagger permet de :

-Visualiser tous les endpoints disponibles
-Connaître les paramètres requis pour chaque requête
-Tester directement les endpoints depuis le navigateur

**Tests avec Postman
Pour tester l'API, vous pouvez utiliser Postman :

Créer un article : POST http://localhost:3000/api/articles

Lister les articles : GET http://localhost:3000/api/articles

Filtrer : GET http://localhost:3000/api/articles?categorie=Tech

Rechercher : GET http://localhost:3000/api/articles/search?query=texte

Modifier : PUT http://localhost:3000/api/articles/1

Supprimer : DELETE http://localhost:3000/api/articles/1

Auteur:
    Nom	[KEMALEU KAMDOUM]
    Prénom	[YOHAN]
    Filière	[INFORMATIQUE]
    UE	INF222 - Développement Backend

CONCLUSION:
Ce projet a été réalisé dans le cadre du TAF 1 de l'UE INF222.L'objectif était de développer une API REST complète pour la gestion d'articles de blog,avec documentation Swagger et bonnes pratiques de développement.



