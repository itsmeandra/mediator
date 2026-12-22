export const bisnis = {
  nama: 'nama jasa',
  email: 'ottmannrayhan@gmail.com',
  telepon: '+62 8956 1654 9050',
};

export const nomor = bisnis.telepon.replace(/\D/g, '');
export const demoHP = !/^62[1-9]\d{7,12}$/.test(nomor) || /[xX]/.test(bisnis.telepon);
export const demoEmail = bisnis.email.endsWith('.example') || !bisnis.email.includes('@');

export function kontak(bidang?: string) {
  const topik = bidang ? 'mediasi di bidang ' + bidang : 'mediasi jual beli';
  const pesan = encodeURIComponent(
    `Halo ${bisnis.nama}, saya ingin berkonsultasi tentang ${topik}. Bisa dibantu?`,
  );
  const subjek = encodeURIComponent('Konsultasi ' + topik);
  return {
    whatsapp: `https://wa.me/${demoHP ? '' : nomor}?text=${pesan}`,
    email: `mailto:${demoEmail ? '' : bisnis.email}?subject=${subjek}&body=${pesan}`,
  };
}
