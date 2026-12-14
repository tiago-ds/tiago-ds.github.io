import fluteIcon from "../assets/instrument-icons/flute.webp";
import melodicaIcon from "../assets/instrument-icons/melodica.webp";
import ukuleleIcon from "../assets/instrument-icons/ukulele.webp";
import guitarIcon from "../assets/instrument-icons/guitar.webp";
import keyboardIcon from "../assets/instrument-icons/keyboard.webp";
import electrigGuitarIcon from "../assets/instrument-icons/electric-guitar.webp";

export type InstrumentDisplayData = {
  image: string;
  name: string;
  /* The file's intrinsic size, so the lazy-loaded icon reserves its width. */
  width: number;
  height: number;
};

// In the order of the mockup's 3x2 grid.
export const instrumentsData: InstrumentDisplayData[] = [
  {
    image: keyboardIcon,
    width: 163,
    height: 113,
    name: "Keyboard",
  },
  {
    image: electrigGuitarIcon,
    width: 113,
    height: 113,
    name: "Electric guitar",
  },
  {
    image: guitarIcon,
    width: 113,
    height: 113,
    name: "Guitar",
  },
  {
    image: ukuleleIcon,
    width: 113,
    height: 113,
    name: "Ukulele",
  },
  {
    image: fluteIcon,
    width: 109,
    height: 113,
    name: "Flute",
  },
  {
    image: melodicaIcon,
    width: 132,
    height: 113,
    name: "Melodica",
  },
];
