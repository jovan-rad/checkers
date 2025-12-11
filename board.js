class Board {
  constructor() {
    this.board = Array(8).fill().map(() => Array(8).fill(null));
    
    this.setupInitialPositions();
  }

  setupInitialPositions() {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 8; col++) {
        if ((row + col) % 2 === 1) {
          this.board[row][col] = { color: 'white' };
        }
      }
    }
    
    for (let row = 5; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if ((row + col) % 2 === 1) {
          this.board[row][col] = { color: 'red' };
        }
      }
    }
  }

  getPiece(x, y) {
    // Check if coordinates are within bounds
    if (x < 0 || x > 7 || y < 0 || y > 7) {
      return null;
    }
    return this.board[y][x];
  }

  setPiece(x, y, piece) {
    this.board[y][x] = piece;
  }

  removePiece(x, y) {
    this.board[y][x] = null;
  }

  movePiece(fromX, fromY, toX, toY) {
    const piece = this.getPiece(fromX, fromY);
    this.setPiece(toX, toY, piece);
    this.removePiece(fromX, fromY);
  }

  areJumpsAvailable(color) {
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const piece = this.getPiece(x, y);
        if (piece && piece.color === color && this.canPieceJump(x, y)) {
          return true;
        }
      }
    }
    return false;
  }

  // Check if a specific piece can make a jump
  canPieceJump(x, y) {
    const piece = this.getPiece(x, y);
    if (!piece) return false;

    const directions = piece.color === 'white' 
      ? [{ dx: 1, dy: 1 }, { dx: -1, dy: 1 }] 
      : [{ dx: 1, dy: -1 }, { dx: -1, dy: -1 }];

    for (const { dx, dy } of directions) {
      const jumpedX = x + dx;
      const jumpedY = y + dy;
      
      const destX = x + 2 * dx;
      const destY = y + 2 * dy;
      
      if (destX < 0 || destX > 7 || destY < 0 || destY > 7) {
        continue;
      }
      
      const jumpedPiece = this.getPiece(jumpedX, jumpedY);
      if (!jumpedPiece || jumpedPiece.color === piece.color) {
        continue;
      }
      
      if (this.getPiece(destX, destY) !== null) {
        continue;
      }
      
      return true;
    }
    
    return false;
  }

  // Check if a piece can make a regular move (not a jump)
  canPieceMove(x, y) {
    const piece = this.getPiece(x, y);
    if (!piece) return false;

    const directions = piece.color === 'white' 
      ? [{ dx: 1, dy: 1 }, { dx: -1, dy: 1 }]
      : [{ dx: 1, dy: -1 }, { dx: -1, dy: -1 }];

    for (const { dx, dy } of directions) {
      const destX = x + dx;
      const destY = y + dy;
      
      if (destX < 0 || destX > 7 || destY < 0 || destY > 7) {
        continue;
      }
      
      if (this.getPiece(destX, destY) === null) {
        return true;
      }
    }
    
    return false;
  }

  hasLegalMoves(color) {
    if (this.areJumpsAvailable(color)) {
      return true;
    }
    
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const piece = this.getPiece(x, y);
        if (piece && piece.color === color && this.canPieceMove(x, y)) {
          return true;
        }
      }
    }
    
    return false;
  }

  countPieces() {
    let white = 0;
    let red = 0;
    
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const piece = this.getPiece(x, y);
        if (piece) {
          if (piece.color === 'white') {
            white++;
          } else {
            red++;
          }
        }
      }
    }
    
    return { white, red };
  }
}

module.exports = { Board };