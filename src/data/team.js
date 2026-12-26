import { L } from '@/i18n'
import rifqi from '@/assets/images/team-rifqi.jpg'
import gandi from '@/assets/images/team-gandi.jpg'

// photo: null -> tampil placeholder "Foto"
export const team = [
  { name: 'Ir. Rifqi Taufiqurrahman, S.T., M.T., CEM', role: L('Dewan Komisaris', 'Board of Commissioners'), photo: rifqi },
  { name: 'Gede Herry Arum Wijaya, S.T., M.Eng', role: L('Direktur Utama', 'President Director'), photo: null },
  { name: 'Kadek Gandi Taruna Wijaya, S.Kom', role: L('General Manager', 'General Manager'), photo: gandi },
  { name: 'Ardhika Rizky Ramadhan, S.T', role: L('Kepala R&D', 'Head of R&D'), photo: null },
]
