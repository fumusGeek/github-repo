import { useSelector } from "react-redux";
import { Code, User } from "lucide-react";

const UserProfile = () => {
  const { user } = useSelector((state) => state.app);

  if (!user) return null;

  return (
    <div className="user-profile">
      <div className="user-avatar">
        <img src={user.avatar_url} alt={user.name || user.login} />
      </div>
      <div className="user-info">
        <h2>{user.name || user.login}</h2>
        <p className="username">@{user.login}</p>
        {user.bio && <p className="bio">{user.bio}</p>}
        <div className="user-stats">
          <div className="stat">
            <Code size={16} />
            <span>{user.public_repos} repos</span>
          </div>
          <div className="stat">
            <User size={16} />
            <span>{user.followers} followers</span>
          </div>
          <div className="stat">
            <span>{user.following} following</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
