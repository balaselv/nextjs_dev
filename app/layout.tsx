import type { Metadata } from "next";
import localFont from "next/font/local";
import spacefont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/InterVF.ttf",
  variable: "--font-inter",
  weight: "100 200 300 400 500 600 700 800 900",
});


const space = spacefont({
  src: "./fonts/space.ttf",
  variable: "--font-space",
  weight: "300 400 500 600 700",
});



export const metadata: Metadata = {
  title: "DevFlow",
  description: "Hi this is DevFlow, your AI coding assistant.",
  icons:{
    icon: '/next-app/public/images/site-logo.svg',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${space.variable}  antialiased`}
      >
       
<div>
    <h1 className="h2-bold">Balaji</h1>
    <h1 className="h2-bold font-space">Balaji(space)</h1>
</div>

        {children}
      
      </body>
    </html>
  );
}
