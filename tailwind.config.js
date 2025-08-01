// tailwind.config.js
module.exports = {
  plugins: [],
  content: ["./app/**/*.{js,ts,jsx,tsx}","./components/**/*.{js,ts,jsx,tsx}","./src/\*.{html,js}", "./public/*.{html,js,jsx}"],

  // content: [
  //   "./app/**/*.{js,ts,jsx,tsx}",  // ✅ For app directory (Next.js 13+)
  //   "./components/**/*.{js,ts,jsx,tsx}", // ✅ For reusable components
  //   "./pages/**/*.{js,ts,jsx,tsx}",      // If you still use pages/
  // ],
  theme: {
    extend: {},
  }
};
