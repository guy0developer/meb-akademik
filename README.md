
# MEB Eğitim-Öğretim Takvimi (Veliler & Öğrenciler için)

Tamamen statik, tek sayfa. Veriler `assets/data.js` içinde ve/veya uygulama içinden **JSON olarak düzenlenebilir** (localStorage'da saklanır).

## Özellikler
- Tüm akademik yılın **12 aylık takvimi** (Eylül başlangıç).
- **1. Dönem**, **Ara Tatil**, **Yarıyıl Tatili**, **2. Dönem**, **Yaz Tatili** renk kodları.
- **Resmî tatiller** için kırmızı çerçeve ve nokta göstergesi.
- **Bugün** vurgusu ve **sıradaki** döneme **geri sayım**.
- **Toplam okul günü** ve ay bazında okul günü sayımı (hafta sonları, ara/yarıyıl/yaz tatili ve resmî tatiller hariç). 
- **Veriyi Düzenle** düğmesi ile JSON düzenleme—kaydedince tarayıcıda saklanır.
- **Yazdır/PDF** için optimize edilmiş çıktı.

## Veri Modeli
```js
const ACADEMIC_YEARS = {
  "2025-2026": {
    phases: [
      { key:"term1",    label:"1. Dönem",     start:"YYYY-MM-DD", end:"YYYY-MM-DD" },
      { key:"break1",   label:"1. Ara Tatil", start:"YYYY-MM-DD", end:"YYYY-MM-DD" },
      { key:"term1b",   label:"1. Dönem",     start:"YYYY-MM-DD", end:"YYYY-MM-DD" },
      { key:"semester", label:"Yarıyıl Tatili", start:"YYYY-MM-DD", end:"YYYY-MM-DD" },
      { key:"term2",    label:"2. Dönem",     start:"YYYY-MM-DD", end:"YYYY-MM-DD" },
      { key:"break2",   label:"2. Ara Tatil", start:"YYYY-MM-DD", end:"YYYY-MM-DD" },
      { key:"term2b",   label:"2. Dönem",     start:"YYYY-MM-DD", end:"YYYY-MM-DD" },
      { key:"summer",   label:"Yaz Tatili",   start:"YYYY-MM-DD", end:"YYYY-MM-DD" }
    ],
    holidays: [
      { date:"YYYY-MM-DD", label:"Cumhuriyet Bayramı" },
      // ...
    ]
  }
};

// Başlangıç ayı (Eylül=9) ve gösterilecek ay sayısı
const SETTINGS = { startMonth: 9, months: 12 };
```

## Dağıtım
- Cloudflare Pages: Repo veya Direct Upload.
- **Build command**: `echo skip`
- **Build output**: `/`

## Not
- Varsayılan tarihler **DEMO** amaçlıdır. Lütfen MEB duyurusu açıklandığında **`Veriyi Düzenle`** üzerinden güncelleyin.
