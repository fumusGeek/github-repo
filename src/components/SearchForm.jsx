import { useDispatch, useSelector } from "react-redux";
import { Search } from "lucide-react";
import { fetchUserData, setSearchQuery, resetState } from "../store/slices";
import { useState } from "react";

const SearchForm = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.app);
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = async () => {
    if (!inputValue.trim()) return;

    dispatch(resetState());
    dispatch(setSearchQuery(inputValue));
    dispatch(fetchUserData(inputValue));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="search-form">
      <div className="search-input-container">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter GitHub username..."
          className="search-input"
          disabled={loading}
        />
        <button
          onClick={handleSubmit}
          disabled={loading || !inputValue.trim()}
          className="search-button"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>
    </div>
  );
};

export default SearchForm;
