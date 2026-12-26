const metrics = [
  { value: "75 Tons", label: "Monthly manufacturing capacity" },
  { value: "India + Global", label: "Market focus" },
  { value: "Customised", label: "Film requirements" },
  { value: "B2B Focus", label: "Business supply partnerships" },
];

export default function Metrics() {
  return (
    <div className="metrics">
      <div className="wrap metricgrid">
        {metrics.map((m) => (
          <div className="metric" key={m.label}>
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
