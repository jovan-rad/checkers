# Checkers Game

A command-line implementation of the classic Checkers game that processes moves from an input file and determines game results.

## Project Structure

The code is organized into the following modules:

- The main `index.js` file handles reading the input file and coordinating the game flow
- The `game.js` module manages the game state and processes moves
- The `board.js` module represents the game board and provides methods for piece manipulation
- The `moveValidator.js` module contains functions for validating moves according to the game rules

## Usage

To run the program with one of the test files, use the command:
```bash
node index.js <path-to-moves-file>
```

For example:
```bash
node index.js .\cases\red.txt
```