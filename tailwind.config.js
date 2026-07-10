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
        // 🔹 โทนสีฟ้าหลัก (Primary Blue) สไตล์พรีเมียม
        primary: {
          50: '#F0F9FF',  // ฟ้าอ่อนมากๆ (ใช้ทำพื้นหลัง)
          100: '#E0F2FE', 
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',  // สีหลัก (Default)
          600: '#0284C7',  // สีหลักตอน Hover
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
          950: '#082F49',  // ฟ้าเข้มจัด (ใช้ทำพื้นหลัง Dark Mode)
        },
        // 🔹 โทนสีรอง (Cyan Accent) สำหรับเน้นจุดเด่น
        accent: {
          DEFAULT: '#06B6D4', // สี Cyan สว่าง
          hover: '#0891B2',
          light: '#CFFAFE',
        },
        // 🔹 สีสำหรับทำ Glassmorphism โดยเฉพาะ
        glass: {
          white: 'rgba(255, 255, 255, 0.7)',
          dark: 'rgba(15, 23, 42, 0.6)',
          border: 'rgba(255, 255, 255, 0.2)',
          borderDark: 'rgba(14, 165, 233, 0.3)', // ขอบกระจกสีฟ้าในโหมดมืด
        }
      },
      boxShadow: {
        // 🌟 เงาเรืองแสงสีฟ้า สำหรับปุ่มหรือการ์ด
        'glow-primary': '0 0 20px rgba(14, 165, 233, 0.4)',
        'glow-accent': '0 0 20px rgba(6, 182, 212, 0.4)',
        // 🌫️ เงากระจกนุ่มๆ
        'glass': '0 8px 32px 0 rgba(2, 132, 199, 0.08)', 
      },
      backgroundImage: {
        // 🎨 สีพื้นหลังไล่ระดับแบบกำหนดเอง
        'gradient-premium': 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)',
        'gradient-dark': 'linear-gradient(135deg, #082F49 0%, #0C4A6E 100%)',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}