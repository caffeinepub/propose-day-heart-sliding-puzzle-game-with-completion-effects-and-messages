export interface PuzzlePiece {
  id: number;
  correctRow: number;
  correctCol: number;
  currentRow: number;
  currentCol: number;
  isLocked: boolean;
}

export const GRID_SIZE = 3;
export const PIECE_COUNT = GRID_SIZE * GRID_SIZE;
