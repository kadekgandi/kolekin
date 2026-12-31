const wajibIndonesia = ['id'] // versi Inggris boleh dikosongkan

export const config = {
  load_config_file: false,
  app_title: 'Admin Blog Kolekin',
  logo: { src: '/favicon-192.png' },
  site_url: window.location.origin,

  backend: {
    name: 'github',
    repo: 'kadekgandi/kolekin',
    branch: 'main',
    // Login lewat fungsi di folder api/ pada domain yang sama
    base_url: window.location.origin,
    auth_endpoint: 'api/auth',
    auth_methods: ['oauth'], // tanpa token yang ditempel manual
    squash_merges: true,
    commit_messages: {
      create: 'Blog: tambah "{{slug}}"',
      update: 'Blog: ubah "{{slug}}"',
      delete: 'Blog: hapus "{{slug}}"',
      uploadMedia: 'Blog: unggah gambar "{{path}}"',
      deleteMedia: 'Blog: hapus gambar "{{path}}"',
    },
  },

  // Draf -> Ditinjau -> Siap terbit. Draf tidak pernah tampil di website sebelum diterbitkan.
  publish_mode: 'editorial_workflow',

  media_folder: 'public/uploads/blog',
  public_folder: '/uploads/blog',
  media_libraries: {
    default: {
      config: {
        max_file_size: 10 * 1024 * 1024,
        slugify_filename: true,
        // foto HP yang besar otomatis dikecilkan
        transformations: { raster_image: { format: 'webp', quality: 82, width: 1600, height: 1600 } },
      },
    },
    stock_assets: { providers: [] },
  },

  slug: { encoding: 'ascii', clean_accents: true, sanitize_replacement: '-' },
  i18n: { structure: 'single_file', locales: ['id', 'en'], default_locale: 'id', initial_locales: ['id'] },

  collections: [
    {
      name: 'blog',
      label: 'Artikel',
      label_singular: 'Artikel',
      description: 'Artikel di kolekin.id/blog. Simpan sebagai draf dulu, lalu terbitkan setelah dicek.',
      folder: 'src/content/blog',
      extension: 'json',
      format: 'json',
      create: true,
      i18n: true,
      slug: '{{slug}}',
      summary: '{{title}}',
      preview_path: 'blog/{{slug}}',
      sortable_fields: { fields: ['date', 'title'], default: { field: 'date', direction: 'descending' } },
      fields: [
        {
          name: 'title',
          label: 'Judul',
          widget: 'string',
          i18n: true,
          required: wajibIndonesia,
          maxlength: 110,
          hint: 'Alamat artikel dibuat dari judul ini saat pertama kali disimpan.',
        },
        {
          name: 'category',
          label: 'Kategori',
          widget: 'select',
          i18n: 'duplicate',
          default: 'berita',
          options: [
            { label: 'Berita', value: 'berita' },
            { label: 'Edukasi', value: 'edukasi' },
            { label: 'Tips', value: 'tips' },
          ],
        },
        { name: 'date', label: 'Tanggal', widget: 'datetime', type: 'date', format: 'YYYY-MM-DD', default: '{{now}}', i18n: 'duplicate' },
        {
          name: 'image',
          label: 'Foto utama',
          widget: 'image',
          i18n: 'duplicate',
          accept: 'image/jpeg,image/png,image/webp',
          choose_url: false,
          hint: 'Foto mendatar (16:9). Pakai foto sendiri atau yang jelas izinnya.',
        },
        { name: 'imageAlt', label: 'Keterangan foto', widget: 'string', i18n: true, required: wajibIndonesia, maxlength: 160 },
        { name: 'summary', label: 'Ringkasan', widget: 'text', i18n: true, required: wajibIndonesia, maxlength: 200, hint: 'Satu atau dua kalimat. Tampil di daftar berita dan saat tautan dibagikan.' },
        {
          name: 'body',
          label: 'Isi artikel',
          widget: 'markdown',
          i18n: true,
          required: wajibIndonesia,
          modes: ['rich_text'],
          buttons: ['bold', 'italic', 'link', 'heading-two', 'heading-three', 'bulleted-list', 'numbered-list', 'quote'],
          editor_components: ['image'],
        },
        { name: 'sourceLabel', label: 'Nama sumber', widget: 'string', i18n: 'duplicate', required: false, hint: 'Contoh: Koran Buleleng, 14 April 2026' },
        {
          name: 'sourceUrl',
          label: 'Tautan sumber',
          widget: 'string',
          i18n: 'duplicate',
          required: false,
          pattern: ['^https://\\S+$', 'Tautan harus diawali https://'],
        },
      ],
    },
  ],
}
