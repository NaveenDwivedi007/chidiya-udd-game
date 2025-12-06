import { TEST_IMAGE } from "./image";
import { TEST_SOUND } from "./sound";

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
] as const;
