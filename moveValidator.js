function isValidMove(board, fromX, fromY, toX, toY, currentPlayer) {
  if (toX < 0 || toX > 7 || toY < 0 || toY > 7) {
    return false;
  }
  
  if (board.getPiece(toX, toY) !== null) {
    return false;
  }
  
  const piece = board.getPiece(fromX, fromY);
  if (!piece) {
    return false;
  }
  
  const direction = piece.color === 'white' ? 1 : -1;
  
  const dx = toX - fromX;
  const dy = toY - fromY;
  
  // Regular move
  if (Math.abs(dx) === 1 && dy === direction) {
    if (board.areJumpsAvailable(currentPlayer)) {
      return false;
    }
    return true;
  }
  
  // Jump move
  if (Math.abs(dx) === 2 && dy === 2 * direction) {
    const jumpedX = fromX + dx / 2;
    const jumpedY = fromY + dy / 2;
    
    const jumpedPiece = board.getPiece(jumpedX, jumpedY);
    if (!jumpedPiece || jumpedPiece.color === piece.color) {
      return false;
    }
    
    return true;
  }
  
  return false;
}

function isJumpMove(fromX, fromY, toX, toY) {
  return Math.abs(toX - fromX) === 2 && Math.abs(toY - fromY) === 2;
}

function getJumpedPosition(fromX, fromY, toX, toY) {
  return [fromX + (toX - fromX) / 2, fromY + (toY - fromY) / 2];
}

module.exports = {
  isValidMove,
  isJumpMove,
  getJumpedPosition
};