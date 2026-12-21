import { safetyLessons } from './safety-lessons.mjs';

const planning = 'https://www.australiancurriculum.edu.au/content/dam/en/curriculum/ac-version-9/downloads/digital-technologies-in-focus/resources/planning/';
const digitalSources = [
  planning + 'Yr%203%20and%20Yr%204%20Digital%20Technologies%20Line%20of%20Sight%20v9.0.docx',
  planning + 'Yr%205%20and%20Yr%206%20Digital%20Technologies%20Line%20of%20Sight%20v9.0.docx'
];

export const bands = ['Years 3 and 4', 'Years 5 and 6'];
export const lessons = {
  rover: {
    name: 'Rover Rescue', subject: 'Digital Technologies', image: 'rover.svg', next: 'map',
    intro: 'Deliver the watering can to the school veggie patch.', invitation: 'Beep! Ready to drive?',
    curriculum: [
      {
        code: 'AC9TDI4P02', focus: 'Children follow instructions in order. This activity covers sequencing only.',
        link: digitalSources[0],
        evidence: 'The student predicted which turn would send the rover towards a garden bed, then tested a correction.'
      },
      {
        code: 'AC9TDI6P02', focus: 'Children use a loop to repeat a move. The rover follows one route without making decisions.',
        link: digitalSources[1],
        evidence: 'The student replaced two moves with a repeat block, then reused it on a new map.'
      }
    ],
    challenges: [
      [
        { name: 'Carrot corner', rows: ['##.G', '##.#', 'S..#'], facing: 1 },
        { name: 'Bean bend', rows: ['#..S', '#.##', 'G.##'], facing: 3 },
        { name: 'Pumpkin path', rows: ['S###', '...#', '##.G'], facing: 2 }
      ],
      [
        { name: 'Lettuce lane', rows: ['##..G', '##.##', '...##', 'S####'], facing: 0 },
        { name: 'Radish road', rows: ['S..##', '##.#G', '##.#.', '##...'], facing: 1 },
        { name: 'Tomato trail', rows: ['#...S', '#.###', '#...#', '###.G'], facing: 3 }
      ]
    ]
  },
  shade: {
    name: 'Shade Makers', subject: 'Design and Technologies', image: 'shelter.svg', next: 'brief',
    intro: 'Build a shady reading corner for our school.', invitation: 'Let’s build a roof!',
    curriculum: [
      {
        code: 'AC9TDE4P04', focus: 'Children compare fabrics against a shade target. Ask how reusing a canopy could reduce waste.',
        link: 'https://www.australiancurriculum.edu.au/resources/work-samples/technologies/digital-technologies/years-3-and-4/ws01-digital-project-rescuing-rapunzel/',
        evidence: 'The student kept the roof shape the same and compared the number of reading mats shaded by each material.'
      },
      {
        code: 'AC9TDE6P04', focus: 'Children test how much shade and rainwater they can get for their budget. Ask which target the class would change.',
        link: planning + 'v9%20Year%205%20And%20Year%206%20Design%20and%20Technologies%20Line%20of%20Sight.docx',
        evidence: 'The student compared two affordable designs and explained why one gave more shade but collected less rain.'
      }
    ],
    challenges: [
      [
        { name: 'Lunch club', shade: 4 },
        { name: 'Story circle', shade: 5 },
        { name: 'Reading buddies', shade: 3 }
      ],
      [
        { name: 'Garden club', shade: 3, water: 2, budget: 7 },
        { name: 'Dry spell', shade: 3, water: 3, budget: 9 },
        { name: 'Book week', shade: 4, water: 1, budget: 7 }
      ]
    ]
  },
  ...safetyLessons(digitalSources)
};

export const materials = [
  { name: 'Mesh', cost: 2, shade: 2, water: 0, colour: '#29979e' },
  { name: 'Canvas', cost: 5, shade: 4, water: 1, colour: '#e86344' },
  { name: 'Reused tarp', cost: 4, shade: 3, water: 2, colour: '#7053b5' }
];
export const shapes = [
  { name: 'Wide', cost: 3, shade: 1, water: 0 },
  { name: 'Sloping', cost: 2, shade: 0, water: 2 }
];
export const jokes = [
  ['Why did the computer put on a jumper?', 'It left its Windows open!'],
  ['What’s a robot’s favourite snack?', 'Microchips!'],
  ['Why did the tablet go to sleep?', 'It needed to recharge its batteries!']
];
