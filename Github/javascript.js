function contaCifre(num) {

    if (num > 9999) {
        console.log("Numero troppo grande");
    } else if (num >= 0 && num <= 9) {
        console.log("1 cifra");
    } else if (num >= 10 && num <= 99) {
        console.log("2 cifre");
    } else if (num >= 100 && num <= 999) {
        console.log("3 cifre");
    } else if (num >= 1000 && num <= 9999) {
        console.log("4 cifre");
    } else {
        console.log("Inserire un numero intero positivo");
    }
}

contaCifre(9);
contaCifre(99);
contaCifre(999);
contaCifre(9999);
contaCifre(12000);