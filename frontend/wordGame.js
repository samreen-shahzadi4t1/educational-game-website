document.addEventListener("DOMContentLoaded", function() {
  // Define target words for each subject
  const englishTargetWords = ["CAT", "DOG", "BIRD", "FISH", "LION", "HOUSE", "APPLE", "TRAIN"];
  const urduTargetWords = [
    "بلی", "کتا", "شیر", "پرندہ", "مچھلی", "کتاب", "پانی", "دوست", "رات", "شام"
  ];
  
  // Extra letters for each subject
  const extraLettersEnglish = ["X", "Y", "Z", "B", "D"];
  const extraLettersUrdu = ["ٹ", "پ", "چ", "ج", "ح"];
  
  // Global variables for the word game
  let targetWord = "";
  let letters = [];
  let formedWord = "";
  
  // Level management: Easy (5 scenarios), Medium (7), Hard (10)
  const levelsOrder = ["Easy", "Medium", "Hard"];
  let currentLevelIndex = 0; // start from Easy
  const levelQuestionCount = {
    Easy: 5,
    Medium: 7,
    Hard: 10
  };
  
  // Allowed word lengths per level:
  // Easy: 3-4, Medium: 3-5, Hard: 3-6 letters
  const allowedLengths = {
    Easy: [3, 4],
    Medium: [3, 4, 5],
    Hard: [3, 4, 5, 6]
  };
  
  // Get references to DOM elements
  const subjectSelection = document.getElementById("subject-selection");
  const levelSelection = document.getElementById("level-selection");
  const subjectTitleElem = document.getElementById("subject-title");
  const hintDisplay = document.getElementById("hint");
  const letterBox = document.getElementById("letter-box");
  const formedWordDisplay = document.getElementById("formed-word");
  const timerDisplay = document.getElementById("timer");
  const submitBtn = document.getElementById("submit-btn");
  const resetBtn = document.getElementById("reset-btn");
  const resultDisplay = document.getElementById("result");
  
  // Create Audio objects for sounds
  const clapSound = new Audio("clap.mp3");
  const loserSound = new Audio("loser.mp3");
  
  // Variables for subject and level state
  let currentSubject = "";
  let currentLevel = "";
  let score = 0;
  let scenarioCount = 0; // scenarios completed in current level
  
  // Subject selection event: user selects English or Urdu
  document.querySelectorAll(".subject-select").forEach(button => {
    button.addEventListener("click", () => {
      currentSubject = button.dataset.subject;
      subjectTitleElem.innerText = currentSubject + " Word Formation Game";
      subjectSelection.style.display = "none";
      levelSelection.style.display = "block";
    });
  });
  
  // Level selection event: user selects a level (Easy/Medium/Hard)
  document.querySelectorAll(".level-select").forEach(button => {
    button.addEventListener("click", () => {
      currentLevel = button.dataset.level;
      levelSelection.style.display = "none";
      submitBtn.style.display = "inline-block";
      resetBtn.style.display = "inline-block";
      currentLevelIndex = levelsOrder.indexOf(currentLevel);
      scenarioCount = 0; // reset scenario count for new level
      initGame();
    });
  });
  
  // Function to initialize a game scenario for the current level
  function initGame() {
    formedWord = "";
    formedWordDisplay.innerText = "";
    resultDisplay.innerText = "";
    letterBox.innerHTML = "";
    
    // Select appropriate target words and extra letters based on subject
    let targetWords = (currentSubject === "Urdu") ? urduTargetWords : englishTargetWords;
    let extraLetters = (currentSubject === "Urdu") ? extraLettersUrdu : extraLettersEnglish;
    
    // Filter target words by allowed length for current level
    let allowed = allowedLengths[currentLevel];
    let filteredWords = targetWords.filter(word => allowed.includes(word.length));
    if (filteredWords.length === 0) {
      filteredWords = targetWords; // fallback if no word meets criteria
    }
    
    // Select a random target word from the filtered words
    targetWord = filteredWords[Math.floor(Math.random() * filteredWords.length)];
    
    // Display a hint showing the number of letters (language-specific)
    if (currentSubject === "Urdu") {
      hintDisplay.innerHTML = `<strong>اشارہ:</strong> ہدف کا لفظ ${targetWord.length} حروف پر مشتمل ہے۔`;
    } else {
      hintDisplay.innerHTML = `<strong>Hint:</strong> The target word has ${targetWord.length} letters.`;
    }
    
    // Prepare letters array: target word letters + extra letters
    letters = [...targetWord.split(""), ...extraLetters];
    shuffleArray(letters);
    renderLetters();
    startTimer();
  }
  
  // Fisher-Yates shuffle to randomize an array
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
  
  // Render letter tiles in the letter box
  function renderLetters() {
    letterBox.innerHTML = "";
    letters.forEach((letter, index) => {
      const span = document.createElement("span");
      span.className = "letter";
      span.innerText = letter;
      span.dataset.index = index;
      span.addEventListener("click", () => {
        if (!span.classList.contains("selected")) {
          span.classList.add("selected");
          formedWord += letter;
          formedWordDisplay.innerText = formedWord;
        }
      });
      letterBox.appendChild(span);
    });
  }
  
  // Timer: 10 seconds per scenario
  let timer;
  function startTimer() {
    let timeLeft = 10;
    timerDisplay.innerText = timeLeft;
    timer = setInterval(() => {
      timeLeft--;
      timerDisplay.innerText = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(timer);
        checkAnswer(""); // if time expires, treat answer as wrong
      }
    }, 1000);
  }
  
  // Submit button event: check the formed word
  submitBtn.addEventListener("click", () => {
    checkAnswer(formedWord);
  });
  
  // Reset button event: restart the current scenario
  resetBtn.addEventListener("click", () => {
    initGame();
  });
  
  // Check the answer, update score, and play corresponding sound
  function checkAnswer(answer) {
    clearInterval(timer);
    if (answer.toUpperCase() === targetWord.toUpperCase()) {
      resultDisplay.innerHTML = (currentSubject === "Urdu") ? "صحیح! 👏" : "Correct! 👏";
      resultDisplay.style.color = "green";
      clapSound.play();
      score++;
    } else {
      resultDisplay.innerHTML = (currentSubject === "Urdu") ? "غلط! ہار گئے! 😞" : "Incorrect! Loser! 😞";
      resultDisplay.style.color = "red";
      loserSound.play();
    }
    setTimeout(nextScenario, 1500);
  }
  
  // After each scenario, check if the level is complete.
  // If complete, display level score and show a "Next Level" button.
  // Otherwise, continue with a new scenario.
  function nextScenario() {
    scenarioCount++;
    if (scenarioCount >= levelQuestionCount[currentLevel]) {
      resultDisplay.innerHTML += (currentSubject === "Urdu")
        ? `<br>لیول مکمل! آپ کا اس لیول کا اسکور: ${score}`
        : `<br>Level Complete! Your score: ${score}`;
      
      // Show "Next Level" button if not on final level
      if (currentLevelIndex < levelsOrder.length - 1) {
        let nextBtn = document.createElement("button");
        nextBtn.id = "next-level-btn";
        nextBtn.innerText = (currentSubject === "Urdu") ? "اگلا لیول شروع کریں" : "Start Next Level";
        nextBtn.addEventListener("click", function() {
          nextBtn.remove();
          currentLevelIndex++;
          currentLevel = levelsOrder[currentLevelIndex];
          alert((currentSubject === "Urdu" ? "مبارک ہو! " : "Congratulations! ") + "Moving to " + currentLevel + " level.");
          scenarioCount = 0;
          initGame();
        });
        resultDisplay.appendChild(nextBtn);
      } else {
        // If final level, end game after a delay
        setTimeout(() => {
          letterBox.innerHTML = "";
          formedWordDisplay.innerHTML = "";
          hintDisplay.innerHTML = "";
          timerDisplay.innerHTML = "";
          resultDisplay.innerHTML += (currentSubject === "Urdu")
            ? "<br>گیم ختم! آپ کا فائنل اسکور: " + score
            : "<br>Game Finished! Your final score is: " + score;
          submitBtn.style.display = "none";
          resetBtn.style.display = "none";
        }, 2000);
      }
    } else {
      initGame();
    }
  }
});