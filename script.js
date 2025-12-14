
document.getElementById("applyBtn")?.addEventListener("click", () => {
  let bg = document.getElementById("bgColorSelect").value;
  document.body.style.backgroundColor = bg;
});
document.getElementById("updateTextBtn")?.addEventListener("click", () => {
  let text = document.getElementById("userText").value;
  document.getElementById("displayArea").innerText = text;
});
document.getElementById("searchInput")?.addEventListener("keyup", function() {
  let filter = this.value.toLowerCase();
  let images = document.querySelectorAll(".gallery img");
  images.forEach(img => {
    let alt = img.alt.toLowerCase();
    img.style.display = alt.includes(filter) ? "block" : "none";
  });
});
function checkAnswer(btn, type) {
  const result = document.getElementById("quizResult");
  if(type === "correct") result.innerText = "Correct! 🎉";
  else result.innerText = "Try again! ❌";
}
