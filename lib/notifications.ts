"use client";

import { useState, useCallback } from "react";

interface Notification {
	id: string;
	message: string;
	type: "success" | "error" | "warning" | "info";
	duration?: number;
}

let notificationId = 0;

export function useNotifications() {
	const [notifications, setNotifications] = useState<Notification[]>([]);

	const addNotification = useCallback((
		message: string, 
		type: "success" | "error" | "warning" | "info" = "info",
		duration = 5000
	) => {
		const id = (++notificationId).toString();
		const notification: Notification = { id, message, type, duration };
		
		setNotifications(prev => [...prev, notification]);
		
		// Auto remove after duration
		setTimeout(() => {
			removeNotification(id);
		}, duration);
	}, []);

	const removeNotification = useCallback((id: string) => {
		setNotifications(prev => prev.filter(n => n.id !== id));
	}, []);

	const clearAll = useCallback(() => {
		setNotifications([]);
	}, []);

	return {
		notifications,
		addNotification,
		removeNotification,
		clearAll
	};
}
