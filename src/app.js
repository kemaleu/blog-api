const express = require('express');
const cors = require('cors');
const articleRoutes = require('./routes/articleRoutes');

const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const swaggerOptions = { 
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Blog API',
            description: 'API REST pour la gestion d\'articles de blog',
            version: '1.0.0',
            contact: {
                name: 'Ton Nom',
                email: 'ton.email@example.com'
            }
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Serveur de développement'
            }
        ]
    },
    apis: ['./src/routes/*.js', './src/models/*.js'] 
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api', articleRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Bienvenue sur l\'API de blog ! Documentation disponible sur /api-docs' });
});

// Gestion des erreurs 404
app.use((req, res) => {
    res.status(404).json({ error: 'Route non trouvée' });
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
    console.log(`Documentation Swagger : http://localhost:${PORT}/api-docs`);
});
