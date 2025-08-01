import { useDispatch, useSelector } from "react-redux";
import { ExternalLink, Star, GitFork, Calendar } from "lucide-react";
import { setSelectedRepo, fetchReadme } from "../store/slices";
import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css";

const RepositoryList = () => {
  const dispatch = useDispatch();
  const { repositories, selectedRepo, user } = useSelector(
    (state) => state.app
  );

  const handleRepoClick = async (repo) => {
    dispatch(setSelectedRepo(repo));
    dispatch(
      fetchReadme({
        username: user.login,
        repoName: repo.name,
        branch: repo.default_branch,
      })
    );
  };

  if (repositories.length === 0) return null;

  return (
    <div className="repository-list">
      <h3>Repositories ({repositories.length})</h3>
      <SimpleBar style={{ maxHeight: 580 }}>
        <div className="repo-grid">
          {repositories.map((repo) => (
            <div
              key={repo.id}
              className={`repo-card ${
                selectedRepo?.id === repo.id ? "selected" : ""
              }`}
              onClick={() => handleRepoClick(repo)}
            >
              <div className="repo-header">
                <h4>{repo.name}</h4>
                <ExternalLink size={16} className="external-link" />
              </div>
              {repo.description && (
                <p className="repo-description">{repo.description}</p>
              )}
              <div className="repo-meta">
                {repo.language && (
                  <span className="language">{repo.language}</span>
                )}
                <div className="repo-stats">
                  <span className="stat">
                    <Star size={14} />
                    {repo.stargazers_count}
                  </span>
                  <span className="stat">
                    <GitFork size={14} />
                    {repo.forks_count}
                  </span>
                </div>
              </div>
              <div className="repo-date">
                <Calendar size={14} />
                Updated {new Date(repo.updated_at).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </SimpleBar>
    </div>
  );
};

export default RepositoryList;
