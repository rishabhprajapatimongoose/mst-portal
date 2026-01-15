import { useForm } from "react-hook-form";
import IMAGES from "../../assets/images/image";
import Button from "../ui/Button";

export default function VerifyEmail() {
  const {
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      otp0: "",
      otp1: "",
      otp2: "",
      otp3: "",
      otp4: "",
      otp5: "",
      terms: false,
    },
  });

  return (
    <section className="relative w-full py-10 text-white">
      {/* Card */}
      <div
        style={{
          backgroundImage: `url(${IMAGES.CARD_BACKGROUND})`,
        }}
        className="bg-cover relative max-w-6xl mx-auto rounded-3xl border border-[#5B5555] p-6 md:p-10 overflow-hidden"
      >
        <div onSubmit={() => {}}>
          {/* Heading */}
          <h2 className="text-2xl md:text-3xl font-semibold">Verify Email</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Enter the OTP sent to{" "}
            <span className="text-neutral-300">saga*****ch@gmail.com</span>
          </p>

          {/* OTP Boxes */}
          <div className="mt-8 flex gap-2 md:gap-4">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                autoComplete="one-time-code"
                {...register(`otp${index}`, {
                  required: true,
                  pattern: /^\d$/,
                })}
                className={`w-8 h-8 md:w-10 md:h-10 lg:w-14 lg:h-14 rounded-xl border text-lg md:text-xl font-medium text-center
        bg-transparent outline-none transition
        ${
          errors[`otp${index}`]
            ? "border-red-500"
            : "border-[#5D6DFF] focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
        }`}
              />
            ))}
          </div>

          {/* Error message */}
          {Object.keys(errors).some((key) => key.startsWith("otp")) && (
            <p className="mt-2 text-sm text-red-500">
              Please enter all 6 digits
            </p>
          )}

          {/* Resend */}
          <div className="mt-4 flex items-center gap-4 text-sm">
            <p className="text-neutral-300">Didn't receive the OTP?</p>
            <span className="text-neutral-400">1:00</span>
            <button
              type="button"
              onClick={() => {}}
              disabled={true}
              className={`text-[#5D6DFF] opacity-50 cursor-not-allowed hover:underline`}
            >
              Resend
            </button>
          </div>

          {/* Terms */}
          <div className="mt-10 flex items-start gap-4">
            <input
              type="checkbox"
              {...register("terms", {
                required: "You must accept the terms and conditions",
              })}
              className="mt-1 h-5 w-5 rounded border border-[#5D6DFF] bg-transparent cursor-pointer"
            />
            <p className="text-sm text-neutral-300 leading-relaxed">
              By clicking this checkbox, you acknowledge that you have read,
              understood, and agreed to be bound by MST's Terms & Conditions,
              Know Your Customer (KYC) policy, and Anti-Money Laundering (AML)
              policy, and you consent to comply with all applicable laws and
              regulations governing these policies.
            </p>
          </div>
          {errors.terms && (
            <p className="mt-2 text-sm text-red-500">{errors.terms.message}</p>
          )}

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="default" onClick={() => {}}>
              Register
            </Button>
            <Button variant="outline" type="button">
              Cancel
            </Button>
          </div>

          {/* Footer */}
          <p className="mt-6 text-sm text-neutral-300">
            Already have an account?{" "}
            <a href="#" className="text-[#5D6DFF] underline">
              Click here to Login
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
