import React, { useEffect, useRef, useState } from 'react';
import { paletteColors, palettes } from '../../data/palettes';
import './PalettePicker.scss';

const STORE = 'portfolio-palette-teal';
const HEX = /^#[0-9a-f]{6}$/i;
const original = palettes[0].colors;

const isPalette = (value) => value && paletteColors.every(({ key }) => HEX.test(value[key]));

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    return isPalette(saved) ? saved : original;
  } catch {
    return original;
  }
};

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a, b) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
};

// Colours used for words, and what they sit on. 4.5 is the WCAG AA minimum.
const grounds = [
  { key: '--bg', name: 'background' },
  { key: '--surface', name: 'cards' },
  { key: '--deep', name: 'menu' }
];
const warning = (key, colors) => {
  if (grounds.some((ground) => ground.key === key)) return '';
  const names = grounds
    .filter((ground) => contrast(colors[key], colors[ground.key]) < 4.5)
    .map(({ name }) => name);
  return names.length ? `Hard to read on ${names.join(', ')}` : '';
};

const Swatch = ({ id, label, value, note, onChange }) => {
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);

  const type = (text) => {
    setDraft(text);
    const hex = text.trim().replace(/^#?/, '#').toLowerCase();
    if (HEX.test(hex)) onChange(hex);
  };

  return (
    <div className="palette-row">
      <input
        id={`${id}-color`}
        type="color"
        value={value}
        aria-label={`${label} colour`}
        onChange={(event) => onChange(event.target.value)}
      />
      <label htmlFor={`${id}-hex`}>
        {label}
        {note && <em>{note}</em>}
      </label>
      <input
        id={`${id}-hex`}
        type="text"
        value={draft}
        spellCheck="false"
        autoComplete="off"
        maxLength={7}
        onChange={(event) => type(event.target.value)}
        onBlur={() => setDraft(value)}
      />
    </div>
  );
};

const PalettePicker = () => {
  const [open, setOpen] = useState(false);
  const [colors, setColors] = useState(load);
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState('');
  const lastEdit = useRef({ key: '', time: 0 });

  useEffect(() => {
    Object.entries(colors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value);
    });
    try {
      // Only a changed palette is remembered, so a new site default always shows.
      const changed = paletteColors.some(({ key }) => colors[key] !== original[key]);
      if (changed) localStorage.setItem(STORE, JSON.stringify(colors));
      else localStorage.removeItem(STORE);
    } catch {
      // Private windows can refuse storage; the picker still works.
    }
  }, [colors]);

  const change = (next) => {
    setHistory((past) => [...past.slice(-49), colors]);
    setColors(next);
    setStatus('');
  };

  // Dragging in the colour box fires constantly, so it counts as one undo step.
  const edit = (key, value) => {
    const now = Date.now();
    const same = lastEdit.current.key === key && now - lastEdit.current.time < 800;
    lastEdit.current = { key, time: now };
    const next = { ...colors, [key]: value };
    if (same) setColors(next);
    else change(next);
  };

  const undo = () => {
    lastEdit.current.time = 0;
    setColors(history[history.length - 1]);
    setHistory(history.slice(0, -1));
  };

  const asText = paletteColors.map(({ key }) => `${key}: ${colors[key]};`).join('\n');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asText);
      setStatus('Copied. Paste it into the chat.');
    } catch {
      setStatus(asText);
    }
  };

  if (!open) {
    return (
      <button type="button" className="palette-open" onClick={() => setOpen(true)}>
        <span aria-hidden="true">
          {['--bg', '--surface', '--accent', '--accent-2'].map((key) => (
            <i key={key} style={{ background: colors[key] }} />
          ))}
        </span>
        Palette
      </button>
    );
  }

  return (
    <aside className="palette-panel" aria-label="Palette picker">
      <header>
        <h2>Palette</h2>
        <button type="button" onClick={() => setOpen(false)}>Close</button>
      </header>

      <div className="palette-scroll">
        <div className="palette-presets">
          {palettes.map((preset) => (
            <button
              key={preset.name}
              type="button"
              aria-pressed={paletteColors.every(({ key }) => preset.colors[key] === colors[key])}
              onClick={() => change(preset.colors)}
            >
              <span aria-hidden="true">
                {['--bg', '--surface', '--accent', '--accent-2'].map((key) => (
                  <i key={key} style={{ background: preset.colors[key] }} />
                ))}
              </span>
              {preset.name}
            </button>
          ))}
        </div>

        {paletteColors.map(({ key, label }) => (
          <Swatch
            key={key}
            id={`palette${key}`}
            label={label}
            value={colors[key]}
            note={warning(key, colors)}
            onChange={(value) => edit(key, value)}
          />
        ))}
      </div>

      <footer>
        <button type="button" onClick={undo} disabled={!history.length}>Undo</button>
        <button type="button" onClick={() => change(original)}>Reset</button>
        <button type="button" onClick={copy}>Copy colours</button>
        <output>{status}</output>
      </footer>
    </aside>
  );
};

export default PalettePicker;
