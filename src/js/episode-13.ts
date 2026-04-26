const reponseCorrecte: number = 6; // Le résultat de 5 + 1
let reponseUtilisateur: number = 0;

while (reponseUtilisateur !== reponseCorrecte) {
    
    const saisie = prompt("Combien font 5 + 1 ?");
    reponseUtilisateur = Number(saisie);

    /*message pour aider si c'est faux*/
    if (reponseUtilisateur !== reponseCorrecte) {
        alert("Mauvaise réponse ! Réessayez.");
    }
}
/*affichage*/
alert("Bravo ! Vous avez trouvé la bonne réponse.");