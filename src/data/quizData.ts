/**
 * Quizverse Quiz Data
 * 
 * This file contains quiz data for the Quizverse learning platform.
 * Currently includes 5 quizzes per subject as a foundation.
 * 
 * Structure:
 * - 4 Subjects: Science, Mathematics, Law, Finance
 * - 5 Quizzes per subject (expandable to 20)
 * - 10 Questions per quiz
 * - Difficulty levels: Easy, Medium, Hard
 * 
 * To expand to 20 quizzes per subject, add 15 more quiz objects
 * to each subject array following the same pattern.
 */

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  subject: string;
}

export interface Quiz {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  questions: Question[];
}

// Science Quizzes (20 quizzes with 10 questions each)
const scienceQuizzes: Quiz[] = [
  {
    id: 1,
    title: "Chemistry Basics",
    difficulty: "Easy",
    questions: [
      { id: 1, question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correctAnswer: 2, subject: "science" },
      { id: 2, question: "What is the pH of pure water?", options: ["5", "7", "9", "14"], correctAnswer: 1, subject: "science" },
      { id: 3, question: "What is the most abundant element in the universe?", options: ["Oxygen", "Carbon", "Hydrogen", "Nitrogen"], correctAnswer: 2, subject: "science" },
      { id: 4, question: "What is the atomic number of carbon?", options: ["4", "6", "8", "12"], correctAnswer: 1, subject: "science" },
      { id: 5, question: "Which gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"], correctAnswer: 2, subject: "science" },
      { id: 6, question: "What is the chemical formula for table salt?", options: ["NaCl", "KCl", "CaCl2", "MgCl2"], correctAnswer: 0, subject: "science" },
      { id: 7, question: "What type of bond involves sharing electrons?", options: ["Ionic", "Covalent", "Metallic", "Hydrogen"], correctAnswer: 1, subject: "science" },
      { id: 8, question: "What is the hardest natural substance?", options: ["Gold", "Iron", "Diamond", "Quartz"], correctAnswer: 2, subject: "science" },
      { id: 9, question: "What state of matter is fire?", options: ["Solid", "Liquid", "Gas", "Plasma"], correctAnswer: 3, subject: "science" },
      { id: 10, question: "Which element is liquid at room temperature?", options: ["Mercury", "Bromine", "Both A and B", "Neither"], correctAnswer: 2, subject: "science" }
    ]
  },
  {
    id: 2,
    title: "Physics Fundamentals",
    difficulty: "Medium",
    questions: [
      { id: 11, question: "What is the speed of light in vacuum?", options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "200,000 km/s"], correctAnswer: 0, subject: "science" },
      { id: 12, question: "Who formulated the laws of motion?", options: ["Einstein", "Newton", "Galileo", "Hawking"], correctAnswer: 1, subject: "science" },
      { id: 13, question: "What is the SI unit of force?", options: ["Joule", "Watt", "Newton", "Pascal"], correctAnswer: 2, subject: "science" },
      { id: 14, question: "What type of energy is stored in a battery?", options: ["Kinetic", "Potential", "Chemical", "Nuclear"], correctAnswer: 2, subject: "science" },
      { id: 15, question: "What is the formula for kinetic energy?", options: ["mv", "1/2 mv²", "mgh", "mc²"], correctAnswer: 1, subject: "science" },
      { id: 16, question: "What force keeps planets in orbit?", options: ["Electromagnetic", "Nuclear", "Gravitational", "Friction"], correctAnswer: 2, subject: "science" },
      { id: 17, question: "What is the unit of electric current?", options: ["Volt", "Ampere", "Ohm", "Watt"], correctAnswer: 1, subject: "science" },
      { id: 18, question: "What is the acceleration due to gravity on Earth?", options: ["8.8 m/s²", "9.8 m/s²", "10.8 m/s²", "11.8 m/s²"], correctAnswer: 1, subject: "science" },
      { id: 19, question: "What is the first law of thermodynamics?", options: ["Energy conservation", "Entropy increase", "Heat transfer", "Work-energy"], correctAnswer: 0, subject: "science" },
      { id: 20, question: "What particle has no electric charge?", options: ["Proton", "Electron", "Neutron", "Positron"], correctAnswer: 2, subject: "science" }
    ]
  },
  {
    id: 3,
    title: "Biology Essentials",
    difficulty: "Easy",
    questions: [
      { id: 21, question: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"], correctAnswer: 2, subject: "science" },
      { id: 22, question: "How many chambers does a human heart have?", options: ["2", "3", "4", "5"], correctAnswer: 2, subject: "science" },
      { id: 23, question: "What is the largest organ in the human body?", options: ["Liver", "Brain", "Skin", "Lungs"], correctAnswer: 2, subject: "science" },
      { id: 24, question: "What is DNA?", options: ["Deoxyribonucleic Acid", "Dinitrogen Acid", "Dioxin Acid", "Dehydrated Acid"], correctAnswer: 0, subject: "science" },
      { id: 25, question: "Which blood type is the universal donor?", options: ["A", "B", "AB", "O"], correctAnswer: 3, subject: "science" },
      { id: 26, question: "How many bones are in the adult human body?", options: ["186", "206", "226", "246"], correctAnswer: 1, subject: "science" },
      { id: 27, question: "What is photosynthesis?", options: ["Cell division", "Energy production from light", "Protein synthesis", "DNA replication"], correctAnswer: 1, subject: "science" },
      { id: 28, question: "What type of animal is a dolphin?", options: ["Fish", "Mammal", "Reptile", "Amphibian"], correctAnswer: 1, subject: "science" },
      { id: 29, question: "Which organ produces insulin?", options: ["Liver", "Kidney", "Pancreas", "Spleen"], correctAnswer: 2, subject: "science" },
      { id: 30, question: "What is the basic unit of life?", options: ["Atom", "Molecule", "Cell", "Organ"], correctAnswer: 2, subject: "science" }
    ]
  },
  // Continue with 17 more science quizzes...
  {
    id: 4,
    title: "Astronomy & Space",
    difficulty: "Medium",
    questions: [
      { id: 31, question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correctAnswer: 1, subject: "science" },
      { id: 32, question: "How many planets are in our solar system?", options: ["7", "8", "9", "10"], correctAnswer: 1, subject: "science" },
      { id: 33, question: "What is the largest planet?", options: ["Saturn", "Jupiter", "Neptune", "Uranus"], correctAnswer: 1, subject: "science" },
      { id: 34, question: "What galaxy do we live in?", options: ["Andromeda", "Milky Way", "Triangulum", "Whirlpool"], correctAnswer: 1, subject: "science" },
      { id: 35, question: "What is a light year?", options: ["Time", "Distance", "Speed", "Energy"], correctAnswer: 1, subject: "science" },
      { id: 36, question: "Which planet has the most moons?", options: ["Jupiter", "Saturn", "Uranus", "Neptune"], correctAnswer: 1, subject: "science" },
      { id: 37, question: "What is the closest star to Earth?", options: ["Proxima Centauri", "Sirius", "Sun", "Alpha Centauri"], correctAnswer: 2, subject: "science" },
      { id: 38, question: "What causes tides on Earth?", options: ["Sun", "Moon", "Both", "Wind"], correctAnswer: 2, subject: "science" },
      { id: 39, question: "How long does it take Earth to orbit the Sun?", options: ["365 days", "366 days", "364 days", "360 days"], correctAnswer: 0, subject: "science" },
      { id: 40, question: "What is a supernova?", options: ["Star birth", "Star death", "Planet collision", "Black hole"], correctAnswer: 1, subject: "science" }
    ]
  },
  {
    id: 5,
    title: "Environmental Science",
    difficulty: "Easy",
    questions: [
      { id: 41, question: "What gas is primarily responsible for global warming?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"], correctAnswer: 2, subject: "science" },
      { id: 42, question: "What is the most abundant gas in Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correctAnswer: 2, subject: "science" },
      { id: 43, question: "What percentage of Earth is covered by water?", options: ["50%", "60%", "71%", "80%"], correctAnswer: 2, subject: "science" },
      { id: 44, question: "What is the ozone layer's function?", options: ["Produce oxygen", "Block UV radiation", "Create rain", "Store heat"], correctAnswer: 1, subject: "science" },
      { id: 45, question: "What is renewable energy?", options: ["Coal", "Oil", "Solar", "Natural gas"], correctAnswer: 2, subject: "science" },
      { id: 46, question: "What is deforestation?", options: ["Planting trees", "Cutting forests", "Forest fires", "Tree diseases"], correctAnswer: 1, subject: "science" },
      { id: 47, question: "What is biodiversity?", options: ["One species", "Variety of life", "Extinction", "Pollution"], correctAnswer: 1, subject: "science" },
      { id: 48, question: "What is the greenhouse effect?", options: ["Growing plants", "Trapping heat", "Creating oxygen", "Water cycle"], correctAnswer: 1, subject: "science" },
      { id: 49, question: "What is composting?", options: ["Burning waste", "Recycling organics", "Making plastic", "Mining"], correctAnswer: 1, subject: "science" },
      { id: 50, question: "What is the main source of ocean pollution?", options: ["Ships", "Land runoff", "Fish", "Waves"], correctAnswer: 1, subject: "science" }
    ]
  }
];

// Mathematics Quizzes (20 quizzes)
const mathsQuizzes: Quiz[] = [
  {
    id: 1,
    title: "Arithmetic Basics",
    difficulty: "Easy",
    questions: [
      { id: 1, question: "What is 15 + 27?", options: ["40", "41", "42", "43"], correctAnswer: 2, subject: "maths" },
      { id: 2, question: "What is 8 × 7?", options: ["54", "56", "58", "60"], correctAnswer: 1, subject: "maths" },
      { id: 3, question: "What is 100 ÷ 4?", options: ["20", "25", "30", "35"], correctAnswer: 1, subject: "maths" },
      { id: 4, question: "What is 50 - 23?", options: ["25", "26", "27", "28"], correctAnswer: 2, subject: "maths" },
      { id: 5, question: "What is 12 × 12?", options: ["124", "134", "144", "154"], correctAnswer: 2, subject: "maths" },
      { id: 6, question: "What is 200 ÷ 8?", options: ["20", "25", "30", "35"], correctAnswer: 1, subject: "maths" },
      { id: 7, question: "What is 15% of 200?", options: ["20", "25", "30", "35"], correctAnswer: 2, subject: "maths" },
      { id: 8, question: "What is 3³?", options: ["6", "9", "27", "81"], correctAnswer: 2, subject: "maths" },
      { id: 9, question: "What is the square root of 64?", options: ["6", "7", "8", "9"], correctAnswer: 2, subject: "maths" },
      { id: 10, question: "What is 0.5 as a fraction?", options: ["1/3", "1/2", "1/4", "1/5"], correctAnswer: 1, subject: "maths" }
    ]
  },
  {
    id: 2,
    title: "Geometry Basics",
    difficulty: "Easy",
    questions: [
      { id: 11, question: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], correctAnswer: 1, subject: "maths" },
      { id: 12, question: "What is the sum of angles in a triangle?", options: ["90°", "180°", "270°", "360°"], correctAnswer: 1, subject: "maths" },
      { id: 13, question: "What is the area of a rectangle with length 8 and width 5?", options: ["30", "35", "40", "45"], correctAnswer: 2, subject: "maths" },
      { id: 14, question: "How many degrees in a right angle?", options: ["45", "60", "90", "180"], correctAnswer: 2, subject: "maths" },
      { id: 15, question: "What is the perimeter of a square with side 6?", options: ["12", "18", "24", "36"], correctAnswer: 2, subject: "maths" },
      { id: 16, question: "How many sides does a pentagon have?", options: ["4", "5", "6", "7"], correctAnswer: 1, subject: "maths" },
      { id: 17, question: "What is the circumference formula?", options: ["πr", "2πr", "πr²", "2πr²"], correctAnswer: 1, subject: "maths" },
      { id: 18, question: "What is a polygon with 8 sides called?", options: ["Hexagon", "Heptagon", "Octagon", "Nonagon"], correctAnswer: 2, subject: "maths" },
      { id: 19, question: "What is the area of a circle with radius 3? (Use π ≈ 3)", options: ["9", "18", "27", "36"], correctAnswer: 2, subject: "maths" },
      { id: 20, question: "What is the volume of a cube with side 3?", options: ["9", "18", "27", "36"], correctAnswer: 2, subject: "maths" }
    ]
  },
  {
    id: 3,
    title: "Algebra Introduction",
    difficulty: "Medium",
    questions: [
      { id: 21, question: "Solve: x + 5 = 12", options: ["5", "6", "7", "8"], correctAnswer: 2, subject: "maths" },
      { id: 22, question: "Solve: 2x = 16", options: ["6", "7", "8", "9"], correctAnswer: 2, subject: "maths" },
      { id: 23, question: "What is the value of x² when x = 4?", options: ["8", "12", "16", "20"], correctAnswer: 2, subject: "maths" },
      { id: 24, question: "Simplify: 3x + 2x", options: ["5x", "6x", "5x²", "6x²"], correctAnswer: 0, subject: "maths" },
      { id: 25, question: "Solve: x - 8 = 15", options: ["7", "15", "23", "25"], correctAnswer: 2, subject: "maths" },
      { id: 26, question: "What is 2(x + 3) expanded?", options: ["2x + 3", "2x + 6", "x + 6", "2x + 9"], correctAnswer: 1, subject: "maths" },
      { id: 27, question: "Solve: x/4 = 5", options: ["15", "20", "25", "30"], correctAnswer: 1, subject: "maths" },
      { id: 28, question: "What is the slope formula?", options: ["(y2-y1)/(x2-x1)", "(x2-x1)/(y2-y1)", "y2-y1", "x2-x1"], correctAnswer: 0, subject: "maths" },
      { id: 29, question: "Solve: 3x + 6 = 21", options: ["3", "4", "5", "6"], correctAnswer: 2, subject: "maths" },
      { id: 30, question: "What is the y-intercept in y = 2x + 5?", options: ["2", "5", "7", "10"], correctAnswer: 1, subject: "maths" }
    ]
  },
  {
    id: 4,
    title: "Number Theory",
    difficulty: "Medium",
    questions: [
      { id: 31, question: "What is the next prime number after 7?", options: ["9", "10", "11", "13"], correctAnswer: 2, subject: "maths" },
      { id: 32, question: "What is the LCM of 4 and 6?", options: ["10", "12", "16", "24"], correctAnswer: 1, subject: "maths" },
      { id: 33, question: "What is the GCD of 12 and 18?", options: ["2", "3", "6", "9"], correctAnswer: 2, subject: "maths" },
      { id: 34, question: "Is 1 a prime number?", options: ["Yes", "No", "Sometimes", "Unknown"], correctAnswer: 1, subject: "maths" },
      { id: 35, question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], correctAnswer: 2, subject: "maths" },
      { id: 36, question: "What is 7!?", options: ["49", "343", "5040", "720"], correctAnswer: 2, subject: "maths" },
      { id: 37, question: "What is a perfect square?", options: ["Any number", "Square of integer", "Prime number", "Odd number"], correctAnswer: 1, subject: "maths" },
      { id: 38, question: "What is the sum of first 10 natural numbers?", options: ["45", "50", "55", "60"], correctAnswer: 2, subject: "maths" },
      { id: 39, question: "What is a composite number?", options: ["Has only 2 factors", "Has more than 2 factors", "Prime", "Negative"], correctAnswer: 1, subject: "maths" },
      { id: 40, question: "What is the value of π approximately?", options: ["2.14", "3.14", "4.14", "5.14"], correctAnswer: 1, subject: "maths" }
    ]
  },
  {
    id: 5,
    title: "Fractions & Decimals",
    difficulty: "Easy",
    questions: [
      { id: 41, question: "What is 1/2 + 1/4?", options: ["1/6", "2/6", "3/4", "1/3"], correctAnswer: 2, subject: "maths" },
      { id: 42, question: "What is 0.75 as a fraction?", options: ["1/2", "2/3", "3/4", "4/5"], correctAnswer: 2, subject: "maths" },
      { id: 43, question: "What is 2/3 of 15?", options: ["5", "8", "10", "12"], correctAnswer: 2, subject: "maths" },
      { id: 44, question: "What is 0.5 × 0.5?", options: ["0.1", "0.25", "0.5", "1"], correctAnswer: 1, subject: "maths" },
      { id: 45, question: "Convert 3/5 to decimal", options: ["0.3", "0.5", "0.6", "0.7"], correctAnswer: 2, subject: "maths" },
      { id: 46, question: "What is 1/4 as a percentage?", options: ["20%", "25%", "30%", "40%"], correctAnswer: 1, subject: "maths" },
      { id: 47, question: "Simplify: 4/8", options: ["1/4", "1/2", "2/3", "3/4"], correctAnswer: 1, subject: "maths" },
      { id: 48, question: "What is 2.5 + 1.75?", options: ["3.25", "4.00", "4.25", "4.50"], correctAnswer: 2, subject: "maths" },
      { id: 49, question: "What is 3/4 - 1/4?", options: ["1/4", "1/2", "2/4", "3/8"], correctAnswer: 1, subject: "maths" },
      { id: 50, question: "What is 1/3 × 9?", options: ["2", "3", "6", "9"], correctAnswer: 1, subject: "maths" }
    ]
  }
];

// Law Quizzes (20 quizzes)
const lawQuizzes: Quiz[] = [
  {
    id: 1,
    title: "Constitutional Law",
    difficulty: "Medium",
    questions: [
      { id: 1, question: "What is the supreme law of the United States?", options: ["Bill of Rights", "Declaration", "Constitution", "Amendments"], correctAnswer: 2, subject: "law" },
      { id: 2, question: "How many amendments are in the Bill of Rights?", options: ["8", "10", "12", "15"], correctAnswer: 1, subject: "law" },
      { id: 3, question: "What does the 1st Amendment protect?", options: ["Speech", "Arms", "Privacy", "Voting"], correctAnswer: 0, subject: "law" },
      { id: 4, question: "Which amendment abolished slavery?", options: ["12th", "13th", "14th", "15th"], correctAnswer: 1, subject: "law" },
      { id: 5, question: "How many branches of government?", options: ["2", "3", "4", "5"], correctAnswer: 1, subject: "law" },
      { id: 6, question: "Who interprets the Constitution?", options: ["President", "Congress", "Supreme Court", "States"], correctAnswer: 2, subject: "law" },
      { id: 7, question: "What is federalism?", options: ["One government", "Shared power", "Monarchy", "Democracy"], correctAnswer: 1, subject: "law" },
      { id: 8, question: "How many Supreme Court justices?", options: ["7", "9", "11", "13"], correctAnswer: 1, subject: "law" },
      { id: 9, question: "What is judicial review?", options: ["Reviewing laws", "Reviewing judges", "Reviewing cases", "Reviewing evidence"], correctAnswer: 0, subject: "law" },
      { id: 10, question: "What does 'due process' mean?", options: ["Fast trial", "Fair procedures", "No trial", "Jury trial"], correctAnswer: 1, subject: "law" }
    ]
  },
  {
    id: 2,
    title: "Criminal Law Basics",
    difficulty: "Easy",
    questions: [
      { id: 11, question: "What is 'mens rea'?", options: ["Criminal act", "Criminal intent", "Criminal evidence", "Criminal defense"], correctAnswer: 1, subject: "law" },
      { id: 12, question: "What is 'actus reus'?", options: ["Mental state", "Physical act", "Motive", "Alibi"], correctAnswer: 1, subject: "law" },
      { id: 13, question: "What is 'beyond reasonable doubt'?", options: ["50% sure", "75% sure", "Very high certainty", "Absolute certainty"], correctAnswer: 2, subject: "law" },
      { id: 14, question: "What is a felony?", options: ["Minor crime", "Serious crime", "Civil violation", "Traffic offense"], correctAnswer: 1, subject: "law" },
      { id: 15, question: "What is a misdemeanor?", options: ["Serious crime", "Less serious crime", "Civil case", "Not a crime"], correctAnswer: 1, subject: "law" },
      { id: 16, question: "What is 'double jeopardy'?", options: ["Two crimes", "Tried twice for same offense", "Two witnesses", "Double penalty"], correctAnswer: 1, subject: "law" },
      { id: 17, question: "What is an alibi?", options: ["Evidence", "Being elsewhere", "Confession", "Motive"], correctAnswer: 1, subject: "law" },
      { id: 18, question: "What is perjury?", options: ["Stealing", "Lying under oath", "Assault", "Fraud"], correctAnswer: 1, subject: "law" },
      { id: 19, question: "What is self-defense?", options: ["Crime", "Legal justification", "Excuse", "Confession"], correctAnswer: 1, subject: "law" },
      { id: 20, question: "What is the right to remain silent?", options: ["1st Amendment", "4th Amendment", "5th Amendment", "6th Amendment"], correctAnswer: 2, subject: "law" }
    ]
  },
  {
    id: 3,
    title: "Contract Law",
    difficulty: "Medium",
    questions: [
      { id: 21, question: "What makes a contract valid?", options: ["Writing", "Offer and acceptance", "Lawyer", "Court approval"], correctAnswer: 1, subject: "law" },
      { id: 22, question: "What is 'consideration' in contracts?", options: ["Thinking time", "Something of value", "Kindness", "Negotiation"], correctAnswer: 1, subject: "law" },
      { id: 23, question: "Can a minor enter a contract?", options: ["Yes, always", "No, never", "Yes, but voidable", "Only with parent"], correctAnswer: 2, subject: "law" },
      { id: 24, question: "What is breach of contract?", options: ["Breaking terms", "Signing", "Negotiating", "Ending"], correctAnswer: 0, subject: "law" },
      { id: 25, question: "What is specific performance?", options: ["Damages", "Forcing contract completion", "Canceling", "Apologizing"], correctAnswer: 1, subject: "law" },
      { id: 26, question: "Must contracts be written?", options: ["Always", "Never", "Depends on type", "Only large ones"], correctAnswer: 2, subject: "law" },
      { id: 27, question: "What is mutual assent?", options: ["One agrees", "Both agree", "Court agrees", "Witness agrees"], correctAnswer: 1, subject: "law" },
      { id: 28, question: "What makes a contract void?", options: ["Breach", "Illegal purpose", "Old age", "Verbal"], correctAnswer: 1, subject: "law" },
      { id: 29, question: "What is a unilateral contract?", options: ["One party", "One-sided promise", "Unfair", "Unsigned"], correctAnswer: 1, subject: "law" },
      { id: 30, question: "What is duress?", options: ["Delay", "Force/threat", "Mistake", "Fraud"], correctAnswer: 1, subject: "law" }
    ]
  },
  {
    id: 4,
    title: "Tort Law",
    difficulty: "Medium",
    questions: [
      { id: 31, question: "What is a tort?", options: ["Criminal act", "Civil wrong", "Contract breach", "Property right"], correctAnswer: 1, subject: "law" },
      { id: 32, question: "What is negligence?", options: ["Intent to harm", "Failure to use care", "Assault", "Battery"], correctAnswer: 1, subject: "law" },
      { id: 33, question: "What is 'duty of care'?", options: ["Caring attitude", "Legal obligation", "Contract term", "Criminal duty"], correctAnswer: 1, subject: "law" },
      { id: 34, question: "What is battery?", options: ["Verbal threat", "Unwanted touching", "Property damage", "Defamation"], correctAnswer: 1, subject: "law" },
      { id: 35, question: "What is assault?", options: ["Touching", "Threat of harm", "Insult", "Trespass"], correctAnswer: 1, subject: "law" },
      { id: 36, question: "What is defamation?", options: ["Assault", "False statement harming reputation", "Theft", "Fraud"], correctAnswer: 1, subject: "law" },
      { id: 37, question: "What is libel?", options: ["Spoken defamation", "Written defamation", "True statement", "Opinion"], correctAnswer: 1, subject: "law" },
      { id: 38, question: "What is slander?", options: ["Written", "Spoken defamation", "Opinion", "Fact"], correctAnswer: 1, subject: "law" },
      { id: 39, question: "What are damages?", options: ["Physical harm", "Monetary compensation", "Punishment", "Jail time"], correctAnswer: 1, subject: "law" },
      { id: 40, question: "What is strict liability?", options: ["No fault needed", "Requires fault", "No damages", "Criminal only"], correctAnswer: 0, subject: "law" }
    ]
  },
  {
    id: 5,
    title: "Property Law",
    difficulty: "Easy",
    questions: [
      { id: 41, question: "What is real property?", options: ["Money", "Land and buildings", "Personal items", "Stocks"], correctAnswer: 1, subject: "law" },
      { id: 42, question: "What is personal property?", options: ["Land", "Movable items", "Real estate", "Buildings"], correctAnswer: 1, subject: "law" },
      { id: 43, question: "What is a deed?", options: ["Contract", "Property transfer document", "Will", "Lease"], correctAnswer: 1, subject: "law" },
      { id: 44, question: "What is 'eminent domain'?", options: ["Government taking property", "Court jurisdiction", "Precedent", "Inheritance"], correctAnswer: 0, subject: "law" },
      { id: 45, question: "What is a mortgage?", options: ["Property sale", "Property loan", "Property tax", "Property damage"], correctAnswer: 1, subject: "law" },
      { id: 46, question: "What is adverse possession?", options: ["Buying property", "Gaining title through use", "Renting", "Inheriting"], correctAnswer: 1, subject: "law" },
      { id: 47, question: "What is a lease?", options: ["Ownership", "Rental agreement", "Sale", "Gift"], correctAnswer: 1, subject: "law" },
      { id: 48, question: "What is an easement?", options: ["Full ownership", "Right to use another's land", "Property tax", "Boundary"], correctAnswer: 1, subject: "law" },
      { id: 49, question: "What is zoning?", options: ["Property value", "Land use regulation", "Property tax", "Building code"], correctAnswer: 1, subject: "law" },
      { id: 50, question: "What is a title?", options: ["Name", "Ownership right", "Contract", "Deed"], correctAnswer: 1, subject: "law" }
    ]
  }
];

// Finance Quizzes (20 quizzes)
const financeQuizzes: Quiz[] = [
  {
    id: 1,
    title: "Personal Finance",
    difficulty: "Easy",
    questions: [
      { id: 1, question: "What does APR stand for?", options: ["Annual Profit Rate", "Annual Percentage Rate", "Average Payment Rate", "Adjusted Price Rate"], correctAnswer: 1, subject: "finance" },
      { id: 2, question: "What is a budget?", options: ["Spending plan", "Savings account", "Credit card", "Loan"], correctAnswer: 0, subject: "finance" },
      { id: 3, question: "What is compound interest?", options: ["Simple interest", "Interest on interest", "Fixed interest", "Zero interest"], correctAnswer: 1, subject: "finance" },
      { id: 4, question: "What is a credit score?", options: ["Bank balance", "Creditworthiness rating", "Loan amount", "Interest rate"], correctAnswer: 1, subject: "finance" },
      { id: 5, question: "What is an emergency fund?", options: ["Vacation savings", "Retirement fund", "Unexpected expenses reserve", "Investment"], correctAnswer: 2, subject: "finance" },
      { id: 6, question: "What is a 401(k)?", options: ["Bank account", "Retirement plan", "Credit card", "Mortgage"], correctAnswer: 1, subject: "finance" },
      { id: 7, question: "What is inflation?", options: ["Prices falling", "Currency rising", "General price increase", "Stable economy"], correctAnswer: 2, subject: "finance" },
      { id: 8, question: "What is liquidity?", options: ["Profit margin", "Asset to cash conversion", "Investment risk", "Market value"], correctAnswer: 1, subject: "finance" },
      { id: 9, question: "What is net worth?", options: ["Income", "Assets minus liabilities", "Salary", "Debt"], correctAnswer: 1, subject: "finance" },
      { id: 10, question: "What is diversification?", options: ["One investment", "Spreading investments", "Selling assets", "Borrowing"], correctAnswer: 1, subject: "finance" }
    ]
  },
  {
    id: 2,
    title: "Stock Market Basics",
    difficulty: "Medium",
    questions: [
      { id: 11, question: "What is a stock?", options: ["Loan", "Company ownership share", "Bond", "Savings"], correctAnswer: 1, subject: "finance" },
      { id: 12, question: "What is a dividend?", options: ["Stock price", "Payment to shareholders", "Company debt", "Trading fee"], correctAnswer: 1, subject: "finance" },
      { id: 13, question: "What does IPO stand for?", options: ["Internal Profit Option", "Initial Public Offering", "Investment Portfolio Order", "International Price Offering"], correctAnswer: 1, subject: "finance" },
      { id: 14, question: "What is a bear market?", options: ["Rising prices", "Falling prices", "Stable prices", "Volatile prices"], correctAnswer: 1, subject: "finance" },
      { id: 15, question: "What is a bull market?", options: ["Falling prices", "Rising prices", "Flat prices", "Crashing prices"], correctAnswer: 1, subject: "finance" },
      { id: 16, question: "What is market capitalization?", options: ["Stock price", "Company value", "Revenue", "Profit"], correctAnswer: 1, subject: "finance" },
      { id: 17, question: "What is a blue chip stock?", options: ["Risky", "Established, stable company", "New company", "Penny stock"], correctAnswer: 1, subject: "finance" },
      { id: 18, question: "What is a stock split?", options: ["Selling half", "Dividing shares", "Merging companies", "Bankruptcy"], correctAnswer: 1, subject: "finance" },
      { id: 19, question: "What is the S&P 500?", options: ["500 companies", "Stock index", "Both", "Neither"], correctAnswer: 2, subject: "finance" },
      { id: 20, question: "What is day trading?", options: ["Long-term holding", "Same-day buying/selling", "Monthly trading", "Annual trading"], correctAnswer: 1, subject: "finance" }
    ]
  },
  {
    id: 3,
    title: "Banking & Credit",
    difficulty: "Easy",
    questions: [
      { id: 21, question: "What is a checking account?", options: ["Savings", "Daily transactions account", "Investment", "Loan"], correctAnswer: 1, subject: "finance" },
      { id: 22, question: "What is a savings account?", options: ["Spending money", "Interest-earning deposit", "Credit line", "Investment"], correctAnswer: 1, subject: "finance" },
      { id: 23, question: "What is a credit card?", options: ["Debit card", "Borrowed money card", "Gift card", "ID card"], correctAnswer: 1, subject: "finance" },
      { id: 24, question: "What is a debit card?", options: ["Credit", "Direct account access", "Loan", "Investment"], correctAnswer: 1, subject: "finance" },
      { id: 25, question: "What is APY?", options: ["Annual Percentage Yield", "Average Payment Yearly", "Annual Price Yield", "Average Percentage Yield"], correctAnswer: 0, subject: "finance" },
      { id: 26, question: "What is overdraft?", options: ["Extra money", "Spending more than balance", "Bonus", "Interest"], correctAnswer: 1, subject: "finance" },
      { id: 27, question: "What is a minimum payment?", options: ["Full balance", "Smallest required payment", "Late fee", "Interest"], correctAnswer: 1, subject: "finance" },
      { id: 28, question: "What is identity theft?", options: ["Lost wallet", "Stolen personal information", "Forgot password", "Wrong card"], correctAnswer: 1, subject: "finance" },
      { id: 29, question: "What is FDIC insurance?", options: ["Health insurance", "Bank deposit protection", "Car insurance", "Investment insurance"], correctAnswer: 1, subject: "finance" },
      { id: 30, question: "What is a CD?", options: ["Credit card", "Certificate of Deposit", "Checking account", "Debit card"], correctAnswer: 1, subject: "finance" }
    ]
  },
  {
    id: 4,
    title: "Investment Strategies",
    difficulty: "Medium",
    questions: [
      { id: 31, question: "What does ROI stand for?", options: ["Rate of Income", "Return on Investment", "Risk of Inflation", "Record of Interest"], correctAnswer: 1, subject: "finance" },
      { id: 32, question: "What is a mutual fund?", options: ["Single stock", "Pooled investment vehicle", "Bank account", "Government bond"], correctAnswer: 1, subject: "finance" },
      { id: 33, question: "What is an ETF?", options: ["Exchange Traded Fund", "Extra Trading Fee", "Equity Transfer Fund", "Estimated Tax Form"], correctAnswer: 0, subject: "finance" },
      { id: 34, question: "What is a bond?", options: ["Stock", "Debt security", "Savings account", "Real estate"], correctAnswer: 1, subject: "finance" },
      { id: 35, question: "What is dollar-cost averaging?", options: ["Lump sum investing", "Regular fixed investments", "Random investing", "No investing"], correctAnswer: 1, subject: "finance" },
      { id: 36, question: "What is asset allocation?", options: ["All in stocks", "Distributing across assets", "Cash only", "Real estate only"], correctAnswer: 1, subject: "finance" },
      { id: 37, question: "What is a portfolio?", options: ["One investment", "Collection of investments", "Bank account", "Credit card"], correctAnswer: 1, subject: "finance" },
      { id: 38, question: "What is risk tolerance?", options: ["No risk", "Willingness to accept risk", "Maximum risk", "Zero tolerance"], correctAnswer: 1, subject: "finance" },
      { id: 39, question: "What is a dividend yield?", options: ["Stock price", "Dividend/price ratio", "Company profit", "Market cap"], correctAnswer: 1, subject: "finance" },
      { id: 40, question: "What is rebalancing?", options: ["Selling all", "Adjusting portfolio allocation", "Buying more", "Doing nothing"], correctAnswer: 1, subject: "finance" }
    ]
  },
  {
    id: 5,
    title: "Economics Basics",
    difficulty: "Easy",
    questions: [
      { id: 41, question: "What is GDP?", options: ["Government Debt Product", "Gross Domestic Product", "Global Development Plan", "General Debt Principle"], correctAnswer: 1, subject: "finance" },
      { id: 42, question: "What is supply and demand?", options: ["Price theory", "Market forces", "Both", "Neither"], correctAnswer: 2, subject: "finance" },
      { id: 43, question: "What is a recession?", options: ["Economic growth", "Economic decline", "Stable economy", "Booming economy"], correctAnswer: 1, subject: "finance" },
      { id: 44, question: "What is unemployment rate?", options: ["Jobs available", "People without jobs %", "Salary rate", "Working hours"], correctAnswer: 1, subject: "finance" },
      { id: 45, question: "What is fiscal policy?", options: ["Monetary policy", "Government spending/tax", "Banking rules", "Stock market"], correctAnswer: 1, subject: "finance" },
      { id: 46, question: "What is monetary policy?", options: ["Taxes", "Money supply control", "Government spending", "Trade policy"], correctAnswer: 1, subject: "finance" },
      { id: 47, question: "What is the Federal Reserve?", options: ["Army base", "Central bank", "Congress", "Court"], correctAnswer: 1, subject: "finance" },
      { id: 48, question: "What is interest rate?", options: ["Cost of borrowing", "Savings bonus", "Tax rate", "Price index"], correctAnswer: 0, subject: "finance" },
      { id: 49, question: "What is trade deficit?", options: ["Exports > Imports", "Imports > Exports", "Equal trade", "No trade"], correctAnswer: 1, subject: "finance" },
      { id: 50, question: "What is a tariff?", options: ["Tax on imports", "Sales tax", "Income tax", "Property tax"], correctAnswer: 0, subject: "finance" }
    ]
  }
];

// History Quizzes (5 quizzes)
const historyQuizzes: Quiz[] = [
  {
    id: 1,
    title: "World War II",
    difficulty: "Medium",
    questions: [
      { id: 1, question: "In which year did World War II begin?", options: ["1937", "1939", "1941", "1943"], correctAnswer: 1, subject: "history" },
      { id: 2, question: "Which country was NOT part of the Axis Powers?", options: ["Germany", "Italy", "Soviet Union", "Japan"], correctAnswer: 2, subject: "history" },
      { id: 3, question: "What was D-Day?", options: ["Pearl Harbor attack", "Normandy invasion", "Battle of Berlin", "Hiroshima bombing"], correctAnswer: 1, subject: "history" },
      { id: 4, question: "Who was the British Prime Minister during most of WWII?", options: ["Neville Chamberlain", "Winston Churchill", "Clement Attlee", "Anthony Eden"], correctAnswer: 1, subject: "history" },
      { id: 5, question: "When did WWII end?", options: ["1943", "1944", "1945", "1946"], correctAnswer: 2, subject: "history" },
      { id: 6, question: "What was the Manhattan Project?", options: ["D-Day planning", "Atomic bomb development", "Blitzkrieg strategy", "Holocaust operation"], correctAnswer: 1, subject: "history" },
      { id: 7, question: "Which battle is considered the turning point in the Pacific?", options: ["Pearl Harbor", "Midway", "Iwo Jima", "Okinawa"], correctAnswer: 1, subject: "history" },
      { id: 8, question: "What was Operation Barbarossa?", options: ["Invasion of Poland", "Invasion of France", "Invasion of Soviet Union", "Invasion of Italy"], correctAnswer: 2, subject: "history" },
      { id: 9, question: "When was the atomic bomb dropped on Hiroshima?", options: ["August 6, 1945", "August 9, 1945", "July 16, 1945", "September 2, 1945"], correctAnswer: 0, subject: "history" },
      { id: 10, question: "What was the Holocaust?", options: ["Battle name", "Genocide of Jews", "Peace treaty", "Military strategy"], correctAnswer: 1, subject: "history" }
    ]
  },
  {
    id: 2,
    title: "Ancient Civilizations",
    difficulty: "Easy",
    questions: [
      { id: 11, question: "Which civilization built the pyramids?", options: ["Greek", "Roman", "Egyptian", "Mesopotamian"], correctAnswer: 2, subject: "history" },
      { id: 12, question: "What was the capital of the Roman Empire?", options: ["Athens", "Rome", "Constantinople", "Alexandria"], correctAnswer: 1, subject: "history" },
      { id: 13, question: "Who was the first emperor of Rome?", options: ["Julius Caesar", "Augustus", "Nero", "Constantine"], correctAnswer: 1, subject: "history" },
      { id: 14, question: "What river was crucial to ancient Egypt?", options: ["Tigris", "Euphrates", "Nile", "Jordan"], correctAnswer: 2, subject: "history" },
      { id: 15, question: "Which city-state was known for its warriors?", options: ["Athens", "Sparta", "Corinth", "Thebes"], correctAnswer: 1, subject: "history" },
      { id: 16, question: "What was ancient writing on stone tablets called?", options: ["Hieroglyphics", "Cuneiform", "Sanskrit", "Latin"], correctAnswer: 0, subject: "history" },
      { id: 17, question: "Who was the Macedonian king who conquered much of Asia?", options: ["Philip II", "Alexander the Great", "Darius", "Xerxes"], correctAnswer: 1, subject: "history" },
      { id: 18, question: "What was the Colosseum used for?", options: ["Government", "Theater", "Gladiator fights", "Temple"], correctAnswer: 2, subject: "history" },
      { id: 19, question: "Which civilization invented democracy?", options: ["Roman", "Egyptian", "Greek", "Persian"], correctAnswer: 2, subject: "history" },
      { id: 20, question: "What was the Rosetta Stone?", options: ["Building", "Translation key", "Weapon", "Crown"], correctAnswer: 1, subject: "history" }
    ]
  },
  {
    id: 3,
    title: "American History",
    difficulty: "Medium",
    questions: [
      { id: 21, question: "When was the Declaration of Independence signed?", options: ["1774", "1776", "1783", "1789"], correctAnswer: 1, subject: "history" },
      { id: 22, question: "Who was the first US President?", options: ["John Adams", "Thomas Jefferson", "George Washington", "Benjamin Franklin"], correctAnswer: 2, subject: "history" },
      { id: 23, question: "What caused the American Civil War?", options: ["Taxes", "Slavery", "Religion", "Trade"], correctAnswer: 1, subject: "history" },
      { id: 24, question: "When did the Civil War end?", options: ["1863", "1864", "1865", "1866"], correctAnswer: 2, subject: "history" },
      { id: 25, question: "Who assassinated Abraham Lincoln?", options: ["John Wilkes Booth", "Lee Harvey Oswald", "Charles Guiteau", "Leon Czolgosz"], correctAnswer: 0, subject: "history" },
      { id: 26, question: "What was the Louisiana Purchase?", options: ["War", "Land deal", "Treaty", "Discovery"], correctAnswer: 1, subject: "history" },
      { id: 27, question: "Which amendment gave women the right to vote?", options: ["15th", "17th", "19th", "21st"], correctAnswer: 2, subject: "history" },
      { id: 28, question: "What was the Great Depression?", options: ["War", "Economic crisis", "Political movement", "Natural disaster"], correctAnswer: 1, subject: "history" },
      { id: 29, question: "Who led the Civil Rights Movement?", options: ["Malcolm X", "Martin Luther King Jr.", "Rosa Parks", "Jesse Jackson"], correctAnswer: 1, subject: "history" },
      { id: 30, question: "When was Pearl Harbor attacked?", options: ["1939", "1940", "1941", "1942"], correctAnswer: 2, subject: "history" }
    ]
  },
  {
    id: 4,
    title: "Medieval Period",
    difficulty: "Hard",
    questions: [
      { id: 31, question: "When did the Middle Ages begin?", options: ["400 AD", "476 AD", "500 AD", "600 AD"], correctAnswer: 1, subject: "history" },
      { id: 32, question: "What was feudalism?", options: ["Religion", "Social system", "Type of war", "Architecture"], correctAnswer: 1, subject: "history" },
      { id: 33, question: "Who led the first Crusade?", options: ["Richard the Lionheart", "Saladin", "Pope Urban II", "Godfrey of Bouillon"], correctAnswer: 3, subject: "history" },
      { id: 34, question: "What was the Black Death?", options: ["War", "Plague", "Famine", "Earthquake"], correctAnswer: 1, subject: "history" },
      { id: 35, question: "When was the Magna Carta signed?", options: ["1066", "1215", "1348", "1453"], correctAnswer: 1, subject: "history" },
      { id: 36, question: "What was a serf?", options: ["Knight", "Peasant farmer", "Merchant", "Priest"], correctAnswer: 1, subject: "history" },
      { id: 37, question: "Which empire fell in 1453?", options: ["Roman", "Byzantine", "Mongol", "Ottoman"], correctAnswer: 1, subject: "history" },
      { id: 38, question: "What were the Crusades?", options: ["Trade routes", "Religious wars", "Explorations", "Inventions"], correctAnswer: 1, subject: "history" },
      { id: 39, question: "Who was Charlemagne?", options: ["Pope", "King of Franks", "Viking leader", "Byzantine emperor"], correctAnswer: 1, subject: "history" },
      { id: 40, question: "What ended the Middle Ages?", options: ["Black Death", "Fall of Rome", "Renaissance", "Reformation"], correctAnswer: 2, subject: "history" }
    ]
  },
  {
    id: 5,
    title: "Modern History",
    difficulty: "Medium",
    questions: [
      { id: 41, question: "When did the Cold War begin?", options: ["1945", "1947", "1950", "1955"], correctAnswer: 1, subject: "history" },
      { id: 42, question: "What was the Iron Curtain?", options: ["Wall", "Division of Europe", "Treaty", "War"], correctAnswer: 1, subject: "history" },
      { id: 43, question: "When did the Berlin Wall fall?", options: ["1987", "1988", "1989", "1990"], correctAnswer: 2, subject: "history" },
      { id: 44, question: "What was the Space Race?", options: ["Sports event", "Competition to explore space", "Car race", "Arms race"], correctAnswer: 1, subject: "history" },
      { id: 45, question: "Who was the first man on the moon?", options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"], correctAnswer: 1, subject: "history" },
      { id: 46, question: "When did the Soviet Union collapse?", options: ["1989", "1990", "1991", "1992"], correctAnswer: 2, subject: "history" },
      { id: 47, question: "What was Apartheid?", options: ["War", "Racial segregation", "Economic policy", "Religion"], correctAnswer: 1, subject: "history" },
      { id: 48, question: "Who was the first African American US President?", options: ["Colin Powell", "Barack Obama", "Jesse Jackson", "Condoleezza Rice"], correctAnswer: 1, subject: "history" },
      { id: 49, question: "When did 9/11 happen?", options: ["2000", "2001", "2002", "2003"], correctAnswer: 1, subject: "history" },
      { id: 50, question: "What was the Arab Spring?", options: ["Season", "Series of protests", "Festival", "Treaty"], correctAnswer: 1, subject: "history" }
    ]
  }
];

// Geography Quizzes (5 quizzes)
const geographyQuizzes: Quiz[] = [
  {
    id: 1,
    title: "World Capitals",
    difficulty: "Easy",
    questions: [
      { id: 1, question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], correctAnswer: 2, subject: "geography" },
      { id: 2, question: "What is the capital of Japan?", options: ["Seoul", "Beijing", "Tokyo", "Bangkok"], correctAnswer: 2, subject: "geography" },
      { id: 3, question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], correctAnswer: 2, subject: "geography" },
      { id: 4, question: "What is the capital of Canada?", options: ["Toronto", "Ottawa", "Vancouver", "Montreal"], correctAnswer: 1, subject: "geography" },
      { id: 5, question: "What is the capital of Egypt?", options: ["Alexandria", "Cairo", "Luxor", "Giza"], correctAnswer: 1, subject: "geography" },
      { id: 6, question: "What is the capital of Brazil?", options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], correctAnswer: 2, subject: "geography" },
      { id: 7, question: "What is the capital of India?", options: ["Mumbai", "New Delhi", "Bangalore", "Kolkata"], correctAnswer: 1, subject: "geography" },
      { id: 8, question: "What is the capital of Russia?", options: ["St. Petersburg", "Moscow", "Kiev", "Minsk"], correctAnswer: 1, subject: "geography" },
      { id: 9, question: "What is the capital of South Africa?", options: ["Johannesburg", "Cape Town", "Pretoria", "Durban"], correctAnswer: 2, subject: "geography" },
      { id: 10, question: "What is the capital of Argentina?", options: ["Buenos Aires", "Santiago", "Lima", "Montevideo"], correctAnswer: 0, subject: "geography" }
    ]
  },
  {
    id: 2,
    title: "Continents & Oceans",
    difficulty: "Easy",
    questions: [
      { id: 11, question: "How many continents are there?", options: ["5", "6", "7", "8"], correctAnswer: 2, subject: "geography" },
      { id: 12, question: "What is the largest continent?", options: ["Africa", "Asia", "North America", "Europe"], correctAnswer: 1, subject: "geography" },
      { id: 13, question: "What is the smallest continent?", options: ["Europe", "Antarctica", "Australia", "South America"], correctAnswer: 2, subject: "geography" },
      { id: 14, question: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correctAnswer: 3, subject: "geography" },
      { id: 15, question: "Which continent has no permanent population?", options: ["Arctic", "Antarctica", "Australia", "Greenland"], correctAnswer: 1, subject: "geography" },
      { id: 16, question: "Which ocean is the coldest?", options: ["Atlantic", "Pacific", "Indian", "Arctic"], correctAnswer: 3, subject: "geography" },
      { id: 17, question: "Which continent is the driest?", options: ["Africa", "Australia", "Antarctica", "Asia"], correctAnswer: 2, subject: "geography" },
      { id: 18, question: "How many oceans are there?", options: ["3", "4", "5", "6"], correctAnswer: 2, subject: "geography" },
      { id: 19, question: "Which continent has the most countries?", options: ["Asia", "Europe", "Africa", "South America"], correctAnswer: 2, subject: "geography" },
      { id: 20, question: "What separates Europe from Asia?", options: ["Alps", "Himalayas", "Ural Mountains", "Caucasus"], correctAnswer: 2, subject: "geography" }
    ]
  },
  {
    id: 3,
    title: "Famous Landmarks",
    difficulty: "Medium",
    questions: [
      { id: 21, question: "Where is the Eiffel Tower?", options: ["London", "Paris", "Rome", "Berlin"], correctAnswer: 1, subject: "geography" },
      { id: 22, question: "Where is the Great Wall?", options: ["Japan", "China", "Korea", "Mongolia"], correctAnswer: 1, subject: "geography" },
      { id: 23, question: "Where is the Taj Mahal?", options: ["Pakistan", "Bangladesh", "India", "Nepal"], correctAnswer: 2, subject: "geography" },
      { id: 24, question: "Where is the Statue of Liberty?", options: ["Boston", "Philadelphia", "Washington DC", "New York"], correctAnswer: 3, subject: "geography" },
      { id: 25, question: "Where is Machu Picchu?", options: ["Mexico", "Peru", "Chile", "Colombia"], correctAnswer: 1, subject: "geography" },
      { id: 26, question: "Where is the Colosseum?", options: ["Athens", "Rome", "Istanbul", "Cairo"], correctAnswer: 1, subject: "geography" },
      { id: 27, question: "Where is Big Ben?", options: ["Edinburgh", "Dublin", "London", "Manchester"], correctAnswer: 2, subject: "geography" },
      { id: 28, question: "Where is the Sydney Opera House?", options: ["New Zealand", "Australia", "Fiji", "Tasmania"], correctAnswer: 1, subject: "geography" },
      { id: 29, question: "Where is the Sphinx?", options: ["Greece", "Turkey", "Egypt", "Libya"], correctAnswer: 2, subject: "geography" },
      { id: 30, question: "Where is Christ the Redeemer statue?", options: ["Argentina", "Brazil", "Chile", "Uruguay"], correctAnswer: 1, subject: "geography" }
    ]
  },
  {
    id: 4,
    title: "Rivers & Mountains",
    difficulty: "Medium",
    questions: [
      { id: 31, question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], correctAnswer: 1, subject: "geography" },
      { id: 32, question: "What is the highest mountain?", options: ["K2", "Everest", "Kilimanjaro", "McKinley"], correctAnswer: 1, subject: "geography" },
      { id: 33, question: "Where is Mount Kilimanjaro?", options: ["Kenya", "Uganda", "Tanzania", "Ethiopia"], correctAnswer: 2, subject: "geography" },
      { id: 34, question: "Which river flows through Paris?", options: ["Thames", "Rhine", "Seine", "Danube"], correctAnswer: 2, subject: "geography" },
      { id: 35, question: "Which mountain range separates Europe from Asia?", options: ["Alps", "Ural", "Caucasus", "Carpathian"], correctAnswer: 1, subject: "geography" },
      { id: 36, question: "What is the largest river by volume?", options: ["Nile", "Amazon", "Congo", "Ganges"], correctAnswer: 1, subject: "geography" },
      { id: 37, question: "Where are the Andes Mountains?", options: ["North America", "Europe", "South America", "Asia"], correctAnswer: 2, subject: "geography" },
      { id: 38, question: "Which river flows through London?", options: ["Thames", "Severn", "Trent", "Mersey"], correctAnswer: 0, subject: "geography" },
      { id: 39, question: "What is the second highest mountain?", options: ["Everest", "K2", "Kangchenjunga", "Lhotse"], correctAnswer: 1, subject: "geography" },
      { id: 40, question: "Which river forms the Grand Canyon?", options: ["Mississippi", "Colorado", "Missouri", "Rio Grande"], correctAnswer: 1, subject: "geography" }
    ]
  },
  {
    id: 5,
    title: "Countries & Flags",
    difficulty: "Hard",
    questions: [
      { id: 41, question: "Which country has the most people?", options: ["India", "China", "USA", "Indonesia"], correctAnswer: 1, subject: "geography" },
      { id: 42, question: "Which is the largest country by area?", options: ["Canada", "USA", "Russia", "China"], correctAnswer: 2, subject: "geography" },
      { id: 43, question: "Which country has the most islands?", options: ["Indonesia", "Philippines", "Sweden", "Japan"], correctAnswer: 2, subject: "geography" },
      { id: 44, question: "What is the smallest country?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correctAnswer: 1, subject: "geography" },
      { id: 45, question: "Which country is both in Europe and Asia?", options: ["Russia", "Turkey", "Both A and B", "Kazakhstan"], correctAnswer: 2, subject: "geography" },
      { id: 46, question: "Which country has the longest coastline?", options: ["Australia", "Russia", "Canada", "Indonesia"], correctAnswer: 2, subject: "geography" },
      { id: 47, question: "Which country has a maple leaf on its flag?", options: ["USA", "Canada", "Australia", "New Zealand"], correctAnswer: 1, subject: "geography" },
      { id: 48, question: "How many stars are on the US flag?", options: ["48", "49", "50", "51"], correctAnswer: 2, subject: "geography" },
      { id: 49, question: "Which country's flag is not rectangular?", options: ["Switzerland", "Nepal", "Vatican", "Monaco"], correctAnswer: 1, subject: "geography" },
      { id: 50, question: "Which country has a dragon on its flag?", options: ["China", "Wales", "Bhutan", "Both B and C"], correctAnswer: 3, subject: "geography" }
    ]
  }
];

// Computer Science Quizzes (5 quizzes)
const computerScienceQuizzes: Quiz[] = [
  {
    id: 1,
    title: "Programming Basics",
    difficulty: "Easy",
    questions: [
      { id: 1, question: "What does HTML stand for?", options: ["Hyperlinks and Text Markup Language", "HyperText Markup Language", "Home Tool Markup Language", "Hyperlinks Text Making Language"], correctAnswer: 1, subject: "computer-science" },
      { id: 2, question: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], correctAnswer: 1, subject: "computer-science" },
      { id: 3, question: "What is a variable in programming?", options: ["A function", "A storage location", "A loop", "A condition"], correctAnswer: 1, subject: "computer-science" },
      { id: 4, question: "What does 'if' statement do?", options: ["Loops code", "Makes decision", "Declares variable", "Imports library"], correctAnswer: 1, subject: "computer-science" },
      { id: 5, question: "What is a function?", options: ["Variable", "Reusable code block", "Data type", "Operator"], correctAnswer: 1, subject: "computer-science" },
      { id: 6, question: "What is debugging?", options: ["Writing code", "Finding and fixing errors", "Compiling", "Running code"], correctAnswer: 1, subject: "computer-science" },
      { id: 7, question: "What is a loop?", options: ["Error", "Repeated execution", "Variable", "Function"], correctAnswer: 1, subject: "computer-science" },
      { id: 8, question: "What does API stand for?", options: ["Application Programming Interface", "Advanced Programming Interface", "Application Process Integration", "Automated Program Interface"], correctAnswer: 0, subject: "computer-science" },
      { id: 9, question: "What is an array?", options: ["Function", "Collection of elements", "Loop", "Condition"], correctAnswer: 1, subject: "computer-science" },
      { id: 10, question: "What is binary code?", options: ["Letters", "Numbers 0 and 1", "Colors", "Images"], correctAnswer: 1, subject: "computer-science" }
    ]
  },
  {
    id: 2,
    title: "Web Development",
    difficulty: "Medium",
    questions: [
      { id: 11, question: "What is JavaScript primarily used for?", options: ["Styling", "Programming behavior", "Structure", "Database"], correctAnswer: 1, subject: "computer-science" },
      { id: 12, question: "What is a cookie in web development?", options: ["Snack", "Small data file", "Error", "Function"], correctAnswer: 1, subject: "computer-science" },
      { id: 13, question: "What does HTTP stand for?", options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "Home Text Transfer Protocol", "Hyperlink Text Protocol"], correctAnswer: 0, subject: "computer-science" },
      { id: 14, question: "What is React?", options: ["Programming language", "JavaScript library", "Database", "Server"], correctAnswer: 1, subject: "computer-science" },
      { id: 15, question: "What is the DOM?", options: ["Database", "Document Object Model", "Data Object Method", "Digital Output Mode"], correctAnswer: 1, subject: "computer-science" },
      { id: 16, question: "What is AJAX?", options: ["Programming language", "Asynchronous JavaScript and XML", "Database", "Framework"], correctAnswer: 1, subject: "computer-science" },
      { id: 17, question: "What is a REST API?", options: ["Database", "Web service architecture", "Programming language", "Framework"], correctAnswer: 1, subject: "computer-science" },
      { id: 18, question: "What is responsive design?", options: ["Fast website", "Adapts to screen size", "Colorful design", "Animated design"], correctAnswer: 1, subject: "computer-science" },
      { id: 19, question: "What is Node.js?", options: ["Framework", "JavaScript runtime", "Database", "Library"], correctAnswer: 1, subject: "computer-science" },
      { id: 20, question: "What does JSON stand for?", options: ["JavaScript Object Notation", "Java Syntax Object Notation", "JavaScript Oriented Notation", "Java Script Online Notation"], correctAnswer: 0, subject: "computer-science" }
    ]
  },
  {
    id: 3,
    title: "Data Structures",
    difficulty: "Hard",
    questions: [
      { id: 21, question: "What is a stack data structure?", options: ["FIFO", "LIFO", "Random access", "Tree structure"], correctAnswer: 1, subject: "computer-science" },
      { id: 22, question: "What is a queue?", options: ["LIFO", "FIFO", "Random", "Sorted"], correctAnswer: 1, subject: "computer-science" },
      { id: 23, question: "What is a binary tree?", options: ["Linear structure", "Hierarchical structure", "Circular structure", "Random structure"], correctAnswer: 1, subject: "computer-science" },
      { id: 24, question: "What is Big O notation?", options: ["Error code", "Algorithm complexity", "Variable type", "Function name"], correctAnswer: 1, subject: "computer-science" },
      { id: 25, question: "What is a hash table?", options: ["Array", "Key-value data structure", "Tree", "Graph"], correctAnswer: 1, subject: "computer-science" },
      { id: 26, question: "What is a linked list?", options: ["Array", "Chain of nodes", "Tree", "Stack"], correctAnswer: 1, subject: "computer-science" },
      { id: 27, question: "What is recursion?", options: ["Loop", "Function calling itself", "Variable", "Array"], correctAnswer: 1, subject: "computer-science" },
      { id: 28, question: "What is a graph in data structures?", options: ["Chart", "Nodes and edges", "Array", "Tree"], correctAnswer: 1, subject: "computer-science" },
      { id: 29, question: "What is sorting?", options: ["Finding elements", "Ordering elements", "Deleting elements", "Adding elements"], correctAnswer: 1, subject: "computer-science" },
      { id: 30, question: "What is binary search?", options: ["Linear search", "Divide and conquer search", "Random search", "Sequential search"], correctAnswer: 1, subject: "computer-science" }
    ]
  },
  {
    id: 4,
    title: "Databases",
    difficulty: "Medium",
    questions: [
      { id: 31, question: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "System Query Language"], correctAnswer: 0, subject: "computer-science" },
      { id: 32, question: "What is a primary key?", options: ["Unique identifier", "Foreign reference", "Index", "Column"], correctAnswer: 0, subject: "computer-science" },
      { id: 33, question: "What is a foreign key?", options: ["Primary identifier", "Reference to another table", "Index", "Constraint"], correctAnswer: 1, subject: "computer-science" },
      { id: 34, question: "What is normalization?", options: ["Organizing data", "Deleting data", "Adding data", "Encrypting data"], correctAnswer: 0, subject: "computer-science" },
      { id: 35, question: "What is NoSQL?", options: ["No database", "Non-relational database", "New SQL", "Network SQL"], correctAnswer: 1, subject: "computer-science" },
      { id: 36, question: "What is a JOIN in SQL?", options: ["Add rows", "Combine tables", "Delete rows", "Update rows"], correctAnswer: 1, subject: "computer-science" },
      { id: 37, question: "What is MongoDB?", options: ["SQL database", "NoSQL database", "Programming language", "Framework"], correctAnswer: 1, subject: "computer-science" },
      { id: 38, question: "What is an index in databases?", options: ["Data type", "Performance optimization", "Table", "Query"], correctAnswer: 1, subject: "computer-science" },
      { id: 39, question: "What is ACID in databases?", options: ["Chemical", "Transaction properties", "Database type", "Query language"], correctAnswer: 1, subject: "computer-science" },
      { id: 40, question: "What is a view in SQL?", options: ["Physical table", "Virtual table", "Index", "Constraint"], correctAnswer: 1, subject: "computer-science" }
    ]
  },
  {
    id: 5,
    title: "Cybersecurity",
    difficulty: "Medium",
    questions: [
      { id: 41, question: "What is encryption?", options: ["Deleting data", "Encoding data", "Compressing data", "Backing up data"], correctAnswer: 1, subject: "computer-science" },
      { id: 42, question: "What is a firewall?", options: ["Antivirus", "Network security system", "Backup system", "Database"], correctAnswer: 1, subject: "computer-science" },
      { id: 43, question: "What is phishing?", options: ["Virus", "Social engineering attack", "Firewall", "Encryption"], correctAnswer: 1, subject: "computer-science" },
      { id: 44, question: "What is two-factor authentication?", options: ["Password only", "Two verification methods", "Single sign-on", "Biometric only"], correctAnswer: 1, subject: "computer-science" },
      { id: 45, question: "What is malware?", options: ["Hardware", "Malicious software", "Network", "Database"], correctAnswer: 1, subject: "computer-science" },
      { id: 46, question: "What is a VPN?", options: ["Virus", "Virtual Private Network", "Variable Program Network", "Visual Protocol Node"], correctAnswer: 1, subject: "computer-science" },
      { id: 47, question: "What is DDoS attack?", options: ["Data theft", "Distributed Denial of Service", "Virus", "Encryption"], correctAnswer: 1, subject: "computer-science" },
      { id: 48, question: "What is SSL/TLS?", options: ["Programming language", "Security protocol", "Database", "Framework"], correctAnswer: 1, subject: "computer-science" },
      { id: 49, question: "What is a zero-day vulnerability?", options: ["Old bug", "Unknown security flaw", "Fixed bug", "Feature"], correctAnswer: 1, subject: "computer-science" },
      { id: 50, question: "What is ransomware?", options: ["Antivirus", "Malware demanding payment", "Backup software", "Firewall"], correctAnswer: 1, subject: "computer-science" }
    ]
  }
];

// Psychology Quizzes (5 quizzes)
const psychologyQuizzes: Quiz[] = [
  {
    id: 1,
    title: "Psychology Basics",
    difficulty: "Easy",
    questions: [
      { id: 1, question: "Who is the father of psychoanalysis?", options: ["Carl Jung", "Sigmund Freud", "B.F. Skinner", "Ivan Pavlov"], correctAnswer: 1, subject: "psychology" },
      { id: 2, question: "What is behaviorism?", options: ["Study of consciousness", "Study of observable behavior", "Study of emotions", "Study of dreams"], correctAnswer: 1, subject: "psychology" },
      { id: 3, question: "What is cognitive psychology?", options: ["Study of behavior", "Study of mental processes", "Study of emotions", "Study of personality"], correctAnswer: 1, subject: "psychology" },
      { id: 4, question: "What is classical conditioning?", options: ["Learning through rewards", "Learning through association", "Observational learning", "Cognitive learning"], correctAnswer: 1, subject: "psychology" },
      { id: 5, question: "Who conducted the famous dog experiment?", options: ["Freud", "Pavlov", "Skinner", "Watson"], correctAnswer: 1, subject: "psychology" },
      { id: 6, question: "What is the unconscious mind?", options: ["Awake thoughts", "Hidden mental processes", "Dreams", "Memories"], correctAnswer: 1, subject: "psychology" },
      { id: 7, question: "What is reinforcement?", options: ["Punishment", "Strengthening behavior", "Weakening behavior", "Ignoring behavior"], correctAnswer: 1, subject: "psychology" },
      { id: 8, question: "What is nature vs nurture?", options: ["Animals vs humans", "Genetics vs environment", "Child vs adult", "Male vs female"], correctAnswer: 1, subject: "psychology" },
      { id: 9, question: "What is perception?", options: ["Memory", "Interpreting sensory information", "Emotion", "Behavior"], correctAnswer: 1, subject: "psychology" },
      { id: 10, question: "What is motivation?", options: ["Emotion", "Drive to act", "Memory", "Perception"], correctAnswer: 1, subject: "psychology" }
    ]
  },
  {
    id: 2,
    title: "Developmental Psychology",
    difficulty: "Medium",
    questions: [
      { id: 11, question: "Who developed stages of cognitive development?", options: ["Freud", "Erikson", "Piaget", "Vygotsky"], correctAnswer: 2, subject: "psychology" },
      { id: 12, question: "How many stages in Piaget's theory?", options: ["3", "4", "5", "6"], correctAnswer: 1, subject: "psychology" },
      { id: 13, question: "What is the sensorimotor stage?", options: ["Birth to 2 years", "2 to 7 years", "7 to 11 years", "11+ years"], correctAnswer: 0, subject: "psychology" },
      { id: 14, question: "What is object permanence?", options: ["Memory skill", "Knowing objects exist when hidden", "Motor skill", "Language skill"], correctAnswer: 1, subject: "psychology" },
      { id: 15, question: "Who developed psychosocial stages?", options: ["Piaget", "Erikson", "Freud", "Bandura"], correctAnswer: 1, subject: "psychology" },
      { id: 16, question: "How many stages in Erikson's theory?", options: ["5", "6", "7", "8"], correctAnswer: 3, subject: "psychology" },
      { id: 17, question: "What is attachment theory?", options: ["Learning theory", "Emotional bonding", "Cognitive development", "Moral development"], correctAnswer: 1, subject: "psychology" },
      { id: 18, question: "Who studied attachment in infants?", options: ["Piaget", "Bowlby", "Skinner", "Bandura"], correctAnswer: 1, subject: "psychology" },
      { id: 19, question: "What is adolescence?", options: ["0-5 years", "6-12 years", "13-19 years", "20-25 years"], correctAnswer: 2, subject: "psychology" },
      { id: 20, question: "What is socialization?", options: ["Being social", "Learning social norms", "Making friends", "Group behavior"], correctAnswer: 1, subject: "psychology" }
    ]
  },
  {
    id: 3,
    title: "Social Psychology",
    difficulty: "Medium",
    questions: [
      { id: 21, question: "What is conformity?", options: ["Being different", "Matching group behavior", "Leadership", "Rebellion"], correctAnswer: 1, subject: "psychology" },
      { id: 22, question: "What is groupthink?", options: ["Individual thinking", "Desire for harmony over critical thinking", "Creative thinking", "Logical thinking"], correctAnswer: 1, subject: "psychology" },
      { id: 23, question: "What is the bystander effect?", options: ["Helping behavior", "Less likely to help in groups", "Always helping", "Individual responsibility"], correctAnswer: 1, subject: "psychology" },
      { id: 24, question: "What is social loafing?", options: ["Working hard", "Less effort in groups", "Leadership", "Cooperation"], correctAnswer: 1, subject: "psychology" },
      { id: 25, question: "What is prejudice?", options: ["Positive attitude", "Negative preconceived opinion", "Neutral view", "Experience-based opinion"], correctAnswer: 1, subject: "psychology" },
      { id: 26, question: "What is cognitive dissonance?", options: ["Agreement", "Mental discomfort from conflicting beliefs", "Happiness", "Confusion"], correctAnswer: 1, subject: "psychology" },
      { id: 27, question: "What is attribution?", options: ["Memory", "Explaining behavior", "Perception", "Emotion"], correctAnswer: 1, subject: "psychology" },
      { id: 28, question: "What is the halo effect?", options: ["Negative bias", "Overall impression influences judgments", "Memory bias", "Confirmation bias"], correctAnswer: 1, subject: "psychology" },
      { id: 29, question: "What is social facilitation?", options: ["Worse performance with others", "Better performance with others", "Same performance", "Random performance"], correctAnswer: 1, subject: "psychology" },
      { id: 30, question: "What is obedience?", options: ["Disobedience", "Following authority", "Leadership", "Rebellion"], correctAnswer: 1, subject: "psychology" }
    ]
  },
  {
    id: 4,
    title: "Abnormal Psychology",
    difficulty: "Hard",
    questions: [
      { id: 31, question: "What is the DSM?", options: ["Disease Manual", "Diagnostic and Statistical Manual", "Doctor's System Manual", "Data Statistics Manual"], correctAnswer: 1, subject: "psychology" },
      { id: 32, question: "What is depression?", options: ["Sadness", "Persistent mood disorder", "Temporary sadness", "Anger"], correctAnswer: 1, subject: "psychology" },
      { id: 33, question: "What is anxiety disorder?", options: ["Fear", "Excessive worry and fear", "Stress", "Nervousness"], correctAnswer: 1, subject: "psychology" },
      { id: 34, question: "What is schizophrenia?", options: ["Split personality", "Thought disorder", "Depression", "Anxiety"], correctAnswer: 1, subject: "psychology" },
      { id: 35, question: "What is OCD?", options: ["Obsessive Compulsive Disorder", "Ongoing Chronic Depression", "Overly Critical Disorder", "Obsessive Cognitive Decline"], correctAnswer: 0, subject: "psychology" },
      { id: 36, question: "What is PTSD?", options: ["Permanent Trauma", "Post-Traumatic Stress Disorder", "Persistent Trauma", "Past Trauma Disorder"], correctAnswer: 1, subject: "psychology" },
      { id: 37, question: "What is bipolar disorder?", options: ["Depression only", "Mood swings between mania and depression", "Anxiety", "Schizophrenia"], correctAnswer: 1, subject: "psychology" },
      { id: 38, question: "What is a phobia?", options: ["General fear", "Irrational fear of specific thing", "Worry", "Anxiety"], correctAnswer: 1, subject: "psychology" },
      { id: 39, question: "What is psychotherapy?", options: ["Medication", "Talk therapy", "Surgery", "Exercise"], correctAnswer: 1, subject: "psychology" },
      { id: 40, question: "What is cognitive behavioral therapy?", options: ["Drug therapy", "Changing thought patterns and behaviors", "Psychoanalysis", "Group therapy"], correctAnswer: 1, subject: "psychology" }
    ]
  },
  {
    id: 5,
    title: "Memory & Learning",
    difficulty: "Medium",
    questions: [
      { id: 41, question: "What is short-term memory?", options: ["Permanent storage", "Brief storage", "Long storage", "No storage"], correctAnswer: 1, subject: "psychology" },
      { id: 42, question: "What is long-term memory?", options: ["Brief storage", "Permanent storage", "No storage", "Temporary storage"], correctAnswer: 1, subject: "psychology" },
      { id: 43, question: "What is working memory?", options: ["Long-term", "Active short-term processing", "Permanent", "Sensory"], correctAnswer: 1, subject: "psychology" },
      { id: 44, question: "What is encoding in memory?", options: ["Retrieval", "Converting information to memory", "Storage", "Forgetting"], correctAnswer: 1, subject: "psychology" },
      { id: 45, question: "What is retrieval?", options: ["Storing", "Accessing stored information", "Encoding", "Forgetting"], correctAnswer: 1, subject: "psychology" },
      { id: 46, question: "What is amnesia?", options: ["Good memory", "Memory loss", "Memory improvement", "False memory"], correctAnswer: 1, subject: "psychology" },
      { id: 47, question: "What is the forgetting curve?", options: ["Memory improvement", "Rate of forgetting over time", "Learning curve", "Memory capacity"], correctAnswer: 1, subject: "psychology" },
      { id: 48, question: "What is mnemonics?", options: ["Memory disorder", "Memory technique", "Forgetting", "Learning style"], correctAnswer: 1, subject: "psychology" },
      { id: 49, question: "What is chunking?", options: ["Forgetting", "Grouping information", "Encoding", "Retrieval"], correctAnswer: 1, subject: "psychology" },
      { id: 50, question: "What is false memory?", options: ["Accurate memory", "Inaccurate recollection", "No memory", "Perfect memory"], correctAnswer: 1, subject: "psychology" }
    ]
  }
];

// English Quizzes (5 quizzes)
const englishQuizzes: Quiz[] = [
  {
    id: 1,
    title: "Grammar Basics",
    difficulty: "Easy",
    questions: [
      { id: 1, question: "What is a noun?", options: ["Action word", "Person, place, or thing", "Describing word", "Connecting word"], correctAnswer: 1, subject: "english" },
      { id: 2, question: "What is a verb?", options: ["Person, place, thing", "Action or state word", "Describing word", "Connecting word"], correctAnswer: 1, subject: "english" },
      { id: 3, question: "What is an adjective?", options: ["Action word", "Noun", "Describing word", "Connecting word"], correctAnswer: 2, subject: "english" },
      { id: 4, question: "What is an adverb?", options: ["Describes noun", "Describes verb", "Names person", "Connects words"], correctAnswer: 1, subject: "english" },
      { id: 5, question: "What is a pronoun?", options: ["Action word", "Replaces noun", "Describes", "Connects"], correctAnswer: 1, subject: "english" },
      { id: 6, question: "What is a conjunction?", options: ["Action", "Description", "Connection word", "Name"], correctAnswer: 2, subject: "english" },
      { id: 7, question: "What is a preposition?", options: ["Shows relationship", "Action", "Description", "Name"], correctAnswer: 0, subject: "english" },
      { id: 8, question: "What is a subject in a sentence?", options: ["Who/what acts", "Receives action", "Describes action", "Connects ideas"], correctAnswer: 0, subject: "english" },
      { id: 9, question: "What is an object?", options: ["Who acts", "Receives action", "Describes", "Connects"], correctAnswer: 1, subject: "english" },
      { id: 10, question: "What is a sentence?", options: ["Single word", "Complete thought", "Question only", "Fragment"], correctAnswer: 1, subject: "english" }
    ]
  },
  {
    id: 2,
    title: "Punctuation & Spelling",
    difficulty: "Easy",
    questions: [
      { id: 11, question: "What punctuation ends a statement?", options: ["Question mark", "Period", "Exclamation", "Comma"], correctAnswer: 1, subject: "english" },
      { id: 12, question: "What punctuation ends a question?", options: ["Period", "Question mark", "Exclamation", "Comma"], correctAnswer: 1, subject: "english" },
      { id: 13, question: "What is a comma used for?", options: ["End sentence", "Separate items", "Ask question", "Show excitement"], correctAnswer: 1, subject: "english" },
      { id: 14, question: "What is an apostrophe used for?", options: ["End sentence", "Possession or contraction", "List items", "Ask question"], correctAnswer: 1, subject: "english" },
      { id: 15, question: "Which is correct: 'their', 'there', or 'they're' for possession?", options: ["There", "Their", "They're", "All"], correctAnswer: 1, subject: "english" },
      { id: 16, question: "Which is correct: 'your' or 'you're' for 'you are'?", options: ["Your", "You're", "Both", "Neither"], correctAnswer: 1, subject: "english" },
      { id: 17, question: "What is a capital letter used for?", options: ["End sentence", "Start sentence and proper nouns", "Middle of word", "Never"], correctAnswer: 1, subject: "english" },
      { id: 18, question: "What is a quotation mark for?", options: ["Questions", "Direct speech", "End sentence", "Lists"], correctAnswer: 1, subject: "english" },
      { id: 19, question: "Which is correct: 'its' or 'it's' for 'it is'?", options: ["Its", "It's", "Both", "Neither"], correctAnswer: 1, subject: "english" },
      { id: 20, question: "What is a semicolon used for?", options: ["End sentence", "Link related clauses", "Ask question", "Show possession"], correctAnswer: 1, subject: "english" }
    ]
  },
  {
    id: 3,
    title: "Literary Terms",
    difficulty: "Medium",
    questions: [
      { id: 21, question: "What is a metaphor?", options: ["Direct comparison", "Comparison without 'like/as'", "Sound repetition", "Exaggeration"], correctAnswer: 1, subject: "english" },
      { id: 22, question: "What is a simile?", options: ["Comparison with 'like/as'", "No comparison", "Sound pattern", "Exaggeration"], correctAnswer: 0, subject: "english" },
      { id: 23, question: "What is alliteration?", options: ["Rhyme", "Repeated consonant sounds", "Metaphor", "Theme"], correctAnswer: 1, subject: "english" },
      { id: 24, question: "What is personification?", options: ["Human description", "Giving human qualities to non-human", "Character", "Setting"], correctAnswer: 1, subject: "english" },
      { id: 25, question: "What is hyperbole?", options: ["Understatement", "Exaggeration", "Comparison", "Sound"], correctAnswer: 1, subject: "english" },
      { id: 26, question: "What is irony?", options: ["Funny", "Opposite of expected", "Sad", "Scary"], correctAnswer: 1, subject: "english" },
      { id: 27, question: "What is foreshadowing?", options: ["Flashback", "Hint of future events", "Description", "Theme"], correctAnswer: 1, subject: "english" },
      { id: 28, question: "What is theme?", options: ["Character", "Central message", "Setting", "Plot"], correctAnswer: 1, subject: "english" },
      { id: 29, question: "What is the climax?", options: ["Beginning", "Turning point", "End", "Middle"], correctAnswer: 1, subject: "english" },
      { id: 30, question: "What is the protagonist?", options: ["Villain", "Main character", "Setting", "Theme"], correctAnswer: 1, subject: "english" }
    ]
  },
  {
    id: 4,
    title: "Writing Skills",
    difficulty: "Medium",
    questions: [
      { id: 31, question: "What is a thesis statement?", options: ["Conclusion", "Main argument", "Introduction", "Example"], correctAnswer: 1, subject: "english" },
      { id: 32, question: "What is a topic sentence?", options: ["Last sentence", "Main idea of paragraph", "Example", "Conclusion"], correctAnswer: 1, subject: "english" },
      { id: 33, question: "What are supporting details?", options: ["Main idea", "Evidence for main idea", "Conclusion", "Introduction"], correctAnswer: 1, subject: "english" },
      { id: 34, question: "What is a conclusion?", options: ["Introduction", "Body", "Summary and final thoughts", "Topic"], correctAnswer: 2, subject: "english" },
      { id: 35, question: "What is plagiarism?", options: ["Original work", "Using others' work without credit", "Citation", "Research"], correctAnswer: 1, subject: "english" },
      { id: 36, question: "What is a citation?", options: ["Quote", "Credit to source", "Summary", "Opinion"], correctAnswer: 1, subject: "english" },
      { id: 37, question: "What is narrative writing?", options: ["Persuasive", "Storytelling", "Informative", "Descriptive"], correctAnswer: 1, subject: "english" },
      { id: 38, question: "What is persuasive writing?", options: ["Storytelling", "Convince reader", "Inform", "Entertain"], correctAnswer: 1, subject: "english" },
      { id: 39, question: "What is expository writing?", options: ["Storytelling", "Persuasion", "Explain or inform", "Describe"], correctAnswer: 2, subject: "english" },
      { id: 40, question: "What is revision?", options: ["First draft", "Improving content", "Proofreading", "Publishing"], correctAnswer: 1, subject: "english" }
    ]
  },
  {
    id: 5,
    title: "Famous Literature",
    difficulty: "Hard",
    questions: [
      { id: 41, question: "Who wrote 'Romeo and Juliet'?", options: ["Dickens", "Shakespeare", "Austen", "Twain"], correctAnswer: 1, subject: "english" },
      { id: 42, question: "Who wrote '1984'?", options: ["Orwell", "Huxley", "Bradbury", "Vonnegut"], correctAnswer: 0, subject: "english" },
      { id: 43, question: "Who wrote 'Pride and Prejudice'?", options: ["Brontë", "Austen", "Eliot", "Shelley"], correctAnswer: 1, subject: "english" },
      { id: 44, question: "Who wrote 'To Kill a Mockingbird'?", options: ["Steinbeck", "Hemingway", "Lee", "Fitzgerald"], correctAnswer: 2, subject: "english" },
      { id: 45, question: "Who wrote 'The Great Gatsby'?", options: ["Hemingway", "Fitzgerald", "Steinbeck", "Faulkner"], correctAnswer: 1, subject: "english" },
      { id: 46, question: "Who wrote 'Moby Dick'?", options: ["Hawthorne", "Melville", "Poe", "Thoreau"], correctAnswer: 1, subject: "english" },
      { id: 47, question: "Who wrote 'The Odyssey'?", options: ["Virgil", "Homer", "Sophocles", "Euripides"], correctAnswer: 1, subject: "english" },
      { id: 48, question: "Who wrote 'Hamlet'?", options: ["Marlowe", "Shakespeare", "Jonson", "Webster"], correctAnswer: 1, subject: "english" },
      { id: 49, question: "Who wrote 'Jane Eyre'?", options: ["Charlotte Brontë", "Emily Brontë", "Anne Brontë", "George Eliot"], correctAnswer: 0, subject: "english" },
      { id: 50, question: "Who wrote 'The Catcher in the Rye'?", options: ["Kerouac", "Ginsberg", "Salinger", "Burroughs"], correctAnswer: 2, subject: "english" }
    ]
  }
];

// Export data organized by subject with multiple quizzes
export const quizzesBySubject: Record<string, Quiz[]> = {
  science: scienceQuizzes,
  maths: mathsQuizzes,
  law: lawQuizzes,
  finance: financeQuizzes,
  history: historyQuizzes,
  geography: geographyQuizzes,
  "computer-science": computerScienceQuizzes,
  psychology: psychologyQuizzes,
  english: englishQuizzes
};

// Legacy export for backward compatibility (returns first quiz of each subject)
export const quizData: Record<string, Question[]> = {
  science: scienceQuizzes[0]?.questions || [],
  maths: mathsQuizzes[0]?.questions || [],
  law: lawQuizzes[0]?.questions || [],
  finance: financeQuizzes[0]?.questions || [],
  history: historyQuizzes[0]?.questions || [],
  geography: geographyQuizzes[0]?.questions || [],
  "computer-science": computerScienceQuizzes[0]?.questions || [],
  psychology: psychologyQuizzes[0]?.questions || [],
  english: englishQuizzes[0]?.questions || []
};
