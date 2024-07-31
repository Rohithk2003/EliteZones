import { VideoOff } from "lucide-react";

export default async function VideoComponent() {
	return (
		<video
			src={"/video/video.mp4"}
			autoPlay
			loop
			muted
			className={`w-full h-full object-cover z-[-1] absolute `}
		/>
	);
}
