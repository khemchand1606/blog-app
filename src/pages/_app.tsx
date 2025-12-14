import "@styles/globals.css";
import type { AppProps } from "next/app";
import { lato } from "@ui/fonts";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={lato.className}>
      <Component {...pageProps} />
    </div>
  );
}
