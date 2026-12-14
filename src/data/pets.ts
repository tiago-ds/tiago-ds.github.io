import PierrePicture from "../assets/pets/pierre.webp";
import LuzPicture from "../assets/pets/luz.webp";
import MadalenaPicture from "../assets/pets/madalena.webp";

// Square 232px crops: twice the largest size the round frame shows (116px).
export type Pet = {
	name: string;
	image: string;
};

export const petsData: Pet[] = [
	{
		name: "Pierre",
		image: PierrePicture,
	},
	{
		name: "Madalena",
		image: MadalenaPicture,
	},
	{
		name: "Luz",
		image: LuzPicture,
	},
];
