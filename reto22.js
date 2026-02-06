function canEscape(maze) {
  const rows = maze.length;
  const cols = maze[0].length;
  let startRow, startCol;

  
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (maze[r][c] === 'S') {
        startRow = r;
        startCol = c;
        break;
      }
    }
  }

  const queue = [[startRow, startCol]];
  const visited = new Set();
  visited.add(startRow + ',' + startCol);

  
  while (queue.length > 0) {
    const [r, c] = queue.shift();

    
    const moves = [
      [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]
    ];

    for (const [nr, nc] of moves) {
      
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        const cell = maze[nr][nc];

        
        if (cell === 'E') return true;

        
        if (cell !== '#' && !visited.has(nr + ',' + nc)) {
          visited.add(nr + ',' + nc);
          queue.push([nr, nc]);
        }
      }
    }
  }

  return false;
}