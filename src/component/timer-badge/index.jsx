import "./styles.css";

const TimerBadge = ({ seconds, color, isAuto }) => {
  const displayValue = isAuto ? seconds : "--";
  const pausedClass = isAuto ? "" : "timer-badge--paused";

  return (
    <div className="timer-connector">
      <div className="timer-arm" />
      <div className={`timer-badge timer-badge--${color} ${pausedClass}`}>
        <span className="timer-number">{displayValue}</span>
      </div>
    </div>
  );
};

export default TimerBadge;