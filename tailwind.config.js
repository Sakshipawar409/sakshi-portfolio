/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],

    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                dark: {
                    'primary': 'var(--color-primary-dark)',
                    'secondary': 'var(--color-secondary-dark)',
                    
                },
            },
        },
    },
    variants: {
        extend: {
            backgroundColor: ['dark'], 
            textColor: ['dark'], 
        },
    },
}

