import React from 'react';
import TicTacToe from './TicTacToe';

// Main App component - serves as the root component
// In a larger app, this would handle routing and global state
function App() {
  return (
    <div className="App">
      <TicTacToe /> {/* Render the TicTacToe game component */}
    </div>
  );
}

export default App;