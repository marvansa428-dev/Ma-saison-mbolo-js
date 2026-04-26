export{}
/*Episode 2: interaction*/
const nom: string | null = prompt("saisir votre nom :");

/*Affichage*/
if (nom !== null && nom !== "") {
    const message: string = `Salut ${nom}`;

    /*Affichage en alerte*/
    alert(message);
} else {
    /*Message par defaut en cas d'absence de nom*/
    alert("Bonjour inconnu(e)");
}