import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AIBot from '../components/AIBot';

const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-inter',
    weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
    title: 'Lasindu Tharumitha - Software Engineer',
    description: 'Software Engineer & Undergraduate Student specializing in C# .NET, Python, Next.js, and JavaFX. Passionate about creating innovative software solutions with modern technologies.',
    keywords: [
        'Software Engineer',
        'Full Stack Developer',
        'C# .NET Developer',
        'Python Developer',
        'Next.js Developer',
        'JavaFX Developer',
        'Web Development',
        'Portfolio',
        'Sri Lanka'
    ].join(', '),
    authors: [{ name: 'Lasindu Tharumitha' }],
    creator: 'Lasindu Tharumitha',
    publisher: 'Lasindu Tharumitha',
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    metadataBase: new URL('https://yourportfolio.com'),
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://yourportfolio.com',
        title: 'Lasindu Tharumitha - Software Engineer',
        description: 'Software Engineer & Undergraduate Student specializing in C# .NET, Python, Next.js, and JavaFX.',
        siteName: 'Lasindu Tharumitha Portfolio',
        images: [
            {
                url: '/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Lasindu Tharumitha - Software Engineer Portfolio',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Lasindu Tharumitha - Software Engineer',
        description: 'Software Engineer & Undergraduate Student specializing in C# .NET, Python, Next.js, and JavaFX.',
        images: ['/og-image.jpg'],
        creator: '@lasindu',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={inter.variable}>
        <head>
            <link
                rel="preload"
                href="/fonts/inter-var.woff2"
                as="font"
                type="font/woff2"
                crossOrigin="anonymous"
            />
            <link
                rel="icon"
                type="image/png"
                sizes="32x32"
                href="/favicon-32x32.png"
            />
            <link
                rel="icon"
                type="image/png"
                sizes="16x16"
                href="/favicon-16x16.png"
            />
            <link
                rel="apple-touch-icon"
                sizes="180x180"
                href="/apple-touch-icon.png"
            />
            <link rel="manifest" href="/site.webmanifest" />
            <meta name="theme-color" content="#111827" />
            <meta name="msapplication-TileColor" content="#111827" />
            <link rel="canonical" href="https://yourportfolio.com" />
        </head>
        <body className={`${inter.className} antialiased bg-gray-900 text-white`}>
        {children}
        <AIBot />
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Person",
                    "name": "Lasindu Tharumitha",
                    "jobTitle": "Software Engineer & Undergraduate Student",
                    "url": "https://yourportfolio.com",
                    "email": "mailto:ThelasinduTharumitha@gmail.com",
                    "address": {
                        "@type": "PostalAddress",
                        "addressLocality": "Matara",
                        "addressCountry": "Sri Lanka"
                    },
                    "alumniOf": [
                        {
                            "@type": "EducationalOrganization",
                            "name": "Pearson BTEC"
                        },
                        {
                            "@type": "EducationalOrganization",
                            "name": "Esoft Metro Campus"
                        },
                        {
                            "@type": "EducationalOrganization",
                            "name": "University of Moratuwa"
                        }
                    ],
                    "knowsAbout": [
                        "Software Engineering",
                        "Web Development",
                        "C# .NET",
                        "Python Programming",
                        "Next.js",
                        "JavaFX",
                        "TypeScript",
                        "React",
                        "Database Design",
                        "Full Stack Development"
                    ],
                    "hasCredential": [
                        {
                            "@type": "EducationalOccupationalCredential",
                            "credentialCategory": "degree",
                            "name": "HND in Software Engineering"
                        },
                        {
                            "@type": "EducationalOccupationalCredential",
                            "credentialCategory": "diploma",
                            "name": "Diploma in Information Technology"
                        }
                    ]
                })
            }}
        />
        </body>
        </html>
    );
}