"use client";

import dynamic from "next/dynamic";
import React from "react";

interface RouteMapProps {
	pickupAddress: string;
	dropoffAddress: string;
	className?: string;
}

// Dynamically import the RouteMap component with SSR disabled
// This is necessary because Google Maps API requires browser environment
const RouteMap = dynamic(() => import("./route-map"), {
	ssr: false,
	loading: () => (
		<div className="h-full w-full bg-gray-100 rounded-xl flex items-center justify-center" style={{ minHeight: "400px" }}>
			<div className="flex items-center gap-2 text-gray-600">
				<div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-600"></div>
				<span className="font-medium">Loading Google Maps...</span>
			</div>
		</div>
	),
});

const DynamicRouteMap: React.FC<RouteMapProps> = (props) => {
	return <RouteMap {...props} />;
};

export default DynamicRouteMap;
