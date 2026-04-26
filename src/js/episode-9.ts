export{}

/*variables*/
const saisie = prompt("Entrez la moyenne de l'élève (0 à 20) :");
const moyenne = Number(saisie);

/*la moyenne est valide (entre 0 et 20)*/
if (isNaN(moyenne) || moyenne < 0 || moyenne > 20) {
    alert("Veuillez saisir une moyenne valide entre 0 et 20.");
} 
/* On teste ensuite les tranches pour les mentions*/
else if (moyenne >= 18) {
    alert("Mention : Excellent");
} 
else if (moyenne >= 16) {
    alert("Mention : Très bien");
} 
else if (moyenne >= 14) {
    alert("Mention : Bien");
} 
else if (moyenne >= 12) {
    alert("Mention : Assez-bien");
} 
else if (moyenne >= 10) {
    alert("Mention : Passable");
} 
else {
    alert("Pas de mention (en dessous de la moyenne)");
}
