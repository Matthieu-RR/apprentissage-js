// Exercice 1 : manipuler un tableau
const notes = [5, 10, 12, 13, 16, 18];

console.log(notes.length);                  
console.log(notes[0]);                     
console.log(notes[notes.length - 1]);      

notes.push(19);
console.log(notes.length);                  

// Exercice 2 : moyenne d'un tableau
function moyenne(tableau) {
  let total = 0;

  for (const valeur of tableau) {
    total = total + valeur;
  }

  return total / tableau.length;
}

console.log(moyenne(notes));        
console.log(moyenne([10, 20]));     

// Exercice 3 : plus grande valeur
function maximum(tableau) {
  let plusGrand = tableau[0];

  for (let i = 1; i < tableau.length; i++) {
    if (tableau[i] > plusGrand) {
      plusGrand = tableau[i];
    }
  }

  return plusGrand;
}

console.log(maximum(notes));           
console.log(maximum([3, 9, 2]));        
console.log(maximum([-5, -2, -9]));     

// Exercice 4 : un objet produit
const produit = {
  nom: "Riz",
  prix: 1500,
  stock: 40
};

produit.categorie = "Alimentaire";
produit.prix = 1800;

console.log(`${produit.nom} (${produit.categorie}) coûte ${produit.prix} FCFA, ${produit.stock} unités en stock`);

// Exercice 5 : un tableau d'objets
const produits = [
  { nom: "Riz", prix: 1500, stock: 40 },
  { nom: "Huile", prix: 2500, stock: 12 },
  { nom: "Sucre", prix: 1000, stock: 0 }
];

for (const p of produits) {
  if (p.stock === 0) {
    console.log(`En rupture : ${p.nom}`);
  }
}

let valeurStock = 0;

for (const p of produits) {
  valeurStock = valeurStock + p.prix * p.stock;
}

console.log(`Valeur totale du stock : ${valeurStock}`);   