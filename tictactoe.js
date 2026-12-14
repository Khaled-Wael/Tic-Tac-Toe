let playerO = "O";
let playerX = "X";
let firstPlayer = playerX;
let currPlayer = playerX;

//               0   1  2    3   4   5   6   7   8 
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameCells;

let winningConditions = [
    [0, 1, 2], //horizontal row 1
    [3, 4, 5], //horizontal row 2
    [6, 7, 8], //horizontal row 3 
    [0, 3, 6], //vertical column 1
    [1, 4, 7], //vertical column 2
    [2, 5, 8], //vertical column 3
    [0, 4, 8], //diagonal
    [2, 4, 6], //anti-diagonal
];

let gameOver = false;
let vsComputer = true; //false = two players
let restartGameButton;

//score
let scoreX = 0;
let scoreO = 0;
let scoreDraw = 0;

let cellCenterX = [0.228, 0.5, 0.778];
let cellCenterY = [0.235, 0.51, 0.785];
let finishFill = 0.9;

//elements
let gameStatus;
let finishLine;
let scoreXText;
let scoreOText;
let scoreDrawText;
let modeComputerButton;
let modePlayerButton;


window.onload = function() {
    gameCells = document.getElementsByClassName("game-cell");
    for (let cell of gameCells) {
        cell.addEventListener("click", placeCell);
    }

    gameStatus = document.getElementById("game-status");
    finishLine = document.getElementById("finish-line");
    scoreXText = document.getElementById("score-x");
    scoreOText = document.getElementById("score-o");
    scoreDrawText = document.getElementById("score-draw");

    modeComputerButton = document.getElementById("mode-computer");
    modePlayerButton = document.getElementById("mode-player");
    modeComputerButton.addEventListener("click", function() {setMode(true); });
    modePlayerButton.addEventListener("click", function() {setMode(false); });

    restartGameButton = document.getElementById("game-restart-button");
    restartGameButton.addEventListener("click", restartGame);
    restartGame(); //start the first round
}

function placeCell() {
    if (gameOver) {
        return;
    }

    const index = parseInt(this.getAttribute("data-cell-index"));
    if (gameBoard[index] != "") {
        return;
    }

    //the computer plays 'O' so the player can not to click on its turn
    if (vsComputer && currPlayer == playerO) {
        return;
    }
    makeMove(index);

    // this.innerText = currPlayer;
    // gameBoard[index] = currPlayer;

    // //change players
    // currPlayer = (currPlayer == playerO) ? playerX : playerO;

    // //check winner
    // checkWinner ();
}

function makeMove(index) {
    gameBoard[index] = currPlayer;

    //put the X or O image in the cell
    let mark = document.createElement("img");
    mark.src = "./" + currPlayer + ".png";
    mark.alt = currPlayer;
    mark.style.setProperty("--tilt", (Math.random() * 14 - 7) + "deg"); //giving a random tilt
    gameCells[index].appendChild(mark);

    //check the winner
    checkWinner();
    if (gameOver) {
        return;
    }

    //change the player
    currPlayer = (currPlayer == playerO) ? playerX : playerO;
    updateStatus();

    if (vsComputer && currPlayer == playerO) {
        computerMove();
    }
}


function checkWinner () {
    for (let winCondition of winningConditions) {
        let a = gameBoard[winCondition[0]];
        let b = gameBoard[winCondition[1]];
        let c = gameBoard[winCondition[2]];

        if (a == b && b == c && a != "") {
            //dim the cells that are not winning
            for (let i = 0; i < gameBoard.length; i++) {
                if (!winCondition.includes(i)) {
                    gameCells[i].classList.add("dim-game-cell");
                }
            }
            showFinishLine(winCondition);
            gameOver = true;
            roundOver(a);
            return;
        }
    }

    //checking draw
    if (!gameBoard.includes("")) {
        gameOver = true;
        roundOver("");
    }
}

function roundOver(winner) {

    //update score
    if (winner == playerX) {
        scoreX++;
        scoreXText.innerText = scoreX;
    }
    else if (winner == playerO) {
        scoreO++;
        scoreOText.innerText = scoreO;
    }
    else {
        scoreDraw++;
        scoreDrawText.innerText = scoreDraw;
    }
    //status text
    if (winner == "") {
        gameStatus.innerText = "It's a draw";
    }
    else if (vsComputer) {
        gameStatus.innerText = (winner == playerX) ? "You win!" : "Computer wins!";
    }
    else {
        gameStatus.innerText = winner + " wins!";
    }

    //next round starts with the other player
    firstPlayer = (firstPlayer == playerX) ? playerO : playerX;
}

function updateStatus() {
    if (vsComputer) {
        gameStatus.innerText = (currPlayer == playerX) ? "Your turn" : "Computer is Thinking...";
    }
    else {
        gameStatus.innerText = currPlayer + "'s turn";
    }
}

function showFinishLine(winCondition) {
    //first and last cell of the winning line
    let start = winCondition[0];
    let end = winCondition[2];

    let startX = cellCenterX[start % 3];
    let startY = cellCenterY[Math.floor(start / 3)];
    let endX = cellCenterX[end % 3];
    let endY = cellCenterY[Math.floor(end / 3)];

    let dx = endX - startX;
    let dy = endY - startY;
    let length = Math.hypot(dx, dy) + 0.16; //a bit longer to pass the outer marks
    let angle = Math.atan2(dy, dx) * 180 / Math.PI;
    finishLine.style.left = (startX + endX) / 2 * 100 + "%";
    finishLine.style.top = (startY + endY) / 2 * 100 + "%";
    finishLine.style.width = length / finishFill * 100 + "%";
    finishLine.style.transform = "translate(-50%, -50%) rotate(" + angle + "deg)";

    //restart the finish line animation
    finishLine.style.display = "none";
    void finishLine.offsetWidth;
    finishLine.style.display = "block";

}


function restartGame () {
    gameOver = false;
    gameBoard = ["", "", "", "", "", "", "", "", ""];
    currPlayer = firstPlayer;

    for (let cell of gameCells) {
        cell.innerHTML = "";
        cell.classList.remove("dim-game-cell");
    }
    finishLine.style.display = "none";
    updateStatus();

    //if the computer starts, let it play
    if (vsComputer && currPlayer == playerO) {
        computerMove();
    }
}

function setMode(isComputer) {
    vsComputer = isComputer;
    modeComputerButton.classList.toggle("active-mode", isComputer);
    modePlayerButton.classList.toggle("active-mode", !isComputer);

    //reset the scsores
    scoreX = 0;
    scoreO = 0;
    scoreDraw = 0;
    scoreXText.innerText = 0;
    scoreOText.innerText = 0;
    scoreDrawText.innerText = 0;

    firstPlayer = playerX;
    restartGame();
}

function computerMove() {
    setTimeout(function() {

        if (gameOver || !vsComputer || currPlayer != playerO) {
            return;
        }
        makeMove(pickComputerMove());
    }, 550);

}

function pickComputerMove() {
    //find the empty cells
    let emptyCells = [];
    for (let i = 0; i < gameBoard.length; i++)  {
        if (gameBoard[i] == "") {
            emptyCells.push(i);
        }
    }
    
    // 1- winning 2- block 3-center 4-corner 5-any cell
    let winMove = findWinningMove(playerO, emptyCells);
    if (winMove != -1) {
        return winMove;
    }

    let blockMove = findWinningMove(playerX, emptyCells);
        if (blockMove != -1) {
        return blockMove;
    }

    if (emptyCells.includes(4)) {
        return 4;
    }

    let freeCorners = [];
    for (let corner of [0, 2, 6, 8]) {
        if (emptyCells.includes(corner)) {
            freeCorners.push(corner);
        }
    }
    if (freeCorners.length > 0) {
        return freeCorners[Math.floor(Math.random() * freeCorners.length)];
    }
    
    return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

function findWinningMove(player, emptyCells) {
    for(let i of emptyCells) {
        gameBoard[i] = player; //try the move
        let wins = hasWinner();
        gameBoard[i] = ""; //undo it
        if (wins) {
            return i;
        }
    }
    return -1;
}

function hasWinner() {
    for (let winCondition of winningConditions) {
        let a = gameBoard[winCondition[0]];
        let b = gameBoard[winCondition[1]];
        let c = gameBoard[winCondition[2]];

        if (a == b && b == c && a != "") {
            return true;
        }
    }
    return false;
    }