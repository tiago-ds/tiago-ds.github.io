import { type ReactNode, useEffect, useRef, useState } from "react";

import { type ContactType, contacts } from "../data/contacts";

// How long the Copy button says "Copied!".
const COPIED_MS = 2000;

const EMAIL = (
	contacts.find((contact) => contact.url.startsWith("mailto:"))?.url ?? ""
).replace(/^mailto:/, "");

// The mockup's icons (24px, 2px stroke), drawn in the text color.
const ICONS: Record<string, ReactNode> = {
	Email: (
		<>
			<rect x="2" y="4" width="20" height="16" rx="2" />
			<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
		</>
	),
	GitHub: (
		<>
			<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
			<path d="M9 18c-4.51 2-5-2-7-2" />
		</>
	),
	LinkedIn: (
		<>
			<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
			<rect x="2" y="9" width="4" height="12" />
			<circle cx="4" cy="4" r="2" />
		</>
	),
};

// The global focus ring is the title color, which would vanish on this block.
const FOCUS_RING = "focus-visible:outline-card";

function ContactLink({ contact }: { contact: ContactType }) {
	const isMail = contact.url.startsWith("mailto:");

	return (
		<li>
			<a
				href={contact.url}
				{...(isMail
					? {}
					: { target: "_blank", rel: "noopener noreferrer" })}
				className={`bg-card text-title hover:text-regular font-title flex h-[60px] items-center gap-3.5 rounded-[18px] px-5 text-lg font-semibold uppercase no-underline ${FOCUS_RING}`}
			>
				<svg
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
					className="shrink-0"
				>
					{ICONS[contact.name]}
				</svg>
				{contact.name}
				<span className="ml-auto" aria-hidden="true">
					↗
				</span>
				{!isMail && <span className="sr-only"> (opens in a new tab)</span>}
			</a>
		</li>
	);
}

type CopyState = "idle" | "copied" | "failed";

function CopyButton({ text }: { text: string }) {
	const [state, setState] = useState<CopyState>("idle");
	const timer = useRef<number | undefined>(undefined);

	useEffect(() => () => window.clearTimeout(timer.current), []);

	const copy = async () => {
		let next: CopyState = "copied";

		try {
			await navigator.clipboard.writeText(text);
		} catch {
			// No clipboard (insecure context, denied permission): the email is
			// still on screen, ready to be selected by hand.
			next = "failed";
		}

		setState(next);
		window.clearTimeout(timer.current);
		timer.current = window.setTimeout(() => setState("idle"), COPIED_MS);
	};

	return (
		<>
			<button
				type="button"
				onClick={copy}
				className={`border-sun text-sun h-11 cursor-pointer rounded-full border-2 bg-transparent px-4 pt-1 text-base font-bold ${FOCUS_RING}`}
			>
				{state === "copied" ? "Copied!" : "Copy"}
			</button>
			<span className="sr-only" aria-live="polite">
				{state === "copied" && "Copied!"}
				{state === "failed" && "Couldn't copy. Select the email to copy it."}
			</span>
			{state === "failed" && (
				<span className="basis-full text-base" aria-hidden="true">
					Couldn&rsquo;t copy. Select the email above.
				</span>
			)}
		</>
	);
}

export default function ContactSection() {
	return (
		<section
			id="contact"
			className="mx-auto w-full max-w-[var(--container-content)] px-6 pb-[clamp(48px,5vw,80px)]"
		>
			<div className="bg-title flex flex-wrap items-center gap-8 rounded-[32px] p-[clamp(28px,4vw,56px)] text-white">
				<div className="min-w-0 flex-[1_1_380px] text-left">
					<h2 className="font-title text-sun m-0 text-[clamp(34px,4vw,52px)] font-bold uppercase">
						Let&rsquo;s talk
					</h2>
					<p className="m-0 mt-3.5 text-[clamp(18px,1.5vw,20px)] leading-[1.6]">
						Email is the best way to reach me. You can also find me on GitHub
						and LinkedIn.
					</p>
					<div className="mt-5 flex flex-wrap items-center gap-3">
						<span className="text-xl font-bold break-all">{EMAIL}</span>
						<CopyButton text={EMAIL} />
					</div>
				</div>
				<ul className="m-0 flex flex-[1_1_300px] list-none flex-col gap-3 p-0">
					{contacts.map((contact) => (
						<ContactLink key={contact.name} contact={contact} />
					))}
				</ul>
			</div>
		</section>
	);
}
