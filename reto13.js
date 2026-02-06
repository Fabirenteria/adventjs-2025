function runFactory(factory) {
  let row = 0;
  let col = 0;

  const visited = new Set();

  while (true) {
    
    if (
      row < 0 || 
      row >= factory.length || 
      col < 0 || 
      col >= factory[0].length
    ) {
      return 'broken';
    }


    const posKey = row + ',' + col;
   

    if (visited.has(posKey)) {
      return 'loop';
    }

    visited.add(posKey);
    const step = factory[row][col];

    if (step === '.') {
      return 'completed';
    }

    
    if (step === '>') col++;
    else if (step === '<') col--;
    else if (step === '^') row--;
    else if (step === 'v') row++;
  }
}