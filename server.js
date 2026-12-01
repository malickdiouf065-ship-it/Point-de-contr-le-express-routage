const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware personnalisé : vérifie les heures de travail (Lundi - Vendredi, 9h - 17h)
const workingHoursMiddleware = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Dimanche, 1 = Lundi, ..., 5 = Vendredi, 6 = Samedi
  const hour = now.getHours(); // 0 à 23

  const isWorkingDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWorkingDay && isWorkingHour) {
    next(); // L'application est accessible
  } else {
    res.status(403).send(`
      <!DOCTYPE html>
      <html lang="fr">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Service Fermé — Heures Ouvrables</title>
        <style>
          body {
            margin: 0;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #090d16;
            color: #f8fafc;
            font-family: system-ui, -apple-system, sans-serif;
            text-align: center;
            padding: 1.5rem;
          }
          .card {
            max-width: 480px;
            background: rgba(17, 25, 40, 0.85);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 24px;
            padding: 2.5rem;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
          }
          h1 { font-size: 1.8rem; margin-bottom: 0.8rem; color: #f87171; }
          p { color: #94a3b8; line-height: 1.6; }
          .hours {
            margin-top: 1.5rem;
            padding: 0.8rem 1.2rem;
            border-radius: 12px;
            background: rgba(59, 130, 246, 0.12);
            color: #60a5fa;
            font-weight: 600;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>🔒 Application Fermée</h1>
          <p>Notre application web est uniquement accessible pendant nos heures de travail.</p>
          <div class="hours">Lundi au Vendredi • 09h00 à 17h00</div>
        </div>
      </body>
      </html>
    `);
  }
};

// Appliquer le middleware à toutes les routes
app.use(workingHoursMiddleware);

// Routes vers l'unique fichier index.html
app.get(['/', '/services', '/contact'], (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});