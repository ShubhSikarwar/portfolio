import { Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import Background3D from "@/components/Background3D";
import Cursor from "@/components/Cursor";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: "Alexander Vance | Senior JVM Architect",
  description: "Senior Java Developer with 11 years of experience in distributed systems and cloud architecture.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={outfit.variable}>
        <Loader />
        <Cursor />
        <Background3D />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
