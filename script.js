// =====================================================================
// CAREWELL SMART HOSPITAL - JAVASCRIPT (script.js)
// JavaScript decides what the page DOES: clock, cards, search, booking, beds.
// =====================================================================
// ---------- 1. DATA: lists the website uses (same as the voice assistant) ----------
const departments = [
  { name: "Emergency",        icon: "🚑", about: "Accidents and serious illness",       floor: "Ground Floor", room: "Main entrance", timing: "24 hours" },
  { name: "General Medicine", icon: "🩺", about: "Fever, infections, diabetes, BP",     floor: "Ground Floor", room: "Room 20",  timing: "9 AM – 5 PM" },
  { name: "Heart",            icon: "❤️", about: "Heart checks and ECG",                floor: "First Floor",  room: "Room 101", timing: "9 AM – 5 PM" },
  { name: "Children",         icon: "🧸", about: "Doctors for kids, vaccinations",      floor: "First Floor",  room: "Room 105", timing: "9 AM – 5 PM" },
  { name: "Neurology",        icon: "🧠", about: "Brain and nerves, fits, migraine",    floor: "First Floor",  room: "Room 108", timing: "10 AM – 4 PM" },
  { name: "Counselling",      icon: "💬", about: "Stress, worry and sleep problems",    floor: "First Floor",  room: "Room 112", timing: "10 AM – 5 PM" },
  { name: "Bones",            icon: "🦴", about: "Fractures and joint pain",            floor: "Second Floor", room: "Room 201", timing: "10 AM – 4 PM" },
  { name: "Eye",              icon: "👁️", about: "Eye tests and glasses",               floor: "Second Floor", room: "Room 204", timing: "9 AM – 1 PM" },
  { name: "ENT",              icon: "👂", about: "Ear, nose and throat",                floor: "Second Floor", room: "Room 206", timing: "10 AM – 4 PM" },
  { name: "Skin",             icon: "🧴", about: "Rashes, itching and allergy",         floor: "Second Floor", room: "Room 207", timing: "2 PM – 5 PM" },
  { name: "Dental",           icon: "🦷", about: "Teeth and gums",                      floor: "Second Floor", room: "Room 210", timing: "10 AM – 6 PM" },
  { name: "Women's Health",   icon: "🤰", about: "Pregnancy and women's health",        floor: "Third Floor",  room: "Room 301", timing: "9 AM – 3 PM" }
];

const doctors = [
  { name: "Dr. Vikram Joshi",  dept: "Emergency",        available: true,  timing: "8 AM – 8 PM" },
  { name: "Dr. Anil Kumar",    dept: "General Medicine", available: true,  timing: "9 AM – 1 PM" },
  { name: "Dr. Lakshmi Reddy", dept: "General Medicine", available: true,  timing: "1 PM – 5 PM" },
  { name: "Dr. Meera Rao",     dept: "Heart",            available: true,  timing: "10 AM – 2 PM" },
  { name: "Dr. Arjun Singh",   dept: "Heart",            available: false, timing: "2 PM – 5 PM" },
  { name: "Dr. Priya Nair",    dept: "Children",         available: true,  timing: "9 AM – 1 PM" },
  { name: "Dr. Rajesh Gupta",  dept: "Neurology",        available: true,  timing: "10 AM – 4 PM" },
  { name: "Dr. Anjali Desai",  dept: "Counselling",      available: true,  timing: "10 AM – 5 PM" },
  { name: "Dr. Fatima Ali",    dept: "Bones",            available: false, timing: "10 AM – 1 PM" },
  { name: "Dr. Rohan Das",     dept: "Bones",            available: true,  timing: "1 PM – 4 PM" },
  { name: "Dr. Kabir Shah",    dept: "Eye",              available: true,  timing: "9 AM – 1 PM" },
  { name: "Dr. Sameer Khan",   dept: "ENT",              available: true,  timing: "10 AM – 4 PM" },
  { name: "Dr. Nisha Verma",   dept: "Skin",             available: false, timing: "2 PM – 5 PM" },
  { name: "Dr. Sneha Iyer",    dept: "Dental",           available: true,  timing: "10 AM – 6 PM" },
  { name: "Dr. Kavya Menon",   dept: "Women's Health",   available: true,  timing: "9 AM – 3 PM" }
];

const wards = [
  { name: "General ward",   floor: "Fourth Floor", total: 40, free: 12 },
  { name: "Children ward",  floor: "First Floor",  total: 20, free: 3 },
  { name: "ICU",            floor: "Third Floor",  total: 10, free: 1 },
  { name: "Maternity ward", floor: "Third Floor",  total: 15, free: 6 }
];

const appointmentTimes = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];

const facilities = [
  { icon: "💊", name: "Pharmacy",      text: "Ground Floor, right of reception. Open 24 hours." },
  { icon: "🧪", name: "Laboratory",    text: "Ground Floor, Room 12. Blood samples 7 – 11 AM. Reports the same evening." },
  { icon: "🩻", name: "X-ray and scans", text: "Basement, Room B2. 8 AM – 8 PM." },
  { icon: "🩸", name: "Blood Bank",    text: "First Floor, Room 110. Open 24 hours." },
  { icon: "👪", name: "Visiting hours", text: "11 AM – 1 PM and 5 – 7 PM. ICU: 5 – 6 PM, one person." },
  { icon: "🍲", name: "Canteen",       text: "Ground Floor, behind reception. 7 AM – 10 PM." },
  { icon: "💳", name: "Billing and insurance", text: "Ground Floor, next to the pharmacy. Cash, card or UPI." },
  { icon: "🅿️", name: "Parking",       text: "Cars in the basement. Two-wheelers left of the main gate." }
];

const floorGuide = [
  { floor: "Basement",     places: "X-ray and scans · Car parking" },
  { floor: "Ground Floor", places: "Emergency · Reception · General Medicine · Pharmacy · Laboratory · Billing · Canteen" },
  { floor: "First Floor",  places: "Heart · Children · Neurology · Counselling · Blood Bank · Children ward" },
  { floor: "Second Floor", places: "Bones · Eye · ENT · Skin · Dental" },
  { floor: "Third Floor",  places: "Women's Health · ICU · Maternity ward" },
  { floor: "Fourth Floor", places: "General ward" }
];

const faqs = [
  { q: "Is the hospital open on Sunday?", a: "Emergency, pharmacy and laboratory are open every day, 24 hours. Doctor consultations (OPD) are Monday to Saturday, 9 AM to 5 PM." },
  { q: "What should I bring to my appointment?", a: "An ID card, old reports and prescriptions, the list of medicines you take, and your insurance card if you have one." },
  { q: "How early should I come?", a: "Please come 15 minutes before your time to register at the reception." },
  { q: "How many visitors can meet a patient?", a: "Two visitors at a time, during visiting hours. Only one visitor in the ICU, from 5 to 6 PM." },
  { q: "Do I need to be fasting for a blood test?", a: "For a fasting sugar test, do not eat for 8 to 10 hours before. Water is fine." },
  { q: "Not sure which doctor to see?", a: "Use our voice help desk: tell it how you feel and it guides you to the right department." }
];

const tips = [
  "Wash your hands for 20 seconds with soap.",
  "Drink 6 to 8 glasses of water every day.",
  "Sleep 9 to 11 hours a night if you are 6 to 13 years old.",
  "Play or exercise for at least 60 minutes a day.",
  "Eat fruit and vegetables of many colours.",
  "Brush your teeth twice a day for 2 minutes.",
  "Cover your mouth with your elbow when you cough.",
  "Do not let water collect around your home. Mosquitoes breed in it."
];

// A small helper: make an element with a class and text (safe, no HTML injection)
function make(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}

// ---------- 2. MENU: hamburger button on small screens ----------
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
menuBtn.onclick = function () {
  const isOpen = menu.classList.toggle("open");
  menuBtn.textContent = isOpen ? "✕" : "☰";
  menuBtn.setAttribute("aria-expanded", isOpen);
};
for (const link of menu.querySelectorAll("a")) {           // close the menu after choosing a link
  link.onclick = function () { menu.classList.remove("open"); menuBtn.textContent = "☰"; };
}

// ---------- 3. CLOCK and "OPD open now?" ----------
function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  document.getElementById("today").textContent = now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  const day = now.getDay();             // 0 = Sunday
  const hour = now.getHours();
  const opdOpen = day !== 0 && hour >= 9 && hour < 17;
  const status = document.getElementById("opdStatus");
  status.textContent = opdOpen ? "● OPD open now" : "● OPD closed now";
  status.className = opdOpen ? "opd-open" : "opd-closed";
}
updateClock();
setInterval(updateClock, 1000);

// ---------- 4. QUICK NUMBERS ----------
function updateStats() {
  document.getElementById("statDepts").textContent = departments.length;
  document.getElementById("statDocs").textContent = doctors.filter(d => d.available).length;
  document.getElementById("statBeds").textContent = wards.reduce((sum, w) => sum + w.free, 0);
}

// ---------- 5. DEPARTMENTS ----------
const deptList = document.getElementById("deptList");
for (const d of departments) {
  const card = make("button", "card dept");
  card.appendChild(make("div", "icon", d.icon));
  card.appendChild(make("b", "", d.name));
  card.appendChild(document.createTextNode(d.about));
  card.appendChild(make("small", "", "📍 " + d.floor + ", " + d.room + " · 🕘 " + d.timing));
  card.onclick = function () {
    document.getElementById("docDept").value = d.name;
    showDoctors();
    for (const c of deptList.children) c.classList.toggle("chosen", c === card);
    document.getElementById("doctors").scrollIntoView();
  };
  deptList.appendChild(card);
}

// Fill the department dropdowns (doctor filter and booking form)
const docDept = document.getElementById("docDept");
docDept.appendChild(new Option("All departments", "All"));
const pDept = document.getElementById("pDept");
for (const d of departments) {
  docDept.appendChild(new Option(d.name, d.name));
  if (d.name !== "Emergency") pDept.appendChild(new Option(d.name, d.name));   // no booking for Emergency
}
for (const t of appointmentTimes) document.getElementById("pTime").appendChild(new Option(t, t));

// ---------- 6. DOCTORS: search and filter ----------
const colours = ["#1d5fbf", "#14806f", "#7c3aed", "#c2410c", "#0e7490", "#be185d"];
function showDoctors() {
  const search = document.getElementById("docSearch").value.trim().toLowerCase();
  const dept = docDept.value;
  const onlyAvailable = document.getElementById("onlyAvailable").checked;
  const list = document.getElementById("doctorList");
  list.innerHTML = "";

  doctors.forEach(function (doc, i) {
    if (dept !== "All" && doc.dept !== dept) return;
    if (onlyAvailable && !doc.available) return;
    if (search && !(doc.name + " " + doc.dept).toLowerCase().includes(search)) return;

    const card = make("div", "card doctor");
    const initials = doc.name.replace("Dr. ", "").split(" ").map(w => w[0]).join("");
    const avatar = make("div", "avatar", initials);
    avatar.style.background = colours[i % colours.length];
    card.appendChild(avatar);
    const info = make("div");
    info.appendChild(make("b", "", doc.name));
    info.appendChild(make("small", "", doc.dept + " · " + doc.timing));
    info.appendChild(make("span", "badge " + (doc.available ? "yes" : "no"), doc.available ? "Available today" : "Not available today"));
    card.appendChild(info);
    list.appendChild(card);
  });
  if (!list.children.length) list.appendChild(make("p", "empty", "No doctor matches. Try another search."));
}
document.getElementById("docSearch").oninput = showDoctors;
docDept.onchange = showDoctors;
document.getElementById("onlyAvailable").onchange = showDoctors;
showDoctors();

// ---------- 7. BOOKING FORM: check, then give a token ----------
let appointments = [];
try { appointments = JSON.parse(localStorage.getItem("appointments")) || []; } catch (e) {}
const pDate = document.getElementById("pDate");
pDate.min = new Date().toISOString().slice(0, 10);          // no past dates

function showDeptDoctors() {                                // which doctors are in for this department
  const inToday = doctors.filter(d => d.dept === pDept.value && d.available).map(d => d.name + " (" + d.timing + ")");
  document.getElementById("deptDoctors").textContent = inToday.length
    ? "👩‍⚕️ Available today: " + inToday.join(", ")
    : "No doctor of this department is available today – choose another date.";
}
pDept.onchange = showDeptDoctors;
showDeptDoctors();

document.getElementById("bookForm").onsubmit = function (event) {
  event.preventDefault();                                   // don't reload the page
  const name = document.getElementById("pName").value.trim();
  const ageText = document.getElementById("pAge").value;
  const age = Number(ageText);
  const phone = document.getElementById("pPhone").value.trim();
  const date = pDate.value;
  const time = document.getElementById("pTime").value;
  const error = document.getElementById("error");

  if (name.length < 2)                              { error.textContent = "Please type the patient name."; return; }
  if (ageText === "" || !(age >= 0 && age <= 120)) { error.textContent = "Please type an age from 0 to 120."; return; }
  if (!/^[6-9][0-9]{9}$/.test(phone))               { error.textContent = "The phone number must be 10 digits, starting with 6, 7, 8 or 9."; return; }
  if (date === "")                                  { error.textContent = "Please choose a date."; return; }
  if (new Date(date + "T00:00").getDay() === 0)     { error.textContent = "OPD is closed on Sunday. Please choose another day."; return; }
  error.textContent = "";

  const last = appointments.reduce((max, a) => Math.max(max, Number(a.token.slice(2))), 0);
  const token = "C-" + String(last + 1).padStart(3, "0");
  appointments.push({ token, name, dept: pDept.value, date, time });
  saveAppointments();

  document.getElementById("tokenNo").textContent = token;
  document.getElementById("ticketText").textContent = name + " · " + pDept.value + " · " + date + " at " + time + ". Please come 15 minutes early.";
  document.getElementById("ticket").style.display = "block";
  document.getElementById("ticket").scrollIntoView({ block: "center" });
  this.reset();
  showDeptDoctors();
};

function saveAppointments() {
  try { localStorage.setItem("appointments", JSON.stringify(appointments)); } catch (e) {}
  showAppointments();
}

function showAppointments() {
  const box = document.getElementById("myList");
  box.innerHTML = "";
  box.className = appointments.length ? "" : "empty";
  if (!appointments.length) { box.textContent = "None yet"; return; }
  for (const a of appointments) {
    const row = make("div", "appt");
    row.appendChild(make("div", "", a.token + " · " + a.name + " · " + a.dept + " · " + a.date + " " + a.time));
    const cancel = make("button", "btn grey small", "Cancel");
    cancel.onclick = function () {
      if (!confirm("Cancel appointment " + a.token + "?")) return;
      appointments = appointments.filter(x => x !== a);
      saveAppointments();
    };
    row.appendChild(cancel);
    box.appendChild(row);
  }
}
showAppointments();

// ---------- 8. BEDS: table with + and − for staff ----------
function showBeds() {
  const body = document.getElementById("bedTable");
  body.innerHTML = "";
  wards.forEach(function (w) {
    const tr = make("tr");
    const filledPercent = Math.round((w.total - w.free) / w.total * 100);

    const cells = [
      ["Ward", w.name], ["Floor", w.floor], ["Total beds", w.total]
    ];
    for (const [label, value] of cells) { const td = make("td", "", value); td.dataset.label = label; tr.appendChild(td); }

    const free = make("td", w.free <= 3 ? "free-low" : "free-ok", w.free);
    free.dataset.label = "Free beds";
    tr.appendChild(free);

    const meterCell = make("td"); meterCell.dataset.label = "Filled " + filledPercent + "%";
    const meter = make("div", "meter"); const fill = make("div"); fill.style.width = filledPercent + "%";
    meter.appendChild(fill); meterCell.appendChild(meter); tr.appendChild(meterCell);

    const staff = make("td"); staff.dataset.label = "Staff";
    const minus = make("button", "btn grey small", "−");
    const plus = make("button", "btn blue small", "+");
    minus.onclick = function () { if (w.free > 0) { w.free--; showBeds(); } };
    plus.onclick = function () { if (w.free < w.total) { w.free++; showBeds(); } };
    const pair = make("div"); pair.style.display = "flex"; pair.style.gap = "6px";
    pair.appendChild(minus); pair.appendChild(plus); staff.appendChild(pair);
    tr.appendChild(staff);

    body.appendChild(tr);
  });
  updateStats();
}
showBeds();

// ---------- 9. FACILITIES, FLOOR GUIDE, FAQ ----------
for (const f of facilities) {
  const card = make("div", "card facility");
  card.appendChild(make("div", "icon", f.icon));
  const text = make("div"); text.appendChild(make("b", "", f.name)); text.appendChild(make("p", "", f.text));
  card.appendChild(text);
  document.getElementById("facilityList").appendChild(card);
}
for (const fl of floorGuide) {
  const row = make("div", "floor");
  row.appendChild(make("b", "", fl.floor));
  row.appendChild(make("div", "", fl.places));
  document.getElementById("floorList").appendChild(row);
}
for (const f of faqs) {
  const d = make("details");
  d.appendChild(make("summary", "", f.q));
  d.appendChild(make("p", "", f.a));
  document.getElementById("faqList").appendChild(d);
}

// ---------- 10. HEALTH TIPS ----------
let tipNumber = 0;
document.getElementById("tipBtn").onclick = function () {
  tipNumber = (tipNumber + 1) % tips.length;
  document.getElementById("tip").textContent = tips[tipNumber];
};

// ---------- 11. BACK-TO-TOP button appears after scrolling ----------
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", function () { topBtn.style.display = window.scrollY > 600 ? "block" : "none"; });
topBtn.onclick = function () { window.scrollTo({ top: 0 }); };
