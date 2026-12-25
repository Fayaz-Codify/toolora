# Development checklist

Tick an item only when it works and has been tested.

## Phase 1: foundation

- [x] Laravel 13 with the official React starter kit, TypeScript and Tailwind
- [x] Design system: palette, dark mode, type, shared components
- [x] Homepage, navigation, mobile menu, footer
- [x] Category pages and the list of all tools
- [x] Shared tool page: workspace, instructions, questions, privacy note, related tools
- [x] Tables for categories and tools, with seeders and factories
- [x] Tool registry and `tools:sync`
- [x] Search with suggestions, alternative names and typing mistakes
- [x] Titles, descriptions, canonical links, structured data, sitemap, robots.txt, server rendering
- [x] Accounts, email verification, two-factor login and passkeys, from the starter kit
- [ ] Tests on MySQL 8. They pass on SQLite and MariaDB 10.2. The CI workflow runs MySQL 8.4 but has not run yet
- [ ] Check in Safari and Firefox. Only Chromium has been used so far

## Tools

| Tool                       | Status         | Still needs                     |
| -------------------------- | -------------- | ------------------------------- |
| Image Compressor           | Works          |                                 |
| Word Counter               | Works          |                                 |
| JSON Formatter             | Works          |                                 |
| Percentage Calculator      | Works          |                                 |
| Password Generator         | Works          |                                 |
| Image Resizer              | In development | Browser workspace               |
| JPG to PNG                 | In development | Browser workspace               |
| PNG to JPG                 | In development | Browser workspace               |
| WebP Converter             | In development | Browser workspace               |
| Case Converter             | In development | Browser workspace               |
| Base64 Encoder and Decoder | In development | Browser workspace               |
| UUID Generator             | In development | Browser workspace               |
| QR Code Generator          | In development | Browser workspace               |
| Merge PDF                  | In development | qpdf, phase 2                   |
| Split PDF                  | In development | qpdf, phase 2                   |
| Compress PDF               | In development | Ghostscript, phase 2            |
| JPG to PDF                 | In development | Browser workspace               |
| Video to MP3               | In development | FFmpeg, phase 2                 |
| Audio Cutter               | In development | FFmpeg, phase 2                 |
| Background Remover         | In development | AI provider and its credentials |

## Phase 2: file processing

- [ ] Uploads to private storage, with checks on content, size and number
- [ ] Processing records with ULIDs and the full set of states, from pending to deleted
- [ ] Separate queues for images, PDFs, video, audio and AI
- [ ] Signed, expiring downloads and scheduled deletion
- [ ] Checks that qpdf, Ghostscript and FFmpeg are installed before a tool that needs them opens
- [ ] The remaining server tools

## Later

- [ ] User dashboard: history, favourites, usage
- [ ] Usage limits, enforced from settings
- [ ] Admin panel
- [ ] Plans, subscriptions and payment providers
- [ ] AI tools and usage costs
- [ ] API with keys
- [ ] Blog and content management
- [ ] Terms, privacy and contact pages
- [ ] Designed error pages
- [ ] Security review, monitoring, backups and a deployment guide
