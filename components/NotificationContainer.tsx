"use client";

import React from "react";
import Notification from "./ui/Notification";
import { useNotifications } from "../lib/notifications";

export default function NotificationContainer() {
	const { notifications, removeNotification } = useNotifications();

	return (
		<div className="fixed top-4 right-4 z-50 space-y-2">
			{notifications.map((notification) => (
				<Notification
					key={notification.id}
					message={notification.message}
					type={notification.type}
					duration={notification.duration}
					onClose={() => removeNotification(notification.id)}
				/>
			))}
		</div>
	);
}
