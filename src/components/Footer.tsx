import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-8 bg-background text-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <p className="text-lg mb-4">
            &copy; {new Date().getFullYear()} Yunusa Onivehu Obadoba. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link href="https://github.com/obas101" className="hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">
              GitHub
            </Link>
            <Link href="https://linkedin.com/in/obas101" className="hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </Link>
            <Link href="mailto:obadobay@gmail.com" className="hover:text-primary transition-colors">
              Email
            </Link>
            <Link href="tel:+2348062522014" className="hover:text-primary transition-colors">
              Phone
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}