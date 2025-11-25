import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Clock, Award, Home, Info, BookOpen } from 'lucide-react';

// Challenge Data
const challengesData = [
  {
    id: 1,
    topic: "Pointer-to-Pointer",
    difficulty: "Medium",
    question: "Fix the pointer-to-pointer allocation issue:",
    brokenCode: `void allocate(int **ptr) {
  *ptr = malloc(sizeof(int));
  **ptr = 42;
}
int main() {
  int *p;
  allocate(&p);
  printf("%d", *p);
  return 0;
}`,
    hint: "Don't forget to include stdlib.h for malloc!",
    solution: "stdlib.h",
    points: 20
  },
  {
    id: 2,
    topic: "Function Pointers",
    difficulty: "Hard",
    question: "Fix the function pointer syntax error:",
    brokenCode: `int add(int a, int b) { return a + b; }
int main() {
  int *func(int, int) = &add;
  printf("%d", func(5, 3));
  return 0;
}`,
    hint: "Function pointer syntax: return_type (*name)(params)",
    solution: "(*func)",
    points: 30
  },
  {
    id: 3,
    topic: "Array-Pointer Equivalence",
    difficulty: "Easy",
    question: "Fix the array access issue:",
    brokenCode: `int main() {
  int arr[5] = {1,2,3,4,5};
  int *ptr = arr;
  printf("%d", ptr[5]);
  return 0;
}`,
    hint: "Array indices start at 0 and end at size-1",
    solution: "ptr[4]",
    points: 10
  },
  {
    id: 4,
    topic: "Structs with Pointers",
    difficulty: "Medium",
    question: "Fix the struct member access:",
    brokenCode: `struct Node {
  int data;
  struct Node *next;
};
int main() {
  struct Node *n = malloc(sizeof(struct Node));
  n.data = 10;
  return 0;
}`,
    hint: "Use -> operator for pointer-to-struct member access",
    solution: "->",
    points: 20
  },
  {
    id: 5,
    topic: "Const Correctness",
    difficulty: "Hard",
    question: "Fix the const violation:",
    brokenCode: `void print(const char *str) {
  str[0] = 'X';
  printf("%s", str);
}
int main() {
  print("Hello");
  return 0;
}`,
    hint: "Cannot modify data through a pointer-to-const",
    solution: "const",
    points: 30
  }
];

// Concept Learning Content
const conceptsData = [
  {
    id: 1,
    title: "Pointer-to-Pointer",
    explanation: "A pointer-to-pointer is a variable that stores the address of another pointer. It's declared using two asterisks (**). This allows you to modify the pointer itself, not just the data it points to.",
    whyTough: "Understanding multiple levels of indirection and memory addresses can be confusing. The syntax with multiple asterisks makes code harder to read.",
    codeExample: `int x = 10;
int *ptr = &x;        // pointer to int
int **pptr = &ptr;    // pointer to pointer

// Access value through double pointer
printf("%d", **pptr); // prints 10

// Modify pointer through double pointer
int y = 20;
*pptr = &y;           // Now ptr points to y`,
    mistakes: [
      "Forgetting to dereference twice to access the value",
      "Confusion between *ptr and **ptr",
      "Not allocating memory when passing to functions",
      "Dereferencing NULL pointers"
    ]
  },
  {
    id: 2,
    title: "Function Pointers",
    explanation: "Function pointers store the address of functions. They enable callbacks, dynamic dispatch, and implementing function tables. Syntax: return_type (*pointer_name)(parameter_types)",
    whyTough: "Complex syntax with parentheses placement. Easy to confuse with pointer-to-function-return-value. Type safety issues if signatures don't match.",
    codeExample: `// Function pointer declaration
int (*operation)(int, int);

// Functions to point to
int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }

// Assign and use
operation = &add;  // or just: operation = add;
int result = operation(5, 3);  // calls add()

operation = sub;
result = operation(5, 3);      // calls sub()`,
    mistakes: [
      "Wrong parentheses: int *func(int, int) vs int (*func)(int, int)",
      "Not matching function signature exactly",
      "Forgetting to check for NULL before calling",
      "Casting between incompatible function types"
    ]
  },
  {
    id: 3,
    title: "Array-Pointer Equivalence",
    explanation: "In C, array names decay to pointers to their first element in most contexts. arr[i] is equivalent to *(arr + i). This equivalence is powerful but can lead to confusion.",
    whyTough: "Arrays and pointers are not the same, despite similar behavior. sizeof() gives different results. Array names cannot be reassigned.",
    codeExample: `int arr[5] = {1, 2, 3, 4, 5};
int *ptr = arr;  // arr decays to pointer

// These are equivalent:
arr[2]      // 3
*(arr + 2)  // 3
ptr[2]      // 3
*(ptr + 2)  // 3

// But these differ:
sizeof(arr)  // 20 (5 * sizeof(int))
sizeof(ptr)  // 8 (size of pointer on 64-bit)`,
    mistakes: [
      "Thinking sizeof(array) == sizeof(pointer)",
      "Trying to reassign array names: arr = ptr; (invalid)",
      "Buffer overflows from incorrect pointer arithmetic",
      "Passing arrays to functions without size information"
    ]
  },
  {
    id: 4,
    title: "Structs with Pointers & Nested Structs",
    explanation: "Structs can contain pointers and other structs. Use . operator for direct access, -> for pointer access. Nested structs require careful memory management.",
    whyTough: "Mixing . and -> operators. Deep copying requires recursion. Memory leaks from forgotten free() calls. Alignment and padding complexities.",
    codeExample: `struct Node {
  int data;
  struct Node *next;
};

struct Person {
  char *name;
  struct Node *list;
};

// Usage
struct Person p;
p.name = malloc(20);          // Use .
strcpy(p.name, "Alice");

struct Person *ptr = &p;
ptr->name = malloc(20);       // Use ->
strcpy(ptr->name, "Bob");

// Nested struct access
ptr->list->data = 10;`,
    mistakes: [
      "Using . instead of -> for pointers (or vice versa)",
      "Not allocating memory for pointer members",
      "Shallow copying structs with pointer members",
      "Forgetting to free nested dynamically allocated memory"
    ]
  },
  {
    id: 5,
    title: "Const Correctness",
    explanation: "const keyword prevents modification of data. Position matters: 'const int *ptr' means data is const, 'int *const ptr' means pointer is const, 'const int *const ptr' means both are const.",
    whyTough: "Confusing pointer constness vs pointee constness. Different positions mean different things. Compiler errors can be cryptic. Cast-away-const is dangerous.",
    codeExample: `int x = 10, y = 20;

// Pointer to const int
const int *ptr1 = &x;
// *ptr1 = 5;     // ERROR: can't modify data
ptr1 = &y;        // OK: can change pointer

// Const pointer to int
int *const ptr2 = &x;
*ptr2 = 5;        // OK: can modify data
// ptr2 = &y;     // ERROR: can't change pointer

// Const pointer to const int
const int *const ptr3 = &x;
// *ptr3 = 5;     // ERROR
// ptr3 = &y;     // ERROR`,
    mistakes: [
      "Reading 'const int *' as 'constant pointer' (it's pointer-to-constant)",
      "Trying to pass non-const pointer to const-pointer parameter",
      "Casting away const to modify 'read-only' data",
      "Not making helper functions const-correct"
    ]
  }
];

// Main App Component
export default function NullVault() {
  const [currentPage, setCurrentPage] = useState('landing');
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-black text-green-400">
      <Header setCurrentPage={setCurrentPage} />
      <main className="pt-16">
        {currentPage === 'landing' && <LandingPage setCurrentPage={setCurrentPage} />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'info' && <InfoPage />}
        {currentPage === 'concepts' && <ConceptLearning />}
        {currentPage === 'challenge' && <CodingChallenge />}
      </main>
      <Footer />
    </div>
  );
}

// Header Component
function Header({ setCurrentPage }) {
  return (
    <header className="fixed top-0 w-full bg-black bg-opacity-80 backdrop-blur-sm border-b border-green-500 z-50">
      <nav className="container mx-auto px-4 py-4">
        <ul className="flex justify-center gap-8">
          {[
            { name: 'Home', page: 'landing', icon: Home },
            { name: 'About', page: 'about', icon: BookOpen },
            { name: 'Info', page: 'info', icon: Info }
          ].map(item => (
            <li key={item.page}>
              <button
                onClick={() => setCurrentPage(item.page)}
                className="flex items-center gap-2 text-green-400 hover:text-green-300 hover:scale-110 transition-all duration-300 font-mono text-lg"
              >
                <item.icon size={20} />
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

// Landing Page
function LandingPage({ setCurrentPage }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-8 animate-fade-in">
        <div className="space-y-4">
          <h1 className="text-7xl font-bold text-green-300 tracking-wider font-mono glow-text">
            NULL VAULT
          </h1>
          <h2 className="text-2xl text-green-400 font-mono">
            Master C Programming — The Hacker Way
          </h2>
          <p className="text-xl text-green-500 italic">
            Master the Tough Nuts
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center mt-12">
          <button
            onClick={() => setCurrentPage('concepts')}
            className="px-8 py-4 bg-green-600 hover:bg-green-500 text-black font-bold text-lg rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-green-500/50"
          >
            Concept Learning
          </button>
          <button
            onClick={() => setCurrentPage('challenge')}
            className="px-8 py-4 bg-green-600 hover:bg-green-500 text-black font-bold text-lg rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-green-500/50"
          >
            Coding Challenge Game
          </button>
        </div>
      </div>
    </div>
  );
}

// About Page
function AboutPage() {
  const features = [
    {
      title: "Concept Learning",
      description: "Master 5 tough C topics with detailed explanations, code examples, and common pitfalls to avoid."
    },
    {
      title: "Coding Challenge Game",
      description: "Debug broken C code in timed challenges. Reinforce learning through hands-on problem solving."
    },
    {
      title: "Real Code Examples",
      description: "Live code demonstrations showing common mistakes vs correct usage patterns."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <h1 className="text-5xl font-bold text-green-300 text-center mb-8 font-mono">About NULL VAULT</h1>
      
      <div className="bg-black bg-opacity-50 p-8 rounded-lg border border-green-500 mb-12">
        <p className="text-green-400 text-lg leading-relaxed font-mono">
          NULL VAULT is a hacker-styled C programming mastery platform that combines structured 
          conceptual learning with a gamified debugging challenge system. We focus on the toughest 
          concepts in C programming that often trip up even experienced developers. Our platform 
          provides clear explanations, practical examples, and hands-on challenges to help you 
          truly master these challenging topics.
        </p>
      </div>

      <h2 className="text-3xl font-bold text-green-300 text-center mb-8 font-mono">Features</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="bg-black bg-opacity-50 p-6 rounded-lg border border-green-500 hover:border-green-400 hover:scale-105 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-green-300 mb-4 font-mono">{feature.title}</h3>
            <p className="text-green-400 font-mono">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Info Page
function InfoPage() {
  const team = [
    { name: "THUSHAR SUVARNA", id: "NNM24CS273" },
    { name: "YASHWANTH K ACHARYA", id: "NNM24CS296" },
    { name: "TILVA FENIL", id: "NNM24CS275" },
    { name: "VANSH SHETTY", id: "NNM24CS286" }
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <h1 className="text-5xl font-bold text-green-300 text-center mb-12 font-mono">Team Info</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        {team.map((member, idx) => (
          <div
            key={idx}
            className="bg-black bg-opacity-50 p-8 rounded-lg border border-green-500 hover:border-green-400 hover:scale-105 transition-all duration-300 text-center"
          >
            <h3 className="text-2xl font-bold text-green-300 mb-2 font-mono">{member.name}</h3>
            <p className="text-green-400 text-lg font-mono">{member.id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Concept Learning Dashboard
function ConceptLearning() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-5xl font-bold text-green-300 text-center mb-12 font-mono">Concept Learning</h1>
      
      <div className="space-y-4">
        {conceptsData.map(concept => (
          <div
            key={concept.id}
            className="bg-black bg-opacity-50 border border-green-500 rounded-lg overflow-hidden"
          >
            <button
              onClick={() => setExpandedId(expandedId === concept.id ? null : concept.id)}
              className="w-full px-6 py-4 flex justify-between items-center hover:bg-green-900 hover:bg-opacity-20 transition-all"
            >
              <span className="text-2xl font-bold text-green-300 font-mono">{concept.title}</span>
              {expandedId === concept.id ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
            </button>
            
            {expandedId === concept.id && (
              <div className="px-6 py-4 space-y-6 border-t border-green-500">
                <div>
                  <h3 className="text-xl font-bold text-green-400 mb-2 font-mono">Explanation</h3>
                  <p className="text-green-300 leading-relaxed">{concept.explanation}</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-green-400 mb-2 font-mono">Why It's Tough</h3>
                  <p className="text-green-300 leading-relaxed">{concept.whyTough}</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-green-400 mb-2 font-mono">Code Example</h3>
                  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto border border-green-700">
                    <code className="text-green-400 text-sm">{concept.codeExample}</code>
                  </pre>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-green-400 mb-2 font-mono">Common Mistakes</h3>
                  <ul className="list-disc list-inside space-y-2">
                    {concept.mistakes.map((mistake, idx) => (
                      <li key={idx} className="text-green-300">{mistake}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Coding Challenge Game
function CodingChallenge() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameState, setGameState] = useState('playing'); // playing, finished
  const [showHint, setShowHint] = useState(false);
  const [startTime, setStartTime] = useState(Date.now());

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && gameState === 'playing') {
      handleSubmit();
    }
  }, [timeLeft, gameState]);

  const handleSubmit = () => {
    const challenge = challengesData[currentQuestion];
    const timeTaken = 60 - timeLeft;
    const speedBonus = Math.max(0, 10 - Math.floor(timeTaken / 6));
    
    if (userAnswer.toLowerCase().includes(challenge.solution.toLowerCase())) {
      setScore(prev => prev + challenge.points + speedBonus);
    }

    if (currentQuestion < challengesData.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setUserAnswer('');
      setTimeLeft(60);
      setShowHint(false);
      setStartTime(Date.now());
    } else {
      setGameState('finished');
    }
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setUserAnswer('');
    setScore(0);
    setTimeLeft(60);
    setGameState('playing');
    setShowHint(false);
    setStartTime(Date.now());
  };

  if (gameState === 'finished') {
    return (
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-black bg-opacity-50 p-12 rounded-lg border border-green-500 text-center space-y-6">
          <Award size={64} className="mx-auto text-green-400" />
          <h1 className="text-5xl font-bold text-green-300 font-mono">Challenge Complete!</h1>
          <p className="text-4xl text-green-400 font-mono">Final Score: {score}</p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={resetGame}
              className="px-8 py-3 bg-green-600 hover:bg-green-500 text-black font-bold rounded-lg transition-all"
            >
              Try Again
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-gray-600 hover:bg-gray-500 text-white font-bold rounded-lg transition-all"
            >
              Exit
            </button>
          </div>
        </div>
      </div>
    );
  }

  const challenge = challengesData[currentQuestion];

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-green-300 font-mono">
          Question {currentQuestion + 1} / {challengesData.length}
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-green-400">
            <Clock size={24} />
            <span className="text-2xl font-mono">{timeLeft}s</span>
          </div>
          <div className="text-2xl font-bold text-green-400 font-mono">
            Score: {score}
          </div>
        </div>
      </div>

      <div className="bg-black bg-opacity-50 p-6 rounded-lg border border-green-500 space-y-6">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-green-300 font-mono">{challenge.topic}</h2>
            <span className={`px-3 py-1 rounded font-mono ${
              challenge.difficulty === 'Easy' ? 'bg-green-700' :
              challenge.difficulty === 'Medium' ? 'bg-yellow-700' : 'bg-red-700'
            }`}>
              {challenge.difficulty}
            </span>
          </div>
          <p className="text-green-400 text-lg mb-4">{challenge.question}</p>
        </div>

        <div>
          <h3 className="text-xl font-bold text-green-400 mb-2 font-mono">Broken Code:</h3>
          <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto border border-green-700">
            <code className="text-green-400 text-sm">{challenge.brokenCode}</code>
          </pre>
        </div>

        <div>
          <label className="block text-green-400 font-mono mb-2">Your Fix:</label>
          <textarea
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            className="w-full bg-gray-900 text-green-400 border border-green-700 rounded-lg p-4 font-mono focus:outline-none focus:border-green-500"
            rows="4"
            placeholder="Enter your corrected code or describe the fix..."
          />
        </div>

        {showHint && (
          <div className="bg-yellow-900 bg-opacity-20 border border-yellow-600 rounded-lg p-4">
            <p className="text-yellow-400 font-mono">💡 Hint: {challenge.hint}</p>
          </div>
        )}

        <div className="flex gap-4">
          <button
            onClick={handleSubmit}
            className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-500 text-black font-bold rounded-lg transition-all"
          >
            Submit
          </button>
          <button
            onClick={() => setShowHint(true)}
            className="px-6 py-3 bg-yellow-600 hover:bg-yellow-500 text-black font-bold rounded-lg transition-all"
          >
            Hint
          </button>
        </div>
      </div>
    </div>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-black bg-opacity-80 border-t border-green-500 py-6 mt-12">
      <p className="text-center text-green-400 font-mono">
        © 2025 NULL VAULT. All rights reserved.
      </p>
    </footer>
  );
}

// CSS for glow effect
const style = document.createElement('style');
style.textContent = `
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fade-in 1s ease-out;
  }
  .glow-text {
    text-shadow: 0 0 10px #10b981, 0 0 20px #10b981, 0 0 30px #10b981;
  }
`;
document.head.appendChild(style);