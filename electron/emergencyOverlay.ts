import { BrowserWindow, screen } from 'electron';

// Last resort: Create a full-screen overlay window that's always on top
export function createEmergencyOverlay(): BrowserWindow | null {
  try {
    const primaryDisplay = screen.getPrimaryDisplay();
    const { width, height } = primaryDisplay.workAreaSize;

    const overlayWindow = new BrowserWindow({
      width,
      height,
      x: 0,
      y: 0,
      frame: false,
      transparent: true,
      alwaysOnTop: true,
      skipTaskbar: true,
      focusable: false,
      minimizable: false,
      maximizable: false,
      closable: false,
      resizable: false,
      fullscreen: false,
      kiosk: false,
      type: 'panel',
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true
      },
      show: false // Don't show initially
    });

    // Make it click-through but visible
    overlayWindow.setIgnoreMouseEvents(true, { forward: true });
    overlayWindow.setOpacity(0.01); // Almost invisible but present
    overlayWindow.setAlwaysOnTop(true, "screen-saver", 2147483647);

    // Load a minimal HTML content
    overlayWindow.loadURL(`data:text/html;charset=utf-8,
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            margin: 0;
            padding: 0;
            width: 100vw;
            height: 100vh;
            background: transparent;
            pointer-events: none;
          }
        </style>
      </head>
      <body></body>
      </html>
    `);

    return overlayWindow;
  } catch (error) {
    console.error('Failed to create emergency overlay:', error);
    return null;
  }
}

// Function to show the overlay as last resort
export function activateEmergencyOverlay(overlayWindow: BrowserWindow): void {
  if (overlayWindow && !overlayWindow.isDestroyed()) {
    try {
      overlayWindow.show();
      overlayWindow.setAlwaysOnTop(true, "screen-saver", 2147483647);
      overlayWindow.focus();
      console.log('EMERGENCY OVERLAY ACTIVATED - Full screen topmost overlay enabled');
    } catch (error) {
      console.error('Failed to activate emergency overlay:', error);
    }
  }
}