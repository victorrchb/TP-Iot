let temperature = document.getElementById('temperature');
let humidity = document.getElementById('humidity');
let tempUnit = document.getElementById('tempUnit');
let statusText = document.getElementById('statusText');
let statusDot = document.getElementById('statusDot');
let modeElement = document.getElementById('mode');
let lastUpdate = document.getElementById('lastUpdate');
let btnCelsius = document.getElementById('btnCelsius');
let btnFahrenheit = document.getElementById('btnFahrenheit');

let ws = new WebSocket('ws://localhost:8080');

ws.onopen = function() {
    console.log('Connecté au serveur');
    statusText.textContent = 'Connecté';
    statusDot.classList.add('connected');
};

ws.onmessage = function(event) {
    let data = JSON.parse(event.data);
    
    temperature.textContent = data.temperature.toFixed(1);
    humidity.textContent = data.humidity.toFixed(1);
    
    if (data.unit === 'C') {
        tempUnit.textContent = '°C';
        btnCelsius.classList.add('active');
        btnFahrenheit.classList.remove('active');
    } else {
        tempUnit.textContent = '°F';
        btnCelsius.classList.remove('active');
        btnFahrenheit.classList.add('active');
    }
    
    if (data.mode === 'simulation') {
        modeElement.textContent = 'Simulation';
    } else {
        modeElement.textContent = 'Capteur réel';
    }
    
    let date = new Date(data.timestamp * 1000);
    lastUpdate.textContent = date.toLocaleTimeString('fr-FR');
    
    console.log('Données reçues:', data);
};

ws.onclose = function() {
    console.log('Déconnecté');
    statusText.textContent = 'Déconnecté';
    statusDot.classList.remove('connected');
    
    setTimeout(function() {
        console.log('Tentative de reconnexion');
        connectWebSocket();
    }, 3000);
};

ws.onerror = function(error) {
    console.error('Erreur WebSocket:', error);
};

btnCelsius.onclick = function() {
    let command = {
        command: 'set_unit',
        value: 'C'
    };
    ws.send(JSON.stringify(command));
    console.log('Commande envoyée: Celsius');
};

btnFahrenheit.onclick = function() {
    let command = {
        command: 'set_unit',
        value: 'F'
    };
    ws.send(JSON.stringify(command));
    console.log('Commande envoyée: Fahrenheit');
};