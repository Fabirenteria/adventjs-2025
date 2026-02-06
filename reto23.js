function minStepsToDeliver(map) {
  const rows = map.length;
  const cols = map[0].length;
  let startRow, startCol;

  
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (map[r][c] === 'S') {
        startRow = r;
        startCol = c;
        break; 
      }
    }
  }

  
  const distances = Array.from({ length: rows }, () => Array(cols).fill(-1));
  const queue = [[startRow, startCol]];
  distances[startRow][startCol] = 0;

  while (queue.length > 0) {
    const [r, c] = queue.shift();
    const currentDist = distances[r][c];

    
    const moves = [
      [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]
    ];

    for (const [nr, nc] of moves) {
     
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        if (map[nr][nc] !== '#' && distances[nr][nc] === -1) {
          distances[nr][nc] = currentDist + 1;
          queue.push([nr, nc]);
        }
      }
    }
  }

  let totalSteps = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (map[r][c] === 'G') {
        
        if (distances[r][c] === -1) return -1;
        
       
        totalSteps += distances[r][c];
      }
    }
  }

  return totalSteps;
}