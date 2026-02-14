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
                primary: "#6366F1",
                "primary-dark": "#4f52c9",
                "background-light": "#F8FAFC",
                "background-dark": "#0F172A",
                "surface-light": "#FFFFFF",
                "surface-dark": "#1E293B",
                "text-main-light": "#1E293B",
                "text-main-dark": "#F8FAFC",
                "text-muted-light": "#64748B",
                "text-muted-dark": "#94A3B8",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Spline Sans', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                'glow': '0 0 20px -5px rgba(99, 102, 241, 0.4)',
            }
        },
    },
    plugins: [],
}
