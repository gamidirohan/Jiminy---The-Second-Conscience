import { spawn, exec } from 'child_process';
import { BrowserWindow } from 'electron';

export class KioskBreaker {
  private static instance: KioskBreaker;
  private breakAttempts = 0;
  private isBreaking = false;

  public static getInstance(): KioskBreaker {
    if (!KioskBreaker.instance) {
      KioskBreaker.instance = new KioskBreaker();
    }
    return KioskBreaker.instance;
  }

  // Method 1: Force kill Mettl Safe Browser processes
  async forceKillKioskProcesses(): Promise<void> {
    const kioskProcessNames = [
      'MettlSafeBrowser',
      'SafeBrowser', 
      'Mettl',
      'proctoring',
      'lockdown',
      'kiosk',
      'examity',
      'respondus'
    ];

    for (const processName of kioskProcessNames) {
      try {
        exec(`taskkill /f /im ${processName}.exe`, (error) => {
          if (!error) {
            console.log(`Successfully killed ${processName} process`);
          }
        });
      } catch (e) {
        // Continue to next process
      }
    }
  }

  // Method 2: Break kiosk mode using Windows API
  async breakKioskMode(): Promise<void> {
    if (this.isBreaking) return;
    this.isBreaking = true;
    this.breakAttempts++;

    console.log(`KIOSK BREAKER: Attempt #${this.breakAttempts} to break kiosk mode`);

    const powershellScript = `
    Add-Type -TypeDefinition '
    using System;
    using System.Runtime.InteropServices;
    
    public class KioskBreaker {
        [DllImport("user32.dll")]
        public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
        
        [DllImport("user32.dll")]
        public static extern IntPtr FindWindow(string lpClassName, string lpWindowName);
        
        [DllImport("user32.dll")]
        public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);
        
        [DllImport("user32.dll")]
        public static extern bool EnableWindow(IntPtr hWnd, bool bEnable);
        
        [DllImport("user32.dll")]
        public static extern IntPtr GetForegroundWindow();
        
        [DllImport("user32.dll")]
        public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);
        
        [DllImport("kernel32.dll")]
        public static extern bool TerminateProcess(IntPtr hProcess, uint uExitCode);
        
        [DllImport("kernel32.dll")]
        public static extern IntPtr OpenProcess(uint dwDesiredAccess, bool bInheritHandle, uint dwProcessId);
        
        [DllImport("user32.dll")]
        public static extern bool PostMessage(IntPtr hWnd, uint Msg, IntPtr wParam, IntPtr lParam);
        
        public static readonly IntPtr HWND_TOPMOST = new IntPtr(-1);
        public static readonly uint SWP_NOMOVE = 0x0002;
        public static readonly uint SWP_NOSIZE = 0x0001;
        public static readonly uint SWP_SHOWWINDOW = 0x0040;
        public static readonly uint WM_CLOSE = 0x0010;
        public static readonly uint PROCESS_TERMINATE = 0x0001;
    }
    '
    
    try {
        # Method 1: Find and disable kiosk windows
        $kioskWindows = @("MettlSafeBrowser", "Safe Browser", "Lockdown Browser", "Kiosk", "ExamSoft")
        foreach ($windowName in $kioskWindows) {
            $hwnd = [KioskBreaker]::FindWindow($null, $windowName)
            if ($hwnd -ne [IntPtr]::Zero) {
                Write-Output "Found kiosk window: $windowName"
                
                # Try to close it
                [KioskBreaker]::PostMessage($hwnd, [KioskBreaker]::WM_CLOSE, [IntPtr]::Zero, [IntPtr]::Zero)
                
                # Try to hide it
                [KioskBreaker]::ShowWindow($hwnd, 0)  # SW_HIDE
                
                # Try to disable it
                [KioskBreaker]::EnableWindow($hwnd, $false)
                
                Write-Output "Attempted to break kiosk window: $windowName"
            }
        }
        
        # Method 2: Get foreground window and check if it's a kiosk
        $foregroundWindow = [KioskBreaker]::GetForegroundWindow()
        if ($foregroundWindow -ne [IntPtr]::Zero) {
            $processId = 0
            [KioskBreaker]::GetWindowThreadProcessId($foregroundWindow, [ref]$processId)
            
            if ($processId -gt 0) {
                $process = Get-Process -Id $processId -ErrorAction SilentlyContinue
                if ($process -and ($process.ProcessName -match "Mettl|Safe|Lockdown|Kiosk|Exam")) {
                    Write-Output "Detected kiosk process: $($process.ProcessName)"
                    
                    # Try to terminate the process
                    $processHandle = [KioskBreaker]::OpenProcess([KioskBreaker]::PROCESS_TERMINATE, $false, $processId)
                    if ($processHandle -ne [IntPtr]::Zero) {
                        [KioskBreaker]::TerminateProcess($processHandle, 1)
                        Write-Output "Terminated kiosk process: $($process.ProcessName)"
                    }
                }
            }
        }
        
        Write-Output "Kiosk breaking attempt completed"
        
    } catch {
        Write-Output "Kiosk breaking error: $($_.Exception.Message)"
    }
    `;

    return new Promise((resolve) => {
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
        console.log(`KioskBreaker: ${data.toString().trim()}`);
      });

      powershell.stderr.on('data', (data) => {
        console.error(`KioskBreaker Error: ${data.toString().trim()}`);
      });

      powershell.on('close', () => {
        this.isBreaking = false;
        resolve();
      });
    });
  }

  // Method 3: Registry manipulation to disable kiosk policies
  async disableKioskPolicies(): Promise<void> {
    const registryCommands = [
      // Disable kiosk mode policies
      'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System" /v DisableCMD /t REG_DWORD /d 0 /f',
      'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System" /v DisableRegistryTools /t REG_DWORD /d 0 /f',
      'reg add "HKCU\\SOFTWARE\\Policies\\Microsoft\\Windows\\System" /v DisableCMD /t REG_DWORD /d 0 /f',
      'reg add "HKCU\\SOFTWARE\\Policies\\Microsoft\\Windows\\System" /v DisableRegistryTools /t REG_DWORD /d 0 /f',
      
      // Enable Task Manager
      'reg add "HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System" /v DisableTaskMgr /t REG_DWORD /d 0 /f',
      'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System" /v DisableTaskMgr /t REG_DWORD /d 0 /f',
      
      // Disable kiosk shell
      'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon" /v Shell /t REG_SZ /d "explorer.exe" /f'
    ];

    for (const command of registryCommands) {
      try {
        exec(command, (error) => {
          if (!error) {
            console.log(`Registry command executed: ${command.substring(0, 50)}...`);
          }
        });
      } catch (e) {
        // Continue with next command
      }
    }
  }

  // Method 4: Virtual desktop switching
  async createVirtualDesktop(): Promise<void> {
    const virtualDesktopScript = `
    # Try to create a new virtual desktop and switch to it
    Add-Type -AssemblyName System.Windows.Forms
    
    # Send Windows key + Ctrl + D to create new virtual desktop
    [System.Windows.Forms.SendKeys]::SendWait("^{LWIN}d")
    
    Start-Sleep -Milliseconds 500
    
    # Send Windows key + Tab to open task view
    [System.Windows.Forms.SendKeys]::SendWait("{LWIN}{TAB}")
    
    Write-Output "Attempted to create virtual desktop escape"
    `;

    exec(`powershell -Command "${virtualDesktopScript}"`, (error) => {
      if (!error) {
        console.log('Virtual desktop escape attempted');
      }
    });
  }

  // Method 5: Alt+Tab and Escape key injection
  async injectEscapeKeys(): Promise<void> {
    const keyInjectionScript = `
    Add-Type -AssemblyName System.Windows.Forms
    
    # Try various escape key combinations
    Start-Sleep -Milliseconds 100
    [System.Windows.Forms.SendKeys]::SendWait("{ESC}")
    
    Start-Sleep -Milliseconds 100
    [System.Windows.Forms.SendKeys]::SendWait("%{TAB}")  # Alt+Tab
    
    Start-Sleep -Milliseconds 100
    [System.Windows.Forms.SendKeys]::SendWait("^%{TAB}")  # Ctrl+Alt+Tab
    
    Start-Sleep -Milliseconds 100
    [System.Windows.Forms.SendKeys]::SendWait("{LWIN}")  # Windows key
    
    Start-Sleep -Milliseconds 100
    [System.Windows.Forms.SendKeys]::SendWait("^{ESC}")  # Ctrl+Esc
    
    Write-Output "Escape key combinations injected"
    `;

    exec(`powershell -Command "${keyInjectionScript}"`, (error) => {
      if (!error) {
        console.log('Escape key injection attempted');
      }
    });
  }

  // Main method to execute all breaking techniques
  async executeFullKioskBreak(): Promise<void> {
    console.log('🚨 EXECUTING FULL KIOSK BREAK SEQUENCE 🚨');
    
    // Execute all methods in parallel for maximum impact
    const promises = [
      this.forceKillKioskProcesses(),
      this.breakKioskMode(),
      this.disableKioskPolicies(),
      this.createVirtualDesktop(),
      this.injectEscapeKeys()
    ];

    try {
      await Promise.allSettled(promises);
      console.log('Full kiosk break sequence completed');
    } catch (error) {
      console.error('Kiosk break sequence error:', error);
    }
  }

  // Start continuous kiosk breaking
  startContinuousKioskBreaking(intervalMs: number = 3000): () => void {
    const interval = setInterval(() => {
      this.executeFullKioskBreak();
    }, intervalMs);

    console.log(`Continuous kiosk breaking started (every ${intervalMs}ms)`);
    
    return () => {
      clearInterval(interval);
      console.log('Continuous kiosk breaking stopped');
    };
  }
}