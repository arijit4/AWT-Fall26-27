import type {Metadata} from "next";
import "../globals.css";
import Link from "next/link";

export const metadata: Metadata = {
    title: "TechFest website",
    description: "Faculty of Science & Technology academic workspace",
};

export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="en" className="h-full antialiased">
        <body className="min-h-full flex flex-col">
        {
            <>
                <div className="flex justify-between items-center bg-slate-900 text-white px-6 py-4">
                    <p className="flex justify-between items-center bg-slate-900 text-white px-6 py-4">
                        TechFest
                    </p>
                    <div className="flex justify-end">
                        <Link className="px-2" href="/techfest/">Home</Link>
                        <Link className="px-2" href="/techfest/events">Events</Link>
                        <Link className="px-2" href="/techfest/register">Register</Link>
                    </div>
                </div>
            </>
        }
        {children}
        </body>
        </html>
    );
}
