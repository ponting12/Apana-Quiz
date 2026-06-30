const questions = [
    {
        question:"Which is the largest animal in the world?",
        answers:[
            {text:"Shark",correct:false},
            {text:"Blue whale",correct:true},
            {text:"Whale",correct:false},
            {text:"Elephant",correct:false},
        ]
    },
     {
        question:"Which is the largest Ocean in the world?",
        answers:[
            {text:"Pacific Ocean",correct:true},
            {text:"Atlantic Ocean",correct:false},
            {text:"Indian Ocean",correct:false},
            {text:"Artic Ocean",correct:false},
        ]
    },
    {
        question:"Which is the smallest continent in the world?",
        answers:[
            {text:"Australia",correct:true},
            {text:"Asia",correct:false},
            {text:"Africa",correct:false},
            {text:"Arctic",correct:false},
        ]
    },
    {
        question:"Which is the largest river in the world?",
        answers:[
            {text:"Ganga",correct:false},
            {text:"Amazon",correct:false},
            {text:"Nile",correct:true},
            {text:"Mississippi",correct:false},
        ]
    },
    {question:"Which is the largest country  in the world in term of population ?",
        answers:[
            {text:"India",correct:true},
            {text:"Blue whale",correct:false},
            {text:"Africa",correct:false},
            {text:"Pakistan",correct:false},
        ]},
        {
            question:"Which language runs in a web browser?",
        answers:[
            { text: "Java", correct: false },
            { text: "C++", correct: false },
            { text: "JavaScript", correct: true },
            { text: "Python", correct: false }
        ]
        }
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;

function startQuiz(){
    showQuestion();
}

function showQuestion(){

    // remove old buttons
    answerButton.innerHTML = "";

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.innerHTML = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerHTML = answer.text;
        button.classList.add("btn");

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);

        answerButton.appendChild(button);
    });

    nextButton.style.display = "none";
}

function selectAnswer(e){

    const selectedBtn = e.target;

    if(selectedBtn.dataset.correct === "true"){
        selectedBtn.style.backgroundColor = "green";
        selectedBtn.style.color = "white";
    }
    else{
        selectedBtn.style.backgroundColor = "red";
        selectedBtn.style.color = "white";
    }

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {

    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        questionElement.innerHTML = "Quiz Finished, Thankyou";
        answerButton.innerHTML = "";
        nextButton.style.display = "none";
    }

});

startQuiz();