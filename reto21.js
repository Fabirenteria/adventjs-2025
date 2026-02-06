function clearGifts(warehouse, drops) {
  
  const board = warehouse.map(row => [...row]);
  const rows = board.length;
  const cols = board[0].length;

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

 
      const isRowFull = board[targetRow].every(cell => cell === '#');

      if (isRowFull) {
        
        board.splice(targetRow, 1);
        
        
        board.unshift(new Array(cols).fill('.'));
      }
    }
  }

  return board;
}
