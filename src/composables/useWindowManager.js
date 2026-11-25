import { ref } from 'vue';
import { apps } from '../core/appRegistry.js';

/**
 * @typedef {Object} AppWindowData
 * @property {string} id
 * @property {string} title
 * @property {number} x
 * @property {number} y
 * @property {number} width
 * @property {number} height
 */

export function useWindowManager() {
    /** @type {import('vue').Ref<AppWindowData[]>} */
    const windows = ref([]);

    function isWindowOpen(appId) {
        return windows.value.some(
            win => win.id === appId
        );
    }

    function openWindow(appId) {
        const app = apps.find(app => app.id === appId);

        if (!app || isWindowOpen(appId)) return;

        const offset = windows.value.length * 30;

        windows.value.push({
            id: app.id,
            title: app.name,
            x: 100 + offset,
            y: 100 + offset,
            width: 500,
            height: 350
        });
    }

    function closeWindow(appId) {
        windows.value = windows.value.filter(
            win => win.id !== appId
        );
    }

    function moveWindow(appId, x, y) {
        const win = windows.value.find(
            win => win.id === appId
        );

        if (!win) return;

        win.x = x;
        win.y = y;
    }

    return {
        windows,
        isWindowOpen,
        openWindow,
        closeWindow,
        moveWindow
    };
}