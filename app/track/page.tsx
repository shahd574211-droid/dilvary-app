"use client";

import { useState, useEffect } from "react";
import Button from "../../components/ui/Button";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import { addEvent, listEvents } from "./actions";

export default function TrackPage() {
	const [events, setEvents] = useState<any[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [searchCode, setSearchCode] = useState("");

	useEffect(() => {
		loadEvents();
	}, []);

	const loadEvents = async () => {
		try {
			setIsLoading(true);
			const data = await listEvents();
			setEvents(data);
		} catch (error) {
			console.error("Error loading events:", error);
		} finally {
			setIsLoading(false);
		}
	};

	const handleSubmit = async (formData: FormData) => {
		try {
			setIsSubmitting(true);
			await addEvent(formData);
			await loadEvents();
			// Reset form
			(document.getElementById("track-form") as HTMLFormElement)?.reset();
		} catch (error) {
			console.error("Error adding event:", error);
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleSearch = async () => {
		if (!searchCode.trim()) {
			await loadEvents();
			return;
		}
		try {
			setIsLoading(true);
			const data = await listEvents(searchCode);
			setEvents(data);
		} catch (error) {
			console.error("Error searching events:", error);
		} finally {
			setIsLoading(false);
		}
	};

	if (isLoading) {
		return (
			<section className="card p-5">
				<div className="flex items-center justify-center py-8">
					<LoadingSpinner size="lg" />
					<span className="ml-2 text-gray-600">Loading events...</span>
				</div>
			</section>
		);
	}

	return (
		<section className="card p-5">
			<h2 className="text-lg font-semibold mb-4">Live Tracking</h2>
			
			{/* Search Form */}
			<div className="bg-gray-50 p-4 rounded-lg mb-6">
				<div className="flex gap-2 mb-4">
					<div className="flex-1">
						<label className="form-label">Search by Order Code</label>
						<input 
							value={searchCode}
							onChange={(e) => setSearchCode(e.target.value)}
							className="form-input" 
							placeholder="ORD-1001" 
						/>
					</div>
					<Button 
						onClick={handleSearch}
						className="self-end"
					>
						Search
					</Button>
				</div>
			</div>

			{/* Add Event Form */}
			<form id="track-form" action={handleSubmit} className="bg-blue-50 p-4 rounded-lg mb-6">
				<h3 className="font-medium mb-3">Add New Event</h3>
				<div className="flex gap-2">
					<div className="flex-1">
						<label className="form-label">Order Code</label>
						<input 
							name="code" 
							className="form-input" 
							placeholder="ORD-1001" 
							required 
						/>
					</div>
					<div className="flex-1">
						<label className="form-label">Message</label>
						<input 
							name="message" 
							className="form-input" 
							placeholder="Out for delivery" 
							required 
						/>
					</div>
					<Button 
						type="submit" 
						disabled={isSubmitting}
						className="self-end min-w-[100px]"
					>
						{isSubmitting ? <LoadingSpinner size="sm" /> : "Add"}
					</Button>
				</div>
			</form>

			{/* Events List */}
			<div className="space-y-3">
				<h3 className="font-medium text-gray-700">Event History</h3>
				{events.length === 0 ? (
					<div className="text-center py-8 text-gray-500">
						No events to display
					</div>
				) : (
					<div className="space-y-2">
						{events.map((e, index) => (
							<div 
								key={e.id} 
								className="flex items-start gap-3 p-3 bg-white border rounded-lg hover:shadow-sm transition-shadow"
								style={{ animationDelay: `${index * 0.1}s` }}
							>
								<div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600">
									{events.length - index}
								</div>
								<div className="flex-1">
									<div className="text-sm text-gray-600">
										{new Date(e.createdAt).toLocaleString('en-US')}
									</div>
									<div className="font-medium">{e.message}</div>
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</section>
	);
}



