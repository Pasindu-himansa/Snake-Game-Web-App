//board
var blockSize = 25;
var rows = 20;
var cols = 50;
var board;
var context;

//snake speed
var gameInterval;
var speed = 10; // default speed (frames per second)

//pause the game

var isPaused = false;

//score systems

var score = 0;

//snake head
var snakeX = blockSize * 5;
var snakeY = blockSize * 5;

var velocityX = 0;
var velocityY = 0;

var snakeBody = [];
//food
var foodX;
var foodY;

var gameOver = false;

window.onload = function () {
  board = document.getElementById("board");
  board.height = rows * blockSize;
  board.width = cols * blockSize;
  context = board.getContext("2d"); //Used for drawing on the board

  placeFood();
  document.addEventListener("keyup", changeDirection);
  //update();
  gameInterval = setInterval(update, 1000 / speed);
};

function update() {
  if (gameOver || isPaused) return;
  if (gameOver) {
    return;
  }

  context.fillStyle = "black";
  context.fillRect(0, 0, board.width, board.height);

  context.fillStyle = "red";
  context.beginPath();
  context.arc(
    foodX + blockSize / 2,
    foodY + blockSize / 2,
    blockSize / 2,
    0,
    Math.PI * 2
  );
  context.fill();

  /*if (snakeX == foodX && snakeY == foodY) {
    snakeBody.push([foodX, foodY]);
    placeFood();
  }*/

  if (snakeX == foodX && snakeY == foodY) {
    snakeBody.push([foodX, foodY]);
    score += 10; // add score
    updateScore();
    placeFood();
  }

  for (let i = snakeBody.length - 1; i > 0; i--) {
    snakeBody[i] = snakeBody[i - 1];
  }

  if (snakeBody.length) {
    snakeBody[0] = [snakeX, snakeY];
  }

  snakeX += velocityX * blockSize;
  snakeY += velocityY * blockSize;
  context.fillStyle = "lime";
  context.fillRect(snakeX, snakeY, blockSize, blockSize);

  for (let i = 0; i < snakeBody.length; i++)
    context.fillRect(snakeBody[i][0], snakeBody[i][1], blockSize, blockSize);

  //game over condition
  if (
    snakeX < 0 ||
    snakeX >= cols * blockSize ||
    snakeY < 0 ||
    snakeY >= rows * blockSize
  ) {
    gameOver = true;
    alert("Game Over");
  }

  for (let i = 0; i < snakeBody.length; i++) {
    if (snakeX == snakeBody[i][0] && snakeY == snakeBody[i][1]) {
      gameOver = true;

      alert("Game Over\nScore: " + score);
    }
  }
}

function changeDirection(e) {
  if (e.code == "ArrowUp" && velocityY != 1) {
    velocityX = 0;
    velocityY = -1;
  } else if (e.code == "ArrowDown" && velocityY != -1) {
    velocityX = 0;
    velocityY = 1;
  } else if (e.code == "ArrowLeft" && velocityX != 1) {
    velocityX = -1;
    velocityY = 0;
  } else if (e.code == "ArrowRight" && velocityX != -1) {
    velocityX = 1;
    velocityY = 0;
  }
  document.addEventListener("keydown", function (e) {
    if (e.code === "Space") {
      isPaused = !isPaused; // toggle pause
    }
  });
}

function placeFood() {
  let valid = false;

  while (!valid) {
    foodX = Math.floor(Math.random() * cols) * blockSize;
    foodY = Math.floor(Math.random() * rows) * blockSize;

    valid = true;

    // check head
    if (foodX === snakeX && foodY === snakeY) {
      valid = false;
      continue;
    }

    // check body
    for (let i = 0; i < snakeBody.length; i++) {
      if (foodX === snakeBody[i][0] && foodY === snakeBody[i][1]) {
        valid = false;
        break;
      }
    }
  }
}
function setSpeed(newSpeed) {
  speed = newSpeed;
  clearInterval(gameInterval); // stop current interval
  gameInterval = setInterval(update, 1000 / speed); // restart with new speed
}

function updateScore() {
  document.getElementById("scoreBar").innerText = "Score: " + score;
}
