
// define pin for joystick X (horizontal)
const int JOYSTICK_X = A0;

// define pin for joystick Y (vertical)
const int JOYSTICK_Y = A1;

// define LED pin
const int LED_PIN = 5;

// remember when joystick data was last sent
unsigned long lastSendTime = 0;

void setup() {
  Serial.begin(9600);

  pinMode(LED_PIN, OUTPUT);
}

void loop() {

  // RECEIVE brightness from webpage
  if (Serial.available() > 0) {
    int inByte = Serial.read();

    // control LED brightness
    analogWrite(LED_PIN, inByte);
  }

  // SEND joystick data every 20 milliseconds
  if (millis() - lastSendTime >= 20) {

    // read horizontal position
    int x = analogRead(JOYSTICK_X);

    // read vertical position
    int y = analogRead(JOYSTICK_Y);

    // send both values to webpage
    Serial.print(x);
    Serial.print(",");
    Serial.println(y);

    // update last send time
    lastSendTime = millis();
  }
}
