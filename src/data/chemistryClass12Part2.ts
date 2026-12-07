import type { ChapterMaterial } from '../types';

/**
 * Complete Class 12 Chemistry (NCERT Rationalized Syllabus for NEET-UG)
 * Part 2: Organic Chemistry & Biomolecules — Chapters 6 to 10
 */
export const CHEMISTRY_CLASS_12_PART_2: ChapterMaterial[] = [
  {
    id: 'chem-12-ch6-haloalkanes',
    subject: 'Chemistry',
    subBranch: 'Organic Chemistry',
    classLevel: '12',
    chapterNumber: 6,
    chapterKey: 'Haloalkanes and Haloarenes',
    title: {
      en: 'Haloalkanes and Haloarenes',
      mr: 'हॅलोअल्केन्स व हॅलोअ‍ॅरीन्स',
      hi: 'हैलोऐल्केन तथा हैलोऐरीन',
    },
    topics: [
      { en: 'Preparation (SOCl₂ Darzen, Finkelstein, Swarts, Sandmeyer)', mr: 'निर्मिती (डार्झेन, फिंकेलस्टाईन, स्वार्ट्स, सँडमेयर)', hi: 'विरचन (SOCl₂, फिंकेलस्टाइन, स्वार्ट्स, सैंडमायर)' },
      { en: 'SN1 vs SN2 Mechanisms & Stereochemistry', mr: 'SN1 व SN2 अभिक्रिया यंत्रणा आणि त्रिमिती रसायनशास्त्र', hi: 'SN1 व SN2 क्रियाविधि तथा त्रिविम रसायन' },
      { en: 'Elimination (Zaitsev Rule) & Grignard / Wurtz / Fittig Reactions', mr: 'विलोपन (झेटसेव्ह नियम) व वुर्ट्झ / फिटिग अभिक्रिया', hi: 'विलोपन (सैटजेफ नियम) व वुर्ट्ज / फिटिग अभिक्रिया' },
      { en: 'Polyhalogen Compounds (CHCl₃, CHI₃, Freons, DDT)', mr: 'बहुहॅलोजन संयुगे (क्लोरोफॉर्म, फ्रेऑन, DDT)', hi: 'पॉलीहैलोजन यौगिक (CHCl₃, फ्रेऑन, DDT)' },
    ],
    weightageNote: {
      en: 'High yield · 2–3 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 2–3 NEET प्रश्न',
      hi: 'उच्च भार · 2–3 NEET प्रश्न',
    },
    introduction: {
      en: 'Haloalkanes and haloarenes are versatile organic intermediates. Mastering SN1 vs SN2 reactivity orders, ambident nucleophiles (KCN vs AgCN), and named halogen-exchange reactions guarantees fast marks in NEET Organic Chemistry.',
      mr: 'हॅलोअल्केन्स व हॅलोअ‍ॅरीन्स ही महत्त्वाची सेंद्रिय मध्यवर्ती संयुगे आहेत. SN1 vs SN2 क्रम, KCN vs AgCN आणि प्रमुख नाव असलेल्या अभिक्रिया NEET साठी अत्यंत उपयोगी आहेत.',
      hi: 'हैलोऐल्केन व हैलोऐरीन महत्वपूर्ण कार्बनिक यौगिक हैं। SN1/SN2, उभयदंती नाभिकरागी (KCN/AgCN) व नाम अभिक्रियाएँ प्रमुख हैं।',
    },
    objectives: [
      { en: 'Predict SN1 vs SN2 rates, intermediates, and stereochemical outcomes.', mr: 'SN1 व SN2 चे दर व त्रिमिती परिणाम ओळखणे.', hi: 'SN1 व SN2 की दर व त्रिविम उत्पाद पहचानना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Key Named Reactions & Ambident Nucleophiles', mr: '1. प्रमुख नाव अभिक्रिया व उभयदंती केंद्रकस्नेही', hi: '1. प्रमुख नाम अभिक्रियाएँ' },
        body: {
          en: '• Darzen’s method: R–OH + SOCl₂ → R–Cl + SO₂↑ + HCl↑ (best because both byproducts are gases!).\n• Finkelstein reaction (iodoalkanes): R–Cl/Br + NaI (dry acetone) → R–I + NaX↓.\n• Swarts reaction (fluoroalkanes): R–Br/Cl + AgF / Hg₂F₂ / CoF₂ / SbF₃ → R–F.\n• Ambident nucleophiles:\n  - KCN (ionic) → R–CN (cyanide)  |  AgCN (covalent) → R–NC (isocyanide).\n  - KNO₂ → R–O–N=O (alkyl nitrite)  |  AgNO₂ → R–NO₂ (nitroalkane).\n• Wurtz: 2R–X + 2Na (dry ether) → R–R. Wurtz–Fittig: Ar–X + R–X + 2Na → Ar–R. Fittig: 2Ar–X + 2Na → Ar–Ar (diphenyl).',
          mr: '• SOCl₂ पद्धत सर्वोत्तम (SO₂ व HCl वायू बाहेर पडतात).\n• फिंकेलस्टाईन: NaI / कोरडा अ‍ॅसिटोन (R–I). स्वार्ट्स: AgF (R–F).\n• KCN → R–CN (सायनाइड) | AgCN → R–NC (आयसोसायनाइड).\n• KNO₂ → R–ONO | AgNO₂ → R–NO₂.',
          hi: '• फिंकेलस्टाइन (NaI/शुष्क एसीटोन) → R–I; स्वार्ट्स (AgF) → R–F।\n• KCN → R–CN; AgCN → R–NC। KNO₂ → R–ONO; AgNO₂ → R–NO₂।',
        },
      },
      {
        heading: { en: '2. SN1 vs SN2 & Haloarenes', mr: '2. SN1 vs SN2 व हॅलोअ‍ॅरीन्स', hi: '2. SN1 बनाम SN2 व हैलोऐरीन' },
        body: {
          en: '• SN2: 1-step, rate = k[RX][Nu⁻], backside attack → WALDEN INVERSION, favoured by polar aprotic solvent (acetone, DMSO). Reactivity: CH₃X > 1° > 2° > 3°.\n• SN1: 2-step via carbocation intermediate → RACEMISATION, favoured by polar protic solvent (H₂O, ROH). Reactivity: 3° > 2° > 1° > CH₃X (allylic & benzylic are very reactive!).\n• Leaving group order (both SN1 & SN2): R–I > R–Br > R–Cl > R–F.\n• Haloarenes are much less reactive towards nucleophilic substitution due to resonance (partial C–X double bond), sp² carbon, and unstable phenyl cation; –NO₂ groups at ortho/para positions increase reactivity.\n• Chloroform oxidises in air/light to poisonous phosgene (COCl₂) — stored in dark bottles filled to the brim.',
          mr: '• SN2: 1 टप्पा, व्युत्क्रमण (inversion), क्रम: CH₃X > 1° > 2° > 3°.\n• SN1: 2 टप्पे, कार्बोकॅटायन, रेसेमीकरण, क्रम: 3° > 2° > 1° > CH₃X.\n• क्लोरोफॉर्म हवा व प्रकाशात विषारी फॉस्जीन (COCl₂) तयार करतो म्हणून गडद रंगाच्या बाटलीत ठेवतात.',
          hi: '• SN2: एक पद, प्रतिलोमन, क्रम: CH₃X > 1° > 2° > 3°।\n• SN1: दो पद, कार्बधनायन, रेसिमीकरण, क्रम: 3° > 2° > 1° > CH₃X।\n• CHCl₃ प्रकाश में विषैली फॉस्जीन (COCl₂) बनाता है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'In dehydrohalogenation (alc. KOH), Zaitsev (Saytzeff) rule states the MORE substituted alkene is the major product.', mr: 'alc. KOH सोबत विलोपनात जास्त प्रतिस्थापित अल्कीन मुख्य उत्पादन असते (झेटसेव्ह नियम).', hi: 'alc. KOH से विलोपन में अधिक प्रतिस्थापित ऐल्कीन मुख्य उत्पाद है (सैटजेफ नियम)।' },
    ],
    definitions: [
      { term: { en: 'Enantiomers & Racemic Mixture', mr: 'एनान्शिओमर्स व रेसेमिक मिश्रण', hi: 'प्रतिबिंब रूप व रेसिमिक मिश्रण' }, meaning: { en: 'Non-superimposable mirror-image stereoisomers; an equimolar (50:50) mixture of d and l forms is optically inactive (racemic mixture).', mr: 'एकमेकांवर न बसणाऱ्या आरशातील प्रतिमा; d व l चे सममोलर (50:50) मिश्रण प्रकाशिक निष्क्रिय असते.', hi: 'अध्यारोपित न होने वाले दर्पण प्रतिबिंब; 50:50 मिश्रण ध्रुवण अघूर्णक (रेसिमिक) होता है।' } },
    ],
    formulas: [
      { label: { en: 'SN2 Rate Law', mr: 'SN2 वेग नियम', hi: 'SN2 वेग नियम' }, expression: 'Rate = k [R–X] [Nu⁻]   (Order = 2)' },
      { label: { en: 'SN1 Rate Law', mr: 'SN1 वेग नियम', hi: 'SN1 वेग नियम' }, expression: 'Rate = k [R–X]   (Order = 1)' },
    ],
    quickRevision: [
      { en: 'Para-dichlorobenzene has a higher melting point than ortho & meta isomers due to symmetry and close crystal packing.', mr: 'सममितीमुळे p-डायक्लोरोबेंझिनचा द्रवणांक o- व m- पेक्षा जास्त असतो.', hi: 'सममिति के कारण p-डाइक्लोरोबेंजीन का गलनांक सर्वाधिक होता है।' },
    ],
    isPremium: false,
  },
  {
    id: 'chem-12-ch7-alcohols',
    subject: 'Chemistry',
    subBranch: 'Organic Chemistry',
    classLevel: '12',
    chapterNumber: 7,
    chapterKey: 'Alcohols, Phenols and Ethers',
    title: {
      en: 'Alcohols, Phenols and Ethers',
      mr: 'अल्कोहोल, फिनॉल व ईथर',
      hi: 'ऐल्कोहॉल, फीनॉल एवं ईथर',
    },
    topics: [
      { en: 'Preparation of Alcohols (Hydroboration-Oxidation, Grignard, Cumene)', mr: 'निर्मिती (हायड्रोबोरेशन, ग्रिग्नार्ड, क्युमीन पद्धत)', hi: 'विरचन (हाइड्रोबोरॉनन-ऑक्सीकरण, ग्रिगनार्ड, क्यूमीन)' },
      { en: 'Lucas Test, Oxidation (PCC, Cu/573 K) & Acidic Strength', mr: 'ल्युकास चाचणी, ऑक्सिडीकरण व आम्लता क्रम', hi: 'ल्यूकास परीक्षण, ऑक्सीकरण व अम्लीय सामर्थ्य' },
      { en: 'Phenol Reactions (Kolbe, Reimer-Tiemann, Br₂ Water vs CS₂)', mr: 'फिनॉल अभिक्रिया (कोल्बे, राइमर-टीमन)', hi: 'फीनॉल अभिक्रियाएँ (कोल्बे, राइमर-टीमन)' },
      { en: 'Williamson Ether Synthesis & Cleavage by HI', mr: 'विल्यमसन ईथर संश्लेषण व HI सोबत विभाजन', hi: 'विलियमसन संश्लेषण व HI द्वारा विदलन' },
    ],
    weightageNote: {
      en: 'Very high yield · 3–4 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 3–4 NEET प्रश्न',
      hi: 'अत्यधिक महत्वपूर्ण · 3–4 NEET प्रश्न',
    },
    introduction: {
      en: 'Oxygen-containing organic compounds are staples of NEET Organic Chemistry. Pay close attention to acidity order of substituted phenols, Lucas test timings, Reimer-Tiemann/Kolbe reactions, and SN1 vs SN2 cleavage of ethers with HI.',
      mr: 'फिनॉलची आम्लता, ल्युकास चाचणी, राइमर-टीमन व कोल्बे अभिक्रिया, विल्यमसन संश्लेषण आणि ईथरचे HI सोबत विभाजन यांवर NEET मध्ये वारंवार प्रश्न विचारले जातात.',
      hi: 'फीनॉल की अम्लता, ल्यूकास परीक्षण, कोल्बे, राइमर-टीमन, विलियमसन संश्लेषण व HI द्वारा ईथर विदलन अत्यंत महत्वपूर्ण हैं।',
    },
    objectives: [
      { en: 'Distinguish 1°, 2°, and 3° alcohols using Lucas reagent and Cu/573 K.', mr: 'ल्युकास अभिकर्मकाने 1°, 2°, 3° अल्कोहोल वेगळे ओळखणे.', hi: 'ल्यूकास अभिकर्मक से 1°, 2°, 3° ऐल्कोहॉल में अंतर करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Alcohols & Phenols Key Reactions', mr: '1. अल्कोहोल व फिनॉल प्रमुख अभिक्रिया', hi: '1. ऐल्कोहॉल व फीनॉल की प्रमुख अभिक्रियाएँ' },
        body: {
          en: '• Hydroboration-oxidation (B₂H₆ / H₂O₂, OH⁻) gives anti-Markovnikov alcohol without rearrangement.\n• Lucas reagent (conc. HCl + anhyd. ZnCl₂): 3° alcohol → immediate turbidity; 2° → ~5 min; 1° → no turbidity at room temp.\n• Cu / 573 K: 1° alcohol → aldehyde; 2° → ketone; 3° → ALKENE (dehydration!).\n• Acidity order: Picric acid (2,4,6-trinitrophenol) > p-nitrophenol > o-nitrophenol > phenol > m-cresol > ethanol. Electron-withdrawing (–NO₂) increases acidity; electron-donating (–CH₃, –OCH₃) decreases it.\n• o-Nitrophenol is steam volatile due to INTRAMOLECULAR H-bonding (lower b.p. than p-nitrophenol).\n• Kolbe’s reaction: Sodium phenoxide + CO₂ → Salicylic acid. Reimer-Tiemann: Phenol + CHCl₃ + aq. NaOH → Salicylaldehyde (via :CCl₂ carbene!).\n• Phenol + Br₂/H₂O → 2,4,6-tribromophenol (white ppt). Phenol + Br₂/CS₂ (273 K) → p-bromophenol (major). Phenol + Zn dust → Benzene.',
          mr: '• ल्युकास (conc. HCl + anhyd. ZnCl₂): 3° लगेच धुरकट, 2° ~5 मिनिटांत, 1° सामान्य तापमानाला नाही.\n• कोल्बे: फिनॉल → सॅलिसिलिक आम्ल. राइमर-टीमन (CHCl₃ + NaOH): फिनॉल → सॅलिसिल्डिहाइड.\n• फिनॉल + Zn पूड → बेंझिन. क्युमीन पद्धतीने फिनॉल + अ‍ॅसिटोन मिळते.',
          hi: '• ल्यूकास: 3° तुरंत धुँधलापन, 2° ~5 मिनट, 1° कक्ष ताप पर नहीं।\n• कोल्बे → सैलिसिलिक अम्ल; राइमर-टीमन → सैलिसिल्डिहाइड (:CCl₂ मध्यवर्ती)। फीनॉल + Zn → बेंजीन।',
        },
      },
      {
        heading: { en: '2. Ethers: Williamson Synthesis & HI Cleavage', mr: '2. ईथर: विल्यमसन संश्लेषण व HI विभाजन', hi: '2. ईथर: विलियमसन व HI विदलन' },
        body: {
          en: 'Williamson synthesis (R–O⁻Na⁺ + R′–X → R–O–R′) works by SN2 — so the alkyl halide MUST be 1°! Using a 3° alkyl halide gives ALKENE (elimination) instead of ether.\n\nCleavage with HI:\n• If both groups are 1°/2° → SN2: I⁻ attacks the SMALLER alkyl group.\n• If ONE group is 3° (or benzyl/allyl) → SN1: I⁻ binds to the 3°/benzyl group forming 3° iodide + smaller alcohol!\n• Anisole (Ph–O–CH₃) + HI → Phenol + CH₃I (never iodobenzene because Ph–O bond has partial double-bond character).',
          mr: 'विल्यमसन संश्लेषण (SN2) साठी अल्किल हॅलाइड 1° असणे आवश्यक आहे; 3° वापरल्यास अल्कीन बनते.\n\nअ‍ॅनिसोल (Ph–O–CH₃) + HI → फिनॉल + CH₃I. जर एक गट 3° असेल तर HI सोबत 3° आयोडाइड बनते (SN1).',
          hi: 'विलियमसन (SN2) हेतु ऐल्किल हैलाइड 1° होना चाहिए। ऐनिसोल + HI → फीनॉल + CH₃I। 3° समूह होने पर SN1 से 3° आयोडाइड बनता है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Cumene (isopropylbenzene) oxidation followed by acid hydrolysis produces Phenol + Acetone industrially.', mr: 'क्युमीनच्या ऑक्सिडीकरणातून फिनॉल व अ‍ॅसिटोन मिळते.', hi: 'क्यूमीन प्रक्रिया से फीनॉल और एसीटोन प्राप्त होते हैं।' },
    ],
    definitions: [
      { term: { en: 'Aspirin', mr: 'अ‍ॅस्पिरिन', hi: 'एस्पिरिन' }, meaning: { en: 'Acetylsalicylic acid formed by acetylation of salicylic acid with acetic anhydride.', mr: 'सॅलिसिलिक आम्लाच्या अ‍ॅसिटिलेशनने बनणारे वेदनाशामक औषध.', hi: 'सैलिसिलिक अम्ल के ऐसीटिलन से बना ऐसीटिलसैलिसिलिक अम्ल।' } },
    ],
    formulas: [
      { label: { en: 'Lucas Reagent', mr: 'ल्युकास अभिकर्मक', hi: 'ल्यूकास अभिकर्मक' }, expression: 'conc. HCl + anhydrous ZnCl₂' },
      { label: { en: 'Dehydration Ease (Alcohols)', mr: 'निर्जलीकरण वेग क्रम', hi: 'निर्जलन क्रम' }, expression: '3° > 2° > 1°' },
    ],
    quickRevision: [
      { en: 'PCC (pyridinium chlorochromate) oxidises 1° alcohols selectively to aldehydes without over-oxidation.', mr: 'PCC 1° अल्कोहोलचे थेट अल्डिहाइडमध्ये ऑक्सिडीकरण करते.', hi: 'PCC 1° ऐल्कोहॉल को केवल ऐल्डिहाइड तक ऑक्सीकृत करता है।' },
    ],
    isPremium: false,
  },
  {
    id: 'chem-12-aldehydes',
    subject: 'Chemistry',
    subBranch: 'Organic Chemistry',
    classLevel: '12',
    chapterNumber: 8,
    chapterKey: 'Aldehydes, Ketones and Carboxylic Acids',
    title: {
      en: 'Aldehydes, Ketones and Carboxylic Acids',
      mr: 'अल्डिहाइड्स, कीटोन्स व कार्बोक्झिलिक आम्ले',
      hi: 'ऐल्डिहाइड, कीटोन एवं कार्बोक्सिलिक अम्ल',
    },
    topics: [
      { en: 'Preparation (Rosenmund, Stephen, Etard, Gattermann-Koch, Ozonolysis)', mr: 'निर्मिती (रोझेनमुंड, स्टीफन, इटार्ड, गॅटरमन-कोच)', hi: 'विरचन (रोजेनमुंड, स्टीफेन, ईटार्ड, गाटरमान-कोच)' },
      { en: 'Aldol Condensation, Cannizzaro & Haloform Reactions', mr: 'अल्डॉल संघनन, कॅनिझारो व हॅलोफॉर्म अभिक्रिया', hi: 'ऐल्डोल संघनन, कैनिजारो व हैलोफॉर्म अभिक्रिया' },
      { en: 'Distinction Tests: Tollens’, Fehling’s & 2,4-DNP', mr: 'ओळख चाचण्या: टॉलेन्स, फेलिंग व 2,4-DNP', hi: 'परीक्षण: टॉलेन, फेलिंग व 2,4-DNP' },
      { en: 'Carboxylic Acids Acidity & HVZ Reaction', mr: 'कार्बोक्झिलिक आम्लता व HVZ अभिक्रिया', hi: 'कार्बोक्सिलिक अम्लता व HVZ अभिक्रिया' },
    ],
    weightageNote: {
      en: 'Highest Organic yield · 3–5 NEET questions typically',
      mr: 'सेंद्रिय रसायनातील सर्वाधिक महत्त्वाचे · 3–5 NEET प्रश्न',
      hi: 'कार्बनिक में सर्वाधिक महत्वपूर्ण · 3–5 NEET प्रश्न',
    },
    introduction: {
      en: 'Carbonyl compounds (>C=O) undergo nucleophilic addition due to polarisation of the sp² carbonyl carbon. Aldehydes are generally more reactive than ketones both sterically and electronically.',
      mr: 'कार्बोनिल संयुगांमध्ये (>C=O) केंद्रकस्नेही संयोग अभिक्रिया होतात. अल्डिहाइड्स हे कीटोन्सपेक्षा अधिक अभिक्रियाशील असतात.',
      hi: 'कार्बोनिल यौगिक (>C=O) नाभिकरागी योगज अभिक्रियाएँ दर्शाते हैं। ऐल्डिहाइड कीटोन की अपेक्षा अधिक क्रियाशील होते हैं।',
    },
    objectives: [
      { en: 'Master Aldol vs Cannizzaro structural requirements (α-H).', mr: 'अल्डॉल (α-H असलेले) व कॅनिझारो (α-H नसलेले) यातील फरक ओळखणे.', hi: 'ऐल्डोल व कैनिजारो हेतु α-H शर्त पहचानना।' },
      { en: 'Predict products of Clemmensen, Wolff-Kishner, and HVZ reactions.', mr: 'क्लेमेन्सन, वुल्फ-किशनर व HVZ अभिक्रियांची उत्पादने काढणे.', hi: 'क्लीमेंसन, वोल्फ-किश्नर व HVZ उत्पाद लिखना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Named Preparations & Distinction Tests', mr: '1. निर्मिती व ओळख चाचण्या', hi: '1. विरचन व पहचान परीक्षण' },
        body: {
          en: '• Rosenmund reduction: R–COCl + H₂ (Pd–BaSO₄) → R–CHO.\n• Stephen reaction: R–CN + SnCl₂/HCl → H₃O⁺ → R–CHO. (Also DIBAL-H reduces nitriles/esters to aldehydes).\n• Etard reaction: Toluene + CrO₂Cl₂ (CS₂) → Benzaldehyde.\n• Gattermann–Koch: Benzene + CO + HCl (anhyd. AlCl₃/CuCl) → Benzaldehyde.\n• Reduction to –CH₂–: Clemmensen (Zn–Hg / conc. HCl — avoid acid-sensitive groups) and Wolff–Kishner (NH₂NH₂ + KOH / ethylene glycol, heat — avoid base-sensitive groups).\n• Tests: Tollens’ reagent (ammoniacal AgNO₃ → silver mirror) given by ALL aldehydes (aliphatic & aromatic), NOT ketones. Fehling’s test (reddish-brown Cu₂O ppt) given ONLY by aliphatic aldehydes (aromatic aldehydes like benzaldehyde do NOT give Fehling’s!). Iodoform test (I₂/NaOH → yellow CHI₃ ppt): given by CH₃–CO– and CH₃–CH(OH)– groups.',
          mr: '• रोझेनमुंड: Pd–BaSO₄. इटार्ड: CrO₂Cl₂ (टोल्युइन → बेंझाल्डिहाइड).\n• टॉलेन्स (चंदेरी आरसा): सर्व अल्डिहाइड्स. फेलिंग (लाल-तपकिरी Cu₂O): फक्त अ‍ॅलिफॅटिक अल्डिहाइड्स (बेंझाल्डिहाइड देत नाही!).\n• आयोडोफॉर्म: CH₃–CO– व CH₃–CH(OH)– गट असलेली संयुगे.',
          hi: '• रोजेनमुंड: Pd–BaSO₄; ईटार्ड: CrO₂Cl₂।\n• टॉलेन परीक्षण: सभी ऐल्डिहाइड। फेलिंग परीक्षण: केवल ऐलिफैटिक ऐल्डिहाइड (बेंजैल्डिहाइड नहीं!)।',
        },
      },
      {
        heading: { en: '2. Aldol, Cannizzaro & Carboxylic Acids', mr: '2. अल्डॉल, कॅनिझारो व कार्बोक्झिलिक आम्ले', hi: '2. ऐल्डोल, कैनिजारो व कार्बोक्सिलिक अम्ल' },
        body: {
          en: '• Aldol condensation: Aldehydes/ketones WITH at least one α-H + dil. NaOH → β-hydroxy aldehyde/ketone →(heat) α,β-unsaturated carbonyl.\n• Cannizzaro reaction: Aldehydes WITHOUT α-H (HCHO, PhCHO, (CH₃)₃C–CHO) + conc. NaOH → disproportionation into 1 alcohol + 1 carboxylate salt.\n• Carboxylic acid strength: CF₃COOH > CCl₃COOH > CHCl₂COOH > NO₂CH₂COOH > FCH₂COOH > ClCH₂COOH > HCOOH > PhCOOH > CH₃COOH. (EWG increases acidity, EDG decreases).\n• Hell–Volhard–Zelinsky (HVZ): Carboxylic acids with α-H + X₂ (Cl₂/Br₂) / red P → α-halo carboxylic acid.',
          mr: '• अल्डॉल: α-H असलेले + dil. NaOH.\n• कॅनिझारो: α-H नसलेले (HCHO, PhCHO) + conc. NaOH → अल्कोहोल + कार्बोक्झिलेट क्षार.\n• HVZ: α-H असलेले आम्ल + X₂ / लाल फॉस्फरस → α-हॅलो आम्ल.',
          hi: '• ऐल्डोल: α-H युक्त + तनु NaOH। कैनिजारो: α-H रहित (HCHO, PhCHO) + सांद्र NaOH → ऐल्कोहॉल + लवण।\n• HVZ: X₂ / लाल P → α-हैलो कार्बोक्सिलिक अम्ल।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Nucleophilic addition reactivity: HCHO > CH₃CHO > CH₃CH₂CHO > CH₃COCH₃ > PhCHO.', mr: 'केंद्रकस्नेही संयोग क्रम: HCHO > CH₃CHO > CH₃COCH₃.', hi: 'नाभिकरागी योगज क्रम: HCHO > CH₃CHO > CH₃COCH₃।' },
    ],
    definitions: [
      { term: { en: 'Schiff’s Base', mr: 'शिफ बेस', hi: 'शिफ क्षारक' }, meaning: { en: 'Substituted imine (>C=N–R) formed by reaction of an aldehyde/ketone with a primary amine.', mr: 'अल्डिहाइड/कीटोनची प्राथमिक अमाईनशी अभिक्रिया होऊन बनणारे >C=N–R संयुग.', hi: 'कार्बोनिल यौगिक व प्राथमिक ऐमीन की अभिक्रिया से बना प्रतिस्थापित इमीन (>C=N–R)।' } },
    ],
    formulas: [
      { label: { en: 'Acidity & pKₐ', mr: 'आम्लता व pKₐ', hi: 'अम्लता व pKₐ' }, expression: 'Smaller pKₐ = Larger Kₐ = Stronger Acid' },
      { label: { en: 'Decarboxylation (Soda Lime)', mr: 'सोडा लाईम विकार्बोक्झिलीकरण', hi: 'विकार्बोक्सिलन' }, expression: 'R–COONa + NaOH (CaO, Δ) → R–H + Na₂CO₃' },
    ],
    quickRevision: [
      { en: 'Carboxylic acids do NOT undergo Friedel-Crafts reaction because –COOH is deactivating and complexes with AlCl₃.', mr: 'कार्बोक्झिलिक आम्ले फ्रिडेल-क्राफ्ट्स अभिक्रिया देत नाहीत.', hi: 'कार्बोक्सिलिक अम्ल फ्रीडेल-क्राफ्ट्स अभिक्रिया नहीं देते।' },
    ],
    diagramType: 'organic',
    isPremium: false,
  },
  {
    id: 'chem-12-ch9-amines',
    subject: 'Chemistry',
    subBranch: 'Organic Chemistry',
    classLevel: '12',
    chapterNumber: 9,
    chapterKey: 'Amines',
    title: {
      en: 'Amines',
      mr: 'अमाईन्स',
      hi: 'ऐमीन',
    },
    topics: [
      { en: 'Preparation (Gabriel Phthalimide & Hoffmann Bromamide Degradation)', mr: 'निर्मिती (गॅब्रिएल थॅलिमाइड व हॉफमन ब्रोमामाइड)', hi: 'विरचन (गैब्रिएल थैलिमाइड व हॉफमान ब्रोमामाइड)' },
      { en: 'Basic Strength Orders (Gas vs Aqueous Phase)', mr: 'अल्कधर्मीयता क्रम (वायू व जलीय अवस्था)', hi: 'क्षारकीय सामर्थ्य क्रम (गैसीय व जलीय)' },
      { en: 'Carbylamine Test, Hinsberg Reagent & Aniline Electrophilic Substitution', mr: 'कार्बिलअमाईन, हिन्सबर्ग चाचणी व अ‍ॅनिलिन अभिक्रिया', hi: 'कार्बिलऐमीन, हिंसबर्ग परीक्षण व ऐनिलीन अभिक्रियाएँ' },
      { en: 'Diazonium Salts (Sandmeyer, Gattermann, Coupling Reactions)', mr: 'डायअ‍ॅझोनियम क्षार व कपलिंग अभिक्रिया', hi: 'डाइऐजोनियम लवण व युग्मन अभिक्रियाएँ' },
    ],
    weightageNote: {
      en: 'High yield · 2–3 NEET questions every year',
      mr: 'हमखास गुण · 2–3 NEET प्रश्न',
      hi: 'उच्च भार · 2–3 NEET प्रश्न',
    },
    introduction: {
      en: 'Amines are ammonia derivatives containing sp³ pyramidal nitrogen. Aqueous basicity order of methyl vs ethyl amines, Gabriel phthalimide, Hoffmann bromamide, Hinsberg test, and diazonium coupling dyes are favourite NEET topics.',
      mr: 'अमाईन्स हे अमोनियाचे व्युत्पन्न आहेत. मिथाइल व इथाइल अमाईन्सचा जलीय अल्कता क्रम, हॉफमन ब्रोमामाइड, हिन्सबर्ग चाचणी आणि डायअ‍ॅझोनियम क्षार हे अत्यंत महत्त्वाचे मुद्दे आहेत.',
      hi: 'ऐमीन अमोनिया के व्युत्पन्न हैं। जलीय क्षारकता क्रम, हॉफमान ब्रोमामाइड, हिंसबर्ग परीक्षण तथा डाइऐजोनियम लवण NEET में बार-बार पूछे जाते हैं।',
    },
    objectives: [
      { en: 'Recall exact basicity orders in gas phase and aqueous phase.', mr: 'वायू व जलीय अवस्थेतील अल्कता क्रम अचूक लक्षात ठेवणे.', hi: 'गैसीय व जलीय क्षारकता क्रम याद रखना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Preparations & Basic Strength', mr: '1. निर्मिती व अल्कधर्मीयता क्रम', hi: '1. विरचन व क्षारकता क्रम' },
        body: {
          en: '• Gabriel Phthalimide synthesis prepares ONLY pure 1° ALIPHATIC amines (NOT aromatic amines like aniline because aryl halides don’t undergo SN2!).\n• Hoffmann Bromamide degradation: R–CONH₂ + Br₂ + 4NaOH → R–NH₂ (1 carbon LESS than amide!).\n• Basicity order in GAS phase: 3° > 2° > 1° > NH₃.\n• Basicity order in AQUEOUS phase (inductive + solvation + steric):\n  - Methyl: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃   (2° > 1° > 3°)\n  - Ethyl:  (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃   (2° > 3° > 1°)\n• Aliphatic amines > NH₃ > Aniline (lone pair delocalised into benzene ring).',
          mr: '• गॅब्रिएल थॅलिमाइड: फक्त 1° अ‍ॅलिफॅटिक अमाईन (अ‍ॅनिलिन बनवता येत नाही!).\n• हॉफमन ब्रोमामाइड: 1 कार्बन कमी असलेले 1° अमाईन मिळते.\n• जलीय अल्कता क्रम: मिथाइल → 2° > 1° > 3° | इथाइल → 2° > 3° > 1°.',
          hi: '• गैब्रिएल थैलिमाइड: केवल 1° ऐलिफैटिक ऐमीन (ऐनिलीन नहीं)। हॉफमान ब्रोमामाइड: एक कार्बन कम।\n• जलीय क्षारकता: मेथिल (2° > 1° > 3°); एथिल (2° > 3° > 1°)।',
        },
      },
      {
        heading: { en: '2. Tests, Aniline & Diazonium Salts', mr: '2. चाचण्या, अ‍ॅनिलिन व डायअ‍ॅझोनियम क्षार', hi: '2. परीक्षण, ऐनिलीन व डाइऐजोनियम लवण' },
        body: {
          en: '• Carbylamine test (CHCl₃ + alc. KOH, heat → foul-smelling isocyanide R–NC): given ONLY by 1° amines (aliphatic & aromatic).\n• Hinsberg reagent (C₆H₅SO₂Cl — benzenesulphonyl chloride): 1° amine → sulphonamide SOLUBLE in alkali; 2° → INSOLUBLE in alkali; 3° → NO reaction.\n• Nitration of aniline (conc. HNO₃ + H₂SO₄) gives surprising 47% META-nitroaniline (due to anilinium ion –NH₃⁺)! To get para-isomer, first protect –NH₂ by acetylation.\n• Aniline does NOT undergo Friedel-Crafts reaction (forms salt with AlCl₃).\n• Diazonium coupling: PhN₂⁺Cl⁻ + Phenol (OH⁻) → p-hydroxyazobenzene (ORANGE dye); + Aniline (H⁺) → p-aminoazobenzene (YELLOW dye). With H₃PO₂ + H₂O → Benzene!',
          mr: '• कार्बिलअमाईन चाचणी: फक्त 1° अमाईन्स (दुर्गंधीयुक्त आयसोसायनाइड).\n• हिन्सबर्ग (C₆H₅SO₂Cl): 1° → अल्कलीत विरघळते; 2° → अविद्राव्य; 3° → अभिक्रिया नाही.\n• कपलिंग: फिनॉल → नारिंगी रंग; अ‍ॅनिलिन → पिवळा रंग.',
          hi: '• कार्बिलऐमीन: केवल 1° ऐमीन। हिंसबर्ग (PhSO₂Cl): 1° क्षार में विलेय, 2° अविलेय, 3° कोई क्रिया नहीं।\n• युग्मन: फीनॉल → नारंगी रंजक; ऐनिलीन → पीला रंजक।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Sandmeyer uses CuCl/HCl, CuBr/HBr, CuCN/KCN; Gattermann uses Cu powder + HCl/HBr; Balz-Schiemann (HBF₄, Δ) gives fluorobenzene.', mr: 'सँडमेयर: CuCl/CuBr/CuCN; गॅटरमन: Cu पूड; HBF₄ → फ्लोरोबेंझिन.', hi: 'सैंडमायर: Cu₂Cl₂; गाटरमान: Cu चूर्ण; HBF₄ → फ्लोरोबेंजीन।' },
    ],
    definitions: [
      { term: { en: 'Diazotisation', mr: 'डायअ‍ॅझोटायझेशन', hi: 'डाइऐजोटीकरण' }, meaning: { en: 'Conversion of 1° aromatic amine into arenediazonium salt using NaNO₂ + HCl at 273–278 K (0–5°C).', mr: '0–5°C वर NaNO₂ + HCl वापरून 1° अ‍ॅरोमॅटिक अमाईनचे डायअ‍ॅझोनियम क्षारात रूपांतर.', hi: '273–278 K पर NaNO₂ + HCl द्वारा ऐनिलीन से डाइऐजोनियम लवण बनना।' } },
    ],
    formulas: [
      { label: { en: 'Methyl Aqueous Basicity', mr: 'मिथाइल जलीय अल्कता', hi: 'मेथिल जलीय क्षारकता' }, expression: '2° > 1° > 3° > NH₃' },
      { label: { en: 'Ethyl Aqueous Basicity', mr: 'इथाइल जलीय अल्कता', hi: 'एथिल जलीय क्षारकता' }, expression: '2° > 3° > 1° > NH₃' },
    ],
    quickRevision: [
      { en: 'Diazotisation temperature MUST be kept at 273–278 K; warming with H₂O gives phenol.', mr: 'डायअ‍ॅझोटायझेशन 273–278 K वर केले जाते; गरम पाण्यासोबत फिनॉल मिळते.', hi: 'डाइऐजोटीकरण 273–278 K पर होता है; गर्म जल से फीनॉल बनता है।' },
    ],
    isPremium: false,
  },
  {
    id: 'chem-12-ch10-biomolecules',
    subject: 'Chemistry',
    subBranch: 'Organic / Biochemistry',
    classLevel: '12',
    chapterNumber: 10,
    chapterKey: 'Biomolecules',
    title: {
      en: 'Biomolecules',
      mr: 'जैवरेणू',
      hi: 'जैव-अणु',
    },
    topics: [
      { en: 'Carbohydrates: Glucose, Disaccharides (Sucrose, Maltose, Lactose) & Polysaccharides', mr: 'कर्बोदके: ग्लुकोज, सुक्रोज, माल्टोज, लॅक्टोज व स्टार्च/सेल्युलोज', hi: 'कार्बोहाइड्रेट: ग्लूकोज, डाइसैकेराइड व पॉलिसैकेराइड' },
      { en: 'Amino Acids, Zwitterion & Protein Structure (Fibrous vs Globular)', mr: 'अ‍ॅमिनो आम्ले, झ्विटरआयन व प्रथिन रचना', hi: 'ऐमीनो अम्ल, ज्विटर आयन व प्रोटीन संरचना' },
      { en: 'Vitamins (Fat vs Water Soluble & Deficiency Diseases)', mr: 'जीवनसत्त्वे व कमतरतेमुळे होणारे रोग', hi: 'विटामिन एवं हीनताजन्य रोग' },
      { en: 'Nucleic Acids (DNA vs RNA Bases & Linkages)', mr: 'न्यूक्लिक आम्ले (DNA व RNA)', hi: 'न्यूक्लिक अम्ल (DNA व RNA)' },
    ],
    weightageNote: {
      en: 'High scoring · 2–3 direct NEET questions (overlaps with Biology!)',
      mr: 'हमखास गुण · 2–3 थेट NEET प्रश्न',
      hi: 'अंकदायी · 2–3 सीधे NEET प्रश्न',
    },
    introduction: {
      en: 'Biomolecules bridges Chemistry and Biology. Memorising reducing vs non-reducing sugars, glycosidic linkages, essential amino acids, vitamin deficiencies, and denaturation of proteins secures effortless marks.',
      mr: 'जैवरेणू हे रसायनशास्त्र व जीवशास्त्र यांना जोडणारे प्रकरण आहे. सुक्रोज, माल्टोज, लॅक्टोजचे बंध, जीवनसत्त्वांच्या कमतरतेचे रोग आणि प्रथिनांचे विकृतीकरण यांवर थेट प्रश्न येतात.',
      hi: 'जैव-अणु रसायन व जीव विज्ञान दोनों में उपयोगी है। शर्करा बंध, विटामिन रोग, प्रोटीन विकृतीकरण व न्यूक्लिक अम्ल प्रमुख हैं।',
    },
    objectives: [
      { en: 'Compare glycosidic linkages of sucrose, maltose, lactose, starch, and cellulose.', mr: 'सर्व शर्करांमधील ग्लायकोसायडिक बंध लक्षात ठेवणे.', hi: 'सभी शर्कराओं के ग्लाइकोसाइडिक बंध याद रखना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Carbohydrates & Glucose Reactions', mr: '1. कर्बोदके व ग्लुकोजच्या अभिक्रिया', hi: '1. कार्बोहाइड्रेट व ग्लूकोज' },
        body: {
          en: 'Glucose + HI (Δ) → n-hexane (6 carbons in straight chain). Glucose + Br₂ water → gluconic acid (proves –CHO). Glucose + conc. HNO₃ → saccharic acid. Glucose + acetic anhydride → pentaacetate (5 –OH groups). α-D-glucose & β-D-glucose differ at C1 (ANOMERS).\n\n• Sucrose (NON-REDUCING; invert sugar): α-D-glucose (C1) + β-D-fructose (C2).\n• Maltose (reducing): α-D-glucose (C1) + α-D-glucose (C4).\n• Lactose (reducing, milk sugar): β-D-galactose (C1) + β-D-glucose (C4).\n• Starch: Amylose (water soluble, 15–20%, unbranched α-1,4) + Amylopectin (insoluble, 80–85%, branched α-1,4 & α-1,6). Cellulose: β-1,4 linkage of β-D-glucose.',
          mr: '• सुक्रोज (अ-क्षपणक / non-reducing): α-D-ग्लुकोज (C1) + β-D-फ्रुक्टोज (C2).\n• माल्टोज (क्षपणक): α-1,4. लॅक्टोज (क्षपणक): β-D-गॅलॅक्टोज (C1) + β-D-ग्लुकोज (C4).\n• स्टार्च = अ‍ॅमायलोज (15–20%, पाण्यात विद्राव्य) + अ‍ॅमायलोपेक्टिन (80–85%, शाखायुक्त).',
          hi: '• सुक्रोज (अनअपचायी): α-D-ग्लूकोज (C1) + β-D-फ्रक्टोज (C2)। माल्टोज: α-1,4; लैक्टोज: β-1,4। स्टार्च = एमाइलोज + एमाइलोपेक्टिन।',
        },
      },
      {
        heading: { en: '2. Proteins, Vitamins & Nucleic Acids', mr: '2. प्रथिने, जीवनसत्त्वे व न्यूक्लिक आम्ले', hi: '2. प्रोटीन, विटामिन व न्यूक्लिक अम्ल' },
        body: {
          en: 'All natural α-amino acids except GLYCINE are optically active (L-configuration). In neutral solution they exist as dipolar zwitterions. Fibrous proteins (insoluble: keratin, myosin); Globular proteins (soluble: insulin, albumin). During denaturation (heat/pH), 2° & 3° structures are destroyed, but 1° structure remains INTACT!\n\nVitamins:\n• Fat-soluble: A, D, E, K (stored in liver & adipose tissue).\n• Water-soluble: B-complex & C (excreted in urine, EXCEPT Vitamin B₁₂ which can be stored!).\n• Deficiencies: A → xerophthalmia / night blindness; B₁ (thiamine) → beri-beri; B₂ (riboflavin) → cheilosis; B₆ → convulsions; B₁₂ → pernicious anaemia (contains Cobalt); C (ascorbic acid) → scurvy; D → rickets / osteomalacia; E → increased RBC fragility; K → increased blood clotting time.\n\nNucleic acids: Nucleoside = Sugar + Base; Nucleotide = Sugar + Base + Phosphate. DNA has Thymine; RNA has Uracil. Nucleotides join by 3′→5′ phosphodiester linkage.',
          mr: 'ग्लायसीन सोडून सर्व अ‍ॅमिनो आम्ले प्रकाशिक सक्रिय असतात. विकृतीकरणात (denaturation) प्रथिनांची 2° व 3° रचना नष्ट होते, पण 1° रचना अबाधित राहते!\n\nजीवनसत्त्व कमतरता: A → रातांधळेपणा, B₁ → बेरी-बेरी, B₁₂ → पर्निशियस अ‍ॅनिमिया (कोबाल्ट असते; शरीरात साठवले जाते), C → स्कर्व्ही, D → मुडदूस (rickets), K → रक्त गोठण्यास वेळ.',
          hi: 'ग्लाइसीन के अतिरिक्त सभी ऐमीनो अम्ल ध्रुवण घूर्णक हैं। विकृतीकरण में 1° संरचना सुरक्षित रहती है।\n\nविटामिन: वसा विलेय (A, D, E, K); जल विलेय (B, C; B₁₂ संचित हो सकता है)।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Glucose does NOT give Schiff’s test or 2,4-DNP / NaHSO₃ test — proving its cyclic hemiacetal structure.', mr: 'ग्लुकोज शिफ व NaHSO₃ चाचणी देत नाही — यावरून त्याची चक्रीय रचना सिद्ध होते.', hi: 'ग्लूकोज शिफ व NaHSO₃ परीक्षण नहीं देता (चक्रीय संरचना का प्रमाण)।' },
    ],
    definitions: [
      { term: { en: 'Anomers', mr: 'अ‍ॅनोमर्स', hi: 'ऐनोमर' }, meaning: { en: 'Pair of cyclic stereoisomers of a sugar differing in configuration only at the hemiacetal carbon (C1 in glucose, C2 in fructose).', mr: 'फक्त C1 (ग्लुकोज) किंवा C2 (फ्रुक्टोज) वरील संरूपणात भिन्न असलेले चक्रीय समावयवी.', hi: 'केवल C1 (ग्लूकोज) के विन्यास में भिन्न चक्रीय त्रिविम समावयवी।' } },
    ],
    formulas: [
      { label: { en: 'Water-Soluble Stored Vitamin', mr: 'साठवले जाणारे जलविद्राव्य जीवनसत्त्व', hi: 'संचित जल-विलेय विटामिन' }, expression: 'Vitamin B₁₂ (Cyanocobalamin — contains Co)' },
    ],
    quickRevision: [
      { en: '10 Essential amino acids mnemonic: PVT TIM HALL (Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys).', mr: 'अत्यावश्यक 10 अ‍ॅमिनो आम्ले लक्षात ठेवण्याची ट्रिक: PVT TIM HALL.', hi: '10 आवश्यक ऐमीनो अम्ल ट्रिक: PVT TIM HALL।' },
      { en: 'Sucrose is dextrorotatory (+66.5°), but after hydrolysis gives laevorotatory invert sugar (fructose −92.4° dominates glucose +52.5°).', mr: 'सुक्रोजच्या जलविघटनानंतर Invert sugar मिळते (फ्रुक्टोजचा वामावर्ती कोन जास्त).', hi: 'सुक्रोज जलअपघटन से प्रतीप शर्करा (invert sugar) देता है।' },
    ],
    isPremium: false,
  },
];
