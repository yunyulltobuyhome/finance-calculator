/** @type {import('tailwindcss').Config} */

// The palette, radii and type scale are overridden at the token level rather
// than by rewriting several hundred utility classes across the components.
// Tailwind's stock indigo and generous corner radii are the two things that
// make a site look like every other Tailwind site; redefining what those
// tokens mean changes the whole surface from one place.
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
                // Money green: the accent English-language personal finance sites
        // use most, read as trustworthy and calm rather than salesy.
        indigo: {
          50:  '#ECF7F2',
          100: '#D2EEE1',
          200: '#A6DCC4',
          300: '#6FC2A0',
          400: '#3BA27C',
          500: '#1E8763',
          600: '#0F6E50',
          700: '#0B5940',
          800: '#084532',
          900: '#053324',
        },
      },
      borderRadius: {
        // Tight, precise corners. A tax table should look measured, not soft.
        DEFAULT: '2px',
        sm: '2px',
        md: '3px',
        lg: '3px',
        xl: '4px',
        '2xl': '5px',
        '3xl': '6px',
      },
      fontFamily: {
        // Public Sans (from the US Web Design System) for headings and UI:
        // plain, sturdy, very legible at small sizes in tables and forms.
        // Source Serif 4 for article body text, the newspaper reading face
        // UK and US readers associate with long-form money journalism.
        sans: ['"Public Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        display: ['"Public Sans"', 'ui-sans-serif', 'system-ui', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
