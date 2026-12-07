import type { ChapterMaterial } from '../types';

/**
 * Complete Class 12 Biology (NCERT Rationalized Syllabus for NEET-UG)
 * Part 1: Unit VI (Reproduction) & Unit VII (Genetics and Evolution) — Chapters 1 to 6
 */
export const BIOLOGY_CLASS_12_PART_1: ChapterMaterial[] = [
  {
    id: 'bio-12-ch1-flowering-repro',
    subject: 'Biology',
    subBranch: 'Unit VI · Botany',
    classLevel: '12',
    chapterNumber: 1,
    chapterKey: 'Sexual Reproduction in Flowering Plants',
    title: {
      en: 'Sexual Reproduction in Flowering Plants',
      mr: 'सपुष्प वनस्पतींमधील लैंगिक प्रजनन',
      hi: 'पुष्पी पादपों में लैंगिक जनन',
    },
    topics: [
      { en: 'Flower Structure, Microsporogenesis & Pollen Grain', mr: 'फुलाची रचना, लघूबीजाणुजनन व परागकण', hi: 'पुष्प संरचना, लघुबीजाणुजनन व परागकण' },
      { en: 'Megasporogenesis & 7-Celled, 8-Nucleate Embryo Sac', mr: 'महाबीजाणुजनन व 7-पेशीय, 8-केंद्रकीय भ्रूणकोश', hi: 'गुरुबीजाणुजनन व 7-कोशिकीय, 8-केंद्रकीय भ्रूणकोश' },
      { en: 'Pollination Types, Outbreeding Devices & Pollen-Pistil Interaction', mr: 'परागीभवनाचे प्रकार व पराग-स्त्रीकेसर आंतरक्रिया', hi: 'परागण के प्रकार, बहिःप्रजनन युक्तियाँ व पराग-स्त्रीकेसर संकर्षण' },
      { en: 'Double Fertilisation (Syngamy + Triple Fusion)', mr: 'द्विनिषेचन (युग्मकसंयोग + त्रिक संयोग)', hi: 'द्विनिषेचन (युग्मक संलयन + त्रिसंलयन)' },
      { en: 'Endosperm, Embryo, Seed, Fruit, Apomixis & Polyembryony', mr: 'भ्रूणपोष, भ्रूण, बीज, फळ, असंगजनन व बहुभ्रूणता', hi: 'भ्रूणपोष, भ्रूण, बीज, फल, असंगजनन व बहुभ्रूणता' },
    ],
    weightageNote: {
      en: 'High yield · 3–5 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · साधारण 3–5 NEET प्रश्न',
      hi: 'उच्च भार · सामान्यतः 3–5 NEET प्रश्न',
    },
    introduction: {
      en: 'Angiosperms reproduce sexually via flowers. The process unfolds in three stages: pre-fertilisation (gametogenesis and pollination), double fertilisation (unique to angiosperms), and post-fertilisation (development of endosperm, embryo, seed, and fruit).',
      mr: 'आवृत्तबीजी वनस्पती फुलांद्वारे लैंगिक प्रजनन करतात. यात निषेचनपूर्व घटना (युग्मकनिर्मिती व परागीभवन), द्विनिषेचन आणि निषेचनपश्चात घटना (भ्रूणपोष, भ्रूण, बीज व फळ निर्मिती) असे तीन प्रमुख टप्पे असतात.',
      hi: 'आवृतबीजी पादपों में लैंगिक जनन पुष्प द्वारा होता है। इसके तीन चरण हैं: निषेचन-पूर्व (युग्मकजनन व परागण), द्विनिषेचन (आवृतबीजियों का विशिष्ट लक्षण) तथा निषेचन-पश्च (भ्रूणपोष, भ्रूण, बीज व फल विकास)।',
    },
    objectives: [
      { en: 'Distinguish anther wall layers and tapetum role.', mr: 'परागकोशाच्या चार थरांचे व टॅपेटमचे कार्य समजून घेणे.', hi: 'परागकोश की चारों भित्तियों व टेपीटम का कार्य समझना।' },
      { en: 'Trace monosporic embryo sac development.', mr: 'एकबीजाणू भ्रूणकोश (Polygonum प्रकार) रचना स्पष्ट करणे.', hi: 'एकबीजाणुक भ्रूणकोश का विकास समझना।' },
      { en: 'Compare autogamy, geitonogamy, and xenogamy.', mr: 'स्वपरागीभवन, सजातपुष्पी व परपरागीभवन यातील फरक ओळखणे.', hi: 'स्वयुग्मन, सजातपुष्पी व परनिषेचन की तुलना करना।' },
      { en: 'Calculate ploidy of zygote, PEN, nucellus, and integuments.', mr: 'युग्मनज, PEN, बीजांडकाय व आवरणांची गुणितता काढणे.', hi: 'युग्मनज, PEN, बीजांडकाय व अध्यावरण की गुणिता ज्ञात करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Stamen, Microsporangium & Pollen Grain', mr: '1. पुंकेसर, लघूबीजाणुधानी व परागकण', hi: '1. पुंकेसर, लघुबीजाणुधानी व परागकण' },
        body: {
          en: 'A typical angiosperm anther is bilobed and dithecous (tetrasporangiate). The four wall layers are epidermis, endothecium, middle layers (protection & dehiscence), and the innermost tapetum (nourishes developing pollen; multinucleate/polyploid with dense cytoplasm).\n\nPollen grain (male gametophyte) has an outer exine made of sporopollenin (most resistant organic material, absent at germ pores) and an inner intine (cellulose + pectin). Over 60% of angiosperms shed pollen at the 2-celled stage (vegetative + generative cell); in the rest, the generative cell divides into 2 male gametes before shedding (3-celled stage).',
          mr: 'सामान्य आवृत्तबीजी परागकोश द्विखंडी (bilobed) व चार लघूबीजाणुधानीयुक्त असतो. चार थरांपैकी बाह्यत्वचा, अंतस्थ स्तर व मध्य स्तर संरक्षण व स्फोटनात मदत करतात, तर सर्वात आतील टॅपेटम परागकणांना पोषण देते (बहुकेंद्रकीय).\n\nपरागकणाचे बाह्य आवरण (exine) स्पोरोपोलेनिनचे असते (अत्यंत टिकाऊ; जनन छिद्रांवर नसते) आणि आतील आवरण (intine) सेल्युलोज व पेक्टिनचे असते. 60% पेक्षा जास्त वनस्पतींमध्ये परागकण 2-पेशीय अवस्थेत बाहेर पडतात.',
          hi: 'सामान्य आवृतबीजी परागकोश द्विपालित एवं चतुष्कोष्ठी होता है। इसकी चार भित्तियाँ बाह्यत्वचा, अंतस्थीसियम, मध्य परतें (सुरक्षा व स्फुटन) और सबसे भीतरी टेपीटम (पोषण; बहुकेंद्रकीय) हैं।\n\nपरागकण का बाह्यचोल स्पोरोपोलेनिन (अत्यधिक प्रतिरोधी; जनन छिद्र पर अनुपस्थित) तथा अंतश्चोल सेल्यूलोज व पेक्टिन का बना होता है। 60% से अधिक पादपों में परागकण 2-कोशिकीय अवस्था में झड़ते हैं।',
        },
      },
      {
        heading: { en: '2. Pistil, Ovule & Embryo Sac', mr: '2. स्त्रीकेसर, बीजांड व भ्रूणकोश', hi: '2. स्त्रीकेसर, बीजांड व भ्रूणकोश' },
        body: {
          en: 'An anatropous ovule is attached to the placenta by a funicle (junction = hilum). The diploid nucellus is enclosed by protective integuments leaving an opening called the micropyle (opposite end = chalaza).\n\nOne megaspore mother cell (MMC, 2n) undergoes meiosis to form 4 haploid megaspores; usually 3 degenerate and 1 functional megaspore undergoes 3 free-nuclear mitotic divisions to form a 7-celled, 8-nucleate embryo sac: egg apparatus (1 egg + 2 synergids with filiform apparatus at micropylar end), 3 antipodals (chalazal end), and 1 large central cell with 2 polar nuclei.',
          mr: 'बीजांड अपराशी वृंताद्वारे (funicle) जोडलेले असते. द्विगुणित बीजांडकायाभोवती आवरणे असतात व एका टोकाला बीजांडद्वार (micropyle) असते.\n\nमहाबीजाणू मातृपेशीच्या (2n) अर्धसूत्री विभाजनातून 4 एकगुणित महाबीजाणू तयार होतात; त्यापैकी 1 कार्यशील राहून 3 समसूत्री विभाजनांनी 7-पेशीय, 8-केंद्रकीय भ्रूणकोश बनतो (1 अंडपेशी, 2 सहाय्यक पेशी तंतूरूप साधनासह, 3 प्रतिध्रुवीय पेशी व 2 ध्रुवीय केंद्रके असलेली मध्यपेशी).',
          hi: 'प्रतीप बीजांड बीजांडवृंत द्वारा अपरा से जुड़ा होता है (संधि = नाभिका)। द्विगुणित बीजांडकाय अध्यावरणों से घिरा रहता है; शीर्ष पर बीजांडद्वार व विपरीत सिरे पर निभाग होता है।\n\nएक गुरुबीजाणु मातृ कोशिका (2n) से अर्धसूत्री विभाजन द्वारा 4 अगुणित गुरुबीजाणु बनते हैं; 1 क्रियाशील रहकर 3 समसूत्री विभाजनों से 7-कोशिकीय, 8-केंद्रकीय भ्रूणकोश बनाता है।',
        },
      },
      {
        heading: { en: '3. Pollination & Double Fertilisation', mr: '3. परागीभवन व द्विनिषेचन', hi: '3. परागण व द्विनिषेचन' },
        body: {
          en: 'Autogamy occurs within the same flower (assured in cleistogamous flowers like Viola, Oxalis, Commelina). Geitonogamy is functionally cross-pollination but genetically self-pollination. Xenogamy brings genetically different pollen.\n\nAbiotic agents: wind (anemophily — grasses, maize; feathery stigma, light non-sticky pollen) and water (hydrophily — Vallisneria, Hydrilla, Zostera; note water hyacinth & water lily are insect/wind pollinated!).\n\nDouble fertilisation: One male gamete (n) fuses with the egg (n) → diploid zygote (2n, syngamy). The second male gamete (n) fuses with 2 polar nuclei (n+n) → triploid primary endosperm nucleus (PEN, 3n, triple fusion).',
          mr: 'स्वपरागीभवन (Autogamy) एकाच फुलात होते (Viola, Oxalis, Commelina मधील बंद फुलांत निश्चित). सजातपुष्पी (Geitonogamy) जनुकीयदृष्ट्या स्वपरागीभवनच असते.\n\nजलीय परागीभवन Vallisneria, Hydrilla, Zostera मध्ये होते (पण जलपर्णी व कमळ यांचे परागीभवन कीटक/वाऱ्याने होते).\n\nद्विनिषेचन: पहिला पुंयुग्मक (n) + अंडपेशी (n) → युग्मनज (2n). दुसरा पुंयुग्मक (n) + 2 ध्रुवीय केंद्रके (n+n) → त्रिगुणित प्राथमिक भ्रूणपोष केंद्रक (PEN, 3n).',
          hi: 'स्वयुग्मन एक ही पुष्प में होता है (अनुन्मील्य पुष्प: वायोला, ऑक्सैलिस, कोमेलिना)। सजातपुष्पी क्रियात्मक रूप से परपरागण किंतु आनुवंशिक रूप से स्वपरागण है।\n\nद्विनिषेचन: प्रथम नर युग्मक (n) + अंड (n) → युग्मनज (2n, युग्मक संलयन)। द्वितीय नर युग्मक (n) + 2 ध्रुवीय केंद्रक → त्रिगुणित PEN (3n, त्रिसंलयन)।',
        },
      },
      {
        heading: { en: '4. Post-Fertilisation, Seed, Apomixis & Polyembryony', mr: '4. निषेचनपश्चात बदल, बीज, असंगजनन व बहुभ्रूणता', hi: '4. निषेचन-पश्च घटनाएँ, बीज, असंगजनन व बहुभ्रूणता' },
        body: {
          en: 'Endosperm develops before the embryo (coconut water = free-nuclear endosperm; white kernel = cellular endosperm). Albuminous seeds retain endosperm (wheat, maize, barley, castor); non-albuminous consume it (pea, groundnut, beans). Persistent nucellus is perisperm (black pepper, beet).\n\nFalse fruits involve thalamus (apple, strawberry, cashew). Parthenocarpic fruits develop without fertilisation and are seedless (banana). Apomixis produces seeds without fertilisation (Asteraceae, grasses). Polyembryony (multiple embryos in one seed) occurs in Citrus and mango.',
          mr: 'भ्रूणापूर्वी भ्रूणपोष तयार होतो (नारळाचे पाणी = मुक्त-केंद्रकीय भ्रूणपोष; खोबरे = पेशीय भ्रूणपोष). परिभ्रूणपोष (perisperm) काळी मिरी व बीटमध्ये आढळतो.\n\nआभासी फळे (false fruits) पुष्पासनापासून बनतात (सफरचंद, स्ट्रॉबेरी, काजू). असंगजननामुळे (apomixis) निषेचनाशिवाय बिया तयार होतात (गवत, Asteraceae). लिंबूवर्गीय व आंब्यात बहुभ्रूणता (polyembryony) दिसते.',
          hi: 'भ्रूण से पहले भ्रूणपोष विकसित होता है (नारियल पानी = मुक्त-केंद्रकीय; सफेद गिरी = कोशिकीय)। काली मिर्च व चुकंदर में परिभ्रूणपोष (perisperm) होता है।\n\nआभासी फल (सेब, स्ट्रॉबेरी, काजू) पुष्पासन से बनते हैं। केला अनिषेकजनित फल है। असंगजनन (एस्टेरेसी, घास) में बिना निषेचन बीज बनते हैं। सिट्रस व आम में बहुभ्रूणता पाई जाती है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Viability: Rice & wheat pollen viable ~30 min; Rosaceae, Leguminosae, Solanaceae viable for months. Lupinus arcticus seed germinated after 10,000 years; Phoenix dactylifera after 2,000 years.', mr: 'भात/गहू परागकण ~30 मिनिटे जिवंत राहतात; Lupinus arcticus बीज 10,000 वर्षांनी उगवले.', hi: 'धान/गेहूँ परागकण ~30 मिनट जीवित रहते हैं; ल्यूपिनस आर्कटिकस बीज 10,000 वर्ष बाद अंकुरित हुआ।' },
      { en: 'Filiform apparatus of synergids guides pollen tube entry into the embryo sac.', mr: 'सहाय्यक पेशींतील तंतूरूप साधन परागनलिकेला मार्गदर्शन करते.', hi: 'सहायक कोशिकाओं का तंतुरूप समुच्चय परागनलिका का मार्गदर्शन करता है।' },
    ],
    definitions: [
      { term: { en: 'Sporopollenin', mr: 'स्पोरोपोलेनिन', hi: 'स्पोरोपोलेनिन' }, meaning: { en: 'Chemically inert, toughest organic polymer forming pollen exine; no known enzyme degrades it.', mr: 'परागकणाच्या बाह्य आवरणातील अत्यंत टिकाऊ सेंद्रिय पदार्थ; कोणतेही विकर त्याचे विघटन करत नाही.', hi: 'पराग बाह्यचोल बनाने वाला सर्वाधिक प्रतिरोधी कार्बनिक पदार्थ; इसे कोई एंजाइम अपघटित नहीं कर सकता।' } },
      { term: { en: 'Perisperm', mr: 'परिभ्रूणपोष', hi: 'परिभ्रूणपोष' }, meaning: { en: 'Residual, persistent diploid nucellus found in seeds like black pepper and beet.', mr: 'काळी मिरी व बीटच्या बियांमध्ये शिल्लक राहिलेला द्विगुणित बीजांडकाय.', hi: 'काली मिर्च और चुकंदर के बीजों में बचा हुआ द्विगुणित बीजांडकाय।' } },
      { term: { en: 'Scutellum', mr: 'स्कुटेलम', hi: 'स्कूटेलम' }, meaning: { en: 'Single shield-shaped cotyledon situated laterally in monocot (grass) embryos.', mr: 'एकदल (गवतवर्गीय) भ्रूणातील ढालीसारखे एकमेव बीजपत्र.', hi: 'एकबीजपत्री (घास) भ्रूण का ढाल के आकार का एकल बीजपत्र।' } },
    ],
    formulas: [
      { label: { en: 'Meiosis for n pollen grains', mr: 'n परागकणांसाठी अर्धसूत्री विभाजन', hi: 'n परागकण हेतु अर्धसूत्री विभाजन' }, expression: 'PMC meiosis = n / 4' },
      { label: { en: 'Meiosis for n seeds', mr: 'n बियांसाठी एकूण अर्धसूत्री विभाजन', hi: 'n बीजों हेतु कुल अर्धसूत्री विभाजन' }, expression: 'Total meiosis = n + (n / 4) = 5n / 4' },
      { label: { en: 'Ploidy of PEN (Cross: ♀ A × ♂ B)', mr: 'PEN ची गुणितता', hi: 'PEN की गुणिता' }, expression: 'PEN = 2(♀ gamete) + 1(♂ gamete)' },
    ],
    quickRevision: [
      { en: 'Embryo sac is 7-celled, 8-nucleate (1 egg, 2 synergids, 3 antipodals, 1 central cell with 2 polar nuclei).', mr: 'भ्रूणकोश 7-पेशीय, 8-केंद्रकीय असतो.', hi: 'भ्रूणकोश 7-कोशिकीय एवं 8-केंद्रकीय होता है।' },
      { en: 'Emasculation is NOT required if the female parent bears unisexual flowers.', mr: 'मादी वनस्पतीची फुले एकलिंगी असल्यास विपुंसन (emasculation) लागत नाही.', hi: 'मादा जनक में एकलिंगी पुष्प होने पर विपुंसन की आवश्यकता नहीं होती।' },
      { en: 'Coleoptile protects plumule; coleorhiza encloses radicle in grass embryos.', mr: 'कोलिओप्टाइल प्रांकुराचे व कोलिओरायझा मूलांकुराचे संरक्षण करते.', hi: 'प्रांकुरचोल प्रांकुर को तथा मूलांकुरचोल मूलांकुर को ढकता है।' },
    ],
    solvedExample: {
      problem: { en: 'How many meiotic divisions are required to produce 100 seeds in a typical angiosperm?', mr: '100 बिया तयार होण्यासाठी एकूण किती अर्धसूत्री विभाजने लागतात?', hi: '100 बीज बनाने के लिए कितने अर्धसूत्री विभाजन आवश्यक हैं?' },
      solution: { en: '100 eggs require 100 meiotic divisions (1 functional megaspore per meiosis). 100 pollen grains require 100/4 = 25 meiotic divisions. Total = 100 + 25 = 125.', mr: '100 अंडपेशींसाठी 100 आणि 100 परागकणांसाठी 100/4 = 25. एकूण = 125.', hi: '100 अंड के लिए 100 और 100 परागकण के लिए 25; कुल = 125।' },
      answer: '125 meiotic divisions',
    },
    isPremium: false,
  },
  {
    id: 'bio-12-ch2-human-repro',
    subject: 'Biology',
    subBranch: 'Unit VI · Zoology',
    classLevel: '12',
    chapterNumber: 2,
    chapterKey: 'Human Reproduction',
    title: {
      en: 'Human Reproduction',
      mr: 'मानवी प्रजनन',
      hi: 'मानव जनन',
    },
    topics: [
      { en: 'Male & Female Reproductive Systems', mr: 'पुरुष व स्त्री प्रजनन संस्था', hi: 'नर व मादा जनन तंत्र' },
      { en: 'Spermatogenesis & Oogenesis', mr: 'शुक्रजनन व अंडजनन', hi: 'शुक्रजनन व अंडजनन' },
      { en: 'Menstrual Cycle & Hormonal Control', mr: 'ऋतुचक्र व संप्रेरक नियंत्रण', hi: 'आर्तव चक्र व हार्मोनल नियंत्रण' },
      { en: 'Fertilisation, Implantation, Placenta & Parturition', mr: 'निषेचन, रोपण, अपरा व प्रसूती', hi: 'निषेचन, अंतर्रोपण, अपरा व प्रसव' },
    ],
    weightageNote: {
      en: 'High yield · 3–5 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · साधारण 3–5 NEET प्रश्न',
      hi: 'उच्च भार · सामान्यतः 3–5 NEET प्रश्न',
    },
    introduction: {
      en: 'Humans are sexually reproducing, viviparous organisms. This chapter covers anatomy of testes and ovaries, gametogenesis, the 28-day menstrual cycle, fertilisation at the ampullary region, embryonic development, placental hormones, parturition, and lactation.',
      mr: 'मानव हा लैंगिक प्रजनन करणारा व जरायुज सजीव आहे. यात वृषण व अंडाशयाची रचना, शुक्रजनन, अंडजनन, ऋतुचक्र, निषेचन, भ्रूणरोपण, अपरा, प्रसूती आणि दुग्धस्राव यांचा सविस्तर अभ्यास आहे.',
      hi: 'मानव लैंगिक जनन करने वाला सजीवप्रजक प्राणी है। इस अध्याय में जनन तंत्र, युग्मकजनन, आर्तव चक्र, निषेचन, अंतर्रोपण, अपरा, प्रसव तथा दुग्धस्रवण का अध्ययन है।',
    },
    objectives: [
      { en: 'Trace sperm pathway from seminiferous tubules to urethra.', mr: 'शुक्रजंतूंचा मार्ग क्रमवार समजून घेणे.', hi: 'शुक्राणु परिवहन मार्ग को क्रमबद्ध समझना।' },
      { en: 'Correlate LH, FSH, estrogen, and progesterone during the menstrual cycle.', mr: 'ऋतुचक्रातील LH, FSH, इस्ट्रोजेन व प्रोजेस्टेरॉनचे बदल ओळखणे.', hi: 'आर्तव चक्र में हार्मोनों के स्तर का सहसंबंध समझना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Male Reproductive System & Spermatogenesis', mr: '1. पुरुष प्रजनन संस्था व शुक्रजनन', hi: '1. नर जनन तंत्र व शुक्रजनन' },
        body: {
          en: 'Testes lie in the scrotum maintaining 2–2.5°C lower temperature than normal body temperature for spermatogenesis. Each testis has ~250 testicular lobules, each with 1–3 seminiferous tubules lined by spermatogonia (germ cells) and Sertoli cells (nutrition). Interstitial spaces contain Leydig cells which secrete androgens (testosterone).\n\nPathway of sperm: Seminiferous tubules → Rete testis → Vasa efferentia → Epididymis → Vas deferens → Ejaculatory duct → Urethra. Accessory glands: paired seminal vesicles, single prostate, paired bulbourethral (Cowper’s) glands — seminal plasma is rich in fructose, calcium, and certain enzymes.\n\nHormonal control: Hypothalamus secretes GnRH → anterior pituitary releases LH (acts on Leydig cells → androgens) and FSH (acts on Sertoli cells → factors aiding spermiogenesis).',
          mr: 'शुक्रजननासाठी वृषणकोशातील तापमान शरीरापेक्षा 2–2.5°C कमी असते. शुक्रजनन नलिकांमध्ये शुक्रमातृपेशी व सर्टोली पेशी (पोषण) असतात; बाहेरील लेडिग पेशी टेस्टोस्टेरॉन स्रवतात.\n\nमार्ग: शुक्रजनन नलिका → रेटे टेस्टिस → वासा एफरेंशिया → एपिडिडायमिस → वास डेफरन्स → मूत्रमार्ग. LH लेडिग पेशींवर आणि FSH सर्टोली पेशींवर कार्य करते.',
          hi: 'वृषणकोश शुक्रजनन हेतु शरीर से 2–2.5°C कम तापमान बनाए रखता है। शुक्रजनक नलिका में नर जर्म कोशिकाएँ व सर्टोली कोशिकाएँ होती हैं; अंतराली अवकाश में लेडिग कोशिकाएँ एण्ड्रोजन स्रावित करती हैं।\n\nLH लेडिग कोशिकाओं पर तथा FSH सर्टोली कोशिकाओं पर कार्य करता है।',
        },
      },
      {
        heading: { en: '2. Oogenesis & Menstrual Cycle', mr: '2. अंडजनन व ऋतुचक्र', hi: '2. अंडजनन व आर्तव चक्र' },
        body: {
          en: 'Oogenesis begins in embryonic life — no new oogonia are formed after birth. Primary oocytes arrest at prophase-I (diplotene). At puberty, only 60,000–80,000 primary follicles remain per ovary. Secondary oocyte arrests at metaphase-II until sperm entry.\n\nMenstrual cycle (~28/29 days): Menstrual phase (days 3–5, endometrium breaks down due to progesterone drop), Follicular/Proliferative phase (FSH stimulates follicle growth & estrogen), Ovulatory phase (~day 14, LH surge ruptures Graafian follicle), and Luteal/Secretory phase (corpus luteum secretes progesterone maintaining endometrium).',
          mr: 'अंडजनन गर्भावस्थेतच सुरू होते; जन्मानंतर नवीन अंडमातृपेशी तयार होत नाहीत. प्राथमिक अंडपेशी प्रोफेज-I मध्ये थांबतात. द्वितीयक अंडपेशी मेटाफेज-II मध्ये शुक्रजंतू प्रवेशापर्यंत थांबते.\n\nऋतुचक्र (~28 दिवस): सुमारे 14 व्या दिवशी LH surge मुळे अंडमोचन (ovulation) होते. नंतर कॉर्पस ल्युटियम प्रोजेस्टेरॉन स्रवून गर्भाशयाचा अंतःस्तर टिकवते.',
          hi: 'अंडजनन भ्रूणीय अवस्था में शुरू होता है। प्राथमिक अंडक प्रोफेज-I में तथा द्वितीयक अंडक मेटाफेज-II में रुकता है।\n\nआर्तव चक्र (~28 दिन) के लगभग 14वें दिन LH सर्ज से अंडोत्सर्ग होता है। पीत पिंड (कॉर्पस ल्यूटियम) प्रोजेस्टेरॉन स्रावित करता है।',
        },
      },
      {
        heading: { en: '3. Fertilisation, Placenta & Parturition', mr: '3. निषेचन, अपरा व प्रसूती', hi: '3. निषेचन, अपरा व प्रसव' },
        body: {
          en: 'Fertilisation occurs in the ampullary region of the fallopian tube. Zona pellucida blocks polyspermy. Cleavage forms morula (8–16 blastomeres) → blastocyst (outer trophoblast + inner cell mass). Implantation occurs in the endometrium.\n\nPlacenta secretes hCG, hPL, estrogens, and progestogens; relaxin is secreted by the ovary in later pregnancy. Note: hCG, hPL, and relaxin are produced ONLY during pregnancy.\n\nParturition is a neuroendocrine reflex triggered by foetal ejection reflex → maternal pituitary releases oxytocin causing strong uterine contractions. First milk (colostrum) is rich in IgA antibodies.',
          mr: 'निषेचन अंडनलिकेच्या अ‍ॅम्पुला (ampulla) भागात होते. ब्लास्टोसिस्ट गर्भाशयाच्या अंतःस्तरात रोपित होते.\n\nअपरा hCG, hPL, इस्ट्रोजेन व प्रोजेस्टोजेन स्रवते; रिलॅक्सिन अंडाशयातून स्रवते (hCG, hPL, रिलॅक्सिन फक्त गरोदरपणातच तयार होतात). प्रसूतीवेळी ऑक्सिटोसिन गर्भाशयाचे आकुंचन घडवते. कोलोस्ट्रममध्ये IgA प्रतिपिंडे भरपूर असतात.',
          hi: 'निषेचन अंडवाहिनी के तुंबिका (एम्पुला) भाग में होता है। ब्लास्टोसिस्ट (कोरकपुटी) का अंतर्रोपण अंतःगर्भाशय स्तर में होता है।\n\nhCG, hPL तथा रिलैक्सिन केवल सगर्भता में उत्पन्न होते हैं। प्रसव ऑक्सीटोसिन प्रेरित तंत्रिका-अंतःस्रावी क्रिया है। कोलोस्ट्रम में IgA प्रतिरक्षी प्रचुर होते हैं।',
        },
      },
    ],
    importantConcepts: [
      { en: '1 month: heart formed; 2 months: limbs & digits; 12 weeks (1st trimester): major organ systems; 5th month: first movement & hair on head; 24 weeks: fine body hair, eyelids separate, eyelashes.', mr: '1 महिना: हृदय; 2 महिने: हात-पाय व बोटे; 5 वा महिना: पहिली हालचाल व डोक्यावर केस.', hi: '1 माह: हृदय; 2 माह: पाद व अंगुलियाँ; 5वाँ माह: प्रथम गति व सिर के बाल।' },
    ],
    definitions: [
      { term: { en: 'Spermiogenesis vs Spermiation', mr: 'स्पर्मिओजेनेसिस व स्पर्मिएशन', hi: 'शुक्रकायांतरण व वीर्यसेचन' }, meaning: { en: 'Spermiogenesis = spermatids transforming into spermatozoa. Spermiation = release of sperms from seminiferous tubules.', mr: 'स्पर्मॅटिडचे शुक्रजंतूत रूपांतर = स्पर्मिओजेनेसिस; नलिकेतून मुक्त होणे = स्पर्मिएशन.', hi: 'स्पर्मेटिड का शुक्राणु में रूपांतरण = शुक्रकायांतरण; नलिका से मोचन = स्पर्मिएशन।' } },
      { term: { en: 'Acrosome', mr: 'अ‍ॅक्रोसोम', hi: 'एक्रोसोम' }, meaning: { en: 'Cap-like Golgi-derived structure on sperm head containing hydrolytic enzymes (sperm lysins) for fertilisation.', mr: 'शुक्रजंतूच्या डोक्यावरील गॉल्गीपासून बनलेली रचना; यात निषेचनास मदत करणारी विकरे असतात.', hi: 'शुक्राणु शीर्ष पर स्थित गॉल्जी व्युत्पन्न टोपीनुमा संरचना जिसमें निषेचन हेतु एंजाइम होते हैं।' } },
    ],
    formulas: [
      { label: { en: 'Sperm yield per Primary Spermatocyte', mr: 'प्राथमिक शुक्रपेशीपासून शुक्रजंतू', hi: 'प्राथमिक शुक्राणुकोशिका से शुक्राणु' }, expression: '1 Primary (2n) → 2 Secondary (n) → 4 Sperms (n)' },
      { label: { en: 'Ovum yield per Primary Oocyte', mr: 'प्राथमिक अंडपेशीपासून अंडपेशी', hi: 'प्राथमिक अंडक से अंडाणु' }, expression: '1 Primary (2n) → 1 Ovum (n) + Polar bodies' },
      { label: { en: 'Normal Ejaculate', mr: 'सामान्य वीर्य प्रमाण', hi: 'सामान्य स्खलन' }, expression: '200–300 million sperms (≥60% normal shape, ≥40% vigorous motility)' },
    ],
    quickRevision: [
      { en: 'LH surge triggers ovulation on ~day 14 of a 28-day cycle.', mr: 'LH surge मुळे सुमारे 14 व्या दिवशी अंडमोचन होते.', hi: 'LH सर्ज लगभग 14वें दिन अंडोत्सर्ग प्रेरित करता है।' },
      { en: 'Middle piece of sperm contains spiral mitochondria providing energy for tail motility.', mr: 'शुक्रजंतूच्या मध्य भागात मायटोकॉन्ड्रिया ऊर्जेसाठी असतात.', hi: 'शुक्राणु के मध्य भाग में माइटोकॉन्ड्रिया गति हेतु ऊर्जा देते हैं।' },
      { en: 'Three uterine layers: perimetrium (outer), myometrium (smooth muscle), endometrium (cyclic inner layer).', mr: 'गर्भाशयाचे थर: पेरीमेट्रियम, मायोमेट्रियम, एंडोमेट्रियम.', hi: 'गर्भाशय स्तर: परिगर्भाशय, गर्भाशय पेशीस्तर, अंतःगर्भाशय स्तर।' },
    ],
    isPremium: false,
  },
  {
    id: 'bio-12-ch3-repro-health',
    subject: 'Biology',
    subBranch: 'Unit VI · Zoology',
    classLevel: '12',
    chapterNumber: 3,
    chapterKey: 'Reproductive Health',
    title: {
      en: 'Reproductive Health',
      mr: 'प्रजनन स्वास्थ्य',
      hi: 'जनन स्वास्थ्य',
    },
    topics: [
      { en: 'RCH Programmes & Amniocentesis', mr: 'RCH कार्यक्रम व अ‍ॅम्निओसेंटेसिस', hi: 'RCH कार्यक्रम व उल्बवेधन' },
      { en: 'Contraceptive Methods (Natural, Barrier, IUDs, Pills, Surgical)', mr: 'गर्भनिरोधक पद्धती (IUDs, गोळ्या, शस्त्रक्रिया)', hi: 'गर्भनिरोधक विधियाँ (IUDs, गोलियाँ, शल्यक्रिया)' },
      { en: 'MTP & Sexually Transmitted Infections (STIs)', mr: 'MTP व लैंगिक संक्रमित रोग (STIs)', hi: 'MTP व यौन संचारित संक्रमण (STIs)' },
      { en: 'Infertility & Assisted Reproductive Technologies (ART)', mr: 'वंध्यत्व व सहाय्यक प्रजनन तंत्रज्ञान (ART)', hi: 'बंध्यता व सहायक जनन प्रौद्योगिकियाँ (ART)' },
    ],
    weightageNote: {
      en: 'Consistent · 2–3 NEET questions typically',
      mr: 'नियमित विचारले जाणारे · 2–3 NEET प्रश्न',
      hi: 'नियमित · सामान्यतः 2–3 NEET प्रश्न',
    },
    introduction: {
      en: 'Reproductive health refers to total physical, emotional, behavioural, and social well-being in all aspects of reproduction. This chapter covers population stabilisation, contraceptive devices, MTP, STIs, and infertility treatments (IVF, ZIFT, GIFT, ICSI).',
      mr: 'प्रजनन स्वास्थ्य म्हणजे प्रजननाशी संबंधित संपूर्ण शारीरिक, भावनिक व सामाजिक स्वास्थ्य. यात गर्भनिरोधक पद्धती, MTP, लैंगिक रोग आणि वंध्यत्वावरील आधुनिक उपचार (IVF, ZIFT, GIFT, ICSI) समाविष्ट आहेत.',
      hi: 'जनन स्वास्थ्य से तात्पर्य जनन के सभी पहलुओं में संपूर्ण शारीरिक, भावनात्मक व सामाजिक कल्याण से है। इसमें गर्भनिरोधक, MTP, STI व ART तकनीकों का वर्णन है।',
    },
    objectives: [
      { en: 'Classify IUDs into non-medicated, Cu-releasing, and hormone-releasing.', mr: 'IUDs चे तिन्ही प्रकार व उदाहरणे लक्षात ठेवणे.', hi: 'IUDs के तीनों प्रकार व उदाहरण याद रखना।' },
      { en: 'Distinguish ZIFT, IUT, GIFT, ICSI, and AI/IUI.', mr: 'ZIFT, IUT, GIFT, ICSI व IUI यातील फरक ओळखणे.', hi: 'ZIFT, IUT, GIFT, ICSI व IUI में अंतर करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Contraceptive Methods', mr: '1. गर्भनिरोधक पद्धती', hi: '1. गर्भनिरोधक विधियाँ' },
        body: {
          en: '• Natural: Periodic abstinence (avoid days 10–17), Coitus interruptus, Lactational amenorrhoea (effective up to max 6 months post-parturition during intense lactation).\n• Barrier: Condoms (also protect against STIs/AIDS; Nirodh), diaphragms, cervical caps, vaults (reusable).\n• IUDs (most widely accepted in India):\n  - Non-medicated: Lippes loop\n  - Copper releasing: CuT, Cu7, Multiload 375 (Cu ions suppress sperm motility & fertilising capacity)\n  - Hormone releasing: Progestasert, LNG-20 (make uterus unsuitable for implantation & cervix hostile to sperms)\n• Oral Pills: Progestogen or progestogen-estrogen combinations (inhibit ovulation & implantation). Saheli (developed by CDRI, Lucknow) is a non-steroidal, once-a-week pill.\n• Surgical (sterilisation): Vasectomy (cut/tie vas deferens in males), Tubectomy (cut/tie fallopian tube in females) — poor reversibility.',
          mr: '• IUDs: औषधरहित (Lippes loop), कॉपरयुक्त (CuT, Cu7, Multiload 375 — शुक्रजंतूंची हालचाल कमी करतात), संप्रेरकयुक्त (Progestasert, LNG-20).\n• सहेली (Saheli — CDRI, लखनौ): नॉन-स्टेरॉइडल, आठवड्यातून एकदा घ्यायची गोळी.\n• शस्त्रक्रिया: पुरुषांत व्हॅसेक्टॉमी व स्त्रियांत ट्युबेक्टॉमी.',
          hi: '• IUDs: औषधि-रहित (लिप्पेस लूप), ताँबा मोचक (CuT, Cu7, मल्टीलोड 375), हार्मोन मोचक (प्रोजेस्टासर्ट, LNG-20)।\n• सहेली (CDRI, लखनऊ): गैर-स्टेरॉइडल, साप्ताहिक गोली।\n• शल्य विधि: नर में वासेक्टॉमी व मादा में ट्यूबेक्टॉमी।',
        },
      },
      {
        heading: { en: '2. STIs, MTP & Infertility (ART)', mr: '2. STIs, MTP व वंध्यत्व उपचार (ART)', hi: '2. STI, MTP व सहायक जनन तकनीकें (ART)' },
        body: {
          en: 'All STIs are completely curable if detected early EXCEPT three viral infections: Hepatitis-B, Genital herpes, and HIV infection. MTP (legalised in India in 1971; amended 2017) is considered safe during the first trimester (up to 12 weeks).\n\nART techniques:\n• ZIFT: Zygote or early embryo (up to 8 blastomeres) transferred into fallopian tube.\n• IUT: Embryo with MORE than 8 blastomeres transferred into uterus.\n• GIFT: Ovum from donor transferred into fallopian tube of female who cannot produce ovum (in-vivo fertilisation).\n• ICSI: Sperm injected directly into ovum in lab.\n• AI / IUI: Semen artificially introduced into vagina/uterus (helpful in low sperm count).',
          mr: 'हिपॅटायटिस-B, जेनिटल हर्पिस आणि HIV हे तीन विषाणूजन्य रोग वगळता इतर सर्व STIs लवकर निदान झाल्यास पूर्ण बरे होतात.\n• ZIFT: 8 ब्लास्टोमिअरपर्यंतचा भ्रूण अंडनलिकेत.\n• IUT: 8 पेक्षा जास्त ब्लास्टोमिअरचा भ्रूण गर्भाशयात.\n• GIFT: दात्याकडून अंडपेशी अंडनलिकेत (in-vivo निषेचन).\n• ICSI: शुक्रजंतू थेट अंडपेशीत टोचणे.',
          hi: 'हेपेटाइटिस-B, जननांग हर्पीस व HIV को छोड़कर अन्य सभी STI प्रारंभिक अवस्था में पूर्णतः साध्य हैं।\n• ZIFT: 8 कोरकखंड तक भ्रूण अंडवाहिनी में। IUT: 8 से अधिक कोरकखंड गर्भाशय में। GIFT: दाता अंडाणु अंडवाहिनी में। ICSI: शुक्राणु सीधे अंडाणु में।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Emergency contraceptives (progestogens / IUDs) are effective within 72 hours of unprotected coitus.', mr: 'आपत्कालीन गर्भनिरोधक 72 तासांच्या आत प्रभावी ठरते.', hi: 'आपातकालीन गर्भनिरोधक 72 घंटे के भीतर प्रभावी होते हैं।' },
    ],
    definitions: [
      { term: { en: 'Amniocentesis', mr: 'अ‍ॅम्निओसेंटेसिस', hi: 'उल्बवेधन' }, meaning: { en: 'Foetal chromosomal disorder test using amniotic fluid; legally banned in India for sex determination.', mr: 'उल्बद्रवावरून जनुकीय विकार तपासण्याची पद्धत; लिंगनिदानासाठी भारतात कायदेशीर बंदी आहे.', hi: 'उल्ब तरल से गुणसूत्रीय विकार जाँचने की विधि; लिंग निर्धारण हेतु भारत में प्रतिबंधित।' } },
    ],
    formulas: [
      { label: { en: 'MTP Safe Window', mr: 'MTP सुरक्षित कालावधी', hi: 'MTP सुरक्षित अवधि' }, expression: '1st Trimester (up to 12 weeks)' },
      { label: { en: 'ZIFT vs IUT Cutoff', mr: 'ZIFT व IUT मर्यादा', hi: 'ZIFT बनाम IUT सीमा' }, expression: '≤ 8 blastomeres → ZIFT | > 8 blastomeres → IUT' },
    ],
    quickRevision: [
      { en: 'India started Family Planning programmes in 1951.', mr: 'भारतात कुटुंब नियोजन कार्यक्रम 1951 मध्ये सुरू झाला.', hi: 'भारत में परिवार नियोजन कार्यक्रम 1951 में प्रारंभ हुआ।' },
      { en: 'Saheli contains centchroman (non-steroidal) — once-a-week pill with very few side effects.', mr: 'सहेली ही नॉन-स्टेरॉइडल साप्ताहिक गोळी आहे.', hi: 'सहेली एक गैर-स्टेरॉइडल साप्ताहिक गोली है।' },
    ],
    isPremium: false,
  },
  {
    id: 'bio-12-ch4-inheritance',
    subject: 'Biology',
    subBranch: 'Unit VII · Genetics',
    classLevel: '12',
    chapterNumber: 4,
    chapterKey: 'Principles of Inheritance and Variation',
    title: {
      en: 'Principles of Inheritance and Variation',
      mr: 'आनुवंशिकता व विविधतेची तत्त्वे',
      hi: 'वंशागति तथा विविधता के सिद्धांत',
    },
    topics: [
      { en: 'Mendel’s Laws, Monohybrid, Dihybrid & Test Cross', mr: 'मेंडेलचे नियम, एकसंकर, द्विसंकर व चाचणी संकर', hi: 'मेंडल के नियम, एकसंकर, द्विसंकर व परीक्षार्थ संकरण' },
      { en: 'Incomplete Dominance, Co-dominance, Pleiotropy & Polygenic Inheritance', mr: 'अपूर्ण प्रभाविता, सहप्रभाविता, बहुप्रभाविता व बहुजनुकीय वंशागती', hi: 'अपूर्ण प्रभाविता, सहप्रभाविता, बहुप्रभाविता व बहुजीनी वंशागति' },
      { en: 'Chromosomal Theory, Linkage & Recombination (Morgan)', mr: 'गुणसूत्रीय सिद्धांत, सहलग्नता व पुनर्संयोजन', hi: 'वंशागति का क्रोमोसोम सिद्धांत, सहलग्नता व पुनर्योजन' },
      { en: 'Sex Determination, Pedigree Analysis & Genetic Disorders', mr: 'लिंगनिश्चिती, वंशावळ विश्लेषण व जनुकीय विकार', hi: 'लिंग निर्धारण, वंशावली विश्लेषण व आनुवंशिक विकार' },
    ],
    weightageNote: {
      en: 'Very high yield · 4–6 NEET questions typically',
      mr: 'अतिशय महत्त्वाचे · 4–6 NEET प्रश्न',
      hi: 'अत्यधिक महत्वपूर्ण · 4–6 NEET प्रश्न',
    },
    introduction: {
      en: 'Gregor Mendel worked on garden pea (Pisum sativum, 1856–1863) studying 7 pairs of contrasting traits. This chapter progresses from Mendelian ratios to deviations, Sutton-Boveri chromosomal theory, Morgan’s Drosophila linkage maps, sex determination, and Mendelian vs chromosomal disorders.',
      mr: 'ग्रेगर मेंडेल यांनी वाटाण्याच्या (Pisum sativum, 1856–1863) 7 विरुद्ध लक्षणांवर प्रयोग केले. यात मेंडेलचे नियम, अपवाद, सहलग्नता, लिंगनिश्चिती आणि मेंडेलियन व गुणसूत्रीय विकारांचा समावेश आहे.',
      hi: 'ग्रेगर मेंडल ने उद्यान मटर (1856–1863) के 7 विपर्यासी लक्षणों पर प्रयोग किए। इसमें मेंडलीय नियम, विचलन, सहलग्नता, लिंग निर्धारण व आनुवंशिक विकार शामिल हैं।',
    },
    objectives: [
      { en: 'Compute phenotypic/genotypic ratios for non-Mendelian crosses.', mr: 'अपूर्ण प्रभाविता व ABO रक्तगटांचे प्रमाण काढणे.', hi: 'गैर-मेंडलीय संकरण के अनुपात निकालना।' },
      { en: 'Differentiate Mendelian vs chromosomal disorders quickly.', mr: 'मेंडेलियन व गुणसूत्रीय विकारांची लक्षणे ओळखणे.', hi: 'मेंडलीय व क्रोमोसोमीय विकारों में अंतर करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Deviations from Mendelism', mr: '1. मेंडेलच्या नियमांचे अपवाद', hi: '1. मेंडलवाद से विचलन' },
        body: {
          en: '• Incomplete Dominance (Snapdragon / Antirrhinum majus): Both phenotypic & genotypic F₂ ratios are 1:2:1 (Red : Pink : White).\n• Co-dominance & Multiple Alleles (ABO blood group, gene I has alleles Iᴬ, Iᴮ, i): 6 genotypes, 4 phenotypes. IᴬIᴮ expresses both A and B sugars.\n• Pleiotropy: One gene affects multiple phenotypes (Phenylketonuria; starch grain size & seed shape in pea).\n• Polygenic Inheritance: Controlled by 3 or more genes with additive effect (human skin colour, height).',
          mr: '• अपूर्ण प्रभाविता (Antirrhinum / स्नॅपड्रॅगन): F₂ प्रमाण 1:2:1 (लाल : गुलाबी : पांढरा).\n• सहप्रभाविता व बहुयुग्मविकल्पी (ABO रक्तगट): 3 alleles (Iᴬ, Iᴮ, i) → 6 जीनप्ररूपे, 4 दृश्यप्ररूपे.\n• बहुप्रभाविता (Pleiotropy): एक जनुक अनेक लक्षणे नियंत्रित करते (फिनाइलकीटोन्युरिया).',
          hi: '• अपूर्ण प्रभाविता (स्नैपड्रैगन): F₂ अनुपात 1:2:1।\n• सहप्रभाविता व बहुअलील (ABO रक्त समूह): 6 जीनोटाइप, 4 फीनोटाइप।\n• बहुप्रभाविता: एक जीन अनेक लक्षण (फिनाइलकीटोन्यूरिया)। बहुजीनी: मानव त्वचा का रंग।',
        },
      },
      {
        heading: { en: '2. Linkage & Sex Determination', mr: '2. सहलग्नता व लिंगनिश्चिती', hi: '2. सहलग्नता व लिंग निर्धारण' },
        body: {
          en: 'T.H. Morgan used Drosophila melanogaster (short 2-week life cycle, many progeny). Tightly linked genes (white & yellow = 1.3% recombination) show fewer recombinants; loosely linked (white & miniature wing = 37.2%) show more. Alfred Sturtevant created the first genetic map using recombination frequency (1% = 1 cM).\n\nSex determination:\n• Male heterogamety: XX-XO (grasshopper), XX-XY (humans, Drosophila).\n• Female heterogamety: ZZ-ZW (birds).\n• Haplodiploidy: Honeybee (males n=16 by parthenogenesis, females 2n=32).',
          mr: 'टी.एच. मॉर्गन यांनी Drosophila वर सहलग्नता सिद्ध केली (1% पुनर्संयोजन = 1 cM). पक्ष्यांमध्ये मादी विषमयुग्मकी (ZZ-ZW) असते; मधमाशीत नर एकगुणित (n=16, अनिषेकजनन) व मादी द्विगुणित (2n=32) असते.',
          hi: 'मॉर्गन ने ड्रोसोफिला में सहलग्नता सिद्ध की; स्टर्टेवेंट ने प्रथम जीन मानचित्र बनाया। पक्षियों में मादा विषमयुग्मकी (ZZ-ZW) तथा मधुमक्खी में अगुणित-द्विगुणित निर्धारण (नर n=16, मादा 2n=32) होता है।',
        },
      },
      {
        heading: { en: '3. Genetic Disorders', mr: '3. जनुकीय विकार', hi: '3. आनुवंशिक विकार' },
        body: {
          en: 'Mendelian Disorders (single gene mutation):\n• X-linked recessive: Colour blindness, Haemophilia (criss-cross inheritance).\n• Autosomal recessive: Sickle-cell anaemia (GAG → GUG, Glu → Val at 6th position of β-globin, chr 11), Phenylketonuria (lack of phenylalanine hydroxylase), Thalassemia (quantitative defect; α on chr 16, β on chr 11).\n• Autosomal dominant: Myotonic dystrophy.\n\nChromosomal Disorders (aneuploidy):\n• Down’s syndrome: Trisomy 21 (47 chromosomes; short stature, furrowed tongue, palm crease).\n• Klinefelter’s syndrome: 47, XXY (tall sterile male with gynaecomastia).\n• Turner’s syndrome: 45, XO (sterile female with rudimentary ovaries).',
          mr: '• X-संलग्न अप्रभावी: वर्णांधत्व, हिमोफिलिया.\n• अलिंगी अप्रभावी: सिकल-सेल अ‍ॅनिमिया (β-ग्लोबिन 6 व्या स्थानी Glu → Val; GAG → GUG), फिनाइलकीटोन्युरिया, थॅलेसेमिया.\n• गुणसूत्रीय विकार: डाऊन सिंड्रोम (Trisomy 21), क्लाइनफेल्टर (47, XXY), टर्नर (45, XO).',
          hi: '• X-सहलग्न अप्रभावी: वर्णांधता, हीमोफीलिया।\n• अलिंगी अप्रभावी: दात्र कोशिका अरक्तता (Glu → Val, GAG → GUG), फिनाइलकीटोन्यूरिया, थैलेसीमिया।\n• क्रोमोसोमीय: डाउन (Trisomy 21), क्लाइनफेल्टर (47, XXY), टर्नर (45, XO)।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Sickle-cell anaemia is a qualitative defect; Thalassemia is a quantitative defect of globin synthesis.', mr: 'सिकल-सेल हा गुणात्मक तर थॅलेसेमिया हा संख्यात्मक विकार आहे.', hi: 'सिकल-सेल गुणात्मक तथा थैलेसीमिया मात्रात्मक विकार है।' },
    ],
    definitions: [
      { term: { en: 'Test Cross', mr: 'चाचणी संकर', hi: 'परीक्षार्थ संकरण' }, meaning: { en: 'Cross between an individual of dominant phenotype and a homozygous recessive parent to find unknown genotype (1:1 monohybrid, 1:1:1:1 dihybrid).', mr: 'अज्ञात जीनप्ररूप शोधण्यासाठी समयुग्मजी अप्रभावी जनकाशी केलेला संकर.', hi: 'अज्ञात जीनोटाइप जानने हेतु समयुग्मजी अप्रभावी जनक से संकरण।' } },
    ],
    formulas: [
      { label: { en: 'Number of Gamete Types', mr: 'युग्मक प्रकारांची संख्या', hi: 'युग्मक प्रकार संख्या' }, expression: '2ⁿ  (n = heterozygous gene pairs)' },
      { label: { en: 'Genotypes with k alleles', mr: 'k युग्मविकल्पींपासून जीनप्ररूपे', hi: 'k अलील से जीनोटाइप' }, expression: 'k(k + 1) / 2' },
      { label: { en: 'F₂ Phenotypes / Genotypes', mr: 'F₂ दृश्यप्ररूपे / जीनप्ररूपे', hi: 'F₂ फीनोटाइप / जीनोटाइप' }, expression: 'Phenotypes = 2ⁿ  |  Genotypes = 3ⁿ' },
    ],
    quickRevision: [
      { en: 'Honeybee drone has no father and cannot have sons, but has a grandfather and grandsons.', mr: 'मधमाशीच्या नराला वडील व मुलगा नसतो, पण आजोबा व नातू असतात.', hi: 'मधुमक्खी के नर के पिता व पुत्र नहीं होते, किंतु दादा व पोते होते हैं।' },
      { en: 'Thalassemia α-chain genes HBA1 & HBA2 are on chromosome 16; β-chain gene HBB is on chromosome 11.', mr: 'थॅलेसेमिया α जनुके गुणसूत्र 16 वर आणि β जनुक गुणसूत्र 11 वर असते.', hi: 'थैलेसीमिया α जीन गुणसूत्र 16 पर व β जीन गुणसूत्र 11 पर है।' },
    ],
    isPremium: false,
  },
  {
    id: 'bio-12-genetics',
    subject: 'Biology',
    subBranch: 'Unit VII · Genetics',
    classLevel: '12',
    chapterNumber: 5,
    chapterKey: 'Molecular Basis of Inheritance',
    title: {
      en: 'Molecular Basis of Inheritance',
      mr: 'आनुवंशिकतेचा रेण्वीय आधार',
      hi: 'वंशागति के आणविक आधार',
    },
    topics: [
      { en: 'DNA Double Helix, Packaging & Histone Octamer', mr: 'DNA दुहेरी सर्पिल व न्यूक्लिओसोम पॅकेजिंग', hi: 'DNA द्विकुंडली व पैकेजिंग' },
      { en: 'Search for Genetic Material (Griffith, Avery, Hershey-Chase)', mr: 'आनुवंशिक द्रव्याचा शोध (हर्षे-चेस प्रयोग)', hi: 'आनुवंशिक पदार्थ की खोज (हर्षे-चेज़)' },
      { en: 'Replication, Transcription, Splicing & Genetic Code', mr: 'प्रतिकृती, प्रतिलेखन, स्प्लायसिंग व जनुकीय संकेत', hi: 'प्रतिकृति, अनुलेखन, स्प्लाइसिंग व आनुवंशिक कूट' },
      { en: 'Translation, Lac Operon, HGP & DNA Fingerprinting', mr: 'भाषांतरण, लॅक ओपेरॉन, HGP व DNA फिंगरप्रिंटिंग', hi: 'रूपांतरण, लैक ओपेरॉन, HGP व DNA अंगुलीछापी' },
    ],
    weightageNote: {
      en: 'Highest yield in Biology · 5–7 NEET questions typically',
      mr: 'जीवशास्त्रातील सर्वाधिक महत्त्वाचे · 5–7 NEET प्रश्न',
      hi: 'जीव विज्ञान में सर्वाधिक महत्वपूर्ण · 5–7 NEET प्रश्न',
    },
    introduction: {
      en: 'DNA and RNA are the two nucleic acids in living systems. This chapter covers Watson-Crick DNA model, experimental proof that DNA is the genetic material, semi-conservative replication, transcription, genetic code, translation, Lac operon regulation, Human Genome Project, and VNTR DNA fingerprinting.',
      mr: 'DNA व RNA ही सजीवांतील न्यूक्लिक आम्ले आहेत. या प्रकरणात DNA रचना, हर्षे-चेस प्रयोग, अर्ध-संरक्षी प्रतिकृती, प्रतिलेखन, जनुकीय संकेत, लॅक ओपेरॉन, मानवी जीनोम प्रकल्प आणि DNA फिंगरप्रिंटिंगचा सखोल अभ्यास आहे.',
      hi: 'DNA और RNA सजीवों के न्यूक्लिक अम्ल हैं। इसमें DNA संरचना, आनुवंशिक पदार्थ की खोज, प्रतिकृति, अनुलेखन, आनुवंशिक कूट, लैक ओपेरॉन, HGP व DNA फिंगरप्रिंटिंग का विस्तृत विवरण है।',
    },
    objectives: [
      { en: 'Apply Chargaff’s base-pairing ratios accurately.', mr: 'चारगॉफच्या नियमानुसार बेस प्रमाण काढणे.', hi: 'चारगाफ नियम से क्षार अनुपात निकालना।' },
      { en: 'Compare prokaryotic and eukaryotic transcription.', mr: 'आदिकेंद्रकी व दृश्यकेंद्रकी प्रतिलेखनातील फरक समजून घेणे.', hi: 'प्रोकैरियोटिक व यूकैरियोटिक अनुलेखन की तुलना करना।' },
      { en: 'Explain Lac operon induction and gene products (z, y, a).', mr: 'लॅक ओपेरॉनमधील z, y, a जनुकांची कार्ये स्पष्ट करणे.', hi: 'लैक ओपेरॉन के z, y, a जीनों के कार्य समझना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. DNA Structure & Search for Genetic Material', mr: '1. DNA रचना व आनुवंशिक द्रव्याचा शोध', hi: '1. DNA संरचना व आनुवंशिक पदार्थ की खोज' },
        body: {
          en: 'Watson & Crick (1953) proposed the antiparallel right-handed double helix (A=T with 2 H-bonds; G≡C with 3 H-bonds). Pitch = 3.4 nm (10 bp), rise = 0.34 nm. Human diploid DNA length ≈ 2.2 m (6.6 × 10⁹ bp × 0.34 nm). Negatively charged DNA (~200 bp) wraps around a positively charged histone octamer (rich in Lysine & Arginine) forming a nucleosome. Euchromatin is loosely packed & transcriptionally active; heterochromatin is densely packed & inactive.\n\nHershey & Chase (1952) proved DNA is the genetic material unequivocally using bacteriophage T2 labeled with radioactive ³²P (in DNA) and ³⁵S (in protein coat).',
          mr: 'वॉटसन-क्रिक मॉडेल: A=T (2 H-बंध), G≡C (3 H-बंध), एक फेरा = 3.4 nm (10 bp). मानवी द्विगुणित DNA ची लांबी ~2.2 मीटर असते. ~200 bp DNA हिस्टोन ऑक्टॅमरभोवती (लायसिन व आर्जिनिन समृद्ध) गुंडाळून न्यूक्लिओसोम बनतो.\n\nहर्षे व चेस (1952) यांनी ³²P (DNA) व ³⁵S (प्रथिन) वापरून DNA हेच आनुवंशिक द्रव्य असल्याचे निश्चित सिद्ध केले.',
          hi: 'A=T (2 H-बंध), G≡C (3 H-बंध), कुंडली अंतराल 3.4 nm (10 bp)। ~200 bp DNA हिस्टोन अष्टक (लाइसीन व आर्जिनिन युक्त) पर लिपटकर न्यूक्लियोसोम बनाता है।\n\nहर्षे व चेज़ (1952) ने ³²P व ³⁵S युक्त जीवाणुभोजी से सिद्ध किया कि DNA ही आनुवंशिक पदार्थ है।',
        },
      },
      {
        heading: { en: '2. Replication & Transcription', mr: '2. प्रतिकृती व प्रतिलेखन', hi: '2. प्रतिकृति व अनुलेखन' },
        body: {
          en: 'Semi-conservative replication was proved by Meselson & Stahl (1958) in E. coli using ¹⁵NH₄Cl and CsCl density gradient (and by Taylor in Vicia faba). DNA-dependent DNA polymerase polymerises ONLY in the 5′ → 3′ direction (continuous on 3′→5′ template; discontinuous Okazaki fragments on 5′→3′ template joined by DNA ligase).\n\nEukaryotic RNA polymerases: RNA Pol I (rRNAs: 28S, 18S, 5.8S), RNA Pol II (hnRNA → mRNA), RNA Pol III (tRNA, 5srRNA, snRNAs). Post-transcriptional processing: splicing (introns removed, exons joined), 5′-capping (methyl guanosine triphosphate), 3′-tailing (200–300 adenylate residues).',
          mr: 'मेसेलसन व स्टाल (1958) यांनी E. coli मध्ये ¹⁵N वापरून अर्ध-संरक्षी प्रतिकृती सिद्ध केली. DNA पॉलिमरेझ फक्त 5′ → 3′ दिशेने कार्य करते.\n\nदृश्यकेंद्रकी RNA पॉलिमरेझ: Pol I (28S, 18S, 5.8S rRNA), Pol II (hnRNA/mRNA), Pol III (tRNA, 5s rRNA, snRNA). स्प्लायसिंगमध्ये इंट्रॉन्स काढून एक्सॉन्स जोडले जातात.',
          hi: 'मेसेल्सन व स्टाल (1958) ने ¹⁵N से अर्ध-संरक्षी प्रतिकृति सिद्ध की। DNA पॉलिमरेज़ केवल 5′ → 3′ दिशा में कार्य करता है।\n\nRNA Pol I (rRNA), Pol II (hnRNA/mRNA), Pol III (tRNA, 5srRNA, snRNA)।',
        },
      },
      {
        heading: { en: '3. Lac Operon, HGP & DNA Fingerprinting', mr: '3. लॅक ओपेरॉन, HGP व DNA फिंगरप्रिंटिंग', hi: '3. लैक ओपेरॉन, HGP व DNA फिंगरप्रिंटिंग' },
        body: {
          en: 'Jacob & Monod proposed the Lac Operon in E. coli: i gene (repressor), z gene (β-galactosidase — hydrolyses lactose), y gene (permease), a gene (transacetylase). Lactose/allolactose acts as the inducer, inactivating the repressor (negative regulation).\n\nHuman Genome Project (1990–2003): ~3164.7 million bp, ~30,000 genes, <2% codes for proteins. Largest human gene: dystrophin (2.4 million bases). Chr 1 has most genes (2968), Chr Y has fewest (231). ~1.4 million SNPs.\n\nDNA Fingerprinting (Alec Jeffreys): uses satellite DNA / VNTR (minisatellite) and Southern blot hybridisation.',
          mr: 'लॅक ओपेरॉन (जेकब व मोनोड): z = β-गॅलॅक्टोसिडेझ, y = परमिएझ, a = ट्रान्सअ‍ॅसिटायलेझ. लॅक्टोज प्रेरक (inducer) म्हणून कार्य करते.\n\nHGP: ~30,000 जनुके; <2% प्रथिनांसाठी संकेत देते; सर्वात मोठे जनुक डिस्ट्रोफिन; गुणसूत्र 1 वर सर्वाधिक (2968) व Y वर सर्वात कमी (231) जनुके. DNA फिंगरप्रिंटिंग (अ‍ॅलेक जेफ्रीस) VNTR वर आधारित आहे.',
          hi: 'लैक ओपेरॉन: z (β-गैलेक्टोसिडेज़), y (पर्मिएज़), a (ट्रांसएसिटाइलेज़); लैक्टोज प्रेरक है।\n\nHGP: ~30,000 जीन, <2% कोडिंग, सबसे बड़ा जीन डिस्ट्रोफिन, Chr 1 पर 2968 व Y पर 231 जीन। DNA फिंगरप्रिंटिंग (एलेक जेफ्रीज) VNTR पर आधारित है।',
        },
      },
    ],
    importantConcepts: [
      { en: 'AUG codes for Methionine and acts as initiator codon. Stop codons: UAA, UAG, UGA. Genetic code is triplet, degenerate, commaless, unambiguous, and nearly universal.', mr: 'AUG प्रारंभ संकेत (मेथिओनिन); UAA, UAG, UGA समाप्ती संकेत.', hi: 'AUG प्रारंभन प्रकूट (मीथियोनीन); UAA, UAG, UGA समापन प्रकूट।' },
    ],
    definitions: [
      { term: { en: 'Nucleosome', mr: 'न्यूक्लिओसोम', hi: 'न्यूक्लियोसोम' }, meaning: { en: '~200 bp of DNA helix wrapped around a positively charged histone octamer.', mr: 'हिस्टोन ऑक्टॅमरभोवती गुंडाळलेला ~200 bp DNA.', hi: 'हिस्टोन अष्टक पर लिपटा ~200 bp DNA।' } },
      { term: { en: 'VNTR', mr: 'VNTR', hi: 'VNTR' }, meaning: { en: 'Variable Number of Tandem Repeats — mini-satellite DNA sequences (0.1 to 20 kb) used as probes in DNA fingerprinting.', mr: 'DNA फिंगरप्रिंटिंगमध्ये वापरले जाणारे पुनरावृत्त मिनी-सॅटेलाइट DNA क्रम.', hi: 'DNA फिंगरप्रिंटिंग में प्रयुक्त मिनी-सैटेलाइट अनुक्रम।' } },
    ],
    formulas: [
      { label: { en: 'Chargaff’s Rule (dsDNA)', mr: 'चारगॉफचा नियम', hi: 'चारगाफ नियम' }, expression: 'A = T,  G = C,  (A + G) / (T + C) = 1' },
      { label: { en: 'DNA Length', mr: 'DNA ची लांबी', hi: 'DNA की लंबाई' }, expression: 'L = Total bp × 0.34 × 10⁻⁹ m' },
      { label: { en: 'Genetic Codons', mr: 'जनुकीय संकेत', hi: 'आनुवंशिक प्रकूट' }, expression: '4³ = 64 (61 sense + 3 stop)' },
    ],
    quickRevision: [
      { en: '23S rRNA in bacteria acts as a ribozyme (peptidyl transferase) forming peptide bonds.', mr: 'जीवाणूंतील 23S rRNA रायबोझाइम म्हणून पेप्टाइड बंध बनवते.', hi: 'जीवाणुओं में 23S rRNA राइबोजाइम की तरह पेप्टाइड बंध बनाता है।' },
      { en: 'Coding strand sequence matches mRNA (except T is replaced by U in mRNA).', mr: 'कोडिंग स्ट्रँडचा क्रम mRNA सारखाच असतो (फक्त T ऐवजी U).', hi: 'कोडिंग रज्जुक का अनुक्रम mRNA के समान (T के स्थान पर U) होता है।' },
    ],
    diagramType: 'vascular',
    isPremium: false,
  },
  {
    id: 'bio-12-ch6-evolution',
    subject: 'Biology',
    subBranch: 'Unit VII · Evolution',
    classLevel: '12',
    chapterNumber: 6,
    chapterKey: 'Evolution',
    title: {
      en: 'Evolution',
      mr: 'उत्क्रांती',
      hi: 'विकास',
    },
    topics: [
      { en: 'Origin of Life & Miller’s Experiment', mr: 'जीवनाची उत्पत्ती व मिलरचा प्रयोग', hi: 'जीवन की उत्पत्ति व मिलर का प्रयोग' },
      { en: 'Homologous vs Analogous Organs & Adaptive Radiation', mr: 'समजात व समरूप अवयव आणि अनुकूलनी विकिरण', hi: 'समजात व समवृत्ति अंग तथा अनुकूली विकिरण' },
      { en: 'Hardy-Weinberg Principle & Five Factors', mr: 'हार्डी-वाइनबर्ग तत्त्व व त्यावर परिणाम करणारे घटक', hi: 'हार्डी-वेनबर्ग सिद्धांत व पाँच कारक' },
      { en: 'Origin and Evolution of Man', mr: 'मानवाची उत्पत्ती व उत्क्रांती', hi: 'मानव का उद्भव और विकास' },
    ],
    weightageNote: {
      en: 'Moderate–High · 2–4 NEET questions typically',
      mr: 'महत्त्वाचे · साधारण 2–4 NEET प्रश्न',
      hi: 'महत्वपूर्ण · सामान्यतः 2–4 NEET प्रश्न',
    },
    introduction: {
      en: 'Evolution traces the origin of the universe (20 bya), Earth (4.5 bya), and life (4 bya), through chemical evolution, Darwinian natural selection, genetic equilibrium (Hardy-Weinberg law), and hominid evolution.',
      mr: 'उत्क्रांती या प्रकरणात विश्वाची व पृथ्वीची निर्मिती, मिलरचा प्रयोग, डार्विनचा नैसर्गिक निवडीचा सिद्धांत, समजात-समरूप अवयव, हार्डी-वाइनबर्ग समीकरण आणि मानवाच्या उत्क्रांतीचा अभ्यास आहे.',
      hi: 'इस अध्याय में जीवन की उत्पत्ति, मिलर प्रयोग, डार्विन का प्राकृतिक वरण, समजात-समवृत्ति अंग, हार्डी-वेनबर्ग सिद्धांत तथा मानव विकास का वर्णन है।',
    },
    objectives: [
      { en: 'Distinguish divergent (homologous) vs convergent (analogous) evolution.', mr: 'समजात व समरूप अवयवांची उदाहरणे ओळखणे.', hi: 'समजात व समवृत्ति अंगों के उदाहरण पहचानना।' },
      { en: 'Solve Hardy-Weinberg allele and genotype frequency problems.', mr: 'हार्डी-वाइनबर्ग समीकरणावरील उदाहरणे सोडवणे.', hi: 'हार्डी-वेनबर्ग समीकरण के प्रश्न हल करना।' },
    ],
    detailedNotes: [
      {
        heading: { en: '1. Origin of Life & Evidences', mr: '1. जीवनाची उत्पत्ती व पुरावे', hi: '1. जीवन की उत्पत्ति व प्रमाण' },
        body: {
          en: 'S.L. Miller (1953) simulated primitive reducing atmosphere using CH₄, H₂, NH₃, and water vapour at 800°C with electric discharge and formed amino acids (alanine, glycine, aspartic acid).\n\n• Homologous organs (divergent evolution — same origin, different function): forelimbs of whale/bat/cheetah/human; thorns of Bougainvillea & tendrils of Cucurbita; vertebrate hearts/brains.\n• Analogous organs (convergent evolution — different origin, same function): wings of butterfly & bird; eye of octopus & mammals; flippers of penguins & dolphins; sweet potato (root) & potato (stem).\n• Adaptive radiation: Darwin’s finches (Galapagos), Australian marsupials.',
          mr: 'मिलरच्या प्रयोगात (1953) CH₄, H₂, NH₃ व पाण्याची वाफ 800°C वर घेऊन अ‍ॅमिनो आम्ले तयार झाली.\n• समजात (अपसारी उत्क्रांती): व्हेल/वटवाघूळ/चित्ता/मानवाचे पुढील पाय; बोगनवेलचे काटे व काकडीचे प्रतान.\n• समरूप (अभिसारी उत्क्रांती): फुलपाखरू व पक्ष्यांचे पंख; रताळे (मूळ) व बटाटा (खोड).',
          hi: 'मिलर (1953) ने 800°C पर CH₄, H₂, NH₃ व जलवाष्प से अमीनो अम्ल बनाए।\n• समजात (अपसारी): व्हेल/चमगादड़/मानव अग्रपाद; बोगनविलिया काँटे व कुकरबिटा प्रतान।\n• समवृत्ति (अभिसारी): तितली व पक्षी पंख; शकरकंद (जड़) व आलू (तना)।',
        },
      },
      {
        heading: { en: '2. Hardy-Weinberg Principle & Human Evolution', mr: '2. हार्डी-वाइनबर्ग तत्त्व व मानवी उत्क्रांती', hi: '2. हार्डी-वेनबर्ग सिद्धांत व मानव विकास' },
        body: {
          en: 'In a large randomly mating population without evolutionary forces, allele frequencies remain constant: p + q = 1 and p² + 2pq + q² = 1. Five disturbing factors: Gene migration/flow, Genetic drift (founder effect), Mutation, Genetic recombination, and Natural selection (stabilising, directional, disruptive).\n\nHuman Evolution timeline:\nDryopithecus (more ape-like, 15 mya) & Ramapithecus (more man-like) → Australopithecines (2 mya, East Africa) → Homo habilis (650–800 cc, first tool maker, no meat) → Homo erectus (900 cc, Java, 1.5 mya, ate meat) → Neanderthal man (1400 cc, buried dead, used hides) → Homo sapiens (75,000–10,000 yrs ago, Ice age).',
          mr: 'पाच बदलणारे घटक: जनुक प्रवाह, आनुवंशिक विचलन (Founder effect), उत्परिवर्तन, पुनर्संयोजन व नैसर्गिक निवड.\n\nमानवी क्रम: Dryopithecus/Ramapithecus → Australopithecus → Homo habilis (650–800 cc) → Homo erectus (900 cc) → Neanderthal (1400 cc) → Homo sapiens.',
          hi: 'पाँच कारक: जीन प्रवाह, आनुवंशिक अपवाह (संस्थापक प्रभाव), उत्परिवर्तन, पुनर्योजन व प्राकृतिक वरण।\n\nमानव क्रम: ड्रायोपिथेकस/रामापिथेकस → ऑस्ट्रेलोपिथेकस → होमो हैबिलिस (650–800 cc) → होमो इरेक्टस (900 cc) → निएंडरथल (1400 cc) → होमो सेपियंस।',
        },
      },
    ],
    importantConcepts: [
      { en: 'Hugo de Vries proposed Mutation Theory (evening primrose) — mutations are random & directionless; saltation = single-step large mutation.', mr: 'ह्यूगो द व्ह्रीस यांनी उत्परिवर्तन सिद्धांत मांडला (Saltation = एका टप्प्यातील मोठे उत्परिवर्तन).', hi: 'ह्यूगो डी व्रीज ने उत्परिवर्तन सिद्धांत दिया (साल्टेशन = एक चरण में बड़ा उत्परिवर्तन)।' },
    ],
    definitions: [
      { term: { en: 'Industrial Melanism', mr: 'औद्योगिक मेलॅनिझम', hi: 'औद्योगिक अतिकृष्णता' }, meaning: { en: 'Directional selection seen in peppered moth (Biston betularia) in England as dark moths increased on soot-darkened trees.', mr: 'इंग्लंडमध्ये प्रदूषणानंतर काळ्या पतंगांची (Biston betularia) संख्या वाढणे — दिशादर्शक नैसर्गिक निवडीचे उदाहरण.', hi: 'इंग्लैंड में प्रदूषण के बाद गहरे रंग के शलभ (Biston betularia) का बढ़ना।' } },
    ],
    formulas: [
      { label: { en: 'Allele Frequency Sum', mr: 'युग्मविकल्पी वारंवारता', hi: 'अलील आवृत्ति योग' }, expression: 'p + q = 1' },
      { label: { en: 'Genotype Frequency', mr: 'जीनप्ररूप वारंवारता', hi: 'जीनोटाइप आवृत्ति' }, expression: 'p² (AA) + 2pq (Aa) + q² (aa) = 1' },
    ],
    quickRevision: [
      { en: 'Miller’s gas ratio: CH₄ : NH₃ : H₂ = 2 : 1 : 2 at 800°C.', mr: 'मिलरच्या प्रयोगातील तापमान 800°C होते (CH₄, H₂, NH₃, H₂O वाफ).', hi: 'मिलर प्रयोग में 800°C पर CH₄, H₂, NH₃ व जलवाष्प प्रयुक्त हुए।' },
      { en: 'Dinosaurs suddenly disappeared around 65 million years ago (mya).', mr: 'डायनासोर सुमारे 65 दशलक्ष वर्षांपूर्वी नामशेष झाले.', hi: 'डायनासोर लगभग 65 मिलियन वर्ष पूर्व विलुप्त हुए।' },
    ],
    isPremium: false,
  },
];
