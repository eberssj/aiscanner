import Image from "next/image";
import Link from "next/link";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-content">
        <div className="navbar-logo">
          <Image
            src="/icons/logo.svg"
            alt="Image Scan Logo"
            width={40}
            height={40}
            priority
          />
        </div>

        <nav className="navbar-links">
          <Link href="/">Home</Link>
          <Link href="/about">About it</Link>
          <Link href="/policy">Policy</Link>
        </nav>
      </div>

      <hr className="navbar-divider" />
    </header>
  );
}
