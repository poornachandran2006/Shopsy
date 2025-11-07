// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        // Smooth slider: each slide approximately 5s visible, smooth transition between
        slider: {
          "0%": { transform: "translateX(0%)" },
          "16.66%": { transform: "translateX(0%)" },      // hold first
          "20%": { transform: "translateX(-100%)" },      // transition to second

          "36.66%": { transform: "translateX(-100%)" },   // hold second
          "40%": { transform: "translateX(-200%)" },      // transition to third

          "56.66%": { transform: "translateX(-200%)" },   // hold third
          "60%": { transform: "translateX(-300%)" },      // transition to duplicate1

          "76.66%": { transform: "translateX(-300%)" },   // hold duplicate1
          "80%": { transform: "translateX(-400%)" },      // transition to duplicate2

          "96.66%": { transform: "translateX(-400%)" },   // hold duplicate2
          "100%": { transform: "translateX(-500%)" },     // transition to duplicate3/end
        },
      },
      // 6 slides × (~5s visible + short ease) = ~30s
      animation: {
        slider: "slider 30s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
