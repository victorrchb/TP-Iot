# Station Météo - Interface Web

> Réalisé par Victor - HETIC WEB3 2026

Interface web temps réel pour visualiser température et humidité.

---

## Démarrage rapide

### Lancer le serveur

```bash
cd frontend
python3 -m http.server 3000
```

Ouvrir http://localhost:3000 dans votre navigateur.

### Configuration

Dans `app.js`, l'URL du WebSocket doit pointer vers le bridge :

```javascript
let ws = new WebSocket('ws://localhost:8080');
```

---

## Fonctionnalités

### Affichage temps réel
- Température (Celsius ou Fahrenheit)
- Humidité
- Mode (simulation ou capteur réel)
- Dernière mise à jour

### Connexion
- Point vert = connecté au bridge
- Point rouge = déconnecté
- Reconnexion automatique

### Contrôle (bonus)
- Boutons pour changer entre °C et °F
- La commande est envoyée à l'ESP32 via MQTT

---

## Design

- Dark mode moderne
- Responsive (mobile, tablette, desktop)
- Animations fluides
- Interface intuitive

---

## Architecture

```
ESP32 → Broker MQTT → Bridge → WebSocket → Frontend
```

Le frontend écoute les messages WebSocket et met à jour l'affichage en direct.

---

## Problèmes courants

**Statut déconnecté ?**
- Vérifiez que le bridge tourne (`node server.js`)
- Vérifiez l'URL WebSocket dans `app.js`

**Pas de données ?**
- Ouvrez la console (F12) pour voir les logs
- Vérifiez que l'ESP32 (ou le simulateur) publie sur MQTT

---

## Fichiers

- `index.html` - Structure de la page
- `style.css` - Design et animations
- `app.js` - Logique WebSocket et affichage
