const cardOverlay = document.getElementById("cardOverlay");
const openCardBtn = document.getElementById("openCardBtn");
const bouquet = document.getElementById("bouquet");
const closeCardBtn = document.getElementById("closeCardBtn");
const cardText = document.getElementById("cardText");

let typingIndex = 0;
let typingTimer = null;
let cardOpenedOnce = false;

/* ===== Hiệu ứng gõ chữ ===== */
function startTypewriter() {
  const fullText = cardText.dataset.fulltext || "";
  cardText.textContent = "";
  typingIndex = 0;

  if (typingTimer) clearTimeout(typingTimer);

  function typeNext() {
    if (typingIndex <= fullText.length) {
      cardText.textContent = fullText.slice(0, typingIndex);
      typingIndex++;
      typingTimer = setTimeout(typeNext, 70); // tốc độ gõ
    }
  }

  typeNext();
}

/* ===== Mở thiệp ===== */
function openCard() {
  if (cardOverlay.classList.contains("show")) return;
  cardOverlay.classList.add("show");
  startTypewriter();
  cardOpenedOnce = true;
}

/* ===== Đóng thiệp ===== */
function closeCard() {
  cardOverlay.classList.remove("show");
  if (typingTimer) clearTimeout(typingTimer);
}

/* Mở thiệp khi bấm nút hoặc bó hoa */
openCardBtn.addEventListener("click", openCard);
bouquet.addEventListener("click", openCard);

/* Đóng thiệp khi bấm nút X */
closeCardBtn.addEventListener("click", closeCard);

/* Click ra ngoài card để đóng */
cardOverlay.addEventListener("click", (e) => {
  if (e.target === cardOverlay) {
    closeCard();
  }
});

/* TỰ ĐỘNG mở thiệp sau 4.5s nếu người dùng chưa bấm */
setTimeout(() => {
  if (!cardOpenedOnce) {
    openCard();
  }
}, 4500);
