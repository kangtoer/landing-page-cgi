import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoints
  app.post("/api/generate-post", async (req, res) => {
    try {
      const { title } = req.body;
      if (!title) {
        return res.status(400).json({ error: "Title is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback for preview without API key
        return res.json({ 
          content: `<p>Materi tentang <strong>${title}</strong> ini sangat relevan untuk konteks pendidikan IPS di tingkat SMP saat ini.</p>
          <h2>1. Pendahuluan</h2>
          <p>Dalam proses pembelajaran, kita sebagai guru dituntut untuk terus berinovasi. Penggunaan media digital menjadi salah satu metode yang digemari oleh anak-anak Generasi Z.</p>
          <h2>2. Inti Pelajaran</h2>
          <ul>
            <li>Mengintegrasikan teknologi dengan lingkungan sekitar.</li>
            <li>Mengajarkan siswa untuk menganalisis data riil secara kritis.</li>
            <li>Membentuk karakter empati melalui diskusi kelompok.</li>
          </ul>
          <blockquote>"Belajar tidak melulu harus di dalam kelas, alam dan digitalisasi adalah ruang luas tanpa batas."</blockquote>
          <h2>3. Kesimpulan</h2>
          <p>Dengan menerapkan metode interaktif, siswa dapat menangkap materi IPS bukan hanya sebagai hafalan, tetapi sebagai pemahaman akan keberjalanan sistem sosial di dunia nyata.</p>`
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Draft a comprehensive, engaging blog post body for the following title: "${title}". Use HTML tags (e.g. <p>, <h2>, <ul>) to format the content properly. Ensure it is written in Indonesian as it targets SMP teachers and students. Do not include markdown like \`\`\`html.`,
        config: {
          temperature: 0.7,
        }
      });

      const content = response.text;
      res.json({ content });
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Failed to generate content" });
    }
  });

  app.get("/api/latest-posts", async (req, res) => {
    const mockData = [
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

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "placeholder" || apiKey === "invalid") {
         return res.json(mockData);
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Find and list 3 latest real blog posts or news related to Education Technology (EdTech) or IPS (Social Sciences) education in Indonesia. Provide reliable info.",
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                author: { type: Type.STRING },
                date: { type: Type.STRING },
                snippet: { type: Type.STRING },
                category: { type: Type.STRING },
                url: { type: Type.STRING },
              },
              required: ["title", "author", "date", "snippet", "category", "url"]
            }
          },
          toolConfig: { includeServerSideToolInvocations: true }
        }
      });

      const text = response.text;
      if (!text) {
        return res.json(mockData);
      }
      res.json(JSON.parse(text));
    } catch (error) {
       res.json(mockData);
    }
  });


  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
