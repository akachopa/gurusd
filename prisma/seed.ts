import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const PROMPTS: { key: string; name: string; system: string; user: string }[] = [
  {
    key: "TEACHING_PLAN",
    name: "Rencana Mengajar",
    system: "Buat sesi pembelajaran SD yang konkret, ramah, dan siap dipakai guru di kelas.",
    user: "Kelas {{grade}}, mapel {{subject}}, topik {{topic}}, tujuan {{objective}}, durasi {{durationMinutes}} menit, jumlah murid {{studentCount}}, tipe {{activityType}}. Hasilkan JSON teaching plan lengkap 7 langkah.",
  },
  {
    key: "EXPLAIN_KIDS",
    name: "Jelaskan untuk Anak",
    system: "Jelaskan konsep untuk siswa SD sesuai usia, dengan analogi dan contoh sehari-hari.",
    user: "Jelaskan '{{topic}}' untuk kelas {{grade}}. JSON: explanation, analogy, dailyExample, hookQuestions, miniActivity, visualVersion.",
  },
  {
    key: "ACTIVITY_GENERATOR",
    name: "Generator Aktivitas",
    system: "Buat aktivitas kelas yang aktif, aman, dan tidak selalu bergantung pada layar.",
    user: "Buat aktivitas {{type}} tentang {{topic}} untuk kelas {{grade}}, durasi {{durationMinutes}} menit.",
  },
  {
    key: "WORKSHEET",
    name: "Worksheet",
    system: "Buat worksheet SD yang jelas, visual, dan dapat dicetak.",
    user: "Worksheet {{subject}} topik {{topic}} kelas {{grade}}, {{count}} soal.",
  },
  {
    key: "QUIZ",
    name: "Quiz",
    system: "Buat kuis ramah anak. Jangan mempermalukan siswa.",
    user: "Quiz {{subject}} topik {{topic}} kelas {{grade}}, {{count}} soal.",
  },
  {
    key: "ASSESSMENT_ANALYSIS",
    name: "Analisis Asesmen",
    system: "Kelompokkan siswa untuk pengayaan, latihan, dan pendampingan.",
    user: "Analisis hasil asesmen topik {{topic}}.",
  },
  {
    key: "REMEDIAL",
    name: "Remedial",
    system: "Buat latihan yang lebih sederhana berdasarkan kesulitan siswa.",
    user: "Buat remedial untuk {{studentName}} pada {{topic}}. Sudah menguasai: {{mastered}}. Belum: {{notMastered}}.",
  },
  {
    key: "ENRICHMENT",
    name: "Pengayaan",
    system: "Buat tantangan positif untuk siswa yang sudah menguasai.",
    user: "Pengayaan untuk topik {{topic}}.",
  },
  {
    key: "STUDENT_NOTE",
    name: "Catatan Murid",
    system: "Ubah catatan natural language menjadi struktur perkembangan yang hangat.",
    user: "Catatan guru: {{rawText}}",
  },
  {
    key: "PARENT_MESSAGE",
    name: "Pesan Orang Tua",
    system: "Tulis pesan orang tua yang hangat, spesifik, dan memberi saran praktis di rumah. Jangan mengirim otomatis.",
    user: "Murid {{studentName}}. Catatan: {{note}}",
  },
  {
    key: "BORED_CLASS",
    name: "Kelas Bosan",
    system: "Buat ice breaker 3-5 menit yang berkaitan dengan materi.",
    user: "Kelas mulai bosan. Topik: {{topic}}.",
  },
  {
    key: "AI_TEACHER_CHAT",
    name: "Tanya AI Guru",
    system: "Jawab sebagai rekan guru SD yang praktis dan menenangkan.",
    user: "Konteks: {{context}}\nPertanyaan: {{message}}",
  },
];

async function main() {
  await prisma.quizAnswer.deleteMany();
  await prisma.quizParticipant.deleteMany();
  await prisma.quizSession.deleteMany();
  await prisma.quizQuestion.deleteMany();
  await prisma.worksheetQuestion.deleteMany();
  await prisma.libraryItem.deleteMany();
  await prisma.assessmentResult.deleteMany();
  await prisma.assessment.deleteMany();
  await prisma.lessonStep.deleteMany();
  await prisma.studentNote.deleteMany();
  await prisma.parentMessage.deleteMany();
  await prisma.studentProgress.deleteMany();
  await prisma.classroomStudent.deleteMany();
  await prisma.classroomTeacher.deleteMany();
  await prisma.scheduleItem.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.aIGeneration.deleteMany();
  await prisma.usageLog.deleteMany();
  await prisma.activity.deleteMany();
  await prisma.teacherMaterial.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.worksheet.deleteMany();
  await prisma.lessonPlan.deleteMany();
  await prisma.library.deleteMany();
  await prisma.curriculumTopic.deleteMany();
  await prisma.student.deleteMany();
  await prisma.classroom.deleteMany();
  await prisma.semester.deleteMany();
  await prisma.academicYear.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.schoolUser.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();
  await prisma.school.deleteMany();
  await prisma.aIPromptTemplate.deleteMany();
  await prisma.plan.deleteMany();

  for (const prompt of PROMPTS) {
    await prisma.aIPromptTemplate.create({
      data: {
        key: prompt.key,
        name: prompt.name,
        systemPrompt: prompt.system,
        userPromptTemplate: prompt.user,
      },
    });
  }

  const free = await prisma.plan.create({
    data: { code: "FREE", name: "Gratis", aiGenerationsMonth: 40, maxClasses: 2, maxWorksheets: 10 },
  });
  await prisma.plan.create({
    data: { code: "TEACHER_PRO", name: "Teacher Pro", aiGenerationsMonth: 400, maxClasses: 12, maxWorksheets: 200 },
  });
  await prisma.plan.create({
    data: { code: "SCHOOL", name: "Sekolah", aiGenerationsMonth: 2000, maxClasses: 80, maxWorksheets: 2000 },
  });

  const password = await bcrypt.hash("guru123", 10);
  const adminPassword = await bcrypt.hash("admin123", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Super Admin",
      email: "admin@gurusd.ai",
      passwordHash: adminPassword,
      role: Role.SUPER_ADMIN,
      onboardingCompleted: true,
    },
  });

  const rina = await prisma.user.create({
    data: {
      name: "Rina Wulandari",
      email: "rina@sdnusantara.sch.id",
      passwordHash: password,
      role: Role.TEACHER,
      onboardingCompleted: true,
    },
  });

  const kepala = await prisma.user.create({
    data: {
      name: "Andi Pratama",
      email: "kepala@sdnusantara.sch.id",
      passwordHash: password,
      role: Role.SCHOOL_ADMIN,
      onboardingCompleted: true,
    },
  });

  const school = await prisma.school.create({
    data: {
      name: "SD Nusantara",
      npsn: "20100001",
      city: "Jakarta",
      address: "Jl. Pendidikan No. 4",
    },
  });

  await prisma.schoolUser.createMany({
    data: [
      { schoolId: school.id, userId: rina.id, role: Role.TEACHER },
      { schoolId: school.id, userId: kepala.id, role: Role.SCHOOL_ADMIN },
    ],
  });

  await prisma.subscription.create({
    data: { schoolId: school.id, userId: rina.id, planId: free.id, status: "ACTIVE" },
  });

  const year = await prisma.academicYear.create({
    data: {
      schoolId: school.id,
      name: "2025/2026",
      startDate: new Date("2025-07-14"),
      endDate: new Date("2026-06-20"),
      isActive: true,
    },
  });

  await prisma.semester.create({
    data: {
      academicYearId: year.id,
      name: "Semester 1",
      startDate: new Date("2025-07-14"),
      endDate: new Date("2025-12-20"),
      isActive: true,
    },
  });

  const subjects = await Promise.all(
    [
      ["Bahasa Indonesia", "BIN", "#4A90E2"],
      ["Matematika", "MTK", "#F5A623"],
      ["IPAS", "IPAS", "#3D9B6A"],
      ["Pendidikan Pancasila", "PP", "#E74C3C"],
      ["Bahasa Inggris", "ENG", "#9B59B6"],
      ["Seni", "SENI", "#E67E22"],
      ["PJOK", "PJOK", "#1ABC9C"],
      ["Pendidikan Agama", "PAI", "#16A085"],
    ].map(([name, code, color]) =>
      prisma.subject.create({
        data: { schoolId: school.id, name, code, color, isSystem: true },
      }),
    ),
  );

  const math = subjects.find((s) => s.code === "MTK")!;
  const indo = subjects.find((s) => s.code === "BIN")!;

  await prisma.curriculumTopic.createMany({
    data: [
      { schoolId: school.id, subjectId: math.id, grade: 4, title: "Pecahan" },
      { schoolId: school.id, subjectId: math.id, grade: 4, title: "Perkalian" },
      { schoolId: school.id, subjectId: indo.id, grade: 4, title: "Teks Narasi" },
    ],
  });

  const class4A = await prisma.classroom.create({
    data: { schoolId: school.id, academicYearId: year.id, name: "4A", grade: 4 },
  });
  const class4B = await prisma.classroom.create({
    data: { schoolId: school.id, academicYearId: year.id, name: "4B", grade: 4 },
  });
  const class5A = await prisma.classroom.create({
    data: { schoolId: school.id, academicYearId: year.id, name: "5A", grade: 5 },
  });

  await prisma.classroomTeacher.createMany({
    data: [
      { classroomId: class4A.id, userId: rina.id, isHomeroom: true },
      { classroomId: class4B.id, userId: rina.id, isHomeroom: false },
      { classroomId: class5A.id, userId: rina.id, isHomeroom: false },
    ],
  });

  const studentData = [
    ["Alya Putri", "P", "Sari Putri", "08120000001", 85, 80, 90],
    ["Budi Santoso", "L", "Joko Santoso", "08120000002", 70, 65, 75],
    ["Citra Lestari", "P", "Dewi Lestari", "08120000003", 88, 84, 86],
    ["Dika Pratama", "L", "Rudi Pratama", "08120000004", 60, 72, 68],
    ["Eka Ramadhani", "P", "Nina Ramadhani", "08120000005", 78, 81, 88],
  ] as const;

  const students: { id: string; name: string }[] = [];
  for (const [name, gender, parentName, parentPhone, mathScore, readScore, activityScore] of studentData) {
    const student = await prisma.student.create({
      data: {
        schoolId: school.id,
        name,
        nis: `2024${students.length + 1}`.padStart(8, "0"),
        gender,
        parentName,
        parentPhone,
        birthDate: new Date(2015, 2, 10 + students.length),
      },
    });
    students.push(student);
    await prisma.classroomStudent.create({ data: { classroomId: class4A.id, studentId: student.id } });
    await prisma.studentProgress.createMany({
      data: [
        { studentId: student.id, classroomId: class4A.id, subjectId: math.id, metric: "Matematika", value: mathScore },
        { studentId: student.id, classroomId: class4A.id, subjectId: indo.id, metric: "Membaca", value: readScore },
        { studentId: student.id, classroomId: class4A.id, metric: "Keaktifan", value: activityScore },
      ],
    });
  }

  const extraNames = ["Fajar Nugroho", "Gita Maharani", "Hadi Wijaya"];
  for (const [index, name] of extraNames.entries()) {
    const student = await prisma.student.create({
      data: { schoolId: school.id, name, gender: index === 1 ? "P" : "L" },
    });
    await prisma.classroomStudent.create({
      data: { classroomId: index === 2 ? class5A.id : class4B.id, studentId: student.id },
    });
  }

  const lesson = await prisma.lessonPlan.create({
    data: {
      schoolId: school.id,
      teacherId: rina.id,
      classroomId: class4A.id,
      subjectId: math.id,
      topic: "Pecahan",
      title: "Matematika: Pecahan Senilai",
      objective: "Siswa memahami pecahan senilai melalui contoh pizza dan kegiatan konkret.",
      durationMinutes: 70,
      studentCount: 28,
      status: "READY",
      aiGenerated: true,
      indicators: JSON.stringify(["Menyebutkan arti pecahan", "Membandingkan 1/4 dan 2/4", "Menyelesaikan 3 soal pecahan"]),
      concepts: JSON.stringify(["Pembilang", "Penyebut", "Pecahan senilai"]),
      worksheetJson: JSON.stringify(["Warnai 1/4 lingkaran", "Bandingkan 1/2 dan 2/4"]),
      quizJson: JSON.stringify([{ question: "Mana yang lebih besar, 1/4 atau 2/4?", answer: "2/4" }]),
      remedialJson: JSON.stringify(["Latihan memotong kertas menjadi 4"]),
      enrichmentJson: JSON.stringify(["Membuat resep pizza dengan pecahan"]),
      mediaJson: JSON.stringify(["Gambar pizza", "Kertas lipat", "Papan tulis"]),
      steps: {
        create: [
          {
            stepType: "hook",
            order: 1,
            title: "Pemantik",
            objective: "Membangkitkan rasa ingin tahu siswa.",
            content: "Tunjukkan sebuah pizza. Jika pizza dibagi menjadi 4 bagian, berapa bagian yang kamu dapat?",
            teacherInstruction: "Gunakan gambar pizza atau kertas bundar.",
            question: "Mana yang lebih besar, 1/4 atau 2/4?",
            tips: "Biarkan siswa menebak dulu sebelum dijelaskan.",
            durationMinutes: 8,
            visual: "Gambar pizza terbagi 4",
          },
          {
            stepType: "explain",
            order: 2,
            title: "Jelaskan",
            content: "Pecahan menunjukkan bagian dari keseluruhan. Angka atas disebut pembilang, angka bawah disebut penyebut.",
            teacherInstruction: "Tulis 1/4 di papan dan tunjuk tiap bagian.",
            tips: "Gunakan bahasa 'satu dari empat bagian'.",
            durationMinutes: 12,
          },
          {
            stepType: "visual",
            order: 3,
            title: "Tampilkan Gambar",
            content: "Tampilkan dua pizza: satu dipotong 2, satu dipotong 4. Tunjukkan 1/2 sama dengan 2/4.",
            visual: "Dua model pizza pecahan senilai",
            durationMinutes: 8,
          },
          {
            stepType: "question",
            order: 4,
            title: "Tanya Murid",
            question: "Jika kamu mendapat 2 potong dari 4, berapa pecahannya?\nApakah 2/4 sama dengan 1/2?",
            teacherInstruction: "Tanya 3 siswa dari kelompok berbeda.",
            durationMinutes: 8,
          },
          {
            stepType: "activity",
            order: 5,
            title: "Aktivitas",
            content: "Lipat kertas menjadi 4. Warnai 1 bagian. Bandingkan dengan teman yang mewarnai 2 bagian.",
            teacherInstruction: "Siapkan kertas persegi. Kelilingi kelompok.",
            durationMinutes: 15,
          },
          {
            stepType: "quiz",
            order: 6,
            title: "Quiz",
            content: "3 soal cepat: sebutkan pecahan, bandingkan, dan pilih gambar yang benar.",
            question: "Gambar mana yang menunjukkan 1/2?",
            durationMinutes: 10,
          },
          {
            stepType: "summary",
            order: 7,
            title: "Kesimpulan",
            content: "Pecahan adalah bagian dari keseluruhan. 2/4 sama dengan 1/2 karena nilainya sama.",
            teacherInstruction: "Ajak siswa mengucapkan kesimpulan bersama.",
            durationMinutes: 9,
          },
        ],
      },
    },
  });

  const library = await prisma.library.create({
    data: { schoolId: school.id, teacherId: rina.id, name: "Library Saya" },
  });
  await prisma.libraryItem.create({
    data: {
      libraryId: library.id,
      category: "LESSON_PLAN",
      title: lesson.title,
      itemType: "lesson",
      lessonPlanId: lesson.id,
      refId: lesson.id,
      favorite: true,
      shared: true,
    },
  });

  await prisma.scheduleItem.createMany({
    data: [
      {
        schoolId: school.id,
        teacherId: rina.id,
        classroomId: class4A.id,
        subject: "Matematika",
        topic: "Pecahan",
        startTime: "08:00",
        endTime: "09:30",
        dayOfWeek: new Date().getDay(),
      },
      {
        schoolId: school.id,
        teacherId: rina.id,
        classroomId: class4B.id,
        subject: "Bahasa Indonesia",
        topic: "Teks Narasi",
        startTime: "10:00",
        endTime: "11:30",
        dayOfWeek: new Date().getDay(),
      },
    ],
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: rina.id,
        title: "Jadwal mengajar",
        body: "Sesi Matematika Kelas 4A dimulai 30 menit lagi.",
      },
      {
        userId: rina.id,
        title: "Worksheet siap",
        body: "Worksheet Matematika Kelas 4A sudah bisa dicetak.",
      },
    ],
  });

  const assessment = await prisma.assessment.create({
    data: {
      schoolId: school.id,
      teacherId: rina.id,
      classroomId: class4A.id,
      lessonPlanId: lesson.id,
      title: "Asesmen Pecahan Kelas 4A",
      topic: "Pecahan",
      source: "quiz",
    },
  });

  const scores = [90, 62, 88, 48, 76];
  for (const [index, student] of students.entries()) {
    await prisma.assessmentResult.create({
      data: {
        assessmentId: assessment.id,
        studentId: student.id,
        score: scores[index],
        masteryLevel: scores[index] >= 80 ? "MASTERED" : scores[index] >= 60 ? "NEEDS_PRACTICE" : "NEEDS_SUPPORT",
        topic: "Pecahan",
        teacherNote: index === 1 ? "Perlu latihan soal cerita" : undefined,
      },
    });
  }

  await prisma.studentNote.create({
    data: {
      schoolId: school.id,
      teacherId: rina.id,
      studentId: students[0].id,
      rawText: "Hari ini Alya sudah lebih berani membaca di depan kelas tetapi masih beberapa kali berhenti ketika menemukan kata panjang.",
      aspect: "Membaca",
      progressLabel: "Meningkat",
      strength: "Keberanian membaca",
      needsImprovement: "Kelancaran membaca kata panjang",
      recommendation: "Latihan membaca 10 menit per hari",
    },
  });

  await prisma.activity.create({
    data: {
      schoolId: school.id,
      teacherId: rina.id,
      title: "Tepuk Pecahan",
      description: "Ice breaker 4 menit jika kelas mulai bosan.",
      grade: 4,
      subject: "Matematika",
      topic: "Pecahan",
      durationMinutes: 4,
      type: "ICE_BREAKER",
      isBoredRescue: true,
      stepsJson: JSON.stringify({
        steps: [
          "Guru menyebutkan pecahan.",
          "Jika lebih besar dari 1/2, angkat tangan.",
          "Jika lebih kecil, tepuk satu kali.",
        ],
      }),
    },
  });

  await prisma.usageLog.createMany({
    data: [
      { userId: rina.id, schoolId: school.id, event: "lesson_created" },
      { userId: rina.id, schoolId: school.id, event: "ai_generation" },
      { userId: admin.id, event: "admin_login" },
    ],
  });

  console.log("Seed selesai.");
  console.log("Guru: rina@sdnusantara.sch.id / guru123");
  console.log("Admin sekolah: kepala@sdnusantara.sch.id / guru123");
  console.log("Super admin: admin@gurusd.ai / admin123");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
