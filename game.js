const { Board } = require('./board');
const { isValidMove, isJumpMove, getJumpedPosition } = require('./moveValidator');

class Game {
  constructor() {
    this.board = new Board();
    this.currentPlayer = 'white';
    this.isJumpSequence = false;
    this.jumpingPiece = null;
  }

  switchPlayer() {
    this.currentPlayer = this.currentPlayer === 'white' ? 'red' : 'white';
    this.isJumpSequence = false;
    this.jumpingPiece = null;
  }

  processMove(moveStr, lineNumber) {
    const [x0, y0, x1, y1] = moveStr.split(',').map(coord => parseInt(coord, 10));

    if ([x0, y0, x1, y1].some(isNaN) || 
        [x0, y0, x1, y1].some(coord => coord < 0 || coord > 7)) {
      return { illegal: true };
    }

    const piece = this.board.getPiece(x0, y0);
    
    if (!piece || piece.color !== this.currentPlayer) {
      return { illegal: true };
    }

    if (this.isJumpSequence && (x0 !== this.jumpingPiece.x || y0 !== this.jumpingPiece.y)) {
      return { illegal: true };
    }

    if (!isValidMove(this.board, x0, y0, x1, y1, this.currentPlayer)) {
      return { illegal: true };
    }

    const jumpsAvailable = this.board.areJumpsAvailable(this.currentPlayer);

    if (jumpsAvailable && !isJumpMove(x0, y0, x1, y1)) {
      return { illegal: true };
    }

    this.board.movePiece(x0, y0, x1, y1);

    if (isJumpMove(x0, y0, x1, y1)) {
      const [jumpedX, jumpedY] = getJumpedPosition(x0, y0, x1, y1);
      this.board.removePiece(jumpedX, jumpedY);
      
      const moreJumps = this.board.canPieceJump(x1, y1);
      
      if (moreJumps) {
        this.isJumpSequence = true;
        this.jumpingPiece = { x: x1, y: y1 };
      } else {
        this.switchPlayer();
      }
    } else {
      this.switchPlayer();
    }

    return { illegal: false };
  }

  getResult() {
    // Check if the game is incomplete (current player has legal moves)
    if (this.board.hasLegalMoves(this.currentPlayer)) {
      return 'incomplete game';
    }

    const { white, red } = this.board.countPieces();
    
    // Determine the winner
    if (white > red) {
      return 'white';
    } else if (red > white) {
      return 'red';
    } else {
      return 'tie';
    }
  }
}

module.exports = { Game };