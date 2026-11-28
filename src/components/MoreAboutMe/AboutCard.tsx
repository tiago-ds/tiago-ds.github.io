import { type ReactNode } from "react";

interface IAboutCardProps {
	title: string;
	children: ReactNode;
}

/** One of the four cards in the About grid: a titled panel, content at the top. */
export default function AboutCard({ title, children }: IAboutCardProps) {
	return (
		<section className="bg-card text-title flex min-w-0 flex-col gap-[18px] rounded-[28px] p-7">
			{/* Reem Kufi Fun draws red dots on lowercase letters: always uppercase. */}
			<h3 className="font-title m-0 text-[21px] leading-[1.2] font-bold uppercase">
				{title}
			</h3>
			{children}
		</section>
	);
}
