// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
    showDesktopToast: (message, duration, title = '系统通知') => {
        ipcRenderer.send('show-desktop-toast', { message, duration, title });
    }
});
