import { useForm } from "react-hook-form";
import { FaSyncAlt } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import Button from "../ui/Button";
import FormInput from "../ui/FormInput";
import IMAGES from "../../assets/images/image";
import { Link } from "react-router-dom";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <section className="relative w-full text-white">
      <div
        className="relative max-w-6xl mx-auto rounded-3xl border border-[#5B5555] p-6 md:p-10 overflow-hidden bg-cover"
        style={{ backgroundImage: `url(${IMAGES.CARD_BACKGROUND})` }}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Phone Number */}
            <FormInput
              label="Phone Number"
              name="phoneNumber"
              type="number"
              placeholder="Enter Phone Number"
              register={register}
              error={errors.phoneNumber?.message}
              registerOptions={{
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter a valid 10-digit number",
                },
              }}
            />

            {/* Password */}
            <div>
              <FormInput
                label="Password"
                name="password"
                type="password"
                placeholder="Enter Your Password"
                register={register}
                error={errors.password?.message}
                registerOptions={{
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters required",
                  },
                }}
              />

              <p className="mt-2 text-right text-sm text-red-500 cursor-pointer">
                Forget Password
              </p>
            </div>

            {/* Captcha Input */}
            <FormInput
              label="Captcha"
              name="captcha"
              placeholder="Enter Your Captcha"
              register={register}
              error={errors.captcha?.message}
              registerOptions={{
                required: "Captcha is required",
              }}
            />

            {/* Captcha Box */}
            <div className="flex items-center gap-4 md:mt-10">
              <div className="flex items-center justify-center rounded-lg bg-white px-6 py-3 text-black font-mono tracking-widest">
                800 3 8
              </div>
              <FaSyncAlt className="text-xl cursor-pointer text-white/70 hover:text-white" />
            </div>
          </div>

          {/* Note */}
          <p className="mt-6 text-xs text-neutral-400">
            *Rewards, if any, are protocol-determined and are not guaranteed.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              variant="default"
              type="submit"
              RightIcon={FaArrowRightLong}
            >
              Login
            </Button>

            <Button variant="outline" type="button">
              Cancel
            </Button>
          </div>

          {/* Footer */}
          <p className="mt-6 text-sm text-neutral-300">
            Don’t have an account?{" "}
            <Link to={"/register"} className="text-[#5D6DFF] underline">
              Register as a new user.
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
