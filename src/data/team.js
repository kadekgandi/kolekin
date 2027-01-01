import { L } from '@/i18n'
import rifqi from '@/assets/images/team-rifqi.jpg'
import herry from '@/assets/images/team-herry.jpg'
import gandi from '@/assets/images/team-gandi.jpg'
import ardhika from '@/assets/images/team-ardhika.jpg'

// photo: null -> tampil inisial nama
export const team = [
  { name: 'Ir. Rifqi Taufiqurrahman, S.T., M.T., CEM', role: L('Komisaris', 'Commissioner'), photo: rifqi },
  { name: 'Gede Herry Arum Wijaya, S.T., M.Eng', role: L('Direktur Utama', 'President Director'), photo: herry },
  { name: 'Kadek Gandi Taruna Wijaya, S.Kom', role: L('General Manager', 'General Manager'), photo: gandi },
  { name: 'Ardhika Rizky Ramadhan, S.T', role: L('Kepala R&D', 'Head of R&D'), photo: ardhika },
]
