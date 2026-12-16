import Link from "next/link";
import Navbar from "./components/Navbar"

export default function Home() {
  return (
    <main>
      <Navbar />
      <h1>My Personal Profile</h1>
      <p>Welcome to my website!</p>

      <Link href="/about">About Me</Link>

      <br />

      <Link href="/projects">My Projects</Link>
    </main>
  );
}