function createPlayer(name, type) {
    const isX = () => type.toLowerCase() === 'x';
    return {name, isX};
}

function createGame() {
    const gameBoard = (function() {
        let board = [['', '', ''], ['', '', ''], ['', '', '']];

        // return true if board change was successful, false otherwise
        function getCell(r, c) {
            return board[r][c];
        }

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

    const player1 = createPlayer(prompt("Player 1 Name: "), prompt("Player 1 Type (X/O):"));
    const player2 = createPlayer(prompt("Player 2 Name: "), prompt("Player 2 Type (X/O):"));
    let playerTurn = 1;

    function takeTurn(r, c) {
        if(playerTurn == 1) {
            if(gameBoard.setCell(r, c, player1.isX() ? 'X' : 'O')) {
                playerTurn = 2;
            }
        }
        else {
            if(gameBoard.setCell(r, c, player2.isX() ? 'X' : 'O')) {
                playerTurn = 1;
            }
        }
    }
    
    function hasWinner() {
        for(let i = 0; i < 3; i++) {
            if(gameBoard.getCell(i, 0) != '' && gameBoard.getCell(i, 0) == gameBoard.getCell(i, 1) && gameBoard.getCell(i, 1) == gameBoard.getCell(i, 2)) return true;
            if(gameBoard.getCell(0, i) != '' && gameBoard.getCell(0, i) == gameBoard.getCell(1, i) && gameBoard.getCell(1, i) == gameBoard.getCell(2, i)) return true;
        }

        if(gameBoard.getCell(0, 0) != '' && gameBoard.getCell(0, 0) == gameBoard.getCell(1, 1) && gameBoard.getCell(1, 1) == gameBoard.getCell(2, 2)) return true;
        if(gameBoard.getCell(0, 2) != '' && gameBoard.getCell(0, 2) == gameBoard.getCell(1, 1) && gameBoard.getCell(1, 1) == gameBoard.getCell(2, 0)) return true;
        
        return false;
    }

    return {takeTurn, hasWinner};
}