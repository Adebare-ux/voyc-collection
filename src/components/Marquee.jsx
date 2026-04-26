export function Marquee() {
  const items = [
    "VOYC",
    "AMPLIFY YOUR VOICE",
    "NEW COLLECTION",
    "2026 DROP",
    "AMPLIFY YOUR STYLE",
  ];
  const doubled = [...items, ...items];
  return (
    <div className="mq-bar">
      <div className="mq-t">
        {doubled.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}
