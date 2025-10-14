"use client";

import { useState, useEffect } from "react";
import Button from "../../components/ui/Button";
import Table from "../../components/ui/Table";
import Modal from "../../components/ui/Modal";
import StatusBadge from "../../components/ui/StatusBadge";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import { listOrders, createOrder } from "./actions";

export default function OrdersPage() {
	const [orders, setOrders] = useState<any[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isLoading, setIsLoading] = useState(true);
	const [isSubmitting, setIsSubmitting] = useState(false);

	useEffect(() => {
		loadOrders();
	}, []);

	const loadOrders = async () => {
		try {
			setIsLoading(true);
			const data = await listOrders();
			setOrders(data);
		} catch (error) {
			console.error("Error loading orders:", error);
		} finally {
			setIsLoading(false);
		}
	};

	const handleSubmit = async (formData: FormData) => {
		try {
			setIsSubmitting(true);
			await createOrder(formData);
			await loadOrders();
			setIsModalOpen(false);
			// Reset form
			(document.getElementById("order-form") as HTMLFormElement)?.reset();
		} catch (error) {
			console.error("Error creating order:", error);
		} finally {
			setIsSubmitting(false);
		}
	};

	if (isLoading) {
		return (
			<section className="card p-5">
				<div className="flex items-center justify-center py-8">
					<LoadingSpinner size="lg" />
					<span className="ml-2 text-gray-600">Loading orders...</span>
				</div>
			</section>
		);
	}

	return (
		<>
			<section className="card p-5">
				<div className="flex items-center justify-between mb-3">
					<h2 className="text-lg font-semibold">Orders</h2>
					<Button 
						onClick={() => setIsModalOpen(true)}
						className="text-sm"
					>
						+ New Order
					</Button>
				</div>
				<Table>
					<thead>
						<tr>
							<th>ID</th>
							<th>Code</th>
							<th>Customer</th>
							<th>Address</th>
							<th>Status</th>
							<th>Driver</th>
						</tr>
					</thead>
					<tbody>
						{orders.map((o) => (
							<tr key={o.id}>
								<td className="font-mono text-xs">{o.id.slice(0, 8)}...</td>
								<td className="font-semibold">{o.code}</td>
								<td>{o.customer}</td>
								<td className="max-w-xs truncate">{o.address}</td>
								<td>
									<StatusBadge status={o.status} />
								</td>
								<td>{o.driver?.name || "Unassigned"}</td>
							</tr>
						))}
					</tbody>
				</Table>
			</section>

			<Modal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				title="Add New Order"
			>
				<form id="order-form" action={handleSubmit} className="space-y-4">
					<div className="form-group">
						<label className="form-label">Order Code</label>
						<input 
							name="code" 
							className="form-input" 
							placeholder="ORD-1004" 
							required 
						/>
					</div>
					<div className="form-group">
						<label className="form-label">Customer Name</label>
						<input 
							name="customer" 
							className="form-input" 
							placeholder="John Doe" 
							required 
						/>
					</div>
					<div className="form-group">
						<label className="form-label">Address</label>
						<textarea 
							name="address" 
							className="form-input" 
							placeholder="123 Main Street, City" 
							rows={3}
							required 
						/>
					</div>
					<div className="flex gap-2 justify-end">
						<Button 
							type="button" 
							variant="outline" 
							onClick={() => setIsModalOpen(false)}
						>
							Cancel
						</Button>
						<Button 
							type="submit" 
							disabled={isSubmitting}
							className="min-w-[100px]"
						>
							{isSubmitting ? <LoadingSpinner size="sm" /> : "Add"}
						</Button>
					</div>
				</form>
			</Modal>
		</>
	);
}



