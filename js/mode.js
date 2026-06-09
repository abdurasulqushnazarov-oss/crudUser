const moonBtn = document.querySelector(".moon");
const sunBtn = document.querySelector(".sun");

// Boshlang'ich holatda dark modeni yoqamiz (chunki CSS shunga moslangan)
document.body.classList.add("darkMode");
if (sunBtn) sunBtn.classList.remove("hidden");
if (moonBtn) moonBtn.classList.add("hidden");

if (moonBtn && sunBtn) {
  // Quyosh tugmasi bosilganda (Yorug'likka o'tish)
  sunBtn.addEventListener("click", () => {
    document.body.classList.remove("darkMode");
    moonBtn.classList.remove("hidden");
    sunBtn.classList.add("hidden");
  });

  // Oy tugmasi bosilganda (Qorong'ulikka o'tish)
  moonBtn.addEventListener("click", () => {
    document.body.classList.add("darkMode");
    sunBtn.classList.remove("hidden");
    moonBtn.classList.add("hidden");
  });
}
