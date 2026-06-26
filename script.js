// Quiz Data for Different Categories
const quizData = {
    html: {
      name: "🌐 HTML",
      questions: [
        {
          question: "What does HTML stand for?",
          options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
          ],
          correct: 0
        },
        {
          question: "Which tag is used for the main heading?",
          options: ["<head>", "<h1>", "<header>", "<heading>"],
          correct: 1
        },
        {
          question: "What does CSS stand for?",
          options: [
            "Creative Style Sheets",
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
          ],
          correct: 2
        },
        {
          question: "Which tag is used to link CSS?",
          options: ["<css>", "<style>", "<link>", "<script>"],
          correct: 2
        },
        {
          question: "What is the correct HTML element for inserting a line break?",
          options: ["<lb>", "<break>", "<br>", "<line>"],
          correct: 2
        }
      ]
    },
    css: {
      name: "🎨 CSS",
      questions: [
        {
          question: "What does CSS stand for?",
          options: [
            "Creative Style Sheets",
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
          ],
          correct: 2
        },
        {
          question: "Which property is used to change text color?",
          options: ["text-color", "color", "font-color", "text-style"],
          correct: 1
        },
        {
          question: "How do you select an element with id 'header'?",
          options: [".header", "#header", "header", "*header"],
          correct: 1
        },
        {
          question: "Which property is used for flexbox?",
          options: ["display: flex", "display: block", "position: flex", "flex: true"],
          correct: 0
        },
        {
          question: "What does 'margin' do?",
          options: [
            "Space inside element",
            "Space outside element",
            "Border around element",
            "Background color"
          ],
          correct: 1
        }
      ]
    },
    js: {
      name: "📜 JavaScript",
      questions: [
        {
          question: "Which symbol is used for single-line comments?",
          options: ["//", "/*", "#", "<!--"],
          correct: 0
        },
        {
          question: "How do you declare a variable?",
          options: ["var", "let", "const", "All of the above"],
          correct: 3
        },
        {
          question: "What does DOM stand for?",
          options: [
            "Document Object Model",
            "Data Object Model",
            "Document Oriented Model",
            "Digital Object Model"
          ],
          correct: 0
        },
        {
          question: "Which method adds an element to an array?",
          options: ["add()", "append()", "push()", "insert()"],
          correct: 2
        },
        {
          question: "What does 'typeof' operator do?",
          options: [
            "Returns type of variable",
            "Converts type",
            "Checks equality",
            "Creates a type"
          ],
          correct: 0
        }
      ]
    },
    python: {
      name: "🐍 Python",
      questions: [
        {
          question: "How do you print in Python?",
          options: ["console.log()", "print()", "echo()", "System.out.println()"],
          correct: 1
        },
        {
          question: "Which is NOT a Python data type?",
          options: ["int", "float", "char", "string"],
          correct: 2
        },
        {
          question: "What is used for comments in Python?",
          options: ["//", "/* */", "#", "<!-- -->"],
          correct: 2
        },
        {
          question: "Which function gets user input?",
          options: ["get()", "scan()", "input()", "read()"],
          correct: 2
        },
        {
          question: "What does 'len()' do?",
          options: [
            "Gets length",
            "Creates a list",
            "Rounds number",
            "Finds maximum"
          ],
          correct: 0
        }
      ]
    },
    git: {
      name: "📚 Git",
      questions: [
        {
          question: "What command initializes a Git repository?",
          options: ["git start", "git init", "git create", "git new"],
          correct: 1
        },
        {
          question: "What does 'git add .' do?",
          options: [
            "Deletes files",
            "Stages all changes",
            "Commits changes",
            "Pushes to remote"
          ],
          correct: 1
        },
        {
          question: "Which command shows commit history?",
          options: ["git history", "git log", "git status", "git show"],
          correct: 1
        },
        {
          question: "What is a branch?",
          options: [
            "A copy of the repository",
            "A parallel version of code",
            "A deleted file",
            "A commit message"
          ],
          correct: 1
        },
        {
          question: "What does 'git push' do?",
          options: [
            "Downloads changes",
            "Uploads local commits",
            "Creates a branch",
            "Merges code"
          ],
          correct: 1
        }
      ]
    }
  };
  
  // Global Variables
  let currentCategory = null;
  let currentQuestions = [];
  let currentIndex = 0;
  let score = 0;
  let userAnswers = [];
  let timerInterval = null;
  let timeLeft = 15;
  let isAnswered = false;
  
  // DOM Elements
  const welcomeScreen = document.getElementById('welcome-screen');
  const quizScreen = document.getElementById('quiz-screen');
  const resultScreen = document.getElementById('result-screen');
  const categoryBadge = document.getElementById('category-badge');
  const timerElement = document.getElementById('timer');
  const currentQuestionSpan = document.getElementById('current-question');
  const totalQuestionsSpan = document.getElementById('total-questions');
  const progressFill = document.getElementById('progress-fill');
  const questionText = document.getElementById('question-text');
  const optionsContainer = document.getElementById('options-container');
  const nextBtn = document.getElementById('next-btn');
  
  // Event Listeners
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      startQuiz(category);
    });
  });
  
  nextBtn.addEventListener('click', nextQuestion);
  document.getElementById('retry-btn').addEventListener('click', retryQuiz);
  document.getElementById('new-category-btn').addEventListener('click', newCategory);
  
  // Start Quiz Function
  function startQuiz(category) {
    currentCategory = category;
    currentQuestions = [...quizData[category].questions];
    currentIndex = 0;
    score = 0;
    userAnswers = [];
    isAnswered = false;
    
    totalQuestionsSpan.textContent = currentQuestions.length;
    categoryBadge.textContent = quizData[category].name;
    
    // Switch screens
    welcomeScreen.classList.remove('active');
    quizScreen.classList.add('active');
    resultScreen.classList.remove('active');
    
    loadQuestion();
  }
  
  // Load Question
  function loadQuestion() {
    // Reset state
    isAnswered = false;
    clearTimer();
    
    const question = currentQuestions[currentIndex];
    questionText.textContent = question.question;
    
    // Update progress
    currentQuestionSpan.textContent = currentIndex + 1;
    const progressPercent = ((currentIndex + 1) / currentQuestions.length) * 100;
    progressFill.style.width = `${progressPercent}%`;
    
    // Render options
    optionsContainer.innerHTML = '';
    question.options.forEach((option, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = `${String.fromCharCode(65 + idx)}. ${option}`;
      btn.dataset.index = idx;
      btn.addEventListener('click', () => selectOption(idx));
      optionsContainer.appendChild(btn);
    });
    
    // Enable next button?
    nextBtn.disabled = true;
    
    // Start timer
    timeLeft = 15;
    updateTimerDisplay();
    startTimer();
  }
  
  // Select Option
  function selectOption(selectedIndex) {
    if (isAnswered) return;
    
    isAnswered = true;
    clearTimer();
    
    const question = currentQuestions[currentIndex];
    const isCorrect = (selectedIndex === question.correct);
    
    if (isCorrect) {
      score++;
    }
    
    // Store answer
    userAnswers.push({
      question: question.question,
      selected: selectedIndex,
      correct: question.correct,
      isCorrect: isCorrect,
      selectedText: question.options[selectedIndex],
      correctText: question.options[question.correct]
    });
    
    // Highlight options
    const allOptions = document.querySelectorAll('.option-btn');
    allOptions.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === question.correct) {
        btn.classList.add('correct');
      }
      if (idx === selectedIndex && idx !== question.correct) {
        btn.classList.add('wrong');
      }
    });
    
    // Enable next button
    nextBtn.disabled = false;
  }
  
  // Next Question
  function nextQuestion() {
    if (currentIndex + 1 < currentQuestions.length) {
      currentIndex++;
      loadQuestion();
    } else {
      endQuiz();
    }
  }
  
  // Timer Functions
  function startTimer() {
    timerInterval = setInterval(() => {
      if (!isAnswered && timeLeft > 0) {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft === 0) {
          // Time's up - auto answer as wrong
          clearTimer();
          isAnswered = true;
          
          // Auto-select nothing - mark as wrong
          const question = currentQuestions[currentIndex];
          userAnswers.push({
            question: question.question,
            selected: -1,
            correct: question.correct,
            isCorrect: false,
            selectedText: "Time's Up! (No answer)",
            correctText: question.options[question.correct]
          });
          
          // Highlight correct answer only
          const allOptions = document.querySelectorAll('.option-btn');
          allOptions.forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === question.correct) {
              btn.classList.add('correct');
            }
          });
          
          nextBtn.disabled = false;
        }
      }
    }, 1000);
  }
  
  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }
  
  function updateTimerDisplay() {
    timerElement.textContent = timeLeft;
    timerElement.classList.remove('warning', 'danger');
    
    if (timeLeft <= 5) {
      timerElement.classList.add('danger');
    } else if (timeLeft <= 8) {
      timerElement.classList.add('warning');
    }
  }
  
  // End Quiz
  function endQuiz() {
    clearTimer();
    
    // Calculate percentage
    const percentage = Math.round((score / currentQuestions.length) * 100);
    
    // Update result screen
    document.getElementById('score-percentage').textContent = percentage;
    document.getElementById('score-text').textContent = `You scored ${score} out of ${currentQuestions.length}`;
    
    // Build summary
    const summaryGrid = document.getElementById('summary-grid');
    summaryGrid.innerHTML = '';
    
    userAnswers.forEach((answer, idx) => {
      const summaryItem = document.createElement('div');
      summaryItem.className = `summary-item ${answer.isCorrect ? 'correct' : 'wrong'}`;
      summaryItem.innerHTML = `
        <div class="summary-question">
          <strong>Q${idx + 1}.</strong> ${answer.question.substring(0, 80)}${answer.question.length > 80 ? '...' : ''}
        </div>
        <div class="summary-status ${answer.isCorrect ? 'correct' : 'wrong'}">
          ${answer.isCorrect ? '✓ Correct' : '✗ Wrong'}
        </div>
      `;
      summaryGrid.appendChild(summaryItem);
    });
    
    // Show result screen
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
  }
  
  // Retry Quiz
  function retryQuiz() {
    startQuiz(currentCategory);
  }
  
  // New Category
  function newCategory() {
    clearTimer();
    resultScreen.classList.remove('active');
    welcomeScreen.classList.add('active');
    currentCategory = null;
  }