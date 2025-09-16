import "./globals.css";
import Header from "@/components/Headers/Header";
import Footer from "@/components/Footer/Footer";
import Script from "next/script";
import GATracker from "@/app/GATracker"
import Scrollbar from "@/components/uparrow/UpArrow"
import Chat from "@/components/Chat/chatui"

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata = {
  title: "SVR Global Solutions",
  description: "Your trusted IT partner",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
       <head>
        {/* Google Analytics 4 */}
        {GA_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="antialiased">
        <Header />
        <GATracker/>
        {children}
        <Scrollbar/>   
        <Chat />  

        <Footer />
         </body>
    </html>
  );
}
