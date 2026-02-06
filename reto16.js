function packGifts(gifts, maxWeight) {
  if (gifts.length === 0) return 0;

  if (gifts.some(w => w > maxWeight)) return null;

  let sledsCount = 1;
  let currentWeight = 0;

  for (const gift of gifts) {
    if (currentWeight + gift <= maxWeight) {
      currentWeight += gift;
    } else {
      sledsCount++;
      currentWeight = gift;
    }
  }

  return sledsCount;
}