
// 2025-2026 MEB Eğitim-Öğretim Yılı (resmî takvime göre)
// Kaynaklar: MEB duyurusu ve il/ilçe MEM paylaşımları (8 Eyl 2025 başlangıç; ara tatiller 10–14 Kasım 2025 ve 16–20 Mart 2026;
// yarıyıl 19–30 Ocak 2026; 2. dönem 2 Şubat–26 Haziran 2026).
const ACADEMIC_YEARS = {
  "2025-2026": {
    phases: [
      { key:"term1",  label:"1. Dönem",         start:"2025-09-08", end:"2025-11-07" },
      { key:"break1", label:"1. Ara Tatil",     start:"2025-11-10", end:"2025-11-14" },
      { key:"term1b", label:"1. Dönem",         start:"2025-11-17", end:"2026-01-16" },

      { key:"semester", label:"Yarıyıl Tatili", start:"2026-01-19", end:"2026-01-30" },

      { key:"term2",  label:"2. Dönem",         start:"2026-02-02", end:"2026-03-13" },
      { key:"break2", label:"2. Ara Tatil",     start:"2026-03-16", end:"2026-03-20" },
      { key:"term2b", label:"2. Dönem",         start:"2026-03-23", end:"2026-06-26" },

      { key:"summer", label:"Yaz Tatili",       start:"2026-06-29", end:"2026-09-11" }
    ],
    holidays: [
      // Tek günlüler
      { date:"2025-10-29", label:"Cumhuriyet Bayramı" },
      { date:"2026-01-01", label:"Yılbaşı" },
      { date:"2026-04-23", label:"Ulusal Egemenlik ve Çocuk Bayramı" },
      { date:"2026-05-01", label:"Emek ve Dayanışma Günü" },
      { date:"2026-05-19", label:"Atatürk'ü Anma, Gençlik ve Spor Bayramı" },

      // Ramazan Bayramı 2026: 19–22 Mart (3.5 gün)
      { date:"2026-03-19", label:"Ramazan Bayramı" },
      { date:"2026-03-20", label:"Ramazan Bayramı" },
      { date:"2026-03-21", label:"Ramazan Bayramı" },
      { date:"2026-03-22", label:"Ramazan Bayramı" },

      // Kurban Bayramı 2026: 26–30 Mayıs (4.5 gün)
      { date:"2026-05-26", label:"Kurban Bayramı" },
      { date:"2026-05-27", label:"Kurban Bayramı" },
      { date:"2026-05-28", label:"Kurban Bayramı" },
      { date:"2026-05-29", label:"Kurban Bayramı" },
      { date:"2026-05-30", label:"Kurban Bayramı" }
    ]
  }
};

// Eylül başlangıçlı 12 ay
const SETTINGS = { startMonth: 9, months: 12 };
