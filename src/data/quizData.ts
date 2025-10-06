export interface Question {
  id: string;
  subject: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}

export const quizQuestions: Question[] = [
  // MATH QUESTIONS
  {
    id: 'math1',
    subject: 'Math',
    question: 'What is the value of x in the equation: 2x + 5 = 15?',
    options: ['3', '5', '10', '7.5'],
    correctAnswer: 1,
    explanation: 'Subtract 5 from both sides: 2x = 10, then divide by 2: x = 5',
    difficulty: 'easy',
    points: 10,
  },
  {
    id: 'math2',
    subject: 'Math',
    question: 'What is the area of a circle with radius 4?',
    options: ['12.56', '50.24', '25.12', '16π'],
    correctAnswer: 3,
    explanation: 'Area = πr². With r=4: Area = π(4²) = 16π ≈ 50.24',
    difficulty: 'medium',
    points: 15,
  },
  {
    id: 'math3',
    subject: 'Math',
    question: 'Solve: √(64) + 3² = ?',
    options: ['17', '15', '13', '19'],
    correctAnswer: 0,
    explanation: '√64 = 8, and 3² = 9. Therefore 8 + 9 = 17',
    difficulty: 'easy',
    points: 10,
  },
  {
    id: 'math4',
    subject: 'Math',
    question: 'What is the slope of the line y = 3x - 2?',
    options: ['3', '-2', '2', '1/3'],
    correctAnswer: 0,
    explanation: 'In the equation y = mx + b, m is the slope. Here m = 3',
    difficulty: 'medium',
    points: 15,
  },
  {
    id: 'math5',
    subject: 'Math',
    question: 'If a triangle has angles 60° and 80°, what is the third angle?',
    options: ['40°', '50°', '30°', '20°'],
    correctAnswer: 0,
    explanation: 'Sum of angles in a triangle = 180°. So 180° - 60° - 80° = 40°',
    difficulty: 'easy',
    points: 10,
  },

  // SCIENCE QUESTIONS
  {
    id: 'sci1',
    subject: 'Science',
    question: 'What is the chemical formula for water?',
    options: ['H2O', 'CO2', 'O2', 'H2O2'],
    correctAnswer: 0,
    explanation: 'Water consists of 2 hydrogen atoms and 1 oxygen atom: H2O',
    difficulty: 'easy',
    points: 10,
  },
  {
    id: 'sci2',
    subject: 'Science',
    question: 'What is the speed of light in vacuum?',
    options: ['300,000 km/s', '150,000 km/s', '450,000 km/s', '200,000 km/s'],
    correctAnswer: 0,
    explanation: 'Light travels at approximately 300,000 kilometers per second in vacuum',
    difficulty: 'medium',
    points: 15,
  },
  {
    id: 'sci3',
    subject: 'Science',
    question: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correctAnswer: 1,
    explanation: 'Mars appears red due to iron oxide (rust) on its surface',
    difficulty: 'easy',
    points: 10,
  },
  {
    id: 'sci4',
    subject: 'Science',
    question: 'What is the powerhouse of the cell?',
    options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Chloroplast'],
    correctAnswer: 2,
    explanation: 'Mitochondria generate energy (ATP) for the cell',
    difficulty: 'easy',
    points: 10,
  },
  {
    id: 'sci5',
    subject: 'Science',
    question: 'What is the freezing point of water in Celsius?',
    options: ['0°C', '32°C', '-10°C', '100°C'],
    correctAnswer: 0,
    explanation: 'Water freezes at 0°C (32°F) under standard atmospheric pressure',
    difficulty: 'easy',
    points: 10,
  },

  // HISTORY QUESTIONS
  {
    id: 'hist1',
    subject: 'History',
    question: 'In which year did World War II end?',
    options: ['1943', '1944', '1945', '1946'],
    correctAnswer: 2,
    explanation: 'World War II officially ended in 1945 with Japan\'s surrender',
    difficulty: 'easy',
    points: 10,
  },
  {
    id: 'hist2',
    subject: 'History',
    question: 'Who was the first President of the United States?',
    options: ['Thomas Jefferson', 'George Washington', 'Abraham Lincoln', 'John Adams'],
    correctAnswer: 1,
    explanation: 'George Washington served as the first U.S. President from 1789-1797',
    difficulty: 'easy',
    points: 10,
  },
  {
    id: 'hist3',
    subject: 'History',
    question: 'Which ancient wonder is still standing today?',
    options: ['Hanging Gardens', 'Colossus of Rhodes', 'Great Pyramid of Giza', 'Lighthouse'],
    correctAnswer: 2,
    explanation: 'The Great Pyramid of Giza is the only ancient wonder still standing',
    difficulty: 'medium',
    points: 15,
  },

  // ENGLISH QUESTIONS
  {
    id: 'eng1',
    subject: 'English',
    question: 'Which of these is a proper noun?',
    options: ['city', 'London', 'building', 'river'],
    correctAnswer: 1,
    explanation: 'London is a proper noun (specific place name), others are common nouns',
    difficulty: 'easy',
    points: 10,
  },
  {
    id: 'eng2',
    subject: 'English',
    question: 'What is the plural of "child"?',
    options: ['childs', 'childes', 'children', 'child'],
    correctAnswer: 2,
    explanation: 'Child is an irregular noun; its plural form is children',
    difficulty: 'easy',
    points: 10,
  },
  {
    id: 'eng3',
    subject: 'English',
    question: 'Which word is a synonym for "happy"?',
    options: ['sad', 'joyful', 'angry', 'tired'],
    correctAnswer: 1,
    explanation: 'Joyful means the same as happy; both express positive emotions',
    difficulty: 'easy',
    points: 10,
  },
];

export const subjects = ['All', 'Math', 'Science', 'History', 'English'];
