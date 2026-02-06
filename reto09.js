function moveReno(board, moves) {
  const grid = board.trim().split('\n');
  const rows = grid.length;
  const cols = grid[0].length;

  let curruentRow, currentCol;
  for (let r = 0; r < rows; r++) {
    const c = grid[r].indexOf('@');
    if (c !== -1){
      curruentRow = r;
      currentCol = c;
      break;

    }
  }
  
   const directions = {
    'U': [-1, 0],
    'D': [1, 0],
    'L': [0, -1],
    'R': [0,1]
   };

   for (const move of moves) {
    const [dr, dc] = directions[move];
    curruentRow += dr;
    currentCol += dc;

    if (curruentRow < 0 || curruentRow >= rows ||
    currentCol < 0 || currentCol >= cols) {
    return 'crash';
    }

    const cell = grid[curruentRow][currentCol];

    if (cell ==='#') return 'crash';
    if (cell ==='*') return 'success';
    }
    return 'fail';

}