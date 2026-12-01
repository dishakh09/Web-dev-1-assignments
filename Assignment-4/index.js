// 1. Predefined array of questions and corresponding answers
const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    answer: "const"
  },
  {
    question: "What method removes whitespace from both ends of a string?",
    answer: "trim()"
  },
  {
    question: "What symbol is used for single-line comments in JavaScript?",
    answer: "//"
  },
  {
    question: "Which built-in method converts a string to lowercase letters?",
    answer: "tolowercase()"
  }
];

// 2. Function to run the quiz
function runQuiz() {
  let score = 0; // Initialize score counter

  // 3. Loop through each question using a for loop
  for (let i = 0; i < quizQuestions.length; i++) {
    // Prompt the user for input
    let userAnswer = prompt(`Question ${i + 1}: ${quizQuestions[i].question}`);

    // Handle case where user clicks "Cancel"
    if (userAnswer === null) {
      alert("Quiz cancelled.");
      return;
    }

    // 4. Process user input using trim() and toLowerCase()
    let formattedAnswer = userAnswer.trim().toLowerCase();

    // 5. Compare answers using conditionals and provide immediate feedback
    if (formattedAnswer === quizQuestions[i].answer) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert(`Incorrect! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // 6. Display the final score at the end
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}

// Start the quiz
runQuiz();
