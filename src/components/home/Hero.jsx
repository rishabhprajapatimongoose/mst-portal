import IMAGES from "../../assets/images/image";

export default function Hero() {
  return (
    <section className="w-full  pt-12">
      <div className="rounded-2xl border border-[#5B5555] text-white overflow-hidden px-4 py-5 md:px-8 md:py-10 xl:px-20 xl:py-7">
        <div className="relative flex min-h-105 flex-col md:flex-row  gap-5 items-center">
          {/* LEFT 50% */}
          <div className="w-full md:w-1/2 flex flex-col justify-center gap-6">
            <h1 className="font-orbitron text-3xl md:text-4xl font-semibold leading-tight">
              Strengthen the{" "}
              <span className="text-red-600">MST Blockchain</span> by running a
              validator node
            </h1>

            {/* Sub text */}
            <h4 className="text-base md:text-xl text-white/90 max-w-lg">
              Node Owners are the Backbone of the MST Blockchain. Get your Node
              and become a vital part of our network!
            </h4>

            {/* Description */}
            <p className="text-sm md:text-base text-white/70 max-w-md">
              Run a validator node, secure the MST Blockchain, and earn
              protocol-defined MSTC rewards.
            </p>

            {/* CTA */}
            <div className="text-sm md:text-base flex gap-5 items-center flex-wrap ">
              <p className="underline">Current Price of Node fraction</p>
              <p>1013.19 INR / 11.14 USD</p>
            </div>
          </div>

          {/* RIGHT 50% */}
          <div className="relative w-full md:w-1/2 flex items-center justify-center md:justify-end">
            <img
              src={IMAGES.HERO_SECTION_IMG}
              alt="Hero"
              className="
    max-w-119
              w-2/3 md:w-full 
                aspect-square rounded-full
                opacity-60
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
