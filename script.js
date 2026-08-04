document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initQuiz();
  startMemoryGame();
});

const themeToggle = document.getElementById('theme-toggle');
function initTheme() {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? '☀️ Modo Claro' : '🌙 Modo Escuro';
  });
}

function openTab(evt, tabName) {
  const contents = document.querySelectorAll('.tab-content');
  contents.forEach(content => content.classList.remove('active'));

  const buttons = document.querySelectorAll('.tab-btn');
  buttons.forEach(btn => btn.classList.remove('active'));

  document.getElementById(tabName).classList.add('active');
  evt.currentTarget.classList.add('active');
}

function toggleAccordion(element) {
  const item = element.parentElement;
  item.classList.toggle('open');
}

const quizData = [
  {
    question: "Qual porcentagem aproximada dos alimentos da mesa dos brasileiros vem da agricultura familiar?",
    options: ["30%", "50%", "70%", "90%"],
    answer: 2
  },
  {
    question: "Qual recurso vindo do campo é utilizado para produção de biocombustível limpo?",
    options: ["Etanol da cana e milho", "Gasolina", "Carvão mineral", "Gás natural"],
    answer: 0
  },
  {
    question: "Como o agronegócio impacta as cidades do interior?",
    options: ["Causa isolamento urbano", "Impulsiona serviços, escolas e empregos locais", "Diminui o comércio", "Reduz o acesso a tecnologia"],
    answer: 1
  }
];

let currentQuizIndex = 0;
let quizScore = 0;

function initQuiz() {
  currentQuizIndex = 0;
  quizScore = 0;
  document.getElementById('quiz-score').textContent = '';
  showQuestion();
}

function showQuestion() {
  const q = quizData[currentQuizIndex];
  document.getElementById('quiz-question').textContent = q.question;
  const optContainer = document.getElementById('quiz-options');
  optContainer.innerHTML = '';
  document.getElementById('next-question-btn').style.display = 'none';

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt-btn';
    btn.textContent = opt;
    btn.onclick = () => selectQuizAnswer(idx, btn);
    optContainer.appendChild(btn);
  });
}

function selectQuizAnswer(selectedIdx, btn) {
  const q = quizData[currentQuizIndex];
  const allBtns = document.querySelectorAll('.quiz-opt-btn');
  allBtns.forEach(b => b.disabled = true);

  if (selectedIdx === q.answer) {
    btn.classList.add('correct');
    quizScore++;
  } else {
    btn.classList.add('wrong');
    allBtns[q.answer].classList.add('correct');
  }

  const nextBtn = document.getElementById('next-question-btn');
  if (currentQuizIndex < quizData.length - 1) {
    nextBtn.style.display = 'inline-block';
  } else {
    document.getElementById('quiz-score').textContent = `Você acertou ${quizScore} de ${quizData.length} perguntas!`;
  }
}

function nextQuestion() {
  currentQuizIndex++;
  showQuestion();
}

const memoryItems = ['🌾', '🍞', '🥛', '🧀', '👕', '🧵', '🍎', '🧃'];
let memoryCards = [];
let flippedCards = [];
let matchedCount = 0;

function startMemoryGame() {
  const board = document.getElementById('memory-board');
  board.innerHTML = '';
  memoryCards = [...memoryItems, ...memoryItems].sort(() => 0.5 - Math.random());
  flippedCards = [];
  matchedCount = 0;

  memoryCards.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.dataset.value = item;
    card.dataset.index = index;
    card.textContent = '?';
    card.onclick = () => flipMemoryCard(card);
    board.appendChild(card);
  });
}

function flipMemoryCard(card) {
  if (flippedCards.length < 2 && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
    card.classList.add('flipped');
    card.textContent = card.dataset.value;
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      checkMemoryMatch();
    }
  }
}

function checkMemoryMatch() {
  const [c1, c2] = flippedCards;
  if (c1.dataset.value === c2.dataset.value) {
    c1.classList.add('matched');
    c2.classList.add('matched');
    matchedCount += 2;
    flippedCards = [];
    if (matchedCount === memoryCards.length) {
      setTimeout(() => alert('Parabéns! Você encontrou todos os pares!'), 300);
    }
  } else {
    setTimeout(() => {
      c1.classList.remove('flipped');
      c2.classList.remove('flipped');
      c1.textContent = '?';
      c2.textContent = '?';
      flippedCards = [];
    }, 800);
  }
}

const tfQuestions = [
  { statement: "O algodão produzido no campo é usado para fazer roupas na cidade.", answer: true },
  { statement: "A agricultura não tem relação com as festas juninas e a cultura nacional.", answer: false },
  { statement: "Drones e IA são amplamente utilizados na agricultura moderna.", answer: true },
  { statement: "O biocombustível etanol é produzido a partir de petróleo bruto.", answer: false }
];

let tfIndex = 0;
let tfScore = 0;
let tfTimer = 20;
let tfInterval = null;

function startTFGame() {
  tfScore = 0;
  tfIndex = 0;
  tfTimer = 20;
  document.getElementById('tf-score').textContent = `Pontos: ${tfScore}`;
  document.getElementById('tf-timer').textContent = `Tempo: ${tfTimer}s`;
  document.getElementById('tf-start-btn').style.display = 'none';
  
  const buttons = document.querySelectorAll('.tf-buttons button');
  buttons.forEach(b => b.disabled = false);

  showTFQuestion();

  clearInterval(tfInterval);
  tfInterval = setInterval(() => {
    tfTimer--;
    document.getElementById('tf-timer').textContent = `Tempo: ${tfTimer}s`;
    if (tfTimer <= 0) {
      endTFGame();
    }
  }, 1000);
}

function showTFQuestion() {
  if (tfIndex >= tfQuestions.length) tfIndex = 0;
  document.getElementById('tf-statement').textContent = tfQuestions[tfIndex].statement;
}

function answerTF(userAnswer) {
  if (userAnswer === tfQuestions[tfIndex].answer) {
    tfScore += 10;
  }
  tfIndex++;
  document.getElementById('tf-score').textContent = `Pontos: ${tfScore}`;
  showTFQuestion();
}

function endTFGame() {
  clearInterval(tfInterval);
  document.getElementById('tf-statement').textContent = `Fim de jogo! Sua pontuação final foi: ${tfScore}`;
  document.querySelectorAll('.tf-buttons button').forEach(b => b.disabled = true);
  document.getElementById('tf-start-btn').style.display = 'inline-block';
}

let harvestScore = 0;
let harvestTimer = 15;
let harvestInterval = null;
let spawnInterval = null;

function startHarvestGame() {
  harvestScore = 0;
  harvestTimer = 15;
  document.getElementById('harvest-score').textContent = `Pontos: ${harvestScore}`;
  document.getElementById('harvest-timer').textContent = `Tempo: ${harvestTimer}s`;
  document.getElementById('harvest-start-btn').style.display = 'none';

  const area = document.getElementById('harvest-area');
  area.innerHTML = '';

  spawnInterval = setInterval(spawnHarvestItem, 700);

  clearInterval(harvestInterval);
  harvestInterval = setInterval(() => {
    harvestTimer--;
    document.getElementById('harvest-timer').textContent = `Tempo: ${harvestTimer}s`;
    if (harvestTimer <= 0) {
      endHarvestGame();
    }
  }, 1000);
}

function spawnHarvestItem() {
  const area = document.getElementById('harvest-area');
  const items = ['🌽', '🍎', '🥕', '🍅', '🍊'];
  const item = document.createElement('div');
  item.className = 'harvest-item';
  item.textContent = items[Math.floor(Math.random() * items.length)];
  
  const maxX = area.clientWidth - 40;
  const maxY = area.clientHeight - 40;
  
  item.style.left = `${Math.max(10, Math.floor(Math.random() * maxX))}px`;
  item.style.top = `${Math.max(10, Math.floor(Math.random() * maxY))}px`;

  item.onclick = () => {
    harvestScore += 5;
    document.getElementById('harvest-score').textContent = `Pontos: ${harvestScore}`;
    item.remove();
  };

  area.appendChild(item);

  setTimeout(() => {
    if (item.parentElement) item.remove();
  }, 1200);
}

function endHarvestGame() {
  clearInterval(harvestInterval);
  clearInterval(spawnInterval);
  const area = document.getElementById('harvest-area');
  area.innerHTML = `<div style="padding: 20px; text-align: center; font-weight: bold;">Colheita encerrada! Pontos finais: ${harvestScore}</div>`;
  document.getElementById('harvest-start-btn').style.display = 'inline-block';
}
