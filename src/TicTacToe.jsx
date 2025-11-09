import React, { useState, useEffect } from 'react';

// Main TicTacToe component that manages the game state and renders the board
const TicTacToe = () => {
  // State: board is an array of 9 elements (null, 'X', or 'O') representing the 3x3 grid
  const [board, setBoard] = useState(Array(9).fill(null));

  // State: tracks which player's turn it is (true = X's turn, false = O's turn)
  const [isXNext, setIsXNext] = useState(true);

  // State: stores the winner ('X', 'O', or null if no winner yet)
  const [winner, setWinner] = useState(null);

  // State: tracks dark mode (true = dark, false = light)
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Checks if there's a winner by examining all possible winning combinations
  // Returns 'X', 'O', or null
  const checkWinner = (squares) => {
    // All 8 possible winning combinations (3 rows, 3 columns, 2 diagonals)
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], // rows
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], // columns
      [0, 4, 8],
      [2, 4, 6], // diagonals
    ];

    // Check each winning combination
    for (let line of lines) {
      const [a, b, c] = line;
      // If all three positions have the same non-null value, we have a winner
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a]; // Return 'X' or 'O'
      }
    }
    return null; // No winner found
  };

  // useEffect: Side effect that runs after every board state change
  // This automatically checks for a winner whenever the board is updated
  useEffect(() => {
    console.log('Board updated:', board); // Debug: log current board state
    const gameWinner = checkWinner(board);
    console.log('Winner:', gameWinner); // Debug: log winner status
    setWinner(gameWinner); // Update winner state if someone won
  }, [board]); // Dependency array: only re-run when board changes

  // useEffect: Update body background color when dark mode changes
  useEffect(() => {
    document.body.style.backgroundColor = isDarkMode ? '#1a1a1a' : '#fff';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
  }, [isDarkMode]);

  // Handles player clicks on board squares
  // index: position on the board (0-8)
  const handleClick = (index) => {
    console.log('Square clicked:', index); // Debug: log which square was clicked

    // Ignore click if square is already filled or game is over
    if (board[index] || winner) return;

    // Create a copy of the board to maintain immutability
    const newBoard = [...board];

    // Place current player's mark (X or O) at the clicked position
    newBoard[index] = isXNext ? 'X' : 'O';
    console.log('Player:', isXNext ? 'X' : 'O'); // Debug: log current player

    // Update board state with the new move
    setBoard(newBoard);

    // Switch to the other player's turn
    setIsXNext(!isXNext);
  };

  // Resets all game state to start a new game
  const resetGame = () => {
    setBoard(Array(9).fill(null)); // Clear the board
    setIsXNext(true); // X always goes first
    setWinner(null); // Clear winner status
  };

  // Renders individual square button with click handler
  // index: position on the board (0-8)
  const renderSquare = (index) => (
    <button
      key={index}
      onClick={() => handleClick(index)} // Call handleClick when square is clicked
      style={{
        width: '12vmin',
        height: '12vmin',
        fontSize: '6vmin',
        border: isDarkMode ? '1px solid #555' : '1px solid #000',
        background: isDarkMode ? '#2a2a2a' : '#fff',
        color: isDarkMode ? '#e0e0e0' : '#000',
        cursor: 'pointer',
      }}
    >
      {board[index]} {/* Display 'X', 'O', or empty */}
    </button>
  );

  // Render the game UI
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '2vmin',
        minHeight: '100vh',
        backgroundColor: isDarkMode ? '#1a1a1a' : '#fff',
        color: isDarkMode ? '#e0e0e0' : '#000',
        transition: 'background-color 0.3s, color 0.3s',
      }}
    >
      <h1 style={{ fontSize: '5vmin', margin: '2vmin 0' }}>Tic Tac Toe</h1>

      {/* Dark mode toggle button */}
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        style={{
          padding: '1vmin 2vmin',
          marginBottom: '2vmin',
          fontSize: '2vmin',
          cursor: 'pointer',
          backgroundColor: isDarkMode ? '#333' : '#f0f0f0',
          color: isDarkMode ? '#e0e0e0' : '#000',
          border: isDarkMode ? '1px solid #555' : '1px solid #ccc',
          borderRadius: '0.5vmin',
        }}
      >
        {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      {/* Game status display: shows winner, tie, or next player */}
      <div style={{ marginBottom: '2vmin' }}>
        {winner ? (
          <>
            <h2 style={{ fontSize: '4vmin', margin: '1vmin 0' }}>Winner: Player {winner === 'X' ? '1' : '2'}!</h2>{' '}
            {/* Display winner as Player 1 or 2 */}
            <p
              style={{
                color: isDarkMode ? '#ffa726' : '#d84315',
                fontWeight: 'bold',
                fontSize: '2.5vmin',
                margin: '1vmin 0',
              }}
            >
              Please Reset the Game to Play Again
            </p>
          </>
        ) : board.every((square) => square) ? (
          <>
            <h2 style={{ fontSize: '4vmin', margin: '1vmin 0' }}>It's a draw!</h2> {/* Display draw if all squares filled with no winner */}
            <p
              style={{
                color: isDarkMode ? '#ffa726' : '#d84315',
                fontWeight: 'bold',
                fontSize: '2.5vmin',
                margin: '1vmin 0',
              }}
            >
              Please Reset the Game to Play Again
            </p>
          </>
        ) : (
          <h2 style={{ fontSize: '4vmin', margin: '1vmin 0' }}>Next player: {isXNext ? '1 (X)' : '2 (O)'}</h2> // Display player number with letter
        )}
      </div>

      {/* 3x3 grid of squares using CSS Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 12vmin)', // 3 columns responsive to viewport
          gap: '0.3vmin',
          justifyContent: 'center',
          marginBottom: '2vmin',
        }}
      >
        {/* Create 9 squares by mapping over array indices */}
        {Array(9)
          .fill(null)
          .map((_, index) => renderSquare(index))}
      </div>

      {/* Reset button to start a new game */}
      <button
        onClick={resetGame}
        style={{
          padding: '1.5vmin 3vmin',
          fontSize: '2.5vmin',
          cursor: 'pointer',
          backgroundColor: (winner || board.every(square => square))
            ? isDarkMode
              ? '#ffa726'
              : '#ffeb3b'
            : isDarkMode
            ? '#333'
            : '#fff',
          color: isDarkMode && !winner && !board.every(square => square) ? '#e0e0e0' : '#000',
          border: (winner || board.every(square => square))
            ? isDarkMode
              ? '0.4vmin solid #ff6f00'
              : '0.4vmin solid #ff9800'
            : isDarkMode
            ? '0.15vmin solid #555'
            : '0.15vmin solid #ccc',
          fontWeight: (winner || board.every(square => square)) ? 'bold' : 'normal',
          borderRadius: '0.5vmin',
        }}
      >
        Reset Game
      </button>
    </div>
  );
};

export default TicTacToe;
