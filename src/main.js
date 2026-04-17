import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    title: '中医体质与健康管理',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      webSecurity: false,
      scrollBounce: false,
    },
  });

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
  }

  // Hide scrollbar in Electron window
  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.insertCSS(`
      * {
        scrollbar-width: none !important;
        -ms-overflow-style: none !important;
      }
      *::-webkit-scrollbar {
        display: none !important;
      }
    `);
  });

  // Hide the menu bar
  mainWindow.setMenuBarVisibility(false);

  // Open the DevTools but hide its bottom toolbar
  mainWindow.webContents.openDevTools({ mode: 'bottom' });
  setTimeout(() => {
    mainWindow.webContents.devToolsWebContents?.executeJavaScript(`
      const bottomToolbar = document.querySelector('.bottom-toolbar');
      if (bottomToolbar) bottomToolbar.style.display = 'none';
    `);
  }, 100);
};

let notificationWindow = null;

const createNotificationWindow = () => {
  const { screen } = require('electron');
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;

  notificationWindow = new BrowserWindow({
    width: 380,
    height: 140,
    x: width - 400 + 40,
    y: height - 160 + 28,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    show: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  const notificationHTML = `
    <!doctype html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <title>Desktop Toast</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif;
            overflow: hidden;
            background: transparent;
          }
          .toast-container {
            width: 360px;
            background: #fff;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            opacity: 0;
            transform: translateY(100%);
            transition: all 0.3s ease;
            overflow: hidden;
          }
          .toast-container.show { opacity: 1; transform: translateY(0); }
          .toast-container.hide { opacity: 0; transform: translateY(100%); }
          .toast-header {
            background: linear-gradient(135deg, #e8eaf6 0%, #c5cae9 100%);
            padding: 8px 16px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .toast-title {
            font-size: 13px;
            color: #5c6bc0;
            font-weight: 500;
          }
          .toast-count {
            background: rgba(92, 107, 192, 0.2);
            color: #5c6bc0;
            padding: 2px 8px;
            border-radius: 10px;
            font-size: 12px;
          }
          .toast-content {
            padding: 12px 16px;
          }
          .toast-message {
            font-size: 14px;
            color: #333;
            line-height: 1.6;
            margin-bottom: 8px;
            height: 45px;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
          }
          .toast-date {
            font-size: 12px;
            color: #78909c;
          }
          .toast-bottom {
            height: 3px;
            background: linear-gradient(90deg, #e8eaf6 0%, #c5cae9 100%);
          }
        </style>
      </head>
      <body>
        <div class="toast-container" id="toast">
          <div class="toast-header">
            <span class="toast-title" id="title">系统通知</span>
            <span class="toast-count">1</span>
          </div>
          <div class="toast-content">
            <div class="toast-message" id="message"></div>
            <div class="toast-date" id="datetime"></div>
          </div>
          <div class="toast-bottom"></div>
        </div>
        <script>
          const { ipcRenderer } = require('electron');
          const toast = document.getElementById('toast');
          const messageEl = document.getElementById('message');
          const datetimeEl = document.getElementById('datetime');
          const titleEl = document.getElementById('title');
          let timeoutId = null;
          
          function formatDateTime() {
            const now = new Date();
            const month = now.getMonth() + 1;
            const day = now.getDate();
            const hour = now.getHours().toString().padStart(2, '0');
            const minute = now.getMinutes().toString().padStart(2, '0');
            const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
            const weekday = weekdays[now.getDay()];
            return month + '月' + day + '日 ' + hour + ':' + minute + ' ' + weekday;
          }
          
          ipcRenderer.on('show-toast', (event, { message, duration, title = '系统通知' }) => {
            messageEl.textContent = message;
            titleEl.textContent = title;
            datetimeEl.textContent = formatDateTime(); 
            toast.classList.remove('hide');
            toast.classList.add('show');
            if (timeoutId) clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
              toast.classList.remove('show');
              toast.classList.add('hide');
            }, duration - 300);
          });
        <\/script>
      </body>
    </html>
  `;

  notificationWindow.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(notificationHTML));
  notificationWindow.setAlwaysOnTop(true, 'screen-saver');
  notificationWindow.setVisibleOnAllWorkspaces(true);

  notificationWindow.webContents.on('did-finish-load', () => {
  });
};

ipcMain.on('show-desktop-toast', (event, { message, duration, title }) => {
  if (!notificationWindow || notificationWindow.isDestroyed()) {
    createNotificationWindow();
  }

  notificationWindow.webContents.send('show-toast', { message, duration, title });
  notificationWindow.show();
  notificationWindow.focus();

  setTimeout(() => {
    if (notificationWindow && !notificationWindow.isDestroyed()) {
      notificationWindow.hide();
    }
  }, duration);
});

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  createWindow();
  createNotificationWindow();

  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });

  // 5 秒后发送测试通知
  setTimeout(() => {
    if (notificationWindow && !notificationWindow.isDestroyed()) {
      notificationWindow.webContents.send('show-toast', { message: '测试通知', duration: 3000, title: '系统通知' });
      notificationWindow.show();
    }
  }, 5000);
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
