import "./styles.css";

const Light = ({ color, isActive }) => {
  const statusClass = isActive ? "light--active" : "";

  return (
    <div className="light-socket">
      <div className={`light light--${color} ${statusClass}`} />
    </div>
  );
};

export default Light;