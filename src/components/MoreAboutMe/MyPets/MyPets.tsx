import AboutCard from "../AboutCard";
import { type Pet, petsData } from "../../../data/pets";

interface IPetDisplayProps {
	pet: Pet;
}

const PetDisplay: React.FC<IPetDisplayProps> = ({ pet }) => {
	return (
		<li className="flex min-w-0 flex-col items-center gap-2">
			<img
				src={pet.image}
				alt={`Photo of ${pet.name}`}
				width={232}
				height={232}
				loading="lazy"
				decoding="async"
				className="border-title aspect-square w-full max-w-[116px] rounded-full border-[3px] object-cover"
			/>
			<span className="font-title text-[17px] leading-[1.2] font-semibold uppercase">
				{pet.name}
			</span>
		</li>
	);
};

export const MyPets = () => {
	return (
		<AboutCard title="My three pets">
			<ul className="m-0 grid list-none grid-cols-3 items-start gap-4 p-0 text-center">
				{petsData.map((pet) => (
					<PetDisplay key={pet.name} pet={pet} />
				))}
			</ul>
		</AboutCard>
	);
};
