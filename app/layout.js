import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
    title: 'Conference Room Booking',
};

export default function RootLayout({ children }) {
    // Ideally, we conditonally render Navbar if logged in, but for simplicity we show it always.
    // In a real app, we check session state.
    return (
        <html lang="en">
            <body>
                <Navbar />
                <main>{children}</main>
            </body>
        </html>
    );
}
