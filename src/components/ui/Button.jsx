import React from "react";

function Button({
  children,
  variant = "default",
  size = "default",
  className = "",
  RightIcon,
  LeftIcon,
  ...props
}) {
  const base =
    "flex items-center cursor-pointer justify-center gap-2.5 rounded-lg text-sm transition duration-200 disabled:opacity-50 disabled:pointer-events-none  text-nowrap text-white ";

  const variants = {
    default: "bg-[#5D6DFF]  hover:opacity-90 border border-[#919191]",
    secondary:
      "bg-indigo-300/30 hover:opacity-90 border border-[#FFFFFF80] backdrop-blur-2xl ",
    outline: "border border-[#383838] hover:opacity-90",
  };

  const sizes = {
    default: "h-10 py-4 px-5",
  };

  const iconClass = "text-lg";

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {LeftIcon && <LeftIcon className={`${iconClass}`} />}
      {children}
      {RightIcon && <RightIcon className={`${iconClass}`} />}
    </button>
  );
}

export default Button;
