# Stillwater Ridge

[![A misty forest valley at first light, with the Stillwater Ridge title](media/cover.jpg)](https://zachking.github.io/Stillwater-Ridge/)

Follow blacktail across 256 km² of Pacific Northwest forest. Read the wind, track a herd, bring quarters back to camp and take a chilled load down the long road to Cedar Crossing. Play solo or share the reserve with up to three friends.

**[Watch the 48-second trailer and explore the reserve](https://zachking.github.io/Stillwater-Ridge/)**

## Town Alpha 07

| What you want to do | Where to start |
| --- | --- |
| Play on Windows, join a friend or host from your PC | [Windows x64 game installer · 625 MB](https://github.com/ZachKing/Stillwater-Ridge/releases/download/town-alpha-07/Stillwater-Ridge-Town-Alpha-07-Setup.exe) |
| Learn the controls, from your first morning to your first sale | [Field guide](field-guide.txt) |
| Run an independent server on Ubuntu 26.04 LTS x86-64 | [Windows SSH installer · 256 MB](https://github.com/ZachKing/Stillwater-Ridge/releases/download/town-alpha-07/Install-Stillwater-Town07.exe) · [Hosting guide](hosting.md) |
| Verify a download or use the Linux installer directly | [SHA-256 checksums](SHA256SUMS) · [Release files](https://github.com/ZachKing/Stillwater-Ridge/releases/tag/town-alpha-07) |

Choose the game installer to play. GitHub’s automatic ZIP and tar archives contain this website and its guides. The installers are unsigned. On Windows you can compare the result of `Get-FileHash .\Stillwater-Ridge-Town-Alpha-07-Setup.exe -Algorithm SHA256` with the checksums above.

Use Windows 10 or 11 x64, an AVX2 and FMA capable processor, a compatible Vulkan 1.3 graphics driver and 2 GB of free disk space. Setup checks device features. We tested at 1080p SDR on a GeForce RTX 2080. Performance varies with hardware, weather and location.

## Your first session

1. Open **New Hunt**. Press **F1** for the guide, **M** for a map, **G** for the GPS and **J** for the journal. At the title or pause menu, **F2** opens the Outfitter.
2. For co-op, everyone uses Town Alpha 07. Start **Multiplayer → Host a Hunt**, enable private network joins and open the **Bank** app on the phone with **P**. Give each guest a distinct invite privately. They use **Direct Join** with the host address and UDP port 27245.
3. Return to the title to save a solo hunt. Back up the saves folder privately before changing builds. Reopen setup and choose **Remove** to uninstall while keeping your saves.

This playtest depicts animal injuries and field dressing. Injury detail can be reduced in Settings. Expect rough edges in character animation, vegetation, lighting and performance. Voice chat, trail cameras and the camp trophy display are still in development.

## Help test

[Report a reproducible issue](https://github.com/ZachKing/Stillwater-Ridge/issues/new) with the build number, solo or co-op mode, graphics preset, GPU, nearby landmark, weather and steps to reproduce. Reports are public. Keep IP addresses, credentials, invites, saves, console output containing secrets and private backups out of reports.
