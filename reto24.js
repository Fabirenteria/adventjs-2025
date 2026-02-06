function isTreesSynchronized(tree1, tree2) {
  
  const check = (node1, node2) => {

    if (!node1 && !node2) return true;
    
   
    if (!node1 || !node2) return false;

    
    return (
      node1.value === node2.value &&
      check(node1.left, node2.right) &&
      check(node1.right, node2.left)
    );
  }

  
  const isSync = check(tree1, tree2);

 
  return [isSync, tree1.value];
}