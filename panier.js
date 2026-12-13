//Exercice 2
let prix = "250"; 
let quantite = "3"; 
const tauxTVA = 0.20; 

console.log(typeof(prix));
console.log(typeof(quantite));
console.log(typeof(tauxTVA));

console.log(prix + quantite);
//concatenation

console.log(prix * quantite);

console.log(Number(prix));
console.log(Number(quantite));

let montantht=prix*quantite;
   console.log(montantht);

let montanttva=montantht*tauxTVA;
   console.log(montanttva);

let montantttc=montantht+montanttva;
   console.log(montantttc);
//Exercice 3
  let produit = {
    id: 1,
    nom: "Clavier",
    prix: 250,
    quantite: 2,
    categorie: "Informatique"
};

produit.prix = 280;
produit.disponible = true;
produit.description = null;
delete produit.categorie;

console.log("Marque :", produit.marque);// undefined
// Explication : Accéder à une propriété absente d'un objet en JavaScript
// retourne 'undefined' sans lever d'erreur.
// Exercice 4

let p1 = {
    nom: "Clavier",
    prix: 250
};

let p2 = p1;
p2.prix = 200;

console.log("Prix p1 :", p1.prix);
console.log("Prix p2 :", p2.prix);

// 1. Affectation par référence :
// p2 reçoit la référence de p1.
// Les deux variables désignent le même objet en mémoire.
// Donc, modifier p2 modifie également p1.

let p3 = { ...p1 };
p3.prix = 300;

console.log("p1 :", p1);
console.log("p2 :", p2);
console.log("p3 :", p3);

// 2. Copie avec le Spread Operator :
// Le Spread Operator crée un nouvel objet en copiant
// les propriétés de p1.
// p3 est indépendant de p1 et p2.
// Modifier p3 n'affecte donc pas les autres objets.

console.log(p1 === p2); // true
console.log(p1 === p3); // false

// 3. Comparaison :
// p1 === p2 retourne true car les deux variables
// désignent le même objet.
// p1 === p3 retourne false car ce sont deux objets différents.