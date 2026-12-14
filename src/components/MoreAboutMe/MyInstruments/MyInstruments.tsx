import AboutCard from "../AboutCard";
import { instrumentsData } from "../../../data/instruments";

export const MyInstruments = () => {
	return (
		<AboutCard title="Instruments I play">
			<ul className="m-0 grid flex-1 list-none auto-rows-fr grid-cols-3 gap-3 p-0">
				{instrumentsData.map((instrument) => (
					<li
						key={instrument.name}
						className="flex min-w-0 flex-col items-center justify-center gap-2.5 rounded-2xl bg-white px-2 py-4 text-center"
					>
						{/* The name is right below, so the icon is decorative. */}
						<img
							src={instrument.image}
							alt=""
							width={instrument.width}
							height={instrument.height}
							loading="lazy"
							decoding="async"
							className="h-14 w-auto"
						/>
						<span className="font-body text-base leading-[1.3] font-medium">
							{instrument.name}
						</span>
					</li>
				))}
			</ul>
		</AboutCard>
	);
};
