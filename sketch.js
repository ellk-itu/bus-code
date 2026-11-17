const topic = "C5";
const senderId = "BUS";

function preload() {
  // put preload code here
}

function setup() {
  const canvasElement = document.getElementById("p5-canvas");
  createCanvas(400, 400, canvasElement);
  const qr = qrcode(0, "L");
  qr.addData("https://www.cats-on-keyboards.com/?bus=" + topic);
  qr.make();
  document.getElementById("qrcode").innerHTML = qr.createImgTag();
}

function draw() {
  background(color(0, 0, 0));
  // put drawing code here
}
