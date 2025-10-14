"use client";

import React, { useEffect, useState } from "react";

interface NotificationProps {
	message: string;
	type: "success" | "error" | "warning" | "info";
	duration?: number;
	onClose?: () => void;
}

export default function Notification({ 
	message, 
	type, 
	duration = 5000, 
	onClose 
}: NotificationProps) {
	const [isVisible, setIsVisible] = useState(true);

	useEffect(() => {
		const timer = setTimeout(() => {
			setIsVisible(false);
			setTimeout(() => onClose?.(), 300);
		}, duration);

		return () => clearTimeout(timer);
	}, [duration, onClose]);

	if (!isVisible) return null;

	const getIcon = () => {
		switch (type) {
			case "success": return "✓";
			case "error": return "✕";
			case "warning": return "⚠";
			case "info": return "ℹ";
			default: return "ℹ";
		}
	};

	return (
		<div className={`notification notification-${type}`}>
			<div className="flex items-center gap-2">
				<span className="text-lg">{getIcon()}</span>
				<span className="text-sm font-medium">{message}</span>
				<button 
					onClick={() => {
						setIsVisible(false);
						setTimeout(() => onClose?.(), 300);
					}}
					className="ml-auto text-gray-400 hover:text-gray-600"
				>
					×
				</button>
			</div>
		</div>
	);
}
