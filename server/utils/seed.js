import EngineQ from '../models/EngineQ.js';

const seed = async () => {
  const exists = await EngineQ.countDocuments();
  if (exists) return;

  const sample = [
    {
      competency: 'COMPETENCY 8',
      question: 'Which file is used for sharpening a tool?',
      correct_answer: 'A single cut file',
      incorrect_answers: ['Only a double bastard cut file', 'A triple cut file', 'Any bastard cut file'],
      category: 'Tools & Files',
    },
    {
      competency: 'COMPETENCY 8',
      question: 'What fitting is ideal for large-diameter pipes of equal length?',
      correct_answer: 'Union',
      incorrect_answers: ['Nipples', 'Flange', 'Standard coupling'],
      category: 'Pipe Fittings',
    },
    // …add the rest of the 5+ samples we generated earlier
  ];

  await EngineQ.insertMany(sample);
  console.log('Sample data inserted');
};

export default seed;