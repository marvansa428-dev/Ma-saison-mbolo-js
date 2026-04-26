export{};

/*variables*/
const n1 = prompt("Premier nombre :");
const n2 = prompt("Deuxième nombre :");
const n3 = prompt("Troisième nombre :");

/*conversion*/
const nombre1 = Number(n1);
const nombre2 = Number(n2);
const nombre3 = Number(n3);

/*calcul*/
const moyenne: number = (nombre1 + nombre2 + nombre3) / 3;
alert(`La moyenne de ces trois nombres est : ${moyenne}`);