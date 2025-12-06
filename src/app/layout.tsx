import './globals.css';
import type { Metadata } from 'next';
import Sidebar from '@/components/Sidebar';
import RightSection from '@/components/RightSection';

export const metadata: Metadata = {
    title: 'Twitter Clone',
    description: 'A Twitter clone built with Next.js and Prisma',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <div className="container">
                    <Sidebar />
                    {children}
                    <RightSection />
                </div>
            </body>
        </html>
    );
}
