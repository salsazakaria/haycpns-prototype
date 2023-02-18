/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    'index.html',"./**/*.html", "./**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        main: '#2E37A4',
        mainalt: '#3B40C4',
        maintrd: '#3968E1',
        mainlight: '#4D55BC',

        dashside: '#0F172A',
        dashbg: '#0F1626',
        dashbgdark: '#0C1220',
        dashlight: '#1E293B',

        snow: '#F9FAFF',
        purple: '#4D17E2',
        purplelight: '#715EEA',
        bluesky: '#07AFED',
        bluelight: '#6AD4FB',
        bluedark: '#0C145A',

        hijau: '#00BA88',
        merahmuda: '#ED2E7E',
        oren: '#FF7C2C',
        kuning: '#F7E51C',

        greydark: '#171718',
        greyside: '#282828',
        greylight: '#383838',
        grey: '#34364A',

        snowwhite: 'FBFCFD',
      },
      fontFamily: {
        poppins:"'Poppins', sans-serif",
      }
    },
  },
  plugins: [
    require('tailwind-scrollbar'),
    require('@tailwindcss/aspect-ratio'),
  ],
}
