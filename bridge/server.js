const mqtt = require('mqtt');
const WebSocket = require('ws');

const MQTT_BROKER = 'mqtt://captain.dev0.pandor.cloud:1884';
const MQTT_TOPIC_DATA = 'meteo/station/data';
const MQTT_TOPIC_COMMAND = 'meteo/station/command';
const WS_PORT = 8080;

const mqttClient = mqtt.connect(MQTT_BROKER);

mqttClient.on('connect', () => {
    console.log('MQTT connecté');
    mqttClient.subscribe(MQTT_TOPIC_DATA);
});

mqttClient.on('message', (topic, message) => {
    const data = message.toString();
    console.log('Message MQTT reçu:', data);
    
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(data);
        }
    });
});

const wss = new WebSocket.Server({ port: WS_PORT });

wss.on('connection', (ws) => {
    console.log('Client WebSocket connecté');
    
    ws.on('message', (message) => {
        const command = message.toString();
        console.log('Commande reçue:', command);
        
        // TODO: Publier sur MQTT
    });
    
    ws.on('close', () => {
        console.log('Client WebSocket déconnecté');
    });
});

console.log('Bridge démarré sur le port', WS_PORT);