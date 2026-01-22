// ฐานข้อมูลจำลองใน browser
let users = JSON.parse(localStorage.getItem("lomnao_users")) || {};
let currentUser = JSON.parse(localStorage.getItem("lomnao_current")) || null;

function saveUsers() {
  localStorage.setItem("lomnao_users", JSON.stringify(users));
}

function setCurrentUser(user) {
  currentUser = user;
  localStorage.setItem("lomnao_current", JSON.stringify(user));
}

function logout() {
  localStorage.removeItem("lomnao_current");
  window.location.href = "login.html";
}

// ---------- สมัครสมาชิก ----------
function register() {
  const username = document.getElementById("regUser").value.trim();
  const password = document.getElementById("regPass").value;

  if (!username || !password) {
    document.getElementById("msg").innerText = "กรุณากรอกข้อมูลให้ครบ";
    return;
  }

  if (users[username]) {
    document.getElementById("msg").innerText = "ชื่อผู้ใช้นี้ถูกใช้แล้ว";
    return;
  }

  users[username] = { password, points: 0 };
  saveUsers();
  window.location.href = "login.html";
}

// ---------- เข้าสู่ระบบ ----------
function login() {
  const username = document.getElementById("loginUser").value.trim();
  const password = document.getElementById("loginPass").value;

  if (!users[username] || users[username].password !== password) {
    document.getElementById("msg").innerText = "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง";
    return;
  }

  setCurrentUser({ username });
  window.location.href = "dashboard.html";
}

// ---------- โหลดข้อมูลผู้ใช้ ----------
function loadDashboard() {
  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }

  document.getElementById("welcome").innerText = "สวัสดี, " + currentUser.username;
  document.getElementById("points").innerText = users[currentUser.username].points;
}

// ---------- สุ่มไอดี ----------
function randomAccount() {
  const user = users[currentUser.username];
  if (user.points < 39) {
    document.getElementById("msg").innerText = "พ้อยไม่พอ กรุณาทักแอดมินเพื่อเติมพ้อย";
    return;
  }

  user.points -= 39;
  saveUsers();
  document.getElementById("points").innerText = user.points;
  document.getElementById("msg").innerText = "สุ่มสำเร็จ! กรุณาติดต่อแอดมินเพื่อรับไอดี";
}

// ---------- แอดมิน ----------
const ADMIN_USER = "admin";
const ADMIN_PASS = "1234";

function adminLogin() {
  const u = document.getElementById("adminUser").value;
  const p = document.getElementById("adminPass").value;

  if (u === ADMIN_USER && p === ADMIN_PASS) {
    document.getElementById("adminPanel").style.display = "block";
    loadUsersList();
  } else {
    document.getElementById("adminMsg").innerText = "ล็อกอินไม่สำเร็จ";
  }
}

function loadUsersList() {
  const list = document.getElementById("userList");
  list.innerHTML = "";
  for (let u in users) {
    const li = document.createElement("li");
    li.innerText = u + " — " + users[u].points + " พ้อย";
    list.appendChild(li);
  }
}

function addPoints() {
  const target = document.getElementById("targetUser").value.trim();
  const amount = parseInt(document.getElementById("addPoints").value);

  if (!users[target] || isNaN(amount) || amount <= 0) {
    document.getElementById("adminMsg").innerText = "ข้อมูลไม่ถูกต้อง";
    return;
  }

  users[target].points += amount;
  saveUsers();
  document.getElementById("adminMsg").innerText = "เติมพ้อยให้ " + target + " สำเร็จ";
  loadUsersList();
}