import { MatchCard } from "@/components/match-card";
import { matchList } from "@/db/match-db";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-gray-300">
      <main>
        <MatchCard {...matchList[0]}/>
      </main>
    </div>
  );
}
