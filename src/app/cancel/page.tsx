export default function CancelPage() {
	return (
		<>
			<div className="bg-gray-700 h-[100px]"></div>
			<div className="min-h-[70vh] flex items-center justify-center">
				<div className="text-center p-8 bg-white border-2 border-gray-200 rounded-xl">
					<h1 className="text-2xl font-bold mb-2">Payment cancelled</h1>
					<p className="text-gray-700">You have not been charged. You can try again anytime.</p>
				</div>
			</div>
		</>
	);
}
