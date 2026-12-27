# Website Test Results

Generated: 2026-12-27T04:41:22.979Z

| Website           | URL                                                                                                                   | Mode   | VPS                         | WSS fallback                         | Chosen provider | Preview |
| ----------------- | --------------------------------------------------------------------------------------------------------------------- | ------ | --------------------------- | ------------------------------------ | --------------- | ------- |
| JobStreet         | https://id.jobstreet.com/id/job/94972691?type=standard&ref=search-standalone                                          | proxy  | FAIL 584ms (blocked)        | 1476ms                               | wss             | PASS    |
| Pintarnya         | https://pintarnya.com/lowongan/logistic-admin-1080768                                                                 | proxy  | 1132ms                      | 1417ms                               | vps             | PASS    |
| Toploker          | https://toploker.com/lowongan/2025-04-15!desk-collection1994!di!pt-colmitra-persada-indonesia-2025-04-15              | proxy  | FAIL 345ms (blocked)        | 1728ms                               | wss             | PASS    |
| Indeed            | https://id.indeed.com/viewjob?jk=52e1e86935aa3983                                                                     | proxy  | FAIL 355ms (evaluate gagal) | FAIL 1517ms (blocked)                | -               | FAIL    |
| KitaLulus         | https://id.kitalulus.com/lowongan/detail/gardener-4jd9                                                                | proxy  | 929ms                       | 2236ms                               | vps             | PASS    |
| HiredToday        | https://www.hiredtoday.com/id/jobs/cities/central-java/18077-surakarta/                                               | proxy  | 2743ms                      | 3498ms                               | vps             | PASS    |
| LinkedIn          | https://id.linkedin.com/jobs/view/spontaneous-application-at-praim-4450394098                                         | proxy  | 1071ms                      | 2058ms                               | vps             | PASS    |
| Karir.com         | https://karir.com/                                                                                                    | iframe | 703ms                       | 1582ms                               | vps             | PASS    |
| GetRedy           | https://www.getredy.id/                                                                                               | iframe | 1952ms                      | 3250ms                               | vps             | PASS    |
| Glints            | https://glints.com/id/opportunities/jobs/part-time-pengajar-bahasa-inggris-praya/8ad3b753-f5ed-454c-8a74-990b07a49ddd | proxy  | FAIL 346ms (blocked)        | 2810ms                               | wss             | PASS    |
| Loker.id          | https://www.loker.id/cari-lowongan-kerja?jobid=15892988                                                               | proxy  | FAIL 471ms (blocked)        | 1905ms                               | wss             | PASS    |
| Karirhub Kemnaker | https://karirhub.kemnaker.go.id/                                                                                      | proxy  | 827ms                       | FAIL 1571ms (click: no visible link) | vps             | PASS    |
| Dealls            | https://dealls.com/loker/it-sales-specialist~optimadayasolusicom                                                      | proxy  | 733ms                       | 2070ms                               | vps             | PASS    |
| Kalibrr           | https://www.kalibrr.id/c/pt-berkat-karimar-mandiri-bkm/jobs                                                           | proxy  | 1230ms                      | 1732ms                               | vps             | PASS    |

## Provider summary

- **VPS**: 9/14 OK, avg 1258ms
- **WSS**: 12/14 OK, avg 2147ms

## Failures

- JobStreet: VPS: blocked
- Toploker: VPS: blocked
- Indeed: VPS: evaluate gagal; WSS: blocked
- Glints: VPS: blocked
- Loker.id: VPS: blocked
- Karirhub Kemnaker: WSS: click: no visible link

## Production recommendation

- Primary: **Lightpanda VPS** (paling cepat untuk mayoritas host).
- Per-host WSS fallback (VPS diblokir Cloudflare): id.jobstreet.com, toploker.com, glints.com, www.loker.id.
- Butuh provider stealth tambahan (Steel/camoufox): Indeed.
- Konteks browser baru per request untuk isolasi session; koneksi CDP dipakai ulang; cache HTML 1 jam (halaman block/challenge tidak di-cache).
