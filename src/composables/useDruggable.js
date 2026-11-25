import {onUnmounted} from "vue";

export function useDraggable(onMove) {
    let isDragging = false;

    let offsetX = 0;
    let offsetY = 0;
    function startDrag(event, x, y) {

        if (event.button !== 0) return;

        isDragging = true;

        offsetX = event.clientX - x;
        offsetY = event.clientY - y;

        window.addEventListener('mousemove', drag);
        window.addEventListener('mouseup', stopDrag);
        window.addEventListener('blur', stopDrag);
    }

    function drag(event) {
        if (!isDragging) return;

        const newX = event.clientX - offsetX;
        const newY = event.clientY - offsetY;

        onMove(newX, newY);
    }

    function stopDrag() {
        isDragging = false;

        window.removeEventListener('mousemove', drag);
        window.removeEventListener('mouseup', stopDrag);
        window.removeEventListener('blur', stopDrag);
    }

    onUnmounted(stopDrag);

    return {
        startDrag
    };
}