var FN_URL = 'https://kogrqukcucjhshwzslpp.supabase.co/functions/v1/submit-requirement';
var CFG = {
  types: {
    landing: { label: 'Landing page', base: 20000 },
    site: { label: 'Business website', base: 60000 },
    webapp: { label: 'Web app / dashboard', base: 150000 },
    app: { label: 'Mobile app', base: 250000 },
    design: { label: 'Design only', base: 40000 },
  },
  addons: {
    login: { label: 'Login and accounts', price: 15000 },
    admin: { label: 'Admin panel', price: 25000 },
    pay: { label: 'Online payments', price: 20000 },
    db: { label: 'Database and backend', price: 25000 },
    lang: { label: 'Multi-language', price: 12000 },
  },
  dl: {
    flex: { label: 'Flexible', mult: 1 },
    month: { label: 'Within a month', mult: 1 },
    two: { label: 'Within 2 weeks', mult: 1 },
    rush: { label: 'Under a week', mult: 1.25 },
  },
  tiers: [0.95, 0.9, 0.85],
};
var D = {
  welcome: [
    'Welcome to Acrux. I help you plan your website or app and share an instant estimate. What would you like us to build?',
    'Acrux mein khush aamdeed. Main aap ka website ya app plan karne aur foran estimate dene mein madad karta hoon. Aap kya banwana chahte hain?',
    'Acrux میں خوش آمدید۔ میں آپ کی ویب سائٹ یا ایپ کی منصوبہ بندی اور فوری تخمینے میں مدد کرتا ہوں۔ آپ کیا بنوانا چاہتے ہیں؟',
  ],
  askType: [
    'What would you like us to build?',
    'Aap kya banwana chahte hain?',
    'آپ کیا بنوانا چاہتے ہیں؟',
  ],
  priceGen: [
    'Pricing depends on the project type and its features. A few quick questions will give you an accurate estimate. What would you like to build?',
    'Qeemat project ki type aur features par depend karti hai. Chand sawalon se sahi estimate mil jayega. Aap kya banwana chahte hain?',
    'قیمت پروجیکٹ کی قسم اور خصوصیات پر منحصر ہے۔ چند سوالوں سے درست تخمینہ مل جائے گا۔ آپ کیا بنوانا چاہتے ہیں؟',
  ],
  priceHow: [
    "You'll get an estimate right after these quick questions.",
    'Chand sawalon ke baad aap ko foran estimate mil jayega.',
    'چند سوالوں کے بعد آپ کو فوراً تخمینہ مل جائے گا۔',
  ],
  askAddons: [
    'Noted: {0}. Which of these do you need? Select all that apply, then tap Continue.',
    'Theek hai: {0}. In mein se kya chahiye? Jo chahiye select karein, phir Continue dabayein.',
    'ٹھیک ہے: {0}۔ ان میں سے کیا چاہیے؟ جو چاہیے منتخب کریں، پھر Continue دبائیں۔',
  ],
  askDl: ['When do you need it delivered?', 'Aap ko yeh kab tak chahiye?', 'آپ کو یہ کب تک چاہیے؟'],
  quote: [
    "Based on what you've shared, your estimated investment is {0}.",
    'Jo aap ne bataya uske mutabiq aap ka andaza {0} banta hai.',
    'آپ کی بتائی گئی تفصیلات کے مطابق تخمینہ {0} بنتا ہے۔',
  ],
  rush: [
    'This includes a 25% priority-delivery charge.',
    'Isme 25% priority-delivery charge shamil hai.',
    'اس میں 25 فیصد فوری ڈیلیوری چارجز شامل ہیں۔',
  ],
  quoteAsk: [
    'Does this work for you?',
    'Kya yeh aap ke liye theek hai?',
    'کیا یہ آپ کے لیے مناسب ہے؟',
  ],
  offerNow: [
    'Our current offer is {0}. Does this work for you?',
    'Hamari maujooda offer {0} hai. Kya yeh aap ke liye theek hai?',
    'ہماری موجودہ پیشکش {0} ہے۔ کیا یہ آپ کے لیے مناسب ہے؟',
  ],
  r1: [
    'Thanks for being upfront about your budget. I can bring it down to {0}.',
    'Budget ke baare mein seedhi baat ka shukriya. Main isay {0} tak la sakta hoon.',
    'بجٹ کے بارے میں واضح بات کا شکریہ۔ میں اسے {0} تک لا سکتا ہوں۔',
  ],
  r2: [
    'Let me stretch further: {0}, provided we start with a 50% advance.',
    'Main thora aur kam kar deta hoon: {0}, is shart par ke kaam 50% advance se shuru ho.',
    'میں مزید کمی کر دیتا ہوں: {0}، اس شرط پر کہ کام 50 فیصد ایڈوانس سے شروع ہو۔',
  ],
  r3: [
    "This is our best and final offer: {0}. We can't go lower and still deliver the quality you expect.",
    'Yeh hamari best aur aakhri offer hai: {0}. Iske neeche hum aap ki umeed ke mutabiq quality nahi de sakte.',
    'یہ ہماری بہترین اور آخری پیشکش ہے: {0}۔ اس سے کم پر ہم مطلوبہ معیار برقرار نہیں رکھ سکتے۔',
  ],
  r4: [
    "I understand. I'll note your requirement and our owner will discuss the budget with you personally. Shall I prepare your summary?",
    'Samajh gaya. Main aap ki requirement note kar leta hoon, owner budget par khud aap se baat karenge. Kya main summary tayyar karoon?',
    'سمجھ گیا۔ میں آپ کی ضرورت نوٹ کر لیتا ہوں، مالک بجٹ پر خود آپ سے بات کریں گے۔ کیا میں خلاصہ تیار کروں؟',
  ],
  accepted: [
    "Excellent. We'll lock that in at {0}. May I have your name?",
    'Behtareen. Hum {0} par final karte hain. Aap ka naam kya hai?',
    'بہترین۔ ہم {0} پر طے کرتے ہیں۔ آپ کا نام کیا ہے؟',
  ],
  acceptOpen: [
    "Understood. We'll note {0} as the latest offer and our owner will discuss the budget with you. May I have your name?",
    'Samajh gaya. {0} ko latest offer note kar lete hain, owner budget par aap se baat karenge. Aap ka naam kya hai?',
    'سمجھ گیا۔ {0} کو تازہ پیشکش نوٹ کر لیتے ہیں، مالک بجٹ پر آپ سے بات کریں گے۔ آپ کا نام کیا ہے؟',
  ],
  ackPrice: ['Agreed at {0}.', '{0} par tay ho gaya.', '{0} پر طے ہو گیا۔'],
  askName: ['May I have your name?', 'Aap ka naam kya hai?', 'آپ کا نام کیا ہے؟'],
  askMethod: [
    'Thank you, {0}. How would you prefer us to reach you: WhatsApp or email?',
    'Shukriya, {0}. Aap se kis par rabta karein: WhatsApp ya email?',
    'شکریہ، {0}۔ آپ سے کس پر رابطہ کریں: واٹس ایپ یا ای میل؟',
  ],
  askWa: [
    'Select your country code and enter your WhatsApp number.',
    'Apna country code chunein aur WhatsApp number likhein.',
    'اپنا کنٹری کوڈ منتخب کریں اور واٹس ایپ نمبر لکھیں۔',
  ],
  askEmail: [
    'Please enter your email address.',
    'Apna email address likhein.',
    'اپنا ای میل ایڈریس لکھیں۔',
  ],
  badEmail: [
    "That email doesn't look right. Please use the format name@example.com.",
    'Yeh email durust nahi lag raha. Format name@example.com jaisa hona chahiye.',
    'یہ ای میل درست نہیں لگ رہی۔ فارمیٹ name@example.com جیسا ہونا چاہیے۔',
  ],
  badPhone: [
    "That doesn't look like a valid {0} number.",
    'Yeh {0} ka durust number nahi lag raha.',
    'یہ {0} کا درست نمبر نہیں لگ رہا۔',
  ],
  useForm: [
    'Please enter your number in the field below so it is in the right format.',
    'Number neeche diye gaye field mein likhein taake sahi format mein ho.',
    'نمبر نیچے دیے گئے خانے میں لکھیں تاکہ درست فارمیٹ میں ہو۔',
  ],
  unkQuote: [
    "Sorry, I didn't follow that. You can accept the current offer, or tell me your budget as a number, for example 50k.",
    'Maaf kijiye, samajh nahi aaya. Aap maujooda offer accept kar sakte hain, ya apna budget number mein bata dein, jaise 50k.',
    'معذرت، سمجھ نہیں آیا۔ آپ موجودہ پیشکش قبول کر سکتے ہیں، یا اپنا بجٹ عدد میں بتا دیں، جیسے 50k۔',
  ],
  r5: [
    'Noted. Our owner will keep your budget in mind when reaching out to you. Shall I prepare your summary?',
    'Note kar liya. Owner rabta karte waqt aap ka budget zehen mein rakhenge. Kya main summary tayyar karoon?',
    'نوٹ کر لیا۔ مالک رابطہ کرتے وقت آپ کا بجٹ ذہن میں رکھیں گے۔ کیا میں خلاصہ تیار کروں؟',
  ],
  summary: [
    'Here is your project summary. Please review and confirm.',
    'Yeh aap ke project ka summary hai. Dekh kar confirm karein.',
    'یہ آپ کے پروجیکٹ کا خلاصہ ہے۔ دیکھ کر تصدیق کریں۔',
  ],
  sent: [
    "Your requirements have been sent to our team. We'll be in touch shortly, {0}.",
    'Aap ki requirements humari team ko bhej di gayi hain. Hum jald rabta karenge, {0}.',
    'آپ کی ضروریات ہماری ٹیم کو بھیج دی گئی ہیں۔ ہم جلد رابطہ کریں گے، {0}۔',
  ],
  sendFail: [
    "We couldn't send your requirements. Please check your connection and tap Try again.",
    'Aap ki requirements nahi ja saki. Internet check karein aur Try again dabayein.',
    'آپ کی ضروریات نہیں بھیجی جا سکیں۔ انٹرنیٹ چیک کریں اور Try again دبائیں۔',
  ],
  editAsk: ['What would you like to change?', 'Kya badalna hai?', 'کیا تبدیل کرنا ہے؟'],
  done: [
    'Your requirements are already with our team. You can start a new request anytime.',
    'Aap ki requirements pehle se humari team ke paas hain. Aap kabhi bhi nayi request shuru kar sakte hain.',
    'آپ کی ضروریات پہلے ہی ہماری ٹیم کے پاس ہیں۔ آپ کبھی بھی نئی درخواست شروع کر سکتے ہیں۔',
  ],
  eta: [
    'Typical timelines: landing page 3–5 days, business website 1–2 weeks, web app 3–6 weeks, mobile app 4–8 weeks. Exact timing depends on scope.',
    'Aam tor par: landing page 3–5 din, business website 1–2 hafte, web app 3–6 hafte, mobile app 4–8 hafte. Asal waqt scope par depend karta hai.',
    'عام طور پر: لینڈنگ پیج 3–5 دن، بزنس ویب سائٹ 1–2 ہفتے، ویب ایپ 3–6 ہفتے، موبائل ایپ 4–8 ہفتے۔ اصل وقت کام کی وسعت پر منحصر ہے۔',
  ],
  rev: [
    'Every project includes two rounds of revisions. Extra rounds can be arranged.',
    'Har project mein revisions ke do rounds shamil hain. Mazeed rounds alag se ho sakte hain.',
    'ہر پروجیکٹ میں ترمیم کے دو راؤنڈ شامل ہیں۔ مزید راؤنڈ الگ سے ممکن ہیں۔',
  ],
  host: [
    'We can set up hosting and your domain. Their yearly charges are separate and paid directly to the provider.',
    'Hosting aur domain hum set kar dete hain. Inke salana charges alag hain aur seedha provider ko diye jate hain.',
    'ہوسٹنگ اور ڈومین ہم سیٹ کر دیتے ہیں۔ ان کے سالانہ چارجز الگ ہیں اور براہِ راست فراہم کنندہ کو ادا ہوتے ہیں۔',
  ],
  payf: [
    'We start with a 50% advance and take the balance on delivery. Bank transfer, JazzCash and Easypaisa are accepted.',
    'Hum 50% advance se shuru karte hain, baqi delivery par. Bank transfer, JazzCash aur Easypaisa qabool hain.',
    'ہم 50 فیصد ایڈوانس سے آغاز کرتے ہیں اور باقی ڈیلیوری پر۔ بینک ٹرانسفر، جاز کیش اور ایزی پیسہ قبول ہیں۔',
  ],
  supp: [
    'You get 30 days of free bug fixes after delivery.',
    'Delivery ke baad 30 din tak bug fixes free hain.',
    'ڈیلیوری کے بعد 30 دن تک بگ فکس مفت ہیں۔',
  ],
  human: [
    'Of course. Share your requirements here and our owner will follow up with you personally.',
    'Zaroor. Apni requirements yahan share karein, owner khud aap se rabta karenge.',
    'ضرور۔ اپنی ضروریات یہاں شیئر کریں، مالک خود آپ سے رابطہ کریں گے۔',
  ],
  who: [
    "I'm the Acrux assistant. I take your project requirements and prepare an estimate for our team.",
    'Main Acrux assistant hoon. Aap ki project requirements leta hoon aur team ke liye estimate tayyar karta hoon.',
    'میں Acrux اسسٹنٹ ہوں۔ آپ کی پروجیکٹ ضروریات لیتا ہوں اور ٹیم کے لیے تخمینہ تیار کرتا ہوں۔',
  ],
  oos: [
    'I can only help with your website or app project here: requirements, estimates and next steps.',
    'Main yahan sirf aap ke website ya app project mein madad kar sakta hoon: requirements, estimate aur agle qadam.',
    'میں یہاں صرف آپ کے ویب سائٹ یا ایپ پروجیکٹ میں مدد کر سکتا ہوں: ضروریات، تخمینہ اور اگلے اقدامات۔',
  ],
  unk: [
    "Sorry, I didn't quite catch that.",
    'Maaf kijiye, yeh samajh nahi aaya.',
    'معذرت، یہ سمجھ نہیں آیا۔',
  ],
  tplHelp: [
    'You can browse our templates or past work for a starting point.',
    'Aap hamare templates ya pichla kaam dekh kar starting point chun sakte hain.',
    'آپ ہمارے ٹیمپلیٹس یا پچھلا کام دیکھ کر آغاز چن سکتے ہیں۔',
  ],
};
