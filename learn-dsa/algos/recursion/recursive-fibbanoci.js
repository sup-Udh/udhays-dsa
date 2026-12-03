// always think how to breakdown the problem into smaller probles

// base case: termination takes 
function fibbanochi(n){
    if (n < 2) {
        return n
    }

    return fibbanochi(n-1) + fibbanochi(n-2)


}

console.log(fibbanochi(6))