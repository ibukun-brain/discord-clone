import Nav from "@/components/Nav";
import "./globals.css";
import TopNav from "@/components/TopNav";

export const metadata = {
  title: "Discord - Group Chat That's All Fun",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <section className="bg-gray-900 min-h-screen">
          <div className="flex flex-col">
            <TopNav />
            <div className="flex h-[96vh]">
              <Nav />
              {children}
            </div>
          </div>
        </section>
      </body>
    </html>
  );
}
