import React, { useCallback, useEffect, useState } from "react";
import "./MazeGame.css";

const initialGrid = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9],
];

const MazeGame = () => {
  const [grid, setGrid] = useState(initialGrid.map((row) => [...row]));
  const [gameWon, setGameWon] = useState(false);

  const resetGame = () => {
    setGrid(initialGrid.map((row) => [...row]));
    setGameWon(false);
  };

  const hasDuplicate = (grid, row, col) => {
    const num = grid[row][col];
    if (num === 0) return false;

    // Check row
    for (let i = 0; i < 9; i++) {
      if (i !== col && grid[row][i] === num) return true;
    }

    // Check column
    for (let i = 0; i < 9; i++) {
      if (i !== row && grid[i][col] === num) return true;
    }

    // Check 3x3 box
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const r = boxRow + i;
        const c = boxCol + j;
        if (r !== row && c !== col && grid[r][c] === num) return true;
      }
    }

    return false;
  };

  const isSolved = () => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (grid[r][c] === 0 || hasDuplicate(grid, r, c)) {
          return false;
        }
      }
    }
    return true;
  };

  useEffect(() => {
    setGameWon(isSolved());
  }, [grid]);

  const handleClick = useCallback(
    (x, y) => {
      if (gameWon) return;
      if (initialGrid[y][x] !== 0) return;

      const newGrid = grid.map((row) => [...row]);
      let newVal = newGrid[y][x] + 1;
      if (newVal > 9) newVal = 0;
      newGrid[y][x] = newVal;
      setGrid(newGrid);
    },
    [grid, gameWon]
  );

  const displayCells = () => {
    return (
      <div>
        {grid.map((row, y) => {
          return (
            <div key={y} className="maze-row">
              {row.map((cell, x) => {
                let cellClass = "maze-cell ";
                if (initialGrid[y][x] !== 0) {
                  cellClass += "fixed ";
                }
                if (grid[y][x] !== 0 && hasDuplicate(grid, y, x)) {
                  cellClass += "invalid ";
                }

                return (
                  <div
                    key={`${x}-${y}`}
                    className={cellClass}
                    onClick={() => handleClick(x, y)}
                  >
                    {grid[y][x] !== 0 ? grid[y][x] : ""}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div>
      <h1>Sudoku Game</h1>
      <div className="maze-container">
        <div className="maze">{displayCells()}</div>
      </div>
      {gameWon && (
        <div>
          <div className="message">Good Job</div>
          <button onClick={resetGame}>Reset Game</button>
        </div>
      )}
    </div>
  );
};

export default MazeGame;
