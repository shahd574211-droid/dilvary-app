"use server";

import { prisma } from "../../lib/prisma";

export async function listEvents(orderCode?: string) {
	if (orderCode) {
		const order = await prisma.order.findUnique({ where: { code: orderCode } });
		if (!order) return [];
		return prisma.trackingEvent.findMany({ where: { orderId: order.id }, orderBy: { createdAt: "desc" } });
	}
	return prisma.trackingEvent.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
}

export async function addEvent(formData: FormData) {
	const code = String(formData.get("code") || "").trim();
	const message = String(formData.get("message") || "").trim();
	if (!code || !message) throw new Error("Missing fields");
	const order = await prisma.order.findUnique({ where: { code } });
	if (!order) throw new Error("Order not found");
	return prisma.trackingEvent.create({ data: { orderId: order.id, message } });
}


