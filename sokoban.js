// Configuração da fase
const boardSize = 5;
// Posições Iniciais
let playerPosition = { x: 1, y: 2 };
let boxes = [
    { x: 2, y: 2 }, // Caixa 1 (vai para (4, 4))
    { x: 3, y: 2 }, // Caixa 2 (vai para (4, 2))
    { x: 2, y: 3 }  // Caixa 3 (vai para (3, 3))
];
const targets = [
    { x: 3, y: 3 }, // Objetivo 1
    { x: 4, y: 2 }, // Objetivo 2
    { x: 4, y: 4 }  // Objetivo 3
];
let movementCount = 0;
const maxMovements = 5;

// Estado inicial das caixas para o reset
const initialBoxes = JSON.parse(JSON.stringify(boxes)); // Deep copy

// Inicializar o jogo
function initGame() {
    createBoard();
    updateBoard();
    document.addEventListener('keydown', handleKeyPress);
}

// Criar o tabuleiro visual
function createBoard() {
    const board = document.getElementById('board');
    board.innerHTML = '';

    // Configurar o CSS Grid para 5x5
    board.style.gridTemplateColumns = `repeat(${boardSize}, 60px)`;
    board.style.gridTemplateRows = `repeat(${boardSize}, 60px)`;

    for (let y = 0; y < boardSize; y++) {
        for (let x = 0; x < boardSize; x++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.id = `cell-${x}-${y}`;
            board.appendChild(cell);
        }
    }
}

// Atualizar o tabuleiro
function updateBoard() {
    // Limpar tabuleiro
    for (let y = 0; y < boardSize; y++) {
        for (let x = 0; x < boardSize; x++) {
            const cell = document.getElementById(`cell-${x}-${y}`);
            cell.innerHTML = '';
            cell.classList.remove('target');
        }
    }

    // Desenhar objetivos
    targets.forEach(target => {
        const cell = document.getElementById(`cell-${target.x}-${target.y}`);
        if (cell) cell.classList.add('target');
    });

    // Desenhar caixas
    boxes.forEach(box => {
        const cell = document.getElementById(`cell-${box.x}-${box.y}`);
        if (cell) {
            const boxElement = document.createElement('div');
            boxElement.className = 'box';

            // Verificar se a caixa está no objetivo
            const isOnTarget = targets.some(target =>
                target.x === box.x && target.y === box.y
            );
            if (isOnTarget) {
                boxElement.classList.add('box-on-target');
            }

            cell.appendChild(boxElement);
        }
    });

    // Desenhar jogador
    const playerCell = document.getElementById(`cell-${playerPosition.x}-${playerPosition.y}`);
    if (playerCell) {
        const playerElement = document.createElement('div');
        playerElement.className = 'player';
        playerCell.appendChild(playerElement);
    }

    // Atualizar contador
    document.getElementById('movementCount').textContent = movementCount;

    // Verificar vitória
    checkWinCondition();
}

// Manipular teclas pressionadas
function handleKeyPress(event) {
    // Parar movimentos se o jogo estiver vencido ou se o limite for atingido
    if (document.getElementById('message').textContent.includes('Parabéns') || movementCount >= maxMovements) return;

    let dx = 0, dy = 0;

    switch (event.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            dy = -1;
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            dy = 1;
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            dx = -1;
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            dx = 1;
            break;
        default:
            return;
    }

    // Prevenir o scroll da página com as setas
    event.preventDefault();

    movePlayer(dx, dy);
}

// Mover jogador
function movePlayer(dx, dy) {
    const newX = playerPosition.x + dx;
    const newY = playerPosition.y + dy;

    // 1. Verificar se está dentro do tabuleiro
    if (newX < 0 || newX >= boardSize || newY < 0 || newY >= boardSize) {
        return;
    }

    // 2. Verificar se há uma caixa na nova posição
    const boxIndex = boxes.findIndex(box => box.x === newX && box.y === newY);

    if (boxIndex !== -1) {
        // Tentar mover a caixa
        const newBoxX = newX + dx;
        const newBoxY = newY + dy;

        // 3. Verificar se a nova posição da caixa é válida (dentro dos limites)
        if (newBoxX < 0 || newBoxX >= boardSize || newBoxY < 0 || newBoxY >= boardSize) {
            return;
        }

        // 4. Verificar se há outra caixa na nova posição (caixa bloqueada)
        const hasAnotherBox = boxes.some((box, index) =>
            index !== boxIndex && box.x === newBoxX && box.y === newBoxY
        );

        if (hasAnotherBox) {
            return;
        }

        // Mover a caixa
        boxes[boxIndex].x = newBoxX;
        boxes[boxIndex].y = newBoxY;
    }

    // Mover jogador
    playerPosition.x = newX;
    playerPosition.y = newY;
    movementCount++;

    updateBoard();
}

// Verificar condição de vitória
function checkWinCondition() {
    let boxesOnTargets = 0;

    boxes.forEach(box => {
        const isOnTarget = targets.some(target =>
            target.x === box.x && target.y === box.y
        );
        if (isOnTarget) boxesOnTargets++;
    });

    const messageElement = document.getElementById('message');

    if (boxesOnTargets === boxes.length) {
        // Vitória: Caixas = Objetivos
        messageElement.textContent = '🎉 Parabéns! Você venceu!';
        messageElement.style.color = 'green';
    } else if (movementCount >= maxMovements) {
        // Derrota: Movimentos esgotados
        messageElement.textContent = '❌ Fim dos movimentos! Tente novamente.';
        messageElement.style.color = 'red';
    } else {
        messageElement.textContent = '';
    }
}

// Reiniciar o jogo
function resetGame() {
    playerPosition = { x: 1, y: 2 };
    // Restaurar a posição inicial das caixas
    boxes = JSON.parse(JSON.stringify(initialBoxes)); 
    movementCount = 0;
    
    // Limpar mensagem
    document.getElementById('message').textContent = '';
    
    updateBoard();
}

// Iniciar o jogo quando a página carregar
window.onload = initGame;
