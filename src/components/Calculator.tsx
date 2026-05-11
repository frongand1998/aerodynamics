import { useState } from "react";

interface CalculatorInput {
  name: string;
  label: string;
  unit?: string;
  defaultValue: number;
  min?: number;
  max?: number;
}

export interface CalculatorConfig {
  title: string;
  description: string;
  formula: string;
  inputs: CalculatorInput[];
  calculate: (values: Record<string, number>) => number;
  resultLabel: string;
  resultUnit: string;
}

interface CalculatorProps {
  config: CalculatorConfig;
  color: string;
}

export function Calculator({ config, color }: CalculatorProps) {
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(
      config.inputs.map((input) => [input.name, input.defaultValue]),
    ),
  );

  const result = config.calculate(values);

  const handleChange = (inputName: string, newValue: number) => {
    setValues((prev) => ({
      ...prev,
      [inputName]: newValue,
    }));
  };

  return (
    <div
      className="calculator-card"
      style={{ "--calc-color": color } as React.CSSProperties}
    >
      <div className="calculator-header">
        <h3>{config.title}</h3>
        <p className="calculator-description">{config.description}</p>
        <div className="formula-box">
          <span className="formula-label">📐 Formula</span>
          <code>{config.formula}</code>
        </div>
      </div>

      <div className="calculator-inputs">
        <h4>📝 Input Values:</h4>
        <div className="inputs-grid">
          {config.inputs.map((input) => (
            <div key={input.name} className="input-group">
              <label>
                {input.label}
                {input.unit && <span className="unit"> ({input.unit})</span>}
              </label>
              <input
                type="number"
                value={values[input.name]}
                onChange={(e) =>
                  handleChange(input.name, parseFloat(e.target.value) || 0)
                }
                min={input.min}
                max={input.max}
                step="0.1"
                className="calculator-input"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="calculator-result">
        <h4>📊 Result:</h4>
        <div className="result-box">
          <span className="result-label">{config.resultLabel}:</span>
          <span className="result-value">
            {result.toFixed(2)} {config.resultUnit}
          </span>
        </div>
      </div>
    </div>
  );
}
