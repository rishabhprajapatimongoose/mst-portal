import { useForm } from "react-hook-form";
import FormInput from "../ui/FormInput";
import Button from "../ui/Button";
import { FaArrowRightLong } from "react-icons/fa6";
import IMAGES from "../../assets/images/image";
import toast from "react-hot-toast";

export default function RegisterForm({ onSuccess }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    toast.success("OTP Sent");
    onSuccess();
  };

  return (
    <section
      className="relative w-full mx-auto max-w-321.25 p-6 md:p-10 rounded-3xl border border-[#5B5555] text-white bg-cover"
      style={{
        backgroundImage: `url(${IMAGES.REGISTER_BACKGROUND})`,
      }}
    >
      {/* Card */}
      <div className="relative z-10 overflow-hidden">
        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormInput
            label="First name"
            name="firstName"
            placeholder="Enter Your first name"
            register={register}
            registerOptions={{
              required: "First name is required",
              minLength: {
                value: 2,
                message: "First name must be at least 2 characters",
              },
            }}
            error={errors.firstName?.message}
          />

          <FormInput
            label="Last Name"
            name="lastName"
            placeholder="Enter Your last name"
            register={register}
            registerOptions={{
              required: "Last name is required",
              minLength: {
                value: 2,
                message: "Last name must be at least 2 characters",
              },
            }}
            error={errors.lastName?.message}
          />

          <FormInput
            label="Referral Code"
            name="referralCode"
            placeholder="Enter Your Referral Code"
            register={register}
            error={errors.referralCode?.message}
          />

          <FormInput
            label="Password"
            name="password"
            type="password"
            placeholder="Enter Your Password"
            register={register}
            registerOptions={{
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            }}
            error={errors.password?.message}
          />

          <FormInput
            label="Email Address"
            name="email"
            placeholder="Enter Your Email"
            register={register}
            registerOptions={{
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address",
              },
            }}
            error={errors.email?.message}
          />
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button
            variant="default"
            onClick={handleSubmit(onSubmit)}
            RightIcon={FaArrowRightLong}
          >
            Generate OTP
          </Button>
          <Button variant="outline" type="button">
            Cancel
          </Button>
        </div>

        {/* Footer text */}
        <p className="mt-6 text-sm text-neutral-400">
          Already have an account?{" "}
          <a href="#" className="text-white underline">
            Click here to Login
          </a>
        </p>
      </div>
    </section>
  );
}
