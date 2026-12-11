// --------- MQTT FUNKTIONER -------moja2024/2026 ------

//-- Generate a Unique User ID for connecting-----------
function generateUserID() {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "ITU";
  for (let i = 0; i < 9; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}
const options = {
  clientId: generateUserID(),
};

// -- Mogens said "Niks pille!" but I did pille :) ----------
function connectMQTT() {
  //-- Set the broker address---------------------------
  const client = mqtt.connect("wss://broker.hivemq.com:8884/mqtt", options);
  console.log(topic);

  //-- Do connect---------------------------------------
  client.on("connect", function () {
    if (topic) {
      client.subscribe(topic, (err, to) => {
        if (!err) {
          console.log(`Subscribed to ${to[0].topic}`);
        }
      });
      client.subscribe(topic + "2", (err, to) => {
        if (!err) {
          console.log(`Subscribed to ${to[0].topic}`);
        }
      });
    }

    console.log("MQTT OK");
  });

  return client;
}
