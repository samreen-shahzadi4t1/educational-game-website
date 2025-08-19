document.addEventListener("DOMContentLoaded", function() {
  // Sample quiz data for each subject and level.
  // Ensure that each level has at least the required number of questions:
  // Easy: 5 questions, Medium: 7 questions, Hard: 10 questions.
  const quizData = {
    Math: {
      Easy: [
        { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: "4" },
        { question: "What is the next number after 4?", options: ["5", "6", "7", "8"], answer: "5" },
        { question: "Count: 1, 2, __, 4. What number is missing?", options: ["2", "3", "4", "5"], answer: "3" },
        { question: "What is 5 - 2?", options: ["2", "3", "4", "5"], answer: "3" },
        { question: "What is 3 + 1?", options: ["3", "4", "5", "6"], answer: "4" }
      ],
      Medium: [
        { question: "What is 12 ÷ 4?", options: ["2", "3", "4", "6"], answer: "3" },
        { question: "What is 7 x 6?", options: ["42", "36", "48", "40"], answer: "42" },
        { question: "What number comes before 10?", options: ["8", "9", "10", "11"], answer: "9" },
        { question: "What is 9 - 3?", options: ["5", "6", "7", "8"], answer: "6" },
        { question: "What is 5 + 7?", options: ["10", "11", "12", "13"], answer: "12" },
        { question: "What is half of 14?", options: ["6", "7", "8", "9"], answer: "7" },
        { question: "What is 4 + 5?", options: ["8", "9", "10", "11"], answer: "9" }
      ],
      Hard: [
        { question: "What is 15 - 7?", options: ["7", "8", "9", "10"], answer: "8" },
        { question: "If you count by 2's starting from 2, what is the 5th number?", options: ["8", "10", "12", "14"], answer: "10" },
        { question: "What is 8 + 8?", options: ["14", "15", "16", "17"], answer: "16" },
        { question: "Count: 2, 4, 6, __, 10. What is the missing number?", options: ["7", "8", "9", "10"], answer: "8" },
        { question: "What is 12 + 5?", options: ["16", "17", "18", "19"], answer: "17" },
        { question: "What is 20 - 9?", options: ["10", "11", "12", "13"], answer: "11" },
        { question: "What is 6 x 3?", options: ["16", "17", "18", "19"], answer: "18" },
        { question: "What is 24 ÷ 3?", options: ["7", "8", "9", "10"], answer: "8" },
        { question: "What is 5 x 5?", options: ["20", "22", "25", "30"], answer: "25" },
        { question: "What is the square of 4?", options: ["12", "14", "16", "18"], answer: "16" }
      ]
    },
    Science: {
      Easy: [
        { question: "What planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: "Mars" },
        { question: "What is H2O commonly known as?", options: ["Water", "Oxygen", "Hydrogen", "Carbon Dioxide"], answer: "Water" },
        { question: "Which gas do plants need to grow?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Carbon Dioxide" },
        { question: "What do bees produce?", options: ["Milk", "Honey", "Water", "Silk"], answer: "Honey" },
        { question: "What is the center of our Solar System?", options: ["Earth", "Moon", "Sun", "Mars"], answer: "Sun" }
      ],
      Medium: [
        { question: "Which gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: "Carbon Dioxide" },
        { question: "What force keeps us on the ground?", options: ["Friction", "Magnetism", "Gravity", "Inertia"], answer: "Gravity" },
        { question: "What is the chemical symbol for oxygen?", options: ["O", "Ox", "Og", "O2"], answer: "O" },
        { question: "What part of the plant conducts photosynthesis?", options: ["Root", "Stem", "Leaf", "Flower"], answer: "Leaf" },
        { question: "What is H2O?", options: ["Oxygen", "Water", "Hydrogen", "Carbon"], answer: "Water" },
        { question: "What is the largest organ in the human body?", options: ["Heart", "Skin", "Liver", "Brain"], answer: "Skin" },
        { question: "What is the boiling point of water in Celsius?", options: ["90°C", "95°C", "100°C", "105°C"], answer: "100°C" }
      ],
      Hard: [
        { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Mitochondria", "Ribosome", "Cytoplasm"], answer: "Mitochondria" },
        { question: "What is the chemical symbol for gold?", options: ["Au", "Ag", "Gd", "Go"], answer: "Au" },
        { question: "Which planet is known for its rings?", options: ["Mars", "Saturn", "Jupiter", "Neptune"], answer: "Saturn" },
        { question: "What gas do plants primarily absorb?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"], answer: "Carbon Dioxide" },
        { question: "What is the process by which plants make food?", options: ["Respiration", "Photosynthesis", "Digestion", "Transpiration"], answer: "Photosynthesis" },
        { question: "What is the smallest unit of life?", options: ["Cell", "Atom", "Molecule", "Organ"], answer: "Cell" },
        { question: "What is the primary gas in the air?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Nitrogen" },
        { question: "Which vitamin is produced when a person is exposed to sunlight?", options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], answer: "Vitamin D" },
        { question: "What is the freezing point of water in Celsius?", options: ["0°C", "32°C", "100°C", "-10°C"], answer: "0°C" },
        { question: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"], answer: "300,000 km/s" }
      ]
    },
    GK: {
      Easy: [
        { question: "Who was the first President of the USA?", options: ["George Washington", "Abraham Lincoln", "John Adams", "Thomas Jefferson"], answer: "George Washington" },
        { question: "What is the largest ocean on Earth?", options: ["Indian", "Atlantic", "Pacific", "Arctic"], answer: "Pacific" },
        { question: "What is the capital of France?", options: ["Paris", "Berlin", "London", "Rome"], answer: "Paris" },
        { question: "Which continent is known as the 'Dark Continent'?", options: ["Asia", "Africa", "Europe", "Australia"], answer: "Africa" },
        { question: "What is the tallest mountain in the world?", options: ["K2", "Kangchenjunga", "Everest", "Lhotse"], answer: "Everest" }
      ],
      Medium: [
        { question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: "Nile" },
        { question: "Which country gifted the Statue of Liberty to the USA?", options: ["England", "France", "Germany", "Spain"], answer: "France" },
        { question: "What is the smallest continent by area?", options: ["Asia", "Australia", "Europe", "Antarctica"], answer: "Australia" },
        { question: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], answer: "7" },
        { question: "Which planet is known as the Morning Star?", options: ["Venus", "Mars", "Mercury", "Jupiter"], answer: "Venus" },
        { question: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"], answer: "William Shakespeare" },
        { question: "What is the largest desert in the world?", options: ["Sahara", "Gobi", "Arabian", "Kalahari"], answer: "Sahara" }
      ],
      Hard: [
        { question: "How many days are there in a leap year?", options: ["365", "366", "364", "367"], answer: "366" },
        { question: "What is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], answer: "Vatican City" },
        { question: "Which is the deepest ocean trench in the world?", options: ["Mariana Trench", "Tonga Trench", "Philippine Trench", "Kermadec Trench"], answer: "Mariana Trench" },
        { question: "What is the capital of Iceland?", options: ["Reykjavik", "Oslo", "Helsinki", "Copenhagen"], answer: "Reykjavik" },
        { question: "Who is known as the 'Father of Computers'?", options: ["Bill Gates", "Charles Babbage", "Alan Turing", "Steve Jobs"], answer: "Charles Babbage" },
        { question: "Which instrument measures atmospheric pressure?", options: ["Thermometer", "Barometer", "Hygrometer", "Anemometer"], answer: "Barometer" },
        { question: "What is the tallest building in the world?", options: ["Shanghai Tower", "Burj Khalifa", "One World Trade Center", "Taipei 101"], answer: "Burj Khalifa" },
        { question: "Which language has the most native speakers?", options: ["English", "Spanish", "Mandarin", "Hindi"], answer: "Mandarin" },
        { question: "What is the largest planet in our Solar System?", options: ["Earth", "Saturn", "Jupiter", "Mars"], answer: "Jupiter" },
        { question: "In which year did World War II end?", options: ["1944", "1945", "1946", "1947"], answer: "1945" }
      ]
    },
    English: {
      Easy: [
        { question: "What is the opposite of 'Happy'?", options: ["Sad", "Angry", "Excited", "Bored"], answer: "Sad" },
        { question: "What is a synonym of 'Big'?", options: ["Small", "Large", "Tiny", "Short"], answer: "Large" },
        { question: "What color is the sky on a clear day?", options: ["Blue", "Green", "Red", "Yellow"], answer: "Blue" },
        { question: "Which animal is known as man's best friend?", options: ["Cat", "Dog", "Bird", "Fish"], answer: "Dog" },
        { question: "What is 3 + 2?", options: ["4", "5", "6", "7"], answer: "5" }
      ],
      Medium: [
        { question: "What is the plural of 'Child'?", options: ["Children", "Childs", "Childes", "Kids"], answer: "Children" },
        { question: "What is the past tense of 'Run'?", options: ["Ran", "Running", "Runned", "Runs"], answer: "Ran" },
        { question: "What is the antonym of 'Strong'?", options: ["Weak", "Powerful", "Tall", "Brave"], answer: "Weak" },
        { question: "Choose the correct sentence.", options: ["He don't like apples.", "He doesn't like apples.", "He not like apples.", "He didn't likes apples."], answer: "He doesn't like apples." },
        { question: "What is a synonym of 'Quick'?", options: ["Fast", "Slow", "Lazy", "Calm"], answer: "Fast" },
        { question: "What do you call a person who writes?", options: ["Reader", "Writer", "Singer", "Dancer"], answer: "Writer" },
        { question: "What is the opposite of 'Hot'?", options: ["Cold", "Warm", "Cool", "Boiling"], answer: "Cold" }
      ],
      Hard: [
        { question: "What is the antonym of 'Intelligent'?", options: ["Smart", "Dumb", "Wise", "Clever"], answer: "Dumb" },
        { question: "Which sentence is grammatically correct?", options: ["I has a book.", "I have a book.", "I am having a book.", "I book have."], answer: "I have a book." },
        { question: "What is the past participle of 'Go'?", options: ["Gone", "Went", "Go", "Going"], answer: "Gone" },
        { question: "Which word means 'to move quickly'?", options: ["Stroll", "Sprint", "Amble", "Saunter"], answer: "Sprint" },
        { question: "What is the synonym of 'Beautiful'?", options: ["Ugly", "Attractive", "Plain", "Boring"], answer: "Attractive" },
        { question: "Which is the correct form of the verb in the sentence: 'She ___ to school every day'?", options: ["go", "goes", "going", "gone"], answer: "goes" },
        { question: "Identify the adverb in the sentence: 'He runs very fast.'", options: ["runs", "very", "fast", "He"], answer: "very" },
        { question: "What is the antonym of 'Complex'?", options: ["Simple", "Hard", "Intricate", "Difficult"], answer: "Simple" },
        { question: "Choose the correct sentence.", options: ["They is playing.", "They are playing.", "They playing.", "They be playing."], answer: "They are playing." },
        { question: "What is the plural form of 'Mouse'?", options: ["Mice", "Mouses", "Mouse", "Mices"], answer: "Mice" }
      ]
    },
    Computer: {
      Easy: [
        { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Power Unit", "Central Program Unit", "Control Processing Unit"], answer: "Central Processing Unit" },
        { question: "Which is the brain of a computer?", options: ["RAM", "Hard Drive", "CPU", "Motherboard"], answer: "CPU" },
        { question: "What is the full form of RAM?", options: ["Random Access Memory", "Read Access Memory", "Right Access Memory", "Random Assigned Memory"], answer: "Random Access Memory" },
        { question: "Which key is used to refresh a webpage?", options: ["F5", "F1", "Ctrl+R", "Shift+R"], answer: "F5" },
        { question: "Which device is an output device?", options: ["Mouse", "Keyboard", "Monitor", "RAM"], answer: "Monitor" }
      ],
      Medium: [
        { question: "What is the purpose of a motherboard?", options: ["Store data", "Power the computer", "Connect components", "Run applications"], answer: "Connect components" },
        { question: "What does GPU stand for?", options: ["Graphics Processing Unit", "General Processing Unit", "Graphic Performance Unit", "Graphics Power Unit"], answer: "Graphics Processing Unit" },
        { question: "Which component is used for long term storage?", options: ["RAM", "CPU", "Hard Drive", "Cache"], answer: "Hard Drive" },
        { question: "What is the binary number system based on?", options: ["2", "8", "10", "16"], answer: "2" },
        { question: "What does SSD stand for?", options: ["Solid State Drive", "Super Speed Drive", "Standard State Disk", "Solid State Disk"], answer: "Solid State Drive" },
        { question: "Which device is considered an input device?", options: ["Monitor", "Keyboard", "Printer", "Speaker"], answer: "Keyboard" },
        { question: "What is the primary purpose of an operating system?", options: ["Manage hardware", "Write programs", "Store data", "Display graphics"], answer: "Manage hardware" }
      ],
      Hard: [
        { question: "What is a commonly used programming language for web development?", options: ["Python", "JavaScript", "C++", "Java"], answer: "JavaScript" },
        { question: "What does HTTP stand for?", options: ["HyperText Transfer Protocol", "HighText Transfer Protocol", "HyperText Transmission Protocol", "HyperTransfer Text Protocol"], answer: "HyperText Transfer Protocol" },
        { question: "Which technology is used to style web pages?", options: ["HTML", "CSS", "JavaScript", "PHP"], answer: "CSS" },
        { question: "What does SQL stand for?", options: ["Structured Query Language", "Strong Question Language", "Structured Question Language", "Simple Query Language"], answer: "Structured Query Language" },
        { question: "Which of the following is a NoSQL database?", options: ["MySQL", "MongoDB", "PostgreSQL", "Oracle"], answer: "MongoDB" },
        { question: "What is the main purpose of a firewall?", options: ["Data storage", "Network security", "User interface", "Hardware control"], answer: "Network security" },
        { question: "What does API stand for?", options: ["Application Programming Interface", "Advanced Programming Interface", "Application Process Interface", "Applied Programming Interface"], answer: "Application Programming Interface" },
        { question: "Which company developed the Windows operating system?", options: ["Apple", "Google", "Microsoft", "IBM"], answer: "Microsoft" },
        { question: "Which protocol is used for secure communication over the internet?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], answer: "HTTPS" },
        { question: "What does BIOS stand for?", options: ["Basic Input Output System", "Binary Input Output System", "Basic Integrated Operating System", "Binary Integrated Operating System"], answer: "Basic Input Output System" }
      ]
    },
    Urdu: {
      Easy: [
        { question: "کتاب کو انگریزی میں کیا کہتے ہیں؟", options: ["Book", "Pen", "Chair", "Table"], answer: "Book" },
        { question: "اردو میں 'محبت' کا کیا مفہوم ہے؟", options: ["عشق", "نفرت", "دوستی", "خوف"], answer: "عشق" },
        { question: "اردو میں 'خوش' کے متضاد کیا ہے؟", options: ["اداس", "غمگین", "مسرور", "پرجوش"], answer: "اداس" },
        { question: "اردو میں 'بچہ' کو کیا کہتے ہیں؟", options: ["بچہ", "چھوٹا", "ننھا", "طفل"], answer: "بچہ" },
        { question: "اردو میں 'دوست' کا کیا مطلب ہے؟", options: ["دشمن", "ساتھی", "ہم وطن", "پرائے"], answer: "ساتھی" }
      ],
      Medium: [
        { question: "اردو کا پہلا شاعر کون تھا؟", options: ["میر تقی میر", "علامہ اقبال", "غالب", "امیر خسرو"], answer: "امیر خسرو" },
        { question: "اردو کس خط میں لکھی جاتی ہے؟", options: ["عربی", "رومن", "دیوناگری", "سریلیک"], answer: "عربی" },
        { question: "اردو میں 'خوبصورت' کے متبادل کیا ہیں؟", options: ["بدصورت", "جمیل", "نازک", "خاموش"], answer: "جمیل" },
        { question: "اردو کے کس شاعر کو 'شاعرِ عظیم' کہا جاتا ہے؟", options: ["میر تقی میر", "غالب", "احمد فراز", "فیض احمد فیض"], answer: "غالب" },
        { question: "اردو ادب کا آغاز کس دور سے ہوا؟", options: ["مدنی", "آغا", "جدید", "روایتی"], answer: "مدنی" },
        { question: "اردو میں 'علم' کا کیا مطلب ہے؟", options: ["جہالت", "دانش", "بے خبری", "تصور"], answer: "دانش" },
        { question: "اردو کے مشہور ناول 'آسمانوں کی بلندی' کے مصنف کون ہیں؟", options: ["محمود حسین", "عبدالحلیم آزاد", "فیض احمد فیض", "علامہ اقبال"], answer: "محمود حسین" }
      ],
      Hard: [
        { question: "اردو کے مشہور شاعر غالب کا اصل نام کیا تھا؟", options: ["مرزا غالب", "میر غالب", "حسن غالب", "عرفان غالب"], answer: "مرزا غالب" },
        { question: "اردو کی قومی زبان کیا ہے؟", options: ["اردو", "انگریزی", "پنجابی", "سندھی"], answer: "اردو" },
        { question: "اردو ادب میں 'اسد اللہ خان گجر' کس نام سے مشہور ہیں؟", options: ["اسد", "خان", "گجر", "ادیب"], answer: "اسد" },
        { question: "اردو میں 'زندگی' کا صحیح ترجمہ کیا ہے؟", options: ["موت", "حیات", "جیت", "لمحہ"], answer: "حیات" },
        { question: "اردو شاعری کا کس دور کو 'عروجِ شاعری' کہا جاتا ہے؟", options: ["مدنی", "آغا", "جدید", "روایتی"], answer: "روایتی" },
        { question: "اردو ادب میں 'گدازہ' کس نے لکھا؟", options: ["مرزا غالب", "احمد فراز", "نظمِ کلاسیک", "امیر خسرو"], answer: "احمد فراز" },
        { question: "اردو میں 'تعلیم' کے متبادل کیا ہو سکتے ہیں؟", options: ["علم", "دانش", "حکمت", "تمام"], answer: "تمام" },
        { question: "اردو کے کس شاعر کو 'شاعرِ انقلاب' کہا جاتا ہے؟", options: ["فیض احمد فیض", "احمد فراز", "علامہ اقبال", "میر تقی میر"], answer: "علامہ اقبال" },
        { question: "اردو ادب میں 'احمد ندیم قاسمی' کو کس نام سے جانا جاتا ہے؟", options: ["ندیم", "قاسمی", "احمد", "عظیم"], answer: "ندیم" },
        { question: "اردو میں 'خواب' کا صحیح معنی کیا ہے؟", options: ["چشم و دید", "تصور", "حقیقت", "افسانہ"], answer: "تصور" }
      ]
    },
    Islamiyat: {
      Easy: [
        { question: "قرآن کی پہلی سورۃ کون سی ہے؟", options: ["الفاتحہ", "البقرہ", "الاخلاص", "النصر"], answer: "الفاتحہ" },
        { question: "حضرت محمد ﷺ کی پیدائش کس شہر میں ہوئی؟", options: ["مدینہ", "مکہ", "کراچی", "اسلام آباد"], answer: "مکہ" },
        { question: "اسلام میں کتنی نمازیں فرض ہیں؟", options: ["3", "4", "5", "6"], answer: "5" },
        { question: "زکوة دینے کا بنیادی مقصد کیا ہے؟", options: ["مال میں اضافہ", "غربت دور کرنا", "تفریح", "سونے چاندی حاصل کرنا"], answer: "غربت دور کرنا" },
        { question: "اسلام میں روزہ رکھنے کا مقصد کیا ہے؟", options: ["صحت", "عبادت", "تفریح", "تعلیم"], answer: "عبادت" }
      ],
      Medium: [
        { question: "نماز کے ستون کتنے ہیں؟", options: ["3", "4", "5", "6"], answer: "5" },
        { question: "قرآن کا نزول کس مہینے میں ہوا؟", options: ["رمضان", "شوال", "محرم", "ذوالحجہ"], answer: "رمضان" },
        { question: "اسلام میں حج کا مقصد کیا ہے؟", options: ["سفر", "عبادت", "تفریح", "تجارت"], answer: "عبادت" },
        { question: "نماز پڑھنے کے لیے وضو کیوں ضروری ہے؟", options: ["صفائی", "روحانی تقویت", "کرم", "سماجی قبولیت"], answer: "صفائی" },
        { question: "اسلام میں صدقہ کا مقصد کیا ہے؟", options: ["مال میں اضافہ", "غریبوں کی مدد", "تفریح", "تعلیم"], answer: "غریبوں کی مدد" },
        { question: "قرآن مجید کس زبان میں نازل ہوا؟", options: ["عربی", "فارسی", "اردو", "انگریزی"], answer: "عربی" },
        { question: "اسلام میں روزے کا مقصد کیا ہے؟", options: ["صحت مند رہنا", "ایمان میں اضافہ", "تفریح", "تعلیم"], answer: "ایمان میں اضافہ" }
      ],
      Hard: [
        { question: "اسلام میں رمضان کیوں مقدس ہے؟", options: ["روزہ رکھنے کے لیے", "نماز پڑھنے کے لیے", "قرآن نزول ہونے کی وجہ سے", "عید منانے کے لیے"], answer: "قرآن نزول ہونے کی وجہ سے" },
        { question: "حج کے دوران کون سا رکن سب سے اہم سمجھا جاتا ہے؟", options: ["طواف", "سعی", "وقوف", "رمی"], answer: "طواف" },
        { question: "اسلام میں زکوة کا حساب کس پر ہوتا ہے؟", options: ["مال", "وقت", "علم", "طاقت"], answer: "مال" },
        { question: "اسلام میں جنت کا دروازہ کس نام سے جانا جاتا ہے؟", options: ["بستان", "نہج البلاغہ", "آفاق", "فتح"], answer: "فتح" },
        { question: "اسلام میں 'اسلام' کا مطلب کیا ہے؟", options: ["امن", "سچائی", "خدمت", "تقوی"], answer: "امن" },
        { question: "نماز میں قیام کا کیا مطلب ہے؟", options: ["بیٹھنا", "کھڑے ہونا", "لیٹنا", "دوڑنا"], answer: "کھڑے ہونا" },
        { question: "اسلام میں صبر کا کیا مفہوم ہے؟", options: ["انتظار", "تحمل", "قوت", "عمل"], answer: "تحمل" },
        { question: "اسلام میں نیکیوں کا اجر کس چیز پر مبنی ہے؟", options: ["وقت", "مال", "ایمان", "تعلیم"], answer: "ایمان" },
        { question: "اسلام میں 'توحید' کا کیا مطلب ہے؟", options: ["اکائی", "اکتائی", "تنہا", "یکتا"], answer: "یکتا" },
        { question: "اسلام میں 'شفقت' کا کیا مفہوم ہے؟", options: ["رحم", "قوت", "عزم", "خلوص"], answer: "رحم" }
      ]
    }
  };
  
  
  // Global variables for tracking quiz state
  let currentSubject = ""; // Set from URL query parameter
  let currentLevel = "";
  let currentQuestionIndex = 0;
  let score = 0;
  let timer;
  
  // Levels order and question count per level
  const levelsOrder = ["Easy", "Medium", "Hard"];
  const levelQuestionCount = {
    Easy: 5,
    Medium: 7,
    Hard: 10
  };
  
  // Get subject from URL parameter in quiz-game.html
  function getQueryParameter(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
  }
  currentSubject = getQueryParameter("subject") || "";
  
  // Display subject title on quiz-game.html
  const subjectTitleElem = document.getElementById("subject-title");
  if (subjectTitleElem) {
    subjectTitleElem.innerText = currentSubject + " Quiz";
  }
  
  // Attach event listeners for level selection buttons (present on quiz-game.html)
  document.querySelectorAll(".level-select").forEach(button => {
    button.addEventListener("click", () => {
      currentLevel = button.dataset.level;
      startQuiz();
    });
  });
  
  function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
  }
  
  function loadQuestion() {
    clearInterval(timer);
    const questions = quizData[currentSubject][currentLevel];
    // Check if current level is complete
    if (currentQuestionIndex >= levelQuestionCount[currentLevel]) {
      let currentLevelIndex = levelsOrder.indexOf(currentLevel);
      if (currentLevelIndex < levelsOrder.length - 1) {
        currentLevel = levelsOrder[currentLevelIndex + 1];
        currentQuestionIndex = 0;
        alert("Congratulations! Moving to the " + currentLevel + " level.");
        loadQuestion();
        return;
      } else {
        document.getElementById("quiz-container").innerHTML = `<h2>Quiz Finished! Your Score: ${score}</h2>`;
        return;
      }
    }
    
    const questionData = questions[currentQuestionIndex];
    const quizContainer = document.getElementById("quiz-container");
    quizContainer.style.display = "block";
    quizContainer.innerHTML = `
      <h3>${questionData.question}</h3>
      <div id="options"></div>
      <div id="timer">10</div>
    `;
    const optionsDiv = document.getElementById("options");
    questionData.options.forEach(option => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.innerText = option;
      btn.onclick = () => checkAnswer(btn, option);
      optionsDiv.appendChild(btn);
    });
    startTimer();
  }
  
  function startTimer() {
    let timeLeft = 10;
    const timerDisplay = document.getElementById("timer");
    timerDisplay.innerText = timeLeft;
    timer = setInterval(() => {
      timeLeft--;
      timerDisplay.innerText = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(timer);
        nextQuestion();
      }
    }, 1000);
  }
  
  function checkAnswer(button, selectedAnswer) {
    clearInterval(timer);
    const correctAnswer = quizData[currentSubject][currentLevel][currentQuestionIndex].answer;
    if (selectedAnswer === correctAnswer) {
      button.style.backgroundColor = "green";
      score++;
    } else {
      button.style.backgroundColor = "red";
    }
    setTimeout(nextQuestion, 1000);
  }
  
  function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
  }
});
