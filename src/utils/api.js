async function searchUser(username) {
  const response = await fetch(`https://api.github.com/users/${username}`);
  if (!response.ok) {
    throw new Error("User not found");
  }
  return response.json();
}

async function getUserRepositories(username) {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=30`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch repositories");
  }
  return response.json();
}

async function getReadme(username, repoName, branch = "main") {
  try {
    const response = await fetch(
      `https://api.github.com/repos/${username}/${repoName}/readme`
    );
    if (!response.ok) {
      const masterResponse = await fetch(
        `https://api.github.com/repos/${username}/${repoName}/contents/README.md?ref=master`
      );
      if (!masterResponse.ok) {
        return "No README found";
      }
      const data = await masterResponse.json();
      return atob(data.content);
    }
    const data = await response.json();
    return atob(data.content);
  } catch (error) {
    return "No README found";
  }
}

export { searchUser, getUserRepositories, getReadme };
