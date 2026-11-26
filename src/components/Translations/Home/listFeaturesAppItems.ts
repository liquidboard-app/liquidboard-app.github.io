export type ListFeaturesAppItem = { title: string; description: string };

const appItems: Record<string, ListFeaturesAppItem[]> = {
  en: [{ title: 'Add & manage text', description: 'Add and manage frequently used text, links, and color codes by typing, pasting from the clipboard, or sharing from another app.' }],
  vi: [{ title: 'Thêm & quản lí văn bản', description: 'Thêm và quản lý văn bản, liên kết, mã màu thường dùng bằng cách nhập trực tiếp, dán từ khay nhớ tạm hoặc chia sẻ từ ứng dụng khác.' }],
  ja: [{ title: 'テキストを追加・管理', description: 'よく使うテキスト、リンク、カラーコードを入力、クリップボードから貼り付け、または他のアプリから共有して追加・管理できます。' }],
  es: [{ title: 'Añade y gestiona texto', description: 'Añade y gestiona textos, enlaces y códigos de color de uso frecuente escribiéndolos, pegándolos desde el portapapeles o compartiéndolos desde otra app.' }],
  'zh-TW': [{ title: '新增與管理文字', description: '透過直接輸入、從剪貼簿貼上或從其他 App 分享，新增並管理常用文字、連結和色碼。' }],
  'zh-CN': [{ title: '添加和管理文本', description: '通过直接输入、从剪贴板粘贴或从其他应用分享，添加并管理常用文本、链接和颜色代码。' }],
  'pt-BR': [{ title: 'Adicione e gerencie textos', description: 'Adicione e gerencie textos, links e códigos de cores usados com frequência digitando, colando da área de transferência ou compartilhando de outro app.' }],
  fr: [{ title: 'Ajoutez et gérez vos textes', description: 'Ajoutez et gérez vos textes, liens et codes couleur fréquents en les saisissant, en les collant depuis le presse-papiers ou en les partageant depuis une autre app.' }],
  de: [{ title: 'Texte hinzufügen und verwalten', description: 'Füge häufig verwendete Texte, Links und Farbcodes hinzu und verwalte sie, indem du sie eingibst, aus der Zwischenablage einfügst oder aus einer anderen App teilst.' }],
  ru: [{ title: 'Добавляйте и управляйте текстом', description: 'Добавляйте и упорядочивайте часто используемые тексты, ссылки и цветовые коды: вводите их, вставляйте из буфера обмена или делитесь ими из других приложений.' }],
  ko: [{ title: '텍스트 추가 및 관리', description: '자주 사용하는 텍스트, 링크, 색상 코드를 직접 입력하거나 클립보드에서 붙여넣고 다른 앱에서 공유해 추가하고 관리하세요.' }],
  hi: [{ title: 'टेक्स्ट जोड़ें और प्रबंधित करें', description: 'अक्सर इस्तेमाल होने वाले टेक्स्ट, लिंक और रंग कोड टाइप करके, क्लिपबोर्ड से पेस्ट करके या किसी अन्य ऐप से शेयर करके जोड़ें और प्रबंधित करें।' }],
  bn: [{ title: 'টেক্সট যোগ ও পরিচালনা করুন', description: 'সাধারণত ব্যবহৃত টেক্সট, লিংক ও রঙের কোড টাইপ করে, ক্লিপবোর্ড থেকে পেস্ট করে বা অন্য অ্যাপ থেকে শেয়ার করে যোগ ও পরিচালনা করুন।' }],
  id: [{ title: 'Tambah & kelola teks', description: 'Tambahkan dan kelola teks, tautan, serta kode warna yang sering digunakan dengan mengetik, menempel dari papan klip, atau membagikannya dari aplikasi lain.' }],
  it: [{ title: 'Aggiungi e gestisci i testi', description: 'Aggiungi e gestisci testi, link e codici colore usati spesso digitandoli, incollandoli dagli appunti o condividendoli da un’altra app.' }],
  th: [{ title: 'เพิ่มและจัดการข้อความ', description: 'เพิ่มและจัดการข้อความ ลิงก์ และโค้ดสีที่ใช้บ่อย โดยพิมพ์ วางจากคลิปบอร์ด หรือแชร์จากแอปอื่น' }],
  tl: [{ title: 'Magdagdag at mamahala ng text', description: 'Magdagdag at mamahala ng mga madalas gamiting text, link, at color code sa pamamagitan ng pag-type, pag-paste mula sa clipboard, o pagbabahagi mula sa ibang app.' }],
  pl: [{ title: 'Dodawaj tekst i zarządzaj nim', description: 'Dodawaj często używane teksty, linki i kody kolorów oraz zarządzaj nimi, wpisując je, wklejając ze schowka lub udostępniając z innej aplikacji.' }],
  tr: [{ title: 'Metin ekleyin ve yönetin', description: 'Sık kullandığınız metinleri, bağlantıları ve renk kodlarını yazarak, panodan yapıştırarak veya başka bir uygulamadan paylaşarak ekleyin ve yönetin.' }],
};

export const getListFeaturesAppItems = (lang: string) => appItems[lang] ?? appItems.en;
