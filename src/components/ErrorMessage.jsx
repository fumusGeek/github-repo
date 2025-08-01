import { useSelector } from "react-redux";

const ErrorMessage = () => {
  const { error } = useSelector((state) => state.app);

  if (!error) return null;

  return (
    <div className="error-message">
      <p>{error}</p>
    </div>
  );
};

export default ErrorMessage;
