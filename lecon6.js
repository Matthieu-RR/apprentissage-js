const produits = [
  { nom: "Riz", prix: 1500, stock: 40 },
  { nom: "Huile", prix: 2500, stock: 12 },
  { nom: "Sucre", prix: 1000, stock: 0 },
  { nom: "Farine", prix: 800, stock: 25 },
  { nom: "Savon", prix: 400, stock: 60 }
];

// 1 : noms en majuscules
const noms = produits.map((p) => p.nom.toUpperCase());
console.log(noms);

// 2 : produits dont le prix dépasse 1000
const produitsChers = produits.filter((p) => p.prix > 1000);
console.log(produitsChers);

// 3 : stock de la farine
const farine = produits.find((p) => p.nom === "Farine");
console.log(farine.stock);

// 4 : valeur totale du stock
const valeurStock = produits.reduce((acc, p) => acc + p.prix * p.stock, 0);
console.log(valeurStock);   

// 5 : valeur du stock des produits à moins de 2000
const valeurAbordables = produits
  .filter((p) => p.prix < 2000)
  .map((p) => p.prix * p.stock)
  .reduce((acc, v) => acc + v, 0);
console.log(valeurAbordables);   