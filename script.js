const courses = [
  {
    id: 1,
    title: "Web Development Basics",
    description: "Learn HTML, CSS, and JavaScript to build your first website.",
    lessons: ["Introduction to HTML", "Styling with CSS", "JavaScript Basics"]
  },
  {
    id: 2,
    title: "Python for Beginners",
    description: "Start coding with Python and learn the fundamentals of programming.",
    lessons: ["Python Syntax", "Variables & Data Types", "Control Flow"]
  },
  {
    id: 3,
    title: "Data Analysis with Excel",
    description: "Master Excel formulas, charts, and data analysis tools.",
    lessons: ["Excel Formulas", "Data Visualization", "Pivot Tables"]
  }
];

let completedCourses = JSON.parse(localStorage.getItem("completedCourses")) || [];
let currentUser = localStorage.getItem("user") || null;

// Show user info
function displayUser() {
  const welcome = document.getElementById("welcome");
  if (welcome && currentUser) welcome.textContent = `👋 Hi, ${currentUser}`;
}

// Render all courses on home page
function renderCourses() {
  const courseList = document.getElementById("course-list");
  if (!courseList) return;

  courseList.innerHTML = "";
  courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    if (completedCourses.includes(course.id)) card.classList.add("completed");
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <small>${completedCourses.includes(course.id) ? "✅ Completed" : "In Progress"}</small>
    `;
    card.onclick = () => (window.location.href = `course.html?id=${course.id}`);
    courseList.appendChild(card);
  });
}

// View course detail page
function viewCourse(id) {
  const courseDetail = document.getElementById("course-detail");
  const course = courses.find(c => c.id === id);
  if (!course || !courseDetail) return;

  const isCompleted = completedCourses.includes(course.id);
  courseDetail.innerHTML = `
    <h2>${course.title}</h2>
    <p>${course.description}</p>
    <h4>Lessons:</h4>
    ${course.lessons.map(l => `<div class="lesson">${l}</div>`).join("")}
    <button class="btn ${isCompleted ? "completed" : ""}" onclick="markCompleted(${course.id})">
      ${isCompleted ? "Completed" : "Mark as Completed"}
    </button>
    <button class="btn back-btn" onclick="window.location.href='index.html'">Back</button>
  `;
}

// Mark course completed
function markCompleted(id) {
  if (!completedCourses.includes(id)) {
    completedCourses.push(id);
    localStorage.setItem("completedCourses", JSON.stringify(completedCourses));
  }
  viewCourse(id);
}

// Login / Sign up
function login() {
  const username = document.getElementById("username").value.trim();
  if (!username) return alert("Please enter a username.");
  currentUser = username;
  localStorage.setItem("user", username);
  alert(`Welcome, ${username}!`);
  window.location.href = "index.html";
}
