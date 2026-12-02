const stroke = 'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';

function icon(body) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ${stroke}>${body}</svg>`;
}

export const ICONS = {
  length: icon('<path d="M4 8h16v8H4z"/><path d="M8 8v3M12 8v4M16 8v3"/>'),
  mass: icon('<path d="M12 4v2"/><path d="M8 7h8l1 12H7L8 7z"/><path d="M9 11h6"/>'),
  temperature: icon('<path d="M10 14.5V6a2 2 0 1 1 4 0v8.5a3.5 3.5 0 1 1-4 0z"/><path d="M12 10v5"/>'),
  volume: icon('<path d="M8 4h8l-1 16H9L8 4z"/><path d="M8.5 9h7"/>'),
  area: icon('<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 15l3-6 3 6"/>'),
  speed: icon('<path d="M5 16a7 7 0 1 1 14 0"/><path d="M12 16l4-4"/><path d="M7 19h10"/>'),
  time: icon('<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5L15 15"/>'),
  data: icon('<rect x="6" y="4" width="12" height="16" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>'),
  energy: icon('<path d="M13 3L6 13h5l-1 8 8-12h-5l0-6z"/>'),
  pressure: icon('<circle cx="12" cy="12" r="8"/><path d="M12 12l3-4"/><path d="M12 7v1"/>'),
  power: icon('<path d="M9 8V4M15 8V4"/><path d="M8 8h8v5a4 4 0 0 1-8 0V8z"/><path d="M12 17v3"/>'),
  angle: icon('<path d="M5 18h14"/><path d="M5 18L17 7"/><path d="M8 18a4 4 0 0 1 3.2-3.9"/>'),
  frequency: icon('<path d="M3 12h2l2-5 3 10 2-5h2l2 3 1-1h2"/>'),
  fuel: icon('<path d="M12 3s5 5.2 5 9a5 5 0 0 1-10 0c0-3.8 5-9 5-9z"/>'),
  force: icon('<path d="M4 12h12"/><path d="M13 7l5 5-5 5"/><path d="M4 7v10"/>'),
  cooking: icon('<path d="M8 10h8v2a4 4 0 0 1-8 0v-2z"/><path d="M12 16v3M9 20h6"/><path d="M8 7V4M12 7V3M16 7V4"/>')
};

export const LOGO = `<svg class="logo" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
  <rect x="1" y="1" width="30" height="30" rx="8" fill="currentColor"/>
  <path d="M7 18h5.2l1.6-4 2.7 7 1.7-4H25" fill="none" stroke="#fff7ef" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="23.5" cy="9" r="1.6" fill="#ffb089"/>
</svg>`;
