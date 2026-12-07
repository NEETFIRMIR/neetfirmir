import type { ChapterMaterial } from '../types';

/**
 * Complete Class 12 Chemistry (NCERT Rationalized Syllabus for NEET-UG)
 * Part 1: Physical & Inorganic Chemistry — Chapters 1 to 5
 */
export const CHEMISTRY_CLASS_12_PART_1: ChapterMaterial[] = [
  {
    id: 'chem-12-ch1-solutions',
    subject: 'Chemistry',
    subBranch: 'Physical Chemistry',
    classLevel: '12',
    chapterNumber: 1,
    chapterKey: 'Solutions',
    title: {
      en: 'Solutions',
      mr: 'द्रावणे',
      hi: 'विलयन',
    },
    topics: [
      { en: 'Concentration Terms (Molarity, Molality, Mole Fraction, ppm)', mr: 'संहतीची एकके (मोलॅरिटी, मोलॅलिटी, मोल अंश, ppm)', hi: 'सांद्रता पद (मोलरता, मोललता, मोल अंश, ppm)' },
      { en: 'Henry’s Law & Raoult’s Law (Ideal vs Non-Ideal Solutions)', mr: 'हेन्रीचा नियम व राऊल्टचा नियम (आदर्श व अनादर्श द्रावणे)', hi: 'हेनरी नियम व राउल्ट नियम (आदर्श व अनादर्श विलयन)' },
      { en: 'Azeotropes & Colligative Properties (RLVP, ΔTb, ΔTf, π)', mr: 'अ‍ॅझिओट्रोप्स व संख्यात्मक गुणधर्म', hi: 'स्थिरक्वाथी व अणुसंख्य गुणधर्म' },
      { en: 'Abnormal Molar Mass & van’t Hoff Factor (i)', mr: 'असामान्य मोलर वस्तुमान व व्हॅन्ट हॉफ घटक (i)', hi: 'असामान्य मोलर द्रव्यमान व वांट हॉफ गुणांक (i)' },
    ],
    weightageNote: {
      en: 'High yield · 2–3 numerical NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 2–3 गणिती NEET प्रश्न',
      hi: 'उच्च भार · सामान्यतः 2–3 आंकिक NEET प्रश्न',
    },
    introduction: {
      en: 'Solutions are homogeneous mixtures of two or more components. This chapter covers temperature-independent concentration units, gas solubility (Henry’s law), vapour pressure (Raoult’s law), four colligative properties, and the van’t Hoff factor for electrolytes.',
      mr: 'द्रावण हे दोन किंवा अधिक घटकांचे एकसंध मिश्रण असते. यात संहतीची एकके, हेन्रीचा व राऊल्टचा नियम, चार संख्यात्मक गुणधर्म आणि व्हॅन्ट हॉफ घटक (i) यांचा सविस्तर अभ्यास आहे.',
      hi: 'विलयन दो या अधिक अवयवों का समांगी मिश्रण है। इसमें सांद्रता इकाइयाँ, हेनरी व राउल्ट नियम, चार अणुसंख्य गुणधर्म तथा वांट हॉफ गुणांक का अध्ययन है।',
    },
    objectives: [
      { en: 'Differentiate temperature-dependent vs independent concentration units.', mr: 'तापमानावर अवलंबून नसणारी संहती एकके ओळखणे.', hi: 'ताप-स्वतंत्र सांद्रता इकाइयों को पहचानना।' },
      { en: 'Apply van’t Hoff factor in all four colligative property formulas.', mr: 'सर्व संख्यात्मक गुणधर्मांत व्हॅन्ट हॉफ घटक (i) अचूक वापरणे.', hi: 'अणुसंख्य गुणधर्मों में वांट हॉफ गुणांक (i) का प्रयोग करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Concentration, Henry’s Law & Raoult’s Law', mr: '1. संहती, हेन्रीचा व राऊल्टचा नियम', hi: '1. सांद्रता, हेनरी व राउल्ट नियम' },
        body: {
          en: 'Mass %, ppm, mole fraction (x), and molality (m) are INDEPENDENT of temperature; Molarity (M) depends on temperature because volume changes.\n\nHenry’s Law: p = K_H · x. Higher K_H = LOWER solubility of gas at given pressure. K_H increases with temperature (aquatic life is more comfortable in cold water). Applications: soda bottles, scuba divers (He added to avoid bends), anoxia at high altitudes.\n\nRaoult’s Law: Ideal solutions (ΔH_mix = 0, ΔV_mix = 0): n-hexane + n-heptane, bromoethane + chloroethane, benzene + toluene.\n• Positive deviation (ΔH_mix > 0, ΔV_mix > 0; minimum boiling azeotrope): ethanol + acetone, ethanol + water, CS₂ + acetone.\n• Negative deviation (ΔH_mix < 0, ΔV_mix < 0; maximum boiling azeotrope): phenol + aniline, chloroform + acetone, HNO₃ + water (68% HNO₃).',
          mr: 'मोलॅलिटी (m), मोल अंश (x), mass % व ppm तापमानावर अवलंबून नसतात; मोलॅरिटी (M) तापमानानुसार बदलते.\n\nहेन्रीचा नियम: p = K_H · x (जास्त K_H = कमी विद्राव्यता).\n• धन विचलन (किमान उत्कलन अ‍ॅझिओट्रोप): इथेनॉल + अ‍ॅसिटोन, CS₂ + अ‍ॅसिटोन.\n• ऋण विचलन (कमाल उत्कलन अ‍ॅझिओट्रोप): क्लोरोफॉर्म + अ‍ॅसिटोन, फिनॉल + अ‍ॅनिलिन.',
          hi: 'मोललता (m), मोल अंश (x), द्रव्यमान % व ppm ताप पर निर्भर नहीं करते।\n\nहेनरी नियम: p = K_H · x (अधिक K_H = कम विलेयता)। धनात्मक विचलन: एथेनॉल + एसीटोन; ऋणात्मक विचलन: क्लोरोफॉर्म + एसीटोन, फीनॉल + ऐनिलीन।',
        },
      },
      {
        heading: { en: '2. Colligative Properties & van’t Hoff Factor', mr: '2. संख्यात्मक गुणधर्म व व्हॅन्ट हॉफ घटक', hi: '2. अणुसंख्य गुणधर्म व वांट हॉफ गुणांक' },
        body: {
          en: 'Colligative properties depend ONLY on the number of solute particles, NOT their nature: (1) Relative lowering of vapour pressure, (2) Elevation of boiling point (ΔTb), (3) Depression of freezing point (ΔTf — ethylene glycol antifreeze), (4) Osmotic pressure (π = iCRT — best for molar mass of polymers & proteins because it works at room temperature).\n\n0.9% (w/v) NaCl is isotonic with human blood plasma. Reverse osmosis (pressure > π) desalinates seawater using cellulose acetate membrane.\n\nDissociation: i = 1 + (n − 1)α  (i > 1). Association (e.g., acetic acid dimer in benzene): i = 1 + (1/n − 1)α  (i < 1).',
          mr: 'संख्यात्मक गुणधर्म फक्त द्राव्याच्या कणांच्या संख्येवर अवलंबून असतात. प्रथिने व बहुवारिकांचे मोलर वस्तुमान काढण्यासाठी परासरण दाब (π = iCRT) सर्वोत्तम असतो. 0.9% (w/v) NaCl मानवी रक्ताशी समपरासरी (isotonic) असते.',
          hi: 'अणुसंख्य गुणधर्म केवल विलेय कणों की संख्या पर निर्भर करते हैं। प्रोटीन/बहुलक के मोलर द्रव्यमान हेतु परासरण दाब (π = iCRT) सर्वोत्तम है। 0.9% (w/v) NaCl रक्त के समपरासरी है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'For pure water: K_b = 0.52 K kg mol⁻¹ and K_f = 1.86 K kg mol⁻¹.', mr: 'शुद्ध पाण्यासाठी: K_b = 0.52 आणि K_f = 1.86 K kg mol⁻¹.', hi: 'शुद्ध जल हेतु: K_b = 0.52 तथा K_f = 1.86 K kg mol⁻¹।' },
    ],
    definitions: [
      { term: { en: 'Azeotrope', mr: 'अ‍ॅझिओट्रोप (स्थिरक्वाथी)', hi: 'स्थिरक्वाथी मिश्रण' }, meaning: { en: 'Binary mixture having the same composition in liquid and vapour phase and boiling at a constant temperature (cannot be separated by fractional distillation).', mr: 'द्रव व बाष्प अवस्थेत समान प्रमाण असलेले व स्थिर तापमानाला उकळणारे मिश्रण.', hi: 'द्रव व वाष्प प्रावस्था में समान संघटन वाला स्थिर ताप पर उबलने वाला मिश्रण।' } },
    ],
    formulas: [
      { label: { en: 'Henry’s Law', mr: 'हेन्रीचा नियम', hi: 'हेनरी नियम' }, expression: 'p = K_H · x' },
      { label: { en: 'Boiling / Freezing Point', mr: 'उत्कलन / गोठणांक बदल', hi: 'क्वथनांक / हिमांक' }, expression: 'ΔTb = i · Kb · m   |   ΔTf = i · Kf · m' },
      { label: { en: 'Osmotic Pressure', mr: 'परासरण दाब', hi: 'परासरण दाब' }, expression: 'π = i · C · R · T', unit: 'atm / bar' },
      { label: { en: 'van’t Hoff Factor', mr: 'व्हॅन्ट हॉफ घटक', hi: 'वांट हॉफ गुणांक' }, expression: 'i = Normal Molar Mass / Abnormal Molar Mass' },
    ],
    quickRevision: [
      { en: 'Higher i × m value ⇒ higher ΔTb, higher π, LOWER freezing point, LOWER vapour pressure.', mr: 'जास्त i × m ⇒ जास्त उत्कलनांक, जास्त π, कमी गोठणांक, कमी बाष्पदाब.', hi: 'अधिक i × m ⇒ अधिक क्वथनांक व π, कम हिमांक व वाष्पदाब।' },
    ],
    isPremium: false,
  },
  {
    id: 'chem-12-ch2-electrochem',
    subject: 'Chemistry',
    subBranch: 'Physical Chemistry',
    classLevel: '12',
    chapterNumber: 2,
    chapterKey: 'Electrochemistry',
    title: {
      en: 'Electrochemistry',
      mr: 'विद्युतरसायनशास्त्र',
      hi: 'वैद्युतरसायन',
    },
    topics: [
      { en: 'Galvanic Cell, SHE & Nernst Equation', mr: 'गॅल्व्हॅनिक घट, SHE व नर्न्स्ट समीकरण', hi: 'गैल्वैनी सेल, SHE व नेर्न्स्ट समीकरण' },
      { en: 'Conductance, Molar Conductivity & Kohlrausch’s Law', mr: 'वाहकता, मोलर वाहकता व कोलराऊशचा नियम', hi: 'चालकता, मोलर चालकता व कोलराउश नियम' },
      { en: 'Faraday’s Laws of Electrolysis', mr: 'फॅराडेचे विद्युतअपघटनाचे नियम', hi: 'फैराडे के वैद्युतअपघटन नियम' },
      { en: 'Batteries, Fuel Cells & Corrosion', mr: 'बॅटऱ्या, इंधन घट व गंजणे', hi: 'बैटरियाँ, ईंधन सेल व संक्षारण' },
    ],
    weightageNote: {
      en: 'High yield · 2–4 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 2–4 NEET प्रश्न',
      hi: 'उच्च भार · 2–4 NEET प्रश्न',
    },
    introduction: {
      en: 'Electrochemistry links electrical energy and chemical reactions. Key NEET topics include the Nernst equation, ΔG° = −nFE°_cell, conductivity variations on dilution, Kohlrausch’s law, Faraday’s laws, and H₂–O₂ fuel cell.',
      mr: 'विद्युतरसायनशास्त्र विद्युत ऊर्जा व रासायनिक अभिक्रियांचा संबंध अभ्यासते. नर्न्स्ट समीकरण, ΔG° = −nFE°_cell, कोलराऊशचा नियम आणि फॅराडेचे नियम हे मुख्य मुद्दे आहेत.',
      hi: 'वैद्युतरसायन विद्युत ऊर्जा और रासायनिक अभिक्रियाओं का संबंध है। नेर्न्स्ट समीकरण, कोलराउश नियम, फैराडे नियम व ईंधन सेल प्रमुख विषय हैं।',
    },
    objectives: [
      { en: 'Compute cell EMF using the Nernst equation at 298 K.', mr: '298 K वर नर्न्स्ट समीकरणाने EMF काढणे.', hi: '298 K पर नेर्न्स्ट समीकरण से सेल EMF निकालना।' },
      { en: 'Solve Faraday’s electrolysis mass problems.', mr: 'फॅराडेच्या नियमावरून जमा झालेल्या पदार्थाचे वस्तुमान काढणे.', hi: 'फैराडे नियम से निक्षेपित द्रव्यमान निकालना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Nernst Equation & Thermodynamics', mr: '1. नर्न्स्ट समीकरण व ऊष्मागतिकी', hi: '1. नेर्न्स्ट समीकरण व ऊष्मागतिकी' },
        body: {
          en: 'In a galvanic cell (LOAN: Left = Oxidation = Anode = Negative). E°_cell = E°_cathode − E°_anode (both as standard reduction potentials). E°_cell is an INTENSIVE property, while ΔG° is EXTENSIVE.\n\nAt 298 K: E_cell = E°_cell − (0.0591 / n) log Q. At equilibrium, E_cell = 0 so E°_cell = (0.0591 / n) log K_c.\nGibbs energy: Δ_rG° = −nFE°_cell = −RT ln K_c (spontaneous when E_cell > 0, ΔG < 0).',
          mr: 'गॅल्व्हॅनिक घटात: डावीकडे ऑक्सिडीकरण (अ‍ॅनोड, ऋण). E°_cell = E°_cathode − E°_anode. समतोलावर E_cell = 0. ΔG° = −nFE°_cell.',
          hi: 'गैल्वैनी सेल (LOAN): बाएँ ऑक्सीकरण (एनोड, ऋणात्मक)। E°_cell = E°_cathode − E°_anode। ΔG° = −nFE°_cell।',
        },
      },
      {
        heading: { en: '2. Conductivity, Electrolysis & Batteries', mr: '2. वाहकता, विद्युतअपघटन व बॅटऱ्या', hi: '2. चालकता, वैद्युतअपघटन व बैटरियाँ' },
        body: {
          en: 'On dilution: Conductivity (κ) ALWAYS DECREASES (fewer ions per unit volume), whereas Molar conductivity (Λ_m = κ × 1000 / M) ALWAYS INCREASES.\n• Strong electrolytes: Debye-Hückel-Onsager equation Λ_m = Λ°_m − A√c.\n• Weak electrolytes: Kohlrausch’s law Λ°_m = ν₊λ°₊ + ν₋λ°₋; α = Λ_m / Λ°_m; K_a = cα² / (1 − α).\n\nFaraday’s law: 1 F ≈ 96487 C mol⁻¹ (usually 96500 C). Charge for 1 mol MnO₄⁻ → Mn²⁺ is 5 F; Cr₂O₇²⁻ → 2Cr³⁺ is 6 F.\n\nLead storage battery uses Pb anode, PbO₂ cathode, and 38% H₂SO₄. Mercury cell gives constant ~1.35 V (overall reaction involves no ion whose concentration changes). H₂–O₂ fuel cell was used in Apollo space programme (~70% efficiency).',
          mr: 'विरलीकरण केल्यास: वाहकता (κ) नेहमी घटते, तर मोलर वाहकता (Λ_m) नेहमी वाढते. 1 F ≈ 96500 C.\n\nमर्क्युरी घट स्थिर 1.35 V देतो. लेड स्टोरेज बॅटरीत 38% H₂SO₄ असते. H₂–O₂ इंधन घट अपोलो मोहिमेत वापरला गेला.',
          hi: 'तनुता बढ़ाने पर चालकता (κ) घटती है, किंतु मोलर चालकता (Λ_m) बढ़ती है। 1 F ≈ 96500 C। मर्करी सेल स्थिर 1.35 V देता है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Stronger oxidising agent has MORE POSITIVE E°_red (F₂ is strongest, +2.87 V). Stronger reducing agent has MORE NEGATIVE E°_red (Li is strongest, −3.05 V).', mr: 'जास्त धन E° ⇒ प्रबळ ऑक्सिडीकारक (F₂); जास्त ऋण E° ⇒ प्रबळ क्षपणक (Li).', hi: 'अधिक धनात्मक E° ⇒ प्रबल ऑक्सीकारक (F₂); अधिक ऋणात्मक E° ⇒ प्रबल अपचायक (Li)।' },
    ],
    definitions: [
      { term: { en: 'Cell Constant (G*)', mr: 'घट स्थिरांक (G*)', hi: 'सेल स्थिरांक (G*)' }, meaning: { en: 'Ratio of distance between electrodes to area of cross-section: G* = l / A = R · κ.', mr: 'इलेक्ट्रोडमधील अंतर व छेदक्षेत्रफळाचे गुणोत्तर: G* = l / A = R · κ.', hi: 'इलेक्ट्रोडों की दूरी और अनुप्रस्थ काट क्षेत्रफल का अनुपात: l / A = R · κ।' } },
    ],
    formulas: [
      { label: { en: 'Nernst Equation (298 K)', mr: 'नर्न्स्ट समीकरण', hi: 'नेर्न्स्ट समीकरण' }, expression: 'E_cell = E°_cell − (0.0591 / n) log Q' },
      { label: { en: 'Gibbs Free Energy', mr: 'गिब्ज मुक्त ऊर्जा', hi: 'गिब्स ऊर्जा' }, expression: 'ΔG° = −n · F · E°_cell' },
      { label: { en: 'Molar Conductivity', mr: 'मोलर वाहकता', hi: 'मोलर चालकता' }, expression: 'Λ_m = (κ × 1000) / M', unit: 'S cm² mol⁻¹' },
      { label: { en: 'Faraday’s First Law', mr: 'फॅराडेचा पहिला नियम', hi: 'फैराडे प्रथम नियम' }, expression: 'w = (M · I · t) / (n · F)' },
    ],
    quickRevision: [
      { en: 'In electrolysis of aqueous NaCl, H₂ forms at cathode and Cl₂ forms at anode (due to overpotential of O₂).', mr: 'जलीय NaCl विद्युतअपघटनात कॅथोडवर H₂ व अ‍ॅनोडवर Cl₂ मिळतो.', hi: 'जलीय NaCl वैद्युतअपघटन में कैथोड पर H₂ व एनोड पर Cl₂ बनती है।' },
    ],
    isPremium: false,
  },
  {
    id: 'chem-12-ch3-kinetics',
    subject: 'Chemistry',
    subBranch: 'Physical Chemistry',
    classLevel: '12',
    chapterNumber: 3,
    chapterKey: 'Chemical Kinetics',
    title: {
      en: 'Chemical Kinetics',
      mr: 'रासायनिक गतिकी',
      hi: 'रासायनिक बलगतिकी',
    },
    topics: [
      { en: 'Rate of Reaction, Rate Law, Order & Molecularity', mr: 'अभिक्रिया वेग, वेग नियम, क्रम व रेणुकता', hi: 'अभिक्रिया वेग, वेग नियम, कोटि व आण्विकता' },
      { en: 'Zero-Order & First-Order Integrated Rate Equations & Half-Life', mr: 'शून्य व प्रथम क्रम अभिक्रिया आणि अर्धआयुष्यकाळ', hi: 'शून्य व प्रथम कोटि अभिक्रियाएँ और अर्धायु' },
      { en: 'Arrhenius Equation, Activation Energy & Catalyst', mr: 'अ‍ॅरहेनियस समीकरण, सक्रियण ऊर्जा व उत्प्रेरक', hi: 'आरेनियस समीकरण, सक्रियण ऊर्जा व उत्प्रेरक' },
    ],
    weightageNote: {
      en: 'High yield · 2–3 direct numerical NEET questions',
      mr: 'हमखास गुण · 2–3 गणिती NEET प्रश्न',
      hi: 'अंकदायी · 2–3 सीधे आंकिक NEET प्रश्न',
    },
    introduction: {
      en: 'Chemical kinetics studies the rate and mechanism of chemical reactions. Thermodynamics tells whether a reaction is feasible; kinetics tells how fast it occurs.',
      mr: 'रासायनिक गतिकी अभिक्रियेचा वेग आणि यंत्रणा अभ्यासते. प्रथम व शून्य क्रम अभिक्रिया, अर्धआयुष्यकाळ आणि अ‍ॅरहेनियस समीकरण हे सर्वात महत्त्वाचे मुद्दे आहेत.',
      hi: 'रासायनिक बलगतिकी अभिक्रिया वेग व क्रियाविधि का अध्ययन है। शून्य व प्रथम कोटि समीकरण, अर्धायु और आरेनियस समीकरण प्रमुख हैं।',
    },
    objectives: [
      { en: 'Identify order from units of rate constant k.', mr: 'वेग स्थिरांक k च्या एककावरून क्रम ओळखणे.', hi: 'वेग स्थिरांक k के मात्रक से कोटि पहचानना।' },
      { en: 'Compute t_1/2, t_99%, and activation energy E_a.', mr: 't_1/2, t_99% आणि सक्रियण ऊर्जा E_a काढणे.', hi: 't_1/2, t_99% व E_a की गणना करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Order, Molecularity & Integrated Rate Laws', mr: '1. क्रम, रेणुकता व वेग समीकरणे', hi: '1. कोटि, आण्विकता व समाकलित वेग समीकरण' },
        body: {
          en: 'Order is experimental (can be 0, integer, or fraction; applies to complex reactions). Molecularity is theoretical (positive integer 1, 2, or 3; applies ONLY to elementary steps; never 0).\n\nUnits of k = (mol L⁻¹)¹⁻ⁿ s⁻¹.\n• Zero order (n=0): mol L⁻¹ s⁻¹; k = ([R]₀ − [R]) / t; t_1/2 = [R]₀ / 2k (proportional to [R]₀). Example: NH₃ decomposition on Pt surface at high pressure.\n• First order (n=1): s⁻¹; k = (2.303 / t) log([R]₀ / [R]); t_1/2 = 0.693 / k (INDEPENDENT of [R]₀!). All radioactive decays are first order.\n• Pseudo-first order: Acid hydrolysis of ethyl acetate, inversion of cane sugar.',
          mr: 'क्रम प्रायोगिक (0, अपूर्णांक असू शकतो). रेणुकता सैद्धांतिक (फक्त 1, 2, 3; कधीही 0 नाही).\n• प्रथम क्रमासाठी t_1/2 = 0.693 / k (प्रारंभिक संहतीवर अवलंबून नाही!). सर्व किरणोत्सर्गी क्षय प्रथम क्रमाचे असतात.',
          hi: 'कोटि प्रायोगिक (0, भिन्नात्मक हो सकती है); आण्विकता सैद्धांतिक (1, 2, 3; कभी 0 नहीं)। प्रथम कोटि t_1/2 = 0.693 / k ([R]₀ से स्वतंत्र)।',
        },
      },
      {
        heading: { en: '2. Arrhenius Equation & Catalyst', mr: '2. अ‍ॅरहेनियस समीकरण व उत्प्रेरक', hi: '2. आरेनियस समीकरण व उत्प्रेरक' },
        body: {
          en: 'Every 10°C rise in temperature roughly doubles the rate constant. Arrhenius equation: k = A e^(−Ea/RT). Slope of ln k vs 1/T is −E_a / R; slope of log k vs 1/T is −E_a / (2.303 R).\n\nA catalyst provides an alternate pathway with LOWER activation energy E_a. It increases rates of both forward and backward reactions equally — it does NOT change ΔG, ΔH, or equilibrium constant K.',
          mr: 'प्रत्येक 10°C तापमान वाढीस वेग स्थिरांक साधारण दुप्पट होतो. उत्प्रेरक सक्रियण ऊर्जा (E_a) कमी करतो, परंतु ΔG, ΔH किंवा समतोल स्थिरांक K बदलत नाही.',
          hi: 'प्रति 10°C ताप वृद्धि पर वेग लगभग दोगुना होता है। उत्प्रेरक E_a घटाता है, किंतु ΔG, ΔH या K नहीं बदलता।',
        },
      },
    ],
    importantConcepts: [
      { en: 'For 1st order reaction: t_99.9% ≈ 10 × t_1/2;  t_99% = 2 × t_90%;  t_75% = 2 × t_50%.', mr: 'प्रथम क्रम: t_99.9% ≈ 10 × t_1/2; t_99% = 2 × t_90%; t_75% = 2 × t_50%.', hi: 'प्रथम कोटि: t_99.9% ≈ 10 × t_1/2; t_99% = 2 × t_90%; t_75% = 2 × t_50%।' },
    ],
    definitions: [
      { term: { en: 'Activation Energy (E_a)', mr: 'सक्रियण ऊर्जा (E_a)', hi: 'सक्रियण ऊर्जा (E_a)' }, meaning: { en: 'Extra minimum energy reactants must acquire to cross the transition state barrier (Threshold energy − Average reactant energy).', mr: 'अभिकारकांना सक्रिय संकुल बनवण्यासाठी लागणारी अतिरिक्त किमान ऊर्जा.', hi: 'अभिकारकों द्वारा संक्रमण अवस्था पार करने हेतु आवश्यक अतिरिक्त न्यूनतम ऊर्जा।' } },
    ],
    formulas: [
      { label: { en: 'Zero-Order Half-Life', mr: 'शून्य क्रम अर्धआयुष्य', hi: 'शून्य कोटि अर्धायु' }, expression: 't_1/2 = [R]₀ / (2k)' },
      { label: { en: 'First-Order Rate & Half-Life', mr: 'प्रथम क्रम समीकरण', hi: 'प्रथम कोटि समीकरण' }, expression: 'k = (2.303 / t) log([R]₀ / [R])   |   t_1/2 = 0.693 / k' },
      { label: { en: 'Arrhenius (Two Temps)', mr: 'अ‍ॅरहेनियस समीकरण', hi: 'आरेनियस समीकरण' }, expression: 'log(k₂/k₁) = (Ea / 2.303R) · [(T₂ − T₁) / (T₁T₂)]' },
    ],
    quickRevision: [
      { en: 'In general, t_1/2 ∝ [R]₀^(1−n) for an n-th order reaction.', mr: 'सर्वसाधारणपणे t_1/2 ∝ [R]₀^(1−n).', hi: 'सामान्यतः t_1/2 ∝ [R]₀^(1−n)।' },
    ],
    isPremium: false,
  },
  {
    id: 'chem-12-ch4-df-block',
    subject: 'Chemistry',
    subBranch: 'Inorganic Chemistry',
    classLevel: '12',
    chapterNumber: 4,
    chapterKey: 'The d- and f-Block Elements',
    title: {
      en: 'The d- and f-Block Elements',
      mr: 'd- आणि f-खंड मूलद्रव्ये',
      hi: 'd- एवं f-ब्लॉक के तत्व',
    },
    topics: [
      { en: 'Electronic Configuration, Oxidation States & Magnetic Moment', mr: 'इलेक्ट्रॉन संरूपण, ऑक्सिडीकरण अवस्था व चुंबकीय आघूर्ण', hi: 'इलेक्ट्रॉनिक विन्यास, ऑक्सीकरण अवस्था व चुंबकीय आघूर्ण' },
      { en: 'K₂Cr₂O₇ & KMnO₄ Preparation & Oxidising Reactions', mr: 'K₂Cr₂O₇ व KMnO₄ गुणधर्म व अभिक्रिया', hi: 'K₂Cr₂O₇ व KMnO₄ के गुण व अभिक्रियाएँ' },
      { en: 'Lanthanoid Contraction & Actinoids', mr: 'लँथॅनॉइड संकोचन व अ‍ॅक्टिनॉइड्स', hi: 'लैंथेनॉयड आकुंचन व ऐक्टिनॉयड' },
    ],
    weightageNote: {
      en: 'High yield · 2–4 direct NCERT NEET questions',
      mr: 'अतिशय महत्त्वाचे · 2–4 थेट NEET प्रश्न',
      hi: 'उच्च भार · 2–4 सीधे NEET प्रश्न',
    },
    introduction: {
      en: 'Transition elements have incompletely filled d orbitals in their ground state or any common oxidation state. Zn, Cd, and Hg (d¹⁰) are NOT regarded as transition metals.',
      mr: 'संक्रमण मूलद्रव्यांच्या d-कक्षिका अपूर्ण भरलेल्या असतात (Zn, Cd, Hg यांना संक्रमण मूलद्रव्ये मानत नाहीत). यात चुंबकीय आघूर्ण, K₂Cr₂O₇, KMnO₄ आणि लँथॅनॉइड संकोचन यांचा समावेश आहे.',
      hi: 'संक्रमण तत्वों में अपूर्ण d-कक्षक होते हैं (Zn, Cd, Hg नहीं)। इसमें चुंबकीय आघूर्ण, K₂Cr₂O₇, KMnO₄ व लैंथेनॉयड आकुंचन प्रमुख हैं।',
    },
    objectives: [
      { en: 'Calculate spin-only magnetic moment μ = √(n(n+2)) BM.', mr: 'μ = √(n(n+2)) BM वरून चुंबकीय आघूर्ण काढणे.', hi: 'चक्रण-मात्र चुंबकीय आघूर्ण की गणना करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Transition Metal Trends, K₂Cr₂O₇ & KMnO₄', mr: '1. संक्रमण मूलद्रव्ये, K₂Cr₂O₇ व KMnO₄', hi: '1. संक्रमण तत्व, K₂Cr₂O₇ व KMnO₄' },
        body: {
          en: 'Exceptional 3d configurations: Cr ([Ar] 3d⁵ 4s¹), Cu ([Ar] 3d¹⁰ 4s¹). Highest oxidation state in 3d series = +7 (Mn). In 3d series, ONLY Cu has positive E°(M²⁺/M) = +0.34 V (does not liberate H₂ from dilute acids). Colour & paramagnetism arise from unpaired d-electrons (d–d transition); MnO₄⁻ (purple) & Cr₂O₇²⁻ (orange) are coloured due to charge transfer (d⁰!).\n\n• Dichromate–Chromate equilibrium: CrO₄²⁻ (yellow, basic) ⇌ Cr₂O₇²⁻ (orange, acidic).\n• KMnO₄ oxidises I⁻ → I₂ (in acidic medium) and I⁻ → IO₃⁻ (in neutral/faintly alkaline medium)!',
          mr: 'अपवाद संरूपण: Cr (3d⁵4s¹), Cu (3d¹⁰4s¹). 3d मध्ये फक्त Cu चा E°(M²⁺/M) = +0.34 V धन आहे. MnO₄⁻ व Cr₂O₇²⁻ यांचा रंग प्रभार स्थानांतरामुळे (charge transfer) असतो.\n\nआम्लीय माध्यमात KMnO₄ द्वारे I⁻ → I₂, तर अल्कधर्मी/तटस्थ माध्यमात I⁻ → IO₃⁻ होते!',
          hi: 'Cr (3d⁵4s¹), Cu (3d¹⁰4s¹)। केवल Cu का E°(M²⁺/M) = +0.34 V धनात्मक है। MnO₄⁻ व Cr₂O₇²⁻ में रंग आवेश स्थानांतरण से होता है।\n\nKMnO₄: अम्लीय माध्यम में I⁻ → I₂; उदासीन/क्षारीय में I⁻ → IO₃⁻।',
        },
      },
      {
        heading: { en: '2. Lanthanoids & Actinoids', mr: '2. लँथॅनॉइड्स व अ‍ॅक्टिनॉइड्स', hi: '2. लैंथेनॉयड व ऐक्टिनॉयड' },
        body: {
          en: 'Lanthanoid contraction: steady decrease in atomic/ionic radii from La to Lu due to poor shielding of 4f electrons. Consequence: 4d and 5d elements have nearly identical radii (Zr ≈ Hf, Nb ≈ Ta) and basicity of hydroxides decreases from La(OH)₃ to Lu(OH)₃.\n\nCommon lanthanoid oxidation state = +3. Ce⁴⁺ (4f⁰) is a strong oxidant; Eu²⁺ (4f⁷) & Yb²⁺ (4f¹⁴) are strong reductants. Mischmetall alloy = ~95% lanthanoid + ~5% Fe + traces of S, C, Ca, Al.\n\nActinoids show wider oxidation states (+3 to +7) because 5f, 6d, and 7s energies are comparable; all are radioactive.',
          mr: '4f इलेक्ट्रॉनच्या कमी आवरण परिणामामुळे (poor shielding) लँथॅनॉइड संकोचन होते ⇒ Zr व Hf चा आकार जवळपास सारखा! Ce⁴⁺ प्रबळ ऑक्सिडीकारक तर Eu²⁺ व Yb²⁺ प्रबळ क्षपणक आहेत.',
          hi: '4f इलेक्ट्रॉनों के दुर्बल परिरक्षण से लैंथेनॉयड आकुंचन होता है ⇒ Zr व Hf की त्रिज्या लगभग समान। Ce⁴⁺ ऑक्सीकारक; Eu²⁺ व Yb²⁺ अपचायक।',
        },
      },
    ],
    importantConcepts: [
      { en: 'In aqueous solution, Cu⁺ disproportionates: 2Cu⁺ → Cu²⁺ + Cu (due to high hydration enthalpy of Cu²⁺).', mr: 'जलीय द्रावणात Cu⁺ चे विषमीकरण होते: 2Cu⁺ → Cu²⁺ + Cu.', hi: 'जलीय विलयन में 2Cu⁺ → Cu²⁺ + Cu (असमानुपातन)।' },
    ],
    definitions: [
      { term: { en: 'Interstitial Compounds', mr: 'आंतरालीय संयुगे', hi: 'अंतराकाशी यौगिक' }, meaning: { en: 'Formed when small atoms (H, C, N) are trapped inside crystal lattices of transition metals (e.g., TiC, Mn₄N); very hard, high melting point, chemically inert.', mr: 'संक्रमण धातूंच्या स्फटिक रचनेतील रिकाम्या जागेत H, C, N अडकून बनलेली कठीण संयुगे.', hi: 'धातु जालक में H, C, N जैसे छोटे परमाणुओं के फँसने से बने कठोर यौगिक।' } },
    ],
    formulas: [
      { label: { en: 'Spin-Only Magnetic Moment', mr: 'चुंबकीय आघूर्ण', hi: 'चुंबकीय आघूर्ण' }, expression: 'μ = √(n(n + 2))', unit: 'BM (Bohr Magneton)' },
    ],
    quickRevision: [
      { en: 'n = 1 → 1.73 BM | n = 2 → 2.84 BM | n = 3 → 3.87 BM | n = 4 → 4.90 BM | n = 5 → 5.92 BM.', mr: 'n=1→1.73 | n=2→2.84 | n=3→3.87 | n=4→4.90 | n=5→5.92 BM.', hi: 'n=1→1.73 | n=2→2.84 | n=3→3.87 | n=4→4.90 | n=5→5.92 BM।' },
      { en: 'Gd (Z=64) = [Xe] 4f⁷ 5d¹ 6s²; Lu (Z=71) = [Xe] 4f¹⁴ 5d¹ 6s².', mr: 'Gd (64) = [Xe] 4f⁷ 5d¹ 6s²; Lu (71) = [Xe] 4f¹⁴ 5d¹ 6s².', hi: 'Gd (64) = [Xe] 4f⁷ 5d¹ 6s²; Lu (71) = [Xe] 4f¹⁴ 5d¹ 6s²।' },
    ],
    isPremium: false,
  },
  {
    id: 'chem-12-ch5-coordination',
    subject: 'Chemistry',
    subBranch: 'Inorganic Chemistry',
    classLevel: '12',
    chapterNumber: 5,
    chapterKey: 'Coordination Compounds',
    title: {
      en: 'Coordination Compounds',
      mr: 'समन्वय संयुगे',
      hi: 'उपसहसंयोजन यौगिक',
    },
    topics: [
      { en: 'Werner’s Theory, Ligands (Denticity, Ambidentate) & IUPAC Naming', mr: 'वर्नर सिद्धांत, लिगँड्स व IUPAC नामकरण', hi: 'वर्नर सिद्धांत, लिगैंड व IUPAC नामकरण' },
      { en: 'Isomerism (Structural, Geometrical & Optical)', mr: 'समावयवता (रचनात्मक, भौमितिक व प्रकाशिक)', hi: 'समावयवता (संरचनात्मक, ज्यामितीय व ध्रुवण)' },
      { en: 'Valence Bond Theory (VBT) & Crystal Field Theory (CFT)', mr: 'संयुजा बंध सिद्धांत (VBT) व स्फटिक क्षेत्र सिद्धांत (CFT)', hi: 'संयोजकता आबंध (VBT) व क्रिस्टल क्षेत्र सिद्धांत (CFT)' },
      { en: 'Metal Carbonyls (Synergic Bonding) & Applications', mr: 'धातू कार्बोनिल्स व उपयोग', hi: 'धातु कार्बोनिल व अनुप्रयोग' },
    ],
    weightageNote: {
      en: 'Very high yield · 3–4 NEET questions every year',
      mr: 'दरवर्षी हमखास · 3–4 NEET प्रश्न',
      hi: 'प्रतिवर्ष सुनिश्चित · 3–4 NEET प्रश्न',
    },
    introduction: {
      en: 'Coordination compounds retain their identity even in solution. Essential for chlorophyll (Mg), haemoglobin (Fe), vitamin B₁₂ (Co), cisplatin (cancer drug), and EDTA (lead poisoning treatment).',
      mr: 'समन्वय संयुगे द्रावणातही आपले अस्तित्व टिकवून ठेवतात. हरितद्रव्य (Mg), हिमोग्लोबिन (Fe), व्हिटॅमिन B₁₂ (Co), सिस्प्लॅटिन व EDTA ही महत्त्वाची उदाहरणे आहेत.',
      hi: 'उपसहसंयोजन यौगिक विलयन में भी अपनी पहचान बनाए रखते हैं (क्लोरोफिल-Mg, हीमोग्लोबिन-Fe, विटामिन B₁₂-Co, सिस्प्लैटिन-Pt)।',
    },
    objectives: [
      { en: 'Predict hybridisation, geometry, and unpaired electrons via VBT/CFT.', mr: 'संकर, आकार व अयुग्मित इलेक्ट्रॉन अचूक शोधणे.', hi: 'संकरण, ज्यामिति व अयुग्मित इलेक्ट्रॉन ज्ञात करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Ligands, Werner’s Theory & Isomerism', mr: '1. लिगँड्स, वर्नर सिद्धांत व समावयवता', hi: '1. लिगैंड, वर्नर सिद्धांत व समावयवता' },
        body: {
          en: 'Werner: Primary valency = oxidation state (ionisable); Secondary valency = coordination number (non-ionisable, directional).\n• EDTA⁴⁻ is hexadentate (binds via 2 N & 4 O atoms). Ambidentate ligands: NO₂⁻/ONO⁻, SCN⁻/NCS⁻, CN⁻/NC⁻ (show linkage isomerism).\n• Geometrical isomerism: [MA₂B₂] square planar (cis/trans; e.g., cisplatin); [MA₄B₂] & [MA₃B₃] octahedral (fac/mer). Tetrahedral complexes do NOT show geometrical isomerism.\n• Optical isomerism: common in chiral octahedral complexes like cis-[Co(en)₂Cl₂]⁺ and [Co(en)₃]³⁺ (trans-[Co(en)₂Cl₂]⁺ is optically inactive!).',
          mr: 'EDTA⁴⁻ हे षट्दंतुर (hexadentate) लिगँड आहे. उभयदंतुर (ambidentate): NO₂⁻, SCN⁻, CN⁻ (लिंकेज समावयवता). चतुष्फलकीय संयुगे भौमितिक समावयवता दाखवत नाहीत. trans-[Co(en)₂Cl₂]⁺ प्रकाशिक निष्क्रिय असते.',
          hi: 'EDTA⁴⁻ षट्दंतुर है। उभयदंतुर: NO₂⁻, SCN⁻, CN⁻। चतुष्फलकीय संकुल ज्यामितीय समावयवता नहीं दिखाते।',
        },
      },
      {
        heading: { en: '2. Spectrochemical Series, VBT & CFT', mr: '2. स्पेक्ट्रोकेमिकल श्रेणी, VBT व CFT', hi: '2. स्पेक्ट्रमीरासायनिक श्रेणी, VBT व CFT' },
        body: {
          en: 'Spectrochemical series (weak → strong field):\nI⁻ < Br⁻ < SCN⁻ < Cl⁻ < S²⁻ < F⁻ < OH⁻ < C₂O₄²⁻ < H₂O < NCS⁻ < EDTA⁴⁻ < NH₃ < en < CN⁻ < CO.\n\n• [Ni(CO)₄]: sp³ tetrahedral, diamagnetic (Ni⁰, 3d¹⁰).\n• [Ni(CN)₄]²⁻: dsp² square planar, diamagnetic (Ni²⁺, strong field).\n• [NiCl₄]²⁻: sp³ tetrahedral, paramagnetic (2 unpaired e⁻, weak field).\n• [Fe(CN)₆]⁴⁻ / [Fe(CN)₆]³⁻: d²sp³ inner orbital (0 and 1 unpaired e⁻).\n• [FeF₆]³⁻: sp³d² outer orbital (5 unpaired e⁻).\n\nCFT: Octahedral splitting → lower t₂g (dxy, dyz, dxz; −0.4 Δ₀), upper e_g (dx²−y², dz²; +0.6 Δ₀). If Δ₀ < P (weak field) → high spin (t₂g³ e_g¹ for d⁴). If Δ₀ > P (strong field) → low spin (t₂g⁴ e_g⁰). Tetrahedral: Δ_t = (4/9) Δ₀ (always high spin).',
          mr: '• [Ni(CO)₄]: sp³, प्रतिचुंबकीय. [Ni(CN)₄]²⁻: dsp², प्रतिचुंबकीय. [NiCl₄]²⁻: sp³, अनुचुंबकीय (2 अयुग्मित e⁻).\n• CFT: Δ_t = (4/9) Δ₀. मजबूत लिगँड (Δ₀ > P) ⇒ low spin.',
          hi: '• [Ni(CO)₄]: sp³ प्रतिचुंबकीय; [Ni(CN)₄]²⁻: dsp² प्रतिचुंबकीय; [NiCl₄]²⁻: sp³ अनुचुंबकीय (2 अयुग्मित e⁻)। Δ_t = (4/9) Δ₀।',
        },
      },
    ],
    importantConcepts: [
      { en: 'In metal carbonyls, synergic bonding strengthens the M–C bond (L→M σ + M→L π back-bonding) and weakens the C≡O bond.', mr: 'धातू कार्बोनिलमध्ये synergic बंधामुळे M–C बंध मजबूत व C≡O बंध कमकुवत होतो.', hi: 'धातु कार्बोनिल में सहक्रियाशील आबंधन से M–C प्रबल व C≡O दुर्बल होता है।' },
    ],
    definitions: [
      { term: { en: 'Chelate Effect', mr: 'किलेट परिणाम', hi: 'कीलेट प्रभाव' }, meaning: { en: 'Extra thermodynamic stability of complexes containing ring-forming polydentate ligands like en or EDTA.', mr: 'बहुदंतुर लिगँड्समुळे (en, EDTA) वलय तयार होऊन संयुगाला मिळणारे अतिरिक्त स्थैर्य.', hi: 'बहुदंतुर लिगैंडों द्वारा वलय निर्माण से संकुल को मिलने वाला अतिरिक्त स्थायित्व।' } },
    ],
    formulas: [
      { label: { en: 'Octahedral vs Tetrahedral Splitting', mr: 'CFT विभक्त संबंध', hi: 'CFT विपाटन संबंध' }, expression: 'Δ_t = (4 / 9) · Δ_o' },
      { label: { en: 'CFSE (Octahedral)', mr: 'CFSE (अष्टफलकीय)', hi: 'CFSE (अष्टफलकीय)' }, expression: 'CFSE = (−0.4 · n_t2g + 0.6 · n_eg) Δ_o' },
    ],
    quickRevision: [
      { en: 'Wilkinson catalyst: [(Ph₃P)₃RhCl] (hydrogenation of alkenes).', mr: 'विल्किन्सन उत्प्रेरक: [(Ph₃P)₃RhCl].', hi: 'विल्किन्सन उत्प्रेरक: [(Ph₃P)₃RhCl]।' },
      { en: 'Biologically vital metals: Chlorophyll (Mg), Haemoglobin (Fe), Vitamin B₁₂ (Co), Carboxypeptidase (Zn).', mr: 'हरितद्रव्य (Mg), हिमोग्लोबिन (Fe), व्हिटॅमिन B₁₂ (Co).', hi: 'क्लोरोफिल (Mg), हीमोग्लोबिन (Fe), विटामिन B₁₂ (Co)।' },
    ],
    isPremium: false,
  },
];
