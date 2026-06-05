
let count = 0;

function changeCounter(amount) {
    
    count = count + amount;
    
    
    document.getElementById("number-display").innerHTML = count;
}

function resetCounter() {
    count = 0;
    document.getElementById("number-display").innerHTML = count;
}