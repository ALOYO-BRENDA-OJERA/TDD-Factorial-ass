// Worked Solo. Aloyo Brenda
function Factorial(n){
    if (n < 0) return -1;
    if (n == 0) return 1;
    return n * Factorial(n - 1);
}

// Export the function (CommonJS)
module.exports = Factorial;
