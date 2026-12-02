// Form definitions + validation rules for Saral Sahayak (works in browser and Node)
const LANGS = { en: { name: 'English', speech: 'en-IN' }, hi: { name: 'हिन्दी', speech: 'hi-IN' } };

const ERR = {
  required: { en: 'This answer is needed. Please fill it in.', hi: 'यह जानकारी ज़रूरी है। कृपया भरें।' },
  name: { en: 'Please write the name using letters only (at least 2 letters).', hi: 'कृपया नाम केवल अक्षरों में लिखें (कम से कम 2 अक्षर)।' },
  aadhaar: { en: 'Aadhaar must be exactly 12 digits and cannot start with 0 or 1.', hi: 'आधार ठीक 12 अंकों का होना चाहिए और 0 या 1 से शुरू नहीं हो सकता।' },
  mobile: { en: 'Mobile number must be 10 digits and start with 6, 7, 8 or 9.', hi: 'मोबाइल नंबर 10 अंकों का होना चाहिए और 6, 7, 8 या 9 से शुरू होना चाहिए।' },
  pin: { en: 'PIN code must be 6 digits.', hi: 'पिन कोड 6 अंकों का होना चाहिए।' },
  date: { en: 'Please choose a real date that is not in the future.', hi: 'कृपया सही तारीख चुनें, जो आने वाले समय की न हो।' },
  number: { en: 'Please enter a number in rupees, for example 120000.', hi: 'कृपया संख्या लिखें, जैसे 120000।' },
  address: { en: 'Please write a fuller address (house, street, village or town).', hi: 'कृपया पूरा पता लिखें (मकान, गली, गाँव या शहर)।' },
  choice: { en: 'Please pick one of the options.', hi: 'कृपया एक विकल्प चुनें।' },
};

const F = {
  name: { id: 'name', type: 'text', rule: 'name', label: { en: 'What is your full name?', hi: 'आपका पूरा नाम क्या है?' }, help: { en: 'Write it exactly as on your Aadhaar card.', hi: 'जैसा आधार कार्ड पर लिखा है, वैसा ही लिखें।' } },
  father: { id: 'father', type: 'text', rule: 'name', label: { en: "What is your father's or guardian's name?", hi: 'आपके पिता या अभिभावक का नाम क्या है?' }, help: { en: 'Full name, letters only.', hi: 'पूरा नाम, केवल अक्षरों में।' } },
  dob: { id: 'dob', type: 'date', rule: 'date', label: { en: 'What is your date of birth?', hi: 'आपकी जन्म तिथि क्या है?' }, help: { en: 'Choose the day, month and year.', hi: 'दिन, महीना और साल चुनें।' } },
  aadhaar: { id: 'aadhaar', type: 'digits', rule: 'aadhaar', label: { en: 'What is your Aadhaar number?', hi: 'आपका आधार नंबर क्या है?' }, help: { en: '12 digits. You can say the digits one by one.', hi: '12 अंक। आप अंक एक-एक करके बोल सकते हैं।' } },
  mobile: { id: 'mobile', type: 'digits', rule: 'mobile', label: { en: 'What is your mobile number?', hi: 'आपका मोबाइल नंबर क्या है?' }, help: { en: '10 digits. The office may call or send an SMS on this number.', hi: '10 अंक। कार्यालय इसी नंबर पर कॉल या SMS कर सकता है।' } },
  address: { id: 'address', type: 'text', rule: 'address', label: { en: 'What is your home address?', hi: 'आपका घर का पता क्या है?' }, help: { en: 'House number, street, village or town.', hi: 'मकान नंबर, गली, गाँव या शहर।' } },
  pin: { id: 'pin', type: 'digits', rule: 'pin', label: { en: 'What is your PIN code?', hi: 'आपका पिन कोड क्या है?' }, help: { en: '6 digits, printed on letters sent to your home.', hi: '6 अंक, जो आपके घर आने वाली चिट्ठियों पर छपा होता है।' } },
};

const DOCS = {
  income: {
    title: { en: 'Income Certificate', hi: 'आय प्रमाण पत्र' },
    fields: [F.name, F.father, F.dob, F.aadhaar, F.mobile, F.address, F.pin,
      { id: 'income', type: 'number', rule: 'number', label: { en: 'What is your family income in one year (rupees)?', hi: 'आपके परिवार की एक साल की आमदनी कितने रुपये है?' }, help: { en: 'Add up the income of everyone in the family. A rough honest figure is fine.', hi: 'परिवार के सभी लोगों की आमदनी जोड़ें। मोटा-मोटा सही आँकड़ा ठीक है।' } }],
    proofs: [{ en: 'Aadhaar card', hi: 'आधार कार्ड' }, { en: 'Ration card or address proof', hi: 'राशन कार्ड या पते का प्रमाण' }, { en: 'Salary slip or self-declaration of income', hi: 'वेतन पर्ची या आय का स्व-घोषणा पत्र' }],
  },
  birth: {
    title: { en: 'Birth Certificate', hi: 'जन्म प्रमाण पत्र' },
    fields: [{ ...F.name, label: { en: "What is the child's full name?", hi: 'बच्चे का पूरा नाम क्या है?' }, help: { en: 'Letters only.', hi: 'केवल अक्षरों में।' } },
      { ...F.dob, label: { en: "What is the child's date of birth?", hi: 'बच्चे की जन्म तिथि क्या है?' } },
      { id: 'gender', type: 'choice', rule: 'choice', options: [{ v: 'F', en: 'Girl', hi: 'लड़की' }, { v: 'M', en: 'Boy', hi: 'लड़का' }, { v: 'O', en: 'Other', hi: 'अन्य' }], label: { en: 'Is the child a girl or a boy?', hi: 'बच्चा लड़की है या लड़का?' }, help: { en: 'Pick one.', hi: 'एक चुनें।' } },
      { ...F.father, label: { en: "What is the father's name?", hi: 'पिता का नाम क्या है?' } },
      { id: 'mother', type: 'text', rule: 'name', label: { en: "What is the mother's name?", hi: 'माता का नाम क्या है?' }, help: { en: 'Full name, letters only.', hi: 'पूरा नाम, केवल अक्षरों में।' } },
      F.mobile, F.address, F.pin],
    proofs: [{ en: 'Hospital discharge or birth slip', hi: 'अस्पताल की छुट्टी पर्ची या जन्म पर्ची' }, { en: "Parents' Aadhaar cards", hi: 'माता-पिता के आधार कार्ड' }, { en: 'Address proof', hi: 'पते का प्रमाण' }],
  },
  residence: {
    title: { en: 'Residence Certificate', hi: 'निवास प्रमाण पत्र' },
    fields: [F.name, F.father, F.dob, F.aadhaar, F.mobile, F.address, F.pin,
      { id: 'years', type: 'number', rule: 'number', label: { en: 'For how many years have you lived at this address?', hi: 'आप इस पते पर कितने साल से रह रहे हैं?' }, help: { en: 'Write the number of years.', hi: 'सालों की संख्या लिखें।' } }],
    proofs: [{ en: 'Aadhaar card', hi: 'आधार कार्ड' }, { en: 'Electricity bill, rent agreement or ration card', hi: 'बिजली का बिल, किराया समझौता या राशन कार्ड' }],
  },
};

// Turn what the person said/typed into a clean value (NLP-lite: spoken digits, spaces, commas)
function normalize(f, raw) {
  raw = String(raw == null ? '' : raw).trim();
  if (f.type === 'digits') return raw.replace(/\D/g, '');
  if (f.type === 'number') return raw.replace(/[,\s]/g, '').replace(/[^\d]/g, '');
  return raw.replace(/\s+/g, ' ');
}

// Returns null if OK, or an ERR key
function check(f, value, today = new Date()) {
  if (value === '' || value == null) return 'required';
  switch (f.rule) {
    case 'name': return /^[A-Za-z\u0900-\u097F][A-Za-z\u0900-\u097F .'-]{1,59}$/.test(value) ? null : 'name';
    case 'aadhaar': return /^[2-9]\d{11}$/.test(value) ? null : 'aadhaar';
    case 'mobile': return /^[6-9]\d{9}$/.test(value) ? null : 'mobile';
    case 'pin': return /^[1-9]\d{5}$/.test(value) ? null : 'pin';
    case 'address': return value.length >= 10 ? null : 'address';
    case 'number': return /^\d{1,9}$/.test(value) && Number(value) > 0 ? null : 'number';
    case 'choice': return f.options.some(o => o.v === value) ? null : 'choice';
    case 'date': {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'date';
      const d = new Date(value + 'T00:00:00Z');
      if (isNaN(d) || d.toISOString().slice(0, 10) !== value) return 'date';
      return d <= today && d.getUTCFullYear() >= 1900 ? null : 'date';
    }
  }
  return null;
}

// What the office sees: completeness + verdict (a human officer always makes the final decision)
function summarize(doc, answers, proofs) {
  const rows = doc.fields.map(f => ({ id: f.id, err: check(f, answers[f.id]) }));
  const okFields = rows.filter(r => !r.err).length;
  const okProofs = doc.proofs.filter((_, i) => proofs[i]).length;
  const total = rows.length + doc.proofs.length;
  const pct = Math.round(((okFields + okProofs) / total) * 100);
  const ready = okFields === rows.length && okProofs === doc.proofs.length;
  return { rows, okFields, okProofs, pct, ready };
}

if (typeof module !== 'undefined') module.exports = { LANGS, ERR, DOCS, normalize, check, summarize };
