// Exercice 1 : carré d'un nombre
function carre(n) {
  return n * n;
}

console.log(carre(4));   // 16
console.log(carre(9));   // 81

// Exercice 2 : mention selon la note
function mention(note) {
  if (note < 10) {
    return "Ajourné";
  } else if (note < 12) {
    return "Passable";
  } else if (note < 14) {
    return "Assez bien";
  } else if (note < 16) {
    return "Bien";
  } else if (note <= 20) {
    return "Très bien";
  } else {
    return "Note invalide";
  }
}

console.log(mention(8));
console.log(mention(11));
console.log(mention(13));
console.log(mention(15));
console.log(mention(18));

// Exercice 3 : année bissextile
function estBissextile(annee) {
  return (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0;
}

console.log(estBissextile(2000));  // true
console.log(estBissextile(1900));  // false
console.log(estBissextile(2024));  // true
console.log(estBissextile(2026));  // false

// Exercice 4 : somme entre deux nombres
function somme(debut, fin) {
  let total = 0;

  for (let i = debut; i <= fin; i++) {
    total = total + i;
  }

  return total;
}

console.log(somme(1, 100));  // 5050
console.log(somme(5, 10));   // 45

// Exercice 5 : remise sur commande
function prixFinal(montant) {
  if (montant > 50000) {
    return montant * 0.9;
  }
  return montant;
}

console.log(prixFinal(25000));  // 25000
console.log(prixFinal(60000));  // 54000