import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-white/10 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="flex flex-col items-center">
                    <Link href="/" className="text-2xl font-bold text-gradient mb-4">
                        Skillora
                    </Link>
                    <p className="text-gray-500 max-w-md mb-8">
                        Empowering learners around the world with top-tier education and expert-led courses.
                    </p>
                    <div className="flex space-x-6 text-gray-500 mb-8">
                        <Link href="#" className="hover:text-blue-600">Privacy Policy</Link>
                        <Link href="#" className="hover:text-blue-600">Terms of Service</Link>
                        <Link href="#" className="hover:text-blue-600">Contact Us</Link>
                    </div>
                    <p className="text-sm text-gray-400">
                        © {new Date().getFullYear()} Skillora. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
