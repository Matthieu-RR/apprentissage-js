// Exercice 1 : mention selon la note
const note = 15;

if (note < 10) {
  console.log("Ajourné");
} else if (note < 12) {
  console.log("Passable");
} else if (note < 14) {
  console.log("Assez bien");
} else if (note < 16) {
  console.log("Bien");
} else if (note <= 20) {
  console.log("Très bien");
} else {
  console.log("Note invalide");
}

// Exercice 2 : mineur ou majeur
const age = 19;

if (age >= 18) {
  console.log("Majeur");
} else {
  console.log("Mineur");
}

// Exercice 3 : année bissextile
const annee = 2000;

if ((annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0) {
  console.log(`${annee} est bissextile`);
} else {
  console.log(`${annee} n'est pas bissextile`);
}

// Exercice 4 : remise sur commande
const montant = 25000;
let montantFinal = montant;

if (montant > 50000) {
  montantFinal = montant * 0.9;
}

console.log(`Montant final : ${montantFinal}`);

// Exercice 5 : vérification des prédictions
console.log("5" === 5);
console.log("5" == 5);
console.log(0 === false);
console.log(10 > 9 && 3 > 5)