# Stillwater Ridge · Town Alpha 07 · Ubuntu VPS

[Windows SSH installer](https://github.com/ZachKing/Stillwater-Ridge/releases/download/town-alpha-07/Install-Stillwater-Town07.exe) · [Linux installer](https://github.com/ZachKing/Stillwater-Ridge/releases/download/town-alpha-07/Stillwater-Town07-linux-x64.run) · [PowerShell script](https://github.com/ZachKing/Stillwater-Ridge/releases/download/town-alpha-07/Install-Stillwater.ps1) · [Checksums](SHA256SUMS)

Use the Windows **Town Alpha 07** client with this **protocol 21** host. The dedicated server supports up to four hunters. The VPS needs Ubuntu **26.04 LTS on x86-64**, systemd, OpenSSH, a root or sudo login and free space for the upload, the installed files and private backups. Allow at least 1 GiB free for installation and keep additional space available as the world grows. The game does not use a GPU. The package contains both server executables, a reserve archive, the console page, licenses and service files. There is no package download during installation.

## Install from your Windows PC

**Use the single Windows file** `Install-Stillwater-Town07.exe`. It includes the Linux payload. Run it in a writable folder. Enter your servers public IPv4 address, your usual SSH user and optional SSH port when asked. You can also run this in PowerShell with your address in place of the example. Leave your Windows execution policy as it is.

```powershell
.\Install-Stillwater-Town07.exe -Server 192.0.2.10 -User root
```

It checks the embedded archive, writes one temporary file beside itself, transfers the Linux installer using Windows OpenSSH, and removes the temporary file on exit. This file is built locally without a commercial code-signing certificate. To check the payload offline use `-VerifyOnly`. To preview the OpenSSH commands without connecting use `-WhatIf`. It accepts the same optional port, identity file and upgrade switches as the PowerShell launcher.

**Script alternative**. Where local scripts are enabled, keep the `.run` file next to `Install-Stillwater.ps1` and use the following commands instead.

```powershell
$Vps = '192.0.2.10'
.\Install-Stillwater.ps1 -Server $Vps -User root
```

For a sudo login or a nonstandard SSH port, substitute your values. Omit the key option when using a password or an SSH agent.

```powershell
.\Install-Stillwater.ps1 -Server $Vps -User ubuntu -SshPort 2222 -IdentityFile 'D:\Keys\Contabo'
```

The launcher uses [Windows OpenSSH](https://learn.microsoft.com/windows-server/administration/openssh/openssh-overview). It checks SHA-256, uploads over SCP, checks the uploaded file over SSH and runs the installer in a terminal. Expect separate authentication prompts for SCP, SSH and possibly sudo. On a first connection, verify the SSH host fingerprint using your provider console. Do not share a password or a private key. A successful install removes the temporary upload. The game and web console start automatically after reboot. You can close PowerShell.

**If PowerShell blocks a local script**, use OpenSSH directly from the same folder. No execution-policy change is needed. Choose a fresh remote filename on repeat attempts.

```powershell
$Vps = '192.0.2.10'
$Login = "root@$Vps"
$File = 'Stillwater-Town07-linux-x64.run'
$Upload = 'stillwater-' + [guid]::NewGuid().ToString('N') + '.run'
scp.exe ".\$File" "${Login}:$Upload"
ssh.exe -t $Login "echo 'a376425694e490e06299d578d9b84109a3a2ab10871bdf7dcd768a5425e33667  $Upload' | sha256sum -c - && bash ./$Upload && rm -f -- ./$Upload"
```

With a non-root login, replace `&& bash` inside the SSH command with `&& sudo bash`. For a custom SSH port, use `scp.exe -P 2222` and `ssh.exe -p 2222`. The file checksum guards against corruption. Use a trusted copy of this package and launcher.

## Open the owner console

1. Keep the SHA-256 **certificate fingerprint** printed by the installer. You can read it again over SSH with `sudo stillwaterctl web`. This fingerprint belongs to the HTTPS console. The SSH host key and game server identity are separate.
2. In your browser enter **https://YOUR-VPS-IP:27443** using your VPS IPv4 address. The certificate is generated on this VPS and is self-signed. A browser warning is expected. Inspect the certificate details and compare its full SHA-256 fingerprint with the one shown over SSH. If they differ, stop and investigate. Do not disable browser certificate checks or install a system-wide trust exception.
3. After confirming the match, proceed to this specific site. In the SSH terminal run `sudo stillwaterctl owner-key`. Paste the returned value into **Owner sign in**. Keep this owner key private. No hunter needs it.
4. **Overview** shows game state, the copyable game endpoint, connected slots, uptime and recent CPU and memory readings. CPU is the share of all available logical cores consumed by the game service. The graph starts with your first samples. **Console** shows up to 100 recent service log lines in UTC with filtering and pause.
5. **Hunters** reveals one invitation at a time. Use **Backups** to save a private archive on the VPS. **Settings** changes the name, time scale, friendly fire and guest policy. Leave public guests off to keep the world invite-only. The console stays online while the game is stopped.

The owner session expires after 30 minutes of inactivity or eight hours total. Logging out invalidates that session. The console deliberately limits actions to reserve operations. It provides no arbitrary VPS command prompt.

## Bring in the other hunters

| Purpose | Protocol | Port | Who needs access |
| --- | --- | --- | --- |
| Game | UDP | 27245 | Invited players |
| Owner console | HTTPS over TCP | 27443 | Owner only |
| Existing SSH | TCP | Your existing port | VPS operator |

The installer leaves SSH and both firewalls unchanged. If the game or console is unreachable from Windows, check [Contabo's firewall](https://help.contabo.com/en/support/solutions/articles/103000390430-firewall-what-is-it-and-how-does-it-protect-my-vps-vds-) and [Ubuntu's firewall](https://documentation.ubuntu.com/server/how-to/security/firewalls/). Keep the existing SSH rule. Restrict TCP 27443 to your own source address where practical. A TCP port test does not check the game's UDP port.

Each hunter opens **Multiplayer → Direct Join**, enters a hunter name and `YOUR-VPS-IP:27245`, pastes their own invitation with Ctrl+V, then selects **Join reserve**. **Save to My Servers** lets them return with the same character. Keep each invitation secret. The live slot can change without affecting the saved character. The game clock pauses when the last hunter leaves.

## Recovery and updates

Run these on the VPS through SSH. A root login may omit `sudo`.

| Command | Result |
| --- | --- |
| `sudo stillwaterctl status` | Check service state, startup and the game UDP socket. |
| `sudo stillwaterctl logs` | Inspect the latest game messages. |
| `sudo stillwaterctl web` | Read the console address, certificate fingerprint and expiry. |
| `sudo stillwaterctl owner-key` | Show the current private owner sign-in key. |
| `sudo stillwaterctl reset-owner` | Rotate the key and sign out all browser sessions. Retrieve the new key separately. |
| `sudo stillwaterctl renew-certificate` | Replace the console certificate. Recheck the new fingerprint over SSH. |
| `sudo stillwaterctl invite 1` | Read one player code. Select 1, 2, 3 or 4. |
| `sudo stillwaterctl start` | Start the game and wait for its UDP socket. |
| `sudo stillwaterctl stop` | Save and stop the game. The web console stays up. |
| `sudo stillwaterctl restart` | Save and restart the game. Hunters must rejoin. |
| `sudo stillwaterctl backup` | Briefly stop a running game, archive the state and bring the game back. |
| `sudo journalctl -u stillwater-console -n 60 --no-pager` | Inspect web service startup. |

Game files are under `/opt/stillwater`. The world, SQLite database, server.conf, identity and invitations live together in `/var/lib/stillwater`. Backups under `/var/backups/stillwater` contain these secrets. Copy private backups off the VPS using a secure channel and keep them out of public folders. The web certificate and owner credentials are kept separately in `/etc/stillwater-console`. Use SSH recovery if needed. Reinstalling this same release reuses existing data. For a different compatible release, back up first, run the new launcher with `-Upgrade` and update every client together. Older protocols are refused during downgrade. The command line also supports `-VerifyOnly` for checking your local file without any connection.

For a restore, stop the game, preserve the current state directory, and restore the entire matching **stillwater** directory from a trusted private backup with ownership set to the **stillwater** service account and mode 0700 on the directory. Never mix an older database with newer WAL side files. Check the restored identity and config before restarting. Use the console to confirm status and reconnect a hunter.
