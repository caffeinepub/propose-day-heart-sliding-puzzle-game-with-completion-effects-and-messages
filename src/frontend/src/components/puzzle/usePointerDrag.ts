import { useRef, RefObject } from 'react';

interface UsePointerDragProps {
  onDragStart: (pieceId: number) => void;
  onDragEnd: (pieceId: number, offsetX: number, offsetY: number) => void;
  containerRef: RefObject<HTMLDivElement | null>;
}

export function usePointerDrag({ onDragStart, onDragEnd, containerRef }: UsePointerDragProps) {
  const dragStateRef = useRef<{
    pieceId: number | null;
    startX: number;
    startY: number;
    currentX: number;
    currentY: number;
    element: HTMLElement | null;
  }>({
    pieceId: null,
    startX: 0,
    startY: 0,
    currentX: 0,
    currentY: 0,
    element: null,
  });

  const handlePointerDown = (e: React.PointerEvent, pieceId: number) => {
    e.preventDefault();
    const target = e.currentTarget as HTMLElement;
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const pieceRect = target.getBoundingClientRect();

    dragStateRef.current = {
      pieceId,
      startX: pieceRect.left - rect.left,
      startY: pieceRect.top - rect.top,
      currentX: e.clientX,
      currentY: e.clientY,
      element: target,
    };

    target.setPointerCapture(e.pointerId);
    onDragStart(pieceId);

    target.addEventListener('pointermove', handlePointerMove);
    target.addEventListener('pointerup', handlePointerUp);
    target.addEventListener('pointercancel', handlePointerUp);
  };

  const handlePointerMove = (e: PointerEvent) => {
    const state = dragStateRef.current;
    if (!state.element || state.pieceId === null) return;

    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const deltaX = e.clientX - state.currentX;
    const deltaY = e.clientY - state.currentY;

    const newX = state.startX + deltaX;
    const newY = state.startY + deltaY;

    state.element.style.left = `${newX}px`;
    state.element.style.top = `${newY}px`;
    state.element.style.transition = 'none';
  };

  const handlePointerUp = (e: PointerEvent) => {
    const state = dragStateRef.current;
    if (!state.element || state.pieceId === null) return;

    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const pieceRect = state.element.getBoundingClientRect();

    const offsetX = pieceRect.left - rect.left;
    const offsetY = pieceRect.top - rect.top;

    state.element.style.transition = '';
    state.element.removeEventListener('pointermove', handlePointerMove);
    state.element.removeEventListener('pointerup', handlePointerUp);
    state.element.removeEventListener('pointercancel', handlePointerUp);

    onDragEnd(state.pieceId, offsetX, offsetY);

    dragStateRef.current = {
      pieceId: null,
      startX: 0,
      startY: 0,
      currentX: 0,
      currentY: 0,
      element: null,
    };
  };

  return { handlePointerDown };
}
