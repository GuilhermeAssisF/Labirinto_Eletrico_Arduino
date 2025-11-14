#define inicio    7
#define arame     6
#define fim       5
#define ledverm   4
#define ledverd   3
#define buzzer    2
int estado = LOW;

void setup() {
  pinMode(inicio, INPUT_PULLUP);
  pinMode(arame, INPUT_PULLUP);
  pinMode(fim, INPUT_PULLUP);
  pinMode(ledverm, OUTPUT);
  pinMode(ledverd, OUTPUT);
  pinMode(buzzer, OUTPUT);

  digitalWrite(ledverm, LOW);
  digitalWrite(ledverd, LOW);

  // Inicia a comunicação serial
  Serial.begin(9600); 
}

void loop() {
  // Condição de Derrota
  if (digitalRead(arame) == LOW && estado == LOW) {
    Serial.println("PERDEU"); // <-- Envia o status
    digitalWrite(ledverm, HIGH);
    tone(buzzer, 1109);
    delay(1000);
    noTone(buzzer);
    estado = HIGH;
  }

  // Condição de Reinício
  if (digitalRead(inicio) == LOW) {
    Serial.println("INICIOU"); // <-- Envia o status
    estado = LOW;
    digitalWrite(ledverm, LOW);
    digitalWrite(ledverd, HIGH);
    delay(500);
    digitalWrite(ledverd, LOW);
  }

  // Condição de Vitória
  if (digitalRead(fim) == LOW && estado == LOW) {
    Serial.println("GANHOU"); // <-- Envia o status
    digitalWrite(ledverd, HIGH);
    tone(buzzer, 880, 150);
    delay(300);
    tone(buzzer, 1109, 150);
    delay(300);
    tone(buzzer, 1175, 150);
    estado = HIGH;
  }
  delay(10);
}
