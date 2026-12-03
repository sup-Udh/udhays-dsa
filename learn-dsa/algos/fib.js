function fibbanoci(n) {
  
  // base stater sequence:
  const fib = [0,1] // [refilling the array with starter two numbers]
  for(let i = 2; i <n; i++){
    // adding the previous two numbers right now:
    var nextNum = fib[i-1] + fib[i-2]
    fib.push(nextNum);
    
  }
  return fib
  
}

console.log(fibbanoci(7))