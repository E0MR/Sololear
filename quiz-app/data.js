const htmlQuiz = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language",
    ],
    correctAnswer: "Hyper Text Markup Language",
  },
  {
    question: "Which HTML element is used to define the largest heading?",
    answers: ["<h1>", "<h6>", "<head>", "<heading>"],
    correctAnswer: "<h1>",
  },
  {
    question: "What is the correct HTML element for inserting a line break?",
    answers: ["<lb>", "<break>", "<br>", "<hr>"],
    correctAnswer: "<br>",
  },
  {
    question: "Which attribute is used to provide an image's source file path?",
    answers: ["href", "src", "link", "alt"],
    correctAnswer: "src",
  },
  {
    question: "Which HTML element defines the body of a document?",
    answers: ["<body>", "<main>", "<document>", "<section>"],
    correctAnswer: "<body>",
  },
  {
    question: "What is the correct HTML for creating a hyperlink?",
    answers: [
      "<a href='https://www.example.com'>URL</a>",
      "<a url='https://www.example.com'>URL</a>",
      "<hyperlink>https://www.example.com</hyperlink>",
      "<a>https://www.example.com</a>",
    ],
    correctAnswer: "<a href='https://www.example.com'>URL</a>",
  },
  {
    question: "Which character is used to indicate an end tag in HTML?",
    answers: ["*", "/", "<", "^"],
    correctAnswer: "/",
  },
  {
    question: "How do you create a numbered list in HTML?",
    answers: ["<ul>", "<list>", "<dl>", "<ol>"],
    correctAnswer: "<ol>",
  },
  {
    question:
      "Which HTML element is used to specify a footer for a document or section?",
    answers: ["<bottom>", "<footer>", "<section>", "<tail>"],
    correctAnswer: "<footer>",
  },
  {
    question: "What is the correct HTML element for playing video files?",
    answers: ["<media>", "<movie>", "<video>", "<play>"],
    correctAnswer: "<video>",
  },
];

const cssQuiz = [
  {
    question: "What does CSS stand for?",
    answers: [
      "Colorful Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style Sheets",
    ],
    correctAnswer: "Cascading Style Sheets",
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    answers: ["class", "styles", "font", "style"],
    correctAnswer: "style",
  },
  {
    question:
      "Which is the correct CSS syntax for changing the background color of an element?",
    answers: [
      "background-color: yellow;",
      "color: yellow;",
      "bg-color: yellow;",
      "background: yellow;",
    ],
    correctAnswer: "background-color: yellow;",
  },
  {
    question: "How do you select an element with the id 'header' in CSS?",
    answers: [".header", "#header", "header", "*header"],
    correctAnswer: "#header",
  },
  {
    question: "How do you select elements with the class name 'box' in CSS?",
    answers: [".box", "#box", "box", "*box"],
    correctAnswer: ".box",
  },
  {
    question: "Which property is used to change the text color of an element?",
    answers: ["text-color", "font-color", "color", "fg-color"],
    correctAnswer: "color",
  },
  {
    question: "Which CSS property controls the text size?",
    answers: ["font-size", "text-style", "text-size", "font-style"],
    correctAnswer: "font-size",
  },
  {
    question:
      "How do you make each word in a text start with a capital letter in CSS?",
    answers: [
      "text-transform: capitalize;",
      "text-style: capitalize;",
      "transform: uppercase;",
      "font-transform: capitalize;",
    ],
    correctAnswer: "text-transform: capitalize;",
  },
  {
    question: "Which property is used to change the left margin of an element?",
    answers: ["padding-left", "indent", "margin-left", "spacing-left"],
    correctAnswer: "margin-left",
  },
  {
    question: "What is the default value of the position property in CSS?",
    answers: ["relative", "fixed", "absolute", "static"],
    correctAnswer: "static",
  },
];

const jsQuiz = [
  {
    question: "Inside which HTML element do we put the JavaScript?",
    answers: ["<script>", "<javascript>", "<js>", "<scripting>"],
    correctAnswer: "<script>",
  },
  {
    question:
      "What is the correct syntax for referring to an external script called 'app.js'?",
    answers: [
      "<script href='app.js'>",
      "<script name='app.js'>",
      "<script src='app.js'>",
      "<script file='app.js'>",
    ],
    correctAnswer: "<script src='app.js'>",
  },
  {
    question: "How do you write 'Hello World' in an alert box?",
    answers: [
      "msg('Hello World');",
      "alertBox('Hello World');",
      "alert('Hello World');",
      "msgBox('Hello World');",
    ],
    correctAnswer: "alert('Hello World');",
  },
  {
    question: "How do you create a function in JavaScript?",
    answers: [
      "function:myFunction()",
      "function myFunction()",
      "create myFunction()",
      "def myFunction()",
    ],
    correctAnswer: "function myFunction()",
  },
  {
    question: "How do you call a function named 'myFunction'?",
    answers: [
      "call myFunction()",
      "myFunction()",
      "run.myFunction()",
      "execute myFunction()",
    ],
    correctAnswer: "myFunction()",
  },
  {
    question: "How to write an IF statement in JavaScript?",
    answers: ["if i = 5 then", "if (i == 5)", "if i == 5 then", "if {i == 5}"],
    correctAnswer: "if (i == 5)",
  },
  {
    question: "How does a FOR loop start for a specific number of iterations?",
    answers: [
      "for (i = 0; i <= 5)",
      "for (i <= 5; i++)",
      "for (let i = 0; i <= 5; i++)",
      "for i = 1 to 5",
    ],
    correctAnswer: "for (let i = 0; i <= 5; i++)",
  },
  {
    question: "How do you write a single-line comment in JavaScript?",
    answers: [
      "<!-- This is a comment -->",
      "/* This is a comment */",
      "' This is a comment",
      "// This is a comment",
    ],
    correctAnswer: "// This is a comment",
  },
  {
    question: "What is the correct way to write a JavaScript array?",
    answers: [
      "const colors = 'red', 'green', 'blue'",
      "const colors = (1:'red', 2:'green')",
      "const colors = ['red', 'green', 'blue']",
      "const colors = {1: 'red', 2: 'green'}",
    ],
    correctAnswer: "const colors = ['red', 'green', 'blue']",
  },
  {
    question: "Which event occurs when the user clicks on an HTML element?",
    answers: ["onchange", "onclick", "onmouseclick", "onmouseover"],
    correctAnswer: "onclick",
  },
];

const headerSlogans = [
  "Test your limits, expand your mind.",
  "Where curiosity meets competition.",
  "Smart fun for curious minds.",
  "Challenge your brain, one question at a time.",
  "Think fast, learn faster.",
  "Outsmart your friends, anytime, anywhere.",
  "Play, learn, and top the leaderboard.",
  "Turn trivia into your superpower.",
  "The trivia game you can't put down.",
  "Challenge your friends, crown the champion.",
];

const footerSlogans = [
  "Tap. Think. Triumph.",
  "Quiz. Compete. Conquer.",
  "Know it all? Prove it.",
  "Ready, set, quiz!",
  "The ultimate test of wits.",
  "Your daily dose of trivia.",
  "Discover what you know, learn what you don't.",
  "Every question is a new adventure.",
  "Feed your curiosity.",
  "Think fast, learn faster.",
];

export { htmlQuiz, cssQuiz, jsQuiz, headerSlogans, footerSlogans };
