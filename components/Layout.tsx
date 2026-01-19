import React from 'react';
import Head from 'next/head';
import Header from './Header';
import Footer from './Footer';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <>
            <Head>
                <title>Daniel Mathebula — Software Engineer</title>
                <meta name="description" content="Daniel Mathebula - Fullstack engineer: Java, Python, PHP, React, Next.js, AI integrations." />
            </Head>
            <div className="min-h-screen flex flex-col">
                <Header />
                    <main className="container mx-auto px-4 py-8 flex-1">
                        {children}
                    </main>
                <Footer />
            </div>
        </>
    );
};

export default Layout;
