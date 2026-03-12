const Project = require("../models/project.model");

exports.createProject = async (req, res) => {
  const project = await Project.create({
    ...req.body,
    created_by: req.user.id,
  });

  res.status(201).json(project);
};

exports.getProjects = async (req, res) => {
  const projects = await Project.findAll();
  res.json(projects);
};

exports.getProject = async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  res.json(project);
};

exports.updateProject = async (req, res) => {
  await Project.update(req.body, { where: { id: req.params.id } });
  res.json({ message: "Updated" });
};

exports.deleteProject = async (req, res) => {
  await Project.destroy({ where: { id: req.params.id } });
  res.json({ message: "Deleted" });
};