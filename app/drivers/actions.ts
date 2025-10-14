"use server";

import { prisma } from "../../lib/prisma";

export async function listDrivers() {
	return prisma.driver.findMany({ orderBy: { createdAt: "desc" } });
}

export async function createDriver(formData: FormData) {
	const name = String(formData.get("name") || "").trim();
	const vehicle = String(formData.get("vehicle") || "").trim();
	if (!name || !vehicle) throw new Error("Missing fields");
	return prisma.driver.create({ data: { name, vehicle } });
}


