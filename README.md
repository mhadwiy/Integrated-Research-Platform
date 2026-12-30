# Integrated Research Platform (IRP)

## Phase-1 recovery

This repository now contains a reproducible Vite wrapper and the recovered browser bundle from the previous deployment. The original stylesheet is restored. The startup crash caused by the missing `LockKeyhole` symbol is patched.

### Development

```bash
npm install
npm run dev
npm run build
```

### Important status

The compiled bundle is a temporary recovery artifact, not the original modular source tree. Source-level reconstruction, statistical benchmark validation, automated regression testing, and full Phase-1 acceptance testing remain outstanding. User datasets are designed to remain in browser-local storage; do not add cloud transfer without explicit consent.


## Synthetic generator update

The generator is being redesigned around a hierarchical model: study settings, constructs, dimensions, subdimensions, and items. Parent target values synchronize from descendant item values. Seeded random generation is deterministic for identical settings. The generated dataset carries `SIMULATED_DATA` provenance metadata. Target loading/validity settings are simulation parameters, not proof of empirical validity.
