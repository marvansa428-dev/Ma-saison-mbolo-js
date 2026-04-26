export{}

/*variables*/
const nom = prompt("Quel est votre nom ?");
const sexe = prompt("Quel est votre sexe ? (M ou F)");

/*conditions*/
if (sexe === "M" || sexe === "m") {
    alert(`Bonjour monsieur ${nom}`);
} else if (sexe === "F" || sexe === "f") {
    alert(`Bonjour madame ${nom}`);
    }