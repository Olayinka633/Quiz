document.addEventListener("DOMContentLoaded", function () {
  // Correct answers
  const correctAnswers = {
    q1: "b", // Bat
    q2: "b", // Australia
    q3: "c", // Skin
  };

  // DOM elements
  const quizForm = document.getElementById("quiz-form");
  const checkAnswersBtn = document.getElementById("check-answers");
  const resetBtn = document.getElementById("reset-btn");
  const resultsDiv = document.getElementById("results");
  const scoreDisplay = document.getElementById("score-display");
  const celebrationDiv = document.getElementById("celebration");

  // Check answers button click handler
  checkAnswersBtn.addEventListener("click", function () {
    let score = 0;
    let allAnswered = true;

    // Check each question
    for (let i = 1; i <= 3; i++) {
      const questionName = `q${i}`;
      const selectedOption = document.querySelector(
        `input[name="${questionName}"]:checked`
      );
      const feedbackDiv = document.getElementById(`feedback${i}`);

      if (!selectedOption) {
        allAnswered = false;
        feedbackDiv.textContent = "Please select an answer!";
        feedbackDiv.className = "feedback incorrect";
        feedbackDiv.classList.remove("hidden");
        continue;
      }

      const userAnswer = selectedOption.value;
      if (userAnswer === correctAnswers[questionName]) {
        score++;
        feedbackDiv.textContent = "Correct! 🎉";
        feedbackDiv.className = "feedback correct";
        feedbackDiv.classList.remove("hidden");
      } else {
        feedbackDiv.textContent = `Incorrect! The correct answer is ${getCorrectAnswerText(
          questionName
        )}.`;
        feedbackDiv.className = "feedback incorrect";
        feedbackDiv.classList.remove("hidden");
      }
    }

    if (allAnswered) {
      showResults(score);
    } else {
      // Scroll to first unanswered question
      for (let i = 1; i <= 3; i++) {
        const feedbackDiv = document.getElementById(`feedback${i}`);
        if (
          !feedbackDiv.classList.contains("hidden") &&
          feedbackDiv.textContent.includes("Please select")
        ) {
          document.getElementById(`question${i}`).scrollIntoView({
            behavior: "smooth",
          });
          break;
        }
      }
    }
  });

  // Reset button click handler
  resetBtn.addEventListener("click", function () {
    // Hide all feedback and results
    for (let i = 1; i <= 3; i++) {
      document.getElementById(`feedback${i}`).classList.add("hidden");
    }
    resultsDiv.classList.add("hidden");
    celebrationDiv.innerHTML = "";
  });

  // Helper function to get correct answer text
  function getCorrectAnswerText(questionName) {
    const questionDiv = document.getElementById(
      questionName.replace("q", "question")
    );
    const correctValue = correctAnswers[questionName];
    const correctLabel = questionDiv
      .querySelector(`input[value="${correctValue}"]`)
      .parentNode.textContent.trim();
    return correctLabel;
  }

  // Show results with score
  function showResults(score) {
    const percentage = Math.round((score / 3) * 100);
    let message = "";

    if (score === 3) {
      message = `Perfect! You scored ${score}/3 (${percentage}%)! 🏆`;
      createConfetti();
    } else if (score >= 1) {
      message = `Good job! You scored ${score}/3 (${percentage}%)!`;
    } else {
      message = `You scored ${score}/3 (${percentage}%). Keep trying!`;
    }

    scoreDisplay.textContent = message;
    resultsDiv.classList.remove("hidden");

    // Scroll to results
    resultsDiv.scrollIntoView({
      behavior: "smooth",
    });
  }

  // Create confetti effect for perfect score
  function createConfetti() {
    const colors = [
      "#f44336",
      "#e91e63",
      "#9c27b0",
      "#673ab7",
      "#3f51b5",
      "#2196f3",
      "#03a9f4",
      "#00bcd4",
      "#009688",
      "#4CAF50",
      "#8BC34A",
      "#CDDC39",
      "#FFEB3B",
      "#FFC107",
      "#FF9800",
      "#FF5722",
    ];

    for (let i = 0; i < 100; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.top = "100vh";
      confetti.style.width = Math.random() * 10 + 5 + "px";
      confetti.style.height = Math.random() * 10 + 5 + "px";
      confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
      celebrationDiv.appendChild(confetti);

      // Remove confetti after animation
      setTimeout(() => {
        confetti.remove();
      }, 3000);
    }
  }
});
