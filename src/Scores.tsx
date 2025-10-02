import { useState } from "react";

export interface Scoreprops {
  opponentScore: number;
  playerScore: number;
}

export function Score({ opponentScore, playerScore }: Scoreprops) {
  return (
    <>
      <h2>Score</h2>
      <span>
        {opponentScore} : {playerScore}
      </span>
    </>
  );
}
