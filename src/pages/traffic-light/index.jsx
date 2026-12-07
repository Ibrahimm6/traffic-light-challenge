import { useEffect, useState } from "react";
import Light from "../../component/light";
import TimerBadge from "../../component/timer-badge";
import "./styles.css";

const AUTO_DURATION = 3;

const LIGHTS = [
  { color: "red", label: "قف", next: "yellow" },
  { color: "yellow", label: "استعد", next: "green" },
  { color: "green", label: "انطلق", next: "red" },
];

const TrafficLightPage = () => {
  const [activeColor, setActiveColor] = useState("red");
  const [isAuto, setIsAuto] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(AUTO_DURATION);

  const currentLight = LIGHTS.find((light) => light.color === activeColor);

  useEffect(() => {
    if (!isAuto) return;

    const timerId = setTimeout(() => {
      if (secondsLeft === 1) {
        setActiveColor(currentLight.next);
        setSecondsLeft(AUTO_DURATION);
      } else {
        setSecondsLeft((prev) => prev - 1);
      }
    }, 1000);

    return () => clearTimeout(timerId);
  }, [isAuto, secondsLeft, currentLight.next]);

  const handleNext = () => {
    setActiveColor(currentLight.next);
    setSecondsLeft(AUTO_DURATION);
  };

  const handleToggleAuto = () => {
    setIsAuto((prev) => !prev);
  };

  return (
    <section className="traffic-page">
      <div className="signal-wrapper">
        <div className="signal-head">
          <div className="traffic-housing">
            {LIGHTS.map((light) => (
              <Light
                key={light.color}
                color={light.color}
                isActive={light.color === activeColor}
              />
            ))}
          </div>

          <div className="signal-timer">
            <TimerBadge
              seconds={secondsLeft}
              color={activeColor}
              isAuto={isAuto}
            />
          </div>
        </div>

        <div className="traffic-pole" />
        <div className="traffic-base" />
      </div>

      <p className={`status-text status-text--${activeColor}`}>
        {currentLight.label}
      </p>

      <div className="traffic-controls">
        <button
          type="button"
          className="traffic-btn traffic-btn--primary"
          onClick={handleNext}
        >
          التالي
        </button>

        <button
          type="button"
          className="traffic-btn"
          onClick={handleToggleAuto}
        >
          {isAuto ? "إيقاف التلقائي" : "تشغيل التلقائي"}
        </button>
      </div>
    </section>
  );
};

export default TrafficLightPage;