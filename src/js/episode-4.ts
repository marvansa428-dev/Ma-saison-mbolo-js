export{}
 /*episode 4: permutation de deux variables*/

 let a: number = 10;
 let b: number = 34;

 console.log("Avant permutation : a =", a, "et b =", b);

 /*création du variable temporaire*/
 const temporaire = a; 

 /* on met la valeur de `b` dans `a`*/
 a = b;

 b = temporaire;
 console.log("Après permutation : a =", a, "et b =", b);