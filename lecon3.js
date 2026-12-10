// Exercice 1 : nombres de 1 à 20
for (let i = 1; i <= 20; i++) {
  console.log(i);
}

// Exercice 2 : nombres pairs jusqu'à 50
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// Exercice 3 : somme de 1 à 100
let somme = 0;

for (let i = 1; i <= 100; i++) {
  somme = somme + i;
}

console.log(`Somme de 1 à 100 : ${somme}`);

// Exercice 4 : table de 7
for (let i = 1; i <= 10; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

// Exercice 5 : diviser par 2 tant que la valeur dépasse 10
let valeur = 1000;
let tours = 0;

while (valeur > 10) {
  valeur = valeur / 2;
  tours = tours + 1;
  console.log(valeur);
}

console.log(`Nombre de tours : ${tours}`);