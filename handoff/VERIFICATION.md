# Verification record — release 0.2.1 (2026-12-25)

## Automated

- `npm test`: 181 pass, 0 fail (run 2026-12-25 on the generated repository).
- `check-new-demo.mjs` of the demo hub (starter naming citymeter-shell 0.7.8): every check passes (files, shell, discovery, languages, versions, identity, trend, trend-files, hygiene, campus, budget).
- Data: the page's default view holds every listing of the export (573); 360 of them pass the sheet's count rule. The sheet was read on 2026-12-25; the export's SHA-256 is `4d936ef44c1344288d94b93b9d406c0c5dac3ded35f68a34f6a47673a5507478`.
- Brand marks: 160 of 179 brands; every file used has the SHA-256 the research register records for that brand id, and the bytes in the sprite have the SHA-256 the manifest records.
- Contact data: no published file carries a telephone number, an e-mail address or a LINE account, read percent-decoded too; 22 source links are withheld for that reason.

## Rendered locally

- 2026-12-25, headless Chromium with software WebGL, the files of this release served from a local web server beside what the sibling demos publish. The basemap's tile host is not reachable there, so the basemap itself (roads, water, context buildings) was empty.
- Five views: Thai, light, 1440 × 900 · English, dark, 1440 × 900 · Thai, light, 393 × 740 · English, dark, 393 × 740 · Bangkok in Thai, light, 1440 × 900.
- In all five: no error in the console, no failed request of the page's own, no sideways scroll, no clipped text, no text under 12 px, no English string missing (`window.__citymeterI18n.missing` empty), no map label that reads 0.
- What the first view said: “573 รายการในทะเบียนวิจัย · 360 ผ่านเกณฑ์นับของชีต · 213 รอตรวจหรือไม่นับ” · “8% ของแบรนด์อยู่ใน 3 ย่านนี้ สวนหลวง ร.9 · แจ้งวัฒนะ-ปากเกร็ด 28 · สยาม 14 จาก 179 แบรนด์ · 14 จาก 573 รายการ”; in English: “573 listings in the research register · 360 pass the sheet’s count rule · 213 wait for a check or are not counted”. The legend read “ย่าน · จำนวนแบรนด์”; Bangkok: “284 รายการในทะเบียนวิจัย · 202 ผ่านเกณฑ์นับของชีต · 82 รอตรวจหรือไม่นับ”.

## Live

- Release 0.1.0 was published on 24 December 2026; the files GitHub Pages served were compared byte for byte with the repository: 107 of 107 the same.
- Release 0.2.0 was published on 25 December 2026; the files GitHub Pages served were compared byte for byte with the repository: all the same.
- The live check of release 0.2.1 is written here after it is published.

## Not checked

- Whether each listing is an open shop today (no field visit).
- Whether each brand's mark is its current one (the research register's file is taken as it is).
- Browsers other than Chromium.
- A mall's campus with the real building tiles: the tile host is not reachable where this release was built, so it was drawn with stand-in buildings (Beauty Stores and Car Service for release 0.2.1); the real ones are to be looked at on the published page.
- The English names of brands and shops (they stay as their sources write them).
