const board = document.querySelector(".board");
const blockHeight = 50;
const blockWidth = 50;
let HighScore = parseInt(localStorage.getItem("highScore")) || 0;
let Score = 0;
let time = "00:00:00";


const startButton = document.querySelector(".bth-start");
const restartButton = document.querySelector(".btn-restart");

const starGameModel = document.querySelector(".start");
const GameOverModel = document.querySelector(".over");
const model = document.querySelector(".model");

const highScoreElement = document.querySelector("#highScore");
const scoreElement = document.querySelector("#Score");
const timeElement = document.querySelector("#time");

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let interval = null;
let timmerInterval = null;
highScoreElement.innerText = HighScore;

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

const blocks = [];
let snake = [
  {
    x: 1,//col
    y: 3,//row
  },
];

let driection = "down";//to control the snake movement direction

//create grid
for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    block.innerHTML=`${row}-${col}`;
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}


function render() {
  let head = null;
  blocks[`${food.x}-${food.y}`].classList.add("food");
  //changing head position based on direction
  if (driection === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (driection === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (driection === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (driection === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }
  //Game over alert
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    //removing the interval to stop the game
    clearInterval(interval);
    clearInterval(timmerInterval);
    model.style.display = "flex";
    starGameModel.style.display = "none";
    GameOverModel.style.display = "flex";
    return;
  }
  if (head.x == food.x && head.y == food.y) {
    console.log("consumed");
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");
    snake.unshift(head);
    Score+=10;
    scoreElement.innerText = Score;

    if(Score > HighScore){
        HighScore = Score;
        localStorage.setItem("highScore", HighScore.toString());
    }
  }
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });
  snake.unshift(head);//add to frist
  snake.pop();
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

startButton.addEventListener("click", () => {
  model.style.display = "none";
  //every 400ms render function will be called
  interval = setInterval(() => {
    render();
  }, 400);

  timmerInterval = setInterval(() => {
    let [h, m, s] = time.split(":").map(Number);
    if (s == 59) {
      m = m + 1; 
      s = 0;
    }
    if (m == 59) {
      h = h + 1;
      m = 0;
    }
    else {
      s = s + 1;
      
    }
    time =`${h < 10 ? "0" + h : h}:${m < 10 ? "0" + m : m}:${s < 10 ? "0" + s : s}`;
    timeElement.innerText =time;
  }, 1000);
});

restartButton.addEventListener("click", restartGame);

//restart game function
function restartGame() {
  clearInterval(interval);
  clearInterval(timmerInterval);
 
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });
  blocks[`${food.x}-${food.y}`].classList.remove("food");
  driection = "down";
  snake = [
    {
      x: 3,
      y: 5,
    },
  ];
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
  model.style.display = "none";
  Score = 0;
  time = "00:00:00";
  scoreElement.innerText = Score;
  timeElement.innerText = time;
  highScoreElement.innerText = HighScore;
  
  interval = setInterval(() => {
    render();
  }, 400);
  //timer
  timmerInterval = setInterval(() => {
    let [h, m, s] = time.split(":").map(Number);
    if (s == 59) {
      m = m + 1; 
      s = 0;
    }
    if (m == 59) {
      h = h + 1;
      m = 0;
    }
    else {
      s = s + 1;
    }
    time = `${h < 10 ? "0" + h : h}:${m < 10 ? "0" + m : m}:${s < 10 ? "0" + s : s}`;
    timeElement.innerText = time;
  }, 1000);
}

addEventListener("keydown", (event) => {

  if (event.key === "ArrowUp") {
    driection = "up";// ArrowUp->up
  } else if (event.key === "ArrowDown") {
    driection = "down";  // ArrowDown->down
  } else if (event.key === "ArrowRight") {
    driection = "right";// ArrowRight->right
  } else if (event.key === "ArrowLeft") {
    driection = "left";// ArrowLeft->left
  }
});
