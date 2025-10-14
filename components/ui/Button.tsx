import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: "primary" | "outline";
};

export default function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
	const base = "btn ";
	const style = variant === "primary" ? "btn-primary" : "btn-outline";
	return <button className={base + style + (className ? ` ${className}` : "")} {...props} />;
}


