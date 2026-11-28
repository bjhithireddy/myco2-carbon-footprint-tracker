import { useState } from 'react';
import {
  TRANSPORT_OPTIONS,
  FOOD_OPTIONS,
  LIFESTYLE_PURCHASE_OPTIONS,
  getCalculatorDefaultsForAge,
  getCalculatorPromptsForAge,
  validateCalculatorInputs,
  calculateDailyFootprint,
} from '../utils/carbonCalculator';

const LOG_KEY = 'myco2_calculator_logs_v1';

const box = {
  background: '#ffffff',
  border: '1px solid #e3eae4',
  borderRadius: '16px',
  padding: '16px',
  marginBottom: '14px',
};

const inputStyle = {
  width: '100%',
  padding: '11px',
  borderRadius: '10px',
  border: '1px solid #dce5dd',
  background: '#fff',
  boxSizing: 'border-box',
  marginTop: '6px',
};

function Field({ label, children }) {
  return (
    <label style={{ display: 'block', marginBottom: '14px', fontSize: '13px' }}>
      {label}
      {children}
    </label>
  );
}

export default function CarbonCalculator({ ageGroupId = 'campus' }) {
  const [inputs, setInputs] = useState(() =>
    getCalculatorDefaultsForAge(ageGroupId),
  );
  const [logs, setLogs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [saved, setSaved] = useState(false);

  const prompts = getCalculatorPromptsForAge(ageGroupId);
  const validation = validateCalculatorInputs(inputs);
  const result = validation.valid
    ? calculateDailyFootprint(inputs, logs, ageGroupId)
    : null;

  function update(key, value) {
    setInputs((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  function numberField(key, label, min, max, step = 1) {
    return (
      <Field label={label}>
        <input
          type="number"
          value={inputs[key]}
          min={min}
          max={max}
          step={step}
          onChange={(e) => update(key, e.target.value)}
          style={inputStyle}
        />
      </Field>
    );
  }

  function selectField(key, label, options) {
    return (
      <Field label={label}>
        <select
          value={inputs[key]}
          onChange={(e) => update(key, e.target.value)}
          style={inputStyle}
        >
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>
    );
  }

  function saveCheckIn() {
    if (!validation.valid) return;

    const newLog = calculateDailyFootprint(inputs, logs, ageGroupId);
    const updated = [newLog, ...logs].slice(0, 30);

    setLogs(updated);
    localStorage.setItem(LOG_KEY, JSON.stringify(updated));
    setSaved(true);
  }

  return (
    <div style={{ padding: '0 2px' }}>
      <section style={box}>
        <p style={{ color: '#65816c', fontSize: '11px', letterSpacing: '1px' }}>
          MYCO2 · DAILY CHECK-IN
        </p>
        <h2 style={{ color: '#294b37', margin: '8px 0' }}>{prompts.title}</h2>
        <p style={{ color: '#607568', fontSize: '13px' }}>{prompts.subtitle}</p>
      </section>

      <section style={box}>
        <h3>🚍 Transport</h3>
        {selectField('transportMode', prompts.transportLabel, TRANSPORT_OPTIONS)}
        {numberField('commuteKm', 'Distance travelled (km)', 0, 500, 0.5)}
      </section>

      <section style={box}>
        <h3>🍽️ Food & drinks</h3>
        {selectField('foodType', prompts.foodLabel, FOOD_OPTIONS)}
        {numberField('mealsCount', 'Meals eaten', 1, 10)}
        {numberField('packagedDrinks', 'Disposable cups / bottles', 0, 15)}
      </section>

      <section style={box}>
        <h3>⚡ Energy</h3>
        <Field label="Electricity estimate method">
          <select
            value={inputs.energyInputMode}
            onChange={(e) => update('energyInputMode', e.target.value)}
            style={inputStyle}
          >
            <option value="appliances">AC and appliance hours</option>
            <option value="kwh">Electricity units (kWh)</option>
          </select>
        </Field>

        {inputs.energyInputMode === 'kwh'
          ? numberField('electricityKwh', 'Electricity (kWh)', 0, 200, 0.1)
          : <>
              {numberField('acHours', 'AC hours', 0, 24, 0.5)}
              {numberField('screenHours', 'Fan / screen hours', 0, 24, 0.5)}
            </>}

        <label style={{ fontSize: '13px' }}>
          <input
            type="checkbox"
            checked={inputs.standbyOff}
            onChange={(e) => update('standbyOff', e.target.checked)}
          />{' '}
          I switch off unused devices
        </label>
      </section>

      <section style={box}>
        <h3>🛍️ Shopping & lifestyle</h3>
        {selectField('lifestyleType', prompts.lifestyleLabel, LIFESTYLE_PURCHASE_OPTIONS)}
        {numberField('shoppingCount', 'Number of items / orders', 0, 20)}
      </section>

      {!validation.valid && (
        <section style={{ ...box, background: '#fff5f0' }}>
          <h3>Please check your inputs</h3>
          {Object.values(validation.errors).map((error, i) => (
            <p key={i} style={{ color: '#a04428', fontSize: '13px' }}>{error}</p>
          ))}
        </section>
      )}

      {result && (
        <>
          <section style={{ ...box, background: '#eaf4ed', textAlign: 'center' }}>
            <p style={{ color: '#56745f', fontSize: '12px' }}>ESTIMATED DAILY FOOTPRINT</p>
            <h1 style={{ color: '#2d6244', fontSize: '38px' }}>{result.dailyTotalKg} kg</h1>
            <p>CO₂e per day</p>
            <p>Weekly: {result.weeklyProjectedKg} kg</p>
            <p>Monthly: {result.monthlyProjectedKg} kg</p>
          </section>

          <section style={box}>
            <h3>Footprint breakdown</h3>
            {Object.entries(result.categoryEmissions).map(([name, value]) => {
              const percent = result.dailyTotalKg
                ? (value / result.dailyTotalKg) * 100
                : 0;
              return (
                <div key={name} style={{ marginBottom: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span>{name}</span>
                    <span>{value} kg</span>
                  </div>
                  <div style={{ height: '8px', background: '#e8eee9', borderRadius: '10px', marginTop: '5px' }}>
                    <div style={{ width: `${percent}%`, height: '8px', background: '#70977c', borderRadius: '10px' }} />
                  </div>
                </div>
              );
            })}
          </section>

          <section style={box}>
            <h3>Suggestions for you 🌱</h3>
            {result.suggestions.map((suggestion) => (
              <div key={suggestion.id} style={{ padding: '10px 0', borderBottom: '1px solid #edf0ed' }}>
                <strong style={{ color: '#345640,', fontSize: '14px' }}>{suggestion.title}</strong>
                <p style={{ fontSize: '12px', color: '#627568' }}>{suggestion.description}</p>
                <p style={{ fontSize: '12px', color: '#438260' }}>{suggestion.impact}</p>
              </div>
            ))}
          </section>

          <section style={box}>
            <h3>Previous check-in</h3>
            <p style={{ fontSize: '13px', color: '#617568' }}>{result.comparison.label}</p>
          </section>
        </>
      )}

      <button
        onClick={saveCheckIn}
        disabled={!validation.valid}
        style={{
          width: '100%',
          padding: '15px',
          borderRadius: '28px',
          border: 'none',
          background: '#315b42',
          color: 'white',
          fontWeight: 'bold',
          cursor: 'pointer',
          marginBottom: '10px',
        }}
      >
        Save today's check-in
      </button>

      <button
        onClick={() => {
          setInputs(getCalculatorDefaultsForAge(ageGroupId));
          setSaved(false);
        }}
        style={{
          width: '100%',
          padding: '13px',
          borderRadius: '28px',
          border: '1px solid #dce5dd',
          background: 'white',
          color: '#45604e',
          cursor: 'pointer',
          marginBottom: '12px',
        }}
      >
        Reset
      </button>

      {saved && (
        <p style={{ textAlign: 'center', color: '#438260', fontSize: '13px' }}>
          Check-in saved on this device ✓
        </p>
      )}
    </div>
  );
}