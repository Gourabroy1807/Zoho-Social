/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                zoho: {
                    deep: "#0A192F",       // Deep Blue (Sidebar / Dark headers)
                    navy: "#1E293B",       // Navy Blue (Cards / Secondary darks)
                    gray: "#F8FAFC",       // Soft Gray (Main background)
                    accent: "#2563EB",     // Accent Blue (Primary buttons / active states)

                    // Brand Social Accents
                    twitter: "#1DA1F2",
                    linkedin: "#0A66C2",
                    facebook: "#1877F2",
                    instagram: "#E4405F",
                    youtube: "#FF0000",
                },
            },
        },
    },
    plugins: [],
}