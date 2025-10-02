import Link from "next/link";

const BgButton = ({
  href = "#",
  text = "Book a demo",
  bgImage = "/images/btn-bg.png", // default background image
  bgColor, // Tailwind bg class e.g. "bg-yellow-1200"
  className = "",
}) => {
  return (
    <button className="bg2 p-[3px] rounded-md">
      <Link
        href={href}
        className={`min-w-[214px] hover:bg-white-1100 bg-yellow-1200 h-12 text-[22.5px] text-black-1100 font-normal -tracking-[0.112px] inline-flex rounded-md items-center justify-center 
        ${className}`}
      >
        {text}
      </Link>
    </button>
  );
};

export default BgButton;
