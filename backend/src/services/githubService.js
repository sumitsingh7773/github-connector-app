const axios = require("axios");
const { GITHUB_TOKEN, BASE_URL } = require("../config/config");
const headers = {
  Authorization: `Bearer ${GITHUB_TOKEN}`,
  Accept: "application/vnd.github+json",
};
const getRepositories = async (username) => {
  const res = await axios.get(`${BASE_URL}/users/${username}/repos`, { headers });

  return res.data.map((repo) => ({
    name: repo.name,
    url: repo.html_url,
  }));
};
const createIssue = async (owner, repo, title, body) => {
  const res = await axios.post(
    `${BASE_URL}/repos/${owner}/${repo}/issues`,
    { title, body },
    { headers }
  );

  return res.data;
};
const listIssues = async (owner, repo) => {
  const res = await axios.get(`${BASE_URL}/repos/${owner}/${repo}/issues`, {
    headers,
  });

  return res.data;
};
module.exports = { getRepositories, createIssue, listIssues };