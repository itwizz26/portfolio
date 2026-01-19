import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Head from 'next/head';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
        <>
            <Head>
                <title>Daniel Mathebula | Full-stack Engineer</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="description" content="Portfolio of Daniel Mathebula - Specialized in Java, PHP, Js, Python, and AI integrations." />
                <link rel="icon" href="/favicon.png" />
            </Head>
            <div className="flex min-h-screen flex-col"> {/* This flex-col is key */}
                <Header />
                
                <AnimatePresence mode="wait">
                    <motion.main
                    key={router.route}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    /* Match the header/footer max width */
                    className="flex-grow w-full max-w-6xl mx-auto px-6 py-8" 
                    >
                    <Component {...pageProps} />
                    </motion.main>
                </AnimatePresence>

                <Footer />
            </div>
        </>
  );
}
