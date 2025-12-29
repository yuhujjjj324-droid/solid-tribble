const form = document.getElementById("vaultForm");
const msg = document.getElementById("msg");
const box = document.getElementById("secretBox");
const keyboard = document.getElementById("keyboard");

form.addEventListener("submit", e => {
  e.preventDefault();

  const data = {
    name: name.value,
    email: email.value,
    q1: q1.value,
    q2: q2.value,
    time: new Date().toLocaleString()
  };

  let users = JSON.parse(localStorage.getItem("vaultUsers")) || [];
  users.push(data);
  localStorage.setItem("vaultUsers", JSON.stringify(users));

  msg.innerText = "تم التسجيل. بعض الأبواب لا تُفتح فورًا.";
  form.reset();
});

// فتح الكيبورد
box.onclick = () => {
  keyboard.classList.toggle("hidden");
};

function checkSecret() {
  const val = document.getElementById("secretInput").value;

  if (val === "yousef10") {
    showData();
  } else {
    alert("اسم غير صحيح");
  }
}

function showData() {
  const users = JSON.parse(localStorage.getItem("vaultUsers")) || [];

  let html = `
    <div class="container">
      <h2>سجل الدخول</h2>
  `;

  users.forEach(u => {
    html += `
      <p>
        👤 ${u.name}<br>
        📧 ${u.email}<br>
        ⏱ ${u.time}
      </p>
      <hr>
    `;
  });

  html += `</div>`;
  document.body.innerHTML = html;
}