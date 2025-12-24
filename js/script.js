
const questions = [
  {
    title: "С какой целью вы обращаетесь?",
    options: [
      "Регистрация полезной модели",
      "Регистрация промышленного образца",
      "Регистрация прав на использование",
      "Подготовка заявки на патент",
      "Регистрация изобретения",
      "Передача прав патента"
    ]
  },
  {
    title: "Есть ли у вас готовые чертежи?",
    options: ["Да, всё готово", "Нет, нужна помощь", "В процессе разработки"]
  }
];

let currentStep = 0;
let answers = {}; 

const questionTitle = document.getElementById('quiz-question');
const optionsContainer = document.getElementById('quiz-options');
const counter = document.getElementById('quiz-counter');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function renderStep() {
  const data = questions[currentStep];
  
  // display question and counter
  questionTitle.innerText = data.title;
  counter.innerText = `${currentStep + 1}/${questions.length}`;
  
  // remove 
  optionsContainer.innerHTML = '';
  data.options.forEach(option => {
    const btn = document.createElement('button');
    btn.classList.add('option-btn');
    if (answers[currentStep] === option) btn.classList.add('active');
    ////save//
    
    btn.innerText = option;
    btn.onclick = () => selectOption(option, btn);
    optionsContainer.appendChild(btn);
  });



  prevBtn.style.visibility = currentStep === 0 ? 'hidden' : 'visible';
  
  
  nextBtn.innerText = currentStep === questions.length - 1 ? 'Завершить' : 'Далее →';
}

function selectOption(option, btn) {
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  
 ///// save answer
  answers[currentStep] = option;
}

nextBtn.onclick = () => {
  if (!answers[currentStep]) {
    alert("Пожалуйста, выберите вариант ответа");
    return;
  }
  
  if (currentStep < questions.length - 1) {
    currentStep++;
    renderStep();
  } else {
    alert("Квиз пройден! Ваши ответы: " + JSON.stringify(answers));
  }
};

prevBtn.onclick = () => {
  if (currentStep > 0) {
    currentStep--;
    renderStep();
  }
};


renderStep();

////
const close = document.querySelector(".close");
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

const openModal = document.querySelector(".open-modal");
const modal = document.querySelector(".modal");
document.addEventListener('click', (e) => {
    if (e.target.closest('.menu-btn')) {
        document.querySelector('.menu').classList.toggle('active');
    }
});


document.addEventListener('click', (e) => {
    if (e.target.closest('.open-modal')) {
        document.querySelector('.modal').classList.toggle('active');
    }
});
