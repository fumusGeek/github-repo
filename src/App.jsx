import React from "react";
import { Provider } from "react-redux";
import { useSelector } from "react-redux";
import { Github } from "lucide-react";
import store from "./store/store";
import SearchForm from "./components/SearchForm";
import UserProfile from "./components/UserProfile";
import RepositoryList from "./components/RepositoryList";
import ReadmeViewer from "./components/ReadmeViewer";
import ErrorMessage from "./components/ErrorMessage";

const App = () => {
  const { user, loading, error } = useSelector((state) => state.app);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>
            <Github size={32} />
            GitHub Projects Viewer
          </h1>
          <SearchForm />
        </div>
      </header>

      <main className="app-main">
        <ErrorMessage />

        {user && (
          <div className="content-layout">
            <aside className="sidebar">
              <UserProfile />
              <RepositoryList />
            </aside>
            <section className="main-content">
              <ReadmeViewer />
            </section>
          </div>
        )}

        {!user && !loading && !error && (
          <div className="welcome-message">
            <Github size={64} />
            <h2>Welcome to GitHub Projects Viewer</h2>
            <p>
              Search for any GitHub username to explore their repositories and
              README files
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
