const stats = [
  { value: "LLDPE Film", label: "Premium grade material" },
  { value: "Up to 350%", label: "Machine stretch rate" },
  { value: "3 & 5 Layer", label: "Cast line technology" },
  { value: "500–1000 mm", label: "Width range available" },
];

export default function Stats() {
  return (
    <div className="wrap stats">
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
