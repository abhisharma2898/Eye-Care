const ICONS = {
  doctor: (<><circle cx="12" cy="7.5" r="3.4" /><path d="M5 21c0-4.2 3.1-7 7-7s7 2.8 7 7" /><path d="M12 15.5v3M10.5 17h3" /></>),
  heart: (<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />),
  ring: (<><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.6" /></>),
  eye: (<><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>),
  child: (<><circle cx="12" cy="7.5" r="3.2" /><path d="M5.5 21c0-4 3-7 6.5-7s6.5 3 6.5 7" /></>),
  drop: (<path d="M12 3c3.5 4.2 6 7.2 6 10.2A6 6 0 0 1 6 13.2C6 10.2 8.5 7.2 12 3z" />),
  pulse: (<path d="M3 12h4l2-6 4 12 2-6h6" />),
  medical: (<><circle cx="12" cy="12" r="9" /><path d="M12 7.5v9M7.5 12h9" /></>),
  alert: (<><path d="M12 3.5l9.5 16.5h-19L12 3.5z" /><path d="M12 10v4.5M12 17.4v.1" /></>),
  glasses: (<><circle cx="6.8" cy="14" r="3.8" /><circle cx="17.2" cy="14" r="3.8" /><path d="M10.6 14h2.8M3 14l1.8-7M21 14l-1.8-7" /></>),
  lens: (<><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3.6" /></>),
  lift: (<path d="M12 4l9 5-9 5-9-5 9-5zM3 14l9 5 9-5" />),
  scan: (<><path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" /><path d="M4 12h16" /></>),
  sparkle: (<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" />),
  arrow: (<path d="M5 12h14M13 6l6 6-6 6" />),
  'arrow-up-right': (<path d="M7 17L17 7M8 7h9v9" />),
  check: (<path d="M5 12.5l4.5 4.5L19 7.5" />),
  clipboard: (<><rect x="5.5" y="4.5" width="13" height="16" rx="2" /><path d="M9 4.5h6V7H9zM9 12h6M9 16h4" /></>),
  shield: (<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" />),
  card: (<><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10.5h18M7 15h3" /></>),
  phone: (<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />),
  pin: (<><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  star: (<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" />),
  close: (<path d="M6 6l12 12M18 6L6 18" />),
  menu: (<path d="M4 8h16M4 16h16" />),
  chevron: (<path d="M6 9l6 6 6-6" />),
  plus: (<path d="M12 5v14M5 12h14" />),
  search: (<><circle cx="11" cy="11" r="6" /><path d="M16 16l4 4" /></>),
  calendar: (<><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></>),
  mail: (<><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></>),
}

export default function Icon({ name, size = 22, className = '', strokeWidth = 1.4, ...rest }) {
  const glyph = ICONS[name] ?? ICONS.eye
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      className={className} aria-hidden="true" focusable="false" {...rest}
    >
      {glyph}
    </svg>
  )
}
