// Percy Jackson Quiz Questions Database

export const quizQuestions = [
  // Characters
  {
    id: 1,
    category: "Character Knowledge",
    difficulty: "easy",
    question: "What is Percy Jackson's middle name?",
    options: ["Achilles", "Neptune", "Salvatore", "Chase"],
    correct: 2,
    explanation: "Percy's full name is Perseus Achilles Jackson, and his middle name is Achilles."
  },
  {
    id: 2,
    category: "Character Knowledge",
    difficulty: "easy",
    question: "Who is Percy Jackson's father?",
    options: ["Zeus", "Poseidon", "Hades", "Ares"],
    correct: 1,
    explanation: "Poseidon, the god of the sea, is Percy's father."
  },
  {
    id: 3,
    category: "Character Knowledge",
    difficulty: "medium",
    question: "What is Annabeth Chase's expertise?",
    options: ["Martial arts", "Archery", "Architecture and Strategy", "Healing"],
    correct: 2,
    explanation: "Annabeth is known for her strategic mind and architectural knowledge."
  },
  {
    id: 4,
    category: "Character Knowledge",
    difficulty: "medium",
    question: "What is Grover Underwood's species?",
    options: ["Satyr", "Centaur", "Nymph", "Dryad"],
    correct: 0,
    explanation: "Grover is a satyr, a creature that is half-human and half-goat."
  },
  {
    id: 5,
    category: "Character Knowledge",
    difficulty: "hard",
    question: "What is Thalia Grace's weapon of choice?",
    options: ["Sword", "Spear", "Bow and Arrow", "Shield"],
    correct: 2,
    explanation: "Thalia Grace wields an aegis shield and a bow."
  },

  // Plot & Story
  {
    id: 6,
    category: "Plot & Story Arcs",
    difficulty: "easy",
    question: "What is the name of the camp where demigods train?",
    options: ["Camp Jupiter", "Camp Half-Blood", "Camp Olympus", "Camp Tartarus"],
    correct: 1,
    explanation: "Camp Half-Blood is located in Long Island, New York."
  },
  {
    id: 7,
    category: "Plot & Story Arcs",
    difficulty: "medium",
    question: "In The Lightning Thief, who is accused of stealing Zeus's master bolt?",
    options: ["Percy Jackson", "Poseidon", "Hades", "Ares"],
    correct: 0,
    explanation: "Percy is blamed for stealing the master bolt, setting the whole adventure in motion."
  },
  {
    id: 8,
    category: "Plot & Story Arcs",
    difficulty: "hard",
    question: "What is the name of the final book in the original Percy Jackson series?",
    options: ["The Last Olympian", "The Blood of Olympus", "The Titan's Curse", "The Battle of the Labyrinth"],
    correct: 0,
    explanation: "The Last Olympian concludes the original Percy Jackson and the Olympians series."
  },

  // Mythology
  {
    id: 9,
    category: "Mythology & Gods",
    difficulty: "easy",
    question: "Who is the king of the gods?",
    options: ["Poseidon", "Zeus", "Hades", "Apollo"],
    correct: 1,
    explanation: "Zeus is the king of all gods and god of the sky and thunder."
  },
  {
    id: 10,
    category: "Mythology & Gods",
    difficulty: "medium",
    question: "What is the Underworld ruled by in Greek mythology?",
    options: ["Poseidon", "Hades", "Apollo", "Ares"],
    correct: 1,
    explanation: "Hades is the god of the Underworld and the dead."
  },

  // Camp Half-Blood
  {
    id: 11,
    category: "Camp Half-Blood",
    difficulty: "easy",
    question: "What activity do campers participate in at Camp Half-Blood to honor their parents?",
    options: ["Games", "Capture the Flag", "Singalongs", "Sword Training"],
    correct: 1,
    explanation: "Capture the Flag is a major tradition where campers compete in teams."
  },
  {
    id: 12,
    category: "Camp Half-Blood",
    difficulty: "medium",
    question: "Who is the director of Camp Half-Blood?",
    options: ["Chiron", "Dionysus", "Mr. D", "Grover"],
    correct: 0,
    explanation: "Chiron is the centaur director of Camp Half-Blood, also known as Mr. D's assistant."
  },

  // Monsters & Creatures
  {
    id: 13,
    category: "Monsters & Creatures",
    difficulty: "easy",
    question: "What is the name of the three-headed dog that guards the gates?",
    options: ["Cerberus", "Typhon", "Hydra", "Chimera"],
    correct: 0,
    explanation: "Cerberus is the famous three-headed dog that guards the entrance to the Underworld."
  },
  {
    id: 14,
    category: "Monsters & Creatures",
    difficulty: "medium",
    question: "What type of creature is a Cyclops?",
    options: ["A one-eyed giant", "A fire demon", "A water nymph", "A shape-shifter"],
    correct: 0,
    explanation: "Cyclopes are giant creatures with a single eye in the center of their forehead."
  },

  // Quotes
  {
    id: 15,
    category: "Quotes & Memorable Moments",
    difficulty: "hard",
    question: "Who says 'Humans see what they want to see'?",
    options: ["Annabeth", "Percy", "Grover", "Chiron"],
    correct: 1,
    explanation: "This is a memorable quote from Percy Jackson about perception and reality."
  }
];

export const getQuestionsByCategory = (category) => {
  return quizQuestions.filter(q => q.category === category);
};

export const getQuestionsByDifficulty = (difficulty) => {
  return quizQuestions.filter(q => q.difficulty === difficulty);
};

export const getRandomQuestions = (count = 10) => {
  const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const calculateScore = (answers) => {
  let correct = 0;
  answers.forEach(answer => {
    const question = quizQuestions.find(q => q.id === answer.questionId);
    if (question && question.correct === answer.selectedOption) {
      correct++;
    }
  });
  return (correct / answers.length) * 100;
};