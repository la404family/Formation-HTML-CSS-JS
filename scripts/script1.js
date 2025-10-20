/* ========================================
   GUIDE JAVASCRIPT POUR DÉBUTANTS
   ======================================== */

/* QU'EST-CE QUE JAVASCRIPT ?
   
   JavaScript (JS) est un langage de programmation qui permet de rendre
   les pages web INTERACTIVES et DYNAMIQUES.
   
   CONSEIL DÉBUTANT - HTML vs CSS vs JavaScript :
   - HTML : Structure (le squelette)
   - CSS : Apparence (les vêtements)
   - JavaScript : Comportement (les mouvements, l'interactivité)
   
   Exemple :
   - HTML : Crée un bouton <button>Cliquez</button>
   - CSS : Le rend joli (couleurs, taille, etc.)
   - JavaScript : Fait quelque chose quand on clique
*/

/* ========================================
   MODE STRICT - 'use strict'
   ======================================== */

/* Le mode 'use strict' impose une qualité de code plus stricte.
   Il empêche certaines erreurs courantes et rend le code plus sûr.
   
   CONSEIL DÉBUTANT :
   - Mettez TOUJOURS "use strict"; en première ligne
   - Ça force à déclarer les variables (let, const, var)
   - Ça détecte des erreurs cachées
   - Ça rend votre code plus professionnel
   
   Sans "use strict", ce code fonctionne (MAUVAIS !) :
   x = 5; // Crée une variable globale par erreur
   
   Avec "use strict", ça génère une erreur (BON !) :
   x = 5; // Error: x is not defined
*/
"use strict";

/* ========================================
   CONSOLE.LOG - AFFICHER DES MESSAGES
   ======================================== */

/* console.log() affiche des messages dans la console du navigateur.
   
   CONSEIL DÉBUTANT - Comment voir la console :
   - Chrome/Edge : F12 ou Ctrl+Shift+I → onglet "Console"
   - Firefox : F12 ou Ctrl+Shift+K → onglet "Console"
   - Safari : Cmd+Option+C → onglet "Console"
   
   C'est l'outil n°1 pour DÉBUGGER (trouver les erreurs) !
*/
console.log("test en console pour vérifier la connexion au fichier html :");
console.log("Ho yeah !");

/* ========================================
   COMMENTAIRES EN JAVASCRIPT
   ======================================== */

// Commentaire monoligne : tout ce qui suit // est ignoré

/*
   Commentaire multiligne :
   Tout ce qui est entre les étoiles est ignoré.
   Pratique pour de longues explications !
*/

/* CONSEIL DÉBUTANT - Bonnes pratiques des commentaires :
   - Expliquez POURQUOI, pas ce que fait le code
   - Commentez les parties complexes
   - Ne commentez pas l'évident : x = 5; // met 5 dans x ← INUTILE !
*/

/* ========================================
   VARIABLES - let, const, var
   ======================================== */

/* Les variables stockent des données (nombres, texte, etc.).
   
   CONSEIL DÉBUTANT - 3 façons de déclarer une variable :
   
   1. let : variable MODIFIABLE, portée locale (bloc)
      let x = 5;
      x = 10; // OK, on peut changer
   
   2. const : variable NON MODIFIABLE (constante), portée locale
      const y = 5;
      y = 10; // ERREUR ! On ne peut pas changer
   
   3. var : ANCIENNE syntaxe, évitez-la !
      var z = 5; // Problèmes de portée, bugs difficiles
   
   RÈGLE D'OR :
   - Utilisez const PAR DÉFAUT
   - Utilisez let SEULEMENT si la valeur doit changer
   - N'utilisez JAMAIS var (c'est obsolète)
*/

let maVariable1 = 1;  // Modifiable
const maVariable2 = 2;  // Non modifiable
var maVariable3 = 3;  // ⚠️ ÉVITEZ var !

console.log("-- Variable déclarée à = 1 -- resultat :");
console.log(maVariable1);

// Changer une valeur : pas besoin de remettre let ou const
// (impossible pour const car c'est une constante)
console.log("-- Variable modifiée à = 3 -- resultat :");
maVariable1 = 3;  // ✅ OK car c'est let
console.log(maVariable1);

// maVariable2 = 5; // ❌ ERREUR ! const ne peut pas être modifié

/* ========================================
   TYPES DE DONNÉES EN JAVASCRIPT
   ======================================== */

/* JavaScript a plusieurs types de données primitifs :
   
   1. Boolean : true ou false (vrai ou faux)
   2. Number : nombres (entiers ou décimaux)
   3. String : texte (entre guillemets "..." ou '...')
   4. Null : absence volontaire de valeur
   5. Undefined : variable déclarée mais pas encore définie
   6. BigInt : très grands nombres (rarement utilisé)
   7. Symbol : identifiant unique (avancé)
*/

// Boolean : vrai ou faux
let maVariableTrue = true;
let maVariableFalse = false;

// Null : "rien" (volontairement vide)
let maVariableNull = null;

// Undefined : "pas encore défini"
let maVariableUndefined = undefined;
// ou simplement : let maVariable; (undefined par défaut)

// Number : tous les nombres (entiers et décimaux)
let maVariableNumber1 = 123;
let maVariableNumber2 = 123.123;

// BigInt : très grands nombres (au-delà de Number.MAX_SAFE_INTEGER)
let maVariableBigInt = BigInt(9007199254740991);

// String : texte (entre guillemets "" ou '')
let maVariableString = "123";  // ⚠️ C'est du TEXTE, pas un nombre !
let maVariableStringPX = "123px";
let maVariableStringVirgule = "123.123";

/* ========================================
   DIFFÉRENCE NUMBER vs STRING
   ======================================== */

/* ATTENTION : 123 n'est PAS équivalent à "123" !
   
   - 123 est un NUMBER (nombre) → on peut calculer avec
   - "123" est une STRING (texte) → c'est juste du texte
   
   CONSEIL DÉBUTANT - Opérations avec des strings :
   - Le + CONCATÈNE (colle) les strings
   - Les -, *, / CONVERTISSENT automatiquement en nombre
*/

// 123 + "123" = "123123" (concaténation)
// 123 - "123" = 0 (conversion puis soustraction)

console.log("-- Calcul de '123' + 123 :");
console.log(maVariableNumber1 + maVariableString);  // "123123"

let calculNumberString = maVariableNumber1 + maVariableString;

console.log("type du résultat de '123' + 123 :");
console.log(typeof (maVariableNumber1 + maVariableString));  // "string"

/* ========================================
   CONVERSIONS DE TYPES
   ======================================== */

/* JavaScript peut convertir les données d'un type à un autre.
   
   CONSEIL DÉBUTANT - Fonctions de conversion :
   - Number("123") → convertit en nombre : 123
   - String(123) → convertit en texte : "123"
   - parseInt("123px") → extrait le nombre : 123
   - parseFloat("123.45") → extrait le nombre décimal : 123.45
*/

// Convertir String → Number
console.log("-- Conversion d'une string en number :");
console.log(Number(maVariableString));  // 123

// Convertir Number → String
console.log("-- Conversion d'un number en string :");
console.log(String(maVariableNumber1));  // "123"

// Convertir Boolean → Number
console.log("-- Conversion d'un true en number :");
console.log(Number(maVariableTrue));  // 1 (true = 1, false = 0)

// Convertir Undefined → Number
console.log("-- Conversion d'un undefined en number :");
console.log(Number(maVariableUndefined));  // NaN (Not a Number)

// Convertir Boolean → String
console.log("-- Conversion d'un true en string :");
console.log(String(maVariableTrue));  // "true"

// Autre méthode : .toString()
console.log(maVariableNumber1.toString());  // "123"

// parseInt : extrait le nombre (ignore le reste)
console.log("-- Récupération du number dans un string (123px) : ");
console.log(parseInt(maVariableStringPX));  // 123 (ignore "px")

// parseInt : coupe les décimales
console.log("-- Couper un number à la virgule (123.123) : ");
console.log(parseInt(maVariableNumber2));  // 123 (coupe .123)

// parseFloat : garde les décimales
console.log("-- Convertir un string en number à virgule '123.123' : ");
console.log(parseFloat(maVariableStringVirgule));  // 123.123

/* ========================================
   MOTS-CLÉS RÉSERVÉS (KEYWORDS)
   ======================================== */

/* Les mots-clés sont des mots RÉSERVÉS par JavaScript.
   Vous NE POUVEZ PAS les utiliser comme noms de variables.
   
   CONSEIL DÉBUTANT :
   - Ne nommez JAMAIS une variable : let, const, if, for, function, etc.
   - Exemple d'erreur : let let = 5; ❌ INTERDIT !
*/

console.log("-- Exemple de keywords en javascript : ");
console.log(`
Mots-clés réservés en JavaScript :
await, break, case, catch, class, const, continue, debugger, default, delete,
do, else, enum, export, extends, false, finally,
for	
function	
if
implements	
import	
in	
instanceof	
interface
let	
new	
null	
package	
private
protected	
public	
return	
super	
switch
static	
this	
throw	
try	
true
typeof	
var	
void	
while	
with
yield 
`);

/*
            ---OPERATEURS MATHEMATIQUE---
*/
console.log("Calcul simple avec +, -, /, * et ** ");
console.log("10 + 10 :");
console.log(10 + 10);
console.log("10 - 10 :");
console.log(10 - 10);
console.log("100 ** 10 :");
console.log(100 / 10);
console.log("10 * 10 :");
console.log(10 * 10);
console.log("10 ** 10 :");
console.log(10 ** 10);
/*
            ---ASSIGNEMENT---
*/
let maVariable10 = 10;
console.log("10 += 1 :");
console.log((maVariable10 += 1));
console.log("10 -= 10 :");
console.log((maVariable10 -= 10));
console.log("10 *= :");
console.log((maVariable10 *= 100));
console.log("++100");
console.log(++maVariable10);
console.log("--101");
console.log(--maVariable10);
/*
            ---LES CONDITIONS---
*/
let maCondition1 = true;
let maCondition2 = 4;
let maCondition3 = 2;
console.log("Condition valable ? : ");
if (maCondition1 == true) {
  console.log("It's true");
}
// si ma condition n'est pas plus petit que 3
// < > <= >= == ===

if (!maCondition2 < 3) {
  console.log("It's true");
}
if (!maCondition2 < 3 && maCondition3 === 2) {
  console.log("It's true");
}
if (!maCondition2 < 3 || maCondition3 === 2) {
  console.log("It's true");
}

// Les maths avant la comparaison

// concaténation :
console.log(`avec les ${maVariable10 + maCondition1} et les ${maVariableString}`);
// opération dans une variable
let maVariable4 = maVariable10 + maCondition1;
console.log(maVariable4);

/*
            ---LES STRUCTURES CONDITIONNELLES ---
*/

// IF
// pas besoin de { } si if seulement :
if (maVariable4 == 101) console.log("Ha ok ");
if (maVariable4 == 101) {
  console.log("Ha ok ");
}
// IF ELSE
if (!maVariable4 == 101) {
  console.log("Ha ok ");
} else {
  console.log("Ha non ");
}
//IF - ELSE IF - ELSE
if (!maVariable4 == 101) {
  console.log("Ha ok ");
} else if (!maVariable3 == 101) {
  console.log("Ha non ");
} else {
  console.log("Ha HA ");
}
// SWITCH - BREAK - DEFAULT
const expr = "Papayas";
switch (expr) {
  case "Oranges":
    console.log("Oranges are $0.59 a pound.");
    break;
  // sans le breack le code ne s'arrete pas
  case "Mangoes":
  case "Papayas":
    console.log("Mangoes and papayas are $2.79 a pound.");
    break;
  default:
    console.log(`Sorry, we are out of ${expr}.`);
}
// les conditions ternaaires
let cinq = 5;
// si cinq est plus grand que 3 alors console  ':' sinon
cinq > 3 ? console.log("Oui cinq est plus grand que trois") : console.log("CECI NE SERA PAS EN CONSOLE");
/*
            ---LA FONCTION ---
*/

// les arguments sont comme des variables locales
function maSuperFonctionDeLaMort1(argument1) {
  argument1 = "OH lala !";
  console.log(argument1);
}
// Appel de la fonction
maSuperFonctionDeLaMort1();

// argument 2 = valeur par défaut !
function maSuperFonctionDeLaMort2(argument1, argument2 = 2) {
  argument1 = "OH lala !";
  console.log(argument1, argument2);
  const laVariableDeMaFonction = `Je stoque ${argument1} et ${argument2}`;
  return laVariableDeMaFonction;
}
// Appel de la fonction
maSuperFonctionDeLaMort2();
// Récupération du return de ma fonction
let recuperationDeLaVariableDeLaFonction = maSuperFonctionDeLaMort2();
console.log(recuperationDeLaVariableDeLaFonction);

/*
            ---LES DIFFRENTS TYPES DE FONCTIONS ---
*/

// Déclaration d'une fonction
function calculSimple1(choisirUnNombre) {
  return choisirUnNombre - 1;
}
const resultat1 = calculSimple1(10);
// Expression d'une fonction (dans une variable)
const calculSimple2 = function (choisirUnNombre) {
  return choisirUnNombre - 1;
};
const resultat2 = calculSimple2(10);
// Fonction félché (=> ce que nous voulons retourné)
calculSimple3 = (nummeroChoisi) => nummeroChoisi - 1;
const resultat3 = calculSimple3(10);
//Affichage des résultat :
console.log(resultat1, resultat2, resultat3);

/*
            ---LES TABLEAUX ---
*/

let quatre = 4;
let monTableau1 = [1, "deux", 3, quatre];
let monTableau2 = new Array(1, "deux", 3, quatre);
// les deux tableaux sont identiques
console.log(monTableau1);
console.log(monTableau2);
// l'index d'un tableau commence à 0
console.log(monTableau1[0]);
// la taille d'un tableau commence à 1  !!! gth  à la fin
console.log(monTableau1.length);
// réassignation d'un élément
monTableau1[3] = "NONNNN";
// length -1 est équivalent à la fin du tableau
console.log(monTableau1[monTableau1.length - 1]);
// Tableau dans un tableau
let monTableau3 = [
  [1, 2, 3],
  [4, 5, 6, 7, 8],
  [9, 10],
];
//acceder à 5 (deuxcieme élément du deuxieme élément)
console.log(monTableau3[1][1]);
// Les objets sont des tableaux avec des clefs et des valeurs
let maVoiture = new Object();
maVoiture.fabricant = "Ford";
maVoiture.modele = "Mustang";
maVoiture.annee = 1969;
console.log(maVoiture);
// destructuration ou debalage d'un tableau
const arrayTest = [2, 3, 4];
const aTest = arrayTest[0];
const bTest = arrayTest[1];
const cTest = arrayTest[2];
const [xTest, yTest, zTest] = arrayTest;

// affiche le tableau
console.log(arrayTest);
console.log(yTest); // 3

// valeurs par défauts
const [p = 2, q = 6, r = 7] = [8, 9];
console.log(p, q, r);

//spread operator ...
const tableauAAjouter = [10, 20, 30];
const spreadPratique = [3, 2, 8, ...tableauAAjouter];
// sans les ... c'est un tableau dans un tableau
const tableauDansTableau = [3, 2, 8, tableauAAjouter];
console.log(spreadPratique);
console.log(tableauDansTableau);
// rest operator
const [aa, bb, cc, ...reste] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(reste);
// dans une fonction met dans un tableau
function mettreDansUnTableau(...argument11) {
  console.log(argument11);
}
mettreDansUnTableau(11, 22, 33, 44, 55);
// une partie dans un tableau
function mettreDansUnTableau1(aaa, bbb, ...argument11) {
  console.log(aaa, bbb, argument11);
}
mettreDansUnTableau1(11, 22, 33, 44, 55, 222);

/*
            ---LES FONCTIONS RELATIVES AUX TABLEAUX ---
*/
let tableauPourFonctions = [18, 50, 62, 3, 548, 625, 69523];
let tableau2DPourFonctions = [18, 50, 62, [3, 548, 625, 69523], 548, 625, 69523];

tableauPourFonctions.push(52);
console.log(tableauPourFonctions); // 52 est ajouté
tableauPourFonctions.pop(); // supprime le dernier element
console.log(tableauPourFonctions);
console.log(tableauPourFonctions.indexOf(50)); //1
console.log(tableauPourFonctions.includes(50)); // est ce que l'élément est présent
console.log(tableauPourFonctions.join("aaa")); // join les éléments du tableau avec un aaa
console.log(tableauPourFonctions.slice(2)); // découpe le tableau à partir de l'index 2
console.log(tableauPourFonctions.slice(2, 4)); // déoupe le tableau a partir de 2 sans le 4 et sa suite
console.log(tableauPourFonctions.slice(-2)); // les deux derniers
console.log(tableauPourFonctions.reverse()); // retourne le sens du tableau
console.log(tableauPourFonctions.concat(tableau2DPourFonctions)); // concaténation des tableaux
let resultatIdentiqueQueConcat = [...tableauPourFonctions, ...tableau2DPourFonctions]; // concaténation des tableaux comme le précédent
console.log(resultatIdentiqueQueConcat);
// La fonction map() permet de refaire un tableau en modifiant ses éléments
// 1er méthode map()
const sweetArray0 = [2, 3, 4, 5, 35];
const sweeterArray0 = sweetArray0.map((sweetItem0) => {
  return sweetItem0 * 2;
});
console.log(sweeterArray0);
// 2eme méthode map()
// Fonction + tableau
const makeSweeter = (sweetItem1) => sweetItem1 * 2;
const sweetArray1 = [2, 3, 4, 5, 35];
const sweeterArray1 = sweetArray1.map(makeSweeter);
console.log(sweeterArray1);
// Méthode filter (filtre les mots de plus de 6 lettres)
const words = ["spray", "limit", "elite", "exuberant", "destruction", "present"];
const result = words.filter((word) => word.length > 6);
console.log(result);
// Fonction reduce
let array11 = [11, 12, 13, 14];
// prendre chaque élément aaa bbb et les additionner
let sum = array11.reduce((aaa, bbb) => aaa + bbb);
console.log(sum);
// identique à réduce
console.log(11 + 12 + 13 + 14);
// fonction find() retourne le premier élement trouvé
const array10 = [5, 12, 8, 130, 44];
// findIndex revoie l'index pas l'élément
const found = array10.find((element) => element > 10);
console.log(found);
// Fonction some() Retourne true si un des éléments du tableau est validé par la fonction de test.
function isBig(val) {
  if (val >= 10) {
    return true;
  }
  return false;
}
var tab1 = [10, 15, 9, 25, 0, 50];
var tab2 = [8, Math.PI, 3, 9];
console.log(tab1.some(isBig)); /* Retourne true */
console.log(tab2.some(isBig)); /* Retourne false */
// Every() informe si tous les elements ont la condition demande
const isBelowThreshold = (currentValue) => currentValue < 40;
const array1 = [1, 30, 39, 29, 10, 13];
console.log(array1.every(isBelowThreshold));
// Flat() ecrase un tableau a multi dimension
testDeFlat = tableau2DPourFonctions.flat();
console.log(testDeFlat);
// sort() tri le tableau par ordre alphabetique ou numérique
// 40 est plus grand que 300 ??
tableauSort = [12, 9, 50, 60, 1, 20, 300, 40, 50, 80, 7, 21, 321, 21];
tableauSort.sort();
console.log(tableauSort);
/*
            ---LES OBJETS - DICTIONNAIRE ---
*/
let maVoiture1 = new Object();
maVoiture1.fabricant = "Ford";
maVoiture1.modele = "Mustang";
maVoiture1.annee = 1969;
// identique
let maVoiture2 = {
  fabricant: "Ford",
  modele: "Mustang",
  annee: 1969,
};
// resultat identique
console.log(maVoiture1);
console.log(maVoiture2);
// Ajouter dans l'object
maVoiture1["compte"] = "@moncompte";
console.log(maVoiture1);
//parcourir l'objet
console.log(maVoiture1.compte);
// Info : Il est pôssible de mettre des fonctions dans l'objet
/*
            --- Les sets ---
*/
//Un objet Set permet de stocker un ensemble de valeurs uniques de n'importe quel type, qu'il s'agisse de valeurs primitives ou d'objets.
const monSet = new Set();
monSet.add(1); // { 1 }
monSet.add(5); // { 1, 5 }
monSet.add(5); // { 1, 5 }
monSet.add("du texte"); // { 1, 5, 'du texte' }
console.log(monSet);
const o = { a: 1, b: 2 };
monSet.add(o);
console.log(monSet);
monSet.add({ a: 1, b: 2 });
console.log(monSet);
/*
            --- Les maps ---
*/
// La méthode map() crée un nouveau tableau avec les résultats de l'appel d'une fonction fournie sur chaque élément du tableau appelant.
const array125 = [1, 4, 9, 16];
const map1 = array125.map((x) => x * 2);
console.log(map1);
/*
            --- Les fonctions sur les chaines de caractères ---
*/
let chaineDeCara = "     +hdklfhdsjkfgdjk msqghouidq+mshbvlkxwcbvkjuzeatge iudhbvcjklhdbsqg k+fhsdqkljhflkqjsdhg+fo";
// les chaines de caractère peuvent se travailler comme un tableau :
let bouDeChaine = chaineDeCara[2];
console.log(bouDeChaine);
console.log(chaineDeCara.indexOf("r")); // -1
console.log(chaineDeCara.indexOf("o")); // 20 eme
console.log(chaineDeCara.slice(25)); // 83
console.log(chaineDeCara.slice(25, 70)); // de 25 à 70
console.log(chaineDeCara.slice(-10)); // a partir de la fin
console.log(chaineDeCara.trim()); // supprime les vides avant
console.log(chaineDeCara.toLocaleLowerCase());
console.log(chaineDeCara.toUpperCase());
console.log(chaineDeCara.replace("", "a")); // remplace 1 fois seulement
console.log(chaineDeCara.replace(/h/g, "REMPLACE")); // regex, lettres remplace les h par "REMPLACE"
console.log(chaineDeCara.includes("a")); // true si a si trouve
console.log(chaineDeCara.split("+")); // fait un tableau a chaque +
/*
            --- La boucle for ---
*/
// la boucle ira jusqu'a 5 car (i <= 5)
console.log(`la boucle ira jusqu'a 5 car (i <= 5)`);
for (let i = 0; i <= 5; i++) {
  console.log(`... i est égale à ${i}`);
}
// la boucle ira jusqu'a 5 à cause du break
console.log(`la boucle ira jusqu'a 5 à cause du break...`);
for (let i = 0; i <= 1000; i++) {
  console.log(`... i est égale à ${i}`);
  if (i == 50) break;
  if (i == 5) break; // break contraire de continue
}
// boucle à valeur impaire
console.log(`boucle à valeur impaire...`);
for (let i = 1; i <= 5; i += 2) {
  console.log(`... i est égale à ${i}`);
}
// boucle dans une boucle
console.log(`boucle dans une boucle...`);
for (let i = 0; i <= 10; i++) {
  for (i; i % 2; i++) {
    console.log(`... i est égale à ${i}`);
  }
}
/*
            --- La boucle while ---
*/
//while
console.log(`boucle while...`);
let n = 0;
let x = 1;
while (n < 5) {
  n++;
  x += n;
  console.log(`... n est égale à ${n}`);
}

// do...while
console.log(`boucle while...`);
let i = 0;
do {
  i += 1;
  console.log(`... i est égale à ${i}`);
} while (i < 5);
/*
            --- La fonction math ---
*/
let monExemple = 25.2664864;
console.log(`...la fonction math...`);
console.log(Math.sqrt(25)); //racine carré de 25
console.log(Math.max(25, 2, 6, 7, 456)); //indique le plus grand
console.log(Math.min(25, 2, 1, 5, 78, 89)); //indique le plus petit
console.log(Math.trunc(23.3)); //tronque (retire la virgule)
console.log(Math.ceil(23.3)); //arrondie au dessus
console.log(Math.round(25.5)); //arrondie
console.log(Math.floor(23.9)); //arrondie en dessous (comme trunc en positif mais pas en negatif)
console.log(Math.trunc(Math.random() * 5) + 1); //(nombre aléatoire de 0 à 5 tronqué plus 1 (changé 5 en cas de besoin)
console.log(monExemple.toFixed(2)); //arrondi a deux chiffres apres la virgule
/*
            --- Les dates ---
*/
const date = new Date();
console.log(date);
console.log(new Date(2035, 10, 19, 15, 23, 5)); //resultat :  nov  13 2037 15 :23 :05
console.log(date.getYear());
console.log(date.getMonth() + 1); // le mois est indiqué dans un index ? Oui Oui
console.log(date.getDate());
console.log(date.getDay());
console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());
/*
            --- la temporisations ---
*/

// setTimeout

setTimeout(() => console.log("j'arrive dans 3 secondes"), 3000);
// sera executé avant
console.log("J'arrive avant le 'j'arrive dans 3 seocndes'");

// setInterval

const delay = 2;
const limit = 2;
let i22 = 1;

console.log("START!");
const limitedInterval = setInterval(() => {
  console.log(`message ${i22}, appeared after ${delay * i22++} seconds`);

  if (i22 > limit) {
    clearInterval(limitedInterval);
    console.log("interval cleared!");
  }
}, delay * 1000);
