function findUnsafeGifts(warehouse) {
  let unsafeCount = 0;

  for (let i = 0; i < warehouse.length; i++) {
    for (let j = 0; j < warehouse[i].length; j++) {
      if (warehouse[i][j] === '*') {
        const neighbors = [
          warehouse[i - 1]?.[j],
          warehouse[i + 1]?.[j],
          warehouse[i][j - 1],
          warehouse[i][j + 1]
        ];

        const isSafe = neighbors.some(neighbor => neighbor === '#');
        
        if (!isSafe) {
          unsafeCount++;
        }
      }
    }
  }

  
  return unsafeCount;
}
