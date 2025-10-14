"use client";

import { useState, useEffect } from "react";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import StatusBadge from "../../components/ui/StatusBadge";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import { createDriver, listDrivers } from "./actions";

export default function DriversPage() {
	const [drivers, setDrivers] = useState<any[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isLoading, setIsLoading] = useState(true);
	const [isSubmitting, setIsSubmitting] = useState(false);

	useEffect(() => {
		loadDrivers();
	}, []);

	const loadDrivers = async () => {
		try {
			setIsLoading(true);
			const data = await listDrivers();
			setDrivers(data);
		} catch (error) {
			console.error("Error loading drivers:", error);
		} finally {
			setIsLoading(false);
		}
	};

	const handleSubmit = async (formData: FormData) => {
		try {
			setIsSubmitting(true);
			await createDriver(formData);
			await loadDrivers();
			setIsModalOpen(false);
			(document.getElementById("driver-form") as HTMLFormElement)?.reset();
		} catch (error) {
			console.error("Error creating driver:", error);
		} finally {
			setIsSubmitting(false);
		}
	};

	if (isLoading) {
		return (
			<section className="card p-5">
				<div className="flex items-center justify-center py-8">
					<LoadingSpinner size="lg" />
					<span className="ml-2 text-gray-600">Loading drivers...</span>
				</div>
			</section>
		);
	}

	return (
		<>
			<section className="card p-5">
				<div className="flex items-center justify-between mb-3">
					<h2 className="text-lg font-semibold">Drivers</h2>
					<Button 
						onClick={() => setIsModalOpen(true)}
						className="text-sm"
					>
						+ New Driver
					</Button>
				</div>
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
					{drivers.map((d) => (
						<div key={d.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
							<div className="flex items-center justify-between mb-2">
								<h3 className="font-semibold text-lg">{d.name}</h3>
								<StatusBadge status={d.status} />
							</div>
							<div className="text-sm text-gray-600 mb-2">
								🚗 {d.vehicle}
							</div>
							<div className="text-xs text-gray-500">
								Added: {new Date(d.createdAt).toLocaleDateString('en-US')}
							</div>
						</div>
					))}
				</div>
			</section>

			<Modal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				title="Add New Driver"
			>
				<form id="driver-form" action={handleSubmit} className="space-y-4">
					<div className="form-group">
						<label className="form-label">Driver Name</label>
						<input 
							name="name" 
							className="form-input" 
							placeholder="John Smith" 
							required 
						/>
					</div>
					<div className="form-group">
						<label className="form-label">Vehicle Type</label>
						<select 
							name="vehicle" 
							className="form-input" 
							required
						>
							<option value="">Select Vehicle</option>
							<option value="Motorcycle">Motorcycle</option>
							<option value="Car">Car</option>
							<option value="Van">Van</option>
							<option value="Bicycle">Bicycle</option>
						</select>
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



