# DevInfra Desktop — Multi-Platform Release Distribution (`/downloads`)

This directory contains production-ready distribution packages for **DevInfra Desktop** across **Windows (MSI & EXE)**, **Linux (ZIP)**, and **macOS (ZIP)**, plus a consolidated all-in-one multi-platform bundle, cryptographic SHA-256 checksums, and JSON metadata ready to be featured directly on your project website.

---

## 📦 Available Downloadable Packages

### 🪟 Windows Packages
| Package | Format | Architecture | Size | Description |
| :--- | :--- | :--- | :--- | :--- |
| **[`DevInfraSetup.msi`](./DevInfraSetup.msi)** | Windows Installer (`.msi`) | x64 (64-bit) | 186.0 MB | **Enterprise Windows Installer** compiled with WiX. Supports silent unattended installs (`msiexec /i DevInfraSetup.msi /qn`), group policies, and custom directory selection. |
| **[`DevInfra-0.1.3-x64.msi`](./DevInfra-0.1.3-x64.msi)** | Windows Installer (`.msi`) | x64 (64-bit) | 186.0 MB | Version-pinned MSI installer. |
| **[`DevInfraSetup.exe`](./DevInfraSetup.exe)** | Windows Installer (`.exe`) | x64 (64-bit) | 182.1 MB | **Standard 1-Click Installer** with automatic Start Menu and Desktop shortcuts. |
| **[`DevInfra-Setup-0.1.3-x64.exe`](./DevInfra-Setup-0.1.3-x64.exe)** | Windows Installer (`.exe`) | x64 (64-bit) | 182.1 MB | Version-pinned EXE installer. |
| **[`DevInfra-win32-x64-0.1.3.zip`](./DevInfra-win32-x64-0.1.3.zip)** | Portable Archive (`.zip`) | x64 (64-bit) | 185.8 MB | **Portable Standalone Package**. Unpack and double-click `devinfra.exe` without admin privileges. |

### 🐧 Linux Packages
| Package | Format | Architecture | Size | Description |
| :--- | :--- | :--- | :--- | :--- |
| **[`devinfra_0.1.3_amd64.deb`](./devinfra_0.1.3_amd64.deb)** | Debian Package (`.deb`) | x86_64 / amd64 | 152.3 MB | Standard Debian package for **Ubuntu, Debian, Linux Mint, Pop!_OS, and Elementary OS**. Install via `sudo dpkg -i devinfra_0.1.3_amd64.deb`. |
| **[`DevInfra-0.1.3.AppImage`](./DevInfra-0.1.3.AppImage)** | Universal Standalone (`.AppImage`) | x86_64 | 152.2 MB | Universal standalone package for **Fedora, Arch Linux, Manjaro, openSUSE, RHEL, CentOS, Rocky Linux, and Void Linux**. Make executable and launch: `chmod +x DevInfra-0.1.3.AppImage && ./DevInfra-0.1.3.AppImage`. |
| **[`DevInfra-linux-x64-0.1.3.tar.gz`](./DevInfra-linux-x64-0.1.3.tar.gz)** | Standalone Tarball (`.tar.gz`) | x86_64 | 152.3 MB | Standalone portable archive for all Linux distributions. Extract and run: `tar -xzf DevInfra-linux-x64-0.1.3.tar.gz`. |

### 🍎 macOS Packages
| Package | Format | Architecture | Size | Description |
| :--- | :--- | :--- | :--- | :--- |
| **[`DevInfra-darwin-x64-0.1.3.zip`](./DevInfra-darwin-x64-0.1.3.zip)** | Application Bundle (`.zip`) | x64 / Rosetta 2 | 154.3 MB | `DevInfra.app` standalone bundle for macOS. Unzip and drag `DevInfra.app` into `/Applications`. |

### 🌐 Consolidated Multi-Platform Bundle
| Package | Format | Size | Description |
| :--- | :--- | :--- | :--- |
| **[`DevInfra-All-Platforms-v0.1.3.zip`](./DevInfra-All-Platforms-v0.1.3.zip)** | Consolidated (`.zip`) | 857.9 MB | **All-in-One Multi-Platform Distribution**. Contains Windows MSI, Windows EXE, Windows Portable ZIP, Linux ZIP, and macOS ZIP in a single download. |

---

## 🔒 Verification & Integrity (SHA-256)

Checksums are stored in [`SHA256SUMS.txt`](./SHA256SUMS.txt):

```text
6e75f221866c6a967c8ba794cd7cc61486693fe0be07453dfe6f2ee45c8bf5ef  DevInfraSetup.exe
6e75f221866c6a967c8ba794cd7cc61486693fe0be07453dfe6f2ee45c8bf5ef  DevInfra-Setup-0.1.3-x64.exe
ece34ba6bc1fd5fe5f52890340aa0cafce1535b8c6357f29c58c0188790e7969  DevInfraSetup.msi
ece34ba6bc1fd5fe5f52890340aa0cafce1535b8c6357f29c58c0188790e7969  DevInfra-0.1.3-x64.msi
23872fe0d854a8943ea22775fff14ef7b2a73b0a70d995074c08f9b13291599e  DevInfra-win32-x64-0.1.3.zip
a907f83545fa9631f6747850908e6d6acd80c7ade2001addf5937f06116b2b19  devinfra_0.1.3_amd64.deb
39192324e49ea9d0d0db1a0f0523c9b47cba0637e4951f32170385272535bab3  DevInfra-0.1.3.AppImage
8a426f1d06a30a39268fa8da714d807c30c4fd8f980daa6e92aea5f14ce0cae5  DevInfra-linux-x64-0.1.3.tar.gz
6ccae03a94dd82c43489ef7ef7647c2593d757cad68f49f4db77a749042138ee  DevInfra-darwin-x64-0.1.3.zip
6e125b8968a494c135b5a3bd8f05e8cf75fe4d0b34a9d52fd73f424ebe12653e  DevInfra-All-Platforms-v0.1.3.zip
```

### Verify on Windows
```powershell
Get-FileHash -Algorithm SHA256 .\DevInfraSetup.msi
```

### Verify on Linux / macOS
```bash
sha256sum -c SHA256SUMS.txt
```

---

## 💻 Website Integration Code Snippet

### Multi-Platform Tabbed Download Component (HTML/CSS)

```html
<div class="download-section" style="max-width: 640px; margin: 0 auto; font-family: sans-serif;">
  <div style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; background: #ffffff;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <h2 style="margin: 0; font-size: 22px;">Get DevInfra Desktop</h2>
      <span style="background: #e0f2fe; color: #0284c7; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600;">v0.1.3</span>
    </div>

    <!-- Windows Downloads -->
    <div style="margin-bottom: 16px; padding: 12px; background: #f8fafc; border-radius: 8px;">
      <div style="font-weight: 600; margin-bottom: 8px; color: #0f172a;">Windows (64-bit)</div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <a href="/downloads/DevInfraSetup.msi" style="background: #0f172a; color: #fff; padding: 8px 14px; border-radius: 6px; text-decoration: none; font-size: 13px; font-weight: 600;">
          Download .MSI (186 MB)
        </a>
        <a href="/downloads/DevInfraSetup.exe" style="background: #334155; color: #fff; padding: 8px 14px; border-radius: 6px; text-decoration: none; font-size: 13px; font-weight: 600;">
          Download .EXE (182 MB)
        </a>
        <a href="/downloads/DevInfra-win32-x64-0.1.3.zip" style="color: #475569; padding: 8px 10px; text-decoration: underline; font-size: 13px;">
          Portable .ZIP
        </a>
      </div>
    </div>

    <!-- Linux Downloads -->
    <div style="margin-bottom: 16px; padding: 12px; background: #f8fafc; border-radius: 8px;">
      <div style="font-weight: 600; margin-bottom: 8px; color: #0f172a;">Linux (x86_64)</div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <a href="/downloads/devinfra_0.1.3_amd64.deb" style="background: #0f172a; color: #fff; padding: 8px 14px; border-radius: 6px; text-decoration: none; font-size: 13px; font-weight: 600;">
          Download .DEB (Ubuntu/Debian, 152 MB)
        </a>
        <a href="/downloads/DevInfra-0.1.3.AppImage" style="background: #334155; color: #fff; padding: 8px 14px; border-radius: 6px; text-decoration: none; font-size: 13px; font-weight: 600;">
          Universal .AppImage (152 MB)
        </a>
        <a href="/downloads/DevInfra-linux-x64-0.1.3.tar.gz" style="color: #475569; padding: 8px 10px; text-decoration: underline; font-size: 13px;">
          Tarball .tar.gz
        </a>
      </div>
    </div>

    <!-- macOS Downloads -->
    <div style="margin-bottom: 16px; padding: 12px; background: #f8fafc; border-radius: 8px;">
      <div style="font-weight: 600; margin-bottom: 8px; color: #0f172a;">macOS (x64 / Intel &amp; Apple Silicon)</div>
      <a href="/downloads/DevInfra-darwin-x64-0.1.3.zip" style="background: #0f172a; color: #fff; padding: 8px 14px; border-radius: 6px; text-decoration: none; font-size: 13px; font-weight: 600; display: inline-block;">
        Download macOS .ZIP (154 MB)
      </a>
    </div>

    <!-- All-In-One Bundle -->
    <div style="text-align: center; margin-top: 16px; font-size: 12px; color: #64748b;">
      Looking for all platforms? <a href="/downloads/DevInfra-All-Platforms-v0.1.3.zip" style="color: #0284c7; font-weight: 600;">Download Complete All-in-One ZIP (858 MB)</a>
    </div>
  </div>
</div>
```
