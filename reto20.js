function dropGifts(warehouse, drops) {
  
  const board = warehouse.map(row => [...row]);
  const rows = board.length;

  for (const colIndex of drops) {
    let targetRow = -1;

    
    for (let r = 0; r < rows; r++) {
      if (board[r][colIndex] === '.') {
        targetRow = r;
      } else {
        
        break;
      }
    }

   
    if (targetRow !== -1) {
      board[targetRow][colIndex] = '#';
    }
  }

  return board;
}