const express = require("express");
const router = express.Router();

const {
  fetchRepos,
  createIssueHandler,
  fetchIssues,
} = require("../controllers/githubController");

/**
 * @swagger
 * /api/github/repos/{username}:
 *   get:
 *     summary: Fetch repositories for a user
 *     tags: [GitHub]
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         description: GitHub username
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of repositories
 *       500:
 *         description: Server error
 */
router.get("/repos/:username", fetchRepos);


/**
 * @swagger
 * /api/github/create-issue:
 *   post:
 *     summary: Create a GitHub issue
 *     tags: [GitHub]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - owner
 *               - repo
 *               - title
 *             properties:
 *               owner:
 *                 type: string
 *                 example: sumitsingh7773
 *               repo:
 *                 type: string
 *                 example: github-connector-app
 *               title:
 *                 type: string
 *                 example: Test Issue
 *               body:
 *                 type: string
 *                 example: Created via API
 *     responses:
 *       200:
 *         description: Issue created successfully
 *       400:
 *         description: Bad request
 *       500:
 *         description: Server error
 */
router.post("/create-issue", createIssueHandler);


/**
 * @swagger
 * /api/github/issues/{owner}/{repo}:
 *   get:
 *     summary: List issues from a repository
 *     tags: [GitHub]
 *     parameters:
 *       - in: path
 *         name: owner
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: repo
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of issues
 *       500:
 *         description: Server error
 */
router.get("/issues/:owner/:repo", fetchIssues);

module.exports = router;