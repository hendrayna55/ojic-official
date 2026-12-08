import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',

    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#FDF3F1',
                    100: '#FBE3DF',
                    500: '#E2462D',
                    600: '#D23118',
                    700: '#AE2A19',
                    800: '#8B2A23',
                    950: '#3F100D',
                },
                blush: {
                    200: '#F2D4CF',
                    300: '#E6B8B1',
                },
                cream: {
                    50: '#FFFEFA',
                    100: '#FEF4EA',
                },
                indigo: {
                    900: '#24364B',
                },
                matcha: {
                    800: '#566B4F',
                },
                ink: {
                    900: '#292724',
                },
                gold: {
                    500: '#B99A5B',
                },
            },
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
                hero: [
                    '"Yuji Boku"',
                    '"Hiragino Mincho ProN"',
                    '"Yu Mincho"',
                    'serif',
                ],
                display: [
                    '"Shippori Mincho B1"',
                    '"Hiragino Mincho ProN"',
                    '"Yu Mincho"',
                    'serif',
                ],
                japanese: [
                    '"Zen Kaku Gothic New"',
                    '"Hiragino Sans"',
                    '"Yu Gothic"',
                    'sans-serif',
                ],
            },
            borderRadius: {
                card: '1rem',
            },
            maxWidth: {
                'ojic-container': '72rem',
            },
        },
    },

    plugins: [forms],
};
