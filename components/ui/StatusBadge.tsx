import React from "react";

interface StatusBadgeProps {
	status: string;
	children?: React.ReactNode;
}

export default function StatusBadge({ status, children }: StatusBadgeProps) {
	const getStatusClass = (status: string) => {
		const normalizedStatus = status.toLowerCase().replace(/\s+/g, "_");
		return `status-badge status-${normalizedStatus}`;
	};

	return (
		<span className={getStatusClass(status)}>
			{children || status}
		</span>
	);
}
