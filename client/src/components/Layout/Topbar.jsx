import { useEffect, useState } from "react";

const messages = [
  "Free shipping on orders above ₹999",
  "New arrivals are live – Shop now",
  "Flat 10% off for first-time users",
];

const Topbar = () => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // fade out

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % messages.length);
        setFade(true); // fade in
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, []);



  return (
    <div className="w-full bg-primary text-primary-foreground overflow-hidden">
      <div className="h-9 flex items-center justify-center">
        <span
          className={`
            transition-all duration-300 ease-in-out
            ${fade ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}
            text-xs sm:text-sm
            tracking-wide uppercase font-medium
            opacity-90
          `}
        >
          {messages[index]}
        </span>
      </div>
    </div>
  );
};

export default Topbar;



