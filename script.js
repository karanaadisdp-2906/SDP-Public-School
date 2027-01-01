const notices = [
  { date: "Jan 2027", text: "Pre-board revision schedule and lab timings published." },
  { date: "Feb 2027", text: "Admissions open for the upcoming academic session." }
];

const noticeList = document.getElementById("notice-list");
notices.forEach((n) => {
  const li = document.createElement("li");
  li.innerHTML = `<strong>${n.date}:</strong> ${n.text}`;
  noticeList.appendChild(li);
});

const form = document.getElementById("inquiry-form");
const statusEl = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const entry = {
    name: document.getElementById("student-name").value.trim(),
    className: document.getElementById("student-class").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    createdAt: new Date().toISOString()
  };

  const saved = JSON.parse(localStorage.getItem("school_inquiries") || "[]");
  saved.push(entry);
  localStorage.setItem("school_inquiries", JSON.stringify(saved));

  statusEl.textContent = "Inquiry saved locally. We can sync this to Firebase next.";
  form.reset();
});