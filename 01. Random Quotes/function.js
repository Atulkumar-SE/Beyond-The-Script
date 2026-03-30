const random_quote = [
  "Start before you’re ready. Action creates clarity.",
  "Consistency beats talent when talent doesn’t show up.",
  "Every expert was once a beginner who didn’t quit.",
  "Discipline is choosing what you want most over what you want now.",
  "Small progress daily leads to big results yearly.",
  "Don’t watch the clock; become the clock.",
  "Your future is created by what you do today, not tomorrow.",
  "Focus on progress, not perfection.",
  "Hard days build strong people.",
  "The pain of regret is worse than the pain of effort.",
  "You don’t have to be great to start, but you have to start to be great.",
  "Success is the sum of small efforts repeated daily.",
  "Dreams work only if you do.",
  "Code. Break. Fix. Learn. Repeat.",
  "Bugs are proof that you are trying.",
  "First, solve the problem. Then, write the code.",
  "Consistency in coding beats random bursts of motivation.",
  "Write code like the next person maintaining it is a psychopath.",
  "One line of code every day is better than none.",
  "Your only limit is your mindset.",
  "Fall seven times, stand up eight.",
  "The best view comes after the hardest climb.",
  "Doubt kills more dreams than failure ever will.",
  "Tomorrow becomes better when you work today.",
  "Don’t stop until you’re proud.",
  "Stay patient and trust your journey.",
  "Winners are not people who never fail, but who never quit.",
  "Make yourself proud, not comfortable.",
  "Push yourself because no one else will do it for you.",
  "Great things take time, but they also take effort.",
];

const button = document.querySelector(".generate");
const quote = document.querySelector("p");
const copyBtn = document.querySelector(".copy");
const shareBtn = document.querySelector(".share");

//---------Generate Random Quote---------
button.addEventListener("click", () => {
  quote.classList.add("fade");
  setTimeout(() => {
    const index = Math.floor(Math.random() * random_quote.length);
    quote.textContent = random_quote[index];
    quote.classList.remove("fade");
  }, 300);
});

//---------Copy Quote to Clipboard---------
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(quote.textContent);
  // alert("Quote copied to clipboard!");
  copyBtn.textContent = "Copied!";
  setTimeout(() => {
    copyBtn.textContent = "Copy";
  }, 1500);
});

//---------Share Quote using Web Share API---------
shareBtn.addEventListener("click", async () => {
  if (navigator.share) {
    await navigator.share({
      text: quote.textContent,
    });
  } else {
    alert("Sharing not supported on this browser.");
  }
});
