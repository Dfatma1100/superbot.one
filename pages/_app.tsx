import type { AppProps } from 'next/app'
import '../app/globals.css'
import Head from 'next/head' 
import Footer from '../component/Footer'
import Header from '../component/Header'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
       <Head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Header />
      <Component {...pageProps} />
      
    

      <Footer />

      
    </>
  )
}