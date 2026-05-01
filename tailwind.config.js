/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors: {
            "on-primary-fixed": "#241a00",
            "outline-variant": "#4d4635",
            "on-tertiary-container": "#254188",
            "tertiary-fixed": "#dbe1ff",
            "surface-container-high": "#2d2a21",
            "on-tertiary-fixed-variant": "#27438a",
            "tertiary": "#bfcdff",
            "on-secondary": "#382f1e",
            "surface-container-highest": "#38342b",
            "outline": "#99907c",
            "on-secondary-fixed-variant": "#4f4533",
            "on-tertiary-fixed": "#00174b",
            "primary-fixed-dim": "#e9c349",
            "inverse-surface": "#eae1d4",
            "primary-fixed": "#ffe088",
            "surface-container-lowest": "#110e07",
            "surface": "#16130b",
            "surface-tint": "#e9c349",
            "surface-container": "#231f17",
            "on-surface": "#eae1d4",
            "on-background": "#eae1d4",
            "secondary-fixed": "#f0e0c8",
            "on-primary": "#3c2f00",
            "surface-container-low": "#1f1b13",
            "surface-dim": "#16130b",
            "surface-bright": "#3d392f",
            "error": "#ffb4ab",
            "inverse-on-surface": "#343027",
            "error-container": "#93000a",
            "on-secondary-fixed": "#221b0b",
            "surface-variant": "#38342b",
            "background": "#16130b",
            "inverse-primary": "#735c00",
            "tertiary-fixed-dim": "#b4c5ff",
            "on-error": "#690005",
            "on-primary-container": "#554300",
            "tertiary-container": "#97b0ff",
            "on-surface-variant": "#d0c5af",
            "secondary-container": "#524835",
            "primary-container": "#d4af37",
            "secondary-fixed-dim": "#d3c5ad",
            "on-error-container": "#ffdad6",
            "secondary": "#d3c5ad",
            "primary": "#f2ca50",
            "on-tertiary": "#082b72",
            "on-secondary-container": "#c5b79f",
            "on-primary-fixed-variant": "#574500"
        },
        borderRadius: {
            "DEFAULT": "0.125rem",
            "lg": "0.25rem",
            "xl": "0.5rem",
            "full": "0.75rem"
        },
        spacing: {
            "margin-edge": "64px",
            "glass-padding": "32px",
            "unit": "8px",
            "gutter": "24px"
        },
        fontFamily: {
            "ui-label-caps": ["Montserrat", "sans-serif"],
            "display-hero": ["Playfair Display", "serif"],
            "body-prose": ["Manrope", "sans-serif"],
            "h1-museum": ["Playfair Display", "serif"],
            "caption-italic": ["Playfair Display", "serif"],
            "h2-collection": ["Playfair Display", "serif"]
        },
        fontSize: {
            "ui-label-caps": ["0.75rem", { "lineHeight": "1rem", "letterSpacing": "0.2em", "fontWeight": "600" }],
            "display-hero": ["4.5rem", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "400" }],
            "body-prose": ["1rem", { "lineHeight": "1.7", "letterSpacing": "0.01em", "fontWeight": "300" }],
            "h1-museum": ["2.5rem", { "lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "400" }],
            "caption-italic": ["0.875rem", { "lineHeight": "1.4", "fontWeight": "400" }],
            "h2-collection": ["1.75rem", { "lineHeight": "1.3", "fontWeight": "400" }]
        }
    }
  },
  plugins: [],
}
