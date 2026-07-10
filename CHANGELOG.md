## [3.0.0](https://github.com/Mister-Hope/slimsearch/compare/v2.3.0...v3.0.0) (2026-07-10)

### ⚠ BREAKING CHANGES

- drop node20

### Features

- drop node20 ([7b7b0d2](https://github.com/Mister-Hope/slimsearch/commit/7b7b0d2439c30c6e2556c30b6524c9a1b3006800))
- rebuild project ([#4](https://github.com/Mister-Hope/slimsearch/issues/4)) ([e782127](https://github.com/Mister-Hope/slimsearch/commit/e782127af580bc5172287294785dc7156fa02b94))

## [2.3.0](https://github.com/Mister-Hope/slimsearch/compare/v2.2.2...v2.3.0) (2025-12-02)

### ⚠ BREAKING CHANGES

- remove cjs build

### Features

- remove cjs build ([b70056f](https://github.com/Mister-Hope/slimsearch/commit/b70056fb8980b0a64f1e44a3ebb123d281830493))
- support stringifyField ([d83d7f0](https://github.com/Mister-Hope/slimsearch/commit/d83d7f0fdcf00daa855239dac3f174007ac2df84))

## [2.2.2](https://github.com/Mister-Hope/slimsearch/compare/v2.2.1...v2.2.2) (2024-12-10)

### Bug Fixes

- support global filter ([ba4e9aa](https://github.com/Mister-Hope/slimsearch/commit/ba4e9aa0a1fc33dedf9d8ecd52b90dd11f960019))

## [2.2.1](https://github.com/Mister-Hope/slimsearch/compare/v2.2.0...v2.2.1) (2024-11-06)

## [2.2.0](https://github.com/Mister-Hope/slimsearch/compare/v2.1.1...v2.2.0) (2024-11-06)

### Features

- add async support ([8d95e2e](https://github.com/Mister-Hope/slimsearch/commit/8d95e2e5cd0c71da28363b19d01dca4207e8266b))
- add boostTerm ([c3a443b](https://github.com/Mister-Hope/slimsearch/commit/c3a443ba9cc6fba6e8dd96df5bcea10e0e858e6f))
- reduce size ([f8e11dd](https://github.com/Mister-Hope/slimsearch/commit/f8e11ddbc4c126724192b3384abf07b3df1e0dcb))

### Bug Fixes

- fix tokenize ([9721c43](https://github.com/Mister-Hope/slimsearch/commit/9721c432c1e76283b64cb2cce7ea249ecc815220))

## [2.1.1](https://github.com/Mister-Hope/slimsearch/compare/v2.1.0...v2.1.1) (2024-02-21)

### Bug Fixes

- fix typings ([3371ca6](https://github.com/Mister-Hope/slimsearch/commit/3371ca6fa1cfafc77db6a6b01c637aaa5d0e3a58))

## [2.1.0](https://github.com/Mister-Hope/slimsearch/compare/v2.0.0...v2.1.0) (2024-02-21)

### Features

- add queryTerms ([50a3bc3](https://github.com/Mister-Hope/slimsearch/commit/50a3bc3e2c1e1751c5da457468ecd51648785bbc))
- add wildcard query ([8ced8e5](https://github.com/Mister-Hope/slimsearch/commit/8ced8e59fa0fcddd3e8faa48d6c7d8ac2a5cc279))
- improve combineWith checking and improve types ([c9a7309](https://github.com/Mister-Hope/slimsearch/commit/c9a7309e1bc68dd06013e3f468bfb56a2a05b5fe))

## [2.0.0](https://github.com/Mister-Hope/slimsearch/compare/v1.0.0...v2.0.0) (2023-11-12)

### ⚠ BREAKING CHANGES

- drop support for node16

### Features

- drop support for node16 ([c8aeabe](https://github.com/Mister-Hope/slimsearch/commit/c8aeabef3d9b369282e78f1abf8dca4653f9f8fe))

## [1.0.0](https://github.com/Mister-Hope/slimsearch/compare/v0.0.3...v1.0.0) (2023-07-06)

## [0.0.3](https://github.com/Mister-Hope/slimsearch/compare/v0.0.2...v0.0.3) (2023-05-26)

### Features

- improve types ([8b38640](https://github.com/Mister-Hope/slimsearch/commit/8b38640e584f2c6e5fb029ef608b39c39e042ee7))

## [0.0.2](https://github.com/Mister-Hope/slimsearch/compare/v0.0.1...v0.0.2) (2023-05-26)

## [0.0.1](https://github.com/Mister-Hope/slimsearch/compare/e39b39c0fb21836a0fb7f80b15c044b40484cbd3...v0.0.1) (2023-05-25)

### Bug Fixes

- as of specification, processTerm upon search receives a single argument ([72ec502](https://github.com/Mister-Hope/slimsearch/commit/72ec5027f867301fed983c36bfac83d0c5f9e504))
- prevent reassignment of ID when removing and then adding a document ([e39b39c](https://github.com/Mister-Hope/slimsearch/commit/e39b39c0fb21836a0fb7f80b15c044b40484cbd3))

### Performance Improvements

- **minisearch:** replaces `Object.keys` with `hasOwnProperty` ([8415007](https://github.com/Mister-Hope/slimsearch/commit/841500702632aee708bcfcfbdec2d9fb0adbd64a))
