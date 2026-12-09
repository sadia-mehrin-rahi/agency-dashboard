import Navbar from "@/components/landing/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold">Agency Dashboard</h1>
      </main>
    </>
  );
}