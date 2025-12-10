import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar";

const pop = Poppins({
  subsets : ["latin"],
  weight : ['400', '600'],
  display : "swap" // Agar Popins vala font load nhi hua hai so next.js koi dusra font dal dega yha that is why we used swap here..
})

// Metadata is that which gives more info about the website 
export const metadata = {
  title: " Travel Guide",
  description: "Find Your Best And Suitable Travel Location",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${pop.className} w-screen h-screen bg-black`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
