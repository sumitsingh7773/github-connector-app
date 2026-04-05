const {
  getRepositories,
  createIssue,
  listIssues,
} = require("../services/githubService");

const fetchRepos = async (req, res) => {
  try {
    const data = await getRepositories(req.params.username);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createIssueHandler = async (req, res) => {
  try {
    const { owner, repo, title, body } = req.body;

    if (!owner || !repo || !title) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const data = await createIssue(owner, repo, title, body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const fetchIssues = async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const data = await listIssues(owner, repo);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { fetchRepos, createIssueHandler, fetchIssues };