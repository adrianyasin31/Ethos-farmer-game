
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let farmer = {
    x: 50,
    y: 240,
    width: 50,
    height: 60,
    speed: 3,
    image: new Image()
};
farmer.image.src = "assets/farmer.png";

let moveDirection = null;

function moveUp() { moveDirection = "up"; }
function moveDown() { moveDirection = "down"; }
function stopMove() { moveDirection = null; }

let fruits = [];
let score = 0;

function spawnFruit() {
    let y = Math.random() * (canvas.height - 20);
    fruits.push({ x: canvas.width, y: y, width: 20, height: 20 });
}

function update() {
    if (moveDirection === "up") farmer.y -= farmer.speed;
    if (moveDirection === "down") farmer.y += farmer.speed;
    if (farmer.y < 0) farmer.y = 0;
    if (farmer.y + farmer.height > canvas.height) farmer.y = canvas.height - farmer.height;

    for (let i = fruits.length - 1; i >= 0; i--) {
        fruits[i].x -= 2;
        if (fruits[i].x + fruits[i].width < 0) {
            fruits.splice(i, 1);
        } else if (
            farmer.x < fruits[i].x + fruits[i].width &&
            farmer.x + farmer.width > fruits[i].x &&
            farmer.y < fruits[i].y + fruits[i].height &&
            farmer.y + farmer.height > fruits[i].y
        ) {
            fruits.splice(i, 1);
            score++;
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(farmer.image, farmer.x, farmer.y, farmer.width, farmer.height);

    ctx.fillStyle = "orange";
    for (let fruit of fruits) {
        ctx.fillRect(fruit.x, fruit.y, fruit.width, fruit.height);
    }

    ctx.fillStyle = "black";
    ctx.font = "16px Arial";
    ctx.fillText("Score: " + score, 10, 20);
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

setInterval(spawnFruit, 1500);
loop();
