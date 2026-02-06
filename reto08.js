function findUniqueToy(toy) {
  if(!toy) return "";

  const normalized = toy.toLowerCase();

  const count = {};

  
  for (const char of normalized) {
    count[char] = (count[char] || 0) + 1;
  }

 
  for (let i = 0; i < normalized.length; i++) {
    if (count[normalized[i]] === 1) {
      return toy[i];
    }
  }

  return "";
}