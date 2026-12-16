import { Match } from "@/db/match-db";
import { UserIcon } from "./icons/user-icon";
import { StopsLine } from "./icons/stops-line";
import { Check, X } from "lucide-react";

export function MatchCard({
  firstName,
  lastName,
  employer,
  startLocation,
  endLocation,
  startDistanceDelta,
  endDistanceDelta,
}: Match) {
  return (
    <div className="flex flex-col w-116 h-157 rounded-xl bg-white outline-1 outline-(--dark-red)">
      <div className="flex relative w-116 h-53 rounded-t-xl bg-linear-to-b from-(--salmon-100) to-(--northeastern-red) px-0">
        <span className="absolute left-45.5 -bottom-10 gap-2">
          <UserIcon />
        </span>
      </div>
      <div className="flex flex-col items-center relative top-12">
        <span className="mt-1 font-bold text-4xl">
          {firstName} {lastName}
        </span>
        <span className="font-light text-xl">{employer}</span>
      </div>
      <div className="flex flex-row gap-2 relative py-20 px-30">
        <StopsLine />
        <span className="flex flex-col gap-11">
          <span className="flex flex-col">
            <span className="font-medium">{startLocation}</span>
            <span className="text-xs font-light">
              {startDistanceDelta} miles from your starting location
            </span>
          </span>
          <span className="flex flex-col">
            <span className="font-medium">{endLocation}</span>
            <span className="text-xs font-light">
              {endDistanceDelta} miles from your destination
            </span>
          </span>
        </span>
      </div>
      <div className="flex p-5 gap-73.25">
        <button className="flex items-center justify-center bg-emerald-200 size-16 rounded-xl">
          <Check />
        </button>
        <button className="flex items-center justify-center bg-red-200 size-16 rounded-xl">
          <X />
        </button>
      </div>
    </div>
  );
}
