import "./globals.css";
import NotificationContainer from "../components/NotificationContainer";

export const metadata = {
	title: "Dilvary Delivery",
	description: "Simple delivery demo app"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" dir="ltr">
			<head>
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
				<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
			</head>
			<body>
				<div className="container">
					<header className="flex items-center justify-between py-4 border-b border-gray-200">
						<div className="flex items-center gap-3">
							<div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
								<span className="text-white font-bold text-sm">D</span>
							</div>
							<h1 className="text-xl font-semibold">Dilvary</h1>
						</div>
						<nav className="flex gap-2 text-sm">
							<a className="btn btn-outline" href="/">🏠 Home</a>
							<a className="btn btn-outline" href="/orders">📦 Orders</a>
							<a className="btn btn-outline" href="/drivers">🚗 Drivers</a>
							<a className="btn btn-outline" href="/track">📍 Track</a>
						</nav>
					</header>
					<main className="pt-6">{children}</main>
				</div>
				<NotificationContainer />
			</body>
		</html>
	);
}



