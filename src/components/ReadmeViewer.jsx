import { useSelector } from "react-redux";
import { Book, Github } from "lucide-react";

const ReadmeViewer = () => {
  const { selectedRepo, readme, loading } = useSelector((state) => state.app);

  if (!selectedRepo) {
    return (
      <div className="readme-placeholder">
        <Book size={48} />
        <h3>Select a repository</h3>
        <p>Choose a repository from the list to view its README</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="readme-loading">
        <div className="spinner"></div>
        <p>Loading README...</p>
      </div>
    );
  }

  return (
    <div className="readme-viewer">
      <div className="readme-header">
        <h3>
          <Book size={20} />
          {selectedRepo.name} README
        </h3>
        <a
          href={selectedRepo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="view-on-github"
        >
          <Github size={16} />
          View on GitHub
        </a>
      </div>
      <div className="readme-content">
        <pre>{readme}</pre>
      </div>
    </div>
  );
};

export default ReadmeViewer;
