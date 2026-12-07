import type { ChapterMaterial } from '../types';

/**
 * Complete Class 12 Biology (NCERT Rationalized Syllabus for NEET-UG)
 * Part 2: Unit VIII (Biology in Human Welfare), Unit IX (Biotechnology), Unit X (Ecology) — Chapters 7 to 13
 */
export const BIOLOGY_CLASS_12_PART_2: ChapterMaterial[] = [
  {
    id: 'bio-12-ch7-human-health',
    subject: 'Biology',
    subBranch: 'Unit VIII · Zoology',
    classLevel: '12',
    chapterNumber: 7,
    chapterKey: 'Human Health and Disease',
    title: {
      en: 'Human Health and Disease',
      mr: 'मानवी आरोग्य व रोग',
      hi: 'मानव स्वास्थ्य तथा रोग',
    },
    topics: [
      { en: 'Common Diseases (Typhoid, Pneumonia, Malaria, Amoebiasis, Filariasis)', mr: 'सामान्य रोग (टायफॉइड, मलेरिया, न्यूमोनिया, अमिबियासिस)', hi: 'सामान्य रोग (टाइफॉइड, निमोनिया, मलेरिया, अमीबता)' },
      { en: 'Innate & Acquired Immunity, Antibodies (H₂L₂) & Vaccination', mr: 'जन्मजात व संपादित प्रतिकारशक्ती, प्रतिपिंडे व लसीकरण', hi: 'सहज व उपार्जित प्रतिरक्षा, प्रतिरक्षी व टीकाकरण' },
      { en: 'Allergies, Autoimmunity, AIDS (HIV) & Cancer', mr: 'अ‍ॅलर्जी, स्वप्रतिकारशक्ती, एड्स (HIV) व कर्करोग', hi: 'एलर्जी, स्वप्रतिरक्षा, एड्स (HIV) व कैंसर' },
      { en: 'Drugs & Alcohol Abuse (Opioids, Cannabinoids, Coca alkaloids)', mr: 'अंमली पदार्थ व मद्य व्यसन', hi: 'ड्रग और ऐल्कोहॉल कुप्रयोग' },
    ],
    weightageNote: {
      en: 'Very high yield · 3–5 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 3–5 NEET प्रश्न',
      hi: 'अत्यधिक महत्वपूर्ण · 3–5 NEET प्रश्न',
    },
    introduction: {
      en: 'Health is complete physical, mental, and social well-being. This chapter explains infectious diseases, Plasmodium life cycle, human immune system (B & T lymphocytes), lymphoid organs, HIV/AIDS, cancer biology, and commonly abused drugs.',
      mr: 'आरोग्य म्हणजे संपूर्ण शारीरिक, मानसिक व सामाजिक स्वास्थ्य. यात विविध संसर्गजन्य रोग, मलेरियाचे जीवनचक्र, प्रतिकारशक्ती, एड्स (HIV), कर्करोग आणि अंमली पदार्थांच्या दुष्परिणामांचा अभ्यास आहे.',
      hi: 'इसमें प्रमुख संक्रामक रोग, प्लाज्मोडियम जीवन चक्र, प्रतिरक्षा तंत्र, प्रतिरक्षी संरचना, एड्स, कैंसर तथा मादक पदार्थों के कुप्रभाव का वर्णन है।',
    },
    objectives: [
      { en: 'Match pathogens, vectors, and diagnostic tests (Widal, ELISA).', mr: 'रोगकारक, वाहक व निदान चाचण्या (Widal, ELISA) लक्षात ठेवणे.', hi: 'रोगजनक, वाहक व जाँच (Widal, ELISA) का मिलान करना।' },
      { en: 'Differentiate active vs passive immunity and drug classes.', mr: 'सक्रिय व निष्क्रिय प्रतिकारशक्ती तसेच औषध गट ओळखणे.', hi: 'सक्रिय व निष्क्रिय प्रतिरक्षा में अंतर समझना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Major Human Diseases', mr: '1. प्रमुख मानवी रोग', hi: '1. प्रमुख मानव रोग' },
        body: {
          en: '• Typhoid: Salmonella typhi (contaminated food/water; confirmed by Widal test; sustained fever 39–40°C).\n• Pneumonia: Streptococcus pneumoniae & Haemophilus influenzae (infects alveoli).\n• Common cold: Rhinoviruses (nose & respiratory passage, NOT lungs).\n• Malaria: Plasmodium (P. falciparum causes malignant/fatal malaria). Infectious form for humans = Sporozoite (via female Anopheles bite). Haemozoin release on RBC rupture causes chill & high fever every 3–4 days.\n• Amoebiasis: Entamoeba histolytica (housefly mechanical carrier).\n• Ascariasis: Ascaris. Filariasis/Elephantiasis: Wuchereria bancrofti & W. malayi (female Culex mosquito).\n• Ringworm: Microsporum, Trichophyton, Epidermophyton (fungi).',
          mr: '• टायफॉइड: Salmonella typhi (Widal चाचणी).\n• मलेरिया: Plasmodium (P. falciparum घातक); संसर्गजन्य अवस्था = स्पोरोझोइट; हीमोझोइनमुळे थंडी-ताप येतो.\n• हत्तीरोग: Wuchereria (मादी Culex डास). नायटा: Microsporum, Trichophyton, Epidermophyton (बुरशी).',
          hi: '• टाइफॉइड: साल्मोनेला टाइफी (विडाल परीक्षण)। निमोनिया: वायुकोष संक्रमित।\n• मलेरिया: प्लाज्मोडियम (संक्रामक अवस्था = स्पोरोजोइट; हीमोजोइन से ठिठुरन व बुखार)। फाइलेरिया: वुचेरेरिया।',
        },
      },
      {
        heading: { en: '2. Immunity, AIDS, Cancer & Drugs', mr: '2. प्रतिकारशक्ती, एड्स, कर्करोग व अंमली पदार्थ', hi: '2. प्रतिरक्षा, एड्स, कैंसर व ड्रग्स' },
        body: {
          en: 'Innate immunity has 4 barriers: Physical (skin, mucus), Physiological (stomach acid, saliva, tears), Cellular (PMNL neutrophils, monocytes, NK cells), Cytokine (interferons protect non-infected cells from viruses).\n\nAntibody structure: H₂L₂ (2 heavy + 2 light chains linked by disulphide bonds). Classes: IgA (colostrum), IgM, IgE (allergy), IgG (crosses placenta). Primary lymphoid organs: bone marrow & thymus. MALT = ~50% of lymphoid tissue.\n\nAIDS: HIV (retrovirus with RNA + reverse transcriptase) targets macrophages ("HIV factory") & helper T-cells (TH). Diagnosed by ELISA.\n\nCancer: Loss of contact inhibition; metastasis is most feared property of malignant tumours. Drugs: Opioids/Heroin (Papaver somniferum, depressant), Cannabinoids (Cannabis sativa, affect cardiovascular system), Cocaine (Erythroxylum coca, interferes with dopamine transport).',
          mr: 'प्रतिपिंड रचना: H₂L₂ (IgA कोलोस्ट्रममध्ये, IgE अ‍ॅलर्जीमध्ये, IgG अपरेतून जाते). MALT = ~50% लसीका ऊती.\n\nएड्स (HIV रेट्रोव्हायरस): रिव्हर्स ट्रान्सक्रिप्टेझ विकर; TH पेशी कमी होतात; ELISA चाचणी.\n\nअंमली पदार्थ: हेरॉइन (Papaver somniferum), कॅनॅबिनॉइड्स (Cannabis sativa), कोकेन (Erythroxylum coca — डोपामिन वहनात अडथळा).',
          hi: 'प्रतिरक्षी: H₂L₂ (IgA कोलोस्ट्रम, IgE एलर्जी, IgG अपरा पार करती है)। MALT ~50% लसीकाभ ऊतक है।\n\nAIDS (HIV रेट्रोवायरस): TH कोशिकाओं में कमी; जाँच ELISA। कैंसर: संस्पर्श संदमन की हानि, मेटास्टेसिस।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Rheumatoid arthritis is an auto-immune disease. Graft rejection is mediated by Cell-Mediated Immunity (T-lymphocytes).', mr: 'संधिवात (Rheumatoid arthritis) हा स्वप्रतिकार रोग आहे; अवयव प्रत्यारोपण नकार T-पेशींद्वारे (CMI) होतो.', hi: 'रूमेटॉइड आर्थराइटिस स्वप्रतिरक्षा रोग है; निरोप अस्वीकृति T-कोशिकाओं (CMI) से होती है।' },
    ],
    definitions: [
      { term: { en: 'Contact Inhibition', mr: 'संपर्क अवरोध', hi: 'संस्पर्श संदमन' }, meaning: { en: 'Property of normal cells where contact with other cells inhibits uncontrolled division; lost in cancer cells.', mr: 'सामान्य पेशींचा गुणधर्म ज्यामुळे अनियंत्रित विभाजन थांबते; कर्करोग पेशींत हा नष्ट होतो.', hi: 'सामान्य कोशिकाओं का गुण जो अनियंत्रित विभाजन रोकता है; कैंसर में नष्ट हो जाता है।' } },
    ],
    formulas: [
      { label: { en: 'Antibody Polypeptide Formula', mr: 'प्रतिपिंड रचना', hi: 'प्रतिरक्षी सूत्र' }, expression: 'H₂L₂ (2 Heavy + 2 Light chains)' },
      { label: { en: 'MALT Share', mr: 'MALT प्रमाण', hi: 'MALT प्रतिशत' }, expression: '≈ 50% of total human lymphoid tissue' },
    ],
    quickRevision: [
      { en: 'Tetanus antitoxin & snakebite antivenom are examples of Passive Immunity.', mr: 'धनुर्वात अ‍ॅन्टिटॉक्सिन व सर्पदंश अ‍ॅन्टिव्हेनम ही निष्क्रिय प्रतिकारशक्तीची उदाहरणे आहेत.', hi: 'टिटनेस एंटीटॉक्सिन व सर्पदंश एंटीवेनम निष्क्रिय प्रतिरक्षा हैं।' },
      { en: 'Histamine & serotonin released from mast cells trigger allergy symptoms.', mr: 'मास्ट पेशींतून स्रवणारे हिस्टॅमिन व सेरोटोनिन अ‍ॅलर्जी घडवतात.', hi: 'मास्ट कोशिकाओं से हिस्टामीन व सीरोटोनिन एलर्जी उत्पन्न करते हैं।' },
    ],
    isPremium: false,
  },
  {
    id: 'bio-12-ch8-microbes',
    subject: 'Biology',
    subBranch: 'Unit VIII · Microbiology',
    classLevel: '12',
    chapterNumber: 8,
    chapterKey: 'Microbes in Human Welfare',
    title: {
      en: 'Microbes in Human Welfare',
      mr: 'मानवी कल्याणातील सूक्ष्मजीव',
      hi: 'मानव कल्याण में सूक्ष्मजीव',
    },
    topics: [
      { en: 'Household Products (LAB, Baker’s Yeast, Swiss & Roquefort Cheese)', mr: 'घरगुती उत्पादने (LAB, यीस्ट, चीज)', hi: 'घरेलू उत्पाद (LAB, यीस्ट, पनीर)' },
      { en: 'Industrial Products: Antibiotics, Organic Acids & Bioactive Molecules', mr: 'औद्योगिक उत्पादने: प्रतिजैविके, आम्ले व जैवसक्रिय रेणू', hi: 'औद्योगिक उत्पाद: प्रतिजैविक, अम्ल व जैवसक्रिय अणु' },
      { en: 'Sewage Treatment Plant (STP), BOD & Biogas (Methanogens)', mr: 'सांडपाणी प्रक्रिया, BOD व बायोगॅस', hi: 'वाहितमल उपचार, BOD व बायोगैस' },
      { en: 'Biocontrol Agents & Biofertilisers', mr: 'जैव-नियंत्रक व जैवखते', hi: 'जैव नियंत्रण कारक व जैव उर्वरक' },
    ],
    weightageNote: {
      en: 'Scoring · 2–3 direct match-the-column NEET questions',
      mr: 'हमखास गुण · 2–3 थेट जोड्या लावा NEET प्रश्न',
      hi: 'अंकदायी · 2–3 सीधे मिलान NEET प्रश्न',
    },
    introduction: {
      en: 'Beneficial bacteria, fungi, and viruses play essential roles in food fermentation, pharmaceuticals (statins, cyclosporin A), wastewater treatment, biogas production, organic farming biocontrol, and biofertilisers.',
      mr: 'उपयुक्त जीवाणू, बुरशी व विषाणू अन्न किण्वन, औषधनिर्मिती (स्टॅटिन, सायक्लोस्पोरिन A), सांडपाणी शुद्धीकरण, बायोगॅस, जैव-नियंत्रण आणि जैवखतांमध्ये अत्यंत महत्त्वाची भूमिका बजावतात.',
      hi: 'लाभदायक सूक्ष्मजीव खाद्य किण्वन, औषधि निर्माण, वाहितमल उपचार, बायोगैस, जैव नियंत्रण तथा जैव उर्वरकों में अनिवार्य हैं।',
    },
    objectives: [
      { en: 'Memorise exact microbe → enzyme / acid / bioactive molecule pairs.', mr: 'सूक्ष्मजीव व त्यापासून मिळणारी उत्पादने अचूक लक्षात ठेवणे.', hi: 'सूक्ष्मजीव व उत्पाद के सही जोड़े याद रखना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Industrial & Bioactive Molecules Table', mr: '1. औद्योगिक व जैवसक्रिय उत्पादने', hi: '1. औद्योगिक व जैवसक्रिय अणु' },
        body: {
          en: '• LAB (Lactobacillus): milk → curd, boosts Vitamin B₁₂.\n• Propionibacterium sharmanii: large holes in Swiss cheese (CO₂). Roquefort cheese: ripened by specific fungus.\n• Penicillin: Penicillium notatum (Alexander Fleming; Chain & Florey established clinical potential; Nobel 1945).\n• Organic acids: Aspergillus niger (fungus) → Citric acid; Acetobacter aceti → Acetic acid; Clostridium butylicum → Butyric acid; Lactobacillus → Lactic acid.\n• Enzymes: Lipases (detergents), Pectinases & Proteases (clear bottled fruit juices), Streptokinase (Streptococcus — "clot buster" for myocardial infarction).\n• Cyclosporin A: Trichoderma polysporum (fungus) — immunosuppressive agent for organ-transplant patients.\n• Statins: Monascus purpureus (yeast) — blood-cholesterol lowering (competitive inhibitor of cholesterol-synthesising enzyme).',
          mr: '• Aspergillus niger → सायट्रिक आम्ल; Acetobacter aceti → अ‍ॅसिटिक आम्ल; Clostridium butylicum → ब्युटिरिक आम्ल.\n• स्ट्रेप्टोकायनेझ (Streptococcus) → रक्तगुठळी विरघळवणारे (clot buster).\n• सायक्लोस्पोरिन A (Trichoderma polysporum) → अवयव प्रत्यारोपणात प्रतिकारशक्ती कमी करणारे.\n• स्टॅटिन (Monascus purpureus) → कोलेस्टेरॉल कमी करणारे.',
          hi: '• एस्पर्जिलस नाइगर → सिट्रिक अम्ल; एसीटोबैक्टर → एसीटिक अम्ल; क्लॉस्ट्रीडियम → ब्यूटिरिक अम्ल।\n• स्ट्रेप्टोकाइनेज (थक्का स्फोटक); साइक्लोस्पोरिन A (ट्राइकोडर्मा पॉलिसपोरम — प्रतिरक्षा संदमक); स्टैटिन (मोनास्कस परप्यूरियस — कोलेस्ट्रॉल घटाने वाला)।',
        },
      },
      {
        heading: { en: '2. Sewage Treatment, Biogas, Biocontrol & Biofertilisers', mr: '2. सांडपाणी, बायोगॅस, जैव-नियंत्रण व जैवखते', hi: '2. वाहितमल उपचार, बायोगैस व जैव उर्वरक' },
        body: {
          en: 'Sewage Treatment: Primary = physical (filtration & sedimentation). Secondary = biological (aerobic flocs = bacteria + fungal filaments reduce BOD). Activated sludge is digested anaerobically producing biogas (CH₄, H₂S, CO₂). Higher BOD = greater polluting potential.\n\nBiocontrol: Ladybird (aphids), Dragonflies (mosquitoes), Bacillus thuringiensis (Bt — butterfly caterpillars), Trichoderma (free-living root fungus against plant pathogens), Baculoviruses / Nucleopolyhedrovirus (species-specific, narrow-spectrum, ideal for IPM).\n\nBiofertilisers: Rhizobium (symbiotic in legumes), Azospirillum & Azotobacter (free-living N₂ fixers), Mycorrhiza / Glomus (absorbs phosphorus), Cyanobacteria (Anabaena, Nostoc, Oscillatoria — important in paddy fields).',
          mr: 'सांडपाणी: प्राथमिक = भौतिक; द्वितीयक = जैविक (flocs मुळे BOD कमी होतो). जास्त BOD = जास्त प्रदूषण.\n\nजैव-नियंत्रण: Bt (अळ्या), Trichoderma, Baculoviruses (NPV — IPM साठी उत्तम).\nजैवखते: Rhizobium (सहजीवी), Azotobacter/Azospirillum (मुक्त), Glomus (मायकोरायझा — फॉस्फरस शोषण), सायनोबॅक्टेरिया (Anabaena, Nostoc — भातशेती).',
          hi: 'प्राथमिक उपचार भौतिक व द्वितीयक जैविक (फ्लॉक्स द्वारा BOD कम) होता है। अधिक BOD = अधिक प्रदूषण।\n\nजैव-नियंत्रण: Bt, ट्राइकोडर्मा, बैक्यूलोवायरस (NPV)। जैव उर्वरक: राइजोबियम, एजोस्पाइरिलम, एजोटोबैक्टर, ग्लोमस (फॉस्फोरस), एनाबीना/नॉस्टॉक (धान खेत)।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Wine & beer are produced WITHOUT distillation; whisky, brandy, and rum are produced BY distillation.', mr: 'वाइन व बिअर ऊर्ध्वपातनाशिवाय, तर व्हिस्की, ब्रँडी व रम ऊर्ध्वपातनाने बनवतात.', hi: 'वाइन व बीयर बिना आसवन के; व्हिस्की, ब्रांडी व रम आसवन द्वारा बनती हैं।' },
    ],
    definitions: [
      { term: { en: 'BOD (Biochemical Oxygen Demand)', mr: 'BOD', hi: 'BOD' }, meaning: { en: 'Amount of O₂ consumed if all organic matter in 1 litre of water is oxidised by bacteria.', mr: '1 लिटर पाण्यातील सर्व सेंद्रिय पदार्थांचे जीवाणूंद्वारे ऑक्सिडीकरण होण्यास लागणारा O₂.', hi: '1 लीटर जल में उपस्थित सभी कार्बनिक पदार्थों के ऑक्सीकरण हेतु जीवाणुओं द्वारा उपभुक्त O₂।' } },
    ],
    formulas: [
      { label: { en: 'BOD vs Pollution', mr: 'BOD व प्रदूषण संबंध', hi: 'BOD व प्रदूषण' }, expression: 'Higher BOD ∝ Higher Organic Waste / Polluting Potential' },
    ],
    quickRevision: [
      { en: 'Methanobacterium lives in anaerobic sludge digesters and cattle rumen (produces CH₄).', mr: 'Methanobacterium गुरांच्या रुमेनमध्ये व बायोगॅस टाकीत मिथेन तयार करते.', hi: 'मीथेनोबैक्टीरियम पशु रूमेन व अवायवीय आपंक संपाचित्र में मीथेन बनाता है।' },
      { en: 'IARI & KVIC developed biogas technology in India.', mr: 'भारतात बायोगॅस तंत्रज्ञान IARI आणि KVIC यांनी विकसित केले.', hi: 'भारत में बायोगैस तकनीक IARI व KVIC ने विकसित की।' },
    ],
    isPremium: false,
  },
  {
    id: 'bio-12-ch9-biotech-principles',
    subject: 'Biology',
    subBranch: 'Unit IX · Biotechnology',
    classLevel: '12',
    chapterNumber: 9,
    chapterKey: 'Biotechnology: Principles and Processes',
    title: {
      en: 'Biotechnology: Principles and Processes',
      mr: 'जैवप्रौद्योगिकी: तत्त्वे व प्रक्रिया',
      hi: 'जैव प्रौद्योगिकी: सिद्धांत व प्रक्रम',
    },
    topics: [
      { en: 'Restriction Enzymes, Palindromes & Gel Electrophoresis', mr: 'रेस्ट्रिक्शन विकरे, पॅलिंड्रोम व जेल इलेक्ट्रोफोरेसिस', hi: 'प्रतिबंधन एंजाइम, पैलिंड्रोम व जेल इलेक्ट्रोफोरेसिस' },
      { en: 'Cloning Vectors (pBR322, Ti Plasmid) & Selectable Markers', mr: 'क्लोनिंग व्हेक्टर्स (pBR322, Ti प्लाझ्मिड) व निवडक चिन्हे', hi: 'क्लोनिंग संवाहक (pBR322, Ti प्लाज्मिड) व वरणयोग्य चिह्नक' },
      { en: 'Competent Host, PCR (Taq Polymerase) & Bioreactors', mr: 'सक्षम यजमान, PCR व बायोरिएक्टर्स', hi: 'सक्षम परपोषी, PCR व बायोरिएक्टर' },
      { en: 'Downstream Processing', mr: 'डाऊनस्ट्रीम प्रक्रिया', hi: 'अनुप्रवाह संसाधन' },
    ],
    weightageNote: {
      en: 'Very high yield · 4–6 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 4–6 NEET प्रश्न',
      hi: 'अत्यधिक महत्वपूर्ण · 4–6 NEET प्रश्न',
    },
    introduction: {
      en: 'First recombinant DNA was constructed by Stanley Cohen & Herbert Boyer (1972) using Salmonella typhimurium plasmid. This chapter details restriction endonucleases, agarose gel electrophoresis, pBR322 cloning vector, PCR amplification, and stirred-tank bioreactors.',
      mr: 'पहिला पुनर्संयोजित DNA स्टॅन्ली कोहेन व हर्बर्ट बॉयर (1972) यांनी बनवला. यात रेस्ट्रिक्शन एन्डोन्यूक्लिएझ, जेल इलेक्ट्रोफोरेसिस, pBR322 व्हेक्टर, PCR आणि बायोरिएक्टर्सचा सविस्तर अभ्यास आहे.',
      hi: 'प्रथम पुनर्योगज DNA कोहेन व बॉयर (1972) ने बनाया। इसमें प्रतिबंधन एंजाइम, जेल इलेक्ट्रोफोरेसिस, pBR322, PCR तथा बायोरिएक्टर का अध्ययन है।',
    },
    objectives: [
      { en: 'Identify EcoRI palindrome & sticky-end cleavage.', mr: 'EcoRI चा पॅलिंड्रोम क्रम व sticky ends ओळखणे.', hi: 'EcoRI पैलिंड्रोम व चिपचिपे सिरे पहचानना।' },
      { en: 'Trace PCR steps: Denaturation, Annealing, Extension.', mr: 'PCR चे तिन्ही टप्पे व Taq पॉलिमरेझचे कार्य समजून घेणे.', hi: 'PCR के तीनों चरण समझना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Restriction Enzymes & Gel Electrophoresis', mr: '1. रेस्ट्रिक्शन विकरे व जेल इलेक्ट्रोफोरेसिस', hi: '1. प्रतिबंधन एंजाइम व जेल इलेक्ट्रोफोरेसिस' },
        body: {
          en: 'First restriction endonuclease isolated: Hind II (always cuts at a 6 bp sequence). Naming: EcoRI — E (Escherichia), co (coli), R (strain RY13), I (order of isolation). EcoRI cuts palindrome 5′-G↓AATTC-3′ between G and A producing sticky ends (joined by DNA ligase).\n\nAgarose gel electrophoresis (agarose from seaweeds): DNA is negatively charged → moves toward anode (+). Smaller fragments move faster & farther. Stained with ethidium bromide (EtBr) and visualised under UV light as bright orange bands. Cutting DNA band from gel = Elution.',
          mr: 'पहिले रेस्ट्रिक्शन विकर: Hind II. EcoRI 5′-G↓AATTC-3′ या पॅलिंड्रोमवर G व A मध्ये कापते.\n\nजेल इलेक्ट्रोफोरेसिस: ऋणप्रभारित DNA अ‍ॅनोडकडे (+) सरकतो; लहान तुकडे जास्त पुढे जातात. EtBr ने रंगवून UV प्रकाशात तेजस्वी नारिंगी पट्ट्या दिसतात. जेलमधून DNA काढणे = एल्युशन (Elution).',
          hi: 'प्रथम प्रतिबंधन एंजाइम: Hind II। EcoRI 5′-G↓AATTC-3′ को G व A के बीच काटता है।\n\nएगारोज जेल में ऋणावेशित DNA एनोड (+) की ओर जाता है; EtBr व UV में चमकीली नारंगी पट्टियाँ दिखती हैं।',
        },
      },
      {
        heading: { en: '2. Vectors, PCR & Bioreactors', mr: '2. व्हेक्टर्स, PCR व बायोरिएक्टर्स', hi: '2. संवाहक, PCR व बायोरिएक्टर' },
        body: {
          en: 'Cloning vector features: ori (origin of replication, controls copy number), selectable marker (ampᴿ, tetᴿ in pBR322), cloning sites (BamHI & SalI inside tetᴿ; PstI & PvuI inside ampᴿ). Insertional inactivation of β-galactosidase gives white (recombinant) vs blue (non-recombinant) colonies.\n\nNatural vectors (disarmed): Ti plasmid of Agrobacterium tumefaciens (plants); Retroviruses (animals). DNA precipitation uses chilled ethanol! Cell lysis enzymes: lysozyme (bacteria), cellulase (plant), chitinase (fungus).\n\nPCR (3 steps): 1. Denaturation (~94°C), 2. Annealing (primers bind), 3. Extension (thermostable Taq DNA polymerase from Thermus aquaticus). After 30 cycles → ~1 billion copies (2ⁿ). Bioreactors process 100–1000 L volumes (simple vs sparged stirred-tank).',
          mr: 'pBR322 मधील जागा: tetᴿ मध्ये BamHI/SalI; ampᴿ मध्ये PstI/PvuI. DNA अवक्षेपणासाठी थंड इथेनॉल (chilled ethanol) वापरतात.\n\nपेशीभित्तिका विरघळवणारी विकरे: लायसोझाइम (जीवाणू), सेल्युलेझ (वनस्पती), कायटिनेझ (बुरशी). PCR मध्ये Thermus aquaticus मधील उष्णतास्थिर Taq पॉलिमरेझ वापरतात.',
          hi: 'DNA अवक्षेपण हेतु ठंडा एथेनॉल प्रयुक्त होता है। लाइसोजाइम (जीवाणु), सेल्यूलेज (पादप), काइटिनेज (कवक)।\n\nPCR: निष्क्रियकरण → तापानुशीलन → प्रसार (Taq पॉलिमरेज़, Thermus aquaticus)। 30 चक्रों में ~1 बिलियन प्रतियाँ।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Direct gene transfer without vector: Micro-injection (animal cells), Biolistics / Gene gun with gold or tungsten microparticles (plant cells).', mr: 'मायक्रो-इंजेक्शन (प्राणी पेशी), जीन गन / बायोलिस्टिक्स — सोने/टंगस्टन कण (वनस्पती पेशी).', hi: 'सूक्ष्म अंतःक्षेपण (जंतु), जीन गन — सोना/टंगस्टन (पादप)।' },
    ],
    definitions: [
      { term: { en: 'Downstream Processing', mr: 'डाऊनस्ट्रीम प्रक्रिया', hi: 'अनुप्रवाह संसाधन' }, meaning: { en: 'Separation and purification of the biosynthetic product before marketing, plus quality control testing.', mr: 'उत्पादन विक्रीपूर्वी वेगळे करणे, शुद्धीकरण व गुणवत्ता तपासणी प्रक्रिया.', hi: 'विपणन से पूर्व उत्पाद का पृथक्करण, शोधन एवं गुणवत्ता परीक्षण।' } },
    ],
    formulas: [
      { label: { en: 'PCR Amplification', mr: 'PCR प्रतींची संख्या', hi: 'PCR प्रतियाँ' }, expression: 'Copies = 2ⁿ  (n = number of cycles; 2³⁰ ≈ 10⁹)' },
      { label: { en: 'EcoRI Recognition Site', mr: 'EcoRI पॅलिंड्रोम', hi: 'EcoRI स्थल' }, expression: '5′-G↓AATTC-3′  /  3′-CTTAA↑G-5′' },
    ],
    quickRevision: [
      { en: 'Spooling removes precipitated fine white DNA threads after adding chilled ethanol.', mr: 'थंड इथेनॉल टाकल्यानंतर पांढरे DNA धागे स्पूलिंगने वेगळे करतात.', hi: 'ठंडे एथेनॉल के बाद DNA तंतुओं को स्पूलिंग से निकालते हैं।' },
      { en: 'rop in pBR322 codes for proteins involved in plasmid replication.', mr: 'pBR322 मधील rop प्लाझ्मिड प्रतिकृतीतील प्रथिनांसाठी संकेत देते.', hi: 'pBR322 में rop प्लाज्मिड प्रतिकृति के प्रोटीन को कोड करता है।' },
    ],
    isPremium: false,
  },
  {
    id: 'bio-12-ch10-biotech-apps',
    subject: 'Biology',
    subBranch: 'Unit IX · Biotechnology',
    classLevel: '12',
    chapterNumber: 10,
    chapterKey: 'Biotechnology and Its Applications',
    title: {
      en: 'Biotechnology and Its Applications',
      mr: 'जैवप्रौद्योगिकी व तिचे उपयोग',
      hi: 'जैव प्रौद्योगिकी एवं उसके उपयोग',
    },
    topics: [
      { en: 'Bt Cotton (cryIAc, cryIIAb, cryIAb) & RNAi (Meloidegyne incognitia)', mr: 'Bt कापूस व RNA इंटरफेरन्स (RNAi)', hi: 'Bt कपास व RNA अंतरक्षेप (RNAi)' },
      { en: 'Genetically Engineered Insulin (Eli Lilly, 1983)', mr: 'जनुकीय अभियांत्रिकी इन्सुलिन (ह्युम्युलिन)', hi: 'आनुवंशिकतः निर्मित इंसुलिन' },
      { en: 'Gene Therapy (ADA Deficiency) & Molecular Diagnosis', mr: 'जनुक उपचार (ADA कमतरता) व रेण्वीय निदान', hi: 'जीन चिकित्सा (ADA न्यूनता) व आणविक निदान' },
      { en: 'Transgenic Animals (Rosie), GEAC & Biopiracy', mr: 'ट्रान्सजेनिक प्राणी (Rosie), GEAC व बायोपायरसी', hi: 'पारजीवी जंतु (रोजी), GEAC व बायोपायरेसी' },
    ],
    weightageNote: {
      en: 'High yield · 3–4 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 3–4 NEET प्रश्न',
      hi: 'उच्च भार · 3–4 NEET प्रश्न',
    },
    introduction: {
      en: 'Biotechnology delivers pest-resistant crops (Bt cotton, RNAi tobacco), recombinant human insulin, gene therapy for ADA deficiency, early PCR/ELISA diagnostics, and ethical frameworks against biopiracy.',
      mr: 'जैवप्रौद्योगिकीमुळे कीडप्रतिरोधक पिके (Bt कापूस, RNAi तंबाखू), कृत्रिम मानवी इन्सुलिन, ADA जनुक उपचार, लवकर निदान (PCR/ELISA) आणि ट्रान्सजेनिक प्राणी शक्य झाले आहेत.',
      hi: 'जैव प्रौद्योगिकी के प्रमुख उपयोगों में Bt कपास, RNAi, मानव इंसुलिन, ADA जीन चिकित्सा, आणविक निदान, पारजीवी जंतु तथा बायोपायरेसी शामिल हैं।',
    },
    objectives: [
      { en: 'Match cry genes to target insect pests accurately.', mr: 'cry जनुके व संबंधित किडींच्या अचूक जोड्या लक्षात ठेवणे.', hi: 'cry जीनों का लक्षित कीटों से सही मिलान करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Agricultural Applications (Bt & RNAi)', mr: '1. कृषी क्षेत्रातील उपयोग (Bt व RNAi)', hi: '1. कृषि में उपयोग (Bt व RNAi)' },
        body: {
          en: '• Bt Cotton: Bacillus thuringiensis produces inactive protoxin crystals. Inside the insect’s ALKALINE gut, the protoxin becomes active, binds midgut epithelial cells, creates pores causing swelling & lysis.\n  - cryIAc & cryIIAb → control cotton bollworms.\n  - cryIAb → controls corn borer.\n• RNA Interference (RNAi): Silences specific mRNA via complementary dsRNA. Used in tobacco roots against nematode Meloidegyne incognitia (introduced via Agrobacterium vectors).',
          mr: '• Bt कापूस: किडीच्या अल्कधर्मी (alkaline) आतड्यात निष्क्रिय प्रोटॉक्सिन सक्रिय होऊन पेशींना छिद्रे पाडते.\n  - cryIAc व cryIIAb → कापसातील बोंडअळी (bollworms).\n  - cryIAb → मक्यातील खोडअळी (corn borer).\n• RNAi: तंबाखूच्या मुळांवरील Meloidegyne incognitia सूत्रकृमीविरुद्ध dsRNA चा वापर.',
          hi: '• Bt कपास: कीट की क्षारीय आंत में प्रोटॉक्सिन सक्रिय होकर छिद्र बनाता है। cryIAc व cryIIAb → कपास मुकुल कृमि; cryIAb → मक्का छेदक।\n• RNAi: तंबाकू में मेलोइडोगाइन इनकोग्निशिया के विरुद्ध dsRNA द्वारा mRNA साइलेंसिंग।',
        },
      },
      {
        heading: { en: '2. Medicine, Transgenic Animals & Ethics', mr: '2. वैद्यकीय उपयोग, ट्रान्सजेनिक प्राणी व नैतिक मुद्दे', hi: '2. चिकित्सा, पारजीवी जंतु व नैतिक मुद्दे' },
        body: {
          en: '• Recombinant Insulin (Eli Lilly, 1983): Mature insulin has chains A and B linked by disulphide bridges (C-peptide present in pro-insulin is REMOVED during maturation). Eli Lilly made chains A & B separately in E. coli.\n• Gene Therapy (1990): First given to a 4-year-old girl with ADA (adenosine deaminase) deficiency. Permanent cure is possible only if gene is introduced into cells at early embryonic stages.\n• Transgenic Animals: >95% are mice. α-1-antitrypsin treats emphysema. Rosie (1997, first transgenic cow) produced human α-lactalbumin enriched milk (2.4 g/L).\n• GEAC: Genetic Engineering Approval Committee (India). Biopiracy: Unauthorised use of bio-resources (e.g., Basmati rice, neem, turmeric).',
          mr: '• इन्सुलिन (Eli Lilly, 1983): परिपक्व इन्सुलिनमध्ये A व B शृंखला डायसल्फाइड बंधांनी जोडलेल्या असतात (C-पेप्टाइड नसते).\n• पहिला जनुक उपचार (1990): 4 वर्षांच्या मुलीला ADA कमतरतेसाठी.\n• रोझी (1997 — पहिली ट्रान्सजेनिक गाय): दुधात मानवी α-लॅक्टाल्ब्युमिन (2.4 g/L). α-1-अ‍ॅन्टिट्रिप्सिन = एम्फिसीमावर.',
          hi: '• इंसुलिन (एली लिली, 1983): परिपक्व इंसुलिन में A व B श्रृंखला (C-पेप्टाइड हटाया जाता है)।\n• प्रथम जीन चिकित्सा (1990): 4 वर्षीय बालिका में ADA न्यूनता हेतु।\n• रोजी गाय (1997): मानव α-लैक्टएल्बुमिन युक्त दूध (2.4 g/L)। >95% पारजीवी जंतु चूहे हैं।',
        },
      },
    ],
    importantConcepts: [
      { en: 'ELISA is based on antigen-antibody interaction. Low-concentration pathogens are detected early by PCR.', mr: 'ELISA प्रतिजन-प्रतिपिंड आंतरक्रियेवर आधारित आहे; अतिसूक्ष्म संसर्ग PCR ने लवकर ओळखता येतो.', hi: 'ELISA प्रतिजन-प्रतिरक्षी सिद्धांत पर आधारित है; PCR से प्रारंभिक निदान संभव है।' },
    ],
    definitions: [
      { term: { en: 'Golden Rice', mr: 'गोल्डन राईस', hi: 'गोल्डन राइस' }, meaning: { en: 'Genetically modified rice enriched with Vitamin A (β-carotene).', mr: 'व्हिटॅमिन A (β-कॅरोटीन) समृद्ध जनुकीय सुधारित तांदूळ.', hi: 'विटामिन A (β-कैरोटीन) समृद्ध पारजीवी चावल।' } },
    ],
    formulas: [
      { label: { en: 'Rosie Milk Protein', mr: 'रोझी गाईच्या दुधातील प्रथिन', hi: 'रोजी दूध प्रोटीन' }, expression: '2.4 g/L human α-lactalbumin' },
    ],
    quickRevision: [
      { en: 'C-peptide is absent in mature functional insulin.', mr: 'परिपक्व इन्सुलिनमध्ये C-पेप्टाइड नसते.', hi: 'परिपक्व इंसुलिन में C-पेप्टाइड अनुपस्थित होता है।' },
      { en: 'India has ~200,000 rice varieties, including 27 documented varieties of Basmati.', mr: 'भारतात बासमतीच्या 27 नोंदणीकृत जाती आहेत.', hi: 'भारत में बासमती की 27 प्रलेखित किस्में हैं।' },
    ],
    isPremium: false,
  },
  {
    id: 'bio-12-ch11-organisms-pop',
    subject: 'Biology',
    subBranch: 'Unit X · Ecology',
    classLevel: '12',
    chapterNumber: 11,
    chapterKey: 'Organisms and Populations',
    title: {
      en: 'Organisms and Populations',
      mr: 'जीव व लोकसंख्या',
      hi: 'जीव और समष्टियाँ',
    },
    topics: [
      { en: 'Population Attributes & Age Pyramids', mr: 'लोकसंख्येचे गुणधर्म व वय पिरॅमिड्स', hi: 'समष्टि गुण व आयु पिरामिड' },
      { en: 'Population Growth Models (Exponential & Logistic)', mr: 'वाढीची मॉडेल्स (घातांकीय व लॉजिस्टिक)', hi: 'समष्टि वृद्धि मॉडल (चरघातांकी व लॉजिस्टिक)' },
      { en: 'Population Interactions (Mutualism, Competition, Parasitism, Commensalism, Amensalism)', mr: 'आंतरक्रिया (सहोपकारिता, स्पर्धा, परजीविता, सहभोजिता)', hi: 'समष्टि पारस्परिक क्रियाएँ' },
    ],
    weightageNote: {
      en: 'High yield · 3–4 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 3–4 NEET प्रश्न',
      hi: 'उच्च भार · 3–4 NEET प्रश्न',
    },
    introduction: {
      en: 'Population ecology connects ecology to genetics and evolution. This chapter covers population density changes (B, D, I, E), age pyramids, J-shaped exponential vs S-shaped Verhulst-Pearl logistic growth curves, and all interspecific interactions.',
      mr: 'यात लोकसंख्या घनता (B, D, I, E), वय पिरॅमिड्स, घातांकीय (J-आकार) व लॉजिस्टिक (S-आकार) वाढीची समीकरणे आणि सजीवांमधील सर्व आंतरक्रिया (सहोपकारिता, स्पर्धा, परजीविता इ.) यांचा समावेश आहे.',
      hi: 'इस अध्याय में समष्टि घनत्व, आयु पिरामिड, चरघातांकी व लॉजिस्टिक वृद्धि वक्र तथा सभी अंतरजातीय पारस्परिक क्रियाओं का अध्ययन है।',
    },
    objectives: [
      { en: 'Apply exponential and Verhulst-Pearl logistic growth equations.', mr: 'घातांकीय व लॉजिस्टिक वाढीची समीकरणे समजून घेणे.', hi: 'चरघातांकी व लॉजिस्टिक वृद्धि समीकरणों का उपयोग करना।' },
      { en: 'Classify (+,+, +,0, +,-, -,-, -,0) ecological interactions with examples.', mr: 'सर्व पर्यावरणीय आंतरक्रिया व उदाहरणे अचूक ओळखणे.', hi: 'सभी पारस्परिक क्रियाओं व उदाहरणों को पहचानना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Population Growth Models', mr: '1. लोकसंख्या वाढीची मॉडेल्स', hi: '1. समष्टि वृद्धि मॉडल' },
        body: {
          en: 'Density change: Nₜ₊₁ = Nₜ + [(B + I) − (D + E)] where B = natality, I = immigration, D = mortality, E = emigration.\n\n• Exponential Growth (unlimited resources, J-shaped curve): dN/dt = rN  (or Nₜ = N₀eʳᵗ).\n• Verhulst-Pearl Logistic Growth (limited resources, realistic, sigmoid/S-shaped curve with carrying capacity K): dN/dt = rN[(K − N) / K].',
          mr: 'घनतेतील बदल: Nₜ₊₁ = Nₜ + [(B + I) − (D + E)].\n• अमर्याद संसाधने (J-आकार): dN/dt = rN.\n• मर्यादित संसाधने / लॉजिस्टिक (S-आकार, धारणक्षमता K): dN/dt = rN[(K − N) / K].',
          hi: 'असीमित संसाधन (J-वक्र): dN/dt = rN। सीमित संसाधन / लॉजिस्टिक (S-वक्र, पोषण क्षमता K): dN/dt = rN[(K − N) / K]।',
        },
      },
      {
        heading: { en: '2. Population Interactions', mr: '2. सजीवांमधील आंतरक्रिया', hi: '2. समष्टि पारस्परिक क्रियाएँ' },
        body: {
          en: '• Mutualism (+, +): Lichens (fungus + algae), Mycorrhiza, Fig & Wasp, Ophrys orchid & bee (sexual deceit / pseudocopulation).\n• Competition (−, −): Gause’s competitive exclusion principle (Abingdon tortoise vs goats). MacArthur showed resource partitioning in 5 warbler species. Connell’s barnacles (Balanus & Chathamalus).\n• Predation (+, −): Monarch butterfly (distasteful due to caterpillar weed), Calotropis produces cardiac glycosides.\n• Parasitism (+, −): Cuscuta (ectoparasite), brood parasitism (cuckoo lays eggs in crow’s nest).\n• Commensalism (+, 0): Orchid on mango branch, barnacles on whale, cattle egret & grazing cattle, sea anemone & clown fish.\n• Amensalism (−, 0): Penicillium inhibiting bacteria (antibiotics).',
          mr: '• सहोपकारिता (+,+): लायकेन, मायकोरायझा, अंजीर व कुंभारीण माशी, Ophrys ऑर्किड.\n• स्पर्धा (−,−): गॉझचा नियम; मॅकआर्थरच्या 5 वॉर्ब्लर पक्ष्यांतील संसाधन विभाजन.\n• सहभोजिता (+,0): आंब्यावरील ऑर्किड, व्हेलवरील बार्नेकल, बगळा व गुरे, सी अ‍ॅनिमोन व क्लाऊन फिश.\n• अ‍ॅमेन्सॅलिझम (−,0): पेनिसिलियम व जीवाणू.',
          hi: '• सहोपकारिता (+,+): लाइकेन, माइकोराइजा, अंजीर-ततैया, ओफ्रिस ऑर्किड।\n• स्पर्धा (−,−): गॉस नियम; संसाधन विभाजन (वार्बलर पक्षी)।\n• सहभोजिता (+,0): आम पर ऑर्किड, व्हेल पर बार्नेकल, बगुला-मवेशी, क्लाउन मछली।\n• अमेंसलिज्म (−,0): पेनिसिलियम।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Three age pyramids: Expanding (triangular), Stable (bell-shaped), Declining (urn-shaped).', mr: 'वय पिरॅमिड: विस्तारणारा (त्रिकोणी), स्थिर (घंटाकृती), घटणारा (कलशाकृती).', hi: 'आयु पिरामिड: बढ़ती (त्रिभुजाकार), स्थिर (घंटीनुमा), घटती (कलशनुमा)।' },
    ],
    definitions: [
      { term: { en: 'Carrying Capacity (K)', mr: 'धारणक्षमता (K)', hi: 'पोषण क्षमता (K)' }, meaning: { en: 'Maximum population size a given habitat can sustainably support with its resources.', mr: 'दिलेल्या अधिवासातील संसाधने जास्तीत जास्त जितकी लोकसंख्या टिकवू शकतात ती मर्यादा.', hi: 'किसी आवास द्वारा संसाधनों के साथ समर्थित अधिकतम समष्टि आकार।' } },
    ],
    formulas: [
      { label: { en: 'Exponential Growth', mr: 'घातांकीय वाढ', hi: 'चरघातांकी वृद्धि' }, expression: 'dN / dt = rN   ⇒   Nₜ = N₀ · eʳᵗ' },
      { label: { en: 'Logistic Growth', mr: 'लॉजिस्टिक वाढ', hi: 'लॉजिस्टिक वृद्धि' }, expression: 'dN / dt = rN · [(K − N) / K]' },
    ],
    quickRevision: [
      { en: 'Pacific salmon & bamboo breed only ONCE in their lifetime.', mr: 'पॅसिफिक सॅमन मासा व बांबू आयुष्यात फक्त एकदाच प्रजनन करतात.', hi: 'पैसिफिक सैमन मछली व बाँस जीवन में केवल एक बार प्रजनन करते हैं।' },
      { en: 'In exponential equation, r = b − d (intrinsic rate of natural increase).', mr: 'r = b − d (नैसर्गिक वाढीचा आंतरिक दर).', hi: 'r = b − d (प्राकृतिक वृद्धि की अंतर्निहित दर)।' },
    ],
    isPremium: false,
  },
  {
    id: 'bio-12-ch12-ecosystem',
    subject: 'Biology',
    subBranch: 'Unit X · Ecology',
    classLevel: '12',
    chapterNumber: 12,
    chapterKey: 'Ecosystem',
    title: {
      en: 'Ecosystem',
      mr: 'परिसंस्था',
      hi: 'पारितंत्र',
    },
    topics: [
      { en: 'Productivity (GPP, NPP & Secondary)', mr: 'उत्पादकता (GPP, NPP व द्वितीयक)', hi: 'उत्पादकता (GPP, NPP व द्वितीयक)' },
      { en: 'Decomposition (5 Steps & Controlling Factors)', mr: 'विघटन (5 टप्पे व घटक)', hi: 'अपघटन (5 चरण व कारक)' },
      { en: 'Energy Flow, PAR & Lindeman’s 10% Law', mr: 'ऊर्जा प्रवाह, PAR व 10% नियम', hi: 'ऊर्जा प्रवाह, PAR व 10% नियम' },
      { en: 'Ecological Pyramids (Number, Biomass, Energy)', mr: 'पर्यावरणीय पिरॅमिड्स (संख्या, जैववस्तुमान, ऊर्जा)', hi: 'पारिस्थितिक पिरामिड' },
    ],
    weightageNote: {
      en: 'Consistent · 2–3 NEET questions typically',
      mr: 'नियमित · 2–3 NEET प्रश्न',
      hi: 'नियमित · 2–3 NEET प्रश्न',
    },
    introduction: {
      en: 'An ecosystem is a functional unit of nature with four key processes: productivity, decomposition, energy flow (unidirectional), and nutrient cycling.',
      mr: 'परिसंस्था हे निसर्गाचे कार्यशील एकक असून तिची चार प्रमुख कार्ये आहेत: उत्पादकता, विघटन, ऊर्जा प्रवाह (एकदिशा) आणि पोषकद्रव्य चक्र.',
      hi: 'पारितंत्र प्रकृति की क्रियात्मक इकाई है जिसके चार प्रमुख घटक हैं: उत्पादकता, अपघटन, ऊर्जा प्रवाह तथा पोषक चक्रण।',
    },
    objectives: [
      { en: 'Relate GPP, R, and NPP accurately.', mr: 'GPP − R = NPP हे सूत्र वापरणे.', hi: 'GPP − R = NPP संबंध समझना।' },
      { en: 'Identify when pyramids of biomass/number are inverted.', mr: 'उलटे पिरॅमिड्स (समुद्रातील जैववस्तुमान) ओळखणे.', hi: 'उल्टे पिरामिड के अपवाद याद रखना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Productivity & Decomposition', mr: '1. उत्पादकता व विघटन', hi: '1. उत्पादकता व अपघटन' },
        body: {
          en: 'NPP = GPP − R (available biomass for heterotrophs). Annual biosphere NPP ≈ 170 billion tons (dry weight); oceans cover ~70% surface but contribute only 55 billion tons.\n\n5 steps of decomposition (mostly aerobic): Fragmentation (detritivores like earthworm) → Leaching → Catabolism (bacterial/fungal enzymes) → Humification (dark colloidal humus, resistant to microbes) → Mineralisation. Faster in warm, moist environment with nitrogen/sugar-rich detritus; slower if rich in lignin & chitin.',
          mr: 'NPP = GPP − R. एकूण जागतिक वार्षिक NPP ~170 अब्ज टन (समुद्र ~70% असूनही फक्त 55 अब्ज टन).\n\nविघटनाचे 5 टप्पे: तुकडे होणे (गांडूळ) → निस्यंदन (Leaching) → अपचय → ह्युमिफिकेशन → खनिजीकरण. उबदार व दमट हवामानात विघटन जलद होते; लिग्निन/कायटिन असल्यास मंद.',
          hi: 'NPP = GPP − R। वार्षिक कुल NPP ~170 बिलियन टन (महासागर ~55 बिलियन टन)।\n\nअपघटन के 5 चरण: खंडन → निक्षालन → अपचयन → ह्यूमीफिकेशन → खनिजीभवन।',
        },
      },
      {
        heading: { en: '2. Energy Flow & Ecological Pyramids', mr: '2. ऊर्जा प्रवाह व पर्यावरणीय पिरॅमिड्स', hi: '2. ऊर्जा प्रवाह व पारिस्थितिक पिरामिड' },
        body: {
          en: 'Less than 50% of incident solar radiation is PAR (Photosynthetically Active Radiation). Plants capture only 2–10% of PAR (1–5% of total sunlight). Energy transfer follows Lindeman’s 10% law (always unidirectional).\n\n• Pyramid of Energy: ALWAYS upright (never inverted).\n• Pyramid of Biomass: Upright on land; INVERTED in sea (biomass of fishes far exceeds phytoplankton).\n• Pyramid of Number: Usually upright; inverted/spindle in a single big tree ecosystem.\n• Note: Saprophytes (decomposers) are NOT given any place in ecological pyramids.',
          mr: 'एकूण सौर ऊर्जेच्या <50% भाग PAR असतो; वनस्पती फक्त 2–10% PAR पकडतात.\n• ऊर्जेचा पिरॅमिड: नेहमीच सरळ (upright).\n• जैववस्तुमानाचा पिरॅमिड: समुद्रात उलटा (inverted).\n• विघटकांना (saprophytes) पिरॅमिडमध्ये स्थान दिलेले नाही.',
          hi: 'कुल सौर विकिरण का <50% PAR है; पादप 2–10% PAR ग्रहण करते हैं।\n• ऊर्जा पिरामिड सदैव सीधा होता है। समुद्र में जैवभार पिरामिड उल्टा होता है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'In aquatic ecosystems, GFC (grazing food chain) is major conduit; in terrestrial ecosystems, much larger fraction flows via DFC (detritus food chain).', mr: 'जलीय परिसंस्थेत GFC तर भू-परिसंस्थेत DFC द्वारे जास्त ऊर्जा वाहते.', hi: 'जलीय में GFC व स्थलीय में DFC मुख्य ऊर्जा मार्ग है।' },
    ],
    definitions: [
      { term: { en: 'Standing Crop', mr: 'स्थायी पीक', hi: 'खड़ी फसल' }, meaning: { en: 'Mass of living material (biomass) present at a trophic level at a particular time.', mr: 'एका विशिष्ट वेळी पोषण पातळीवर असलेले एकूण जिवंत वस्तुमान.', hi: 'किसी विशिष्ट समय पर पोषी स्तर में उपस्थित जीवित पदार्थ की मात्रा।' } },
    ],
    formulas: [
      { label: { en: 'Net Primary Productivity', mr: 'निव्वळ प्राथमिक उत्पादकता', hi: 'नेट प्राथमिक उत्पादकता' }, expression: 'NPP = GPP − R' },
      { label: { en: 'Lindeman’s 10% Law', mr: '10% ऊर्जा नियम', hi: '10% नियम' }, expression: 'Eₙ₊₁ = 0.10 × Eₙ' },
    ],
    quickRevision: [
      { en: 'Pyramid of energy can NEVER be inverted because energy is lost as heat at every step.', mr: 'प्रत्येक पातळीवर उष्णतेच्या रूपात ऊर्जा वाया गेल्याने ऊर्जेचा पिरॅमिड कधीही उलटा नसतो.', hi: 'ऊर्जा पिरामिड कभी उल्टा नहीं हो सकता।' },
    ],
    isPremium: false,
  },
  {
    id: 'bio-12-ch13-biodiversity',
    subject: 'Biology',
    subBranch: 'Unit X · Ecology',
    classLevel: '12',
    chapterNumber: 13,
    chapterKey: 'Biodiversity and Conservation',
    title: {
      en: 'Biodiversity and Conservation',
      mr: 'जैवविविधता व संवर्धन',
      hi: 'जैव विविधता एवं संरक्षण',
    },
    topics: [
      { en: 'Levels of Biodiversity (Genetic, Species, Ecological)', mr: 'जैवविविधतेचे स्तर (जनुकीय, प्रजाती, पर्यावरणीय)', hi: 'जैव विविधता के स्तर' },
      { en: 'Patterns: Latitudinal Gradient & Species-Area Relationship', mr: 'अक्षांशीय प्रवणता व प्रजाती-क्षेत्रफळ संबंध', hi: 'अक्षांशीय प्रवणता व जाति-क्षेत्र संबंध' },
      { en: 'Loss of Biodiversity — The Evil Quartet', mr: 'जैवविविधतेचा ऱ्हास — चार प्रमुख कारणे', hi: 'जैव विविधता क्षति के चार मुख्य कारण' },
      { en: 'In-situ vs Ex-situ Conservation & Hotspots', mr: 'इन-सिटू व एक्स-सिटू संवर्धन आणि हॉटस्पॉट्स', hi: 'स्वस्थाने व बाह्यस्थाने संरक्षण तथा हॉटस्पॉट' },
    ],
    weightageNote: {
      en: 'High yield · 2–4 direct NEET questions typically',
      mr: 'महत्त्वाचे · 2–4 थेट NEET प्रश्न',
      hi: 'महत्वपूर्ण · 2–4 सीधे NEET प्रश्न',
    },
    introduction: {
      en: 'Term popularised by Edward Wilson. Robert May estimates global species diversity at ~7 million. India has only 2.4% of world land area but holds an impressive 8.1% of global species diversity (one of 12 megadiversity countries).',
      mr: 'एडवर्ड विल्सन यांनी जैवविविधता ही संज्ञा लोकप्रिय केली. रॉबर्ट मे यांच्या मते पृथ्वीवर ~7 दशलक्ष प्रजाती आहेत. भारताचे क्षेत्रफळ जगाच्या फक्त 2.4% असूनही जागतिक जैवविविधतेचा 8.1% वाटा भारतात आहे.',
      hi: 'एडवर्ड विल्सन ने शब्द लोकप्रिय किया। रॉबर्ट मे का अनुमान ~7 मिलियन जातियाँ। भारत में विश्व भूमि का 2.4% किंतु जैव विविधता का 8.1% भाग है।',
    },
    objectives: [
      { en: 'Interpret Z-value in Humboldt’s Species-Area equation.', mr: 'हम्बोल्टच्या समीकरणातील Z ची मूल्ये लक्षात ठेवणे.', hi: 'हम्बोल्ट समीकरण में Z मान समझना।' },
      { en: 'Classify in-situ vs ex-situ conservation examples.', mr: 'इन-सिटू व एक्स-सिटू संवर्धनाची उदाहरणे ओळखणे.', hi: 'स्वस्थाने व बाह्यस्थाने संरक्षण उदाहरण पहचानना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Patterns & Species-Area Relationship', mr: '1. जैवविविधतेचे नमुने व हम्बोल्ट समीकरण', hi: '1. प्रतिरूप व जाति-क्षेत्र संबंध' },
        body: {
          en: '• Genetic diversity example: Rauwolfia vomitoria (reserpine potency across Himalayas); >50,000 rice strains, ~1,000 mango varieties in India.\n• Over 70% of all recorded species are animals, and insects make up >70% of animals. Fungi outnumber combined total of fishes, amphibians, reptiles, and mammals!\n• Alexander von Humboldt: S = CAᶻ  ⇒  log S = log C + Z log A (rectangular hyperbola normally; straight line on log-log scale). Z = 0.1–0.2 (small regions), Z = 0.6–1.2 (entire continents), Z = 1.15 (frugivorous birds & mammals in tropical forests).\n• David Tilman’s plots: higher diversity = less year-to-year biomass variation & higher productivity. Paul Ehrlich: Rivet popper hypothesis.',
          mr: '• एकूण प्रजातींपैकी >70% प्राणी आहेत (आणि प्राण्यांत >70% कीटक). बुरशींची संख्या मासे+उभयचर+सरपटणारे+सस्तन यांच्या एकत्रित संख्येपेक्षा जास्त आहे.\n• हम्बोल्ट समीकरण: log S = log C + Z log A (सामान्यतः Z = 0.1–0.2; मोठ्या खंडासाठी Z = 0.6–1.2).\n• पॉल एहरलिच: रिव्हेट पॉपर परिकल्पना.',
          hi: '• 70% से अधिक जातियाँ जंतु हैं (जिनमें >70% कीट)।\n• हम्बोल्ट: log S = log C + Z log A (छोटे क्षेत्र Z = 0.1–0.2; महाद्वीप Z = 0.6–1.2; फलाहारी पक्षी 1.15)। पॉल एहरलिच: रिवेट पॉपर परिकल्पना।',
        },
      },
      {
        heading: { en: '2. The Evil Quartet & Conservation', mr: '2. ऱ्हासाची 4 कारणे व संवर्धन', hi: '2. क्षति के 4 कारण व संरक्षण' },
        body: {
          en: 'The Evil Quartet: (1) Habitat loss & fragmentation (MOST important — Amazon rainforest "lungs of the planet" produces ~20% O₂), (2) Over-exploitation (Steller’s sea cow, passenger pigeon), (3) Alien species invasions (Nile perch in Lake Victoria wiped out >200 cichlid fishes; Parthenium, Lantana, Eichhornia; African catfish Clarias gariepinus), (4) Co-extinctions.\n\n• In-situ (on-site): Biodiversity hotspots (34 globally; 3 cover India — Western Ghats & Sri Lanka, Indo-Burma, Himalaya; <2% land area), Biosphere reserves (14), National parks (90), Wildlife sanctuaries (448), Sacred groves (Khasi-Jaintia, Aravalli, Western Ghats, Sarguja/Bastar).\n• Ex-situ (off-site): Zoological parks, botanical gardens, wildlife safari parks, cryopreservation (liquid N₂ at −196°C), seed banks, tissue culture.',
          mr: 'ऱ्हासाची 4 कारणे: (1) अधिवास नष्ट होणे (सर्वात मोठे; अ‍ॅमेझॉन = ~20% O₂), (2) अतिवापर, (3) परदेशी प्रजातींचे आक्रमण (नाईल पर्च, गाजरगवत, जलपर्णी, Clarias gariepinus), (4) सह-विलुप्ती.\n\n• इन-सिटू: हॉटस्पॉट्स (जगात 34; भारतात 3 — पश्चिम घाट, इंडो-बर्मा, हिमालय), राष्ट्रीय उद्याने, अभयारण्ये, देवराई (sacred groves).\n• एक्स-सिटू: प्राणिसंग्रहालय, वनस्पती उद्यान, क्रायोप्रिझर्वेशन (−196°C द्रव N₂), बीज बँक.',
          hi: 'चार कारण: आवास क्षति व विखंडन (प्रमुख), अतिदोहन, विदेशी जातियों का आक्रमण (नाइल पर्च, पार्थेनियम, आइकोर्निया), सह-विलुप्तता।\n\n• स्वस्थाने: 34 हॉटस्पॉट (भारत: पश्चिमी घाट, इंडो-बर्मा, हिमालय), राष्ट्रीय उद्यान, पवित्र उपवन।\n• बाह्यस्थाने: चिड़ियाघर, वनस्पति उद्यान, क्रायोप्रिजर्वेशन (−196°C), बीज बैंक।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Earth Summit (Rio de Janeiro, 1992) & World Summit on Sustainable Development (Johannesburg, 2002).', mr: 'पृथ्वी परिषद (रिओ, 1992) व शाश्वत विकास परिषद (जोहान्सबर्ग, 2002).', hi: 'पृथ्वी सम्मेलन (रियो, 1992) व विश्व सम्मेलन (जोहान्सबर्ग, 2002)।' },
    ],
    definitions: [
      { term: { en: 'Endemism', mr: 'स्थानिकता (Endemism)', hi: 'स्थानिकता' }, meaning: { en: 'Species confined naturally to a specific region and found nowhere else on Earth — a key criterion for biodiversity hotspots.', mr: 'फक्त एका विशिष्ट प्रदेशातच आढळणाऱ्या प्रजाती — हॉटस्पॉटचा प्रमुख निकष.', hi: 'केवल एक विशिष्ट क्षेत्र तक सीमित जातियाँ।' } },
    ],
    formulas: [
      { label: { en: 'Species-Area Relation', mr: 'प्रजाती-क्षेत्रफळ सूत्र', hi: 'जाति-क्षेत्र समीकरण' }, expression: 'S = C · Aᶻ   |   log S = log C + Z · log A' },
      { label: { en: 'Cryopreservation Temp', mr: 'क्रायोप्रिझर्वेशन तापमान', hi: 'निम्नताप परिरक्षण' }, expression: '−196°C (Liquid Nitrogen)' },
    ],
    quickRevision: [
      { en: 'Recent extinctions: Dodo (Mauritius), Quagga (Africa), Thylacine (Australia), Steller’s sea cow (Russia), Bali/Javan/Caspian tiger subspecies.', mr: 'अलीकडे नामशेष: डोडो (मॉरिशस), क्वागा (आफ्रिका), थायलासिन (ऑस्ट्रेलिया), स्टेलर सी काऊ (रशिया).', hi: 'विलुप्त: डोडो, क्वागा, थाइलासीन, स्टेलर समुद्री गाय, बाली/जावा/कैस्पियन बाघ।' },
      { en: 'India share: 2.4% land area → 8.1% global biodiversity.', mr: 'भारत: 2.4% जमीन → 8.1% जागतिक जैवविविधता.', hi: 'भारत: 2.4% भूमि → 8.1% वैश्विक जैव विविधता।' },
    ],
    isPremium: false,
  },
];
