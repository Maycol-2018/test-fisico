const SignOutButton = () => {
  const handleSignOut = async () => {
    window.location.href = "/sign-in";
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