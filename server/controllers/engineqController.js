import EngineQ from '../models/EngineQ.js';

// ------  competencies dropdown  ------
export const getCompetencies = async (req, res) => {
  try {
    const list = await EngineQ.distinct('competency');
    res.json(list.sort());
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// ------  random session  ------
export const getSession = async (req, res) => {
  try {
    const { competency, amount } = req.query;
    if (!competency || !amount || amount < 1)
      return res.status(400).json({ message: 'Missing or bad params' });

    const size = Math.min(Number(amount), 100);
    const questions = await EngineQ.aggregate([
      { $match: { competency } },
      { $sample: { size } },
      { $project: { _id: 0, __v: 0 } },
    ]);

    res.json({ results: questions });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

