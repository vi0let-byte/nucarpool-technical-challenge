import { Match } from "@/db/match-db";
import { UserIcon } from "./icons/user-icon";
import { StopsLine } from "./icons/stops-line";
import { ThumbsUp, ThumbsDown } from "lucide-react";

type MatchCardProps = Match & { onAdvance: () => void };

/**
 * A card that presents information about a potential match. Takes the function onAdvance as a prop, 
 * which its parent page uses to change the current rendered match.
**/
export function MatchCard({
  firstName,
  lastName,
  employer,
  startLocation,
  endLocation,
  startDistanceDelta,
  endDistanceDelta,
  onAdvance,
}: MatchCardProps) {
  return (
    <div className="flex min-h-120 w-full max-w-116 flex-col rounded-xl bg-white outline-1 outline-(--dark-red)">
      <div className="flex relative h-40 w-full shrink-0 rounded-t-xl bg-linear-to-b from-(--salmon-100) to-(--northeastern-red) px-0">
        <span className="absolute left-1/2 -translate-x-1/2 -bottom-10 gap-2">
          <UserIcon />
        </span>
      </div>
      <div className="mt-10 flex flex-col items-center text-center px-5">
        <span className="mt-1 font-bold text-4xl">
          {firstName} {lastName}
        </span>
        <span className="font-light text-xl">{employer}</span>
      </div>
      <div className="flex flex-row gap-2 py-5 px-8">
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
      <div className="mt-auto p-5 flex justify-between">
        <button
          onClick={onAdvance}
          className="flex items-center justify-center bg-emerald-200 size-16 rounded-xl"
        >
          <ThumbsUp />
        </button>
        <button
          onClick={onAdvance}
          className="flex items-center justify-center bg-red-200 size-16 rounded-xl"
        >
          <ThumbsDown />
        </button>
      </div>
    </div>
  );
}
