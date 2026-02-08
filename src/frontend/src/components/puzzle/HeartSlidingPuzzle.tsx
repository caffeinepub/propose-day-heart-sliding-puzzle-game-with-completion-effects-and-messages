import { useState, useEffect, useRef } from 'react';
import { PuzzlePiece, GRID_SIZE, PIECE_COUNT } from './puzzleTypes';
import { usePointerDrag } from './usePointerDrag';

interface HeartSlidingPuzzleProps {
  onComplete: () => void;
}

export default function HeartSlidingPuzzle({ onComplete }: HeartSlidingPuzzleProps) {
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [draggedPiece, setDraggedPiece] = useState<number | null>(null);
  const completedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize puzzle pieces
  useEffect(() => {
    const initialPieces: PuzzlePiece[] = [];
    const positions: { x: number; y: number }[] = [];
    
    // Create all grid positions
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        positions.push({ x: col, y: row });
      }
    }

    // Shuffle positions for initial placement
    const shuffledPositions = [...positions].sort(() => Math.random() - 0.5);

    // Create pieces with shuffled positions
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        const index = row * GRID_SIZE + col;
        const startPos = shuffledPositions[index];
        
        initialPieces.push({
          id: index,
          correctRow: row,
          correctCol: col,
          currentRow: startPos.y,
          currentCol: startPos.x,
          isLocked: false,
        });
      }
    }

    setPieces(initialPieces);
    completedRef.current = false;
  }, []);

  // Check if puzzle is complete
  useEffect(() => {
    if (pieces.length === 0 || completedRef.current) return;

    const allCorrect = pieces.every(
      (piece) =>
        piece.currentRow === piece.correctRow &&
        piece.currentCol === piece.correctCol
    );

    if (allCorrect) {
      completedRef.current = true;
      setTimeout(() => {
        onComplete();
      }, 300);
    }
  }, [pieces, onComplete]);

  const handleDragStart = (pieceId: number) => {
    const piece = pieces.find((p) => p.id === pieceId);
    if (piece && !piece.isLocked) {
      setDraggedPiece(pieceId);
    }
  };

  const handleDragEnd = (pieceId: number, offsetX: number, offsetY: number) => {
    setDraggedPiece(null);

    const piece = pieces.find((p) => p.id === pieceId);
    if (!piece || piece.isLocked) return;

    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const pieceSize = rect.width / GRID_SIZE;

    // Calculate which grid cell the piece was dropped in
    const dropCol = Math.round(offsetX / pieceSize);
    const dropRow = Math.round(offsetY / pieceSize);

    // Check if drop position is within bounds
    if (dropCol < 0 || dropCol >= GRID_SIZE || dropRow < 0 || dropRow >= GRID_SIZE) {
      return;
    }

    // Check if another piece is already in this position
    const occupiedPiece = pieces.find(
      (p) => p.id !== pieceId && p.currentRow === dropRow && p.currentCol === dropCol
    );

    if (occupiedPiece && !occupiedPiece.isLocked) {
      // Swap positions
      setPieces((prev) =>
        prev.map((p) => {
          if (p.id === pieceId) {
            const isCorrect = dropRow === piece.correctRow && dropCol === piece.correctCol;
            return { 
              ...p, 
              currentRow: dropRow, 
              currentCol: dropCol,
              isLocked: isCorrect,
            };
          }
          if (p.id === occupiedPiece.id) {
            const isCorrect = piece.currentRow === occupiedPiece.correctRow && piece.currentCol === occupiedPiece.correctCol;
            return { 
              ...p, 
              currentRow: piece.currentRow, 
              currentCol: piece.currentCol,
              isLocked: isCorrect,
            };
          }
          return p;
        })
      );
    } else if (!occupiedPiece) {
      // Move to empty position
      setPieces((prev) =>
        prev.map((p) => {
          if (p.id === pieceId) {
            const isCorrect = dropRow === piece.correctRow && dropCol === piece.correctCol;
            return {
              ...p,
              currentRow: dropRow,
              currentCol: dropCol,
              isLocked: isCorrect,
            };
          }
          return p;
        })
      );
    }
  };

  const { handlePointerDown } = usePointerDrag({
    onDragStart: handleDragStart,
    onDragEnd: handleDragEnd,
    containerRef,
  });

  if (pieces.length === 0) return null;

  return (
    <div className="flex justify-center items-center">
      <div
        ref={containerRef}
        className="relative w-full max-w-md aspect-square bg-muted/30 rounded-2xl border-2 border-primary/20 overflow-hidden"
        style={{
          touchAction: 'none',
        }}
      >
        {pieces.map((piece) => {
          const isDragging = draggedPiece === piece.id;
          const piecePercent = 100 / GRID_SIZE;

          return (
            <div
              key={piece.id}
              data-piece-id={piece.id}
              onPointerDown={(e) => !piece.isLocked && handlePointerDown(e, piece.id)}
              className={`absolute cursor-move transition-all duration-300 ${
                isDragging ? 'z-50 scale-105 opacity-90' : 'z-10'
              } ${piece.isLocked ? 'cursor-default ring-2 ring-primary/50' : ''}`}
              style={{
                width: `${piecePercent}%`,
                height: `${piecePercent}%`,
                left: `${piece.currentCol * piecePercent}%`,
                top: `${piece.currentRow * piecePercent}%`,
                backgroundImage: 'url(/assets/generated/propose-heart-full-transparent.dim_1024x1024.png)',
                backgroundSize: `${GRID_SIZE * 100}%`,
                backgroundPosition: `${(piece.correctCol * 100) / (GRID_SIZE - 1)}% ${
                  (piece.correctRow * 100) / (GRID_SIZE - 1)
                }%`,
                pointerEvents: piece.isLocked ? 'none' : 'auto',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
