import { ShareIconSvg } from "../../../components";
import { AppButton } from "../../../components/ui/Button/AppButton";

import cover from "/main-cover.jpg";

export const Hero = () => {
  return (
    <div className="relative">
      <div className="bg-gray-600 absolute opacity-30 w-full h-full rounded-2xl" />
      <img src={cover} className="w-full h-80 object-cover rounded-2xl" />
      <div className="absolute text-white bottom-6 left-5 flex justify-between w-full pr-10">
        <div>
          <p className="text-2xl font-bold">Spektar Srbije</p>
          <p>
            Mesto za povezivanje, deljenje preporuka, događaja i priča iz naših
            gradova.
          </p>
        </div>
        <div className="flex justify-end items-end">
          <AppButton>
            <div className="flex items-center gap-3">
              <ShareIconSvg className="size-4" />
              Share
            </div>
          </AppButton>
        </div>
      </div>
    </div>
  );
};
