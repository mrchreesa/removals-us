import React from "react";

function Map({}) {
	return (
		<div className="contact-page google-map">
			<iframe
				src="https://maps.google.com/maps?q=200+W+Jackson+Blvd%2C+Chicago%2C+IL+60606&hl=en&z=16&output=embed"
				title="Map — 200 W Jackson Blvd, Chicago, IL"
				style={{
					border: 0,
				}}
				allowFullScreen
				loading="lazy"
			></iframe>
		</div>
	);
}

export default Map;
