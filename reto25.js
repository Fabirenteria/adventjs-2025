function execute(code) {
  let value = 0; 
  let i = 0;     

  while (i < code.length) {
    const char = code[i];

    if (char === '+') {
      value++;
    } else if (char === '-') {
      value--;
    } else if (char === '[') {
      
      if (value === 0) {
        let depth = 1;
        while (depth > 0) {
          i++;
          if (code[i] === '[') depth++;
          if (code[i] === ']') depth--;
        }
      }
    } else if (char === ']') {
      
      if (value !== 0) {
        let depth = 1;
        while (depth > 0) {
          i--;
          if (code[i] === ']') depth++;
          if (code[i] === '[') depth--;
        }
      }
    } else if (char === '{') {
      
      if (value === 0) {
        let depth = 1;
        while (depth > 0) {
          i++;
          if (code[i] === '{') depth++;
          if (code[i] === '}') depth--;
        }
      }
    } else if (char === '}') {
      
    }

    
    i++;
  }

  return value;
}
  