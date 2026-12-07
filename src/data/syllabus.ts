import type { ChapterMaterial, Language, LocalizedText } from '../types';

export function pickText(text: LocalizedText | undefined, lang: Language): string {
  if (!text) return '';
  return text[lang] || text.en;
}

export const SYLLABUS_CHAPTERS: ChapterMaterial[] = [
  {
    id: 'phy-11-kinematics',
    subject: 'Physics',
    subBranch: 'Mechanics',
    classLevel: '11',
    chapterNumber: 3,
    chapterKey: 'Motion in a Straight Line',
    title: {
      en: 'Motion in a Straight Line',
      mr: 'सरळ रेषेतील गती',
      hi: 'सरल रेखा में गति',
    },
    topics: [
      { en: 'Position, Path Length & Displacement', mr: 'स्थान, मार्ग लांबी आणि विस्थापन', hi: 'स्थिति, पथ लंबाई और विस्थापन' },
      { en: 'Instantaneous Velocity & Acceleration', mr: 'तात्कालिक वेग आणि त्वरण', hi: 'तात्क्षणिक वेग और त्वरण' },
      { en: 'Kinematic Equations & Free Fall', mr: 'गतीची समीकरणे आणि मुक्त पतन', hi: 'गतिकी समीकरण और मुक्त पतन' },
    ],
    weightageNote: {
      en: 'High yield · 2–3 questions typically in NEET-UG',
      mr: 'महत्त्वाचे · साधारणतः 2–3 प्रश्न',
      hi: 'उच्च भार · सामान्यतः 2–3 प्रश्न',
    },
    introduction: {
      en: 'Kinematics describes the motion of objects along a single axis without addressing the forces that cause it. Understanding graphs of position, velocity, and acceleration against time builds the foundation for mechanics.',
      mr: 'शुद्धगतीशास्त्र (Kinematics) वस्तूवरील बलांचा विचार न करता एका सरळ रेषेतील गतीचे वर्णन करते. स्थान-वेळ व वेग-वेळ आलेख यांत्रिकीचा पाया तयार करतात.',
      hi: 'गतिकी (Kinematics) बल का विचार किए बिना एक सरल रेखा में वस्तु की गति का वर्णन करती है। स्थिति-समय तथा वेग-समय ग्राफ़ यांत्रिकी की आधारशिला हैं।',
    },
    objectives: [
      { en: 'Distinguish scalar distance from vector displacement.', mr: 'अदिश अंतर आणि सदिश विस्थापन यातील फरक समजून घेणे.', hi: 'अदिश दूरी और सदिश विस्थापन में अंतर समझना।' },
      { en: 'Apply the three equations of uniformly accelerated motion.', mr: 'एकसमान त्वरित गतीची तीन समीकरणे वापरणे.', hi: 'एकसमान त्वरित गति के तीन समीकरणों का उपयोग करना।' },
      { en: 'Interpret slope and area under x-t and v-t graphs.', mr: 'x-t व v-t आलेखांचा उतार व क्षेत्रफळ काढणे.', hi: 'x-t और v-t ग्राफ़ की ढाल व क्षेत्रफल निकालना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Displacement vs Distance', mr: '1. विस्थापन विरुद्ध अंतर', hi: '1. विस्थापन बनाम दूरी' },
        body: {
          en: 'Distance is the total path length travelled and is always non-negative. Displacement is the shortest directed segment from initial to final position (Δx = x₂ − x₁), so |displacement| ≤ distance.',
          mr: 'अंतर म्हणजे कापलेल्या मार्गाची एकूण लांबी जी नेहमी धन किंवा शून्य असते. विस्थापन म्हणजे आरंभ व अंतिम स्थानामधील सर्वात कमी सदिश अंतर (Δx = x₂ − x₁). नेहमी |विस्थापन| ≤ अंतर.',
          hi: 'दूरी तय किए गए पथ की कुल लंबाई है जो सदैव धनात्मक या शून्य होती है। विस्थापन प्रारंभिक से अंतिम स्थिति के बीच न्यूनतम सदिश दूरी (Δx = x₂ − x₁) है। सदैव |विस्थापन| ≤ दूरी।',
        },
      },
      {
        heading: { en: '2. Graphical Analysis', mr: '2. आलेखीय विश्लेषण', hi: '2. ग्राफ़ीय विश्लेषण' },
        body: {
          en: 'The slope of a position-time (x-t) graph yields instantaneous velocity (dx/dt). The slope of a velocity-time (v-t) graph yields acceleration (dv/dt), while the signed area under the v-t curve gives displacement.',
          mr: 'स्थान-वेळ (x-t) आलेखाचा उतार तात्कालिक वेग (dx/dt) देतो. वेग-वेळ (v-t) आलेखाचा उतार त्वरण (dv/dt) देतो आणि आलेखाखालील क्षेत्रफळ विस्थापन दर्शवते.',
          hi: 'स्थिति-समय (x-t) ग्राफ़ की ढाल तात्क्षणिक वेग (dx/dt) देती है। वेग-समय (v-t) ग्राफ़ की ढाल त्वरण (dv/dt) और वक्र के नीचे का क्षेत्रफल विस्थापन बताता है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Stopping distance is proportional to u² for constant braking deceleration.', mr: 'स्थिर मंदनासाठी थांबण्याचे अंतर u² च्या समप्रमाणात असते.', hi: 'नियत मंदन के लिए रुकने की दूरी u² के समानुपाती होती है।' },
      { en: 'During vertical free fall (no air drag), time of ascent equals time of descent.', mr: 'हवेचा प्रतिकार नसल्यास वर जाण्याचा वेळ = खाली येण्याचा वेळ.', hi: 'वायु प्रतिरोध न होने पर ऊपर जाने का समय = नीचे आने का समय।' },
    ],
    definitions: [
      {
        term: { en: 'Instantaneous Velocity', mr: 'तात्कालिक वेग', hi: 'तात्क्षणिक वेग' },
        meaning: {
          en: 'The limiting value of average velocity as Δt approaches zero: v = dx/dt.',
          mr: 'Δt शून्याकडे जात असताना सरासरी वेगाची सीमांत किंमत: v = dx/dt.',
          hi: 'Δt के शून्य की ओर अग्रसर होने पर औसत वेग का सीमांत मान: v = dx/dt।',
        },
      },
      {
        term: { en: 'Uniform Acceleration', mr: 'एकसमान त्वरण', hi: 'एकसमान त्वरण' },
        meaning: {
          en: 'Velocity changes by equal amounts in equal intervals of time.',
          mr: 'समान कालावधीत वेगात होणारा समान बदल.',
          hi: 'समान समय अंतरालों में वेग में समान परिवर्तन।',
        },
      },
    ],
    formulas: [
      { label: { en: 'First Equation of Motion', mr: 'गतीचे पहिले समीकरण', hi: 'गति का प्रथम समीकरण' }, expression: 'v = u + a·t', unit: 'm/s' },
      { label: { en: 'Second Equation of Motion', mr: 'गतीचे दुसरे समीकरण', hi: 'गति का द्वितीय समीकरण' }, expression: 's = u·t + ½·a·t²', unit: 'm' },
      { label: { en: 'Third Equation of Motion', mr: 'गतीचे तिसरे समीकरण', hi: 'गति का तृतीय समीकरण' }, expression: 'v² = u² + 2·a·s', unit: 'm²/s²' },
      { label: { en: 'Distance in nth second', mr: 'n व्या सेकंदातील अंतर', hi: 'n वें सेकंड में दूरी' }, expression: 'sₙ = u + (a/2)(2n − 1)', unit: 'm' },
    ],
    quickRevision: [
      { en: 'Average speed for two equal distances at v₁ and v₂ is 2v₁v₂ / (v₁ + v₂).', mr: 'दोन समान अंतरांसाठी सरासरी चाल = 2v₁v₂ / (v₁ + v₂).', hi: 'दो समान दूरियों के लिए औसत चाल = 2v₁v₂ / (v₁ + v₂)।' },
      { en: 'Galileo’s Law of Odd Numbers: ratios of distances in successive equal intervals from rest are 1 : 3 : 5 : 7.', mr: 'गॅलिलिओचा विषम संख्या नियम: विश्रांतीपासून मुक्त पतनात अंतराचे गुणोत्तर 1 : 3 : 5 : 7.', hi: 'गैलीलियो का विषम संख्या नियम: विराम से मुक्त पतन में दूरियों का अनुपात 1 : 3 : 5 : 7।' },
    ],
    solvedExample: {
      problem: {
        en: 'A ball is thrown vertically upward with u = 20 m/s. Find maximum height attained (g = 10 m/s²).',
        mr: 'एक चेंडू u = 20 m/s वेगाने सरळ वर फेकला. कमाल उंची काढा (g = 10 m/s²).',
        hi: 'एक गेंद u = 20 m/s वेग से ऊर्ध्वाधर ऊपर फेंकी जाती है। अधिकतम ऊँचाई ज्ञात करें (g = 10 m/s²)।',
      },
      solution: {
        en: 'At highest point v = 0. Using v² = u² − 2gH → 0 = (20)² − 2(10)H → H = 400 / 20 = 20 m.',
        mr: 'सर्वोच्च बिंदूवर v = 0. v² = u² − 2gH वापरून → 0 = 400 − 20H → H = 20 m.',
        hi: 'उच्चतम बिंदु पर v = 0। v² = u² − 2gH से → 0 = 400 − 20H → H = 20 m।',
      },
      answer: 'H = 20 m',
    },
    diagramType: 'kinematics',
  },
  {
    id: 'phy-12-current',
    subject: 'Physics',
    subBranch: 'Electrodynamics',
    classLevel: '12',
    chapterNumber: 3,
    chapterKey: 'Current Electricity',
    title: {
      en: 'Current Electricity',
      mr: 'विद्युतधारा',
      hi: 'विद्युत धारा',
    },
    topics: [
      { en: 'Ohm’s Law & Drift Velocity', mr: 'ओहमचा नियम आणि अपवाह वेग', hi: 'ओम का नियम और अपवाह वेग' },
      { en: 'Kirchhoff’s Laws & Wheatstone Bridge', mr: 'किरचॉफचे नियम आणि व्हीटस्टोन सेतू', hi: 'किरचॉफ़ के नियम और व्हीटस्टोन सेतु' },
      { en: 'Cells, EMF & Internal Resistance', mr: 'विद्युत घट, EMF आणि अंतर्गत रोध', hi: 'सेल, विद्युत वाहक बल और आंतरिक प्रतिरोध' },
    ],
    weightageNote: {
      en: 'Very high yield · 3–4 questions typically in NEET-UG',
      mr: 'अतिशय महत्त्वाचे · साधारणतः 3–4 प्रश्न',
      hi: 'अत्यधिक महत्वपूर्ण · सामान्यतः 3–4 प्रश्न',
    },
    introduction: {
      en: 'Current Electricity analyzes steady electric charge flow in conductors, microscopic drift velocity of electrons, resistive networks, and practical cells with internal resistance.',
      mr: 'विद्युतधारा या प्रकरणात वाहकांमधील स्थिर विद्युत प्रभाराचा प्रवाह, इलेक्ट्रॉनचा अपवाह वेग, रोध जाळे आणि विद्युत घटांचे विश्लेषण केले जाते.',
      hi: 'विद्युत धारा अध्याय में चालकों में आवेश के सतत प्रवाह, इलेक्ट्रॉनों के अपवाह वेग, प्रतिरोध परिपथों और सेलों का अध्ययन किया जाता है।',
    },
    objectives: [
      { en: 'Relate electric current to electron drift velocity (I = n e A v_d).', mr: 'विद्युतधारा आणि अपवाह वेग यांचा संबंध (I = n e A v_d) प्रस्थापित करणे.', hi: 'विद्युत धारा और अपवाह वेग के संबंध (I = n e A v_d) को समझना।' },
      { en: 'Solve multi-loop circuits with Kirchhoff’s Junction & Loop Rules.', mr: 'किरचॉफच्या नियमांनी परिपथ सोडवणे.', hi: 'किरचॉफ़ के नियमों से परिपथ हल करना।' },
      { en: 'Determine balance condition of a Wheatstone bridge.', mr: 'व्हीटस्टोन सेतूची संतुलन अट काढणे.', hi: 'व्हीटस्टोन सेतु की संतुलन शर्त ज्ञात करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Drift Velocity & Resistivity', mr: '1. अपवाह वेग व रोधकता', hi: '1. अपवाह वेग और प्रतिरोधकता' },
        body: {
          en: 'Under an electric field E, free electrons acquire a tiny average velocity v_d = (eEτ)/m opposite to E, where τ is average relaxation time. Resistivity ρ = m / (n e² τ) increases with temperature in metals as τ drops.',
          mr: 'विद्युत क्षेत्र E मध्ये मुक्त इलेक्ट्रॉन्सना E च्या विरुद्ध दिशेने v_d = (eEτ)/m इतका अपवाह वेग मिळतो. धातूंमध्ये तापमान वाढल्यास τ कमी होते म्हणून रोधकता ρ वाढते.',
          hi: 'विद्युत क्षेत्र E में मुक्त इलेक्ट्रॉन E की विपरीत दिशा में v_d = (eEτ)/m अपवाह वेग प्राप्त करते हैं। धातुओं में ताप बढ़ने पर τ घटता है जिससे प्रतिरोधकता ρ बढ़ती है।',
        },
      },
      {
        heading: { en: '2. Kirchhoff’s Laws', mr: '2. किरचॉफचे नियम', hi: '2. किरचॉफ़ के नियम' },
        body: {
          en: 'KCL (Junction Rule) follows conservation of electric charge: ΣI = 0. KVL (Loop Rule) follows conservation of energy: ΣΔV = 0 around any closed loop.',
          mr: 'KCL (संधी नियम) विद्युत प्रभार संवर्धनावर (ΣI = 0) आणि KVL (बंद मार्ग नियम) ऊर्जा संवर्धनावर (ΣΔV = 0) आधारित आहे.',
          hi: 'KCL (संधि नियम) आवेश संरक्षण (ΣI = 0) तथा KVL (पाश नियम) ऊर्जा संरक्षण (ΣΔV = 0) पर आधारित है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'When a wire is stretched to n times its length at constant volume, resistance becomes n²R.', mr: 'स्थिर घनफळाने तार n पट ताणल्यास तिचा रोध n²R होतो.', hi: 'नियत आयतन पर तार को n गुना खींचने पर प्रतिरोध n²R हो जाता है।' },
      { en: 'In a balanced Wheatstone bridge (R₁/R₂ = R₃/R₄), no current flows through the galvanometer.', mr: 'संतुलित व्हीटस्टोन सेतूत (R₁/R₂ = R₃/R₄) गॅल्व्हॅनोमीटरमधून धारा वाहत नाही.', hi: 'संतुलित व्हीटस्टोन सेतु (R₁/R₂ = R₃/R₄) में गैल्वेनोमीटर से कोई धारा नहीं बहती।' },
    ],
    definitions: [
      {
        term: { en: 'Mobility (μ)', mr: 'गतिशीलता (μ)', hi: 'गतिशीलता (μ)' },
        meaning: {
          en: 'Magnitude of drift velocity per unit electric field: μ = |v_d| / E = eτ/m.',
          mr: 'प्रति एकक विद्युत क्षेत्रामागील अपवाह वेग: μ = |v_d| / E = eτ/m.',
          hi: 'प्रति एकांक विद्युत क्षेत्र अपवाह वेग का परिमाण: μ = |v_d| / E = eτ/m।',
        },
      },
    ],
    formulas: [
      { label: { en: 'Ohm’s Law', mr: 'ओहमचा नियम', hi: 'ओम का नियम' }, expression: 'V = I · R', unit: 'V' },
      { label: { en: 'Current & Drift Velocity', mr: 'धारा व अपवाह वेग', hi: 'धारा व अपवाह वेग' }, expression: 'I = n · e · A · v_d', unit: 'A' },
      { label: { en: 'Electrical Power', mr: 'विद्युत शक्ती', hi: 'विद्युत शक्ति' }, expression: 'P = V·I = I²R = V²/R', unit: 'W' },
      { label: { en: 'Terminal Voltage (Discharging)', mr: 'टर्मिनल व्होल्टेज', hi: 'टर्मिनल विभवांतर' }, expression: 'V = ε − I · r', unit: 'V' },
    ],
    quickRevision: [
      { en: 'Semiconductors have a negative temperature coefficient of resistivity (α < 0).', mr: 'अर्धवाहकांचा रोधकता तापमान गुणांक ऋण (α < 0) असतो.', hi: 'अर्धचालकों का प्रतिरोधकता ताप गुणांक ऋणात्मक (α < 0) होता है।' },
      { en: 'Maximum power transfer occurs when external resistance R equals internal resistance r.', mr: 'जेव्हा बाह्य रोध R = अंतर्गत रोध r तेव्हा कमाल शक्ती हस्तांतरित होते.', hi: 'जब बाह्य प्रतिरोध R = आंतरिक प्रतिरोध r हो, तब अधिकतम शक्ति स्थानांतरित होती है।' },
    ],
    solvedExample: {
      problem: {
        en: 'A 12 V battery with internal resistance 1 Ω feeds an external resistor of 5 Ω. Find terminal voltage.',
        mr: '12 V व 1 Ω अंतर्गत रोध असलेली बॅटरी 5 Ω बाह्य रोधाला जोडली आहे. टर्मिनल व्होल्टेज काढा.',
        hi: '12 V और 1 Ω आंतरिक प्रतिरोध की बैटरी 5 Ω बाह्य प्रतिरोध से जुड़ी है। टर्मिनल वोल्टेज निकालें।',
      },
      solution: {
        en: 'Current I = ε / (R + r) = 12 / (5 + 1) = 2 A. Terminal voltage V = ε − Ir = 12 − 2(1) = 10 V.',
        mr: 'विद्युतधारा I = 12 / (5 + 1) = 2 A. टर्मिनल व्होल्टेज V = 12 − 2(1) = 10 V.',
        hi: 'धारा I = 12 / (5 + 1) = 2 A। टर्मिनल वोल्टेज V = 12 − 2(1) = 10 V।',
      },
      answer: 'V = 10 V',
    },
    diagramType: 'circuit',
  },
  {
    id: 'chem-11-atomic',
    subject: 'Chemistry',
    subBranch: 'Physical Chemistry',
    classLevel: '11',
    chapterNumber: 2,
    chapterKey: 'Structure of Atom',
    title: {
      en: 'Structure of Atom',
      mr: 'अणूची रचना',
      hi: 'परमाणु की संरचना',
    },
    topics: [
      { en: 'Bohr’s Model for Hydrogen Atom', mr: 'बोह्रचे हायड्रोजन अणू मॉडेल', hi: 'हाइड्रोजन परमाणु के लिए बोह्र मॉडल' },
      { en: 'de Broglie Wavelength & Heisenberg Principle', mr: 'डी ब्रॉग्ली तरंगलांबी आणि हायझेनबर्ग तत्त्व', hi: 'डी ब्रॉग्ली तरंगदैर्घ्य और हाइज़ेनबर्ग सिद्धांत' },
      { en: 'Quantum Numbers & Orbital Shapes', mr: 'क्वांटम संख्या आणि कक्षांचे आकार', hi: 'क्वांटम संख्याएँ और कक्षकों के आकार' },
    ],
    weightageNote: {
      en: 'Core Physical Chemistry · 2–3 questions typically',
      mr: 'मूलभूत भौतिक रसायनशास्त्र · 2–3 प्रश्न',
      hi: 'मुख्य भौतिक रसायन · 2–3 प्रश्न',
    },
    introduction: {
      en: 'This chapter traces atomic theory from Bohr’s quantized orbits to the quantum mechanical wave model, quantum numbers, and electronic configuration rules.',
      mr: 'या प्रकरणात बोह्रच्या क्वांटाइज्ड कक्षांपासून क्वांटम यांत्रिकी मॉडेल, क्वांटम संख्या आणि इलेक्ट्रॉन संरूपणाचे नियम स्पष्ट केले आहेत.',
      hi: 'इस अध्याय में बोह्र की क्वांटीकृत कक्षाओं से लेकर क्वांटम यांत्रिकी मॉडल, क्वांटम संख्याओं और इलेक्ट्रॉनिक विन्यास नियमों का अध्ययन है।',
    },
    objectives: [
      { en: 'Compute radius, velocity, and energy of single-electron species.', mr: 'एक-इलेक्ट्रॉन अणूंची त्रिज्या, वेग व ऊर्जा मोजणे.', hi: 'एक-इलेक्ट्रॉन प्रजातियों की त्रिज्या, वेग और ऊर्जा निकालना।' },
      { en: 'Apply Aufbau principle, Pauli exclusion, and Hund’s rule.', mr: 'ऑफबाऊ, पॉली आणि हुंडचे नियम वापरणे.', hi: 'ऑफबाऊ, पाउली अपवर्जन तथा हुंड के नियम लागू करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Bohr’s Quantization', mr: '1. बोह्रचे क्वांटायझेशन', hi: '1. बोह्र का क्वांटीकरण' },
        body: {
          en: 'Angular momentum of an electron in a stationary orbit is quantized: mvr = n(h / 2π). Radiation is emitted or absorbed only during transitions between allowed energy levels.',
          mr: 'स्थिर कक्षेतील इलेक्ट्रॉनचा कोनीय संवेग क्वांटाइज्ड असतो: mvr = n(h / 2π). एका ऊर्जा पातळीवरून दुसऱ्या पातळीवर जातानाच प्रारण उत्सर्जित किंवा शोषले जाते.',
          hi: 'स्थायी कक्षा में इलेक्ट्रॉन का कोणीय संवेग क्वांटीकृत होता है: mvr = n(h / 2π)। ऊर्जा स्तरों के संक्रमण के समय ही विकिरण उत्सर्जित या अवशोषित होता है।',
        },
      },
      {
        heading: { en: '2. Radial & Angular Nodes', mr: '2. त्रिज्यीय व कोनीय नोड्स', hi: '2. त्रिज्यीय व कोणीय नोड' },
        body: {
          en: 'For any orbital (n, l): Angular nodes = l, Radial (spherical) nodes = n − l − 1, and Total nodes = n − 1.',
          mr: 'कोणत्याही कक्षेसाठी (n, l): कोनीय नोड्स = l, त्रिज्यीय नोड्स = n − l − 1, आणि एकूण नोड्स = n − 1.',
          hi: 'किसी भी कक्षक (n, l) के लिए: कोणीय नोड = l, त्रिज्यीय नोड = n − l − 1, तथा कुल नोड = n − 1।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Half-filled (d⁵) and fully-filled (d¹⁰) subshells gain extra stability via symmetry and exchange energy (e.g., Cr, Cu).', mr: 'अर्ध-भरलेल्या (d⁵) व पूर्ण-भरलेल्या (d¹⁰) उपकक्षांना अतिरिक्त स्थैर्य मिळते (उदा. Cr, Cu).', hi: 'अर्ध-पूरित (d⁵) व पूर्ण-पूरित (d¹⁰) उपकोश सममिति और विनिमय ऊर्जा के कारण अधिक स्थायी होते हैं (जैसे Cr, Cu)।' },
    ],
    definitions: [
      {
        term: { en: 'Pauli Exclusion Principle', mr: 'पॉलीचे अपवर्जन तत्त्व', hi: 'पाउली का अपवर्जन सिद्धांत' },
        meaning: {
          en: 'No two electrons in an atom can have the same set of all four quantum numbers (n, l, m, s).',
          mr: 'एका अणूतील कोणत्याही दोन इलेक्ट्रॉनच्या चारही क्वांटम संख्या समान असू शकत नाहीत.',
          hi: 'किसी परमाणु में किन्हीं दो इलेक्ट्रॉनों की चारों क्वांटम संख्याएँ समान नहीं हो सकतीं।',
        },
      },
    ],
    formulas: [
      { label: { en: 'Bohr Orbit Radius', mr: 'बोह्र कक्षा त्रिज्या', hi: 'बोह्र कक्षा त्रिज्या' }, expression: 'rₙ = 0.529 × (n² / Z) Å', unit: 'Å' },
      { label: { en: 'Energy of nth Orbit', mr: 'n व्या कक्षेची ऊर्जा', hi: 'n वीं कक्षा की ऊर्जा' }, expression: 'Eₙ = −13.6 × (Z² / n²) eV', unit: 'eV' },
      { label: { en: 'de Broglie Wavelength', mr: 'डी ब्रॉग्ली तरंगलांबी', hi: 'डी ब्रॉग्ली तरंगदैर्घ्य' }, expression: 'λ = h / (m · v)', unit: 'm' },
      { label: { en: 'Heisenberg Uncertainty', mr: 'हायझेनबर्ग अनिश्चितता', hi: 'हाइज़ेनबर्ग अनिश्चितता' }, expression: 'Δx · Δp ≥ h / 4π', unit: 'J·s' },
    ],
    quickRevision: [
      { en: 'Lyman series lies in UV; Balmer in Visible; Paschen, Brackett, Pfund in IR.', mr: 'लायमन (UV), बाल्मर (दृश्य प्रकाश), पाश्चेन/ब्रॅकेट/फंड (IR).', hi: 'लाइमन (पराबैंगनी), बामर (दृश्य), पाश्चन/ब्रैकेट/फुंड (अवरक्त)।' },
    ],
    diagramType: 'bohr',
  },
  {
    id: 'chem-12-aldehydes',
    subject: 'Chemistry',
    subBranch: 'Organic Chemistry',
    classLevel: '12',
    chapterNumber: 8,
    chapterKey: 'Aldehydes, Ketones and Carboxylic Acids',
    title: {
      en: 'Aldehydes, Ketones & Carboxylic Acids',
      mr: 'अ‍ॅल्डिहाइड्स, कीटोन्स आणि कार्बोक्झिलिक आम्ले',
      hi: 'ऐल्डिहाइड, कीटोन एवं कार्बोक्सिलिक अम्ल',
    },
    topics: [
      { en: 'Nucleophilic Addition to Carbonyl Group', mr: 'कार्बोनिल गटावर केंद्रकस्नेही संयोग', hi: 'कार्बोनिल समूह पर नाभिकरागी योग' },
      { en: 'Aldol & Cannizzaro Reactions', mr: 'अ‍ॅल्डोल आणि कॅनिझारो अभिक्रिया', hi: 'ऐल्डोल और कैनिज़ारो अभिक्रियाएँ' },
      { en: 'Acidity of Carboxylic Acids', mr: 'कार्बोक्झिलिक आम्लांची आम्लता', hi: 'कार्बोक्सिलिक अम्लों की अम्लीयता' },
    ],
    weightageNote: {
      en: 'High-yield Organic · 3 questions typically',
      mr: 'महत्त्वाचे सेंद्रिय रसायन · 3 प्रश्न',
      hi: 'उच्च भार कार्बनिक · 3 प्रश्न',
    },
    introduction: {
      en: 'Carbonyl compounds contain a polar C=O double bond. Their reactivity depends on steric hindrance and electronic effects around the electrophilic carbonyl carbon.',
      mr: 'कार्बोनिल संयुगांमध्ये ध्रुवीय C=O दुहेरी बंध असतो. त्यांची क्रियाशीलता अवकाशीय अडथळा आणि इलेक्ट्रॉनिक परिणामांवर अवलंबून असते.',
      hi: 'कार्बोनिल यौगिकों में ध्रुवीय C=O द्वि-आबंध होता है। इनकी अभिक्रियाशीलता त्रिविम बाधा और इलेक्ट्रॉनिक प्रभावों पर निर्भर करती है।',
    },
    objectives: [
      { en: 'Compare reactivity of aldehydes vs ketones toward nucleophiles.', mr: 'अ‍ॅल्डिहाइड व कीटोनच्या क्रियाशीलतेची तुलना करणे.', hi: 'नाभिकरागियों के प्रति ऐल्डिहाइड व कीटोन की क्रियाशीलता की तुलना करना।' },
      { en: 'Distinguish aldehydes from ketones via Tollens’ and Fehling’s tests.', mr: 'टोलेन्स व फेलिंग चाचण्यांनी फरक ओळखणे.', hi: 'टोलेन व फेलिंग परीक्षण द्वारा अंतर पहचानना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Aldol vs Cannizzaro Reaction', mr: '1. अ‍ॅल्डोल विरुद्ध कॅनिझारो', hi: '1. ऐल्डोल बनाम कैनिज़ारो' },
        body: {
          en: 'Aldehydes/ketones having at least one α-hydrogen undergo Aldol condensation with dilute alkali. Aldehydes lacking α-hydrogen (e.g., HCHO, C₆H₅CHO) undergo Cannizzaro disproportionation with concentrated alkali.',
          mr: 'किमान एक α-हायड्रोजन असणारे अ‍ॅल्डिहाइड/कीटोन विरल अल्कलीसोबत अ‍ॅल्डोल अभिक्रिया देतात. α-हायड्रोजन नसणारे अ‍ॅल्डिहाइड (HCHO, C₆H₅CHO) संहत अल्कलीसोबत कॅनिझारो अभिक्रिया देतात.',
          hi: 'कम से कम एक α-हाइड्रोजन वाले ऐल्डिहाइड/कीटोन तनु क्षार के साथ ऐल्डोल संघनन देते हैं। α-हाइड्रोजन रहित ऐल्डिहाइड (HCHO, C₆H₅CHO) सांद्र क्षार के साथ कैनिज़ारो अभिक्रिया देते हैं।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Electron-withdrawing groups (−NO₂, −CF₃, −Cl) stabilize the carboxylate ion and increase acidity.', mr: 'इलेक्ट्रॉन-आकर्षक गट (−NO₂, −Cl) कार्बोक्झिलेट आयन स्थिर करून आम्लता वाढवतात.', hi: 'इलेक्ट्रॉन-अपकर्षी समूह (−NO₂, −Cl) कार्बोक्सिलेट आयन को स्थायी करके अम्लीयता बढ़ाते हैं।' },
    ],
    definitions: [
      {
        term: { en: 'Tollens’ Reagent', mr: 'टोलेन्स अभिकर्मक', hi: 'टोलेन अभिकर्मक' },
        meaning: {
          en: 'Ammoniacal silver nitrate [Ag(NH₃)₂]⁺; gives a silver mirror with aldehydes.',
          mr: 'अमोनियायुक्त सिल्व्हर नायट्रेट [Ag(NH₃)₂]⁺; अ‍ॅल्डिहाइडसोबत चंदेरी आरसा देते.',
          hi: 'अमोनियामय सिल्वर नाइट्रेट [Ag(NH₃)₂]⁺; ऐल्डिहाइड के साथ रजत दर्पण देता है।',
        },
      },
    ],
    formulas: [
      { label: { en: 'Rosenmund Reduction', mr: 'रोझेनमुंड क्षपण', hi: 'रोज़ेनमुंड अपचयन' }, expression: 'R–COCl + H₂ (Pd–BaSO₄) → R–CHO + HCl' },
      { label: { en: 'Clemmensen Reduction', mr: 'क्लेमेन्सन क्षपण', hi: 'क्लेमेन्सन अपचयन' }, expression: 'R₂C=O + Zn–Hg / conc. HCl → R₂CH₂' },
      { label: { en: 'Wolff–Kishner Reduction', mr: 'वुल्फ-किशनर क्षपण', hi: 'वोल्फ-किश्नर अपचयन' }, expression: 'R₂C=O + NH₂NH₂ / KOH, glycol → R₂CH₂' },
    ],
    quickRevision: [
      { en: 'Order of nucleophilic addition: HCHO > CH₃CHO > CH₃COCH₃.', mr: 'केंद्रकस्नेही संयोगाचा क्रम: HCHO > CH₃CHO > CH₃COCH₃.', hi: 'नाभिकरागी योग का क्रम: HCHO > CH₃CHO > CH₃COCH₃।' },
    ],
    diagramType: 'organic',
    isPremium: true,
  },
  {
    id: 'bio-11-cell',
    subject: 'Biology',
    subBranch: 'Botany',
    classLevel: '11',
    chapterNumber: 8,
    chapterKey: 'Cell: The Unit of Life',
    title: {
      en: 'Cell: The Unit of Life',
      mr: 'पेशी: जीवनाचा मूलभूत घटक',
      hi: 'कोशिका: जीवन की इकाई',
    },
    topics: [
      { en: 'Prokaryotic vs Eukaryotic Cells', mr: 'आदिकेंद्रकी आणि दृश्यकेंद्रकी पेशी', hi: 'प्रोकैरियोटिक और यूकैरियोटिक कोशिकाएँ' },
      { en: 'Endomembrane System (ER, Golgi, Lysosomes)', mr: 'अंतःपटल प्रणाली', hi: 'अंतःझिल्ली तंत्र' },
      { en: 'Mitochondria, Plastids & Ribosomes', mr: 'तंतुकणिका, लवक आणि रायबोझोम्स', hi: 'माइटोकॉन्ड्रिया, लवक और राइबोसोम' },
    ],
    weightageNote: {
      en: 'Essential NCERT line-based · 3–4 questions typically',
      mr: 'अतिशय महत्त्वाचे NCERT आधारित · 3–4 प्रश्न',
      hi: 'अत्यंत महत्वपूर्ण NCERT आधारित · 3–4 प्रश्न',
    },
    introduction: {
      en: 'All living organisms are composed of cells and products of cells. This chapter compares cellular ultrastructure, organelles, and membrane transport mechanisms.',
      mr: 'सर्व सजीव पेशी व पेशींच्या उत्पादनांपासून बनलेले असतात. या प्रकरणात पेशीअंगके आणि पटल वहन यांचा अभ्यास आहे.',
      hi: 'सभी जीव कोशिकाओं और कोशिका उत्पादों से बने होते हैं। इस अध्याय में कोशिकांगों और झिल्ली परिवहन का अध्ययन किया जाता है।',
    },
    objectives: [
      { en: 'Recall exact ribosome subunits in prokaryotes (70S) and eukaryotes (80S).', mr: '70S आणि 80S रायबोझोम उपघटक लक्षात ठेवणे.', hi: 'प्रोकैरियोट (70S) और यूकैरियोट (80S) राइबोसोम उपइकाइयाँ समझना।' },
      { en: 'Identify single, double, and non-membrane bound organelles.', mr: 'एकपटल, द्विपटील आणि पटलविरहित अंगके ओळखणे.', hi: 'एकल, दोहरी व झिल्ली-रहित कोशिकांगों की पहचान करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Fluid Mosaic Model (1972)', mr: '1. फ्लुइड मोझॅक मॉडेल (1972)', hi: '1. तरल मोज़ेक मॉडल (1972)' },
        body: {
          en: 'Proposed by Singer and Nicolson: the quasi-fluid nature of the phospholipid bilayer allows lateral movement of integral proteins within the overall bilayer.',
          mr: 'सिंगर व निकोल्सन यांनी मांडले: लिपिड द्विपटीलाच्या अर्ध-द्रव स्वरूपामुळे प्रथिनांची पार्श्व हालचाल शक्य होते.',
          hi: 'सिंगर व निकोलसन द्वारा प्रस्तावित: लिपिड की अर्ध-तरल प्रकृति द्विपरत के भीतर प्रोटीन की पार्श्व गति को संभव बनाती है।',
        },
      },
      {
        heading: { en: '2. Membrane-Bound Classification', mr: '2. पटलानुसार वर्गीकरण', hi: '2. झिल्ली के आधार पर वर्गीकरण' },
        body: {
          en: 'Double membrane: Nucleus, Mitochondria, Chloroplasts. Single membrane: ER, Golgi apparatus, Lysosomes, Vacuoles. Non-membranous: Ribosomes, Centrosome/Centrioles, Nucleolus.',
          mr: 'द्विपटील: केंद्रक, तंतुकणिका, हरितलवक. एकपटल: ER, गॉल्जी, लायसोझोम, रिक्तिका. पटलविरहित: रायबोझोम, तारककाय.',
          hi: 'दोहरी झिल्ली: केंद्रक, माइटोकॉन्ड्रिया, हरितलवक। एकल झिल्ली: ER, गॉल्जीकाय, लाइसोसोम, रसधानी। झिल्ली-रहित: राइबोसोम, तारककाय।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Mitochondria and chloroplasts are semi-autonomous: circular DNA + 70S ribosomes + divide by fission.', mr: 'तंतुकणिका व हरितलवक अर्ध-स्वायत्त अंगके आहेत (वर्तुळाकार DNA + 70S रायबोझोम).', hi: 'माइटोकॉन्ड्रिया और हरितलवक अर्ध-स्वायत्त हैं (वृत्ताकार DNA + 70S राइबोसोम)।' },
    ],
    definitions: [
      {
        term: { en: 'Omnis cellula-e cellula', mr: 'ओम्निस सेल्युला-इ सेल्युला', hi: 'ओम्निस सेल्युला-ई सेल्युला' },
        meaning: {
          en: 'Rudolf Virchow (1855): new cells arise only by division of pre-existing cells.',
          mr: 'रुडॉल्फ विरशॉ (1855): नवीन पेशी पूर्व-अस्तित्वात असलेल्या पेशींपासूनच निर्माण होतात.',
          hi: 'रुडोल्फ विरचॉ (1855): नई कोशिकाओं का निर्माण पूर्व-स्थित कोशिकाओं के विभाजन से होता है।',
        },
      },
    ],
    formulas: [
      { label: { en: 'Prokaryotic Ribosome', mr: 'आदिकेंद्रकी रायबोझोम', hi: 'प्रोकैरियोटिक राइबोसोम' }, expression: '70S = 50S + 30S' },
      { label: { en: 'Eukaryotic Cytoplasmic Ribosome', mr: 'दृश्यकेंद्रकी रायबोझोम', hi: 'यूकैरियोटिक राइबोसोम' }, expression: '80S = 60S + 40S' },
      { label: { en: 'Axoneme Microtubules (Cilia/Flagella)', mr: 'अ‍ॅक्सोनिम रचना', hi: 'अक्षसूत्र व्यवस्था' }, expression: '9 + 2 arrangement' },
    ],
    quickRevision: [
      { en: 'Human RBC membrane composition: ~52% protein and ~40% lipids.', mr: 'मानवी RBC पटल: ~52% प्रथिने आणि ~40% लिपिड्स.', hi: 'मानव RBC झिल्ली: ~52% प्रोटीन और ~40% लिपिड।' },
      { en: 'Golgi apparatus is the primary site for formation of glycoproteins and glycolipids.', mr: 'गॉल्जीकाय हे ग्लायकोप्रोटीन व ग्लायकोलिपिड निर्मितीचे मुख्य केंद्र आहे.', hi: 'गॉल्जीकाय ग्लाइकोप्रोटीन और ग्लाइकोलिपिड निर्माण का प्रमुख स्थल है।' },
    ],
    diagramType: 'cell',
  },
  {
    id: 'bio-12-genetics',
    subject: 'Biology',
    subBranch: 'Zoology / Genetics',
    classLevel: '12',
    chapterNumber: 5,
    chapterKey: 'Molecular Basis of Inheritance',
    title: {
      en: 'Molecular Basis of Inheritance',
      mr: 'आनुवंशिकतेचा रेण्वीय आधार',
      hi: 'वंशागति के आणविक आधार',
    },
    topics: [
      { en: 'DNA Double Helix & Packaging', mr: 'DNA दुहेरी सर्पिल व पॅकेजिंग', hi: 'DNA द्विकुंडली और पैकेजिंग' },
      { en: 'Replication, Transcription & Genetic Code', mr: 'प्रतिकृती, प्रतिलेखन व जनुकीय संकेत', hi: 'प्रतिकृति, अनुलेखन और आनुवंशिक कूट' },
      { en: 'Lac Operon & Human Genome Project', mr: 'लॅक ओपेरॉन आणि मानवी जीनोम प्रकल्प', hi: 'लैक ओपेरॉन और मानव जीनोम परियोजना' },
    ],
    weightageNote: {
      en: 'Highest yield in Biology · 5–7 questions typically',
      mr: 'जीवशास्त्रातील सर्वाधिक महत्त्वाचे · 5–7 प्रश्न',
      hi: 'जीव विज्ञान में सर्वाधिक महत्वपूर्ण · 5–7 प्रश्न',
    },
    introduction: {
      en: 'Nucleic acids (DNA and RNA) carry genetic information across generations. This chapter details Chargaff’s rules, semi-conservative DNA replication, central dogma, and operon regulation.',
      mr: 'न्यूक्लिक आम्ले (DNA व RNA) एका पिढीतून दुसऱ्या पिढीत आनुवंशिक माहिती वाहून नेतात. या प्रकरणात प्रतिकृती, प्रतिलेखन आणि लॅक ओपेरॉनचा सखोल अभ्यास आहे.',
      hi: 'न्यूक्लिक अम्ल (DNA और RNA) पीढ़ी-दर-पीढ़ी आनुवंशिक सूचना ले जाते हैं। इसमें प्रतिकृति, अनुलेखन, आनुवंशिक कूट और लैक ओपेरॉन का विस्तृत अध्ययन है।',
    },
    objectives: [
      { en: 'Apply Chargaff’s base-pairing ratios accurately.', mr: 'चारगॉफच्या नियमानुसार बेस प्रमाण काढणे.', hi: 'चारगाफ नियम से क्षार अनुपात निकालना।' },
      { en: 'Trace DNA → RNA → Protein steps and enzymes.', mr: 'सेंट्रल डॉग्मा टप्पे व विकरे समजून घेणे.', hi: 'सेंट्रल डोग्मा के चरण और एंजाइम समझना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Semi-Conservative Replication', mr: '1. अर्ध-संरक्षी प्रतिकृती', hi: '1. अर्ध-संरक्षी प्रतिकृति' },
        body: {
          en: 'Proven experimentally in E. coli by Meselson and Stahl (1958) using heavy nitrogen (¹⁵N) and CsCl density gradient centrifugation. DNA polymerase catalyses polymerization only in the 5′ → 3′ direction.',
          mr: 'मेसेलसन व स्टाल (1958) यांनी E. coli मध्ये ¹⁵N व CsCl अपकेंद्रण वापरून सिद्ध केले. DNA पॉलिमरेझ फक्त 5′ → 3′ दिशेने कार्य करते.',
          hi: 'मेसेल्सन और स्टाल (1958) ने E. coli में ¹⁵N तथा CsCl घनत्व प्रवणता अपकेंद्रण द्वारा सिद्ध किया। DNA पॉलिमरेज़ केवल 5′ → 3′ दिशा में बहुलकीकरण करता है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'AUG is the dual-function start codon coding for Methionine (Met). Stop codons: UAA, UAG, UGA.', mr: 'AUG हा प्रारंभ संकेत (मेथिओनिन) आहे. समाप्ती संकेत: UAA, UAG, UGA.', hi: 'AUG प्रारंभन प्रकूट (मीथियोनीन) है। समापन प्रकूट: UAA, UAG, UGA।' },
    ],
    definitions: [
      {
        term: { en: 'Nucleosome', mr: 'न्यूक्लिओसोम', hi: 'न्यूक्लियोसोम' },
        meaning: {
          en: 'Negatively charged DNA (~200 bp) wrapped around a positively charged histone octamer.',
          mr: 'धनप्रभारित हिस्टोन ऑक्टॅमरभोवती गुंडाळलेला ऋणप्रभारित DNA (~200 bp).',
          hi: 'धनावेशित हिस्टोन अष्टक के चारों ओर लिपटा ऋणावेशित DNA (~200 bp)।',
        },
      },
    ],
    formulas: [
      { label: { en: 'Chargaff’s Rule (dsDNA)', mr: 'चारगॉफचा नियम', hi: 'चारगाफ का नियम' }, expression: 'A = T,  G = C,  (A + G) / (T + C) = 1' },
      { label: { en: 'B-DNA Pitch & Rise', mr: 'B-DNA मोजमाप', hi: 'B-DNA माप' }, expression: 'Pitch = 3.4 nm (10 bp), Rise = 0.34 nm/bp' },
      { label: { en: 'Genetic Codons', mr: 'जनुकीय संकेत', hi: 'आनुवंशिक प्रकूट' }, expression: '4³ = 64 (61 sense + 3 stop)' },
    ],
    quickRevision: [
      { en: 'In Lac Operon, allolactose / lactose acts as the inducer binding to the repressor protein.', mr: 'लॅक ओपेरॉनमध्ये लॅक्टोज प्रेरक (Inducer) म्हणून कार्य करते.', hi: 'लैक ओपेरॉन में लैक्टोज प्रेरक (Inducer) का कार्य करता है।' },
    ],
    diagramType: 'vascular',
    isPremium: true,
  },
];

export const INDIAN_STATES = [
  'Maharashtra', 'Delhi', 'Karnataka', 'Gujarat', 'Rajasthan', 'Uttar Pradesh',
  'Madhya Pradesh', 'Tamil Nadu', 'Kerala', 'Telangana', 'Andhra Pradesh',
  'West Bengal', 'Bihar', 'Punjab', 'Haryana', 'Odisha', 'Assam', 'Jharkhand',
  'Chhattisgarh', 'Uttarakhand', 'Himachal Pradesh', 'Goa', 'Jammu & Kashmir',
];
