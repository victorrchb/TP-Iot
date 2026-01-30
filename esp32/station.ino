#include <WiFi.h>
#include <PubSubClient.h>
#include <ArduinoJson.h>

#define DHT_PIN 4
#define BUTTON_PIN 15
#define LED_CELSIUS_PIN 16
#define LED_FAHRENHEIT_PIN 17

const char* ssid = "WIFI";
const char* password = "PASSWORD";
const char* mqtt_server = "captain.dev0.pandor.cloud";
const int mqtt_port = 1884;
const char* mqtt_topic = "meteo/station/data";

WiFiClient espClient;
PubSubClient client(espClient);

bool isCelsius = true;
bool lastButtonState = HIGH;
unsigned long lastDebounceTime = 0;
const unsigned long debounceDelay = 50;
unsigned long lastPublishTime = 0;
const unsigned long publishInterval = 2000;

void setup() {
    Serial.begin(115200);
    
    pinMode(BUTTON_PIN, INPUT_PULLUP);
    pinMode(LED_CELSIUS_PIN, OUTPUT);
    pinMode(LED_FAHRENHEIT_PIN, OUTPUT);
    
    updateLEDs();
    connectWiFi();
    
    client.setServer(mqtt_server, mqtt_port);
}

void loop() {
    if (!client.connected()) {
        connectMQTT();
    }
    client.loop();
    
    handleButton();
    updateLEDs();
    
    if (millis() - lastPublishTime > publishInterval) {
        publishData();
        lastPublishTime = millis();
    }
}

void connectWiFi() {
    Serial.print("Connexion WiFi...");
    WiFi.begin(ssid, password);
    
    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
    }
    
    Serial.println("\nWiFi connecté");
    Serial.print("IP: ");
    Serial.println(WiFi.localIP());
}

void connectMQTT() {
    while (!client.connected()) {
        Serial.print("Connexion MQTT...");
        
        if (client.connect("ESP32_Station")) {
            Serial.println("connecté");
        } else {
            Serial.print("échec, rc=");
            Serial.println(client.state());
            delay(5000);
        }
    }
}

void handleButton() {
    int reading = digitalRead(BUTTON_PIN);
    
    if (reading != lastButtonState) {
        lastDebounceTime = millis();
    }
    
    if ((millis() - lastDebounceTime) > debounceDelay) {
        if (reading == LOW && lastButtonState == HIGH) {
            isCelsius = !isCelsius;
            Serial.print("Unité changée: ");
            Serial.println(isCelsius ? "Celsius" : "Fahrenheit");
        }
    }
    
    lastButtonState = reading;
}

void updateLEDs() {
    digitalWrite(LED_CELSIUS_PIN, isCelsius ? HIGH : LOW);
    digitalWrite(LED_FAHRENHEIT_PIN, isCelsius ? LOW : HIGH);
}

void publishData() {
    float temp = random(150, 300) / 10.0;
    float humidity = random(400, 800) / 10.0;
    
    if (!isCelsius) {
        temp = (temp * 9.0 / 5.0) + 32.0;
    }
    
    StaticJsonDocument<256> doc;
    doc["temperature"] = temp;
    doc["humidity"] = humidity;
    doc["unit"] = isCelsius ? "C" : "F";
    doc["timestamp"] = millis() / 1000;
    doc["mode"] = "simulation";
    
    char buffer[256];
    serializeJson(doc, buffer);
    
    client.publish(mqtt_topic, buffer);
    Serial.print("Publié: ");
    Serial.println(buffer);
}