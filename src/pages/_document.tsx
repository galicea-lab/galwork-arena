import { Html, Head, Main, NextScript } from 'next/document'

// /config.js ustawia window.__GALWORK_CONFIG__ (konfiguracja uruchomieniowa,
// zob. src/configs/config.ts) - musi się wykonać przed bundlem aplikacji,
// dlatego zwykły, synchroniczny <script> w <Head>.
export default function Document() {
  return (
    <Html>
      <Head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/config.js" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
