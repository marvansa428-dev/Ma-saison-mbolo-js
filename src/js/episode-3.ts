export{}

/*declaration de deux variables*/
const premierSaisie = prompt("entrer le premier nombre :");
const deuxiemeSaisie =  prompt("entrer le deuxième nombre :");

/*donner de la valeur aux variables*/
const nombre1: number = Number(premierSaisie);
const nombre2: number = number(deuxiemeSaisie);

/* on additionne*/
const somme: number = nombre1 + nombre2;

/*affichage*/
alert(`La somme de ces deux nombres est : ${somme}`);