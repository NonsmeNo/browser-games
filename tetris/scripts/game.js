import { Tetris } from "./tetris.js";
import { getCellIndex } from "./utilities.js";

const tetris = new Tetris();
const cells = document.querySelectorAll('.cell');

initKeydown();
draw();

function initKeydown() {
    document.addEventListener('keydown', (event) => {
        switch (event.key) {
            case 'ArrowDown':
                moveDown();
                break;
            case 'ArrowLeft':
                moveLeft();
                break;
            case 'ArrowRight':
                moveRight();
                break;
            case ' ':
            case 'Space':
                rotateTetromino(); // например, поворот фигуры
        break;
            default:
                break;
        }
    });
}

function moveDown() {
    tetris.moveTetrominoDown();
    draw();
}

function moveLeft() {
    tetris.moveTetrominoLeft();
    draw();
}

function moveRight() {
    tetris.moveTetrominoRight();
    draw();
}

function rotateTetromino() {
    tetris.rotateTetromino();
    draw();
}

function draw() {
    cells.forEach(cell => cell.className = 'cell');
    drawTetromino();
}

function drawTetromino() {
    const name = tetris.tetromino.name;
    const matrixSize = tetris.tetromino.matrix.length;
    for (let row = 0; row < matrixSize; ++row) {
        for (let column = 0; column < matrixSize; ++column) {
            if (!tetris.tetromino.matrix[row][column]) continue;
            if (tetris.tetromino.row + row < 0) continue;
            const cellIndex = getCellIndex(tetris.tetromino.row + row, tetris.tetromino.column + column);
            cells[cellIndex].classList.add(name);
        }
    }


}