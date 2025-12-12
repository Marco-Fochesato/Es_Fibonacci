function generaFibonacci() {
    const n = parseInt(document.getElementById("nFib").value);

    if (n <= 0) {
        document.getElementById("output").innerHTML = "Inserisci un numero valido.";
    return;
    }

    const fib = [];
    fib[0] = 0;
    if (n > 1) fib[1] = 1;

    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }

    document.getElementById("output").innerHTML = fib.join(", ");
}