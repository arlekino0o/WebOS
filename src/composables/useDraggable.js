import { onUnmounted } from 'vue';

export function useDraggable(onMove) {
  let offsetX = 0;
  let offsetY = 0;

  function startDrag(event, x, y) {
    offsetX = event.clientX - x;
    offsetY = event.clientY - y;
    window.addEventListener('mousemove', drag);
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('blur', stopDrag);
  }

  function drag(event) {
    onMove(event.clientX - offsetX, event.clientY - offsetY);
  }

  function stopDrag() {
    window.removeEventListener('mousemove', drag);
    window.removeEventListener('mouseup', stopDrag);
    window.removeEventListener('blur', stopDrag);
  }

  onUnmounted(stopDrag);
  return { startDrag };
}
