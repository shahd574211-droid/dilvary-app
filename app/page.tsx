export default function HomePage() {
	return (
		<div className="space-y-6">
			{/* Hero Section */}
			<section className="card p-8 text-center bg-gradient-to-r from-blue-50 to-indigo-50">
				<div className="max-w-2xl mx-auto">
					<h1 className="text-3xl font-bold text-gray-900 mb-4">
						Welcome to Dilvary Delivery System
					</h1>
					<p className="text-lg text-gray-600 mb-6">
						Complete solution for managing orders, drivers, and delivery tracking
					</p>
					<div className="flex gap-4 justify-center">
						<a href="/orders" className="btn btn-primary">
							📦 Manage Orders
						</a>
						<a href="/drivers" className="btn btn-outline">
							🚗 Manage Drivers
						</a>
					</div>
				</div>
			</section>

			{/* Features Grid */}
			<section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				<div className="card p-6 hover:shadow-lg transition-shadow">
					<div className="text-3xl mb-4">📦</div>
					<h3 className="text-lg font-semibold mb-2">Order Management</h3>
					<p className="text-sm text-gray-600 mb-4">
						Create and track orders with driver assignment capabilities
					</p>
					<a href="/orders" className="text-blue-600 text-sm font-medium hover:underline">
						View Orders →
					</a>
				</div>

				<div className="card p-6 hover:shadow-lg transition-shadow">
					<div className="text-3xl mb-4">🚗</div>
					<h3 className="text-lg font-semibold mb-2">Driver Management</h3>
					<p className="text-sm text-gray-600 mb-4">
						Register drivers and track their availability status
					</p>
					<a href="/drivers" className="text-blue-600 text-sm font-medium hover:underline">
						View Drivers →
					</a>
				</div>

				<div className="card p-6 hover:shadow-lg transition-shadow">
					<div className="text-3xl mb-4">📍</div>
					<h3 className="text-lg font-semibold mb-2">Live Tracking</h3>
					<p className="text-sm text-gray-600 mb-4">
						Monitor order status in real-time
					</p>
					<a href="/track" className="text-blue-600 text-sm font-medium hover:underline">
						Start Tracking →
					</a>
				</div>
			</section>

			{/* Quick Stats */}
			<section className="card p-6">
				<h2 className="text-lg font-semibold mb-4">Quick Stats</h2>
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
					<div className="text-center p-4 bg-blue-50 rounded-lg">
						<div className="text-2xl font-bold text-blue-600">0</div>
						<div className="text-sm text-gray-600">Active Orders</div>
					</div>
					<div className="text-center p-4 bg-green-50 rounded-lg">
						<div className="text-2xl font-bold text-green-600">0</div>
						<div className="text-sm text-gray-600">Available Drivers</div>
					</div>
					<div className="text-center p-4 bg-yellow-50 rounded-lg">
						<div className="text-2xl font-bold text-yellow-600">0</div>
						<div className="text-sm text-gray-600">In Transit</div>
					</div>
					<div className="text-center p-4 bg-purple-50 rounded-lg">
						<div className="text-2xl font-bold text-purple-600">0</div>
						<div className="text-sm text-gray-600">Delivered</div>
					</div>
				</div>
			</section>
		</div>
	);
}



