interface ExampleCardProps {
  example: {
    name: string;
    type: string;
    specs: Record<string, string>;
    aero?: string;
  };
  color: string;
}

export function ExampleCard({ example, color }: ExampleCardProps) {
  return (
    <div
      className="example-card"
      style={{ "--example-color": color } as React.CSSProperties}
    >
      <div className="example-header">
        <h3>{example.name}</h3>
        <span className="example-type">{example.type}</span>
      </div>

      <div className="example-specs">
        <h4>📊 Details:</h4>
        <div className="specs-grid">
          {Object.entries(example.specs).map(([key, value]) => (
            <div key={key} className="spec-item">
              <span className="spec-key">{key}:</span>
              <span className="spec-value">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {example.aero && (
        <div className="example-aero">
          <h4>💡 Note:</h4>
          <p>{example.aero}</p>
        </div>
      )}
    </div>
  );
}
