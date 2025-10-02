import "./App.css";
import { Score } from "./Scores";
import { Direction, drawWalls, Paddle } from "./renderer";
import { useEffect, useRef, useState } from "react";
import { PaddleType } from "./renderer";

export interface viewportInterface {
  width: number;
  height: number;
}

function App() {
  const [userScore, setUserScore] = useState<number>(0);
  const [opponentScore, setOpponentScore] = useState<number>(0);
  const [userPos, setUserPos] = useState<number>(0);
  const [opponentPos, setOpponentPos] = useState<number>(0);
  const [gamestate, setGameState] = useState("start");
  const [viewport, setViewport] = useState<viewportInterface>({
    height: 500,
    width: 500,
  });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  function handleKeyDown(event: KeyboardEvent) {
    event.preventDefault();
    switch (event.key) {
      case "ArrowDown":
        break;
      case "ArrowUp":
        break;
    }
  }
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;
    function animate() {
      if (ctx) {
        // clear the canvas
        ctx.fillStyle = "black";
        ctx?.fillRect(0, 0, viewport.width, viewport.height);
        drawWalls(ctx, viewport);
        const leftPaddle = new Paddle(PaddleType.Left, viewport);
        const rightPaddle = new Paddle(PaddleType.Right, viewport);
        rightPaddle.draw(ctx, rightPaddle.move(0, Direction.Down));
        leftPaddle.draw(ctx, leftPaddle.move(0, Direction.Down));
        requestAnimationFrame(animate);
      }
    }
    const animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <div className="flex  flex-col justify-center items-center">
        <Score opponentScore={userScore} playerScore={opponentScore}></Score>
        <canvas
          width={viewport.width}
          height={viewport.height}
          ref={canvasRef}
          tabIndex={0}
        ></canvas>
        <button className=""></button>
      </div>
    </>
  );
}

export default App;
