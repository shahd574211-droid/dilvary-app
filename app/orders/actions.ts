"use server";

import { prisma } from "../../lib/prisma";

export async function listOrders() {
	return prisma.order.findMany({
		orderBy: { createdAt: "desc" },
		include: { driver: true }
	});
}

export async function createOrder(formData: FormData) {
	const code = String(formData.get("code") || "").trim();
	const customer = String(formData.get("customer") || "").trim();
	const address = String(formData.get("address") || "").trim();
	if (!code || !customer || !address) {
		throw new Error("Missing fields");
	}
	return prisma.order.create({
		data: { code, customer, address }
	});
}


