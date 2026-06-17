import 'bootstrap/dist/css/bootstrap.min.css';
import { FavouriteProvider } from "@/context/favouriteContext";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getLocale } from "next-intl/server"; 
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; 
import Header from '@/components/Header/Header';
import "@/style/global.scss";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
            <FavouriteProvider>
              <Header/>
              <ToastContainer />
              {children}
            </FavouriteProvider>
          
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
