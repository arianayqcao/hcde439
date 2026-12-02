
const BAUD_RATE = 9600;

let port, connectBtn;
let brightness = 0;

let joystickX = 512;
let joystickY = 512;

function setup() {
  setupSerial();
  createCanvas(windowWidth, windowHeight);

  textFont("system-ui", 24);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
}

function draw() {
  const portIsOpen = checkPort();
  if (!portIsOpen) return;

  // Read joystick data from Arduino
  let str = port.readUntil("\n");

  if (str.length > 0) {
    let values = str.trim().split(",");

    if (values.length === 2) {
      joystickX = Number(values[0]);
      joystickY = Number(values[1]);
    }
  }

  // Draw background based on LED brightness
  background(0, 0, brightness);

  fill(255);

  text("Brightness: " + brightness, width / 2, height / 2 - 100);

  text("Joystick X: " + joystickX, width / 2, height / 2 - 30);

  text("Joystick Y: " + joystickY, width / 2, height / 2 + 30);

  text("Move mouse left/right to change brightness", width / 2, height / 2 + 100);
}

// Mouse controls LED brightness
function mouseMoved() {
  if (!port.opened()) return;

  let val = Math.floor(map(mouseX, 0, width, 0, 255));
  val = constrain(val, 0, 255);

  brightness = val;

  // Send brightness to Arduino
  port.write([val]);
}

// --- Serial helpers ---

function setupSerial() {
  port = createSerial();

  let usedPorts = usedSerialPorts();

  if (usedPorts.length > 0) {
    port.open(usedPorts[0], BAUD_RATE);
  }

  connectBtn = createButton("Connect to Arduino");
  connectBtn.position(5, 5);
  connectBtn.mouseClicked(onConnectButtonClicked);
}

function checkPort() {
  if (!port.opened()) {
    connectBtn.html("Connect to Arduino");
    background("gray");
    return false;
  } else {
    connectBtn.html("Disconnect");
    return true;
  }
}

function onConnectButtonClicked() {
  if (!port.opened()) {
    port.open(BAUD_RATE);
  } else {
    port.close();
  }
}
