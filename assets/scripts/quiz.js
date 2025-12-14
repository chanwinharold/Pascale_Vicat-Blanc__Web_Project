// Quiz Page
const qcm = [
    {
        question: "Qui est Pascale Vicat-Blanc ?",
        choix: [
            "Une chercheuse et entrepreneure spécialisée en cloud computing",
            "Une artiste peintre contemporaine",
            "Une écrivaine française du XIXe siècle",
            "Une journaliste scientifique"
        ],
        reponse: "Une chercheuse et entrepreneure spécialisée en cloud computing"
    },
    {
        question: "Dans quel domaine principal Pascale Vicat-Blanc a-t-elle mené ses travaux ?",
        choix: [
            "La biologie moléculaire",
            "Le cloud computing et les réseaux distribués",
            "La linguistique computationnelle",
            "La cybersécurité offensive"
        ],
        reponse: "Le cloud computing et les réseaux distribués"
    },
    {
        question: "Dans quelle grande école Pascale Vicat-Blanc a-t-elle été formée comme ingénieure ?",
        choix: [
            "École Polytechnique",
            "INSA Lyon",
            "CentraleSupélec",
            "ENS Paris"
        ],
        reponse: "INSA Lyon"
    },
    {
        question: "Quel organisme de recherche français a marqué une étape importante de sa carrière ?",
        choix: [
            "CEA",
            "CNRS",
            "INRIA",
            "INSERM"
        ],
        reponse: "INRIA"
    },
    {
        question: "Quelle entreprise a-t-elle fondée pour valoriser ses travaux de recherche ?",
        choix: [
            "DataCloud",
            "Lyatiss",
            "NetVision",
            "OpenCompute"
        ],
        reponse: "Lyatiss"
    },
    {
        question: "Quel est l’objectif principal de ses œuvres et innovations ?",
        choix: [
            "Créer des œuvres artistiques numériques",
            "Optimiser et orchestrer les infrastructures cloud",
            "Développer des jeux vidéo éducatifs",
            "Concevoir des réseaux sociaux décentralisés"
        ],
        reponse: "Optimiser et orchestrer les infrastructures cloud"
    },
    {
        question: "Quel type de productions fait partie de ses œuvres ?",
        choix: [
            "Romans et essais littéraires",
            "Articles scientifiques et brevets",
            "Films documentaires",
            "Œuvres musicales"
        ],
        reponse: "Articles scientifiques et brevets"
    },
    {
        question: "Quelle distinction récompense son parcours scientifique et entrepreneurial ?",
        choix: [
            "Prix Goncourt",
            "Prix Irène Joliot-Curie",
            "Médaille Fields",
            "Palme d'Or"
        ],
        reponse: "Prix Irène Joliot-Curie"
    },
    {
        question: "Dans quel esprit ce site dédié à Pascale Vicat-Blanc a-t-il été conçu ?",
        choix: [
            "Un site de divertissement",
            "Un site marchand",
            "Un site biographique et pédagogique",
            "Un réseau social scientifique"
        ],
        reponse: "Un site biographique et pédagogique"
    },
    {
        question: "Pourquoi le quiz fait-il partie du site ?",
        choix: [
            "Pour évaluer les étudiants",
            "Pour rendre la découverte plus ludique et interactive",
            "Pour classer les visiteurs",
            "Pour collecter des données personnelles"
        ],
        reponse: "Pour rendre la découverte plus ludique et interactive"
    }
];

function displayQuestion(counter) {
    areaQuestion.textContent = qcm[counter].question
    for (let j = 0; j < areaAnswer.length; j++) {
        areaAnswer[j].textContent = qcm[counter].choix[j]
    }
}

const form = document.getElementById("quiz-form")
const areaQuestion = document.querySelector(".area-question")
const areaAnswer = document.querySelectorAll(".answer")
const areaScore = document.getElementById("areaScore")
const inputs = document.querySelectorAll("input[name='response']")
const btnReset = document.getElementById("btn-reset")
const btnSubmit = document.getElementById("btn-submit")

let score = 0
let i = 0

areaScore.textContent = `Score final : ${score} / 10`
displayQuestion(i);

form.onsubmit = (e) => {
    e.preventDefault();
    for (let k = 0; k < areaAnswer.length; k++) {
        if (inputs[k].checked && areaAnswer[k].textContent === qcm[i].reponse) {
            score++;
            areaScore.textContent = `Score final : ${score} / 10`
            onButtonClick();
        }
        inputs[k].checked = false;
    }
    i++;
    if (i === 10) {
        btnSubmit.disabled = true;
        if (score >= 8) {
            areaScore.textContent += " 🔥🎉"
        } else if (score >=5 && score < 8) {
            areaScore.textContent += " 🚀✨"
        } else {
            areaScore.textContent += " ❌️👎"
        }
    } else displayQuestion(i);
}

btnReset.onclick = () => {
    i = 0; score = 0;
    btnSubmit.disabled = false;
    displayQuestion(i)
    areaScore.textContent = `Score final : ${score} / 10`
}