import "./globals.css";
import ThemeContextProvider from "@/Context/ThemeContext";
import Header from "@/Components/Header";
import Footer from "@/Components/Footer";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "agency.ai",
  description: "From strategy to execution, we craft digital solutions that move your business forward.",
};

const themeScript = `try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/x-icon" href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/assets/favicon.ico`} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-white dark:bg-black text-gray-900 dark:text-white antialiased transition-colors duration-300">
        <ThemeContextProvider>
          <Header />
          {children}
          <Footer />
          <Toaster />
        </ThemeContextProvider>
      </body>
    </html>
  );
}
