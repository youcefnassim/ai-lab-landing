/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'google-blue': '#4285F4',
                'google-red': '#EA4335',
                'google-yellow': '#FBBC05',
                'google-green': '#34A853',
                'bg-light': '#f8f9fa',
            },
            fontFamily: {
                google: ['"Google Sans"', 'Roboto', 'Arial', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 1px 2px 0 rgba(60,64,67,0.302), 0 1px 3px 1px rgba(60,64,67,0.149)',
                'soft-hover': '0 4px 6px 0 rgba(60,64,67,0.302), 0 1px 3px 1px rgba(60,64,67,0.149)',
            }
        },
    },
    plugins: [],
}
