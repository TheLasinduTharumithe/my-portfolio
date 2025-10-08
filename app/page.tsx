import Head from 'next/head';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Qualifications from '../components/Qualifications';
import Contact from '../components/Contact';
import Footer from '../components/Footer'; // Import the Footer
import BackToTop from '../components/BackToTop';

export default function Home() {
    return (
        <div className="bg-gray-900 text-white min-h-screen">
            <Head>
                <title>Lasindu Tharumitha - Software Engineer</title>
                <meta name="description" content="Software Engineer Portfolio - Lasindu Tharumitha - C# .NET, Python, Next.js, JavaFX Developer" />
                <meta name="keywords" content="Software Engineer, C# .NET, Python, Next.js, JavaFX, Portfolio" />
                <meta name="author" content="Lasindu Tharumitha" />
                <link rel="icon" href="/favicon-32x32.png" />

                {/* Open Graph Meta Tags */}
                <meta property="og:title" content="Lasindu Tharumitha - Software Engineer" />
                <meta property="og:description" content="Software Engineer Portfolio - Lasindu Tharumitha" />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourportfolio.com" />

                {/* Twitter Card Meta Tags */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Lasindu Tharumitha - Software Engineer" />
                <meta name="twitter:description" content="Software Engineer Portfolio - Lasindu Tharumitha" />
            </Head>

            <Header />
            <Hero />
            <About />
            <Projects />
            <Qualifications />
            <Contact />
            <Footer /> {/* Add the Footer here */}
            <BackToTop />

        </div>
    );
}