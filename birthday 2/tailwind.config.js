tailwind.config = {
  theme: {
    extend: {
      colors: {
        sodaBlue: "#AEE2FF",
        creamWhite: "#F8FCFF",
        mistBlue: "#E0F4FF",
        calmDeepBlue: "#335C81",
        inkPixel: "#1E2A38",
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', '"DotGothic16"', "monospace"],
      },
      boxShadow: {
        pixel: "4px 4px 0 #1E2A38",
        pixelSoft: "3px 3px 0 rgba(30,42,56,0.75)",
      },
      keyframes: {
        floatCloud: {
          "0%": { transform: "translateX(-20%)" },
          "100%": { transform: "translateX(120%)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: ".6" },
        },
      },
      animation: {
        floatCloud: "floatCloud 32s linear infinite",
        flicker: "flicker 1.1s steps(2, end) infinite",
      },
    },
  },
};
