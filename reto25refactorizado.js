function execute(code) {
  let value = 0;
  let i = 0;

  const skipForward = (open, close) => {
    let depth = 1;
    while (depth > 0) {
      i++;
      if (code[i] === open) depth++;
      if (code[i] === close) depth--;
    }
  };

  const skipBackward = (open, close) => {
    let depth = 1;
    while (depth > 0) {
      i--;
      if (code[i] === close) depth++;
      if (code[i] === open) depth--;
    }
  };

  while (i < code.length) {
    switch (code[i]) {
      case '+':
        value++;
        break;
      case '-':
        value--;
        break;
      case '[':
        if (value === 0) skipForward('[', ']');
        break;
      case ']':
        if (value !== 0) skipBackward('[', ']');
        break;
      case '{':
        if (value === 0) skipForward('{', '}');
        break;
    }
    i++;
  }

  return value;
}