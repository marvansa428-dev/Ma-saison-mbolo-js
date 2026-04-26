export{}

/*variables*/
let saisieAge = prompt("Quel est votre âge ?");

// On convertit la saisie en nombre
let age: number = Number(saisieAge);

/* la condition : l'âge est-il supérieur ou égal à 18 ?*/
if (age >= 18) {
    
    /*affichage si vrai*/
    alert("Vous êtes majeur.");
} else {
     /*affichage si faux*/
    alert("Vous êtes mineur.");
    }