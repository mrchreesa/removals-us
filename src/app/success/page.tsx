export default function SuccessPage() {
	return (
		<>
			<div className="bg-gray-700 h-[100px]"></div>
			<div className="min-h-[70vh] flex items-center justify-center">
				<div className="text-center p-8 bg-white border-2 border-gray-200 rounded-xl">
					<h1 className="text-2xl font-bold mb-2">Thank you!</h1>
					<p className="text-gray-700">Your payment was successful.</p>
					<p className="text-gray-700">We will be in touch via email with you shortly to confirm your booking.</p>
				</div>
			</div>
		</>
	);
}
