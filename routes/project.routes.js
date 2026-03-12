const router = require("express").Router();
const project = require("../controllers/project.controller");
const dpr = require("../controllers/dpr.controller");
const auth = require("../middleware/auth.middleware");

router.post("/", auth, project.createProject);
router.get("/", auth, project.getProjects);
router.get("/:id", auth, project.getProject);
router.put("/:id", auth, project.updateProject);
router.delete("/:id", auth, project.deleteProject);

router.post("/:id/dpr", auth, dpr.createDPR);
router.get("/:id/dpr", auth, dpr.getDPRs);

module.exports = router;