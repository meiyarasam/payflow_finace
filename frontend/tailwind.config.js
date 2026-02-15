/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                fintech: {
                    primary: '#0B1120', // Dark Navy
                    secondary: '#1E293B', // Slate
                    accent: '#06B6D4', // Cyan
                    success: '#10B981', // Emerald
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
