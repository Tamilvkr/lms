const login = () => {
  const name = document.getElementById("username").value;
  if (name) {
    localStorage.setItem("studentName", name);
    document.getElementById("studentName").textContent = name;
    document.getElementById("login").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
  }
};

const showAdminPanel = () => {
  document.getElementById("adminPanel").classList.remove("hidden");
};

const addCourse = () => {
  const title = document.getElementById("courseTitle").value;
  const material = document.getElementById("courseMaterial").value;
  if (title && material) {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${title}</strong>: <a href="${material}" target="_blank">Material</a>`;
    document.getElementById("courseList").appendChild(li);

    const lessonLi = document.createElement("li");
    lessonLi.textContent = title;
    document.getElementById("lessonList").appendChild(lessonLi);
  }
};

const showLessons = () => {
  document.getElementById("lessonViewer").classList.remove("hidden");
};

const showQuiz = () => {
  const quizContainer = document.getElementById("quizContainer");
  quizContainer.innerHTML = `
    <p>1. What is HTML?</p>
    <input type="radio" name="q1" value="0"/> Programming Language<br/>
    <input type="radio" name="q1" value="1"/> Markup Language<br/>
    <input type="radio" name="q1" value="2"/> Style Sheet<br/>

    <p>2. What does CSS stand for?</p>
    <input type="radio" name="q2" value="0"/> Computer Style Sheet<br/>
    <input type="radio" name="q2" value="1"/> Cascading Style Sheet<br/>
    <input type="radio" name="q2" value="2"/> Creative Style Syntax<br/>
  `;
  document.getElementById("quizModule").classList.remove("hidden");
};

const submitQuiz = () => {
  let score = 0;
  if (document.querySelector('input[name="q1"]:checked')?.value === "1") score++;
  if (document.querySelector('input[name="q2"]:checked')?.value === "1") score++;
  localStorage.setItem("quizScore", score);
  alert(`You scored ${score}/2`);
};

const showProgress = () => {
  const score = localStorage.getItem("quizScore") || "0";
  document.getElementById("progressStatus").textContent = `Your last quiz score: ${score}/2`;
  document.getElementById("progressTracker").classList.remove("hidden");
};
