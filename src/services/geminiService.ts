export interface AIBlogPost {
  title: string;
  author: string;
  date: string;
  snippet: string;
  category: string;
  url: string;
}

export async function fetchLatestAIPosts(): Promise<AIBlogPost[]> {
  try {
    const response = await fetch('/api/latest-posts');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (_error) {
    // Fallback to mock data if API fails or is unavailable
    return [
      {
        title: "Inovasi Pembelajaran IPS di Era Metaverse",
        author: "Kemendikbudristek",
        date: "Mei 2, 2026",
        snippet: "Eksplorasi penggunaan dunia virtual dalam memahami sejarah dan geografi secara lebih imersif bagi siswa SMP.",
        category: "Berita",
        url: "#"
      },
      {
        title: "Literasi Digital Guru Indonesia Meningkat Pesat",
        author: "TechNews ID",
        date: "Mei 1, 2026",
        snippet: "Data menunjukkan lebih dari 80% guru di Indonesia kini aktif menggunakan alat AI dalam persiapan mengajar.",
        category: "Tren",
        url: "#"
      },
      {
        title: "Kurikulum Merdeka 2026: Apa yang Baru?",
        author: "Pendidikan Madani",
        date: "April 29, 2026",
        snippet: "Tinjauan mendalam mengenai penyempurnaan kurikulum merdeka yang lebih fokus pada karakter dan kearifan lokal.",
        category: "Kebijakan",
        url: "#"
      }
    ];
  }
}
