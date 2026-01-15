import React, { useEffect, useState } from "react";
import RegisterForm from "../../components/auth/RegisterForm";
import VerifyEmail from "../../components/auth/VerifyEmail";

const RegisterPage = () => {
  const [step, setStep] = useState("register");
  const handleRegistrationSucess = () => {
    setStep("verify-otp");
  };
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
          Become a Key Player in the{" "}
          <span className="text-red-600">MST Blockchain</span>
        </h2>
        <p className="text-base md:text-xl">
          Enter you mobile number to take the first step toward securing your
          place in the MST Blockchain.
        </p>
      </div>
      {step === "register" && (
        <RegisterForm onSuccess={handleRegistrationSucess} />
      )}
      {step === "verify-otp" && <VerifyEmail />}
    </div>
  );
};

export default RegisterPage;
