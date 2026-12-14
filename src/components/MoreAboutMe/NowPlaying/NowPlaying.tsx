import { type ReactNode, useEffect, useState } from "react";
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

/** How often the card checks for a new track while the tab is visible. */
const REFRESH_MS = 30_000;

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

/** A small pill above the track: "Now playing" or "Last played". */
function StatusChip({
	className,
	icon,
	children,
}: {
	className: string;
	icon: ReactNode;
	children: ReactNode;
}) {
	return (
		<span
			className={`${className} font-body inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-sm leading-none font-bold`}
		>
			{icon}
			{/* Tajawal sits high in its line box: nudge only the label down so it
			    lines up with the icon and sits centred in the pill. */}
			<span className="relative top-[2px]">{children}</span>
		</span>
	);
}

const iconProps = {
	width: 14,
	height: 14,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeLinecap: "round",
	"aria-hidden": true,
} as const;

const BarsIcon = () => (
	<svg {...iconProps} strokeWidth="3">
		<path d="M6 19V11M12 19V5M18 19V9" />
	</svg>
);

const ClockIcon = () => (
	<svg {...iconProps} strokeWidth="2.5">
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7v5l3 2" />
	</svg>
);

export default function NowPlaying() {
	const [state, setState] = useState<NowPlayingState>({ status: "loading" });

	useEffect(() => {
		let cancelled = false;
		let timer: number | undefined;

		const getNowPlaying = async () => {
			try {
				// The Worker already caches for 30s; skip the browser's copy so a
				// refresh never shows a track older than that.
				const response = await fetch(NowPlayingAPIURL, { cache: "no-cache" });

				if (!response.ok) {
					throw new Error(`Request failed: ${response.status}`);
				}

				const track: NowPlayingData = await response.json();

				if (!cancelled) {
					setState({ status: "ready", track });
				}
			} catch (error) {
				console.error("Unable to fetch the current track: ", error);

				// A failed refresh keeps the track already on screen; only the
				// first load falls back to the error message.
				if (!cancelled) {
					setState((current) =>
						current.status === "ready" ? current : { status: "error" }
					);
				}
			}
		};

		// Refresh while the tab is visible, and straight away when it comes back
		// (including a phone restoring the page from memory without reloading).
		const schedule = () => {
			window.clearInterval(timer);
			timer = undefined;

			if (document.visibilityState === "visible") {
				timer = window.setInterval(getNowPlaying, REFRESH_MS);
			}
		};
		const onVisible = () => {
			if (document.visibilityState === "visible") {
				getNowPlaying();
			}
			schedule();
		};
		const onPageShow = (event: PageTransitionEvent) => {
			if (event.persisted) {
				onVisible();
			}
		};

		getNowPlaying();
		schedule();
		document.addEventListener("visibilitychange", onVisible);
		window.addEventListener("pageshow", onPageShow);

		return () => {
			cancelled = true;
			window.clearInterval(timer);
			document.removeEventListener("visibilitychange", onVisible);
			window.removeEventListener("pageshow", onPageShow);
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
						loading="lazy"
						decoding="async"
					/>
				) : (
					<CoverPlaceholder />
				)}

				<div className="flex min-w-0 flex-1 basis-[200px] flex-col gap-1.5">
					{state.status === "loading" && (
						<p className="font-body text-regular m-0 text-[17px]" role="status">
							{"Waking up my track service"}
							{/* Screen readers get a plain ellipsis; the animated dots
							    (". .. ...") are visual only. */}
							<span className="sr-only">…</span>
							<span className="loading-dots" aria-hidden="true">
								<span>.</span>
								<span>.</span>
								<span>.</span>
							</span>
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
							{state.track.nowPlaying ? (
								<StatusChip className="bg-sun text-title" icon={<BarsIcon />}>
									Now playing
								</StatusChip>
							) : (
								<StatusChip className="bg-card-alt text-regular" icon={<ClockIcon />}>
									Last played
								</StatusChip>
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
