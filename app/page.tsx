import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>My Personal Profile</h1>
      <p>Welcome to my website!</p>

      <Link href="/about">About Me</Link>

      <br />

      <Link href="/projects">My Projects</Link>
    </main>
  );
}