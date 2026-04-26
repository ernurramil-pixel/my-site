// Авторизация
function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;

  if (user === "admin" && pass === "1234") {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    loadData();
  } else {
    alert("ACCESS DENIED // INVALID CREDENTIALS");
  }
}

document.getElementById("logoutBtn").onclick = () => {
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
};

// Переключение вкладок
function showTab(tabId) {
  document.querySelectorAll(".tab").forEach(t => t.style.display = "none");
  document.getElementById(tabId).style.display = "block";

  document.querySelectorAll(".tabs button").forEach(btn => btn.classList.remove("active"));
  const activeBtn = Array.from(document.querySelectorAll(".tabs button"))
    .find(btn => btn.getAttribute("onclick").includes(tabId));
  if (activeBtn) activeBtn.classList.add("active");
}

// ОБО МНЕ
function saveAbout() {
  const text = document.getElementById("aboutText").value;
  localStorage.setItem("aboutMe", text);
}
function loadAbout() {
  document.getElementById("aboutText").value = localStorage.getItem("aboutMe") || "";
}

// ПРОЕКТЫ
function addProject() {
  const project = document.getElementById("newProject").value;
  if (project) {
    let projects = JSON.parse(localStorage.getItem("projects") || "[]");
    projects.push(project);
    localStorage.setItem("projects", JSON.stringify(projects));
    document.getElementById("newProject").value = "";
    loadProjects();
  }
}
function deleteProject(index) {
  let projects = JSON.parse(localStorage.getItem("projects") || "[]");
  projects.splice(index, 1);
  localStorage.setItem("projects", JSON.stringify(projects));
  loadProjects();
}
function loadProjects() {
  const list = document.getElementById("projectsList");
  list.innerHTML = "";
  let projects = JSON.parse(localStorage.getItem("projects") || "[]");
  projects.forEach((p, i) => {
    const li = document.createElement("li");
    li.textContent = p;
    const btn = document.createElement("button");
    btn.textContent = "Удалить";
    btn.onclick = () => deleteProject(i);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

// КОНТАКТЫ
function addContact() {
  const link = document.getElementById("contactLink").value;
  if (link) {
    let contacts = JSON.parse(localStorage.getItem("contacts") || "[]");
    contacts.push(link);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    document.getElementById("contactLink").value = "";
    loadContacts();
  }
}
function deleteContact(index) {
  let contacts = JSON.parse(localStorage.getItem("contacts") || "[]");
  contacts.splice(index, 1);
  localStorage.setItem("contacts", JSON.stringify(contacts));
  loadContacts();
}
function loadContacts() {
  const list = document.getElementById("contactsList");
  list.innerHTML = "";
  let contacts = JSON.parse(localStorage.getItem("contacts") || "[]");
  contacts.forEach((c, i) => {
    const li = document.createElement("li");
    li.textContent = c;
    const btn = document.createElement("button");
    btn.textContent = "Удалить";
    btn.onclick = () => deleteContact(i);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

// ФОТО
function savePhoto() {
  const fileInput = document.getElementById("photoUpload");
  const file = fileInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      localStorage.setItem("userPhoto", e.target.result);
      loadPhoto();
    };
    reader.readAsDataURL(file);
  }
}
function loadPhoto() {
  const preview = document.getElementById("photoPreview");
  preview.innerHTML = "";
  let photoData = localStorage.getItem("userPhoto");
  if (photoData) {
    let img = document.createElement("img");
    img.src = photoData;
    img.style.maxWidth = "200px";
    img.style.borderRadius = "12px";
    preview.appendChild(img);
  }
}

// Загрузка всех данных при входе
function loadData() {
  loadAbout();
  loadProjects();
  loadContacts();
  loadPhoto();
}
