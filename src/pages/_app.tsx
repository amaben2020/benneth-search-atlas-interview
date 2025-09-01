import ReadingListProvider from '@/provider/ReadingListProvider';
import '@/styles/globals.css';
import type { AppProps } from 'next/app';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ReadingListProvider>
      <Component {...pageProps} />
    </ReadingListProvider>
  );
}
