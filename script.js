function createPlayer(name, type) {
    const isX = () => type.toLowerCase() === 'x';
    return {name, isX};
}

function createGame(player1Name, player2Name) {
    const gameBoard = (function() {
        let board = [['', '', ''], ['', '', ''], ['', '', '']];

        function getCell(r, c) {
            return board[r][c];
        }

        // return true whether action was successful, false otherwise
        function setCell(r, c, type) {
            if(board[r][c] != '') {
                console.log("Unable to take turn. Spot already taken");
                return false;
            }

            board[r][c] = type;
            return true;
        }

        return {getCell, setCell};
    })();

    const player1 = createPlayer(player1Name, 'X');
    const player2 = createPlayer(player2Name, 'O');
    let playerTurn = 1;

    // return whether an X or O was placed, or an empty string when the action was unsuccessful
    function takeTurn(r, c) {
        if(getWinner()) return '';
        
        if(playerTurn == 1) {
            if(gameBoard.setCell(r, c, 'X')) {
                playerTurn = 2;
                return 'X';
            }
        }
        else {
            if(gameBoard.setCell(r, c, 'O')) {
                playerTurn = 1;
                return 'O';
            }
        }

        return '';
    }
    
    function getWinner() {
        let winner = null;
        for(let i = 0; i < 3; i++) {
            if(gameBoard.getCell(i, 0) != '' && gameBoard.getCell(i, 0) == gameBoard.getCell(i, 1) && gameBoard.getCell(i, 1) == gameBoard.getCell(i, 2)) {
                winner = gameBoard.getCell(i, 0);
                break;
            }
            if(gameBoard.getCell(0, i) != '' && gameBoard.getCell(0, i) == gameBoard.getCell(1, i) && gameBoard.getCell(1, i) == gameBoard.getCell(2, i)) {
                winner = gameBoard.getCell(0, i);
                break;
            }
        }

        if(gameBoard.getCell(0, 0) != '' && gameBoard.getCell(0, 0) == gameBoard.getCell(1, 1) && gameBoard.getCell(1, 1) == gameBoard.getCell(2, 2)) winner = gameBoard.getCell(0, 0);
        if(gameBoard.getCell(0, 2) != '' && gameBoard.getCell(0, 2) == gameBoard.getCell(1, 1) && gameBoard.getCell(1, 1) == gameBoard.getCell(2, 0)) winner = gameBoard.getCell(0, 2);
        
        if(winner == 'X') return player1;
        else if(winner == 'O') return player2;

        return null;
    }

    return {takeTurn, getWinner};
}

const newGameBtn = document.querySelector(".newGame");
const startBtn = document.querySelector(".startBtn");
const container = document.querySelector(".container");
const startDialog = document.querySelector(".startDialog");
const endDialog = document.querySelector(".endDialog");
const closeBtn = document.querySelector(".close")
let gameObj;

newGameBtn.addEventListener("click", () => {
    startDialog.showModal();
});

startBtn.addEventListener("click", (event) => {
    container.replaceChildren();
    const player1 = document.querySelector("#player1Name");
    const player2 = document.querySelector("#player2Name");

    if(player1.value == '' || player2.value == '') return;

    event.preventDefault();

    gameObj = createGame(player1.value, player2.value);
    player1.value = '';
    player2.value = '';

    const board = document.createElement("div");
    board.classList.add("board");

    for(let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        cell.addEventListener("click", () => {
            const type = gameObj.takeTurn(Math.floor(i / 3), i % 3);
            if(type) {
                cell.textContent = type;
            }
            else {
                return;
            }

            const winner = gameObj.getWinner();

            if(winner) {
                endDialog.firstChild.textContent = `${winner.name} WON!`;
                endDialog.showModal();
            }
        });

        board.appendChild(cell);
    }

    container.appendChild(board);

    startDialog.close();
});

closeBtn.addEventListener("click", () => {
    endDialog.close();
});