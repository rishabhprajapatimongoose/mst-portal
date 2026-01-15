import { useForm } from "react-hook-form";
import { FaArrowRightLong } from "react-icons/fa6";
import Button from "../ui/Button";
import FormInput from "../ui/FormInput";
import IMAGES from "../../assets/images/image";
import { useNavigate } from "react-router-dom";

export default function ValidatorSection() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fraction: 1,
    },
  });

  const fraction = watch("fraction") || 1;
  const pricePerFraction = 1012.74;
  const gstRate = 0.18;

  const price = (fraction * pricePerFraction).toFixed(2);
  const gst = (price * gstRate).toFixed(2);
  const total = (parseFloat(price) + parseFloat(gst)).toFixed(2);

  const onSubmit = () => {
    navigate("/login");
  };

  return (
    <section className="w-full border border-neutral-700 rounded-2xl px-4 py-5 md:px-10 md:py-8 xl:px-40 xl:py-16 text-white">
      <div className="mx-auto">
        {/* Heading */}
        <div className="text-center mx-auto">
          <h2 className="font-orbitron text-3xl xl:text-[40px] font-semibold">
            Participate as a Validator in the <br /> MST Network
          </h2>
          <p className="mt-5 text-lg xl:text-2xl text-neutral-400">
            Become a validator on the MST chain and contribute to maintaining a
            secure and efficient decentralized infrastructure. Validator
            participation enables block validation and helps ensure the
            integrity and reliability of the network.
          </p>
        </div>

        {/* Genesis Nodes Header */}
        <div className="mt-12 flex flex-col md:flex-row items-start md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-2">
            <h3 className="text-3xl xl:text-[40px] font-orbitron font-semibold">
              Genesis Nodes
            </h3>
            <span className="text-neutral-400 text-sm">ⓘ</span>
          </div>

          <div className="md:text-right">
            <p className="text-xs text-neutral-400">
              Price shown is for validator node software license / fractional
              node access.
            </p>
            <p className="text-lg font-medium">200 MSTC / Block Validation</p>
          </div>
        </div>

        {/* Form Card */}
        <div
          style={{
            backgroundImage: `url(${IMAGES.CARD_BACKGROUND})`,
          }}
          className="relative z-0 bg-cover overflow-hidden mt-8 rounded-2xl border border-[#5B5555] p-4 md:p-6 xl:p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Fraction */}
            <div>
              <FormInput
                label="Enter the number of the fraction"
                name="fraction"
                type="number"
                placeholder="Enter number"
                register={register}
                registerOptions={{
                  required: "Fraction is required",
                  min: {
                    value: 1,
                    message: "Minimum 1 fraction required",
                  },
                  valueAsNumber: true,
                }}
                error={errors.fraction?.message}
              />
            </div>

            {/* Price */}
            <div>
              <FormInput
                label="Price"
                name="price"
                type="text"
                value={`USD ${price}`}
                placeholder="Enter Price"
                readOnly
              />
            </div>

            {/* GST */}
            <div>
              <FormInput
                label="GST (18%)"
                name="gst"
                type="text"
                value={`USD ${gst}`}
                readOnly
              />
            </div>

            {/* Total */}
            <div>
              <FormInput
                label="Payable amount including GST"
                name="total"
                type="text"
                value={`USD ${total}`}
                readOnly
              />
            </div>
          </div>

          {/* Footer */}
          <p className="mt-4 text-xs text-neutral-500">
            *Rewards, if any, are protocol-determined and are not guaranteed.
            (conditions apply)
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Button
              variant="default"
              onClick={handleSubmit(onSubmit)}
              RightIcon={FaArrowRightLong}
            >
              Login
            </Button>
            <p className="text-sm xl:text-base text-neutral-400">
              Don't have an account?{" "}
              <a href="#" className="underline text-[#5D6DFF]">
                Register as a new user
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
