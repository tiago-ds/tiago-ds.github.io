import { type ReactNode } from "react";

interface IBaseCardProps {
	title: string;
	className?: string;
	mainCard?: boolean;
	/** Level of the main card's title. On the single page only the hero has an h1. */
	headingLevel?: 1 | 2;
	children: ReactNode;
}

const BaseCard: React.FC<IBaseCardProps> = ({
	title,
	children,
	mainCard,
	headingLevel = 1,
	className,
}) => {
	const MainHeading = headingLevel === 2 ? "h2" : "h1";

	return (
		<section
			className={`bg-card text-title max-h-fit w-full max-w-[min(100%,var(--container-content))] justify-self-center rounded-[2rem] p-5 md:p-12 ${
				className || ""
			}`}
		>
			{mainCard ? (
				<MainHeading className="font-title text-left text-[min(2rem,calc(1.325rem+0.9vw))] font-semibold uppercase">
					{title}
				</MainHeading>
			) : (
				<h2 className="font-title mb-4 text-xl font-semibold uppercase">
					{title}
				</h2>
			)}
			<div className="h-full">{children}</div>
		</section>
	);
};

export default BaseCard;
