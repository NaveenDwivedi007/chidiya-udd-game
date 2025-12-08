import { DOG_IMG, TEST_IMAGE } from "./image";
import { TEST_SOUND, TEST_SOUND_2 } from "./sound";

export type TUddImage = {
  imageUrl: any;
  sound: any;
  canFly: boolean;
  id: string;
};
export const ALL_IMAGE_ARRAY: TUddImage[] = [
  {
    imageUrl: TEST_IMAGE,
    sound: TEST_SOUND,
    canFly: false,
    id: "1",
  },
  {
    imageUrl: DOG_IMG,
    sound: TEST_SOUND_2,
    canFly: false,
    id: "2",
  },
] as const;
