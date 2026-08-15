import type { TeachingPlan, ExplainKids, ActivityResult, WorksheetResult, QuizResult } from "./schemas";

function topicLabel(topic: string) {
  return topic.trim() || "topik pembelajaran";
}

export function fallbackTeachingPlan(input: {
  topic: string;
  subject: string;
  grade: number;
  objective?: string;
  durationMinutes: number;
}): TeachingPlan {
  const topic = topicLabel(input.topic);
  const objective =
    input.objective ||
    `Siswa kelas ${input.grade} memahami konsep ${topic} pada pelajaran ${input.subject} melalui kegiatan konkret.`;
  const slice = Math.max(5, Math.round(input.durationMinutes / 7));

  return {
    title: `${input.subject}: ${topic}`,
    objectives: [objective, `Siswa dapat menjelaskan ${topic} dengan bahasa sendiri.`],
    indicators: [
      `Menyebutkan ide utama ${topic}`,
      `Memberi contoh ${topic} dari kehidupan sehari-hari`,
      `Menyelesaikan 1 aktivitas atau soal terkait ${topic}`,
    ],
    concepts: [topic, "Contoh konkret", "Latihan singkat"],
    steps: [
      {
        type: "hook",
        title: "Pemantik",
        duration: slice,
        teacher_instruction: `Tunjukkan benda atau cerita sederhana yang dekat dengan dunia anak, lalu kaitkan ke ${topic}.`,
        content: `Pernahkah kalian memperhatikan ${topic} di rumah atau di sekolah? Hari ini kita akan menyelidikinya bersama.`,
        questions: [`Apa yang sudah kalian ketahui tentang ${topic}?`],
        tips: ["Gunakan nada antusias.", "Terima semua jawaban awal tanpa menilai."],
      },
      {
        type: "explain",
        title: "Jelaskan",
        duration: slice + 2,
        teacher_instruction: `Jelaskan ${topic} dalam 3 langkah sederhana. Hindari istilah sulit.`,
        content: `${topic} adalah ide yang bisa kita pahami lewat contoh. Kita mulai dari yang terlihat, lalu kita beri nama, kemudian kita coba sendiri.`,
        questions: [],
        tips: ["Berhenti sejenak setiap 1 ide.", "Tulis kata kunci di papan."],
      },
      {
        type: "visual",
        title: "Tampilkan Visual",
        duration: slice,
        teacher_instruction: "Gunakan gambar, benda nyata, atau sketsa di papan.",
        content: `Gambar atau benda yang mewakili ${topic}. Ajak siswa menunjuk bagian penting.`,
        questions: ["Bagian mana yang paling menarik menurutmu?"],
        tips: ["Jika tidak ada gambar, gambar bersama di papan."],
        visual: `Sketsa sederhana ${topic} di papan tulis`,
      },
      {
        type: "question",
        title: "Tanya Murid",
        duration: slice,
        teacher_instruction: "Ajukan 2–3 pertanyaan dari mudah ke menantang.",
        content: "Berikan waktu berpikir 10 detik sebelum siswa menjawab.",
        questions: [
          `Apa contoh ${topic} di sekitarmu?`,
          `Mengapa ${topic} penting untuk kita pahami?`,
          `Jika temanmu bingung, bagaimana kamu menjelaskannya?`,
        ],
        tips: ["Pilih siswa yang jarang berbicara, dengan dukungan."],
      },
      {
        type: "activity",
        title: "Aktivitas",
        duration: slice + 3,
        teacher_instruction: "Kerjakan aktivitas singkat tanpa harus memakai HP.",
        content: `Dalam kelompok 3–4, siswa membuat contoh ${topic} memakai kertas, benda kelas, atau gerakan tubuh.`,
        questions: [],
        tips: ["Kelilingi kelompok dan dengar percakapan mereka."],
      },
      {
        type: "quiz",
        title: "Quiz",
        duration: slice,
        teacher_instruction: "Quiz cepat 3 soal, lisan atau di kertas.",
        content: `Tiga pertanyaan singkat untuk mengecek pemahaman ${topic}.`,
        questions: [
          `Apa arti ${topic} dengan kata-katamu sendiri?`,
          `Manakah contoh yang benar?`,
          `Benar atau salah: ${topic} hanya ada di buku.`,
        ],
        tips: ["Rayakan usaha, bukan hanya jawaban benar."],
      },
      {
        type: "summary",
        title: "Kesimpulan",
        duration: Math.max(4, slice - 1),
        teacher_instruction: "Ajak siswa merangkum 1 kalimat.",
        content: `Hari ini kita belajar ${topic}. Ide utamanya: kita bisa memahami ${topic} lewat contoh nyata dan latihan kecil.`,
        questions: ["Apa 1 hal baru yang kamu pelajari?"],
        tips: ["Tulis kesimpulan bersama di papan."],
      },
    ],
    worksheet: [
      `Gambar atau tuliskan 1 contoh ${topic}.`,
      `Jelaskan ${topic} dalam 2 kalimat.`,
      `Lengkapilah: ${topic} penting karena ...`,
      `Soal cerita sederhana terkait ${topic}.`,
    ],
    quiz: [
      {
        question: `Apa yang dimaksud dengan ${topic}?`,
        options: ["Ide yang kita pelajari hari ini", "Nama permainan saja", "Pekerjaan rumah", "Nama sekolah"],
        answer: "Ide yang kita pelajari hari ini",
      },
      {
        question: `${topic} bisa ditemukan dalam kehidupan sehari-hari.`,
        options: ["Benar", "Salah"],
        answer: "Benar",
      },
      {
        question: `Manakah cara terbaik memahami ${topic}?`,
        options: ["Hanya menghafal", "Melihat contoh lalu mencoba", "Diam saja", "Menyalin tanpa membaca"],
        answer: "Melihat contoh lalu mencoba",
      },
    ],
    remedial: [
      `Ulangi penjelasan ${topic} dengan 1 benda nyata.`,
      "Latihan 3 soal yang lebih sederhana.",
      "Dampingi berpasangan dengan teman yang sudah paham.",
    ],
    enrichment: [
      `Buat poster mini tentang ${topic}.`,
      `Ajarkan ${topic} kepada adik kelas dengan 1 contoh.`,
      "Tulis pertanyaan baru yang ingin diselidiki.",
    ],
    media: ["Papan tulis", "Kertas dan pensil", "Benda di kelas", "Gambar sederhana"],
  };
}

export function fallbackExplain(topic: string, grade: number): ExplainKids {
  const simple = grade <= 2;
  const mid = grade <= 4;
  return {
    explanation: simple
      ? `${topic} adalah hal yang bisa kita lihat atau rasakan di sekitar kita. Kita pelajari pelan-pelan, seperti cerita.`
      : mid
        ? `${topic} punya bagian-bagian. Jika kita pecah menjadi langkah kecil, ide ini menjadi lebih mudah dipahami.`
        : `${topic} dapat dijelaskan dengan sebab-akibat. Kita amati, kita beri nama, lalu kita hubungkan dengan contoh.`,
    analogy: simple
      ? `Bayangkan ${topic} seperti mainan yang bisa kita pegang dan lihat.`
      : `Bayangkan ${topic} seperti resep masakan: ada langkah berurutan yang bisa diikuti.`,
    dailyExample: `Contoh di rumah: perhatikan ${topic} saat makan, bermain, atau pergi ke sekolah.`,
    hookQuestions: [
      `Pernahkah kalian melihat ${topic}?`,
      `Menurutmu, apa yang terjadi jika ${topic} tidak ada?`,
    ],
    miniActivity: `Siswa menyebutkan 1 contoh ${topic} lalu menirukannya dengan gerakan atau gambar.`,
    visualVersion: `Gambar 3 kotak: lihat → sebut nama → contoh ${topic}.`,
  };
}

export function fallbackActivity(topic: string, minutes: number): ActivityResult {
  return {
    title: `Gerak Cepat: ${topic}`,
    goal: `Menghangatkan kelas dan mengingat ${topic} dalam ${minutes} menit.`,
    durationMinutes: minutes,
    steps: [
      "Siswa berdiri di tempat.",
      `Guru menyebutkan ide terkait ${topic}.`,
      "Jika setuju, tepuk tangan. Jika tidak yakin, sentuh bahu.",
      "Guru klarifikasi 1 ide yang paling sering salah.",
    ],
    teacherTips: ["Jaga volume kelas.", "Akhiri dengan 1 kalimat kesimpulan."],
    materials: ["Tidak perlu alat khusus"],
  };
}

export function fallbackWorksheet(topic: string, subject: string, count: number): WorksheetResult {
  const questions = Array.from({ length: count }, (_, i) => {
    const n = i + 1;
    if (n % 3 === 1) {
      return {
        type: "MULTIPLE_CHOICE",
        prompt: `${n}. Manakah yang paling sesuai dengan ${topic}?`,
        options: ["Contoh yang tepat", "Contoh yang tidak berhubungan", "Nama hari", "Nama bulan"],
        answer: "Contoh yang tepat",
        hint: "Pilih yang paling dekat dengan materi.",
      };
    }
    if (n % 3 === 2) {
      return {
        type: "FILL",
        prompt: `${n}. Lengkapi: ${topic} penting karena ________.`,
        answer: "membantu kita memahami pelajaran",
        hint: "Pikirkan manfaatnya.",
      };
    }
    return {
      type: "STORY",
      prompt: `${n}. Soal cerita: Seorang siswa ingin menjelaskan ${topic} kepada temannya. Tuliskan 2 kalimat yang bisa ia katakan.`,
      answer: `Penjelasan sederhana tentang ${topic} dengan contoh sehari-hari.`,
    };
  });

  return {
    title: `Worksheet ${subject} — ${topic}`,
    instructions: "Kerjakan dengan rapi. Jika ragu, gambar dulu lalu tulis jawaban.",
    questions,
  };
}

export function fallbackQuiz(topic: string, subject: string, count: number): QuizResult {
  const bank = [
    {
      type: "MULTIPLE_CHOICE",
      prompt: `Apa ide utama ${topic}?`,
      options: [`Memahami ${topic}`, "Menghafal tanpa arti", "Berdiam diri", "Menyalin PR"],
      answer: `Memahami ${topic}`,
    },
    {
      type: "TRUE_FALSE",
      prompt: `${topic} hanya bisa dipelajari di laboratorium.`,
      options: ["Benar", "Salah"],
      answer: "Salah",
    },
    {
      type: "MULTIPLE_CHOICE",
      prompt: `Cara terbaik belajar ${topic} adalah...`,
      options: ["Melihat contoh lalu mencoba", "Mengobrol tanpa fokus", "Menyalin tanpa baca", "Tidur di kelas"],
      answer: "Melihat contoh lalu mencoba",
    },
    {
      type: "STORY",
      prompt: `Ceritakan 1 contoh ${topic} di rumah.`,
      answer: "Jawaban terbuka yang relevan dengan topik",
    },
    {
      type: "MATCHING",
      prompt: `Pasangkan ide ${topic} dengan contohnya.`,
      options: ["Ide — contoh nyata", "Ide — nama sekolah"],
      answer: "Ide — contoh nyata",
    },
    {
      type: "WORD_ORDER",
      prompt: `Susun kata: kita - belajar - ${topic.split(" ")[0]}`,
      answer: `kita belajar ${topic.split(" ")[0]}`,
    },
  ];

  return {
    title: `Quiz ${subject} — ${topic}`,
    questions: Array.from({ length: count }, (_, i) => bank[i % bank.length]),
  };
}
