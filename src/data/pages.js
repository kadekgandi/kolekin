// Isi halaman teks sederhana (views/PageView.vue).
import { L } from '@/i18n'
import { WHATSAPP_DISPLAY } from '@/data/site'

export const pages = {
  privacy: {
    title: L('Kebijakan Privasi', 'Privacy Policy'),
    sections: [
      {
        title: L('Formulir kontak', 'Contact form'),
        text: L(
          'Nama, lokasi, dan pesan yang Anda tulis tidak disimpan di website ini. Tombol kirim membuka WhatsApp dengan teks tersebut, dan pesan baru sampai kepada kami setelah Anda mengirimnya di sana.',
          'The name, location, and message you write are not stored on this website. The send button opens WhatsApp with that text, and it only reaches us once you send it there.',
        ),
      },
      {
        title: L('Percakapan WhatsApp', 'WhatsApp conversations'),
        text: L(
          'Informasi yang Anda kirim lewat WhatsApp kami pakai untuk menjawab pertanyaan, menyepakati skema, dan mengatur penjemputan. WhatsApp memiliki kebijakan privasinya sendiri.',
          'We use the information you send on WhatsApp to answer questions, agree on a scheme, and arrange pickups. WhatsApp has its own privacy policy.',
        ),
      },
      {
        title: L('Penyimpanan di perangkat Anda', 'Storage on your device'),
        text: L(
          'Website ini hanya menyimpan pilihan bahasa di perangkat Anda. Kami tidak memasang iklan atau pelacak pengunjung.',
          'This website only stores your language choice on your device. We do not run ads or visitor trackers.',
        ),
      },
      {
        title: L('Layanan pihak ketiga', 'Third-party services'),
        text: L(
          'Huruf di website ini dimuat dari Google Fonts, sehingga Google menerima alamat IP Anda saat halaman dibuka.',
          'The typeface on this website is loaded from Google Fonts, so Google receives your IP address when a page opens.',
        ),
      },
      {
        title: L('Pertanyaan atau penghapusan data', 'Questions or data removal'),
        text: L(
          `Hubungi kami lewat WhatsApp ${WHATSAPP_DISPLAY}.`,
          `Contact us on WhatsApp ${WHATSAPP_DISPLAY}.`,
        ),
      },
    ],
  },
  notFound: {
    title: L('Halaman tidak ditemukan', 'Page not found'),
    sections: [{ text: L('Alamatnya mungkin salah ketik atau halamannya sudah dipindahkan.', 'The address may be mistyped, or the page has moved.') }],
    button: L('Ke beranda Kolekin', 'Go to the Kolekin home page'),
  },
}
