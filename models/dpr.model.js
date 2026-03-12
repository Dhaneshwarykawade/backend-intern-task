const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Project = require("./project.model");
const User = require("./user.model");

const DPR = sequelize.define("DailyReport", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  date: DataTypes.DATE,
  work_description: DataTypes.TEXT,
  weather: DataTypes.STRING,
  worker_count: DataTypes.INTEGER,
});

DPR.belongsTo(Project, { foreignKey: "project_id" });
DPR.belongsTo(User, { foreignKey: "user_id" });

module.exports = DPR;