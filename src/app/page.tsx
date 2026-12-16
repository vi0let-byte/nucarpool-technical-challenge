"use client";

import { useState } from "react";
import { MatchCard } from "@/components/match-card";
import { matchList } from "@/db/match-db";
import { match } from "assert";

/**
 * The home page. Displays the new MatchCard component rendering the current match until the list is exhausted.
 * Once exhausted, it presents an informative message instead of looping or causing an error.
**/
export default function Home() {
  const [matchIndex, setMatchIndex] = useState(0);
  const currentMatch = matchList[matchIndex];
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-gray-300 p-8">
      <main>
        {matchIndex < matchList.length ? (
          <MatchCard
            {...currentMatch}
            onAdvance={() => setMatchIndex(matchIndex + 1)}
          />
        ) : (
          <p> There are no more users that match your profile.</p>
        )}
      </main>
    </div>
  );
}
