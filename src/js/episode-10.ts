export{}

/*variables*/
const saisieMontant = prompt("Entrez le montant de la facture :");
const montantInitial = Number(saisieMontant)

/* On utilise 'let' car ce montant peut être modifié par la remise*/
let montantFinal: number = montantInitial;

/*Condition : Si le montant dépasse 40 000 F*/
if (montantInitial > 40000) {
/* Calcul de la remise (10% = montant * 0.10)*/
const remise = montantInitial * 0.10;
    
/* On déduit la remise du montant initial*/
    montantFinal = montantInitial - remise;
    
    alert(`une remise de 10% (${remise} F).`);
}
/*affichage*/
alert(`Le total à payer est de : ${montantFinal} F`);