# Sokoban - Fase 5 Movimentos

Este repositório contém uma fase funcional do jogo Sokoban desenvolvida em HTML, CSS e JavaScript. O objetivo da fase é mover as 3 caixas para os 3 objetivos em **exatamente 5 movimentos**.

## 🕹️ Como Jogar

* **Movimentação:** Use as **setas do teclado (↑, ↓, ←, →)** ou as teclas **WASD** para mover o jogador.
* **Empurrar:** O jogador só pode **empurrar** as caixas (🟫) - não pode puxá-las.
* **Objetivo:** Empurre todas as caixas (🟫) para as posições de objetivo (🟩) em um máximo de **5 movimentos**.
* **Reiniciar:** Clique no botão "Reiniciar Fase" para tentar novamente.

## 📐 Configuração da Fase (Tabuleiro 5x5)

| Elemento | Posição (x, y) | Descrição |
| :---: | :---: | :--- |
| **Jogador** (🔵) | (1, 2) | Posição inicial. |
| **Caixa 1** (🟫) | (2, 2) | Posição inicial. |
| **Caixa 2** (🟫) | (3, 2) | Posição inicial. |
| **Caixa 3** (🟫) | (2, 3) | Posição inicial. |
| **Objetivo 1** (🟩) | (3, 3) | Posição final da Caixa 3. |
| **Objetivo 2** (🟩) | (4, 2) | Posição final da Caixa 2. |
| **Objetivo 3** (🟩) | (4, 4) | Posição final da Caixa 1. |

## ✅ Solução em 5 Movimentos

A fase foi criada com a seguinte sequência de movimentos como a solução mais eficiente:

1.  ➡️ **Direita** (Empurra Caixa 1 para (3, 2). Jogador em (2, 2))
2.  ⬇️ **Baixo** (Empurra Caixa 3 para **(3, 3) - Objetivo 1**. Jogador em (2, 4))
3.  ➡️ **Direita** (Empurra Caixa 2 para **(4, 2) - Objetivo 2**. Jogador em (4, 3))
4.  ⬆️ **Cima** (Move Jogador para (4, 2))
5.  ➡️ **Direita** (Empurra Caixa 1 para **(4, 4) - Objetivo 3**. Jogador em (4, 3))

**Resultado:** Todas as 3 caixas estão nos 3 objetivos.
