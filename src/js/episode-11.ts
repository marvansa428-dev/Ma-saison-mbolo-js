export{}

/*variables*/
const saisie = prompt("Entrez le nombre dont vous voulez la table :");
const nombre = Number(saisie);

/*On utilise une variable de type texte pour stocker toute la table*/
let tableAffichage: string = `Table de ${nombre} :\n`;


/* On commence à 1, on s'arrête à 10, et on ajoute 1 à chaque tour (i++)*/
for (let i = 1; i <= 10; i++) {
    const resultat = nombre * i;
    
    tableAffichage += `${nombre} x ${i} = ${resultat}\n`;
}

/*affiche*/
alert(tableAffichage);