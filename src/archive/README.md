# IRP Phase-1 hidden modules archive

The current sidebar intentionally exposes only:
- Beranda
- Generator Sintetis
- Laporan & Ekspor
- Pengaturan

The other Phase-1 modules have **not** been deleted. Their component implementations and navigation descriptors remain in `public/assets/irp.bundle.js` and are retained for later reactivation:
- Data Workspace
- Struktur Penelitian
- Analisis Statistik
- Analisis Instrumen

The sidebar currently filters the navigation list at render time. To restore a module later, update the allow-list used by the sidebar mapping in the application bundle. Do not remove the underlying component implementations.

This file documents the temporary focus decision. The active browser entry point is `src/main.jsx`, which loads `public/assets/irp.bundle.js`.
