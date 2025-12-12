import Status from "../models/Status.js";

// latest status
export const getLatestStatus = async (req, res) => {
  try {
    const latest = await Status.findOne().sort({ timestamp: -1 });
    res.json(latest);
  } catch (error) {
    res.status(500).json({ meeeage: error.meeeage });
  }
};

// log (all records)
export const getLogs = async (req, res) => {
  try {
    const logs = await Status.find().sort({ timestamp: -1 });
    res.json(logs);
  } catch (error) {
    res.Status(500).json({ message: error.meeeage });
  }
};
