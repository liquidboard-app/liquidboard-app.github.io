type PlanNotes = readonly [free: string, plus: string, pro: string, max: string];

const translations: Record<string, PlanNotes> = {
  en: [
    '*An introductory plan with full access to features within the limits listed above in both the app and keyboard.',
    '*A plan for basic use. Upgrade to Pro or Max later without changing the total cost.',
    '*A plan for multitasking. Upgrade to Max later without changing the total cost.',
    '*A plan for professionals. Maximize your productivity and unlock premium features in the future.',
  ],
  vi: [
    '*Gói trải nghiệm, tận hưởng đầy đủ các tính năng với các mục theo hạn mức như trên trong ứng dụng và bàn phím.',
    '*Gói cho người dùng cơ bản, có thể nâng cấp lên gói Pro hoặc gói Max sau này với tổng chi phí không thay đổi.',
    '*Gói cho người dùng đa nhiệm, có thể nâng cấp lên gói Max sau này với tổng chi phí không thay đổi.',
    '*Gói cho người dùng chuyên nghiệp, tối ưu hiệu suất làm việc và mở khóa các tính năng cao cấp trong tương lai.',
  ],
  ja: [
    '*お試しプランです。アプリとキーボードのすべての機能を、上記の上限まで利用できます。',
    '*基本ユーザー向けのプランです。後からProまたはMaxにアップグレードしても合計金額は変わりません。',
    '*マルチタスク向けのプランです。後からMaxにアップグレードしても合計金額は変わりません。',
    '*プロフェッショナル向けのプランです。作業効率を高め、今後追加されるプレミアム機能も利用できます。',
  ],
  es: [
    '*Un plan de prueba para disfrutar de todas las funciones dentro de los límites indicados en la app y el teclado.',
    '*Un plan para uso básico. Puedes pasar a Pro o Max más adelante sin que cambie el coste total.',
    '*Un plan para la multitarea. Puedes pasar a Max más adelante sin que cambie el coste total.',
    '*Un plan para profesionales. Optimiza tu productividad y desbloquea futuras funciones prémium.',
  ],
  'zh-TW': [
    '*體驗方案，可在 App 和鍵盤中依照上述額度享有所有功能。',
    '*適合基本使用者的方案。之後升級至 Pro 或 Max，總費用不變。',
    '*適合多工使用者的方案。之後升級至 Max，總費用不變。',
    '*適合專業人士的方案，提升工作效率並解鎖未來的進階功能。',
  ],
  'zh-CN': [
    '*体验方案，可在应用和键盘中按上述额度使用所有功能。',
    '*适合基础用户的方案。之后升级到 Pro 或 Max，总费用不变。',
    '*适合多任务用户的方案。之后升级到 Max，总费用不变。',
    '*适合专业人士的方案，提升工作效率并解锁未来的高级功能。',
  ],
  'pt-BR': [
    '*Um plano de experiência para aproveitar todos os recursos dentro dos limites indicados no app e no teclado.',
    '*Um plano para uso básico. Faça upgrade para Pro ou Max depois sem alterar o custo total.',
    '*Um plano para multitarefas. Faça upgrade para Max depois sem alterar o custo total.',
    '*Um plano para profissionais. Otimize sua produtividade e desbloqueie recursos premium futuros.',
  ],
  fr: [
    '*Un forfait découverte pour profiter de toutes les fonctionnalités dans les limites indiquées dans l’application et le clavier.',
    '*Un forfait pour un usage de base. Passez ensuite à Pro ou Max sans modifier le coût total.',
    '*Un forfait pour le multitâche. Passez ensuite à Max sans modifier le coût total.',
    '*Un forfait pour les professionnels. Optimisez votre productivité et débloquez de futures fonctionnalités premium.',
  ],
  de: [
    '*Ein Einstiegsplan mit allen Funktionen innerhalb der aufgeführten Nutzungslimits in App und Tastatur.',
    '*Ein Plan für die grundlegende Nutzung. Ein späterer Wechsel zu Pro oder Max ändert den Gesamtpreis nicht.',
    '*Ein Plan für Multitasking. Ein späterer Wechsel zu Max ändert den Gesamtpreis nicht.',
    '*Ein Plan für Profis. Optimiere deine Produktivität und schalte zukünftige Premiumfunktionen frei.',
  ],
  ru: [
    '*Пробный план со всеми функциями в пределах указанных выше лимитов в приложении и клавиатуре.',
    '*План для базового использования. При переходе на Pro или Max позже общая стоимость не изменится.',
    '*План для многозадачности. При переходе на Max позже общая стоимость не изменится.',
    '*План для профессионалов. Повышайте эффективность работы и открывайте будущие премиум-функции.',
  ],
  ko: [
    '*체험 플랜입니다. 앱과 키보드에서 위에 표시된 한도 내 모든 기능을 이용할 수 있습니다.',
    '*기본 사용자를 위한 플랜입니다. 나중에 Pro 또는 Max로 업그레이드해도 총비용은 변하지 않습니다.',
    '*멀티태스킹 사용자를 위한 플랜입니다. 나중에 Max로 업그레이드해도 총비용은 변하지 않습니다.',
    '*전문가를 위한 플랜입니다. 업무 효율을 높이고 향후 프리미엄 기능을 이용하세요.',
  ],
  hi: [
    '*शुरुआती अनुभव के लिए प्लान। ऐप और कीबोर्ड में ऊपर दी गई सीमाओं के भीतर सभी सुविधाएँ पाएँ।',
    '*बुनियादी उपयोगकर्ताओं के लिए प्लान। बाद में Pro या Max में अपग्रेड करने पर कुल कीमत नहीं बदलेगी।',
    '*एक साथ कई काम करने वालों के लिए प्लान। बाद में Max में अपग्रेड करने पर कुल कीमत नहीं बदलेगी।',
    '*पेशेवर उपयोगकर्ताओं के लिए प्लान। काम की क्षमता बढ़ाएँ और भविष्य की प्रीमियम सुविधाएँ पाएँ।',
  ],
  bn: [
    '*অভিজ্ঞতা নেওয়ার পরিকল্পনা। অ্যাপ ও কিবোর্ডে উপরে দেখানো সীমার মধ্যে সব ফিচার উপভোগ করুন।',
    '*মৌলিক ব্যবহারের পরিকল্পনা। পরে Pro বা Max-এ আপগ্রেড করলেও মোট খরচ বদলাবে না।',
    '*একসঙ্গে একাধিক কাজের পরিকল্পনা। পরে Max-এ আপগ্রেড করলেও মোট খরচ বদলাবে না।',
    '*পেশাদারদের পরিকল্পনা। কাজের দক্ষতা বাড়ান এবং ভবিষ্যতের প্রিমিয়াম ফিচার আনলক করুন।',
  ],
  id: [
    '*Paket percobaan untuk menikmati semua fitur sesuai batas yang tercantum di atas pada aplikasi dan keyboard.',
    '*Paket untuk penggunaan dasar. Upgrade ke Pro atau Max nanti tanpa mengubah total biaya.',
    '*Paket untuk multitasking. Upgrade ke Max nanti tanpa mengubah total biaya.',
    '*Paket untuk profesional. Optimalkan produktivitas dan buka fitur premium di masa mendatang.',
  ],
  it: [
    '*Un piano introduttivo per usare tutte le funzioni entro i limiti indicati nell’app e nella tastiera.',
    '*Un piano per l’uso di base. In seguito puoi passare a Pro o Max senza modificare il costo totale.',
    '*Un piano per il multitasking. In seguito puoi passare a Max senza modificare il costo totale.',
    '*Un piano per professionisti. Ottimizza la produttività e sblocca le future funzioni premium.',
  ],
  th: [
    '*แพ็กเกจทดลองใช้ เพลิดเพลินกับทุกฟีเจอร์ตามขีดจำกัดที่แสดงไว้ในแอปและคีย์บอร์ด',
    '*แพ็กเกจสำหรับการใช้งานพื้นฐาน อัปเกรดเป็น Pro หรือ Max ภายหลังได้โดยยอดรวมไม่เปลี่ยนแปลง',
    '*แพ็กเกจสำหรับการทำงานหลายอย่าง อัปเกรดเป็น Max ภายหลังได้โดยยอดรวมไม่เปลี่ยนแปลง',
    '*แพ็กเกจสำหรับมืออาชีพ เพิ่มประสิทธิภาพการทำงานและปลดล็อกฟีเจอร์พรีเมียมในอนาคต',
  ],
  tl: [
    '*Planong pang-subok para ma-enjoy ang lahat ng feature ayon sa mga limitasyong nakalista sa app at keyboard.',
    '*Planong para sa pangunahing paggamit. Mag-upgrade sa Pro o Max sa susunod nang hindi nagbabago ang kabuuang halaga.',
    '*Planong para sa multitasking. Mag-upgrade sa Max sa susunod nang hindi nagbabago ang kabuuang halaga.',
    '*Planong para sa mga propesyonal. Pagandahin ang produktibidad at i-unlock ang mga premium feature sa hinaharap.',
  ],
  pl: [
    '*Plan na początek, zapewniający wszystkie funkcje w ramach limitów podanych w aplikacji i klawiaturze.',
    '*Plan do podstawowego użytku. Późniejsze przejście na Pro lub Max nie zmieni łącznego kosztu.',
    '*Plan do wielozadaniowości. Późniejsze przejście na Max nie zmieni łącznego kosztu.',
    '*Plan dla profesjonalistów. Zwiększ wydajność pracy i odblokuj przyszłe funkcje premium.',
  ],
  tr: [
    '*Deneyim planı. Uygulama ve klavyede yukarıda belirtilen limitler dahilinde tüm özelliklerin keyfini çıkarın.',
    '*Temel kullanım planı. Daha sonra Pro veya Max’e yükseltmek toplam maliyeti değiştirmez.',
    '*Çoklu görev planı. Daha sonra Max’e yükseltmek toplam maliyeti değiştirmez.',
    '*Profesyoneller için plan. Verimliliğinizi artırın ve gelecekteki premium özelliklerin kilidini açın.',
  ],
};

const planIndexes: Record<string, number> = { Free: 0, Plus: 1, Pro: 2, Max: 3 };

export const getListPricingPlanNote = (lang: string, planName: string) => {
  const notes = translations[lang] ?? translations.en;
  return notes[planIndexes[planName] ?? 0];
};

const learnMoreLabels: Record<string, string> = {
  en: 'Learn more', vi: 'Tìm hiểu thêm', ja: '詳しくはこちら', es: 'Más información',
  'zh-TW': '深入了解', 'zh-CN': '了解更多', 'pt-BR': 'Saiba mais', fr: 'En savoir plus',
  de: 'Mehr erfahren', ru: 'Подробнее', ko: '자세히 알아보기', hi: 'और जानें',
  bn: 'আরও জানুন', id: 'Pelajari lebih lanjut', it: 'Scopri di più', th: 'ดูเพิ่มเติม',
  tl: 'Alamin pa', pl: 'Dowiedz się więcej', tr: 'Daha fazla bilgi',
};

export const getListPricingLearnMoreLabel = (lang: string) => learnMoreLabels[lang] ?? learnMoreLabels.en;
