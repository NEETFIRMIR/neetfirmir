import type { ChapterMaterial } from '../types';

/**
 * Complete Class 12 Physics (NCERT Rationalized Syllabus for NEET-UG)
 * Chapters 1 to 14 (Electrostatics to Semiconductor Electronics)
 */
export const PHYSICS_CLASS_12_CHAPTERS: ChapterMaterial[] = [
  {
    id: 'phy-12-ch1-electric-charges',
    subject: 'Physics',
    subBranch: 'Unit I · Electrostatics',
    classLevel: '12',
    chapterNumber: 1,
    chapterKey: 'Electric Charges and Fields',
    title: {
      en: 'Electric Charges and Fields',
      mr: 'विद्युत आवेश आणि क्षेत्र',
      hi: 'वैद्युत आवेश तथा क्षेत्र',
    },
    topics: [
      { en: 'Coulomb’s Law & Superposition Principle', mr: 'कूलाॅमचा नियम व अध्यारोपण तत्त्व', hi: 'कूलॉम नियम व अध्यारोपण सिद्धांत' },
      { en: 'Electric Field & Electric Field Lines', mr: 'विद्युत क्षेत्र आणि विद्युत बलरेषा', hi: 'वैद्युत क्षेत्र तथा वैद्युत बल रेखाएँ' },
      { en: 'Electric Dipole & Dipole in External Field', mr: 'विद्युत डायपोल व बाह्य क्षेत्रातील टॉर्क', hi: 'वैद्युत द्विध्रुव तथा बाह्य क्षेत्र में आघूर्ण' },
      { en: 'Gauss’s Law and its Applications', mr: 'गॉसचा नियम व त्याचे अनुप्रयोग', hi: 'गॉस का नियम व उसके अनुप्रयोग' },
    ],
    weightageNote: {
      en: 'High yield · 2–3 NEET questions typically',
      mr: 'महत्त्वाचे · 2–3 NEET प्रश्न',
      hi: 'उच्च भार · 2–3 NEET प्रश्न',
    },
    introduction: {
      en: 'Electrostatics deals with stationary electric charges. Key principles include charge quantisation (q = ne), Coulomb’s law, electric field lines properties, dipole torque (τ = pE sinθ), and Gauss’s law for symmetric charge distributions.',
      mr: 'स्थिर विद्युतशास्त्रात स्थिर विद्युत आवेश व त्यांचे गुणधर्म अभ्यासले जातात. आवेश क्वांटायझेशन (q = ne), कूलाॅमचा नियम, गॉसचा नियम व डायपोल ही या प्रकरणाची मुख्य सूत्रे आहेत.',
      hi: 'स्थिर वैद्युतकी में स्थिर आवेशों का अध्ययन होता है। आवेश क्वांटीकरण, कूलॉम नियम, द्विध्रुव आघूर्ण तथा गॉस प्रमेय इसके मुख्य बिंदु हैं।',
    },
    objectives: [
      { en: 'Apply Coulomb’s law in vacuum vs dielectric medium.', mr: 'निर्वात व डायलेक्ट्रिक माध्यमात कूलाॅम बल काढणे.', hi: 'निर्वात बनाम परावैद्युत माध्यम में कूलॉम बल निकालना।' },
      { en: 'Use Gauss’s law to find electric field of line, sheet, and shell.', mr: 'गॉस नियमाने रेषा, पत्रक व कवचाचे विद्युत क्षेत्र काढणे.', hi: 'गॉस नियम से रेखीय, चादर व गोलीय कोश का क्षेत्र निकालना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Coulomb’s Law & Electric Field', mr: '1. कूलाॅमचा नियम व विद्युत क्षेत्र', hi: '1. कूलॉम नियम व वैद्युत क्षेत्र' },
        body: {
          en: 'Quantisation of charge: q = ne (e = 1.6 × 10⁻¹⁹ C). Coulomb’s force: F = (1 / 4πε₀) · (q₁q₂ / r²). In a dielectric of relative permittivity ε_r (or K), force becomes F_medium = F_air / K.\n\nElectric field intensity E = F / q₀. Electric field lines start on positive charge and end on negative charge; never form closed loops; never intersect.',
          mr: 'आवेश क्वांटायझेशन: q = ne. कूलाॅम बल: F = (1/4πε₀)(q₁q₂/r²). माध्यम K असल्यास बल F/K होते. विद्युत बलरेषा कधीही बंद वर्तुळ तयार करत नाहीत.',
          hi: 'आवेश क्वांटीकरण: q = ne। कूलॉम बल: F = (1/4πε₀)(q₁q₂/r²)। माध्यम में F/K हो जाता है। बल रेखाएँ कभी बंद लूप नहीं बनातीं।',
        },
      },
      {
        heading: { en: '2. Electric Dipole & Gauss’s Law', mr: '2. विद्युत डायपोल व गॉसचा नियम', hi: '2. वैद्युत द्विध्रुव व गॉस का नियम' },
        body: {
          en: 'Electric dipole moment p = q · (2a), directed from −q to +q. Torque on dipole in uniform field: τ = p × E (magnitude pE sinθ). Potential energy U = −p · E.\n\nGauss’s Law: Total electric flux through a closed surface Φ = ∮ E · dA = q_enclosed / ε₀.\n• Infinite line charge: E = λ / (2πε₀r).\n• Infinite plane sheet: E = σ / (2ε₀).\n• Spherical shell (radius R): Outside (r > R): E = q / (4πε₀r²); Inside (r < R): E = 0.',
          mr: 'डायपोल आघूर्ण p = q(2a). टॉर्क τ = pE sinθ. ऊर्जा U = −p·E.\n\nगॉसचा नियम: Φ = q / ε₀.\n• अनंत रेषीय आवेश: E = λ/(2πε₀r).\n• समतल पत्रक: E = σ/(2ε₀).\n• गोलीय कवच: आत E = 0, बाहेर q/(4πε₀r²).',
          hi: 'द्विध्रुव आघूर्ण p = q(2a)। बल आघूर्ण τ = pE sinθ। स्थितिज ऊर्जा U = −p·E।\nगॉस नियम: Φ = q / ε₀। अनंत रेखीय: λ/(2πε₀r)। गोलीय कोश के भीतर E = 0।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Electric field inside a charged or uncharged conducting spherical shell is always zero.', mr: 'वाहकाच्या आतील भागात विद्युत क्षेत्र नेहमी शून्य असते.', hi: 'चालक गोले के भीतर वैद्युत क्षेत्र सदैव शून्य होता है।' },
    ],
    definitions: [
      { term: { en: 'Electric Flux', mr: 'विद्युत फ्लक्स', hi: 'वैद्युत फ्लक्स' }, meaning: { en: 'Total number of electric field lines passing normally through a given area: Φ = E · A cosθ.', mr: 'दिलेल्या क्षेत्रफळातून लंबरूप जाणारी विद्युत बलरेषांची एकूण संख्या.', hi: 'किसी क्षेत्रफल से लंबवत गुजरने वाली बल रेखाओं की कुल संख्या।' } },
    ],
    formulas: [
      { label: { en: 'Coulomb’s Force', mr: 'कूलाॅम बल', hi: 'कूलॉम बल' }, expression: 'F = (1 / 4πε₀) · (q₁q₂ / r²)' },
      { label: { en: 'Dipole Torque & Energy', mr: 'डायपोल टॉर्क व ऊर्जा', hi: 'द्विध्रुव आघूर्ण व ऊर्जा' }, expression: 'τ = pE sinθ   |   U = −pE cosθ' },
      { label: { en: 'Gauss’s Law', mr: 'गॉसचा नियम', hi: 'गॉस नियम' }, expression: 'Φ = ∮ E · dA = q_enclosed / ε₀' },
    ],
    quickRevision: [
      { en: 'For point charge E ∝ 1/r²; for line charge E ∝ 1/r; for infinite sheet E is independent of r.', mr: 'बिंदू आवेश E ∝ 1/r²; रेषीय E ∝ 1/r; समतल पत्रकासाठी E अंतरावर अवलंबून नाही.', hi: 'बिंदु आवेश E ∝ 1/r²; रेखीय E ∝ 1/r; अनंत चादर हेतु E दूरी पर निर्भर नहीं।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch2-potential',
    subject: 'Physics',
    subBranch: 'Unit I · Electrostatics',
    classLevel: '12',
    chapterNumber: 2,
    chapterKey: 'Electrostatic Potential and Capacitance',
    title: {
      en: 'Electrostatic Potential and Capacitance',
      mr: 'स्थिर विद्युत पोटेन्शियल आणि धारिता',
      hi: 'स्थिर वैद्युत विभव तथा धारिता',
    },
    topics: [
      { en: 'Electrostatic Potential & Potential Energy', mr: 'विद्युत पोटेन्शियल व पोटेन्शियल ऊर्जा', hi: 'वैद्युत विभव तथा स्थितिज ऊर्जा' },
      { en: 'Equipotential Surfaces & Relation between E and V', mr: 'समविभवी पृष्ठभाग आणि E व V मधील संबंध', hi: 'समविभवी पृष्ठ तथा E व V में संबंध' },
      { en: 'Capacitors, Dielectrics & Energy Stored in Capacitor', mr: 'कॅपेसिटर, डायलेक्ट्रिक्स व साठवलेली ऊर्जा', hi: 'संधारित्र, परावैद्युत तथा संधारित्र में संचित ऊर्जा' },
    ],
    weightageNote: {
      en: 'High yield · 3 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 3 NEET प्रश्न',
      hi: 'उच्च भार · 3 NEET प्रश्न',
    },
    introduction: {
      en: 'Electrostatic potential is scalar work done per unit positive charge. This chapter covers potential due to point charge & dipole, equipotential surfaces (E is perpendicular), capacitors in series/parallel, and dielectric polarization.',
      mr: 'विद्युत पोटेन्शियल ही अदिश राशी आहे. यात समविभवी पृष्ठभाग, कॅपेसिटरचे एकत्रीकरण (एकंदरीत धारिता) आणि साठवलेली ऊर्जा यांचा समावेश आहे.',
      hi: 'विभव एक अदिश राशि है। इसमें समविभवी पृष्ठ, संधारित्र संयोजन (श्रेणी व समांतर) तथा परावैद्युत प्रभाव का अध्ययन है।',
    },
    objectives: [
      { en: 'Calculate equivalent capacitance for complex bridge networks.', mr: 'जटिल सर्किट्सची समतुल्य धारिता काढणे.', hi: 'जटिल संधारित्र परिपथों की तुल्य धारिता निकालना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Potential, Equipotential Surfaces & E = −dV/dr', mr: '1. पोटेन्शियल व समविभवी पृष्ठभाग', hi: '1. विभव व समविभवी पृष्ठ' },
        body: {
          en: 'Potential V = W / q₀ = (1 / 4πε₀)(q / r). Electric field is in the direction of steepest decrease of potential: E = −(dV / dr).\n\nEquipotential surfaces: No work is done in moving a charge along an equipotential surface; electric field lines are always perpendicular to equipotential surfaces at every point.',
          mr: 'विभव V = (1/4πε₀)(q/r). क्षेत्र विभव घटण्याच्या दिशेने असते: E = −(dV/dr). समविभवी पृष्ठभागावर कार्य शून्य असते व विद्युत बलरेषा नेहमी लंबरूप असतात.',
          hi: 'विभव V = (1/4πε₀)(q/r)। क्षेत्र विभव ह्रास की दिशा में होता है: E = −(dV/dr)। समविभवी पृष्ठ पर कार्य शून्य होता है और बल रेखाएँ लंबवत होती हैं।',
        },
      },
      {
        heading: { en: '2. Capacitors & Dielectrics', mr: '2. कॅपेसिटर व डायलेक्ट्रिक्स', hi: '2. संधारित्र तथा परावैद्युत' },
        body: {
          en: 'Capacitance C = Q / V. Parallel plate capacitor: C = (ε₀ A) / d. With dielectric slab of thickness t and dielectric constant K: C = ε₀A / [d − t + (t/K)].\n\nCombinations:\n• Series: 1/C_eq = 1/C₁ + 1/C₂ + … (charge Q is same across all).\n• Parallel: C_eq = C₁ + C₂ + … (potential V is same across all).\n\nEnergy stored in capacitor U = ½ CV² = ½ Q² / C = ½ QV.',
          mr: 'समानांतर प्लेट कॅपेसिटर: C = ε₀A / d. डायलेक्ट्रिक भरल्यास C_medium = K · C_air.\n• श्रेणीक्रम: 1/C = 1/C₁ + 1/C₂.\n• समांतरक्रम: C = C₁ + C₂.\n• साठवलेली ऊर्जा U = ½ CV².',
          hi: 'समांतर प्लेट संधारित्र: C = ε₀A / d। परावैद्युत K रखने पर C_medium = K · C_air।\nश्रेणी: 1/C = ∑(1/C_i); समांतर: C = ∑C_i। संचित ऊर्जा U = ½ CV²।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Inserting a dielectric slab in a connected battery-driven capacitor increases charge and capacitance; keeping battery disconnected decreases potential and increases energy storage.', mr: 'बॅटरी जोडलेली असताना डायलेक्ट्रिक घातल्यास Q व C वाढतात; बॅटरी काढून घातल्यास V घटतो व C वाढतो.', hi: 'बैटरी जुड़े रहने पर K रखने से Q व C बढ़ते हैं; बैटरी हटाने पर V घटता है व C बढ़ता है।' },
    ],
    definitions: [
      { term: { en: 'Capacitance', mr: 'धारिता (Capacitance)', hi: 'धारिता' }, meaning: { en: 'Ability of a conductor to store electrical charge per unit potential: C = Q / V.', mr: 'एकक पोटेन्शियल बदलासाठी साठवता येणाऱ्या आवेश या मर्यादा: C = Q / V.', hi: 'प्रति एकांक विभव आवेश संग्रह करने की क्षमता: C = Q / V।' } },
    ],
    formulas: [
      { label: { en: 'Parallel Plate Capacitor', mr: 'समांतर प्लेट कॅपेसिटर', hi: 'समांतर प्लेट संधारित्र' }, expression: 'C = (ε₀ · A) / d' },
      { label: { en: 'Energy Stored', mr: 'साठवलेली ऊर्जा', hi: 'संचित ऊर्जा' }, expression: 'U = ½ C V² = ½ Q² / C = ½ Q V' },
      { label: { en: 'Equivalent Series', mr: 'श्रेणीक्रम धारिता', hi: 'श्रेणी संयोजन' }, expression: '1 / C_eq = 1 / C₁ + 1 / C₂ + 1 / C₃' },
    ],
    quickRevision: [
      { en: 'Dielectric constant K of metals is infinity (∞); for water it is ~80; for air it is ~1.', mr: 'धातूंचा डायलेक्ट्रिक स्थिरांक अनंत (∞) असतो, पाण्याचा ~80.', hi: 'धातुओं का परावैद्युत स्थिरांक अनंत (∞) तथा जल का ~80 होता है।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch3-current',
    subject: 'Physics',
    subBranch: 'Unit II · Current Electricity',
    classLevel: '12',
    chapterNumber: 3,
    chapterKey: 'Current Electricity',
    title: {
      en: 'Current Electricity',
      mr: 'चालू विद्युत (करंट इलेक्ट्रिसिटी)',
      hi: 'विद्युत धारा',
    },
    topics: [
      { en: 'Drift Velocity & Ohm’s Law (Resistivity & Conductivity)', mr: 'ड्रीफ्ट वेग, ओहमचा नियम व रोधकता', hi: 'अपवाह वेग, ओम का नियम, प्रतिरोधकता व चालकता' },
      { en: 'Kirchhoff’s Laws & Wheatstone Bridge', mr: 'किर्चहॉफचे नियम व व्हिटस्टोन ब्रिज', hi: 'किरचॉफ के नियम व व्हीटस्टोन सेतु' },
      { en: 'Potentiometer & Meter Bridge', mr: 'पोटेन्शियोमीटर व मीटर ब्रिज', hi: 'विभवमापी तथा मीटर सेतु' },
    ],
    weightageNote: {
      en: 'Very high yield · 3–5 NEET questions every year',
      mr: 'दरवर्षी हमखास · 3–5 NEET प्रश्न',
      hi: 'प्रतिवर्ष सुनिश्चित · 3–5 NEET प्रश्न',
    },
    introduction: {
      en: 'Current electricity studies moving charges. Key topics include drift velocity (v_d = I / neA), temperature dependence of resistivity, Kirchhoff’s rules (junction & loop), Wheatstone bridge balance condition, and potentiometer for cell comparison.',
      mr: 'यात गतिमान आवेश, ड्रीफ्ट वेग, ओहमचा नियम, किर्चहॉफचे नियम, मीटर ब्रिज आणि पोटेन्शियोमीटर यांचा सविस्तर अभ्यास आहे. नीट परीक्षेत यावर नियमित प्रश्न असतात.',
      hi: 'इसमें अपवाह वेग, ओम का नियम, किरचॉफ नियम, व्हीटस्टोन सेतु और विभवमापी का अध्ययन है। NEET में इस पर नियमित प्रश्न आते हैं।',
    },
    objectives: [
      { en: 'Apply Kirchhoff’s laws to multiloop resistor circuits.', mr: 'किर्चहॉफचे नियम वापरून जटिल सर्किट्स सोडवणे.', hi: 'जटिल परिपथों पर किरचॉफ नियम लगाना।' },
      { en: 'Compare EMFs of two cells using a potentiometer.', mr: 'पोटेन्शियोमीटरने दोन घटकांची तुलना करणे.', hi: 'विभवमापी से दो सेलों के विद्युत वाहक बल की तुलना करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Drift Velocity, Ohm’s Law & Resistance', mr: '1. ड्रीफ्ट वेग, ओहमचा नियम व रोध', hi: '1. अपवाह वेग, ओम का नियम तथा प्रतिरोध' },
        body: {
          en: 'Drift velocity v_d = (eE / m) · τ = I / (neA). Current density J = I / A = σE = n e v_d.\nResistance R = ρ · (l / A). Resistivity ρ depends on material and temperature (for metals: ρ_T = ρ₀[1 + α(T − T₀)]; for semiconductors α is negative).\nColour code of carbon resistors: BB ROY of Great Britain had a Very Good Wife (Black=0, Brown=1, Red=2, Orange=3, Yellow=4, Green=5, Blue=6, Violet=7, Grey=8, White=9). Gold = ±5%, Silver = ±10%, No color = ±20%.',
          mr: 'ड्रीफ्ट वेग v_d = I / neA. रोध R = ρl/A. रंगांच्या कोडिंगसाठी शॉर्टकट: BB ROY of GB has a Very Good Wife (0 ते 9). सोने = 5%, चांदी = 10%.',
          hi: 'अपवाह वेग v_d = I / neA। प्रतिरोध R = ρl/A। वर्ण कोड शॉर्टकट: BB ROY of Great Britain had a Very Good Wife (0 से 9)। सुनहरा = 5%, चाँदी = 10%।',
        },
      },
      {
        heading: { en: '2. Kirchhoff’s Laws, Wheatstone & Potentiometer', mr: '2. किर्चहॉफचे नियम व पोटेन्शियोमीटर', hi: '2. किरचॉफ नियम, व्हीटस्टोन सेतु व विभवमापी' },
        body: {
          en: '• Kirchhoff’s First Law (KCL / Junction Rule): Sum of currents entering a junction equals sum of currents leaving (conservation of charge).\n• Kirchhoff’s Second Law (KVL / Loop Rule): Algebraic sum of potential changes in a closed loop is zero (conservation of energy).\n• Wheatstone Bridge balance condition: P / Q = R / S.\n• Potentiometer: Measures potential gradient k = V / l accurately because it draws ZERO current at balance point (acts as infinite resistance voltmeter). E₁ / E₂ = l₁ / l₂.',
          mr: '• किर्चहॉफ पहिला नियम (KCL): येणाऱ्या प्रवाशांची बेरीज = जाणाऱ्या प्रवाशांची बेरीज (आवेश संवर्धन).\n• किर्चहॉफ दुसरा नियम (KVL): बंद लूपमधील विभवांतरांची बेरीज शून्य (ऊर्जा संवर्धन).\n• पोटेन्शियोमीटर: शून्य प्रवाहामुळे अचूक मोजमाप करतो. E₁/E₂ = l₁/l₂.',
          hi: '• किरचॉफ प्रथम नियम (KCL): संधि पर धाराओं का बीजगणितीय योग शून्य (आवेश संरक्षण)।\n• द्वितीय नियम (KVL): बंद पाश में विभव परिवर्तनों का योग शून्य (ऊर्जा संरक्षण)।\n• विभवमापी संतुलन बिंदु पर शून्य धारा खींचता है: E₁ / E₂ = l₁ / l₂।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Stretching a wire to n times its original length increases its resistance by n² times (volume remains constant).', mr: 'तार n पट लांब केल्यास रोध n² पट वाढतो.', hi: 'तार को n गुना खींचने पर प्रतिरोध n² गुना बढ़ जाता है।' },
    ],
    definitions: [
      { term: { en: 'Mobility (μ)', mr: 'गतिशीलता (Mobility)', hi: 'गतिशीलता' }, meaning: { en: 'Drift velocity per unit electric field: μ = v_d / E = eτ / m.', mr: 'एकक विद्युत क्षेत्रातील ड्रीफ्ट वेग: μ = v_d / E.', hi: 'प्रति एकांक वैद्युत क्षेत्र अपवाह वेग: μ = v_d / E।' } },
    ],
    formulas: [
      { label: { en: 'Drift Velocity', mr: 'ड्रीफ्ट वेग सूत्र', hi: 'अपवाह वेग' }, expression: 'v_d = (e · E · τ) / m = I / (n · e · A)' },
      { label: { en: 'Resistance & Temperature', mr: 'तापमान व रोध', hi: 'तापमान व प्रतिरोध' }, expression: 'R_T = R₀ · (1 + α · ΔT)' },
      { label: { en: 'Wheatstone Bridge Balance', mr: 'व्हिटस्टोन ब्रिज समतोल', hi: 'व्हीटस्टोन सेतु संतुलन' }, expression: 'P / Q = R / S' },
      { label: { en: 'Potentiometer Comparison', mr: 'पोटेन्शियोमीटर तुलना', hi: 'विभवमापी तुलना' }, expression: 'E₁ / E₂ = l₁ / l₂' },
    ],
    quickRevision: [
      { en: 'Internal resistance of a cell r = [(E / V) − 1] · R.', mr: 'घताचा अंतर्गत रोध r = [(E/V) − 1]R.', hi: 'आंतरिक प्रतिरोध r = [(E/V) − 1]R।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch4-moving-charges',
    subject: 'Physics',
    subBranch: 'Unit III · Magnetism',
    classLevel: '12',
    chapterNumber: 4,
    chapterKey: 'Moving Charges and Magnetism',
    title: {
      en: 'Moving Charges and Magnetism',
      mr: 'गतिमान आवेश आणि चुंबकत्व',
      hi: 'गतिमान आवेश तथा चुंबकत्व',
    },
    topics: [
      { en: 'Biot-Savart Law & Ampere’s Circuital Law', mr: 'बायोट-साव्हर्ट नियम व अ‍ॅम्पीयरचा नियम', hi: 'बायोट-सावर्ट नियम तथा एम्पीयर का परिपथीय नियम' },
      { en: 'Magnetic Force on Moving Charge & Current-Carrying Wire', mr: 'चुंबकीय बल (लोरेन्झ बल) व समांतर वाहक बल', hi: 'चुंबकीय बल (लोरेंज बल) व समांतर चालकों के बीच बल' },
      { en: 'Moving Coil Galvanometer & Conversion to Voltmeter/Ammeter', mr: 'मुव्हिंग कॉइल गॅल्व्हॅनोमीटर व अ‍ॅमीटर/व्होल्टमीटर रूपांतरण', hi: 'चल कुंडली गैल्वेलोमीटर तथा अमीटर/वोल्टमीटर रूपांतरण' },
    ],
    weightageNote: {
      en: 'High yield · 3 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 3 NEET प्रश्न',
      hi: 'उच्च भार · 3 NEET प्रश्न',
    },
    introduction: {
      en: 'Moving charges produce magnetic fields. Key topics include Biot-Savart law, Ampere’s law, Lorentz force (F = q(E + v × B)), magnetic force between two parallel currents (defining 1 Ampere), and converting galvanometer into voltmeter/ammeter.',
      mr: 'गतिमान आवेश चुंबकीय क्षेत्र निर्माण करतात. बायोट-साव्हर्ट नियम, अ‍ॅम्पीयरचा नियम, लोरेन्झ बल, समांतर वाहकांमधील बल आणि गॅल्व्हॅनोमीटरचे रूपांतरण या प्रकरणात अभ्यासले जाते.',
      hi: 'गतिमान आवेश चुंबकीय क्षेत्र उत्पन्न करते हैं। बायोट-सावर्ट नियम, एम्पीयर नियम, लोरेंज बल और गैल्वेनोमीटर रूपांतरण इस अध्याय के मुख्य विषय हैं।',
    },
    objectives: [
      { en: 'Calculate magnetic field of circular coils and long straight wires.', mr: 'वर्तुळाकार कुंतल व सरळ तारेचे चुंबकीय क्षेत्र काढणे.', hi: 'वृत्ताकार कुंडली व लंबे तार का चुंबकीय क्षेत्र निकालना।' },
      { en: 'Compute shunt resistance to convert galvanometer to ammeter/voltmeter.', mr: 'गॅल्व्हॅनोमीटरचे अ‍ॅमीटर व व्होल्टमीटरमध्ये रूपांतर करण्यासाठी शंट रोध काढणे.', hi: 'गैल्वेलोमीटर को अमीटर/वोल्टमीटर बनाने हेतु शंट प्रतिरोध निकालना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Biot-Savart Law, Ampere’s Law & Magnetic Field', mr: '1. बायोट-साव्हर्ट व अ‍ॅम्पीयर नियम', hi: '1. बायोट-सावर्ट व एम्पीयर नियम' },
        body: {
          en: 'Biot-Savart Law: dB = (μ₀ / 4π) · (I dl sinθ / r²).\n• Magnetic field at centre of circular coil (radius R, N turns): B = (μ₀ NI) / (2R).\n• Magnetic field due to long straight wire: B = (μ₀ I) / (2πr).\n• Ampere’s Circuital Law: ∮ B · dl = μ₀ I_enclosed. For a long solenoid: B = μ₀ n I (n = turns per unit length).\n• Force on moving charge (Lorentz force): F = q(E + v × B). If v is perpendicular to B, path is circular with radius R = mv / (qB).\n• Force per unit length between two parallel wires carrying currents I₁ and I₂ at distance d: F/l = (μ₀ I₁ I₂)/(2πd) (attractive if same direction, repulsive if opposite).',
          mr: 'बायोट-साव्हर्ट: dB = (μ₀/4π)(Idl sinθ/r²). वर्तुळाकार कुंतल केंद्रावर: B = μ₀NI / 2R. सोलनॉइड: B = μ₀nI.\nसमांतर वाहकांमधील बल: F/l = (μ₀ I₁ I₂) / (2πd) (समान दिशा असल्यास आकर्षण).',
          hi: 'बायोट-सावर्ट नियम: dB = (μ₀/4π)(Idl sinθ/r²)। वृत्ताकार केंद्र पर: B = μ₀NI / 2R। सोलनॉइड: B = μ₀nI।\nसमांतर तारों के बीच बल: F/l = (μ₀ I₁ I₂) / (2πd)।',
        },
      },
      {
        heading: { en: '2. Galvanometer Conversions', mr: '2. गॅल्व्हॅनोमीटर रूपांतरण', hi: '2. गैल्वेलोमीटर रूपांतरण' },
        body: {
          en: '• Conversion to Ammeter: Connect a very small resistance (shunt S) in PARALLEL with galvanometer. S = (I_g · G) / (I − I_g).\n• Conversion to Voltmeter: Connect a very high resistance R in SERIES with galvanometer. R = (V / I_g) − G.',
          mr: '• अ‍ॅमीटरमध्ये रूपांतर: समांतरक्रमात अत्यंत लहान शंट रोध (S) जोडणे. S = (I_g · G)/(I − I_g).\n• व्होल्टमीटरमध्ये रूपांतर: एक मोठा रोध (R) श्रेणीक्रमात जोडणे. R = (V / I_g) − G.',
          hi: '• अमीटर में: समांतर क्रम में बहुत छोटा शंट प्रतिरोध (S) जोड़ना: S = (I_g · G) / (I − I_g)।\n• वोल्टमीटर में: श्रेणी क्रम में बड़ा प्रतिरोध (R) जोड़ना: R = (V / I_g) − G।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Ammeter has very low resistance (ideal ammeter has zero resistance); Voltmeter has very high resistance (ideal voltmeter has infinite resistance).', mr: 'अ‍ॅमीटरचा रोध खूप कमी असतो, तर व्होल्टमीटरचा रोध खूप जास्त असतो.', hi: 'अमीटर का प्रतिरोध बहुत कम तथा वोल्टमीटर का बहुत अधिक होता है।' },
    ],
    definitions: [
      { term: { en: 'Ampere (SI Definition)', mr: 'अ‍ॅम्पीयर (SI व्याख्या)', hi: 'एम्पीयर (SI परिभाषा)' }, meaning: { en: 'That constant current which, if maintained in two straight parallel conductors of infinite length of negligible cross-section placed 1 metre apart in vacuum, produces between these conductors a force equal to 2 × 10⁻⁷ N per metre of length.', mr: '1 मीटर अंतरावर ठेवलेल्या दोन अनंत समांतर वाहकांमधील प्रति मीटर 2 × 10⁻⁷ N बल निर्माण करणारा प्रवाह.', hi: 'निर्वात में 1 मीटर दूरी पर रखे दो लंबे समांतर चालकों के बीच प्रति मीटर 2 × 10⁻⁷ N बल उत्पन्न करने वाली धारा।' } },
    ],
    formulas: [
      { label: { en: 'Circular Coil Center', mr: 'वर्तुळाकार कुंतल केंद्र', hi: 'वृत्ताकार केंद्र' }, expression: 'B = (μ₀ · N · I) / (2 · R)' },
      { label: { en: 'Long Straight Wire', mr: 'लांब सरळ तार', hi: 'लंबे तार का क्षेत्र' }, expression: 'B = (μ₀ · I) / (2 · π · r)' },
      { label: { en: 'Solenoid Magnetic Field', mr: 'सोलनॉइड क्षेत्र', hi: 'सोलनॉइड क्षेत्र' }, expression: 'B = μ₀ · n · I' },
      { label: { en: 'Shunt for Ammeter', mr: 'अ‍ॅमीटर शंट', hi: 'अमीटर शंट' }, expression: 'S = (I_g · G) / (I − I_g)' },
    ],
    quickRevision: [
      { en: 'Radius of circular path of charge in magnetic field r = mv / (qB) = √(2mK) / (qB).', mr: 'चुंबकीय क्षेत्रातील वर्तुळाकार मार्गाची त्रिज्या r = mv / (qB).', hi: 'चुंबकीय क्षेत्र में वृत्ताकार पथ की त्रिज्या r = mv / (qB)।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch5-magnetism-matter',
    subject: 'Physics',
    subBranch: 'Unit III · Magnetism',
    classLevel: '12',
    chapterNumber: 5,
    chapterKey: 'Magnetism and Matter',
    title: {
      en: 'Magnetism and Matter',
      mr: 'चुंबकत्व आणि द्रव्य',
      hi: 'चुंबकत्व तथा द्रव्य',
    },
    topics: [
      { en: 'Bar Magnet as Equivalent Solenoid & Magnetic Dipole Moment', mr: 'बार मॅग्नेट व समतुल्य सोलनॉइड', hi: 'छड़ चुंबक तथा समतुल्य सोलनॉइड' },
      { en: 'Earth’s Magnetism (Declination, Dip & Horizontal Component)', mr: 'पृथ्वीचे चुंबकत्व (डिक्लायनेशन, डीप व क्षैतिज घटक)', hi: 'पृथ्वी का चुंबकत्व (दिक्वपात, नति तथा क्षैतिज घटक)' },
      { en: 'Magnetic Properties of Materials (Diamagnetic, Paramagnetic, Ferromagnetic)', mr: 'पदार्थ्याचे चुंबकीय गुणधर्म (प्रतिचुंबकीय, अनुचुंबकीय, फेरोमॅग्नेटिक)', hi: 'पदार्थों के चुंबकीय गुण (प्रतिचुंबकीय, अनुचुंबकीय, लौहचुंबकीय)' },
    ],
    weightageNote: {
      en: 'Scoring · 1–2 NEET questions typically',
      mr: 'हमखास गुण · 1–2 NEET प्रश्न',
      hi: 'अंकदायी · 1–2 NEET प्रश्न',
    },
    introduction: {
      en: 'Magnetism and matter covers bar magnets, Earth’s magnetic field elements (declination θ, dip/inclination δ, horizontal component B_H = B cosδ), and classification of magnetic materials.',
      mr: 'यात बार मॅग्नेट, पृथ्वीचे चुंबकीय घटक (डिक्लायनेशन, डीप, क्षैतिज घटक B_H = B cosδ) आणि चुंबकीय पदार्थांचे वर्गीकरण यांचा अभ्यास आहे.',
      hi: 'इसमें छड़ चुंबक, पृथ्वी के चुंबकीय घटक (दिक्वपात, नति, क्षैतिज घटक B_H = B cosδ) तथा चुंबकीय पदार्थों का वर्गीकरण है।',
    },
    objectives: [
      { en: 'Relate earth’s magnetic components: B_v = B_H tanδ.', mr: 'पृथ्वीचे चुंबकीय घटक B_v = B_H tanδ वापरणे.', hi: 'पृथ्वी के चुंबकीय घटकों का संबंध समझना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Earth’s Magnetism & Magnetic Materials', mr: '1. पृथ्वीचे चुंबकत्व व चुंबकीय पदार्थ', hi: '1. पृथ्वी का चुंबकत्व व चुंबकीय पदार्थ' },
        body: {
          en: 'Earth’s magnetic elements:\n1. Magnetic declination (θ): angle between geographic meridian and magnetic meridian.\n2. Magnetic dip / inclination (δ): angle made by total earth’s magnetic field with horizontal in magnetic meridian.\n3. Horizontal component B_H = B cosδ; Vertical component B_V = B sinδ. Thus tanδ = B_V / B_H.\n\nClassification:\n• Diamagnetic: χ is small & negative; µ_r < 1; repelled by magnets (Bi, Cu, Au, water, NaCl).\n• Paramagnetic: χ is small & positive; µ_r > 1; weakly attracted by magnets (Al, Na, Ca, O₂).\n• Ferromagnetic: χ is very large & positive; µ_r ≫ 1; strongly attracted; retain magnetisation (Fe, Co, Ni, Alnico). Above Curie temperature, ferromagnet becomes paramagnetic!',
          mr: 'पृथ्वीचे घटक: डिक्लायनेशन (θ), डीप (δ), क्षैतिज घटक B_H = B cosδ, उभा घटक B_V = B sinδ (tanδ = B_V / B_H).\nपदार्थ:\n• प्रतिचुंबकीय (Diamagnetic): χ ऋण, चुंबकाने प्रतिकर्षित (Bi, Cu, Au).\n• अनुचुंबकीय (Paramagnetic): χ धन, किंचित आकर्षित (Al, O₂).\n• फेरोमॅग्नेटिक: χ खूप जास्त, प्रबळ आकर्षण (Fe, Co, Ni). क्युरी तापमानावर फेरोमॅग्नेटिक अनुचुंबकीय बनतो.',
          hi: 'पृथ्वी के घटक: दिक्वपात (θ), नति (δ), क्षैतिज घटक B_H = B cosδ, ऊर्ध्वाधर B_V = B sinδ (tanδ = B_V / B_H)।\n• प्रतिचुंबकीय: χ ऋणात्मक (Bi, Cu)।\n• अनुचुंबकीय: χ धनात्मक (Al, O₂)।\n• लौहचुंबकीय: χ अत्यधिक धनात्मक (Fe, Co, Ni)। क्यूरी ताप पर ये अनुचुंबकीय हो जाते हैं।',
        },
      },
    ],
    importantConcepts: [
      { en: 'At magnetic poles, angle of dip is 90° (B_H = 0); at magnetic equator, angle of dip is 0° (B_V = 0).', mr: 'चुंबकीय ध्रुवांवर डीपकोन 90° असतो; विषुववृत्तावर 0° असतो.', hi: 'चुंबकीय ध्रुवों पर नति कोण 90° तथा विषुवत वृत्त पर 0° होता है।' },
    ],
    definitions: [
      { term: { en: 'Curie Temperature', mr: 'क्युरी तापमान', hi: 'क्यूरी ताप' }, meaning: { en: 'Temperature above which a ferromagnetic substance loses its ferromagnetism and becomes paramagnetic.', mr: 'ज्या तापमानावर फेरोमॅग्नेटिक पदार्थाचे अनुचुंबकीय पदार्थात रूपांतर होते.', hi: 'वह ताप जिसके ऊपर लौहचुंबकीय पदार्थ अनुचुंबकीय बन जाता है।' } },
    ],
    formulas: [
      { label: { en: 'Horizontal & Vertical Components', mr: 'क्षैतिज व उभा घटक', hi: 'क्षैतिज व ऊर्ध्वाधर घटक' }, expression: 'B_H = B · cosδ   |   B_V = B · sinδ' },
      { label: { en: 'Angle of Dip Relation', mr: 'डिपकोन संबंध', hi: 'नति कोण संबंध' }, expression: 'tanδ = B_V / B_H' },
    ],
    quickRevision: [
      { en: 'Magnetic susceptibility χ for diamagnetic is independent of temperature; for paramagnetic it is inversely proportional to T (Curie’s Law).', mr: 'प्रतिचुंबकीय पदार्थांची ससेप्टिबिलिटी तापमानावर अवलंबून नसते; अनुचुமணியसाठी χ ∝ 1/T.', hi: 'प्रतिचुंबकीय χ ताप से स्वतंत्र; अनुचुंबकीय हेतु χ ∝ 1/T (क्यूरी नियम)।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch6-emi',
    subject: 'Physics',
    subBranch: 'Unit IV · Electrodynamics',
    classLevel: '12',
    chapterNumber: 6,
    chapterKey: 'Electromagnetic Induction',
    title: {
      en: 'Electromagnetic Induction',
      mr: 'विद्युतचुंबकीय प्रेरण (EMI)',
      hi: 'वैद्युतचुंबकीय प्रेरण',
    },
    topics: [
      { en: 'Faraday’s Laws & Lenz’s Law', mr: 'फॅराडेचे नियम व लेन्झचा नियम', hi: 'फैराडे के नियम व लेंज का नियम' },
      { en: 'Motional EMF & Eddy Currents', mr: 'मोशनल EMF व एड्डी प्रवाह', hi: 'गतिकीय विद्युत वाहक बल व भँवर धाराएँ' },
      { en: 'Self-Inductance & Mutual Inductance', mr: 'स्वयं-प्रेरकत्व व परस्पर प्रेरकत्व', hi: 'स्वप्रेरकत्व तथा पारस्परिक प्रेरण' },
    ],
    weightageNote: {
      en: 'High yield · 2–3 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 2–3 NEET प्रश्न',
      hi: 'उच्च भार · 2–3 NEET प्रश्न',
    },
    introduction: {
      en: 'Electromagnetic induction describes how changing magnetic flux produces an induced EMF. Key topics include Faraday’s laws, Lenz’s law (energy conservation), motional EMF (e = Blv), self and mutual inductance.',
      mr: 'चुंबकीय फ्लक्स बदलामुळे EMF निर्माण होणे म्हणजे विद्युतचुंबकीय प्रेरण. फॅराडेचे नियम, लेन्झचा नियम, मोशनल EMF आणि प्रेरकत्व हे या प्रकरणाचे कणा आहेत.',
      hi: 'चुंबकीय फ्लक्स परिवर्तन से विद्युत वाहक बल उत्पन्न होना प्रेरण कहलाता है। फैराडे नियम, लेंज नियम, गतिकीय विभव और प्रेरकत्व इसके मुख्य विषय हैं।',
    },
    objectives: [
      { en: 'Calculate induced EMF and current using Faraday’s and Lenz’s laws.', mr: 'फॅराडे व लेन्झच्या नियमाने प्रेरित EMF काढणे.', hi: 'फैराडे व लेंज नियम से प्रेरित विद्युत वाहक बल निकालना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Faraday’s Laws, Lenz’s Law & Motional EMF', mr: '1. फॅराडे, लेन्झ नियम व मोशनल EMF', hi: '1. फैराडे, लेंज नियम व गतिकीय EMF' },
        body: {
          en: '• Faraday’s Law: Induced EMF e = − (dΦ_B / dt). For N turns, e = −N (dΦ / dt).\n• Lenz’s Law: The polarity of induced EMF is such that it opposes the change in magnetic flux that produces it (based on conservation of energy).\n• Motional EMF in a rod of length l moving with velocity v in magnetic field B: e = Blv.\n• Induced charge q = ΔΦ / R (independent of time!).\n• Self-inductance L: Φ = L · I (for solenoid L = μ₀ n² A l). Energy stored in inductor U = ½ L I².',
          mr: '• फॅराडेचा नियम: e = −dΦ/dt. लेन्झचा नियम: प्रेरित प्रवाह नेहमी कारणाला विरोध करतो (ऊर्जा संवर्धन).\n• मोशनल EMF: e = Blv. प्रेरित आवेश q = ΔΦ/R (वेळेवर अवलंबून नाही!).\n• आत्म-प्रेरकत्व L: ऊर्जा U = ½ L I².',
          hi: '• फैराडे नियम: e = −dΦ/dt। लेंज नियम ऊर्जा संरक्षण पर आधारित है।\n• गतिकीय EMF: e = Blv। प्रेरित आवेश q = ΔΦ/R (समय से स्वतंत्र)।\n• स्वप्रेरकत्व L: संचित ऊर्जा U = ½ L I²।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Induced charge depends only on change in magnetic flux and total resistance: q = ΔΦ / R (time taken does not matter).', mr: 'प्रेरित आवेश फक्त फ्लक्स बदल आणि रोधावर अवलंबून असतो: q = ΔΦ/R.', hi: 'प्रेरित आवेश केवल फ्लक्स परिवर्तन और कुल प्रतिरोध पर निर्भर करता है: q = ΔΦ/R।' },
    ],
    definitions: [
      { term: { en: 'Self-Inductance (L)', mr: 'स्वयं-प्रेरकत्व (Self-Inductance)', hi: 'स्वप्रेरकत्व' }, meaning: { en: 'Property of a coil by virtue of which it opposes any change in strength of current flowing through it: L = Φ / I.', mr: 'कुंतलातून वाहणाऱ्या प्रवाहातील बदलाला विरोध करणारा गुणधर्म: L = Φ/I.', hi: 'कुंडली का वह गुण जो उसमें प्रवाहित धारा के परिवर्तन का विरोध करता है: L = Φ/I।' } },
    ],
    formulas: [
      { label: { en: 'Faraday’s Law', mr: 'फॅराडे नियम', hi: 'फैराडे नियम' }, expression: 'e = − N · (dΦ / dt)' },
      { label: { en: 'Motional EMF', mr: 'मोशनल EMF', hi: 'गतिकीय EMF' }, expression: 'e = B · l · v' },
      { label: { en: 'Energy Stored in Inductor', mr: 'इंडक्टर ऊर्जा', hi: 'प्रेरित्र ऊर्जा' }, expression: 'U = ½ · L · I²' },
    ],
    quickRevision: [
      { en: 'Mutual inductance of two long coaxial solenoids M = μ₀ n₁ n₂ A l.', mr: 'दोन सोलनॉइड्समधील परस्पर प्रेरकत्व M = μ₀n₁n₂Al.', hi: 'दो लंबी समाक्षीय सोलनॉइड्स का पारस्परिक प्रेरकत्व M = μ₀n₁n₂Al।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch7-ac',
    subject: 'Physics',
    subBranch: 'Unit IV · Electrodynamics',
    classLevel: '12',
    chapterNumber: 7,
    chapterKey: 'Alternating Current',
    title: {
      en: 'Alternating Current',
      mr: 'अल्टरनेटिंग करंट (AC)',
      hi: 'प्रत्यवर्ती धारा',
    },
    topics: [
      { en: 'AC Generator, RMS & Peak Values', mr: 'AC जनरेटर, RMS व शिखर मूल्य', hi: 'AC जनित्र, RMS व शिखर मान' },
      { en: 'LCR Series Circuit, Resonance & Power Factor', mr: 'LCR मालिका सर्किट, रेझोनान्स व पॉवर फॅक्टर', hi: 'LCR श्रेणी परिपथ, अनुनाद तथा शक्ति गुणांक' },
      { en: 'LC Oscillations & Ideal Transformer', mr: 'LC ऑन्सिलेशन्स व ट्रान्सफॉर्मर', hi: 'LC दोलन तथा आदर्श ट्रांसफॉर्मर' },
    ],
    weightageNote: {
      en: 'Very high yield · 3–4 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 3–4 NEET प्रश्न',
      hi: 'उच्च भार · 3–4 NEET प्रश्न',
    },
    introduction: {
      en: 'Alternating current varies sinusoidally with time. Key topics include RMS value (I_rms = I_0 / √2), LCR series circuit impedance (Z = √[R² + (X_L − X_C)²]), resonance frequency (ω_r = 1 / √[LC]), power factor (cosφ), and step-up/step-down transformers.',
      mr: 'AC प्रवाहात पोटेन्शियल व प्रवाह वेळेनुसार बदलतात. RMS मूल्य, LCR सर्किटची प्रतिबाधा (Impedance Z), अनुनाद वारंवारता (Resonance frequency) आणि ट्रान्सफॉर्मर ही नीटमधील अत्यंत महत्त्वाची सूत्रे आहेत.',
      hi: 'प्रत्यावर्ती धारा समय के साथ ज्यावक्रीय रूप से बदलती है। RMS मान, LCR प्रतिबाधा Z, अनुनाद आवृत्ति और ट्रांसफॉर्मर इसके अत्यंत महत्वपूर्ण भाग हैं।',
    },
    objectives: [
      { en: 'Calculate impedance, phase angle, and resonance frequency in LCR circuits.', mr: 'LCR सर्किटमधील प्रतिबाधा व अनुनाद वारंवारता काढणे.', hi: 'LCR परिपथ में प्रतिबाधा, कला कोण व अनुनाद आवृत्ति निकालना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. RMS Value, LCR Circuit & Resonance', mr: '1. RMS मूल्य, LCR सर्किट व अनुनाद', hi: '1. RMS मान, LCR परिपथ व अनुनाद' },
        body: {
          en: '• Peak value I_0; RMS value I_rms = I_0 / √2 ≈ 0.707 I_0. Mean value over a complete cycle is zero; over half-cycle is 2I_0 / π.\n• Inductive reactance X_L = ωL; Capacitive reactance X_C = 1 / (ωC).\n• LCR series impedance Z = √[R² + (X_L − X_C)²]. Phase angle tanφ = (X_L − X_C) / R.\n• Resonance occurs when X_L = X_C ⇒ ω_r = 1 / √(LC) (or f_r = 1 / [2π√(LC)]). At resonance, Z = R (minimum), current is MAXIMUM, and power factor is 1.\n• Average power P_avg = V_rms · I_rms · cosφ (where cosφ = R / Z is the power factor).',
          mr: '• RMS मूल्य I_rms = I_0 / √2. प्रतिबाधा Z = √[R² + (X_L − X_C)²].\n• अनुनाद (Resonance): X_L = X_C असताना वारंवारता f_r = 1 / (2π√(LC)). अनुनादात Z किमान (R) असतो व प्रवाह कमाल असतो.\n• सरासरी शक्ती P_avg = V_rms · I_rms · cosφ.',
          hi: '• RMS मान I_rms = I_0 / √2। प्रतिबाधा Z = √[R² + (X_L − X_C)²]।\n• अनुनाद पर X_L = X_C ⇒ f_r = 1 / (2π√(LC))। इस स्थिति में Z न्यूनतम (R) होता है और धारा अधिकतम होती है। शक्ति P_avg = V_rms · I_rms · cosφ।',
        },
      },
      {
        heading: { en: '2. Transformers', mr: '2. ट्रान्सफॉर्मर', hi: '2. ट्रांसफॉर्मर' },
        body: {
          en: 'Based on mutual induction. V_s / V_p = N_s / N_p = I_p / I_s = K (turns ratio).\n• Step-up transformer: N_s > N_p (increases voltage, decreases current).\n• Step-down transformer: N_s < N_p (decreases voltage, increases current).\n• Efficiency η = (P_output / P_input) · 100%. Ideal transformer efficiency is 100%. Losses: copper loss (heat), eddy current loss (minimised by laminated iron core), hysteresis loss, and flux leakage.',
          mr: 'सूत्र: V_s / V_p = N_s / N_p = I_p / I_s. स्टेप-अप ट्रान्सफॉर्मरमध्ये N_s > N_p असते. ऊर्जा हानी कमी करण्यासाठी लॅमिनेटेड कोर वापरतात.',
          hi: 'सूत्र: V_s / V_p = N_s / N_p = I_p / I_s। उच्चायी (Step-up) में N_s > N_p। भँवर धाराओं को कम करने हेतु लेमिनेटेड क्रोड का प्रयोग होता है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'At resonance, LCR series circuit is purely resistive; impedance is minimum and power factor is unity (cosφ = 1).', mr: 'अनुनादात LCR सर्किट केवळ रोधकीय (purely resistive) असते व पॉवर फॅक्टर 1 असतो.', hi: 'अनुनाद पर LCR परिपथ विशुद्ध प्रतिरोधक होता है और शक्ति गुणांक इकाई (1) होता है।' },
    ],
    definitions: [
      { term: { en: 'Power Factor (cosφ)', mr: 'पॉवर फॅक्टर (cosφ)', hi: 'शक्ति गुणांक' }, meaning: { en: 'Ratio of true power to apparent power in an AC circuit: cosφ = R / Z.', mr: 'खरा पॉवर व आभासी पॉवर यांचे गुणोत्तर: cosφ = R / Z.', hi: 'वास्तविक शक्ति और आभासी शक्ति का अनुपात: cosφ = R / Z।' } },
    ],
    formulas: [
      { label: { en: 'RMS Current', mr: 'RMS प्रवाह', hi: 'RMS धारा' }, expression: 'I_rms = I_0 / √2 ≈ 0.707 · I_0' },
      { label: { en: 'LCR Impedance', mr: 'LCR प्रतिबाधा', hi: 'LCR प्रतिबाधा' }, expression: 'Z = √[ R² + (ωL − 1 / ωC)² ]' },
      { label: { en: 'Resonance Frequency', mr: 'अनुनाद वारंवारता', hi: 'अनुनाद आवृत्ति' }, expression: 'f_r = 1 / (2 · π · √(L · C))' },
      { label: { en: 'Transformer Ratio', mr: 'ट्रान्सफॉर्मर गुणोत्तर', hi: 'ट्रांसफॉर्मर अनुपात' }, expression: 'V_s / V_p = N_s / N_p = I_p / I_s' },
    ],
    quickRevision: [
      { en: 'Q-factor (Quality factor) of LCR circuit = ω_r L / R = 1 / (R) · √(L/C).', mr: 'Q-फॅक्टर = ω_r L / R.', hi: 'Q-गुणांक = ω_r L / R = 1 / R · √(L/C)।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch8-em-waves',
    subject: 'Physics',
    subBranch: 'Unit V · Optics & Waves',
    classLevel: '12',
    chapterNumber: 8,
    chapterKey: 'Electromagnetic Waves',
    title: {
      en: 'Electromagnetic Waves',
      mr: 'विद्युतचुंबकीय लहरी (EM Waves)',
      hi: 'विद्युतचुंबकीय तरंगें',
    },
    topics: [
      { en: 'Displacement Current & Maxwell’s Equations', mr: 'विस्थापन प्रवाह व मॅक्सवेलची समीकरणे', hi: 'विस्थापन धारा तथा मैक्सवेल समीकरण' },
      { en: 'EM Wave Characteristics & Speed c = 1 / √(μ₀ε₀)', mr: 'EM लहरींचे गुणधर्म व वेग c = 1 / √(μ₀ε₀)', hi: 'EM तरंगों के गुण व चाल c = 1 / √(μ₀ε₀)' },
      { en: 'Electromagnetic Spectrum (Radio waves to Gamma rays)', mr: 'विद्युतचुंबकीय स्पेक्ट्रम (रेडिओ ते गॅमा किरणे)', hi: 'विद्युतचुंबकीय स्पेक्ट्रम (रेडियो से गामा किरणें)' },
    ],
    weightageNote: {
      en: 'Scoring · 1–2 NEET questions typically',
      mr: 'हमखास गुण · 1–2 NEET प्रश्न',
      hi: 'अंकदायी · 1–2 NEET प्रश्न',
    },
    introduction: {
      en: 'Electromagnetic waves are self-sustaining oscillations of electric and magnetic fields perpendicular to each other and to the wave propagation direction. This chapter covers displacement current, speed c = E / B, and the EM spectrum ordered by frequency/wavelength.',
      mr: 'विद्युतचुंबकीय लहरींमध्ये E व B क्षेत्रे एकमेकांना व प्रसरणाच्या दिशेला लंबरूप असतात. प्रकाशवेगाचे सूत्र c = 1/√(μ₀ε₀) आणि संपूर्ण स्पेक्ट्रम यावर प्रश्न विचारले जातात.',
      hi: 'विद्युतचुंबकीय तरंगों में E व B क्षेत्र परस्पर लंबवत होते हैं। चाल c = 1/√(μ₀ε₀) तथा संपूर्ण स्पेक्ट्रम इसके मुख्य बिंदु हैं।',
    },
    objectives: [
      { en: 'Memorise frequency and wavelength orders of the EM spectrum.', mr: 'संपूर्ण स्पेक्ट्रममधील लहरींची वारंवारता व तरंगलांबी लक्षात ठेवणे.', hi: 'EM स्पेक्ट्रम की आवृत्ति व तरंगदैर्ध्य क्रम याद रखना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Displacement Current & EM Wave Properties', mr: '1. विस्थापन प्रवाह व EM लहरींचे गुणधर्म', hi: '1. विस्थापन धारा व EM तरंग गुण' },
        body: {
          en: 'Displacement current i_d = ε₀ (dΦ_E / dt) introduced by Maxwell to maintain continuity of current in charging capacitors.\n\n• Speed of EM wave in vacuum: c = 1 / √(μ₀ε₀) ≈ 3 × 10⁸ m/s. In medium: v = 1 / √(μr μ₀ εr ε₀) = c / n.\n• Relation between peak electric and magnetic fields: E_0 / B_0 = c.\n• Direction of propagation is given by vector cross product E × B.\n• EM spectrum order (increasing frequency / decreasing wavelength):\n  Radio waves → Microwaves → Infrared (IR) → Visible light (400–700 nm) → Ultraviolet (UV) → X-rays → Gamma rays.',
          mr: 'विस्थापन प्रवाह i_d = ε₀(dΦ_E/dt). निर्वतातील वेग c = 1/√(μ₀ε₀). E_0 / B_0 = c. प्रसरणाची दिशा E × B च्या दिशेने असते.\nस्पेक्ट्रम क्रम (वाढत्या वारंवारतेनुसार): रेडिओ → मायक्रोवेव्ह → IR → दृश्य प्रकाश → UV → X-किरण → गॅमा किरण.',
          hi: 'विस्थापन धारा i_d = ε₀(dΦ_E/dt)। निर्वात में चाल c = 1/√(μ₀ε₀)। E_0 / B_0 = c। संचरण दिशा E × B के अनुदिश होती है।\nस्पेक्ट्रम क्रम (बढ़ती आवृत्ति): रेडियो तरंगें → सूक्ष्म तरंगें → अवरक्त (IR) → दृश्य प्रकाश → पराबैंगनी (UV) → X-किरणें → गामा किरणें।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Gamma rays have highest frequency and shortest wavelength; Radio waves have lowest frequency and longest wavelength.', mr: 'गॅमा किरणांची वारंवारता सर्वाधिक व रेडिओ लहरींची तरंगलांबी सर्वाधिक असते.', hi: 'गामा किरणों की आवृत्ति सर्वाधिक तथा रेडियो तरंगों की तरंगदैर्ध्य सर्वाधिक होती है।' },
    ],
    definitions: [
      { term: { en: 'Displacement Current', mr: 'विस्थापन प्रवाह', hi: 'विस्थापन धारा' }, meaning: { en: 'Current produced due to changing electric field or electric flux: i_d = ε₀ (dΦ_E / dt).', mr: 'बदलाणाऱ्या विद्युत फ्लक्समुळे निर्माण होणारा प्रवाह.', hi: 'परिवर्तनशील वैद्युत फ्लक्स के कारण उत्पन्न धारा।' } },
    ],
    formulas: [
      { label: { en: 'Speed of EM Waves', mr: 'EM लहरींचा वेग', hi: 'EM तरंग चाल' }, expression: 'c = 1 / √(μ₀ · ε₀) ≈ 3 · 10⁸ m/s' },
      { label: { en: 'Field Ratio', mr: 'क्षेत्र गुणोत्तर', hi: 'क्षेत्र अनुपात' }, expression: 'E_0 / B_0 = c   |   E / B = v' },
      { label: { en: 'Displacement Current', mr: 'विस्थापन प्रवाह सूत्र', hi: 'विस्थापन धारा' }, expression: 'i_d = ε₀ · (dΦ_E / dt)' },
    ],
    quickRevision: [
      { en: 'Infrared waves are known as heat waves; UV rays are absorbed by ozone layer.', mr: 'अवरक्त किरणे (IR) उष्णता लहरी म्हणून ओळखल्या जातात.', hi: 'अवरक्त तरंगें ऊष्मीय तरंगें कहलाती हैं; UV किरणें ओजोन परत द्वारा अवशोषित होती हैं।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch9-ray-optics',
    subject: 'Physics',
    subBranch: 'Unit V · Optics',
    classLevel: '12',
    chapterNumber: 9,
    chapterKey: 'Ray Optics and Optical Instruments',
    title: {
      en: 'Ray Optics and Optical Instruments',
      mr: 'किरण प्रकाशशास्त्र आणि प्रकाशयंत्रे',
      hi: 'किरण प्रकाशिकी एवं प्रकाशिक यंत्र',
    },
    topics: [
      { en: 'Reflection, Refraction & Snell’s Law (Total Internal Reflection)', mr: 'परावर्तन, अपवर्तन, स्नेलचा नियम व पूर्ण आंतरिक परावर्तन (TIR)', hi: 'परावर्तन, अपवर्तन, स्नेल नियम व पूर्ण आंतरिक परावर्तन (TIR)' },
      { en: 'Refraction at Spherical Surfaces & Lens Maker’s Formula', mr: 'गोलीय पृष्ठभागावरील अपवर्तन व लेन्स मेकर्स सूत्र', hi: 'गोलीय पृष्ठों पर अपवर्तन व लेंस निर्माता सूत्र' },
      { en: 'Prism Formula, Minimum Deviation & Dispersion', mr: 'प्रिझम सूत्र, किमान विचलन व वर्णविक्षेपण', hi: 'प्रिज्म सूत्र, न्यूनतम विचलन तथा वर्ण विक्षेपणांक' },
      { en: 'Optical Instruments (Microscope & Telescope)', mr: 'प्रकाशयंत्रे (सूक्ष्मदर्शक व दुर्बीण)', hi: 'प्रकाशिक यंत्र (सूक्ष्मदर्शी व दूरदर्शक)' },
    ],
    weightageNote: {
      en: 'Highest yield in Physics · 4–6 NEET questions every year',
      mr: 'भौतिकशास्त्रातील सर्वाधिक महत्त्वाचे · 4–6 NEET प्रश्न',
      hi: 'भौतिकी में सर्वाधिक महत्वपूर्ण · 4–6 NEET प्रश्न',
    },
    introduction: {
      en: 'Ray optics treats light as rays. This chapter is the absolute heavy-weight of NEET Physics, covering reflection, refraction, Snell’s law, TIR (critical angle sinC = 1/n), lens maker’s formula, prism deviation, and resolving power of optical instruments.',
      mr: 'किरण प्रकाशशास्त्र नीट परीक्षेसाठी अत्यंत महत्त्वाचे आहे. स्नेलचा नियम, पूर्ण आंतरिक परावर्तन (TIR), लेन्स मेकर्स सूत्र, प्रिझम आणि सूक्ष्मदर्शक-दुर्बीण यावर दरवर्षी प्रश्न असतात.',
      hi: 'किरण प्रकाशिकी NEET का सबसे महत्वपूर्ण भाग है। स्नेल नियम, TIR, लेंस निर्माता सूत्र, प्रिज्म और प्रकाशिक यंत्रों से हर साल प्रश्न आते हैं।',
    },
    objectives: [
      { en: 'Master Lens Maker’s formula and combination of thin lenses.', mr: 'लेन्स मेकर्स सूत्र व लेन्स संयोजनाची सूत्रे वापरणे.', hi: 'लेंस निर्माता सूत्र व संयुक्त लेंस की फोकस दूरी निकालना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Refraction, TIR & Lens Maker’s Formula', mr: '1. अपवर्तन, TIR व लेन्स मेकर्स सूत्र', hi: '1. अपवर्तन, TIR व लेंस निर्माता सूत्र' },
        body: {
          en: '• Snell’s Law: n₁ sinθ₁ = n₂ sinθ₂ (where n = c/v).\n• Total Internal Reflection (TIR): Light travels from denser to rarer medium (n₁ > n₂). When angle of incidence exceeds critical angle C, sinC = n₂ / n₁ (or 1/n). Applications: optical fibres, mirage, sparkling of diamond.\n• Lens Maker’s Formula: 1 / f = (n_21 − 1) · [1 / R₁ − 1 / R₂]. If immersed in a liquid of refractive index equal to lens, focal length becomes infinity (lens disappears!).\n• Combination of thin lenses in contact: 1 / F = 1 / f₁ + 1 / f₂ + … and Power P = P₁ + P₂ + … (dioptre).',
          mr: '• स्नेलचा नियम: n₁ sinθ₁ = n₂ sinθ₂.\n• पूर्ण आंतरिक परावर्तन (TIR): क्रांतिक कोनापेक्षा (C) आपतन कोन जास्त असल्यास sinC = 1/n. उदा. ऑप्टिकल फायबर, हिऱ्याची चकाकी.\n• लेन्स मेकर्स सूत्र: 1/f = (n − 1)(1/R₁ − 1/R₂). लेन्सच्या द्रव्याचा अपूर्णांक माध्यमाएवढा झाल्यास लेन्स नाहीशी होते.',
          hi: '• स्नेल नियम: n₁ sinθ₁ = n₂ sinθ₂।\n• पूर्ण आंतरिक परावर्तन (TIR): sinC = 1/n (जैसे ऑप्टिकल फाइबर, हीरे की चमक)।\n• लेंस निर्माता सूत्र: 1/f = (n − 1)(1/R₁ − 1/R₂)। संयुक्त लेंस शक्ति P = P₁ + P₂ + … (डايऑप्टर)।',
        },
      },
      {
        heading: { en: '2. Prism & Optical Instruments', mr: '2. प्रिझम व प्रकाशयंत्रे', hi: '2. प्रिज्म व प्रकाशिक यंत्र' },
        body: {
          en: '• Prism Formula: n = sin[(A + δ_m) / 2] / sin(A / 2). For thin prism: δ = (n − 1)A.\n• Simple Microscope (Magnifying glass): Magnification m = 1 + (D / f) (when image is at least distance of distinct vision D = 25 cm) or D/f (when image is at infinity).\n• Compound Microscope: Magnification m ≈ (L / f_o) · (D / f_e).\n• Astronomical Telescope: Magnifying power M = − f_o / f_e. Length of telescope tube L = f_o + f_e (normal adjustment).',
          mr: '• प्रिझम सूत्र: n = sin[(A + δ_m)/2] / sin(A/2).\n• साधे सूक्ष्मदर्शक m = 1 + (D/f).\n• संयुक्त सूक्ष्मदर्शक m ≈ (L/f_o)(D/f_e).\n• दुर्बीण M = − f_o / f_e; नळीची लांबी L = f_o + f_e.',
          hi: '• प्रिज्म सूत्र: n = sin[(A + δ_m)/2] / sin(A/2)।\n• सरल सूक्ष्मदर्शी m = 1 + (D/f)। संयुक्त सूक्ष्मदर्शी m ≈ (L/f_o)(D/f_e)।\n• खगोलीय दूरदर्शक M = − f_o / f_e; नली की लंबाई L = f_o + f_e।',
        },
      },
    ],
    importantConcepts: [
      { en: 'When a lens is cut symmetrically along the principal axis, focal length remains unchanged; when cut perpendicular to principal axis, focal length is DOUBLED.', mr: 'लेन्स मुख्य अक्षाला समांतर कापल्यास फोकस अंतर बदलत नाही; लंबरूप कापल्यास दुप्पट होते.', hi: 'लेंस को मुख्य अक्ष के अनुदिश काटने पर फोकस दूरी नहीं बदलती; लंबवत काटने पर दोगुनी हो जाती है।' },
    ],
    definitions: [
      { term: { en: 'Critical Angle (C)', mr: 'क्रांतिक कोन (Critical Angle)', hi: 'क्रांतिक कोण' }, meaning: { en: 'Angle of incidence in denser medium for which angle of refraction in rarer medium is 90°: sinC = 1 / n.', mr: 'घट्ट माध्यमातील तो आपतन कोन ज्यासाठी विरळ माध्यमातील अपवर्तन कोन 90° असतो.', hi: 'सघन माध्यम में वह आपतन कोण जिसके लिए विरल माध्यम में अपवर्तन कोण 90° हो।' } },
    ],
    formulas: [
      { label: { en: 'Snell’s Law', mr: 'स्नेलचा नियम', hi: 'स्नेल नियम' }, expression: 'n₁ · sinθ₁ = n₂ · sinθ₂' },
      { label: { en: 'Critical Angle', mr: 'क्रांतिक कोन सूत्र', hi: 'क्रांतिक कोण' }, expression: 'sinC = 1 / n_21' },
      { label: { en: 'Lens Maker’s Formula', mr: 'लेन्स मेकर्स सूत्र', hi: 'लेंस निर्माता सूत्र' }, expression: '1 / f = (n − 1) · (1 / R₁ − 1 / R₂)' },
      { label: { en: 'Prism Formula', mr: 'प्रिझम सूत्र', hi: 'प्रिज्म सूत्र' }, expression: 'n = sin[(A + δ_m) / 2] / sin(A / 2)' },
    ],
    quickRevision: [
      { en: 'Magnifying power of astronomical telescope M = − f_o / f_e; resolving power R.P. = D / (1.22λ).', mr: 'दूरबिणीची विभवक्षमता R.P. = D / (1.22λ).', hi: 'दूरदर्शक की विभेदन क्षमता R.P. = D / (1.22λ)।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch10-wave-optics',
    subject: 'Physics',
    subBranch: 'Unit V · Optics',
    classLevel: '12',
    chapterNumber: 10,
    chapterKey: 'Wave Optics',
    title: {
      en: 'Wave Optics',
      mr: 'तरंग प्रकाशशास्त्र (Wave Optics)',
      hi: 'तरंग प्रकाशिकी',
    },
    topics: [
      { en: 'Huygens’ Principle & Wavefronts', mr: 'ह्युजेन्सचे तत्त्व व तरंगमुखे', hi: 'हाइगेंस का सिद्धांत तथा तरंग अग्र' },
      { en: 'Young’s Double Slit Experiment (YDSE) & Fringe Width', mr: 'यंगचा दुहेरी प्रयोग व कडा रुंदी (Fringe width)', hi: 'यंग का द्वि-झिरी प्रयोग (YDSE) व फ्रिंज चौड़ाई' },
      { en: 'Diffraction & Polarisation (Brewster’s Law)', mr: 'विवर्तन व ध्रुवीकरण (ब्रूस्टरचा नियम)', hi: 'विवर्तन तथा ध्रुवण (ब्रूस्टर नियम)' },
    ],
    weightageNote: {
      en: 'High yield · 3–4 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 3–4 NEET प्रश्न',
      hi: 'उच्च भार · 3–4 NEET प्रश्न',
    },
    introduction: {
      en: 'Wave optics treats light as waves. Key topics include wavefronts, Huygens’ principle, YDSE fringe width (β = λD / d), conditions for constructive/destructive interference, single-slit diffraction, and polarisation by reflection (Brewster’s law tanip = n).',
      mr: 'तरंग प्रकाशशास्त्रात यंगचा द्वि-झिरी प्रयोग (YDSE), कडा रुंदी सूत्र (β = λD/d), विवर्तन आणि ब्रूस्टरचा नियम (tan ip = n) हे NEET मधील अत्यंत कळीचे मुद्दे आहेत.',
      hi: 'तरंग प्रकाशिकी में यंग का प्रयोग (YDSE), फ्रिंज चौड़ाई सूत्र (β = λD/d), विवर्तन तथा ब्रूस्टर नियम (tan ip = n) अत्यंत महत्वपूर्ण हैं।',
    },
    objectives: [
      { en: 'Calculate fringe width, shift in fringes with thin mica sheet, and Brewster angle.', mr: 'फ्रिंज रुंदी, मायका शीटमुळे होणारे विस्थापन व ब्रूस्टर कोन काढणे.', hi: 'फ्रिंज चौड़ाई, माइका शीट विस्थापन व ब्रूस्टर कोण निकालना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. YDSE Interference & Fringe Width', mr: '1. यंगचा द्वि-झिरी प्रयोग (YDSE)', hi: '1. यंग का द्वि-झिरी प्रयोग (YDSE)' },
        body: {
          en: '• Path difference Δx = d sinθ ≈ d (y / D).\n• Constructive interference (bright fringe): Δx = nλ (n = 0, 1, 2, …). Position y = nλD / d.\n• Destructive interference (dark fringe): Δx = (2n − 1)λ / 2.\n• Fringe width β = λD / d (distance between two consecutive bright or dark fringes).\n• Angular fringe width θ = β / D = λ / d.\n• If a transparent thin film of thickness t and refractive index n is introduced in one path, fringe shift y = [(n − 1)t D] / d.',
          mr: '• दीप्त कडा (Constructive): Δx = nλ. स्थान y = nλD / d.\n• अप्रकाशित कडा (Destructive): Δx = (2n − 1)λ / 2.\n• फ्रिंज रुंदी β = λD / d. मायका शीट घातल्यास होणारे विस्थापन y = (n − 1)t D / d.',
          hi: '• संपोषी व्यतिकरण: Δx = nλ; स्थिति y = nλD / d।\n• विनाशी व्यतिकरण: Δx = (2n − 1)λ / 2।\n• फ्रिंज चौड़ाई β = λD / d। पतली फिल्म रखने पर विस्थापन y = (n − 1)t D / d।',
        },
      },
      {
        heading: { en: '2. Diffraction & Polarisation', mr: '2. विवर्तन व ध्रुवीकरण (ब्रूस्टर नियम)', hi: '2. विवर्तन व ध्रुवण (ब्रूस्टर नियम)' },
        body: {
          en: '• Diffraction: Bending of light around corners of obstacles. Central maxima width = 2λD / a (where a is slit width).\n• Polarisation: Unpolarised light has vibrations in all planes perpendicular to propagation. Polaroids restrict vibrations to one plane.\n• Brewster’s Law: When unpolarised light is incident at polarising angle i_p (Brewster angle) such that reflected and refracted rays are perpendicular, tan i_p = n (refractive index).',
          mr: '• विवर्तन: मध्यवर्ती दीप्त कडेची रुंदी = 2λD / a.\n• ब्रूस्टरचा नियम: परावर्तित व अपवर्तित किरणे लंबरूप असताना tan i_p = n.',
          hi: '• विवर्तन: केंद्रीय उच्चिष्ठ की चौड़ाई = 2λD / a।\n• ब्रूस्टर नियम: जब परावर्तित व अपवर्तित किरणें परस्पर लंबवत हों, तब tan i_p = n (अपवर्तनांक)।',
        },
      },
    ],
    importantConcepts: [
      { en: 'In YDSE, if monochromatic light is replaced by white light, a central white fringe is formed, surrounded by coloured fringes (violet innermost, red outermost).', mr: 'पांढरा प्रकाश वापरल्यास मध्यभागी पांढरी कडा मिळते, जिच्या दोन्ही बाजूंना रंगीत कडा असतात.', hi: 'श्वेत प्रकाश प्रयोग में केंद्र पर श्वेत फ्रिंज बनती है, जिसके दोनों ओर रंगीन फ्रिंजें होती हैं।' },
    ],
    definitions: [
      { term: { en: 'Brewster’s Law', mr: 'ब्रूस्टरचा नियम', hi: 'ब्रूस्टर नियम' }, meaning: { en: 'Tangent of polarising angle equals refractive index of the medium: tan i_p = n.', mr: 'ध्रुवीभवन कोनाची स्पर्शिका (tangent) ही माध्यमाच्या अपूर्णांकाएवढी असते: tan i_p = n.', hi: 'ध्रुवण कोण की स्पर्शज्या माध्यम के अपवर्तनांक के बराबर होती है: tan i_p = n।' } },
    ],
    formulas: [
      { label: { en: 'Fringe Width (β)', mr: 'फ्रिंज रुंदी सूत्र', hi: 'फ्रिंज चौड़ाई' }, expression: 'β = (λ · D) / d' },
      { label: { en: 'Constructive Path Difference', mr: 'दीप्त कडा अट', hi: 'संपोषी व्यतिकरण' }, expression: 'Δx = n · λ  (n = 0, 1, 2, …)' },
      { label: { en: 'Brewster’s Law', mr: 'ब्रूस्टर सूत्र', hi: 'ब्रूस्टर सूत्र' }, expression: 'tan i_p = n₂ / n₁' },
    ],
    quickRevision: [
      { en: 'Intensity in interference is proportional to square of amplitude (I ∝ A²); fringe brightness is uniform in interference, whereas in diffraction, central maxima is brightest and others fade quickly.', mr: 'व्यतिकरणात सर्व दीप्त कडा समान तीव्रतेच्या असतात, तर विवर्तनात मध्यवर्ती कडा सर्वात मोठी व तेजस्वी असते.', hi: 'व्यतिकरण में सभी फ्रिंजें समान तीव्रता की होती हैं, जबकि विवर्तन में केंद्रीय उच्चिष्ठ सबसे चमकीला होता है।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch11-dual-nature',
    subject: 'Physics',
    subBranch: 'Unit VI · Modern Physics',
    classLevel: '12',
    chapterNumber: 11,
    chapterKey: 'Dual Nature of Radiation and Matter',
    title: {
      en: 'Dual Nature of Radiation and Matter',
      mr: 'विकिरण आणि द्रव्याचे द्वैत स्वरूप',
      hi: 'विकिरण तथा द्रव्य की द्वैत प्रकृति',
    },
    topics: [
      { en: 'Electron Emission, Photoelectric Effect & Einstein’s Equation', mr: 'इलेक्ट्रॉन उत्सर्जन, प्रकाशविद्युत परिणाम व आइनस्टाइन समीकरण', hi: 'इलेक्ट्रॉन उत्सर्जन, प्रकाश-विद्युत प्रभाव व आइंस्टीन समीकरण' },
      { en: 'Particle Nature of Light: Photons & De Broglie Wavelength', mr: 'प्रकाशकणांचे स्वरूप: फोटॉन्स व डी ब्रोग्ली तरंगलांबी', hi: 'प्रकाश की कण प्रकृति: फोटॉन तथा डी ब्रोग्ली तरंगदैर्ध्य' },
    ],
    weightageNote: {
      en: 'High yield · 2–3 NEET questions every year',
      mr: 'दरवर्षी हमखास · 2–3 NEET प्रश्न',
      hi: 'प्रतिवर्ष सुनिश्चित · 2–3 NEET प्रश्न',
    },
    introduction: {
      en: 'Radiation and matter exhibit both wave and particle dual nature. Key NEET topics include photoelectric effect, threshold frequency, Einstein’s photo-electric equation (K_max = hν − Φ = e V_s), and de Broglie wavelength (λ = h / p = h / [√2mE]).',
      mr: 'विकिरण आणि द्रव्याला तरंग व कण दोन्ही रूपे असतात. प्रकाशविद्युत परिणाम, वर्क फंक्शन (Φ), स्टॉपिंग पोटेन्शियल (V_s) आणि डी ब्रोग्ली तरंगलांबी ही नीटसाठी अत्यंत महत्त्वाची सूत्रे आहेत.',
      hi: 'विकिरण और द्रव्य दोनों की द्वैत प्रकृति होती है। प्रकाश-विद्युत प्रभाव, कार्य फलन Φ, निरोधी विभव V_s तथा डी ब्रोग्ली तरंगदैर्ध्य NEET हेतु अनिवार्य हैं।',
    },
    objectives: [
      { en: 'Compute stopping potential, maximum kinetic energy, and de Broglie wavelength.', mr: 'निरोधी विभव व डी ब्रोग्ली तरंगलांबी अचूक काढणे.', hi: 'निरोधी विभव, गतिज ऊर्जा व डी ब्रोग्ली तरंगदैर्ध्य निकालना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Photoelectric Effect & Einstein’s Equation', mr: '1. प्रकाशविद्युत परिणाम व आइनस्टाइन समीकरण', hi: '1. प्रकाश-विद्युत प्रभाव व आइंस्टीन समीकरण' },
        body: {
          en: '• Threshold frequency (ν₀): minimum frequency below which photoelectrons are NOT emitted regardless of intensity.\n• Einstein’s Photoelectric Equation: K_max = hν − Φ₀ = e V_s (where Φ₀ = hν₀ is work function and V_s is stopping potential).\n• Intensity of light determines the NUMBER of photoelectrons emitted per second (current), NOT their maximum kinetic energy.\n• Frequency of light determines the maximum kinetic energy and stopping potential V_s.',
          mr: '• थ्रेशोल्ड वारंवारता (ν₀): ज्याखाली प्रकाशविद्युत उत्सर्जन होत नाही.\n• आइनस्टाइन समीकरण: K_max = hν − Φ₀ = e V_s. प्रकाशाची तीव्रता काढल्यास प्रवाहाची (current) संख्या बदलते, पण K_max बदलत नाही.',
          hi: '• देहली आवृत्ति (ν₀): वह न्यूनतम आवृत्ति जिससे कम पर उत्सर्जन नहीं होता।\n• आइंस्टीन समीकरण: K_max = hν − Φ₀ = e V_s। प्रकाश की तीव्रता इलेक्ट्रॉनों की संख्या (धारा) निर्धारित करती है, गतिज ऊर्जा नहीं।',
        },
      },
      {
        heading: { en: '2. De Broglie Wavelength', mr: '2. डी ब्रोग्ली तरंगलांबी', hi: '2. डी ब्रोग्ली तरंगदैर्ध्य' },
        body: {
          en: 'De Broglie wavelength λ = h / p = h / (mv).\nFor an electron accelerated through potential V: λ = 1.227 / √V nm (or λ = 12.27 / √V Å).\nDavisson-Germer experiment confirmed the wave nature of electrons (electron diffraction using nickel crystal).',
          mr: 'डी ब्रोग्ली तरंगलांबी λ = h / p = h / mv. V व्होल्टने प्रत्वरित केलेल्या इलेक्ट्रॉनसाठी: λ = 1.227 / √V nm (किंवा 12.27 / √V Å). डेव्हिसन-जर्मर प्रयोगाने इलेक्ट्रॉनची तरंग प्रकृती सिद्ध केली.',
          hi: 'डी ब्रोग्ली तरंगदैर्ध्य λ = h / p = h / mv। V विभव से त्वरित इलेक्ट्रॉन हेतु: λ = 1.227 / √V nm (या 12.27 / √V Å)। डेविसन-जर्मर प्रयोग ने तरंग प्रकृति सिद्ध की।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Stopping potential V_s is independent of the intensity of incident radiation; it depends solely on frequency and metal work function.', mr: 'निरोधी विभव V_s प्रकाशाच्या तीव्रतेवर अवलंबून नसून फक्त वारंवारतेवर अवलंबून असतो.', hi: 'निरोधी विभव V_s आपतित विकिरण की तीव्रता पर निर्भर नहीं करता, केवल आवृत्ति पर निर्भर करता है।' },
    ],
    definitions: [
      { term: { en: 'Work Function (Φ₀)', mr: 'कार्य फलन (Work Function)', hi: 'कार्य फलन (Φ₀)' }, meaning: { en: 'Minimum energy required to liberate an electron from metal surface: Φ₀ = hν₀.', mr: 'धातूपृष्ठावरून इलेक्ट्रॉन बाहेर काढण्यासाठी लागणारी किमान ऊर्जा.', hi: 'धातु पृष्ठ से इलेक्ट्रॉन बाहर निकालने हेतु आवश्यक न्यूनतम ऊर्जा।' } },
    ],
    formulas: [
      { label: { en: 'Einstein’s Photoelectric Equation', mr: 'आइनस्टाइन समीकरण', hi: 'आइंस्टीन समीकरण' }, expression: 'K_max = h · (ν − ν₀) = e · V_s' },
      { label: { en: 'De Broglie Wavelength', mr: 'डी ब्रोग्ली सूत्र', hi: 'डी ब्रोग्ली सूत्र' }, expression: 'λ = h / (m · v) = h / √(2 · m · E)' },
      { label: { en: 'Electron Wavelength in Å', mr: 'इलेक्ट्रॉन तरंगलांबी (Å)', hi: 'इलेक्ट्रॉन तरंगदैर्ध्य' }, expression: 'λ = 12.27 / √V  Å' },
    ],
    quickRevision: [
      { en: 'Photon momentum p = E / c = h / λ; rest mass of photon is zero.', mr: 'फोटॅनचे वस्तुमान विरामअवस्थेत शून्य असते: m_0 = 0.', hi: 'फोटॉन का विराम द्रव्यमान शून्य होता है: m_0 = 0।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch12-atoms',
    subject: 'Physics',
    subBranch: 'Unit VI · Modern Physics',
    classLevel: '12',
    chapterNumber: 12,
    chapterKey: 'Atoms',
    title: {
      en: 'Atoms',
      mr: 'अणू (Atoms)',
      hi: 'परमाणु',
    },
    topics: [
      { en: 'Rutherford’s Alpha Scattering & Impact Parameter', mr: 'रदरफोर्डचा अल्फा प्रकीर्णन प्रयोग', hi: 'रदरफोर्ड का अल्फा प्रकीर्णन प्रयोग' },
      { en: 'Bohr’s Model of Hydrogen Atom (Radius, Velocity & Energy)', mr: 'बोहरचे हायड्रोजन अणूचे मॉडेल (त्रिज्य, वेग व ऊर्जा)', hi: 'बोहर का हाइड्रोजन परमाणु मॉडल (त्रिज्या, वेग व ऊर्जा)' },
      { en: 'Hydrogen Spectrum & Spectral Series (Lyman, Balmer, Paschen)', mr: 'हायड्रोजन स्पेक्ट्रम व वर्णपटल श्रेण्या (लायमन, बाल्मर)', hi: 'हाइड्रोजन स्पेक्ट्रम व स्पेक्ट्रमी श्रेणियाँ (लाइमन, बाल्मर)' },
    ],
    weightageNote: {
      en: 'High yield · 2–3 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 2–3 NEET प्रश्न',
      hi: 'उच्च भार · 2–3 NEET प्रश्न',
    },
    introduction: {
      en: 'Atomic structure models evolved from Thomson to Rutherford to Bohr. Bohr’s model successfully explains hydrogen atom radius (r ∝ n²/Z), velocity (v ∝ Z/n), total energy (E ∝ −Z²/n²), and spectral emission lines (Lyman, Balmer, Paschen, Brackett, Pfund).',
      mr: 'अणूच्या संरचनेसाठी थॉमसन, रदरफोर्ड व बोहरचे मॉडेल मांडले गेले. बोहर मॉडेलनुसार हायड्रोजन अणूची त्रिज्या r ∝ n²/Z, वेग v ∝ Z/n आणि ऊर्जा E ∝ −Z²/n² असते.',
      hi: 'परमाणु मॉडल थॉम्पसन से रदरफोर्ड और बोहर तक विकसित हुए। बोहर मॉडल त्रिज्या (r ∝ n²/Z), वेग (v ∝ Z/n) तथा ऊर्जा (E ∝ −Z²/n²) को स्पष्ट करता है।',
    },
    objectives: [
      { en: 'Calculate radius, speed, and energy for nth orbit of hydrogen-like ions.', mr: 'n व्या कक्षेची त्रिज्या, वेग व ऊर्जा काढणे.', hi: 'हाइड्रोजन सदृश आयनों की n-वीं कक्षा की त्रिज्या, वेग व ऊर्जा निकालना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Bohr’s Model & Hydrogen Spectrum', mr: '1. बोहरचे मॉडेल व हायड्रोजन स्पेक्ट्रम', hi: '1. बोहर मॉडल व हाइड्रोजन स्पेक्ट्रम' },
        body: {
          en: 'Bohr’s quantization condition: L = mvr = nh / (2π).\n• Radius r_n = 0.529 · (n² / Z) Å.\n• Velocity v_n = 2.18 × 10⁶ · (Z / n) m/s.\n• Total Energy E_n = −13.6 · (Z² / n²) eV.\n\nSpectral series for Hydrogen:\n1. Lyman series: ultraviolet region (n_1 = 1, n_2 = 2, 3, 4, …)\n2. Balmer series: visible region (n_1 = 2, n_2 = 3, 4, 5, …)\n3. Paschen series: infrared region (n_1 = 3)\n4. Brackett & Pfund series: infrared region (n_1 = 4 and 5).\n\nRydberg formula: 1/λ = R · Z² · [1/n₁² − 1/n₂²] where R ≈ 1.097 × 10⁷ m⁻¹.',
          mr: 'बोहरची अट: L = nh / 2π. त्रिज्या r_n = 0.529(n²/Z) Å. ऊर्जा E_n = −13.6(Z²/n²) eV.\nश्रेणी: लायमन (अल्ट्राव्हायोलेट, n₁=1), बाल्मर (दृश्य प्रकाश, n₁=2), पाश्चेन (इन्फ्रारेड, n₁=3).',
          hi: 'बोहर क्वांटमीकरण: L = nh / 2π। त्रिज्या r_n = 0.529(n²/Z) Å। ऊर्जा E_n = −13.6(Z²/n²) eV।\nश्रेणियाँ: लाइमन (UV, n₁=1), बाल्मर (दृश्य, n₁=2), पाश्चेन (IR, n₁=3)।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Ionisation energy of hydrogen ground state (n=1) is +13.6 eV; ground state total energy is −13.6 eV.', mr: 'हायड्रोजनच्या ग्राउंड स्टेटची आयनीकरण ऊर्जा +13.6 eV असते.', hi: 'हाइड्रोजन की मूल अवस्था की आयनन ऊर्जा +13.6 eV होती है।' },
    ],
    definitions: [
      { term: { en: 'Impact Parameter (b)', mr: 'इम्पॅक्ट पॅरामीटर (b)', hi: 'संघट्ट प्राचल (b)' }, meaning: { en: 'Perpendicular distance of velocity vector of alpha particle from central line of nucleus during scattering.', mr: 'अल्फा प्रकीर्णनात अणूच्या केंद्रापासून अल्फा कणाच्या मार्गाचे लंबरूप अंतर.', hi: 'प्रकीर्णन में अल्फा कण के वेग सदिश की नाभिक से लंबवत दूरी।' } },
    ],
    formulas: [
      { label: { en: 'Bohr Radius', mr: 'बोहर त्रिज्या सूत्र', hi: 'बोहर त्रिज्या' }, expression: 'r_n = 0.529 · (n² / Z)  Å' },
      { label: { en: 'Bohr Energy', mr: 'बोहर ऊर्जा सूत्र', hi: 'बोहर ऊर्जा' }, expression: 'E_n = −13.6 · (Z² / n²)  eV' },
      { label: { en: 'Rydberg Formula', mr: 'रिडबर्ग सूत्र', hi: 'रिडबर्ग सूत्र' }, expression: '1 / λ = R · Z² · (1 / n₁² − 1 / n₂²)' },
    ],
    quickRevision: [
      { en: 'Total energy is negative (bound state); kinetic energy is equal to magnitude of total energy (K = −E); potential energy is twice of total energy (U = 2E).', mr: 'गतिक ऊर्जा एकूण ऊर्जेएवढी (धन) असते; पोटेन्शियल ऊर्जा दुप्पट असते.', hi: 'गतिज ऊर्जा कुल ऊर्जा के परिमाण के बराबर (K = −E); स्थितिज ऊर्जा कुल ऊर्जा की दोगुनी (U = 2E) होती है।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch13-nuclei',
    subject: 'Physics',
    subBranch: 'Unit VI · Modern Physics',
    classLevel: '12',
    chapterNumber: 13,
    chapterKey: 'Nuclei',
    title: {
      en: 'Nuclei',
      mr: 'केंद्रक (Nuclei)',
      hi: 'नाभिक',
    },
    topics: [
      { en: 'Atomic Mass Unit, Nuclear Density & Radius R = R₀ A^(1/3)', mr: 'अणुवस्तुमान एकक, केंद्राची घनता व त्रिज्या सूत्र', hi: 'परमाणु द्रव्यमान मात्रक, नाभिकीय घनत्व व त्रिज्या R = R₀ A^(1/3)' },
      { en: 'Mass Defect, Binding Energy & Binding Energy per Nucleon Curve', mr: 'वस्तुमान त्रुटी, बंधन ऊर्जा व प्रति न्युक्लिओन बंधन ऊर्जा', hi: 'द्रव्यमान क्षति, बंधन ऊर्जा व प्रति न्यूक्लियन बंधन ऊर्जा वक्र' },
      { en: 'Radioactivity (α, β, γ decay) & Nuclear Fission/Fusion', mr: 'किरणोत्सर्ग (α, β, γ क्षय) व केंद्रकीय विखंडन/संलयन', hi: 'रेडियोएक्टिवता (α, β, γ क्षय) व नाभिकीय विखंडन/सलयन' },
    ],
    weightageNote: {
      en: 'High yield · 2–3 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 2–3 NEET प्रश्न',
      hi: 'उच्च भार · 2–3 NEET प्रश्न',
    },
    introduction: {
      en: 'Nucleus consists of protons and neutrons (nucleons). Key topics include nuclear radius R = R₀ A^(1/3) (density is constant and independent of mass number A!), mass defect (Δm), binding energy per nucleon curve (peak at Fe-56), and radioactive decay law.',
      mr: 'केंद्रकात प्रोटॉन व न्यूट्रॉन असतात. केंद्राची त्रिज्या R = R₀ A^(1/3) नुसार बदलते, पण केंद्रकीय घनता सर्व अणूंसाठी समान असते. वस्तुमान त्रुटी (Δm) व बंधन ऊर्जा हे नीटचे कळीचे मुद्दे आहेत.',
      hi: 'नाभिक में प्रोटॉन व न्यूट्रॉन होते हैं। त्रिज्या R = R₀ A^(1/3); नाभिकीय घनत्व द्रव्यमान संख्या A से स्वतंत्र एवं नियत होता है। द्रव्यमान क्षति व बंधन ऊर्जा मुख्य बिंदु हैं।',
    },
    objectives: [
      { en: 'Calculate mass defect, binding energy, and Q-value of nuclear reactions.', mr: 'वस्तुमान त्रुटी व बंधन ऊर्जा अचूक काढणे.', hi: 'द्रव्यमान क्षति, बंधन ऊर्जा व Q-मान की गणना करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Nuclear Radius, Mass Defect & Binding Energy', mr: '1. केंद्रकीय त्रिज्या, वस्तुमान त्रुटी व बंधन ऊर्जा', hi: '1. नाभिकीय त्रिज्या, द्रव्यमान क्षति व बंधन ऊर्जा' },
        body: {
          en: '• Nuclear radius R = R₀ A^(1/3) where R₀ ≈ 1.2 × 10⁻¹⁵ m (1.2 fm). Nuclear density is extremely high (~2.3 × 10¹⁷ kg/m³) and independent of A!\n• Mass defect Δm = [Z m_p + (A − Z) m_n] − M_nucleus.\n• Total Binding Energy BE = Δm · c² (in amu, 1 amu ≈ 931.5 MeV).\n• Binding Energy per Nucleon (BE/A): Higher BE/A means higher nuclear stability. Iron (Fe-56) has maximum stability (~8.8 MeV/nucleon).\n• Radioactive decay law: N(t) = N₀ e^(−λt). Half-life t_1/2 = 0.693 / λ. Mean life τ = 1 / λ = 1.44 t_1/2.',
          mr: '• त्रिज्या R = R₀ A^(1/3) (R₀ ≈ 1.2 fm). केंद्रकीय घनता वस्तुमान संख्येवर (A) अवलंबून नसते व अत्यंत जास्त असते (~10¹⁷ kg/m³).\n• बंधन ऊर्जा BE = Δm × 931.5 MeV. Fe-56 ला सर्वाधिक स्थायी मानले जाते (~8.8 MeV/nucleon).\n• अर्धआयुष्य t_1/2 = 0.693 / λ.',
          hi: '• त्रिज्या R = R₀ A^(1/3) (R₀ ≈ 1.2 fm)। नाभिकीय घनत्व A से स्वतंत्र होता है (~10¹⁷ kg/m³)।\n• बंधन ऊर्जा BE = Δm × 931.5 MeV। Fe-56 सर्वाधिक स्थायी है (~8.8 MeV/न्यून)। अर्धायु t_1/2 = 0.693 / λ।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Nuclear force is strong, short-range, attractive, charge-independent, and non-central (stronger than electrostatic repulsion between protons).', mr: 'केंद्रकीय बल हे सर्वात प्रबळ, अल्प-अंतराचे, आवेश-निरपेक्ष व अ-केंद्रीय असते.', hi: 'नाभिकीय बल प्रकृति का सबसे प्रबल, लघु-परासी, आवेश-स्वतंत्र तथा अ-केंद्रीय बल है।' },
    ],
    definitions: [
      { term: { en: 'Mass Defect (Δm)', mr: 'वस्तुमान त्रुटी (Δm)', hi: 'द्रव्यमान क्षति' }, meaning: { en: 'Difference between total mass of nucleons and actual mass of the nucleus.', mr: 'न्युक्लिओन्सच्या वैयक्तिक वस्तुमानाची बेरीज व प्रत्यक्ष केंद्रकाचे वस्तुमान यातील फरक.', hi: 'न्यूक्लियनों के कुल द्रव्यमान और नाभिक के वास्तविक द्रव्यमान का अंतर।' } },
    ],
    formulas: [
      { label: { en: 'Nuclear Radius', mr: 'केंद्रकीय त्रिज्या सूत्र', hi: 'नाभिकीय त्रिज्या' }, expression: 'R = R₀ · A^(1/3)   (R₀ ≈ 1.2 fm)' },
      { label: { en: 'Mass Defect', mr: 'वस्तुमान त्रुटी सूत्र', hi: 'द्रव्यमान क्षति' }, expression: 'Δm = [Z · m_p + (A − Z) · m_n] − M' },
      { label: { en: 'Binding Energy', mr: 'बंधन ऊर्जा सूत्र', hi: 'बंधन ऊर्जा' }, expression: 'BE = Δm (in amu) · 931.5 MeV' },
      { label: { en: 'Radioactive Decay', mr: 'किरणोत्सर्ग क्षय सूत्र', hi: 'रेडियोएक्टिव क्षय' }, expression: 'N(t) = N₀ · e^(−λ · t)   |   t_1/2 = 0.693 / λ' },
    ],
    quickRevision: [
      { en: 'In alpha decay, mass number decreases by 4 and atomic number decreases by 2 (A → A−4, Z → Z−2).', mr: 'अल्फा क्षयात A ने 4 व Z ने 2 घट होते.', hi: 'अल्फा क्षय में A में 4 तथा Z में 2 की कमी होती है।' },
    ],
    isPremium: false,
  },
  {
    id: 'phy-12-ch14-semiconductors',
    subject: 'Physics',
    subBranch: 'Unit VI · Modern Physics',
    classLevel: '12',
    chapterNumber: 14,
    chapterKey: 'Semiconductor Electronics: Materials, Devices and Simple Circuits',
    title: {
      en: 'Semiconductor Electronics',
      mr: 'अर्धवाहक इलेक्ट्रॉनिक्स (Semiconductors)',
      hi: 'अर्धचालक इलेक्ट्रॉनिकी',
    },
    topics: [
      { en: 'Energy Bands in Solids (Insulators, Conductors, Semiconductors)', mr: 'घनपदार्थांमधील ऊर्जा पट्टे (बँड्स)', hi: 'ठोसों में ऊर्जा बैंड (चालक, कुचालक, अर्धचालक)' },
      { en: 'Intrinsic & Extrinsic Semiconductors (n-type & p-type)', mr: 'अंतर्निहत व बाह्य अर्धवाहक (n-type व p-type)', hi: 'निज व अपद्रव्य अर्धचालक (n-टाइप व p-टाइप)' },
      { en: 'p-n Junction Diode, Characteristics & Rectifiers', mr: 'p-n जंक्शन डायोड, वैशिष्ट्ये व रेक्टिफायर', hi: 'p-n संधि डायोड, अभिलाक्षणिक व दिष्टकारी' },
      { en: 'Optoelectronic Devices (Photodiode, LED, Solar Cell) & Logic Gates', mr: 'प्रकाशीय उपकरणे (LED, सोलर सेल) व लॉजिक गेट्स', hi: 'प्रकाशीय युक्तियाँ (LED, सोलर सेल) व लॉजिक गेट' },
    ],
    weightageNote: {
      en: 'Highest yield in Modern Physics · 3–4 NEET questions every year',
      mr: 'आधुनिक भौतिकशास्त्रातील सर्वाधिक महत्त्वाचे · 3–4 NEET प्रश्न',
      hi: 'आधुनिक भौतिकी में सर्वाधिक महत्वपूर्ण · 3–4 NEET प्रश्न',
    },
    introduction: {
      en: 'Semiconductor electronics is an absolute powerhouse for NEET scoring. Key topics include energy band gaps, n-type (pentavalent impurity like P, As, Sb) vs p-type (trivalent impurity like B, Al, In), p-n junction diode forward/reverse biasing, half-wave & full-wave rectifiers, and logic gates (AND, OR, NOT, NAND, NOR).',
      mr: 'अर्धवाहक इलेक्ट्रॉनिक्स नीट परीक्षेत हमखास गुण देणारे प्रकरण आहे. ऊर्जा बँड, n-type व p-type अर्धवाहक, p-n जंक्शन डायोड, रेक्टिफायर (दिग्दर्शक) आणि लॉजिक गेट्स यांचे पाठांतर करणे अत्यंत फायदेशीर ठरते.',
      hi: 'अर्धचालक इलेक्ट्रॉनिकी NEET में सर्वाधिक अंकदायी है। ऊर्जा बैंड, n-टाइप व p-टाइप अर्धचालक, p-n संधि डायोड, दिष्टकारी (Rectifier) और लॉजिक गेट्स से हर साल प्रश्न होते हैं।',
    },
    objectives: [
      { en: 'Determine output waveforms for half-wave and full-wave rectifiers.', mr: 'हाफ-वेव्ह व फुल-वेव्ह रेक्टिफायरची कार्यपद्धती ओळखणे.', hi: 'अर्ध-तरंग व पूर्ण-तरंग दिष्टकारी की कार्यप्रणाली समझना।' },
      { en: 'Evaluate truth tables for complex combinations of logic gates.', mr: 'लॉजिक गेट्सचे ट्रूथ टेबल आणि आउटपुट काढणे.', hi: 'लॉजिक गेट्स की सत्यता सारणी हल करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Semiconductors & p-n Junction Diode', mr: '1. अर्धवाहक व p-n जंक्शन डायोड', hi: '1. अर्धचालक तथा p-n संधि डायोड' },
        body: {
          en: '• Intrinsic semiconductor: Pure Si or Ge. Number of electrons n_e = number of holes n_h = n_i.\n• n-type: Doped with pentavalent impurity (P, As, Sb) → electrons are majority carriers (n_e ≫ n_h).\n• p-type: Doped with trivalent impurity (B, Al, In) → holes are majority carriers (n_h ≫ n_e).\n• Mass action law: n_e · n_h = n_i².\n• p-n Junction Forward Bias: p-side connected to positive terminal, n-side to negative → depletion layer NARROWs, resistance is low, current flows easily.\n• p-n Junction Reverse Bias: p-side connected to negative terminal, n-side to positive → depletion layer WIDENs, high resistance, only tiny leakage current flows.',
          mr: '• n-type: पंचसंयुजी अशुद्धता (P, As) → इलेक्ट्रॉन बहुसंख्य (n_e ≫ n_h).\n• p-type: त्रिसंयुजी अशुद्धता (B, Al) → छिद्रे बहुसंख्य (n_h ≫ n_e).\n• सूत्र: n_e · n_h = n_i².\n• फॉरवर्ड बायस: p-टर्मिनल धन व n-टर्मिनल ऋणाशी जोडल्यास अवक्षय थर (depletion layer) कमी होतो व प्रवाह वाहतो.',
          hi: '• n-टाइप: पंचसंयोजी अशुद्धि (P, As) → इलेक्ट्रॉन बहुसंख्यक (n_e ≫ n_h)।\n• p-टाइप: त्रिसंयोजी अशुद्धि (B, Al) → कोटर बहुसंख्यक (n_h ≫ n_e)।\n• नियम: n_e · n_h = n_i²।\n• अग्र अभिनति (Forward bias): अवक्षय परत पतली होती है और धारा आसानी से बहती है।',
        },
      },
      {
        heading: { en: '2. Rectifiers & Logic Gates', mr: '2. रेक्टिफायर व लॉजिक गेट्स', hi: '2. दिष्टकारी व लॉजिक गेट' },
        body: {
          en: '• Rectifier: Converts AC to DC. Half-wave rectifier uses 1 diode (efficiency ~40.6%); Full-wave rectifier uses 2 diodes with center-tap transformer or 4 diodes in bridge configuration (efficiency ~81.2%).\n• Logic Gates:\n  - AND: Y = A · B (output 1 only if both inputs are 1).\n  - OR: Y = A + B (output 1 if any input is 1).\n  - NOT: Y = Ā (inverter).\n  - NAND: Y = A · B (AND followed by NOT).\n  - NOR: Y = A + B (OR followed by NOT).\n  - NAND and NOR are called UNIVERSAL GATES because any logic circuit can be built using them alone.',
          mr: '• रेक्टिफायर: AC चे DC मध्ये रूपांतर करतो. हाफ-वेव्ह (1 डायोड), फुल-वेव्ह (2 किंवा 4 डायोड, दक्षता ~81.2%).\n• लॉजिक गेट्स: AND, OR, NOT, NAND, NOR. NAND व NOR यांना सार्वत्रिक गेट्स (Universal gates) म्हणतात.',
          hi: '• दिष्टकारी: AC को DC में बदलता है। अर्ध-तरंग (1 डायोड); पूर्ण-तरंग (2 या 4 डायोड, दक्षता ~81.2%)।\n• लॉजिक गेट्स: AND, OR, NOT, NAND, NOR। NAND व NOR को सार्वत्रिक गेट (Universal gates) कहा जाता है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'NAND and NOR gates are universal gates; any boolean expression can be implemented using only NAND or only NOR gates.', mr: 'NAND व NOR हे सार्वत्रिक गेट्स आहेत, कारण त्यांच्यापासून इतर सर्व गेट्स तयार करता येतात.', hi: 'NAND व NOR सार्वत्रिक गेट हैं क्योंकि इनसे सभी अन्य गेट बनाए जा सकते हैं।' },
    ],
    definitions: [
      { term: { en: 'Depletion Region', mr: 'अवक्षय प्रदेश (Depletion Region)', hi: 'अवक्षय क्षेत्र' }, meaning: { en: 'Region around p-n junction devoid of free mobile charge carriers, containing immobile ionised donors and acceptors.', mr: 'p-n जंक्शनजवळील अशी जागा जिथे मुक्त चार्ज carriers नसतात, फक्त आयन्स असतात.', hi: 'p-n संधि के दोनों ओर का वह क्षेत्र जहाँ मुक्त आवेश वाहक नहीं होते।' } },
    ],
    formulas: [
      { label: { en: 'Mass Action Law (Semiconductors)', mr: 'मास ॲक्शन नियम', hi: 'द्रव्य अनुपाती नियम' }, expression: 'n_e · n_h = n_i²' },
      { label: { en: 'AND Gate Boolean', mr: 'AND गेट समीकरण', hi: 'AND गेट' }, expression: 'Y = A · B' },
      { label: { en: 'OR Gate Boolean', mr: 'OR गेट समीकरण', hi: 'OR गेट' }, expression: 'Y = A + B' },
      { label: { en: 'NOT Gate Boolean', mr: 'NOT गेट समीकरण', hi: 'NOT गेट' }, expression: 'Y = Ā' },
    ],
    quickRevision: [
      { en: 'Energy band gap E_g for Germanium is ~0.7 eV; for Silicon it is ~1.1 eV.', mr: 'जर्मेनियमचा बँड गॅप ~0.7 eV व सिलिकॉनचा ~1.1 eV असतो.', hi: 'जर्मेनियम का ऊर्जा अंतराल ~0.7 eV तथा सिलिकॉन का ~1.1 eV होता है।' },
    ],
    isPremium: false,
  },
];

export const PHYSICS_CLASS_12_PART_2: ChapterMaterial[] = [];
