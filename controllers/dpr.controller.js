const DPR = require("../models/dpr.model");

exports.createDPR = async (req, res) => {
  const dpr = await DPR.create({
    ...req.body,
    project_id: req.params.id,
    user_id: req.user.id,
  });

  res.status(201).json(dpr);
};

exports.getDPRs = async (req, res) => {
  const reports = await DPR.findAll({
    where: { project_id: req.params.id },
  });

  res.json(reports);
};