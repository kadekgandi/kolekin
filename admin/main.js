// Panel admin blog di /admin (Sveltia CMS). Artikel tetap berupa file di repo GitHub, tanpa database.
// CMS dipasang dari npm dengan versi terkunci, jadi skripnya disajikan dari domain sendiri.
// Panduan pemasangan & pemakaian: docs/PANDUAN-ADMIN-BLOG.md
import CMS from '@sveltia/cms'
import { config } from './config.js'

CMS.init({ config })
