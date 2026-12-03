// n factorial

// given an integer n find the facorial of that integer

function factorial(n) {
  let result  = 1;
  for(let i = 2; i<=n; i++){
    result = result * i
  }

  return result


  
}

console.log(factorial(4))