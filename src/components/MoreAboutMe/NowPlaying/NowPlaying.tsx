import { useEffect, useState } from "react";
import AboutCard from "../AboutCard";
import { createSpotifyTrackURL } from "../../../utils/utils";

// The track service (a Cloudflare Worker, see tiago-ds/spotify-current-scrobbling)
// matches the latest Last.fm scrobble to a Spotify track. `nowPlaying` says
// whether that track is playing right now, rather than played a while ago.
type NowPlayingData = {
	albumCoverURL: string;
	albumName: string;
	artistName: string;
	id: string;
	trackName: string;
	nowPlaying?: boolean;
};

type NowPlayingState =
	| { status: "loading" }
	| { status: "ready"; track: NowPlayingData }
	| { status: "error" };

// Dev goes through the Vite proxy, so any local port works; the Worker itself
// only allows the production origin and a couple of default local ports.
const NowPlayingAPIURL = import.meta.env.DEV
	? "/api/track-details/tiagodscs"
	: "https://now-playing.campelo-dev.workers.dev/track-details/tiagodscs";

const COVER_CLASSES = "size-[160px] sm:size-[196px] xl:size-[240px] flex-none rounded-[18px]";

/** A disc on the placeholder colour, while there is no cover to show. */
function CoverPlaceholder() {
	return (
		<div
			className={`${COVER_CLASSES} bg-card-alt flex items-center justify-center`}
		>
			<svg
				width="72"
				height="72"
				viewBox="0 0 24 24"
				fill="none"
				stroke="var(--color-regular)"
				strokeWidth="1.8"
				aria-hidden="true"
			>
				<circle cx="12" cy="12" r="10" />
				<circle cx="12" cy="12" r="2.5" />
			</svg>
		</div>
	);
}

export default function NowPlaying() {
	const [state, setState] = useState<NowPlayingState>({ status: "loading" });

	useEffect(() => {
		let cancelled = false;

		const getNowPlaying = async () => {
			try {
				const response = await fetch(NowPlayingAPIURL);

				if (!response.ok) {
					throw new Error(`Request failed: ${response.status}`);
				}

				const track: NowPlayingData = await response.json();

				if (!cancelled) {
					setState({ status: "ready", track });
				}
			} catch (error) {
				console.error("Unable to fetch the current track: ", error);

				if (!cancelled) {
					setState({ status: "error" });
				}
			}
		};

		getNowPlaying();

		return () => {
			cancelled = true;
		};
	}, []);

	return (
		<AboutCard title="I’m listening to…">
			<div className="flex flex-1 flex-wrap items-center gap-6">
				{state.status === "ready" ? (
					<img
						alt={`${state.track.albumName} cover art, by ${state.track.artistName}`}
						className={`${COVER_CLASSES} object-cover`}
						src={state.track.albumCoverURL}
					/>
				) : (
					<CoverPlaceholder />
				)}

				<div className="flex min-w-0 flex-1 basis-[200px] flex-col gap-1.5">
					{state.status === "loading" && (
						<p className="font-body text-regular m-0 text-[17px]" role="status">
							{"Waking up my track service.."}
						</p>
					)}

					{state.status === "error" && (
						<p className="font-body text-regular m-0 text-[17px]" role="status">
							{"Unable to connect to my track service! "}
							{/* Kept together, so the face never wraps in half. */}
							<span className="whitespace-nowrap">{":("}</span>
						</p>
					)}

					{state.status === "ready" && (
						<>
							{state.track.nowPlaying && (
								<span className="bg-sun font-body text-title inline-flex items-center gap-1.5 self-start rounded-full px-2.5 pt-[5px] pb-[3px] text-sm leading-none font-bold">
									<svg
										width="14"
										height="14"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="3"
										strokeLinecap="round"
										aria-hidden="true"
									>
										<path d="M6 19V11M12 19V5M18 19V9" />
									</svg>
									Now playing
								</span>
							)}
							<p className="font-title m-0 text-[26px] leading-[1.15] font-semibold break-words uppercase">
								{state.track.trackName}
							</p>
							<p className="font-body text-regular m-0 text-[17px] break-words">
								{state.track.artistName}
							</p>
							{/* The pseudo-element grows the tap area to 44px without
							    pushing the text apart. */}
							<a
								href={createSpotifyTrackURL(state.track.id)}
								target="_blank"
								rel="noopener noreferrer"
								className="font-body text-title hover:text-regular relative self-start text-base font-bold underline before:absolute before:inset-x-0 before:-inset-y-2.5 before:content-['']"
							>
								Open on Spotify <span aria-hidden="true">↗</span>
							</a>
						</>
					)}
				</div>
			</div>
		</AboutCard>
	);
}
