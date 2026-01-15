import React, { useEffect } from "react";
import LoginForm from "../../components/auth/LoginForm";

const LoginPage = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <div className="mx-auto">
      <div className="text-center my-10">
        <h2 className="font-orbitron text-3xl md:text-[40px] mb-2">
          Welcome to <span className="text-red-600">MST Blockchain</span>
        </h2>
        <p className="text-base md:text-xl">
          Log in to Access your Node Dashboard
        </p>
      </div>
      <LoginForm />
    </div>
  );
};

export default LoginPage;
