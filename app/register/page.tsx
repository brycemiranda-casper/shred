"use client"; 

import { useState, FormEvent } from "react"; // Added FormEvent for TypeScript
import { toast, Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Changed 'any' to 'FormEvent<HTMLFormElement>' to fix TypeScript errors
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // This is the professional way to get form data in TypeScript
    const target = e.currentTarget;
    const formData = {
      name: (target.elements.namedItem("name") as HTMLInputElement).value,
      email: (target.elements.namedItem("email") as HTMLInputElement).value,
      password: (target.elements.namedItem("password") as HTMLInputElement).value,
    };

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" }, // Added headers
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        toast.success("Welcome to Shred! Redirecting to login...");
        setTimeout(() => router.push("/login"), 2000);
      } else {
        toast.error(data.error || "Something went wrong");
      }
    } catch (error) {
      setLoading(false);
      toast.error("Network error. Please try again.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-white px-4">
      <Toaster position="top-center" /> 
      <div className="w-full max-w-md space-y-8 bg-zinc-900 p-8 rounded-2xl border border-zinc-800">
        <h2 className="text-3xl font-bold text-center tracking-tighter italic">SHRED</h2>
        <p className="text-center text-zinc-400 text-sm">Create your athlete account</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-xs font-bold uppercase text-zinc-500 ml-1">Full Name</label>
            <input name="name" type="text" placeholder="John Doe" required className="w-full mt-1 p-3 rounded bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-white transition" />
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-zinc-500 ml-1">Email</label>
            <input name="email" type="email" placeholder="you@example.com" required className="w-full mt-1 p-3 rounded bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-white transition" />
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-zinc-500 ml-1">Password</label>
            <input name="password" type="password" placeholder="••••••••" required className="w-full mt-1 p-3 rounded bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-white transition" />
          </div>
          
          <button disabled={loading} className="w-full bg-white text-black font-bold py-4 rounded hover:bg-zinc-200 transition disabled:opacity-50 uppercase tracking-widest">
            {loading ? "SHREDDING..." : "SIGN UP"}
          </button>
        </form>
      </div>
    </div>
  );
}