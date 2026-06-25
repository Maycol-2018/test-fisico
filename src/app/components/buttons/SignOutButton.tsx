'use client'
import { signOut } from "next-auth/react";
import React from "react";

const SignOutButton = () => {
  const handleSignOut = async () => {
    await signOut({ redirect: true, callbackUrl: "/sign-in" });
  };

  return (
    <button
      onClick={handleSignOut}
      className="bg-black text-white rounded-xl p-4"
    >
      SignOut
    </button>
  );
};

export default SignOutButton;
