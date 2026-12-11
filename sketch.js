let client;
let topic = "C5";
const senderId = "BUS";

// Local endpoint is for testing, app endpoint is for production.
const appEndpoint = "https://www.cats-on-keyboards.com/";
const localEndpoint = "http://localhost:3000/";
const usingLocalEndpoint = false;

const busPeople = {};

/**
 * Creates the QR Code to scan to "enter the bus"
 */
function createQrCode() {
  const qr = qrcode(0, "L");
  qr.addData(
    `${usingLocalEndpoint ? localEndpoint : appEndpoint}?busId=${topic}`,
  );
  qr.make();
  document.getElementById("qrcode").innerHTML = qr.createSvgTag(2, 3);
}

function onNewPerson() {
  for (const key1 in busPeople) {
    for (const key2 in busPeople) {
      if (key1 == key2) continue;

      const [person1, person2] = [busPeople[key1], busPeople[key2]];

      const commonInterests = person1.interests.filter((value) =>
        person2.interests.includes(value),
      );

      if (commonInterests.length > 0) {
        sender(topic, "new-friend", {
          to: key1,
          name: person2.name,
          interest: commonInterests,
        });

        sender(topic + "2", "SEAT1ON", "");
      }
    }
  }
}

/**
 * Handles a new message
 * @param {string} topic
 * @param {any} modtagetBesked
 */
function receiver(topic, modtagetBesked) {
  const modtagerBuffer = JSON.parse(modtagetBesked);

  const { from, command, value } = modtagerBuffer;

  // If sent from myself then it doesnt matter
  if (from === senderId) return;

  switch (command) {
    case "handshake": {
      busPeople[from] = value;
      onNewPerson();
      break;
    }
    case "disconnected": {
      delete busPeople[from];
      break;
    }
  }
  console.log(busPeople, command);
}

function preload() {
  // put preload code here
}

function setup() {
  client = connectMQTT();
  client.on("message", receiver);

  document.getElementById("onButton").onclick = () => {
    sender(topic + "2", "SEAT1ON", " ");
  };

  createQrCode();
}

function draw() {
  background(color(0, 0, 0));
  // put drawing code here
}
