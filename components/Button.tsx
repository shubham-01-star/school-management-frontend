"use client";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit";
  color?: "blue" | "green";
}

export default function Button({
  text,
  onClick,
  type = "button",
  color = "blue",
}: ButtonProps) {
  const colors =
    color === "green"
      ? "bg-green-600 hover:bg-green-700"
      : "bg-blue-600 hover:bg-blue-700";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${colors} text-white p-2 rounded transition`}
    >
      {text}
    </button>
  );
}
