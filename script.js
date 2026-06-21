
let currentQuiz = [];
let currentIndex = 0;
let score = 0;
let lastExam = "practice";
const QUESTION_COUNT = 50;

const homeArea = document.getElementById("homeArea");
const quizArea = document.getElementById("quizArea");
const resultArea = document.getElementById("resultArea");
const examList = document.getElementById("examList");
const questionText = document.getElementById("questionText");
const choicesEl = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const examLabel = document.getElementById("examLabel");
const resultText = document.getElementById("resultText");

function shuffle(array){
  const arr = [...array];
  for(let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function uniqueExams(){
  const map = new Map();
  quizData.forEach(q => {
    if(!map.has(q.exam)) map.set(q.exam, { exam:q.exam, examName:q.examName, category:q.category });
  });
  return [...map.values()];
}
function renderExamList(){
  examList.innerHTML = "";
  uniqueExams().forEach(item => {
    const btn = document.createElement("button");
    btn.className = "exam-card";
    btn.dataset.exam = item.exam;
    btn.innerHTML = `<strong>${item.examName}</strong><span>${item.category} / 50問</span>`;
    examList.appendChild(btn);
  });
}
function startQuiz(exam){
  lastExam = exam;
  const pool = exam === "practice" ? quizData : quizData.filter(q => q.exam === exam);
  currentQuiz = shuffle(pool).slice(0, Math.min(QUESTION_COUNT, pool.length));
  currentIndex = 0;
  score = 0;
  homeArea.classList.add("hidden");
  resultArea.classList.add("hidden");
  quizArea.classList.remove("hidden");
  showQuestion();
}
function showQuestion(){
  if(currentIndex >= currentQuiz.length){ showResult(); return; }
  const q = currentQuiz[currentIndex];
  examLabel.textContent = `${q.examName}｜${q.category}`;
  questionText.textContent = q.question;
  feedback.textContent = "";
  choicesEl.innerHTML = "";
  progressText.textContent = `${currentIndex + 1}/${currentQuiz.length}問`;
  progressBar.style.width = `${(currentIndex / currentQuiz.length) * 100}%`;
  q.choices.forEach((choice, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = choice;
    btn.onclick = () => answerQuestion(idx);
    choicesEl.appendChild(btn);
  });
}
function answerQuestion(selectedIndex){
  const q = currentQuiz[currentIndex];
  const buttons = [...document.querySelectorAll(".choice")];
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if(idx === q.answer) btn.classList.add("correct");
    if(idx === selectedIndex && idx !== q.answer) btn.classList.add("wrong");
  });
  if(selectedIndex === q.answer){
    score++;
    feedback.innerHTML = `✅ 正解です。<br>${q.explanation}`;
  }else{
    feedback.innerHTML = `❌ 不正解です。正解：${q.choices[q.answer]}<br>${q.explanation}`;
  }
  progressBar.style.width = `${((currentIndex + 1) / currentQuiz.length) * 100}%`;
  setTimeout(() => { currentIndex++; showQuestion(); }, 1100);
}
function showResult(){
  quizArea.classList.add("hidden");
  resultArea.classList.remove("hidden");
  resultText.textContent = `${currentQuiz.length}問中 ${score}問 正解です。`;
}
function goHome(){
  currentQuiz = [];
  currentIndex = 0;
  score = 0;
  quizArea.classList.add("hidden");
  resultArea.classList.add("hidden");
  homeArea.classList.remove("hidden");
}
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-exam]");
  if(target) startQuiz(target.dataset.exam);
});
document.getElementById("homeBtn").onclick = goHome;
document.getElementById("resultHomeBtn").onclick = goHome;
document.getElementById("retryBtn").onclick = () => startQuiz(lastExam);
renderExamList();
