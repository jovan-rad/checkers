const fs = require('fs');
const path = require('path');
const { Game } = require('./game.js');

if (process.argv.length < 3) {
  console.error('Please provide a file path as an argument');
  process.exit(1);
}

const filePath = process.argv[2];

try {
  const fileContent = fs.readFileSync(filePath, 'utf8');
  
  const moves = fileContent.split('\n').filter(line => line.trim() !== '');
  
  const game = new Game();
  
  let lineNumber = 1;
  for (const move of moves) {
    const result = game.processMove(move, lineNumber);
    if (result.illegal) {
      console.log(`line ${lineNumber} illegal move: ${move}`);
      process.exit(0);
    }
    lineNumber++;
  }
  
  // Output the winner
  const result = game.getResult();
  console.log(result);
  
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(1);
}