/* SUBHASH_STUDY_ZONE OS - Strategy, Drag-Drop & Tap-Place Games Data */
window.SQM_GAMES_DATA = {
  title: "SUBHASH_STUDY_ZONE Strategy & Lab Games",
  inputModes: ["Tap-to-Place", "Drag-and-Drop"],
  games: [
    {
      id: "chem_lab_builder",
      subject: "chemistry",
      title: "रसायन लैब: पदार्थ बनाओ व समीकरण समझो",
      mode: "Tap-to-Place / Drag-and-Drop",
      challenges: [
        {
          id: "c1",
          prompt: "हाइड्रोजन (H2) और ऑक्सीजन (O2) को सही अनुपात में मिलाकर जीवनदायी यौगिक बनाओ।",
          slots: ["अभिकारक 1", "अभिकारक 2"],
          pool: ["H2 (हाइड्रोजन)", "O2 (ऑक्सीजन)", "CO2", "NaCl"],
          answer: ["H2 (हाइड्रोजन)", "O2 (ऑक्सीजन)"],
          result: "H2O (जल / पानी) बना! (2H2 + O2 → 2H2O)"
        },
        {
          id: "c2",
          prompt: "बेकिंग सोडा (NaHCO3) बनाने के लिए सही घटकों को मिलाओ।",
          slots: ["घटक 1", "घटक 2"],
          pool: ["NaCl + NH3 + H2O + CO2", "CaCO3 (चूना पत्थर)", "CuSO4", "H2SO4"],
          answer: ["NaCl + NH3 + H2O + CO2", "CaCO3 (चूना पत्थर)"],
          result: "NaHCO3 (सोडियम हाइड्रोजनकार्बोनेट / बेकिंग सोडा) की तैयारी का आधार तैयार!"
        }
      ]
    },
    {
      id: "math_formula_match",
      subject: "math",
      title: "गणित सूत्र व मान मिलान चैलेंज",
      mode: "Tap-to-Place / Drag-and-Drop",
      challenges: [
        {
          id: "m1",
          prompt: "द्विघात समीकरण के विविक्तकर (D) और शून्यकों के योग का सही जोड़ा लगाओ।",
          slots: ["विविक्तकर (D)", "शून्यकों का योग (α + β)"],
          pool: ["b^2 - 4ac", "-b / a", "c / a", "2πrh"],
          answer: ["b^2 - 4ac", "-b / a"],
          result: "सही मिलान! D = b^2 - 4ac और α + β = -b / a।"
        }
      ]
    },
    {
      id: "sst_history_grid",
      subject: "sst",
      title: "SST आंदोलन व क्षेत्रक स्ट्रेटेजी",
      mode: "Tap-to-Place / Drag-and-Drop",
      challenges: [
        {
          id: "s1",
          prompt: "सही क्रम में घटना/क्षेत्रक का मिलान करो।",
          slots: ["दांडी मार्च वर्ष", "बैंकिंग व परिवहन क्षेत्रक"],
          pool: ["1930", "तृतीयक क्षेत्रक", "प्राथमिक क्षेत्रक", "1905"],
          answer: ["1930", "तृतीयक क्षेत्रक"],
          result: "बढ़िया! 1930 में दांडी मार्च और सेवाएँ तृतीयक क्षेत्रक में आती हैं।"
        }
      ]
    },
    {
      id: "lang_grammar_builder",
      subject: "language",
      title: "हिंदी रस व अंग्रेज़ी ग्रामर पज़ल",
      mode: "Tap-to-Place / Drag-and-Drop",
      challenges: [
        {
          id: "l1",
          prompt: "करुण रस का स्थायी भाव और Passive Voice की सही क्रिया चुनकर रखो।",
          slots: ["करुण रस स्थायी भाव", "Passive Voice में क्रिया"],
          pool: ["शोक", "Verb की 3rd Form (V3)", "हास", "Verb की -ing Form"],
          answer: ["शोक", "Verb की 3rd Form (V3)"],
          result: "एकदम सही! करुण रस = शोक और Passive Voice = V3।"
        }
      ]
    },
    {
      id: "office_tally_excel_lab",
      subject: "coaching",
      title: "Tally, Excel व Word प्रैक्टिकल गेम",
      mode: "Tap-to-Place / Drag-and-Drop",
      challenges: [
        {
          id: "o1",
          prompt: "Excel फ़ॉर्मूला चिह्न और Tally में माल खरीदने का वाउचर चुनकर रखो।",
          slots: ["Excel सूत्र की शुरुआत", "Purchase Voucher शॉर्टकट"],
          pool: ["= (बराबर चिह्न)", "F9 (Purchase)", "F4 (Contra)", "#"],
          answer: ["= (बराबर चिह्न)", "F9 (Purchase)"],
          result: "सही! Excel में '=' से सूत्र शुरू होता है और Tally में F9 Purchase वाउचर है।"
        }
      ]
    }
  ]
};
