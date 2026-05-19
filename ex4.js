function isEven(num) {
    if(num % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

let num = +prompt("Hãy nhập 1 số nguyên bất kỳ:");
if(isNaN(Number(num))) {
        alert("Hãy nhập vào 1 số!");
} else if(isEven(num)) {
    alert("Số chẵn!");
} else {
    alert("Số lẻ!");
}