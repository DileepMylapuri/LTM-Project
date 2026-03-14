export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            fontFamily: {
                heading: ['"Cormorant Garamond"', 'serif'],
                body: ['"DM Sans"', 'sans-serif'],
                accent: ['"Dancing Script"', 'cursive'],
            },
            colors: {
                rose: {
                    50: '#fff1f2', 100: '#ffe4e6', 200: '#fecdd3',
                    300: '#fda4af', 400: '#fb7185', 500: '#f43f5e',
                    600: '#e11d48', 700: '#be123c', 800: '#9f1239', 900: '#881337',
                },
                gold: {
                    100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d',
                    400: '#fbbf24', 500: '#f59e0b', 600: '#d97706',
                },
                cream: {
                    50: '#FDFAF7', 100: '#FAF5F0', 200: '#F5EDE3'
                },
                charcoal: {
                    700: '#374151', 800: '#1f2937', 900: '#111827'
                }
            },
            backgroundImage: {
                'wedding-gradient': 'linear-gradient(135deg, #fff1f2 0%, #fdfaf7 50%, #fef3c7 100%)',
                'hero-gradient': 'linear-gradient(135deg, rgba(136,19,55,0.85) 0%, rgba(245,158,11,0.7) 100%)',
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'shimmer': 'shimmer 2s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                }
            }
        },
    },
    plugins: [],
}