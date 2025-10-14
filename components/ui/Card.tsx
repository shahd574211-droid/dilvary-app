import React from "react";

type CardProps = React.PropsWithChildren<{ className?: string }>;

export default function Card({ className = "", children }: CardProps) {
	return <div className={"card p-5 " + className}>{children}</div>;
}


