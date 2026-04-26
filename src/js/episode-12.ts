export{}

let somme: number = 0;

/* On fait varier 'i' de 1 jusqu'à 10*/
for (let i = 1; i <= 10; i++) {
    somme += i;
    console.log(`Ajout de ${i}, le total partiel est : ${somme}`);
}
/*affichage*/
console.log("-----------------------------------------");
console.log(`La somme totale des 10 premiers entiers est : ${somme}`);