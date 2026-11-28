import AboutCard from "../AboutCard";
import { instrumentsData } from "../../../data/instruments";

export const MyInstruments = () => {
	return (
		<AboutCard title="Instruments I play">
			<ul className="m-0 grid list-none grid-cols-3 gap-3 p-0">
				{instrumentsData.map((instrument) => (
					<li
						key={instrument.name}
						className="flex min-w-0 flex-col items-center gap-1.5 rounded-2xl bg-white px-1.5 py-3 text-center"
					>
						{/* The name is right below, so the icon is decorative. */}
						<img src={instrument.image} alt="" className="h-11 w-auto" />
						<span className="font-body text-[15px] leading-[1.3] font-medium">
							{instrument.name}
						</span>
					</li>
				))}
			</ul>
		</AboutCard>
	);
};
