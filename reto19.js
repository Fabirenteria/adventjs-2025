function revealSantaRoute(routes) {
  
  const fullPath = [routes[0][0], routes[0][1]];
  
  
  const routeMap = new Map();
  for (let i = 1; i < routes.length; i++) {
    routeMap.set(routes[i][0], routes[i][1]);
  }

  
  while (routeMap.has(fullPath[fullPath.length - 1])) {
    const nextDestination = routeMap.get(fullPath[fullPath.length - 1]);
    fullPath.push(nextDestination);
  }

  return fullPath;
}