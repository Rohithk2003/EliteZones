import { Suspense } from "react";
import VideoComponent from "../Video";

export default function VideoSuspense() {
	return (
		<Suspense fallback={<p>Loading video...</p>}>
			<VideoComponent />
		</Suspense>
	);
}
