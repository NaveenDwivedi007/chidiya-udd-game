import { DOG_IMG, TEST_IMAGE } from "./image";
import { TEST_SOUND, TEST_SOUND_2 } from "./sound";

export type TUddImage = {
  imageUrl: any;
  sound: any;
  isValid: boolean;
  id: string;
};
export const ALL_IMAGE_ARRAY: TUddImage[] = [
  {
    imageUrl: TEST_IMAGE,
    sound: TEST_SOUND,
    isValid: false,
    id: "1",
  },
  {
    imageUrl: DOG_IMG,
    sound: TEST_SOUND_2,
    isValid: false,
    id: "2",
  },
] as const;
