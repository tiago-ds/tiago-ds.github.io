import fluteIcon from "../assets/instrument-icons/flute.png";
import melodicaIcon from "../assets/instrument-icons/melodica.png";
import ukuleleIcon from "../assets/instrument-icons/ukulele.png";
import guitarIcon from "../assets/instrument-icons/guitar.png";
import keyboardIcon from "../assets/instrument-icons/keyboard.png";
import electrigGuitarIcon from "../assets/instrument-icons/electric-guitar.png";

export type InstrumentDisplayData = {
  image: string;
  name: string;
};

// In the order of the mockup's 3x2 grid.
export const instrumentsData: InstrumentDisplayData[] = [
  {
    image: keyboardIcon,
    name: "Keyboard",
  },
  {
    image: electrigGuitarIcon,
    name: "Electric guitar",
  },
  {
    image: guitarIcon,
    name: "Guitar",
  },
  {
    image: ukuleleIcon,
    name: "Ukulele",
  },
  {
    image: fluteIcon,
    name: "Flute",
  },
  {
    image: melodicaIcon,
    name: "Melodica",
  },
];
