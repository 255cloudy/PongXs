import type { viewportInterface } from "./App";

export enum PaddleType {
  Left = "left",
  Right = "right",
}
export enum Direction {
  Up,
  Down,
}
interface Pos {
  x: number;
  y: number;
}

export function drawWalls(
  ctx: CanvasRenderingContext2D | null,
  viewport: viewportInterface
) {
  if (ctx) {
    // draw the side walls
    const wallMargin = viewport.width * 0.1;
    const wallLength = viewport.width * 0.8;
    ctx.fillStyle = "white";
    ctx?.fillRect(wallMargin, 0, wallLength, 5);
    ctx?.fillRect(wallMargin, viewport.height - 5, wallLength, 5);
  } else return;
}

export class Paddle {
  centerX: number;
  centerY: number;
  height: number;
  width: number;
  type: PaddleType;
  viewport: viewportInterface;

  constructor(type: PaddleType, viewport: viewportInterface) {
    //calculate the margin of the walls
    const wallMargin = viewport.width * 0.1;
    this.type = type;
    this.height = viewport.height * 0.2;
    this.width = viewport.width * 0.03;
    this.viewport = viewport;
    this.centerY = viewport.height / 2 + viewport.height * 0.1;
    // to make the compiter shut up about things
    this.centerX = 0;
    if (this.type == PaddleType.Left) {
      this.centerX = wallMargin + this.width / 2;
    }
    if (this.type == PaddleType.Right) {
      const width = viewport.width * 0.9;
      this.centerX = width + this.width / 2;
    }
  }

  getDrawingCorners(): Pos {
    const cornerX = this.centerX - this.width;
    const cornerY = this.centerY - this.height;
    return {
      x: cornerX,
      y: cornerY,
    };
  }

  move(units: number, direction: Direction): Pos {
    if (direction == Direction.Up) {
      this.centerY -= units;
    }
    if (direction == Direction.Up) {
      this.centerY += units;
    }
    return this.getDrawingCorners();
  }

  draw(ctx: CanvasRenderingContext2D, newPos: Pos) {
    if (this.type === PaddleType.Left) {
      ctx.fillStyle = "white";
    } else {
      ctx.fillStyle = "yellow";
    }
    ctx.fillRect(newPos.x, newPos.y, this.width, this.height);
  }
}
