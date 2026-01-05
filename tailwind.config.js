/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'potato-bg': '#FFF8E7', // Cream
                'potato-text': '#5D4037', // Earthy Brown
                'potato-soft': '#8D6E63', // Lighter Brown
                'potato-yellow': '#FFC107', // Golden
                'potato-red': '#FF6B6B', // Ketchup
                'potato-green': '#8BC34A', // Salad (just kidding, garnish)
                // Keeping legacy names mapped to new theme for safety, or just removing if I update all files. 
                // Let's keep them but updated to match the vibe.
                'potato-raw': '#FFC107', // Now Yellow
                'potato-baked': '#D7CCC8', // Light Brownish
                'potato-fries': '#FF6B6B', // Red accent
                'potato-dark': '#5D4037', // Brown text
            },
            fontFamily: {
                sans: ['"Comic Neue"', '"Assistant"', 'cursive', 'sans-serif'], // Fun fonts
            },
            animation: {
                'wiggle': 'wiggle 1s ease-in-out infinite',
                'bounce-slow': 'bounce 3s infinite',
            },
            keyframes: {
                wiggle: {
                    '0%, 100%': { transform: 'rotate(-3deg)' },
                    '50%': { transform: 'rotate(3deg)' },
                }
            }
        },
    },
    plugins: [],
}
