 function elfBattle(elf1, elf2) {
  let hp1 = 3;
  let hp2 = 3;

  
  const rounds = elf1.length;

  for (let i = 0; i < rounds; i++) {
    const m1 = elf1[i];
    const m2 = elf2[i];

    let damageTo1 = 0;
    let damageTo2 = 0;

 
    if (m2 === 'F') damageTo1 = 2;
    if (m2 === 'A' && m1 !== 'B') damageTo1 = 1;


    if (m1 === 'F') damageTo2 = 2;
    if (m1 === 'A' && m2 !== 'B') damageTo2 = 1;

    hp1 -= damageTo1;
    hp2 -= damageTo2;

    
    if (hp1 <= 0 || hp2 <= 0) break;
  }

  
  if (hp1 <= 0 && hp2 <= 0) return 0; 
  if (hp1 === hp2) return 0;          
  if (hp1 <= 0) return 2;             
  if (hp2 <= 0) return 1;             
  
 
  return hp1 > hp2 ? 1 : 2;
} 