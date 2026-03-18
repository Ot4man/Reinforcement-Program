// Crée le tableau de courses (3 articles)
let courses = [
    { nom: "Pain", prix: 70 },
    { nom: "Lait", prix: 30 },
    { nom: "Oeufs", prix: 10 }
];

// Calcule le prix total
let total = 0;
for (let i=0;i<courses.length;i++) {
    total += courses[i].prix;
}
console.log(total);