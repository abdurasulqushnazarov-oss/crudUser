import { users } from "./data.js";

const userList = document.getElementById("user-list");
const searchInput = document.getElementById("search-input");

function renderUsers(users) {
  userList.innerHTML = "";
  users.forEach((user) => {
    const userItem = document.createElement("li");
    userItem.textContent = `${user.name} ${user.lastName} - ${user.email}`;
    userList.appendChild(userItem);
  });
}

