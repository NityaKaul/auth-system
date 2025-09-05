"use client";

import { useState, useEffect } from "react";
import { auth } from "@/lib/firebaseConfig";
import { onAuthStateChanged, updateProfile, User } from "firebase/auth";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(true);

  // Watch for auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setDisplayName(currentUser.displayName || "");
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (user) {
      try {
        await updateProfile(user, { displayName });
        alert("Profile updated!");
      } catch (err) {
        console.error(err);
        alert("Failed to update profile");
      }
    }
  };

  if (loading) {
    return <p className="text-center text-white">Loading...</p>;
  }

  if (!user) {
    return <p className="text-center text-white">Please log in to view your profile.</p>;
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <form
        onSubmit={handleUpdate}
        className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl w-96"
      >
        <h1 className="text-2xl font-bold mb-6">Profile</h1>

        <label className="block mb-2">Email</label>
        <input
          type="text"
          value={user.email || ""}
          disabled
          className="w-full p-2 rounded bg-gray-800 text-gray-300 mb-4"
        />

        <label className="block mb-2">Display Name</label>
        <input
          type="text"
          value={displayName}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setDisplayName(e.target.value)
          }
          className="w-full p-2 rounded bg-gray-800 text-gray-300 mb-4"
        />

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition"
        >
          Update Profile
        </button>
      </form>
    </main>
  );
}
