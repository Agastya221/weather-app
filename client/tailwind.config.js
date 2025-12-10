/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f5f7ff',
                    100: '#ebefff',
                    200: '#d6deff',
                    300: '#b8c5ff',
                    400: '#96a3ff',
                    500: '#667eea',
                    600: '#5568d3',
                    700: '#4553b8',
                    800: '#3a4694',
                    900: '#2f3a75',
                },
                secondary: {
                    50: '#fef5ff',
                    100: '#fde9ff',
                    200: '#fbd4ff',
                    300: '#f8b4ff',
                    400: '#f58aff',
                    500: '#f5576c',
                    600: '#dc4e61',
                    700: '#c24556',
                    800: '#a83c4b',
                    900: '#8e333f',
                }
            },
            animation: {
                'float': 'float 20s infinite ease-in-out',
                'pulse-slow': 'pulse 3s infinite',
                'bounce-slow': 'bounce 3s infinite',
                'fade-in': 'fadeIn 0.6s ease-out',
                'slide-down': 'slideDown 0.6s ease-out',
                'scale-in': 'scaleIn 0.5s ease-out',
                'shake': 'shake 0.5s ease-in-out',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
                    '33%': { transform: 'translate(30px, -30px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideDown: {
                    '0%': { opacity: '0', transform: 'translateY(-20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.9)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                shake: {
                    '0%, 100%': { transform: 'translateX(0)' },
                    '25%': { transform: 'translateX(-10px)' },
                    '75%': { transform: 'translateX(10px)' },
                }
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
