# Frontend - Station Météo Connectée

Interface web en temps réel pour afficher les données de la station météo.

## 📁 Structure

```
frontend/
├── index.html    # Page HTML principale
├── style.css     # Styles CSS
├── app.js        # Logique JavaScript (WebSocket)
└── README.md     # Ce fichier
```

## 🛠️ Technologies utilisées

- **HTML5** : Structure de la page
- **CSS3** : Styles modernes et responsive
- **JavaScript Vanilla** : Pas de framework, juste du JS pur
- **WebSocket** : Communication temps réel avec le bridge

## 🚀 Comment lancer le frontend

### Option 1 : Serveur Python (simple)

```bash
cd frontend
python3 -m http.server 3000
```

Puis ouvrir : http://localhost:3000

### Option 2 : Serveur Node.js

```bash
cd frontend
npx serve -p 3000
```

Puis ouvrir : http://localhost:3000

### Option 3 : Extension VS Code

Installer l'extension "Live Server" et faire clic droit > "Open with Live Server"

## ⚙️ Configuration

Avant de lancer, vous devez configurer l'URL du WebSocket dans `app.js` :

```javascript
const CONFIG = {
    WEBSOCKET_URL: 'ws://localhost:8080',  // À adapter selon votre bridge
};
```

## 📊 Fonctionnalités

### ✅ Implémentées

1. **Affichage en temps réel**
   - Température (avec unité dynamique)
   - Humidité
   - Mode (simulation/réel)
   - Dernière mise à jour

2. **Indicateur de connexion**
   - Point vert = connecté
   - Point rouge = déconnecté
   - Reconnexion automatique

3. **Interface responsive**
   - Adapté mobile et desktop
   - Design moderne (dark mode)

4. **Boutons de contrôle (BONUS)**
   - Changer l'unité (°C / °F)
   - Envoie une commande au bridge → ESP32

### 🔄 Flux de données

```
ESP32 → MQTT → Bridge → WebSocket → Frontend (app.js)
                  ↓
              Affichage en temps réel
```

### 📝 Format des données reçues

```json
{
  "temperature": 23.5,
  "humidity": 65.2,
  "unit": "C",
  "timestamp": 1738252800,
  "mode": "simulation"
}
```

## 🎨 Personnalisation

### Changer les couleurs

Dans `style.css`, modifier les variables CSS :

```css
:root {
    --primary-color: #3b82f6;     /* Bleu principal */
    --secondary-color: #8b5cf6;   /* Violet */
    --success-color: #10b981;     /* Vert (connecté) */
    --danger-color: #ef4444;      /* Rouge (déconnecté) */
    /* ... */
}
```

### Modifier l'intervalle de reconnexion

Dans `app.js` :

```javascript
const CONFIG = {
    RECONNECT_DELAY: 3000, // 3 secondes (en millisecondes)
};
```

## 🧪 Test sans bridge

Pour tester le frontend sans le bridge, vous pouvez simuler des données :

1. Ouvrir la console du navigateur (F12)
2. Exécuter :

```javascript
// Simuler une mise à jour
updateDisplay({
    temperature: 24.5,
    humidity: 60.2,
    unit: 'C',
    timestamp: Math.floor(Date.now() / 1000),
    mode: 'simulation'
});
```

## 🐛 Déboguer

### Le frontend ne se connecte pas au WebSocket

- Vérifier que le bridge est bien lancé
- Vérifier l'URL dans `app.js` (CONFIG.WEBSOCKET_URL)
- Ouvrir la console (F12) pour voir les logs

### Les données ne s'affichent pas

- Ouvrir la console et vérifier les logs
- Vérifier le format JSON reçu
- S'assurer que le bridge transmet bien les données

## 📱 Responsive

Le frontend est entièrement responsive :

- **Desktop** : Grille 2-3 colonnes
- **Tablette** : Grille 2 colonnes
- **Mobile** : 1 colonne

## ✨ Améliorations possibles

- [ ] Graphiques historiques (Chart.js)
- [ ] Notifications push
- [ ] Mode clair/sombre switchable
- [ ] Export des données en CSV
- [ ] Alertes (température > seuil)

## 📄 Licence

Projet HETIC WEB3 - TP Station Météo
