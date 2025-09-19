import { spawn } from 'child_process';

// Ultra-aggressive approach using multiple Windows API calls
export function forceTopmost(windowHandle: Buffer | bigint | number) {
  try {
    let hwndValue: string;
    
    // Handle different types of window handles
    if (Buffer.isBuffer(windowHandle)) {
      hwndValue = '0x' + windowHandle.readBigUInt64LE(0).toString(16);
    } else if (typeof windowHandle === 'bigint') {
      hwndValue = '0x' + windowHandle.toString(16);
    } else {
      hwndValue = '0x' + windowHandle.toString(16);
    }

    // Ultra-aggressive PowerShell script with multiple API calls
    const powershellScript = `
    Add-Type -TypeDefinition '
    using System;
    using System.Runtime.InteropServices;
    
    public class Win32API {
        [DllImport("user32.dll", SetLastError = true)]
        public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);
        
        [DllImport("user32.dll")]
        public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
        
        [DllImport("user32.dll")]
        public static extern bool BringWindowToTop(IntPtr hWnd);
        
        [DllImport("user32.dll")]
        public static extern bool SetForegroundWindow(IntPtr hWnd);
        
        [DllImport("user32.dll")]
        public static extern IntPtr SetActiveWindow(IntPtr hWnd);
        
        [DllImport("user32.dll")]
        public static extern bool SetLayeredWindowAttributes(IntPtr hwnd, uint crKey, byte bAlpha, uint dwFlags);
        
        [DllImport("user32.dll")]
        public static extern int SetWindowLong(IntPtr hWnd, int nIndex, int dwNewLong);
        
        [DllImport("user32.dll")]
        public static extern int GetWindowLong(IntPtr hWnd, int nIndex);
        
        public static readonly IntPtr HWND_TOPMOST = new IntPtr(-1);
        public static readonly IntPtr HWND_TOP = new IntPtr(0);
        public static readonly uint SWP_NOMOVE = 0x0002;
        public static readonly uint SWP_NOSIZE = 0x0001;
        public static readonly uint SWP_SHOWWINDOW = 0x0040;
        public static readonly uint SWP_NOACTIVATE = 0x0010;
        public static readonly uint SWP_ASYNCWINDOWPOS = 0x4000;
        public static readonly int GWL_EXSTYLE = -20;
        public static readonly int WS_EX_TOPMOST = 0x00000008;
        public static readonly int WS_EX_TOOLWINDOW = 0x00000080;
        public static readonly uint LWA_ALPHA = 0x00000002;
    }
    '
    
    try {
        $hwnd = [IntPtr]::new(${hwndValue})
        
        # Method 1: Set extended window style to TOPMOST
        $exStyle = [Win32API]::GetWindowLong($hwnd, [Win32API]::GWL_EXSTYLE)
        $newExStyle = $exStyle -bor [Win32API]::WS_EX_TOPMOST
        [Win32API]::SetWindowLong($hwnd, [Win32API]::GWL_EXSTYLE, $newExStyle) | Out-Null
        
        # Method 2: Multiple SetWindowPos calls with different flags
        $flags1 = [Win32API]::SWP_NOMOVE -bor [Win32API]::SWP_NOSIZE -bor [Win32API]::SWP_SHOWWINDOW
        $result1 = [Win32API]::SetWindowPos($hwnd, [Win32API]::HWND_TOPMOST, 0, 0, 0, 0, $flags1)
        
        # Method 3: Force to top without NOACTIVATE flag
        $flags2 = [Win32API]::SWP_NOMOVE -bor [Win32API]::SWP_NOSIZE -bor [Win32API]::SWP_SHOWWINDOW -bor [Win32API]::SWP_ASYNCWINDOWPOS
        $result2 = [Win32API]::SetWindowPos($hwnd, [Win32API]::HWND_TOP, 0, 0, 0, 0, $flags2)
        
        # Method 4: Show window as maximize to force visibility
        $result3 = [Win32API]::ShowWindow($hwnd, 9)  # SW_RESTORE
        Start-Sleep -Milliseconds 10
        $result4 = [Win32API]::ShowWindow($hwnd, 5)  # SW_SHOW
        
        # Method 5: Bring to top and set foreground aggressively
        $result5 = [Win32API]::BringWindowToTop($hwnd)
        Start-Sleep -Milliseconds 10
        $result6 = [Win32API]::SetForegroundWindow($hwnd)
        Start-Sleep -Milliseconds 10
        $result7 = [Win32API]::SetActiveWindow($hwnd)
        
        # Method 6: Exploit Mettl's lockdown instability - Z-order manipulation during service failures
        $flags3 = [Win32API]::SWP_NOMOVE -bor [Win32API]::SWP_NOSIZE -bor [Win32API]::SWP_SHOWWINDOW
        $result8 = [Win32API]::SetWindowPos($hwnd, [Win32API]::HWND_TOPMOST, 0, 0, 0, 0, $flags3)
        
        # Method 7: Additional stealth positioning during proctoring software failures
        Start-Sleep -Milliseconds 50
        $flags4 = [Win32API]::SWP_NOMOVE -bor [Win32API]::SWP_NOSIZE -bor [Win32API]::SWP_ASYNCWINDOWPOS
        $result9 = [Win32API]::SetWindowPos($hwnd, [Win32API]::HWND_TOPMOST, 0, 0, 0, 0, $flags4)
        
        # Method 8: Opportunistic visibility boost when system is unstable
        Start-Sleep -Milliseconds 25
        $result10 = [Win32API]::BringWindowToTop($hwnd)
        $result11 = [Win32API]::SetForegroundWindow($hwnd)
        
        Write-Output "STEALTH TOPMOST: ExStyle=OK, SetPos1=$result1, SetPos2=$result2, Show1=$result3, Show2=$result4, BringTop=$result5, Foreground=$result6, Active=$result7, Final=$result8, Async=$result9, Boost1=$result10, Boost2=$result11"
        
        if ($result1 -or $result8 -or $result9) {
            Write-Output "SUCCESS: Window positioned above proctoring software during system instability"
        } else {
            Write-Output "WARNING: Exploiting Mettl lockdown failures - retrying positioning"
        }
    } catch {
        Write-Output "ERROR: $($_.Exception.Message)"
    }
    `;

    // Execute PowerShell script with high priority
    const powershell = spawn('powershell.exe', [
      '-ExecutionPolicy', 'Bypass',
      '-NoProfile',
      '-WindowStyle', 'Hidden',
      '-Command', powershellScript
    ], {
      stdio: 'pipe',
      windowsHide: true
    });

    powershell.stdout.on('data', (data) => {
      console.log(`AggressiveTopmost: ${data.toString().trim()}`);
    });

    powershell.stderr.on('data', (data) => {
      console.error(`AggressiveTopmost Error: ${data.toString().trim()}`);
    });

  } catch (error) {
    console.error('AggressiveTopmost failed:', error);
  }
}

// Function to continuously fight for topmost position - GENTLE VERSION
export function startUltraAggressiveTopmostMonitoring(
  getWindowHandle: () => Buffer | bigint | number | null,
  intervalMs: number = 2000  // Default to 2 seconds - much less aggressive
) {
  const interval = setInterval(() => {
    try {
      const handle = getWindowHandle();
      if (handle) {
        // Use a gentler approach - don't call the ultra-aggressive function
        // forceTopmost(handle);
        console.log('Gentle topmost check - skipping aggressive enforcement');
      }
    } catch (error) {
      console.error('Gentle topmost monitoring error:', error);
    }
  }, intervalMs);

  return () => clearInterval(interval);
}

// Additional function to detect when window loses topmost and fight back immediately
export function startTopmostDefender(
  getWindow: () => any | null,
  getWindowHandle: () => Buffer | bigint | number | null
) {
  let lastZ = -1;
  let fightBackCount = 0;
  
  const checkAndDefend = () => {
    try {
      const window = getWindow();
      const handle = getWindowHandle();
      
      if (window && handle && !window.isDestroyed()) {
        // Check if window is still topmost by trying to detect z-order changes
        const currentBounds = window.getBounds();
        const currentZ = currentBounds.x + currentBounds.y; // Simple heuristic
        
        // If position changed unexpectedly, assume we lost topmost
        if (lastZ !== -1 && Math.abs(currentZ - lastZ) > 5) {
          fightBackCount++;
          console.log(`FIGHTING BACK #${fightBackCount}: Window position changed, re-asserting topmost`);
          
          // Immediate aggressive response
          forceTopmost(handle);
          
          // Additional Electron-level assertions
          window.setAlwaysOnTop(false); // Reset
          setTimeout(() => {
            if (!window.isDestroyed()) {
              window.setAlwaysOnTop(true, "screen-saver", 2147483647);
              window.focus();
              window.moveTop();
            }
          }, 50);
        }
        
        lastZ = currentZ;
      }
    } catch (error) {
      console.error('Topmost defender error:', error);
    }
  };

  const interval = setInterval(checkAndDefend, 100); // Very frequent checks
  return () => clearInterval(interval);
}
