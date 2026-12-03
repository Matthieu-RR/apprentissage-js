const nom = "Mambombia";
const prenom = "Matthieu";
const anneeNaissance = 2003;

const age = 2026 - anneeNaissance;
console.log(`${prenom} ${nom} a ${age} ans`);

const prixUnitaire = 5000;
const quantite = 5;
const tva = 0.18;
const total = prixUnitaire * quantite * (1 + tva);
console.log(`Total TTC : ${total}`);

console.log("10" + 5);
console.log("10" - 5);

const variable = 5;
variable = 10;