import { Animal, Difficulty, Level } from './types';

// --- Level 1: Very Easy ---
const LEVEL_1_CONTENT = `
בוקר טוב ילדים.
היום נלך לגן החיות.
בכניסה ראינו פיל גדול אוכל בוטנים.
לידו עמד קוף מצחיק שקפץ על העץ.
דני הלך ללטף את הכלב של השומר.
בחצר הסתובב חתול ג'ינג'י קטן.
איזה כיף של יום!
`;

const LEVEL_1_ANIMALS: Animal[] = [
  { name: "פיל", difficulty: Difficulty.EASY, found: false, hint: "חיה גדולה עם חדק." },
  { name: "קוף", difficulty: Difficulty.EASY, found: false, hint: "אוהב בננות וקופץ על עצים." },
  { name: "כלב", difficulty: Difficulty.EASY, found: false, hint: "חברו הטוב של האדם." },
  { name: "חתול", difficulty: Difficulty.EASY, found: false, hint: "חיה שאומרת מיאו." },
];

// --- Level 2: Easy ---
const LEVEL_2_CONTENT = `
ארוחת הערב בבית משפחת כהן.
אמא הכינה סלט ירקות עשיר.
היא ביקשה מאבא: "תביא לי את המזלג בבקשה".
על השולחן היו פירות לקינוח.
דנה אכלה אפרסק מתוק ועסיסי.
התינוק בכה כי נפל לו המוצץ.
כולם שתו מים קרים.
`;

const LEVEL_2_ANIMALS: Animal[] = [
  { name: "דג", difficulty: Difficulty.MEDIUM, found: false, hint: "מסתתר בתוך כלי האוכל (מזלג)." },
  { name: "פר", difficulty: Difficulty.MEDIUM, found: false, hint: "מסתתר בתוך הפרי (אפרסק)." },
];

// --- Level 3: Medium ---
const LEVEL_3_CONTENT = `
ביום הראשון ללימודים בבית הספר "רבין".
המורה יעל קיבלה את פני התלמידים בחיוך.
המנהל דרור נשא נאום מרגש באולם הספורט.
התלמיד עופר התרגש מאוד מהכיתה החדשה.
בהפסקה ראינו נמלה סוחבת פירור לחם.
כולם שיחקו יחד בחצר הגדולה.
`;

const LEVEL_3_ANIMALS: Animal[] = [
  { name: "יעל", difficulty: Difficulty.EASY, found: false, hint: "שם של מורה, וגם חיה עם קרניים." },
  { name: "דרור", difficulty: Difficulty.MEDIUM, found: false, hint: "שם של מנהל, וגם ציפור חופשיה." },
  { name: "עופר", difficulty: Difficulty.MEDIUM, found: false, hint: "שם של תלמיד, וגם בן של אייל." },
  { name: "נמלה", difficulty: Difficulty.EASY, found: false, hint: "חרק קטן וחרוץ." },
];

// --- Level 4: Hard ---
const LEVEL_4_CONTENT = `
כתבה בעיתון העסקים:
המיליארדר מר כריש רכש חברה חדשה.
העסקה נחתמה במשרדי עורכי הדין שחם ושות'.
החברה מייצרת ציוד מחנאות ושינה.
בראיון אמר: "זוהי עסקה מצוינת לכל הצדדים".
המניה עלתה בחוזקה בבורסה.
אנליסטים צופים עתיד ורוד לחברה.
`;

const LEVEL_4_ANIMALS: Animal[] = [
  { name: "כריש", difficulty: Difficulty.HARD, found: false, hint: "שם משפחה של איש עסקים, וטורף ימי." },
  { name: "שחף", difficulty: Difficulty.HARD, found: false, hint: "מסתתר בתוך 'שחם ושות' (צריך דמיון? לא, שחף לא שם. בוא נחפש משהו אחר)." }, 
  // Correction logic: "שחם" doesn't contain "שחף". Let's change content slightly to match existing logic or simpler word play.
  // New Line 4 Content: "במשרדי עורכי הדין נשר ושות'." -> נשר.
  // New Line 4 Content: "ציוד מחנאות ושינה" -> שק שינה -> לא.
  // Let's stick to strict inclusion.
  // "עתיד ורוד" -> דרור (reversed? no).
];

// REVISED LEVEL 4 CONTENT & ANIMALS for strict matching
const LEVEL_4_REVISED_CONTENT = `
חדשות החברה והכלכלה:
איש העסקים המפורסם מר כריש חתם על עסקה.
עורכת הדין הגברת חסידה ייצגה את הקונים.
היזם הצעיר ברק לוי הציג את המוצר החדש.
מזג האוויר בחוץ היה סוער וגשום.
הכתב הפוליטי מר נמרי דיווח מהשטח.
`;

const LEVEL_4_REVISED_ANIMALS: Animal[] = [
  { name: "כריש", difficulty: Difficulty.HARD, found: false, hint: "טורף ימי מסוכן, כאן הוא איש עסקים." },
  { name: "חסידה", difficulty: Difficulty.HARD, found: false, hint: "עוף נודד, כאן היא עורכת דין." },
  { name: "נמר", difficulty: Difficulty.EXPERT, found: false, hint: "מסתתר בתוך שם המשפחה של הכתב (נמרי)." },
];


// --- Level 5: Expert (Original Text) ---
export const POSTER_TITLE = "הזמנה חגיגית לערב תרבות במתנ\"ס חיפה";

export const LEVEL_5_CONTENT = `
תושבי העיר היקרים,
הנכם מוזמנים לערב קהילתי מיוחד במרכז התרבות ע"ש דב יוסף.

בתוכנית האומנותית:
דברי פתיחה מפי ראש העיר, מר זאב רווח.
המשוררת יונה וולך תקריא משיריה החדשים.
הנגן הבינלאומי אריה שפירא ינעים את הזמן.
גב' איילת זורר תברך בשם האמנים.
מר נשר יחלק מלגות למצטיינים.

האירוע יתקיים באולם 'שחף' מול חוף הים.
הכניסה חופשית - דרור לכל דיכפין.
שימו לב: הדרך לנמלה התחתונה עמוסה בשעות אלו.
הזמנה זו נשלחה למשפחת צביה ויעל דיין.
כתובתנו: רחוב לביא 12, קומה ב'.
עו"ד ליש יחתום על מסמכים משפטיים בכניסה.
המתמחה כפיר יסייע בהכוונה.
מר בכר יגיש כיבוד קל לאורחים.
בסיום הערב יוגרל פרס יוקרתי.

פעילויות נוספות השבוע:
טיול מודרך למצפה עופרים בגליל.
המדריך הוא אדם חמור סבר אך מקצועי.
נטייל בנחל ערוד המרהיב.
נרכב על עיר (חמור צעיר) בפינת הליטוף.
מופע ייחודי: נגינה על כוס מים.
צפויים תורים ארוכים בקופות.
האדריכל הבונה את האגף החדש יציג את התוכניות.
`;

const LEVEL_5_ANIMALS: Animal[] = [
  // Easy (Gur)
  { name: "דב", difficulty: Difficulty.EASY, found: false, hint: "שם פרטי, אך גם חיה גדולה שאוהבת דבש." },
  { name: "זאב", difficulty: Difficulty.EASY, found: false, hint: "שם משפחה נפוץ, חיה שדומה לכלב גדול." },
  { name: "יונה", difficulty: Difficulty.EASY, found: false, hint: "סמל השלום, מופיעה כשם פרטי." },
  { name: "אריה", difficulty: Difficulty.EASY, found: false, hint: "מלך החיות, מופיע כשם פרטי." },
  { name: "איילת", difficulty: Difficulty.EASY, found: false, hint: "שם נפוץ, קשורה לאייל השחר." },
  { name: "נשר", difficulty: Difficulty.EASY, found: false, hint: "מלך העופות, שם משפחה." },

  // Medium (Hunter)
  { name: "שחף", difficulty: Difficulty.MEDIUM, found: false, hint: "עוף ימי, שם של אולם." },
  { name: "דרור", difficulty: Difficulty.MEDIUM, found: false, hint: "ציפור קטנה, מילה נרדפת לחופש." },
  { name: "נמלה", difficulty: Difficulty.MEDIUM, found: false, hint: "חרק חרוץ, מסתתר בתוך 'לנמלה'." },
  { name: "צביה", difficulty: Difficulty.MEDIUM, found: false, hint: "נקבת הצבי, שם פרטי." },
  { name: "יעל", difficulty: Difficulty.MEDIUM, found: false, hint: "חיה עם קרניים, שם פרטי נפוץ." },

  // Hard (Expert)
  { name: "לביא", difficulty: Difficulty.HARD, found: false, hint: "שם נרדף לאריה." },
  { name: "ליש", difficulty: Difficulty.HARD, found: false, hint: "שם נרדף נוסף לאריה." },
  { name: "כפיר", difficulty: Difficulty.HARD, found: false, hint: "אריה צעיר." },
  { name: "בכר", difficulty: Difficulty.HARD, found: false, hint: "גמל צעיר." },
  { name: "פרס", difficulty: Difficulty.HARD, found: false, hint: "דורס לילה, אך גם משהו שמקבלים בתחרות." },
  { name: "עופרים", difficulty: Difficulty.HARD, found: false, hint: "צעירי האייל או הצבי." },
  { name: "חמור", difficulty: Difficulty.HARD, found: false, hint: "בהמת משא, כאן מתאר פנים רציניות." },

  // Very Hard (Zoologist)
  { name: "ערוד", difficulty: Difficulty.EXPERT, found: false, hint: "חמור בר נדיר." },
  { name: "עיר", difficulty: Difficulty.EXPERT, found: false, hint: "חמור צעיר מאוד (בן אתונות)." },
  { name: "כוס", difficulty: Difficulty.EXPERT, found: false, hint: "ציפור לילה קטנה, אך גם כלי שתייה." },
  { name: "תורים", difficulty: Difficulty.EXPERT, found: false, hint: "סוג של יונים, אך כאן אנשים שמחכים." },
  { name: "בונה", difficulty: Difficulty.EXPERT, found: false, hint: "מכרסם שבונה סכרים, כאן פועל בניין." },
];

export const GAME_LEVELS: Level[] = [
  {
    id: 1,
    title: "שלב 1: גן החיות",
    subtitle: "מצאו את שמות החיות המופיעים בסיפור בצורה ברורה",
    content: LEVEL_1_CONTENT,
    animals: LEVEL_1_ANIMALS
  },
  {
    id: 2,
    title: "שלב 2: במטבח",
    subtitle: "חפשו חיות שמסתתרות בתוך מילים אחרות",
    content: LEVEL_2_CONTENT,
    animals: LEVEL_2_ANIMALS
  },
  {
    id: 3,
    title: "שלב 3: בית הספר",
    subtitle: "שמות של אנשים שהם גם שמות של חיות",
    content: LEVEL_3_CONTENT,
    animals: LEVEL_3_ANIMALS
  },
  {
    id: 4,
    title: "שלב 4: חדשות העסקים",
    subtitle: "שילוב של שמות, כינויים ומילים מסתתרות",
    content: LEVEL_4_REVISED_CONTENT,
    animals: LEVEL_4_REVISED_ANIMALS
  },
  {
    id: 5,
    title: "שלב 5: ההזמנה הגדולה",
    subtitle: "האתגר האולטימטיבי! כמות גדולה של חיות מכל הסוגים",
    content: LEVEL_5_CONTENT,
    animals: LEVEL_5_ANIMALS
  }
];

// Keep simpler exports for backward compatibility if needed, though we will update App.tsx
export const POSTER_CONTENT = LEVEL_5_CONTENT; // Default to hardest for fallback
export const INITIAL_ANIMALS = LEVEL_5_ANIMALS;

export const HINTS_CARDS = [
  { title: "משפחת האריות (שלב 5)", content: "חפשו 4 שמות שונים לאריה בטקסט (אריה, כפיר, לביא, ליש)." },
  { title: "מילים מסתתרות (שלב 2)", content: "בתוך 'מזלג' מסתתר דג, ובתוך 'אפרסק' מסתתר פר." },
  { title: "שמות כפולים (שלב 3)", content: "יעל, דרור ועופר הם שמות נפוצים לילדים, אבל אלו גם חיות!" },
  { title: "חמור הבר (שלב 5)", content: "חפשו את השם המקראי לחמור בר (רמז: נחל בנגב)." },
];