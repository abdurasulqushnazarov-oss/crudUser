import { users as initialUsers } from "./data.js";

const userForm = document.querySelector(".user-form");
const tableBody = document.querySelector(".table-body");

// Bo'sh obyektlarni tozalab, faqat to'liq userlarni massivga olamiz
let localUsers = initialUsers.filter((u) => u.name && u.lastName && u.email);
let idCounter =
  localUsers.length > 0 ? Math.max(...localUsers.map((u) => u.id || 0)) + 1 : 1;

function renderUsers() {
  tableBody.innerHTML = "";

  localUsers.forEach((user, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${user.name}</td>
      <td>${user.lastName}</td>
      <td>${user.email}</td>
      <td>
        <button class="update-btn" data-id="${user.id}">Update</button>
        <button class="delete-btn" data-id="${user.id}">Delete</button>
      </td>
    `;

    tableBody.appendChild(tr);
  });
}

userForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(userForm);
  const name = formData.get("name").trim();
  const lastname = formData.get("lastname").trim();
  const email = formData.get("email").trim();

  if (!name || !lastname || !email) return;

  const newUser = {
    id: idCounter++,
    name: name,
    lastName: lastname,
    email: email,
  };

  localUsers.push(newUser);
  renderUsers();
  userForm.reset();
});

tableBody.addEventListener("click", (e) => {
  const id = parseInt(e.target.dataset.id);
  if (!id) return;

  if (e.target.classList.contains("delete-btn")) {
    localUsers = localUsers.filter((user) => user.id !== id);
    renderUsers();
  } else if (e.target.classList.contains("update-btn")) {
    const user = localUsers.find((user) => user.id === id);
    if (user) {
      const newName = prompt("Enter new name:", user.name);
      const newLastName = prompt("Enter new last name:", user.lastName);
      const newEmail = prompt("Enter new email:", user.email);

      if (newName && newLastName && newEmail) {
        user.name = newName.trim();
        user.lastName = newLastName.trim();
        user.email = newEmail.trim();
        renderUsers();
      }
    }
  }
});

renderUsers();
