// Peta cat air di hero PT Bhuana (gambar: src/assets/images/peta/).
// Semua koordinat memakai ukuran asli gambar Bali (2576 x 1449). `x`,`y`,`w` tiap lapis menempatkan
// gambar di ruang yang sama, sehingga kamera bisa zoom dari Indonesia ke Bali lalu ke Buleleng.
import { L } from '@/i18n'
import indonesia from '@/assets/images/peta/indonesia.webp'
import bali from '@/assets/images/peta/bali.webp'
import buleleng from '@/assets/images/peta/buleleng.webp'

const K_IND = 30.6 // 1 piksel peta Indonesia = 30,6 piksel peta Bali
const K_BUL = 0.6987
const W = 2576

// titik pada gambar Indonesia / Buleleng -> koordinat bersama
const ORIGIN_IND = [-33352, -32500]
const ORIGIN_BUL = [195, -152]
const ind = (x, y) => [ORIGIN_IND[0] + x * K_IND, ORIGIN_IND[1] + y * K_IND]
const bul = (x, y) => [ORIGIN_BUL[0] + x * K_BUL, ORIGIN_BUL[1] + y * K_BUL]

export const layers = [
  { id: 'indonesia', src: indonesia, x: ORIGIN_IND[0], y: ORIGIN_IND[1], w: W * K_IND },
  { id: 'bali', src: bali, x: 0, y: 0, w: W },
  { id: 'buleleng', src: buleleng, x: ORIGIN_BUL[0], y: ORIGIN_BUL[1], w: W * K_BUL },
]

// Posisi kamera: titik tengah + lebar yang terlihat
export const views = {
  indonesia: { c: ind(1290, 720), w: 2500 * K_IND, detail: 0 },
  bali: { c: [1288, 690], w: 2230, detail: 0 },
  buleleng: { c: bul(1288, 730), w: 2450 * K_BUL, detail: 1 },
}

// Label ditulis sebagai teks website (bukan bagian gambar) supaya tetap terbaca di layar HP
export const labels = {
  indonesia: [{ kind: 'pin', at: [1290, 500], text: 'BALI' }],
  bali: [
    { kind: 'pin', at: [1290, 330], text: L('KAB. BULELENG', 'BULELENG REGENCY') },
    { kind: 'sea', at: [900, 170], text: L('LAUT BALI', 'BALI SEA') },
  ],
  buleleng: [
    { kind: 'sea', at: bul(1040, 560), text: L('LAUT BALI', 'BALI SEA') },
    { kind: 'kec', at: bul(690, 680), text: 'Gerokgak' },
    { kind: 'kec', at: bul(1225, 765), text: 'Seririt' },
    { kind: 'kec', at: bul(1210, 1020), text: 'Busungbiu' },
    { kind: 'kec', at: bul(1440, 880), text: 'Banjar' },
    { kind: 'kec', at: bul(1590, 690), text: 'Buleleng' },
    { kind: 'kec', at: bul(1690, 795), text: 'Sukasada' },
    { kind: 'kec', at: bul(1800, 600), text: 'Sawan' },
    { kind: 'kec', at: bul(2005, 505), text: 'Kubutambahan' },
    { kind: 'kec', at: bul(2275, 610), text: 'Tejakula' },
    { kind: 'pin', at: bul(1590, 520), text: 'SINGARAJA' },
  ],
}
