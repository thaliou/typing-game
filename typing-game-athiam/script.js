const words = [
  "chat", "chien", "maison", "livre", "école", "voiture", "soleil", "lune",
  "eau", "pain", "fromage", "table", "porte", "arbre", "papa", "maman", "bébé",
  "feu", "neige", "vent", "oiseau", "fleur", "ami", "jour", "nuit", "mer",
  "ville", "route", "chaise", "main", "pied", "rue", "papier", "stylo"
];

const score = document.querySelector("#spanScore");
const time = document.querySelector("#spanTemps");
const vitesse = document.querySelector("#spanVitesse");
const precision = document.querySelector("#spanPrecision");

const screen = document.querySelector(".screen");
const inputField = document.querySelector("#champMot");
const startBtn = document.querySelector("#commencer");
const resultatsFinaux = document.querySelector("#resultatsFinaux");

let scoreJoueur = 0;
let nbFautes = 0;
let motTape = 0;
let tempsRestant = 60;
let timer;
let randomWord = "";

function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function mettreAJourStats() {
  vitesse.textContent = motTape;
  const total = motTape + nbFautes;
  precision.textContent = total === 0 ? "100%" : `${Math.round((motTape / total) * 100)}%`;
}

startBtn.addEventListener('click', function () {
  clearInterval(timer);
  tempsRestant = 60;
  scoreJoueur = 0;
  nbFautes = 0;
  motTape = 0;
  randomWord = getRandomWord();
  inputField.value = "";
  inputField.focus();
  resultatsFinaux.style.display = "none";
  resultatsFinaux.innerHTML = "";

  score.textContent = scoreJoueur;
  time.textContent = tempsRestant;
  vitesse.textContent = 0;
  precision.textContent = "100%";
  screen.textContent = randomWord;
  screen.style.backgroundColor = "";
  remplirBarre(60); 


  timer = setInterval(function () {
    tempsRestant--;
    time.textContent = tempsRestant;
    mettreAJourStats();

    if (tempsRestant <= 0) {
      clearInterval(timer);
      mettreAJourStats();

      const total = motTape + nbFautes;
      const precisionFinale = total === 0 ? 100 : Math.round((motTape / total) * 100);

      resultatsFinaux.innerHTML = `
        <p>🕹️ Partie terminée !</p>
        <p>Votre score final : ${scoreJoueur} mot${scoreJoueur > 1 ? 's' : ''}</p>
        <p>Vitesse moyenne : ${motTape} MPM</p>
        <p>Précision finale : ${precisionFinale}%</p>
      `;
      resultatsFinaux.style.display = "block";
    }
  }, 1000);
});

const btnRecommencer = document.querySelector("#recommencer");

btnRecommencer.addEventListener("click", function () {
    location.reload();
});


inputField.addEventListener('input', function () {
  const motEntre = inputField.value;

  if (motEntre === randomWord) {
    screen.style.backgroundColor = "lightgreen";
    scoreJoueur++;
    motTape++;
    score.textContent = scoreJoueur;

    setTimeout(() => {
      screen.style.backgroundColor = "";
      randomWord = getRandomWord();
      screen.textContent = randomWord;
      inputField.value = "";
    }, 200);
  } else if (motEntre.length === randomWord.length && motEntre !== randomWord) {
    screen.style.backgroundColor = "lightcoral";
    screen.classList.add("shake");
    nbFautes++;

    setTimeout(() => {
      screen.style.backgroundColor = "";
      screen.classList.remove("shake");
      inputField.value = "";
    }, 300);
  }
});

function remplirBarre(dureeEnSecondes) {
    const barre = document.getElementById("remplissage");
    let pourcentage = 0;
    const intervalle = 100; // ms

    const timer = setInterval(() => {
        pourcentage += 100 / (dureeEnSecondes * 1000 / intervalle);
        if (pourcentage >= 100) {
            pourcentage = 100;
            clearInterval(timer);
        }
        barre.style.width = pourcentage + "%";
    }, intervalle);
}

