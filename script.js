(() => {
  const $ = (selector) => document.querySelector(selector);
  const electrodeKeys = ['working', 'reference', 'counter'];
  const terminalFor = { working: 'WE', reference: 'RE', counter: 'CE' };
  const colours = { working: '#c93543', reference: '#285bc7', counter: '#188452' };
  const wireColorNames = { working: 'red', reference: 'blue', counter: 'green' };
  const labels = {
    potentiostat: ['Potentiostat', 'Controls working-electrode potential and measures cell current.'],
    cell: ['Electrochemical cell', 'One transparent cell holds electrolyte and the three electrodes.'],
    holder: ['Electrode holder', 'Keeps the three electrodes aligned and separated in the shared cell.'],
    working: ['Working electrode · mild steel', 'The metal specimen whose corrosion response is simulated.'],
    reference: ['Reference electrode · Ag/AgCl', 'Provides the stable reference potential. Its tip sits close to WE without touching.'],
    counter: ['Counter electrode · platinum mesh', 'Carries balancing current and completes the electrochemical circuit.'],
    wires: ['Connecting wires', 'Drag each loose electrode lead to its matching potentiostat terminal.'],
    beaker: ['Beaker', 'Collects distilled rinse water for preparing the mild steel specimen.'], cylinder: ['Measuring cylinder', 'Measures the selected electrolyte volume before transfer.'], water: ['Distilled water bottle', 'Dispenses rinse water into the beaker before specimen preparation.'],
    electrolyte: ['Electrolyte container', 'Supplies the selected electrolyte to the measuring cylinder.'], pipette: ['Pipette', 'Transfers the measured electrolyte from the cylinder into the cell.'], rod: ['Glass rod', 'Mixes the electrolyte in the cell after transfer.'], thermometer: ['Thermometer', 'Checks the electrolyte temperature in the cell.']
  };
  const equipmentDescriptions = {
    working: { name: 'Working Electrode', description: 'The electrode containing the metal specimen whose corrosion behaviour is being studied.' },
    reference: { name: 'Reference Electrode', description: 'Provides a stable reference potential for electrochemical measurements.' },
    counter: { name: 'Counter Electrode', description: 'Completes the electrical circuit and carries the current during the measurement.' },
    cell: { name: 'Electrochemical Cell', description: 'Holds the electrolyte and the three electrodes during the corrosion experiment.' },
    potentiostat: { name: 'Potentiostat', description: 'Controls and measures the electrical potential and current in the electrochemical cell.' },
    beaker: { name: 'Beaker', description: 'Used for holding and preparing liquid solutions.' },
    cylinder: { name: 'Measuring Cylinder', description: 'Used to measure the required volume of electrolyte accurately.' },
    water: { name: 'Distilled Water Bottle', description: 'Contains distilled water used for rinsing and solution preparation.' },
    electrolyte: { name: 'NaCl Solution Bottle', description: 'Contains the 3.5% sodium chloride electrolyte used in the experiment.' },
    thermometer: { name: 'Thermometer', description: 'Measures the temperature of the electrolyte.' },
    rod: { name: 'Stirring Rod', description: 'Used to mix the electrolyte uniformly.' },
    specimen: { name: 'Metal Specimen', description: 'The metal sample used to investigate electrochemical corrosion behaviour.' },
    holder: { name: 'Electrode Holder', description: 'Keeps the three electrodes aligned and separated in the cell.' },
    wires: { name: 'Connecting Wires', description: 'Carry the working, reference, and counter electrode signals to their matching potentiostat ports.' },
    pipette: { name: 'Pipette', description: 'Transfers the measured electrolyte from the cylinder into the cell.' }
  };
  const speechLanguages = { en: 'en-IN', hi: 'hi-IN' };
  const hindiEquipment = { potentiostat:'पोटेंशियोस्टैट', cell:'इलेक्ट्रोकेमिकल सेल', holder:'इलेक्ट्रोड होल्डर', working:'माइल्ड स्टील वर्किंग इलेक्ट्रोड', reference:'रेफरेंस इलेक्ट्रोड', counter:'काउंटर इलेक्ट्रोड', wires:'इलेक्ट्रोड कनेक्शन', beaker:'बीकर', cylinder:'मेज़रिंग सिलिंडर', water:'डिस्टिल्ड वॉटर की बोतल', electrolyte:'इलेक्ट्रोलाइट कंटेनर', pipette:'पिपेट', rod:'काँच की छड़', thermometer:'थर्मामीटर' };
  const hindiInstructions = {
    'Select equipment to begin assembly.':'असेंबली शुरू करने के लिए उपकरण चुनें।',
    'Click inside the highlighted support equipment area.':'चिह्नित सहायक उपकरण क्षेत्र में क्लिक करें।',
    'Click the beaker to dispense distilled water.':'आसुत जल बीकर में डालने के लिए बीकर पर क्लिक करें।',
    'Drag the working electrode over the beaker for rinsing.':'माइल्ड स्टील को धोने के लिए वर्किंग इलेक्ट्रोड को बीकर के ऊपर खींचें।',
    'Click the electrolyte container.':'इलेक्ट्रोलाइट कंटेनर पर क्लिक करें।',
    'Drag the pipette into the cell to transfer the measured solution.':'मापे गए घोल को सेल में डालने के लिए पिपेट को सेल के अंदर खींचें।',
    'Drag the glass rod from its rest position into the electrolyte.':'काँच की छड़ को उसकी जगह से इलेक्ट्रोलाइट में खींचें।',
    'Drag the thermometer into the marked position inside the cell.':'थर्मामीटर को सेल के अंदर चिह्नित स्थान पर खींचें।',
    'Watch the potentiostat display and live response below.':'पोटेंशियोस्टैट डिस्प्ले और नीचे दिख रही माप को देखें।',
    'Open Circuit Potential is being measured before the polarization scan.':'पोलराइज़ेशन स्कैन से पहले ओपन सर्किट पोटेंशियल मापा जा रहा है।',
    'The polarization scan is running. Observe the live potential and current response.':'पोलराइज़ेशन स्कैन चल रहा है। पोटेंशियल और करंट के लाइव परिणाम देखें।',
    'Rinse water is flowing from the beaker into the electrochemical cell.':'बीकर से आसुत जल इलेक्ट्रोकेमिकल सेल में जा रहा है।',
    'Rinse water is washing the mild steel working electrode in the cell.':'सेल में आसुत जल माइल्ड स्टील वर्किंग इलेक्ट्रोड को धो रहा है।',
    'All required steps are done. Click Start to begin the scan.':'सभी तैयारी पूरी है। स्कैन शुरू करने के लिए Start पर क्लिक करें।',
    'The polarization measurement is complete. Review the final observations and calculate the corrosion rate.':'पोलराइज़ेशन मापन पूरा हो गया है। अंतिम परिणाम देखें और जंग की दर की गणना करें।',
    'Check that the WE, RE and CE wires match their potentiostat terminals, then switch on the instrument.':'जाँचें कि WE, RE और CE की तारें पोटेंशियोस्टैट के सही टर्मिनलों से जुड़ी हैं। फिर उपकरण चालू करें।',
    'Select Connecting wires in Inventory to begin manual connections.':'मैन्युअल कनेक्शन शुरू करने के लिए इन्वेंटरी में Connecting wires चुनें।',
    'Click the potentiostat power switch.':'पोटेंशियोस्टैट का पावर स्विच चालू करें।'
  };
  const speechNames = {
    hi: { potentiostat:'पोटेंशियोस्टैट', cell:'इलेक्ट्रोकेमिकल सेल', holder:'इलेक्ट्रोड होल्डर', working:'माइल्ड स्टील वर्किंग इलेक्ट्रोड', reference:'रेफरेंस इलेक्ट्रोड', counter:'काउंटर इलेक्ट्रोड', beaker:'बीकर', water:'डिस्टिल्ड वॉटर', cylinder:'मेज़रिंग सिलेंडर', electrolyte:'इलेक्ट्रोलाइट कंटेनर', pipette:'पिपेट', rod:'ग्लास रॉड', thermometer:'थर्मामीटर' },
    hinglish: { potentiostat:'potentiostat', cell:'electrochemical cell', holder:'electrode holder', working:'mild steel working electrode', reference:'reference electrode', counter:'counter electrode', beaker:'beaker', water:'distilled water', cylinder:'measuring cylinder', electrolyte:'electrolyte container', pipette:'pipette', rod:'glass rod', thermometer:'thermometer' },
    bn: { potentiostat:'পোটেনশিওস্ট্যাট', cell:'ইলেক্ট্রোকেমিক্যাল সেল', holder:'ইলেক্ট্রোড হোল্ডার', working:'মাইল্ড স্টিল ওয়ার্কিং ইলেক্ট্রোড', reference:'রেফারেন্স ইলেক্ট্রোড', counter:'কাউন্টার ইলেক্ট্রোড', beaker:'বিকার', water:'পাতিত জল', cylinder:'মাপার সিলিন্ডার', electrolyte:'ইলেক্ট্রোলাইট পাত্র', pipette:'পিপেট', rod:'কাচের দণ্ড', thermometer:'থার্মোমিটার' },
    ta: { potentiostat:'பொட்டென்ஷியோஸ்டாட்', cell:'மின்வேதியியல் கலன்', holder:'மின்முனை தாங்கி', working:'மென்மையான எஃகு வேலை மின்முனை', reference:'குறிப்பு மின்முனை', counter:'எதிர் மின்முனை', beaker:'குவளை', water:'காய்ச்சி வடிகட்டிய நீர்', cylinder:'அளவுக் குழாய்', electrolyte:'மின்பகுளி கொள்கலம்', pipette:'பைப்பெட்', rod:'கண்ணாடிக் குச்சி', thermometer:'வெப்பமானி' },
    te: { potentiostat:'పొటెన్షియోస్టాట్', cell:'విద్యుత్ రసాయన కణం', holder:'ఎలక్ట్రోడ్ హోల్డర్', working:'మైల్డ్ స్టీల్ వర్కింగ్ ఎలక్ట్రోడ్', reference:'రిఫరెన్స్ ఎలక్ట్రోడ్', counter:'కౌంటర్ ఎలక్ట్రోడ్', beaker:'బీకర్', water:'డిస్టిల్డ్ వాటర్', cylinder:'కొలిచే సిలిండర్', electrolyte:'ఎలక్ట్రోలైట్ కంటైనర్', pipette:'పైపెట్', rod:'గాజు కడ్డీ', thermometer:'థర్మామీటర్' },
    mr: { potentiostat:'पोटेन्शियोस्टॅट', cell:'इलेक्ट्रोकेमिकल सेल', holder:'इलेक्ट्रोड होल्डर', working:'माइल्ड स्टील वर्किंग इलेक्ट्रोड', reference:'रेफरन्स इलेक्ट्रोड', counter:'काउंटर इलेक्ट्रोड', beaker:'बीकर', water:'डिस्टिल्ड वॉटर', cylinder:'मोजमाप सिलिंडर', electrolyte:'इलेक्ट्रोलाइट कंटेनर', pipette:'पिपेट', rod:'काचेची काडी', thermometer:'थर्मामीटर' }
  };
  const translatedPhrases = {
    'Select equipment to begin assembly.': ['असेंबली शुरू करने के लिए उपकरण चुनें।','Assembly shuru karne ke liye equipment select karein.','সেটআপ শুরু করতে যন্ত্রপাতি বেছে নিন।','அமைப்பைத் தொடங்க கருவியைத் தேர்ந்தெடுக்கவும்.','అమరికను ప్రారంభించడానికి పరికరాన్ని ఎంచుకోండి.','जोडणी सुरू करण्यासाठी उपकरण निवडा.'],
    'Click its highlighted bay on the bench.': ['बेंच पर हाइलाइट किए गए स्थान पर क्लिक करें।','Bench par highlight ki hui jagah par click karein.','বেঞ্চে চিহ্নিত স্থানে ক্লিক করুন।','மேசையில் குறிக்கப்பட்ட இடத்தைத் தேர்ந்தெடுக்கவும்.','బెంచ్‌పై గుర్తించిన స్థానాన్ని క్లిక్ చేయండి.','बेंचवरील दाखवलेल्या जागेवर क्लिक करा.'],
    'Click the highlighted centre position.': ['बीच में हाइलाइट किए गए स्थान पर क्लिक करें।','Beech mein highlight ki hui jagah par click karein.','মাঝখানে চিহ্নিত স্থানে ক্লিক করুন।','நடுவில் குறிக்கப்பட்ட இடத்தைத் தேர்ந்தெடுக்கவும்.','మధ్యలో గుర్తించిన స్థానాన్ని క్లిక్ చేయండి.','मधोमध दाखवलेल्या जागेवर क्लिक करा.'],
    'Click the highlighted holder seat on the cell.': ['सेल पर हाइलाइट की गई होल्डर जगह पर क्लिक करें।','Cell par highlight ki hui holder jagah par click karein.','সেলে চিহ্নিত হোল্ডারের স্থানে ক্লিক করুন।','கலனில் குறிக்கப்பட்ட தாங்கி இடத்தைத் தேர்ந்தெடுக்கவும்.','కణంపై గుర్తించిన హోల్డర్ స్థానాన్ని క్లిక్ చేయండి.','सेलवरील दाखवलेल्या होल्डर जागेवर क्लिक करा.'],
    'Click inside the highlighted support equipment area.': ['हाइलाइट किए गए सहायक उपकरण क्षेत्र में क्लिक करें।','Highlight kiye gaye support area mein click karein.','চিহ্নিত সহায়ক যন্ত্রপাতির এলাকায় ক্লিক করুন।','குறிக்கப்பட்ட துணைக் கருவிப் பகுதியில் தேர்ந்தெடுக்கவும்.','గుర్తించిన సహాయక పరికరాల ప్రాంతంలో క్లిక్ చేయండి.','दाखवलेल्या सहाय्यक उपकरणांच्या भागात क्लिक करा.'],
    'Click the beaker to dispense distilled water.': ['आसुत जल डालने के लिए बीकर पर क्लिक करें।','Distilled water daalne ke liye beaker par click karein.','পাতিত জল ঢালতে বিকারে ক্লিক করুন।','காய்ச்சி வடிகட்டிய நீரை ஊற்ற குவளையைத் தேர்ந்தெடுக்கவும்.','డిస్టిల్డ్ వాటర్ పోయడానికి బీకర్‌ను క్లిక్ చేయండి.','डिस्टिल्ड वॉटर घेण्यासाठी बीकरवर क्लिक करा.'],
    'Click the mild steel working electrode.': ['माइल्ड स्टील वर्किंग इलेक्ट्रोड पर क्लिक करें।','Mild steel working electrode par click karein.','মাইল্ড স্টিল ওয়ার্কিং ইলেক্ট্রোডে ক্লিক করুন।','மென்மையான எஃகு வேலை மின்முனையைத் தேர்ந்தெடுக்கவும்.','మైల్డ్ స్టీల్ వర్కింగ్ ఎలక్ట్రోడ్‌ను క్లిక్ చేయండి.','माइल्ड स्टील वर्किंग इलेक्ट्रोडवर क्लिक करा.'],
    'Click the electrolyte container to measure a volume.': ['मात्रा मापने के लिए इलेक्ट्रोलाइट कंटेनर पर क्लिक करें।','Volume measure karne ke liye electrolyte container par click karein.','পরিমাণ মাপতে ইলেক্ট্রোলাইট পাত্রে ক্লিক করুন।','அளவை அளக்க மின்பகுளி கொள்கலனைத் தேர்ந்தெடுக்கவும்.','పరిమాణం కొలవడానికి ఎలక్ట్రోలైట్ కంటైనర్‌ను క్లిక్ చేయండి.','प्रमाण मोजण्यासाठी इलेक्ट्रोलाइट कंटेनरवर क्लिक करा.'],
    'Click inside the electrochemical cell.': ['इलेक्ट्रोकेमिकल सेल के अंदर क्लिक करें।','Electrochemical cell ke andar click karein.','ইলেক্ট্রোকেমিক্যাল সেলের ভেতরে ক্লিক করুন।','மின்வேதியியல் கலனுக்குள் தேர்ந்தெடுக்கவும்.','విద్యుత్ రసాయన కణం లోపల క్లిక్ చేయండి.','इलेक्ट्रोकेमिकल सेलच्या आत क्लिक करा.'],
    'Click the potentiostat power switch.': ['पोटेंशियोस्टैट का पावर स्विच क्लिक करें।','Potentiostat ka power switch click karein.','পোটেনশিওস্ট্যাটের পাওয়ার সুইচে ক্লিক করুন।','பொட்டென்ஷியோஸ்டாட்டின் மின்சார பொத்தானைத் தேர்ந்தெடுக்கவும்.','పొటెన్షియోస్టాట్ పవర్ స్విచ్‌ను క్లిక్ చేయండి.','पोटेन्शियोस्टॅटचा पॉवर स्विच क्लिक करा.'],
    'All required steps are done. Click Start to begin the scan.': ['सभी चरण पूरे हैं। स्कैन शुरू करने के लिए Start पर क्लिक करें।','Saare steps ho gaye. Scan shuru karne ke liye Start click karein.','সব ধাপ শেষ। স্ক্যান শুরু করতে Start-এ ক্লিক করুন।','அனைத்து படிகளும் முடிந்தன. ஸ்கேனைத் தொடங்க Start-ஐத் தேர்ந்தெடுக்கவும்.','అన్ని దశలు పూర్తయ్యాయి. స్కాన్ ప్రారంభించడానికి Start క్లిక్ చేయండి.','सर्व पायऱ्या पूर्ण झाल्या. स्कॅन सुरू करण्यासाठी Start क्लिक करा.'],
    'Watch the potentiostat display and live response below.': ['पोटेंशियोस्टैट डिस्प्ले और नीचे लाइव प्रतिक्रिया देखें।','Potentiostat display aur neeche live response dekhein.','পোটেনশিওস্ট্যাটের ডিসপ্লে ও নিচের লাইভ প্রতিক্রিয়া দেখুন।','பொட்டென்ஷியோஸ்டாட் காட்சியையும் கீழே உள்ள நேரடி பதிலையும் கவனிக்கவும்.','పొటెన్షియోస్టాట్ డిస్‌ప్లే మరియు దిగువ లైవ్ స్పందనను గమనించండి.','पोटेन्शियोस्टॅट डिस्प्ले आणि खालील थेट प्रतिसाद पाहा.']
  };
  const supportIds = { beaker: 'beaker', cylinder: 'cylinder', water: 'water', electrolyte: 'electrolyte', pipette: 'pipette', rod: 'rod', thermometer: 'thermometer' };
  const state = {
    selectedItem: null, selectedElectrode: null,
    placed: { potentiostat: true, cell: true, holder: true, working: false, reference: false, counter: false },
    supportPlaced: {}, connections: { WE: false, RE: false, CE: false },
    electrolyte: false, rinseWater: false, rinsePouring: false, rinseToCell: false, rinseInCell: false, specimenRinsed: false, rinsing: false, workingDetached: false,
    solutionMeasured: false, pipetteInCell: false, stirred: false, rodInCell: false, temperatureChecked: false, thermometerInCell: false,
    powered: false, wiringStarted: false, simulation: 'idle', seconds: 0, timer: null, stirMotion: false, stirTimer: null, rinseTimer: null, transferTimer: null,
    ecorr: null, icorr: null, rate: null, current: null, potential: null, points: []
  };
  let chartSize = { width: 300, height: 72 };

  function toast(text, kind = 'info') {
    const box = $('#sceneToast'); box.textContent = text; box.dataset.kind = kind; box.classList.add('visible');
    clearTimeout(toast.timer); toast.timer = setTimeout(() => box.classList.remove('visible'), 2600);
  }
  function selectItem(key) {
    if (state.simulation === 'running' || state.simulation === 'paused') return;
    if (key === 'wires') state.wiringStarted = true;
    state.selectedItem = state.selectedItem === key ? null : key;
    state.selectedElectrode = electrodeKeys.includes(state.selectedItem) ? state.selectedItem : null;
    paint();
    if (!state.selectedItem) { toast('Selection cleared.'); return; }
    const [name] = labels[key] || ['Equipment', ''];
    if (electrodeKeys.includes(key) && state.placed[key]) toast(`${name} selected. Compatible potentiostat port highlighted.`);
    else if (key === 'electrolyte' && state.supportPlaced.electrolyte) toast('Electrolyte source selected. Use the measuring cylinder to measure it first.');
    else if (key === 'wires') {
      const connected = Object.values(state.connections).filter(Boolean).length;
      const next = Object.entries(terminalFor).find(([wireKey,port]) => !state.connections[port]);
      toast(connected === 3 ? 'All three electrode wires are connected.' : `Drag the ${wireColorNames[next?.[0]]} ${next?.[1]} wire from its cell electrode node to the matching ${wireColorNames[next?.[0]]} potentiostat port.`);
    }
    else if (supportIds[key] && state.supportPlaced[key]) {
      const next = { water: 'Click the distilled water bottle to fill the beaker.', beaker: 'Drag the beaker containing water into the cell to pour.', cylinder: 'Click the electrolyte container to measure a volume.', pipette: 'Drag the pipette into the cell to transfer measured electrolyte.', rod: 'Drag the glass rod into the cell to stir.', thermometer: 'Drag the thermometer into the marked cell position.' };
      toast(next[key] || `${name} selected.`);
    } else toast(`${name} selected. Click its valid highlighted placement location.`);
  }
  function invalid(text, port) {
    toast(text, 'error');
    if (port) { const el = $(`[data-port="${port}"]`); el?.classList.add('port-error'); setTimeout(() => el?.classList.remove('port-error'), 700); }
  }
  function placeEquipment(item, zone) {
    const expected = { potentiostat: 'potZone', cell: 'cellZone', holder: 'holderZone', working: 'slotWE', reference: 'slotRE', counter: 'slotCE' };
    if (item in expected) {
      if (state.placed[item]) { invalid(`${labels[item][0]} is already placed. Reset the experiment to reposition it.`); return; }
      if (zone !== expected[item]) { invalid(`Place ${labels[item][0]} at its marked ${item === 'holder' || electrodeKeys.includes(item) ? 'cell' : 'bench'} location.`); return; }
      if (item === 'cell' && !state.placed.potentiostat) { invalid('Place the potentiostat first.'); return; }
      if (item === 'holder' && !state.placed.cell) { invalid('Place the electrochemical cell before its holder.'); return; }
      if (electrodeKeys.includes(item) && (!state.placed.cell || !state.placed.holder)) { invalid('Place the cell and holder before inserting electrodes.'); return; }
      if (electrodeKeys.includes(item) && electrodeKeys.find(key => !state.placed[key]) !== item) { invalid(`Place the ${labels[electrodeKeys.find(key => !state.placed[key])][0]} next.`); return; }
      state.placed[item] = true;
      if (electrodeKeys.includes(item)) toast(`${labels[item][0]} placed in the shared cell.` , 'success');
      else toast(`${labels[item][0]} placed at its bench anchor.`, 'success');
      state.selectedItem = null; state.selectedElectrode = null; paint(); return;
    }
    if (item === 'electrolyte' && state.supportPlaced.electrolyte && zone === 'cellZone') { invalid('Measure the solution with the cylinder, then transfer it with the pipette.'); return; }
    if (supportIds[item]) {
      if (zone !== 'supportZone') { invalid('Place supporting equipment in the marked support area.'); return; }
      if (!electrodeKeys.every(key => state.placed[key])) { invalid('Place all three electrodes before arranging the solution preparation equipment.'); return; }
      if (state.supportPlaced[item]) { invalid(`${labels[item][0]} is already placed.`); return; }
      const nextSupport = ['beaker','water','cylinder','electrolyte','pipette','rod','thermometer'].find(key => !state.supportPlaced[key]);
      if (item !== nextSupport) { invalid(`Place the ${labels[nextSupport][0].toLowerCase()} next.`); return; }
      state.supportPlaced[item] = true; state.selectedItem = null; paint(); toast(`${labels[item][0]} placed.`, 'success'); return;
    }
    invalid('That item has no placement action here. Select the equipment and click its marked location.');
  }
  function useSupportTool(item, zone) {
    if (!state.supportPlaced[item]) return false;
    const actions = [
      { done: state.rinseWater || state.rinseInCell || state.rinsing || state.specimenRinsed, item: 'water', zone: 'beakerZone', instruction: 'Click the distilled water bottle to fill the beaker.' },
      { done: state.specimenRinsed, item: 'working', zone: 'beakerZone', instruction: 'Select the Working Electrode and drag it over the beaker for rinsing.' },
      { done: state.solutionMeasured, item: 'cylinder', zone: 'solutionZone', instruction: 'Select Measuring cylinder and click the electrolyte container.' },
      { done: state.electrolyte, item: 'pipette', zone: 'cellZone', instruction: 'Drag the pipette from its rest position into the cell to transfer the measured solution.' },
      { done: state.stirred, item: 'rod', zone: 'cellZone', instruction: 'Select and drag the Glass rod into the electrolyte.' },
      { done: state.temperatureChecked, item: 'thermometer', zone: 'cellZone', instruction: 'Select and drag the Thermometer into the marked cell position.' }
    ];
    const nextAction = actions.find(action => !action.done);
    if (!nextAction) { invalid('Solution preparation is complete. Continue with electrode connections.'); return true; }
    if (item !== nextAction.item || zone !== nextAction.zone) { invalid(`Complete this step first: ${nextAction.instruction}`); return true; }
    if ((zone === 'cellZone' || zone === 'specimenZone') && !state.placed.cell) { invalid('Place the electrochemical cell first.'); return true; }
    const finish = (message, nextItem = null) => { state.selectedItem = nextItem; paint(); toast(message, 'success'); };
    if (item === 'water' && zone === 'beakerZone') {
      if (!state.supportPlaced.beaker) { invalid('Place the beaker first, then select distilled water and click the beaker.'); return true; }
      if (state.rinsePouring || state.rinseWater || state.rinseInCell || state.rinsing) return true;
      state.rinsePouring = true; state.rinseToCell = false; paint(); toast('Pouring distilled water into the beaker.');
      clearTimeout(state.rinseTimer); state.rinseTimer = setTimeout(() => {
        state.rinsePouring = false; state.rinseWater = true; state.rinseToCell = false; state.selectedItem = null; state.selectedElectrode = null; paint();
        toast('Beaker filled. Drag the beaker into the cell to pour the rinse water.', 'success');
      }, 1100);
      return true;
    }
    if (item === 'beaker' && zone === 'specimenZone') {
      if (!state.rinseWater) { invalid('First select Distilled water and click the beaker to prepare rinse water.'); return true; }
      invalid('Select the Working Electrode and drag it over the beaker to rinse it.'); return true;
    }
    if (item === 'cylinder' && zone === 'solutionZone') {
      if (!state.supportPlaced.electrolyte) { invalid('Place the electrolyte container first.'); return true; }
      state.solutionMeasured = true; finish('Electrolyte measured in the cylinder. Select Pipette and click the cell to transfer it.'); return true;
    }
    if (item === 'pipette' && zone === 'cellZone') {
      if (!state.solutionMeasured) { invalid('Measure the electrolyte first: select Measuring cylinder, then click the electrolyte container.'); return true; }
      invalid('Drag the pipette from its rest position into the cell to transfer the measured solution.'); return true;
    }
    if (item === 'rod' && zone === 'cellZone') {
      if (!state.electrolyte) { invalid('Transfer electrolyte into the cell with the pipette before stirring.'); return true; }
      invalid('Drag the glass rod from its rest position into the electrolyte.'); return true;
    }
    if (item === 'thermometer' && zone === 'cellZone') {
      if (!state.electrolyte) { invalid('Add electrolyte to the cell before measuring its temperature.'); return true; }
      invalid('Drag the thermometer from its rest position into the marked cell position.'); return true;
    }
    return false;
  }
  function portClick(port) {
    if (state.simulation === 'running' || state.simulation === 'paused') { toast('Stop or finish the scan before changing connections.', 'error'); return; }
    if (!state.temperatureChecked) { invalid('Complete the guided solution preparation steps before connecting the electrodes.', port); return; }
    if (!state.placed.potentiostat) { invalid('Place the potentiostat before using its ports.', port); return; }
    const connectedKey = Object.keys(terminalFor).find(key => terminalFor[key] === port && state.connections[port]);
    if (connectedKey && (!state.selectedElectrode || state.selectedElectrode === connectedKey)) {
      state.connections[port] = false; paint(); toast(`${port} lead disconnected.`, 'success'); return;
    }
    const key = state.selectedElectrode;
    if (!key) { toast('Select a placed electrode first. Its compatible port will highlight.'); return; }
    if (!state.placed[key]) { invalid('Place the selected electrode in the cell before connecting it.', port); return; }
    const requiredPort = terminalFor[key];
    if (port !== requiredPort) { const electrodeName = { working: 'Working Electrode', reference: 'Reference Electrode', counter: 'Counter Electrode' }[key]; invalid(`Incorrect Connection! You selected the wrong port. Connect the ${electrodeName} to the ${requiredPort} terminal.`, port); return; }
    if (state.connections[port]) { invalid(`${port} already has a connected lead. Click that port with no electrode selected to disconnect it.`, port); return; }
    state.connections[port] = true; state.selectedItem = null; state.selectedElectrode = null; paint(); toast(`${port} connected to ${labels[key][0]}.`, 'success');
  }
  function readyForPower() {
    return state.placed.potentiostat && state.placed.cell && state.placed.holder &&
      electrodeKeys.every(key => state.placed[key]) && state.electrolyte && state.specimenRinsed && state.solutionMeasured && state.stirred && state.temperatureChecked &&
      Object.values(state.connections).every(Boolean);
  }
  function setupReady() {
    return readyForPower() && state.powered;
  }
  function nextSetupStep() {
    if (electrodeKeys.some(key => !state.placed[key])) return 'Place the working, reference, and counter electrodes in their matching holder slots.';
    if (!state.supportPlaced.beaker) return 'Place the beaker in the support area.';
    if (!state.supportPlaced.water) return 'Place the distilled water bottle in the support area.';
    if (state.rinsePouring && !state.rinseToCell) return 'Distilled water is filling the beaker.';
    if (!state.rinseWater && !state.specimenRinsed) return 'Click the distilled water bottle to fill the beaker.';
    if (state.rinseWater && !state.specimenRinsed) return 'Drag the filled beaker into the cell to pour the rinse water.';
    if (state.rinsing) return 'Rinse water is washing the mild steel specimen in the cell.';
    if (!state.specimenRinsed) return 'Wait for the mild steel specimen rinse to finish.';
    if (!state.supportPlaced.cylinder) return 'Place the measuring cylinder in the support area.';
    if (!state.supportPlaced.electrolyte) return 'Place the 3.5% NaCl bottle in the support area.';
    if (!state.solutionMeasured) return 'Select Measuring cylinder, then click the electrolyte container.';
    if (!state.supportPlaced.pipette) return 'Place the pipette in the support area.';
    if (!state.electrolyte) return 'Select and drag the Pipette into the cell to transfer the measured solution.';
    if (!state.supportPlaced.rod) return 'Place the stirring rod in the support area.';
    if (!state.stirred) return 'Select and drag the Glass Rod into the electrolyte; it will return after stirring.';
    if (!state.supportPlaced.thermometer) return 'Place the thermometer in the support area.';
    if (!state.temperatureChecked) return 'Select and drag the Thermometer into the marked cell position.';
    if (!Object.values(state.connections).every(Boolean)) return 'Drag each free wire end to its matching potentiostat terminal.';
    if (!state.powered) return 'Turn on the potentiostat.';
    return 'Setup ready. Start the scan.';
  }
  function calculateModel() {
    const concentration = 0.5;
    const acid = false;
    const ecorr = (acid ? -515 : -430) - concentration * 18;
    const icorr = (acid ? 8 : 3.8) * Math.pow(1.72, concentration);
    return { ecorr, icorr, rate: icorr * .129 };
  }
  function startSimulation() {
    if (!setupReady()) { toast('Complete cell, electrode, electrolyte, connection, and power setup first.', 'error'); return; }
    state.simulation = 'running'; state.seconds = 0; state.points = [];
    const m = calculateModel(); state.ecorr = m.ecorr; state.icorr = m.icorr; state.rate = m.rate; state.current = null; state.potential = null;
    $('#simulationMessage').textContent = 'Scan running · educational model'; paint();
    setTimeout(() => $('#resultsPanel').scrollIntoView({ behavior: 'smooth', block: 'start' }), 180);
    clearInterval(state.timer); state.timer = setInterval(() => {
      if (state.simulation !== 'running') return;
      state.seconds += .5;
      const phase = Math.min(1, state.seconds / 12);
      state.potential = m.ecorr / 1000 + phase * .12;
      state.current = m.icorr * (.92 + .08 * Math.sin(state.seconds / 2));
      state.points.push({ t: state.seconds, e: state.potential, i: state.current });
      $('#simulationMessage').textContent = `Live scan · ${state.seconds.toFixed(1)} / 12 s · mild steel response updating`;
      paint();
      if (state.seconds >= 12) { state.simulation = 'complete'; clearInterval(state.timer); state.timer = null; $('#simulationMessage').textContent = 'Scan complete · simulated educational result'; paint(); if (!$('#experimentCompleteDialog').open) $('#experimentCompleteDialog').showModal(); }
    }, 500);
  }
  function paintReadings() {
    $('#resultPotential').textContent = state.potential == null ? '—' : state.potential.toFixed(3);
    $('#resultCurrent').textContent = state.current == null ? '—' : state.current.toFixed(2);
    $('#resultEcorr').textContent = state.ecorr == null ? '—' : state.ecorr.toFixed(0);
    $('#resultIcorr').textContent = state.icorr == null ? '—' : state.icorr.toFixed(2);
    $('#resultRate').textContent = state.rate == null ? '—' : state.rate.toFixed(3);
    if (state.potential != null) { $('#lcdPotential').textContent = `E ${state.potential.toFixed(3)} V`; $('#lcdCurrent').textContent = `I ${state.current.toFixed(2)} µA`; }
  }
  function updateCalculations() {
    const available = state.simulation === 'complete' && Number.isFinite(state.icorr);
    $('#calcIcorr').textContent = available ? state.icorr.toFixed(2) : '—';
    $('#calcStatus').innerHTML = available ? 'I<sub>corr</sub> loaded from the completed polarization scan.' : 'Complete the polarization scan to load I<sub>corr</sub>.';
    $('#rateForm button').disabled = !available;
    $('#obsIcorr').textContent = available ? state.icorr.toFixed(2) : '—';
    if (!available) {
      $('#obsEW').textContent = '—'; $('#obsDensity').textContent = '—'; $('#obsRate').textContent = '—';
      $('#finalResult').textContent = 'Finish the scan and submit your calculations to record a result.';
    }
  }
  function checkStudentAnswer(answerId, feedbackId, calculate, resultId) {
    const answer = Number($(answerId).value), expected = calculate(), feedback = $(feedbackId);
    if (!Number.isFinite(expected) || !Number.isFinite(answer) || answer <= 0) {
      feedback.textContent = 'Enter valid positive values and an answer.'; feedback.dataset.kind = 'error'; return false;
    }
    const correct = Math.abs(answer - expected) <= Math.max(Math.abs(expected) * .01, 1e-6);
    feedback.textContent = correct ? 'Correct.' : 'Incorrect. Check your inputs and calculation.';
    feedback.dataset.kind = correct ? 'success' : 'error';
    if (correct && resultId) $(resultId).textContent = expected.toFixed(4);
    if (resultId) {
      $('#obsEW').textContent = Number($('#rateEW').value).toFixed(3);
      $('#obsDensity').textContent = Number($('#density').value).toFixed(3);
      $('#finalResult').textContent = correct ? `Using Icorr ${state.icorr.toFixed(2)} µA/cm², your calculated corrosion rate is ${expected.toFixed(4)} mm/year.` : 'Check your inputs and submit the corrosion rate calculation again.';
    }
    return correct;
  }
  function drawChart() {
    const canvas = $('#responseChart'), rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1, width = Math.max(160, rect.width), height = Math.max(40, rect.height);
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) { canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); }
    chartSize = { width, height };
    const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = '#e4ebef'; ctx.lineWidth = 1;
    for (let n=0;n<4;n++){const y=8+n*(height-18)/3;ctx.beginPath();ctx.moveTo(29,y);ctx.lineTo(width-7,y);ctx.stroke();}
    ctx.fillStyle='#738591';ctx.font='9px Segoe UI,Arial';ctx.fillText('E (V)',2,12);ctx.fillText('I (µA)',2,height-3);
    if (!state.points.length) { ctx.fillStyle='#8b9aa3';ctx.textAlign='center';ctx.fillText('Waiting for scan data',width/2,height/2+3);ctx.textAlign='left';return; }
    const drawSeries=(field,color,min,max)=>{ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();state.points.forEach((p,index)=>{const x=30+(p.t/12)*(width-39),y=height-12-((p[field]-min)/(max-min||1))*(height-23);index?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke()};
    const es=state.points.map(p=>p.e),is=state.points.map(p=>p.i);drawSeries('e','#178f92',Math.min(...es)-.01,Math.max(...es)+.01);drawSeries('i','#c76a57',0,Math.max(...is)*1.15||1);
  }
  function getInstructorStep() {
    if (state.simulation === 'complete') return { title: 'Experiment complete', instruction: 'The polarization measurement is complete. ', target: null };
    if (['running','paused'].includes(state.simulation)) return state.seconds < 2
      ? { title: 'Open Circuit Potential measurement', instruction: 'Open Circuit Potential is being measured before the polarization scan.', target: null }
      : { title: 'Polarization measurement', instruction: 'The polarization scan is running. Observe the live potential and current response.', target: null };
    if (state.rinsePouring && !state.rinseToCell) return { title: 'Filling the beaker', instruction: 'Distilled water is pouring from the bottle into the beaker.', target: null };
    if (state.rinsePouring && state.rinseToCell) return { title: 'Pouring rinse water', instruction: 'Rinse water is flowing from the beaker into the electrochemical cell.', target: null };
    if (state.rinsing) return { title: 'Rinsing mild steel', instruction: 'Rinse water is washing the mild steel working electrode in the cell.', target: null };
    const nextElectrode = electrodeKeys.find(key => !state.placed[key]);
    if (nextElectrode) {
      const selected = state.selectedItem === nextElectrode;
      const port = terminalFor[nextElectrode];
      return { title: `Place the ${labels[nextElectrode][0]}`, instruction: selected ? `Drop the electrode into its matching ${port} cell port.` : `Select and drag the ${labels[nextElectrode][0]} from Inventory into the cell.`, target: selected ? `.electrode-slot[data-zone="slot${port}"]` : `#inventoryList [data-item="${nextElectrode}"]` };
    }
    const placeSupport = key => {
      const selected = state.selectedItem === key;
      return { title: `Place the ${labels[key][0]}`, instruction: selected ? 'Click inside the highlighted support equipment area.' : `Select ${labels[key][0]} in Inventory.`, target: selected ? '#supportAnchor' : `#inventoryList [data-item="${key}"]` };
    };
    const doAction = (item, title, instruction, target) => ({ title, instruction, target });
    if (!state.supportPlaced.beaker) return placeSupport('beaker');
    if (!state.supportPlaced.water) return placeSupport('water');
    if (!state.rinseWater && !state.specimenRinsed) return doAction('water','Fill the beaker','Click the distilled water bottle on the bench to fill the beaker.','[data-support="water"]');
    if (state.rinseWater && !state.specimenRinsed) return doAction('beaker','Pour rinse water into the cell','Drag the filled beaker into the electrochemical cell.','[data-support="beaker"]');
    if (!state.specimenRinsed) return doAction('working','Rinse the steel specimen','Drag the working electrode in the cell over the beaker to rinse it.','[data-component="working"]');
    if (!state.supportPlaced.cylinder) return placeSupport('cylinder');
    if (!state.supportPlaced.electrolyte) return placeSupport('electrolyte');
    if (!state.solutionMeasured) return doAction('cylinder','Measure electrolyte','Click the measuring cylinder on the bench to measure the solution.','[data-support="cylinder"]');
    if (!state.supportPlaced.pipette) return placeSupport('pipette');
    if (!state.electrolyte) return doAction('pipette','Transfer electrolyte','Drag the pipette on the bench into the cell to transfer the measured solution.','[data-support="pipette"]');
    if (!state.supportPlaced.rod) return placeSupport('rod');
    if (!state.stirred) return doAction('rod','Stir the solution','Drag the glass rod on the bench into the electrolyte.','[data-support="rod"]');
    if (!state.supportPlaced.thermometer) return placeSupport('thermometer');
    if (!state.temperatureChecked) return doAction('thermometer','Check solution temperature','Drag the thermometer on the bench into the marked position inside the cell.','[data-support="thermometer"]');
    const connection = Object.entries(terminalFor).find(([key,port]) => !state.connections[port]);
    if (connection) {
      const [key,port] = connection;
      const connectedCount = Object.values(state.connections).filter(Boolean).length;
      return { title: `Connect electrodes ${connectedCount}/3`, instruction: state.wiringStarted ? `Drag the loose ${wireColorNames[key]} ${port} wire from the ${labels[key][0]} node on the cell to the matching ${wireColorNames[key]} potentiostat ${port} terminal.` : 'Select Connecting wires in Inventory to begin manual connections.', target: state.wiringStarted ? `#plug${port}` : '#inventoryList [data-item="wires"]' };
    }
    if (!state.powered) return { title: 'Switch on the potentiostat', instruction: 'Check the WE, RE, and CE connections, then click the green POWER button on the potentiostat.', target: '#powerSwitch' };
    return { title: 'Preparation complete', instruction: 'All required steps are done. Click Start to begin the scan.', target: '#startBtn' };
  }
  let guideTarget = null, lastVoiceInstruction = '', currentVoiceStep = null, speechRequestId = 0;
  function instructionText(text, language) {
    if (language === 'en') return text;
    if (language === 'hi') {
      if (hindiInstructions[text]) return hindiInstructions[text];
      const keyForName = name => Object.keys(labels).find(key => labels[key][0] === name);
      const nameInHindi = name => { const key = keyForName(name); return key ? hindiEquipment[key] : name; };
      let match = text.match(/^Place the (.+)$/);
      if (match) return `${nameInHindi(match[1])} को चिह्नित स्थान पर रखें।`;
      match = text.match(/^Select (.+) in Inventory\.$/);
      if (match) return `इन्वेंटरी से ${nameInHindi(match[1])} चुनें।`;
      match = text.match(/^Select and drag the (.+) from Inventory into the cell\.$/);
      if (match) return `इन्वेंटरी से ${nameInHindi(match[1])} चुनें और उसे सेल में रखें।`;
      match = text.match(/^Drop the electrode into its matching (WE|RE|CE) cell port\.$/);
      if (match) return `इलेक्ट्रोड को सेल के सही ${match[1]} पोर्ट में रखें।`;
      match = text.match(/^Connect electrodes (\d)\/3$/);
      if (match) return `इलेक्ट्रोड कनेक्शन: ${match[1]} में से 3`;
      match = text.match(/^Drag the loose (WE|RE|CE) wire from the (.+) node on the cell to the potentiostat (WE|RE|CE) terminal\.$/);
      if (match) return `${nameInHindi(match[2])} की ${match[1]} तार को सेल से पोटेंशियोस्टैट के ${match[3]} टर्मिनल तक खींचें।`;
      match = text.match(/^Connect the (.+)$/);
      if (match) return `${nameInHindi(match[1])} को कनेक्ट करें`;
      match = text.match(/^Drag the (.+) to the matching (WE|RE|CE) terminal\.$/);
      if (match) return `${nameInHindi(match[1])} की तार को पोटेंशियोस्टैट के सही ${match[2]} टर्मिनल तक खींचें।`;
      match = text.match(/^Select and place (.+), then drag it to its matching terminal\.$/);
      if (match) return `${nameInHindi(match[1])} चुनें और रखें, फिर उसकी तार को सही टर्मिनल तक खींचें।`;
      if (text === 'Prepare rinse water') return 'धोने के लिए आसुत जल तैयार करें।';
      if (text === 'Rinse the steel specimen') return 'माइल्ड स्टील के नमूने को धोएँ।';
      if (text === 'Measure electrolyte') return 'इलेक्ट्रोलाइट मापें।';
      if (text === 'Transfer electrolyte') return 'इलेक्ट्रोलाइट सेल में डालें।';
      if (text === 'Stir the solution') return 'घोल को हिलाएँ।';
      if (text === 'Check solution temperature') return 'घोल का तापमान जाँचें।';
      if (text === 'Scan in progress') return 'मापन चल रहा है।';
      if (text === 'Open Circuit Potential measurement') return 'ओपन सर्किट पोटेंशियल मापन';
      if (text === 'Polarization measurement') return 'पोलराइज़ेशन मापन';
      if (text === 'Rinsing mild steel') return 'माइल्ड स्टील को धोया जा रहा है।';
      if (text === 'Switch on the potentiostat') return 'पोटेंशियोस्टैट चालू करें।';
      if (text === 'Verify electrode connections') return 'इलेक्ट्रोड कनेक्शन जाँचें';
      if (text === 'Preparation complete') return 'तैयारी पूरी हो गई है।';
      if (text === 'Experiment complete') return 'प्रयोग पूरा हो गया है।';
      return 'कृपया स्क्रीन पर दिए गए वर्तमान निर्देश का पालन करें।';
    }
    const index = ['hi','hinglish','bn','ta','te','mr'].indexOf(language);
    if (translatedPhrases[text]) return translatedPhrases[text][index];
    const item = Object.keys(labels).find(key => text === `Select ${labels[key][0]} in Inventory.`);
    if (item) {
      const names = speechNames[language], name = names?.[item];
      const templates = {
        hi: `इन्वेंटरी से ${name} चुनें।`, hinglish: `Inventory mein ${name} select karein.`,
        bn: `ইনভেন্টরি থেকে ${name} বেছে নিন।`, ta: `பட்டியலிலிருந்து ${name} தேர்ந்தெடுக்கவும்.`,
        te: `ఇన్వెంటరీ నుంచి ${name} ఎంచుకోండి.`, mr: `इन्व्हेंटरीमधून ${name} निवडा.`
      };
      return templates[language];
    }
    const supportItem = Object.keys(speechNames[language] || {}).find(key => text === `Click the ${labels[key][0]} in the support equipment area.`);
    if (supportItem) {
      const name = speechNames[language][supportItem];
      return ({hi:`सपोर्ट क्षेत्र में ${name} चुनें।`,hinglish:`Support area mein ${name} par click karein.`,bn:`সহায়ক এলাকায় ${name}-এ ক্লিক করুন।`,ta:`துணைப் பகுதியில் உள்ள ${name} தேர்ந்தெடுக்கவும்.`,te:`సహాయక ప్రాంతంలోని ${name} క్లిక్ చేయండి.`,mr:`सपोर्ट भागातील ${name} निवडा.`})[language];
    }
    let match = text.match(/^Click the highlighted (WE|RE|CE) slot on the holder\.$/);
    if (match) {
      const port = match[1];
      return ({hi:`होल्डर पर हाइलाइट किए गए ${port} स्लॉट पर क्लिक करें।`,hinglish:`Holder par highlight kiye gaye ${port} slot par click karein.`,bn:`হোল্ডারে চিহ্নিত ${port} স্লটে ক্লিক করুন।`,ta:`தாங்கியில் குறிக்கப்பட்ட ${port} இடத்தைத் தேர்ந்தெடுக்கவும்.`,te:`హోల్డర్‌పై గుర్తించిన ${port} స్లాట్‌ను క్లిక్ చేయండి.`,mr:`होल्डरवरील दाखवलेल्या ${port} स्लॉटवर क्लिक करा.`})[language];
    }
    match = text.match(/^Click the matching (WE|RE|CE) terminal on the potentiostat\.$/);
    if (match) {
      const port = match[1];
      return ({hi:`पोटेंशियोस्टैट पर सही ${port} टर्मिनल क्लिक करें।`,hinglish:`Potentiostat par matching ${port} terminal click karein.`,bn:`পোটেনশিওস্ট্যাটে সঠিক ${port} টার্মিনালে ক্লিক করুন।`,ta:`பொட்டென்ஷியோஸ்டாட்டில் பொருத்தமான ${port} முனையைத் தேர்ந்தெடுக்கவும்.`,te:`పొటెన్షియోస్టాట్‌పై సరైన ${port} టెర్మినల్‌ను క్లిక్ చేయండి.`,mr:`पोटेन्शियोस्टॅटवरील योग्य ${port} टर्मिनल क्लिक करा.`})[language];
    }
    return null;
  }
  let cachedSpeechVoices = [];
  if ('speechSynthesis' in window) {
    cachedSpeechVoices = window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', () => { cachedSpeechVoices = window.speechSynthesis.getVoices(); });
  }
  function readInstruction() {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) { $('#voiceStatus').textContent = 'Speech playback is unavailable in this browser.'; return; }
    const synth = window.speechSynthesis, request = ++speechRequestId, language = $('#voiceLanguage').value;
    synth.cancel();
    const text = currentVoiceStep
      ? `${instructionText(currentVoiceStep.title, language).replace(/[।.]+$/, '')}. ${instructionText(currentVoiceStep.instruction, language)}`
      : instructionText($('#guideInstruction').textContent, language);
    const currentVoices = synth.getVoices();
    if (currentVoices.length) cachedSpeechVoices = currentVoices;
    const voices = currentVoices.length ? currentVoices : cachedSpeechVoices;
    const code = speechLanguages[language], normalizedCode = code.toLowerCase();
    const voice = voices.find(item => item.lang.toLowerCase() === normalizedCode)
      || (language === 'en' ? voices.find(item => ['en-in','en-us'].includes(item.lang.toLowerCase())) : null)
      || voices.find(item => item.lang.toLowerCase().startsWith(language));
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = code;
    if (voice) utterance.voice = voice;
    const voiceNote = voice ? '' : ` · ${language === 'hi' ? 'Hindi' : 'English'} voice unavailable; browser default used`;
    utterance.onstart = () => { if (request === speechRequestId) $('#voiceStatus').textContent = `Speaking${voiceNote}`; };
    utterance.onpause = () => { if (request === speechRequestId) $('#voiceStatus').textContent = 'Paused'; };
    utterance.onresume = () => { if (request === speechRequestId) $('#voiceStatus').textContent = `Speaking${voiceNote}`; };
    utterance.onend = () => { if (request === speechRequestId) $('#voiceStatus').textContent = 'Stopped'; };
    utterance.onerror = event => { if (request === speechRequestId && !['canceled','interrupted'].includes(event.error)) $('#voiceStatus').textContent = event.error === 'not-allowed' ? 'Speech was blocked by the browser. Press Play / Resume to allow it.' : 'Speech playback could not start. Check that browser speech is available.'; };
    $('#voiceStatus').textContent = `Speaking${voiceNote}`;
    synth.speak(utterance);
  }
  function updateInstructor() {
    const step = getInstructorStep();
    currentVoiceStep = step;
    const language = $('#voiceLanguage').value;
    $('#guideTitle').textContent = instructionText(step.title, language);
    $('#guideInstruction').textContent = instructionText(step.instruction, language);
    const voiceStep = `${language}\n${step.title}\n${step.instruction}`;
    if (voiceStep !== lastVoiceInstruction) {
      lastVoiceInstruction = voiceStep;
      if ($('#autoRead').checked) readInstruction();
    }
    let target = step.target ? $(step.target) : null;
    if (target) {
      const bounds = target.getBoundingClientRect();
      if (!target.isConnected || !bounds.width || !bounds.height || getComputedStyle(target).display === 'none' || getComputedStyle(target).visibility === 'hidden') target = $('#guideInstruction');
    }
    if (guideTarget && guideTarget !== target) guideTarget.classList.remove('guide-target');
    if (target) {
      if (target !== guideTarget && target.closest('#inventoryList')) target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      target.classList.add('guide-target');
      const box = target.getBoundingClientRect();
      const scene = $('.scene-wrap').getBoundingClientRect();
      const tx = box.left + box.width / 2, ty = box.top + box.height / 2;
      const dx = tx - (scene.left + scene.width / 2), dy = ty - (scene.top + scene.height / 2);
      const distance = Math.hypot(dx,dy) || 1, ux = dx / distance, uy = dy / distance;
      const arrow = $('#guideArrow');
      const left = Math.max(6, Math.min(window.innerWidth - 59, tx - ux * 33 - 26.5));
      const top = Math.max(58, Math.min(window.innerHeight - 28, ty - uy * 33 - 10));
      arrow.style.left = `${left}px`;
      arrow.style.top = `${top}px`;
      arrow.style.transform = `rotate(${Math.atan2(dy,dx)}rad)`;
      arrow.classList.add('visible');
    } else $('#guideArrow').classList.remove('visible');
    guideTarget = target;
  }
  function syncImportedCell() {
    const doc = $('#assetCell')?.contentDocument;
    if (!doc) return;
    for (const [id, key] of [['working-electrode', 'working'], ['reference-electrode', 'reference'], ['counter-electrode', 'counter']]) {
      const element = doc.getElementById(id);
      if (element) element.style.display = state.placed[key] && !(key === 'working' && state.workingDetached) ? '' : 'none';
    }
    const leads = doc.getElementById('cell-leads');
    if (leads) leads.style.display = 'none';
    const liquidVisible = state.electrolyte || state.rinseInCell ? '' : 'none';
    for (const id of ['cell-electrolyte', 'cell-electrolyte-surface', 'cell-electrolyte-sheen', 'cell-bubbles', 'cell-electrolyte-label']) {
      const element = doc.getElementById(id);
      if (element) element.style.display = liquidVisible;
    }
    const liquidLabel = doc.querySelector('#cell-electrolyte-label text');
    if (liquidLabel) liquidLabel.textContent = state.rinseInCell && !state.electrolyte ? 'RINSE WATER' : 'ELECTROLYTE';
  }
  function syncImportedPotentiostat() {
    const doc = $('#assetPotentiostat')?.contentDocument;
    if (!doc) return;
    const display = doc.getElementById('displayContent');
    const indicator = doc.getElementById('power-indicator');
    const potential = doc.getElementById('displayPotential');
    const status = doc.getElementById('displayStatus');
    if (display) display.style.display = state.powered ? '' : 'none';
    if (indicator) {
      indicator.setAttribute('fill', state.powered ? '#48d68b' : '#aebac0');
      indicator.setAttribute('stroke', state.powered ? '#157c50' : '#657783');
    }
    if (status) status.textContent = state.simulation === 'running' ? 'SYSTEM STATUS: RUNNING' : 'SYSTEM STATUS: READY';
    if (potential) potential.textContent = state.potential == null ? '--- mV' : `${(state.potential * 1000).toFixed(1)} mV`;
  }
  $('#assetCell').addEventListener('load', syncImportedCell);
  $('#assetPotentiostat').addEventListener('load', syncImportedPotentiostat);
  function supportEquipmentConsumed(key) {
    if (key === 'beaker' || key === 'water') return state.specimenRinsed;
    if (key === 'cylinder') return state.electrolyte;
    if (key === 'electrolyte') return state.solutionMeasured;
    if (key === 'pipette') return state.electrolyte && !state.pipetteInCell;
    if (key === 'rod') return state.stirred && !state.rodInCell;
    if (key === 'thermometer') return state.temperatureChecked;
    return false;
  }
  function paint() {
    syncImportedCell();
    syncImportedPotentiostat();
    $('.workstation').classList.toggle('has-started', state.simulation !== 'idle');
    document.querySelectorAll('.inventory-item').forEach(button=>{
      const key=button.dataset.item,connectedCount=Object.values(state.connections).filter(Boolean).length,placed=state.placed[key]||state.supportPlaced[key]||(key==='wires'&&connectedCount===3);
      const completed = supportEquipmentConsumed(key);
      button.hidden = ['potentiostat','cell','holder'].includes(key);
      button.disabled = completed || (key === 'wires' && !state.temperatureChecked);
      button.classList.toggle('selected',state.selectedItem===key);button.classList.toggle('placed',Boolean(placed));
      button.setAttribute('aria-pressed',String(state.selectedItem===key));
      button.title=labels[key]?.[0]||key;
      button.setAttribute('aria-label',labels[key]?.[0]||key);
      button.querySelector('small').textContent=key==='wires'?`${connectedCount} / 3 leads connected`:completed?'Used · removed from bench':placed?(electrodeKeys.includes(key)?'Placed in cell':'Placed on bench'):(electrodeKeys.includes(key)?'Select, then place in cell':(key==='potentiostat'?'Place on instrument bay':key==='cell'?'Place at centre anchor':key==='holder'?'Seat on cell rim':key==='electrolyte'?'Place, then click cell':'Select to place on bench'));
    });
    $('.inventory-count').textContent = `${document.querySelectorAll('#inventoryList .inventory-item:not([hidden])').length} ITEMS · AVAILABLE`;
    for(const [id,key] of [['potentiostat','potentiostat'],['cell','cell'],['holder','holder'],['working','working'],['reference','reference'],['counter','counter']]){$(`#${id}`).style.display=state.placed[key]?'':'none';}
    $('#supportEquipment').querySelectorAll('[data-support]').forEach(el=>el.style.display=state.supportPlaced[el.dataset.support]&&!supportEquipmentConsumed(el.dataset.support)?'':'none');
    $('#supportAnchor').classList.toggle('active',Boolean(state.selectedItem&&supportIds[state.selectedItem]&&!(state.selectedItem==='electrolyte'&&state.supportPlaced.electrolyte)));
    $('#electrolyteLiquid').setAttribute('opacity',state.electrolyte?'.92':state.rinseInCell?'.62':'0');$('#liquidSurface').setAttribute('opacity',state.electrolyte||state.rinseInCell?'1':'0');$('#solutionText').textContent=state.rinseInCell&&!state.electrolyte?'RINSE WATER':'ELECTROLYTE';$('#solutionText').setAttribute('opacity',state.electrolyte||state.rinseInCell?'1':'0');
    $('#cell').classList.toggle('scan-active',state.simulation==='running');$('#cell').classList.toggle('stirred',state.stirred);$('#working').classList.toggle('scan-active',state.simulation==='running');$('#working').classList.toggle('specimen-rinsed',state.specimenRinsed);
    $('#working').classList.toggle('detached',state.workingDetached);
    $('#supportEquipment').querySelector('[data-support="beaker"] path:nth-child(2)').setAttribute('fill-opacity',state.rinseWater?'.86':'0');
    $('#supportEquipment').querySelector('[data-support="cylinder"] path:nth-child(2)').setAttribute('fill-opacity',state.solutionMeasured?'.9':'0');
    if (!equipmentDrag || equipmentDrag.kind !== 'pipette') setSupportPosition('pipette',state.pipetteInCell?supportDragPositions.pipette.cell:supportDragPositions.pipette.rest);
    if (!equipmentDrag || equipmentDrag.kind !== 'rod') setSupportPosition('rod',state.rodInCell?supportDragPositions.rod.cell:supportDragPositions.rod.rest);
    $('#rodStir').classList.toggle('stirring',state.stirMotion);
    if (!equipmentDrag || equipmentDrag.kind !== 'thermometer') setSupportPosition('thermometer',state.thermometerInCell?supportDragPositions.thermometer.cell:supportDragPositions.thermometer.rest);
    $('#supportEquipment').querySelector('[data-support="thermometer"] text').textContent=state.temperatureChecked?'25 °C':'TEMP';
    $('#rinsingVisual').setAttribute('display',state.rinsePouring?'':'none');
    $('#rinseStream').setAttribute('d',state.rinseToCell?'M996 173 C930 230 840 270 750 310':'M1204 173 C1150 230 1070 175 996 173');
    $('#rinsingVisual text').setAttribute('x',state.rinseToCell?'750':'996');$('#rinsingVisual text').setAttribute('y',state.rinseToCell?'285':'150');
    $('#rinseStream').classList.toggle('rinsing-stream',state.rinsePouring);
    $('#stirSwirl').setAttribute('display',state.stirMotion?'':'none');
    const workingInventory = $('#inventoryList [data-item="working"] small');
    if (workingInventory) workingInventory.textContent=state.rinsing?'Rinsing…':state.specimenRinsed?'Rinsed successfully':'Mild steel · rinse required';
    if (!$('#scanBubbles')) {
      const bubbles = document.createElementNS('http://www.w3.org/2000/svg', 'g'); bubbles.id = 'scanBubbles'; bubbles.setAttribute('class', 'scan-bubbles');
      [[434,368,4],[476,386,5],[526,362,4],[570,390,3]].forEach(([cx,cy,r],i)=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);c.style.animationDelay=`${i*.22}s`;bubbles.append(c);});
      $('#cell').append(bubbles);
    }
    $('#scanBubbles').style.opacity=state.simulation==='running'&&state.electrolyte?'1':'0';
    if (!$('#specimenGlow')) { const glow=document.createElementNS('http://www.w3.org/2000/svg','rect');glow.id='specimenGlow';glow.setAttribute('x','445');glow.setAttribute('y','339');glow.setAttribute('width','26');glow.setAttribute('height','53');glow.setAttribute('rx','5');glow.setAttribute('fill','none');glow.setAttribute('stroke','#68d8c4');glow.setAttribute('stroke-width','3');$('#working').append(glow); }
    $('#specimenGlow').style.opacity=state.simulation==='running'||state.specimenRinsed||state.rinsing?'1':'0';
    document.querySelectorAll('.electrode-slot').forEach(el=>el.classList.toggle('active',state.selectedItem==='holder'?el.dataset.zone==='holderZone':Boolean(state.selectedItem&&el.dataset.zone===`slot${terminalFor[state.selectedItem]||''}`)));
    document.querySelectorAll('.electrode-hit-target').forEach(el=>el.classList.toggle('active',Boolean(state.selectedItem&&el.dataset.zone===`slot${terminalFor[state.selectedItem]||''}`)));
    document.querySelectorAll('.port-target').forEach(el=>{const port=el.dataset.port,key=Object.keys(terminalFor).find(k=>terminalFor[k]===port);el.classList.toggle('connected',state.connections[port]);el.classList.toggle('compatible',Boolean(state.selectedElectrode&&terminalFor[state.selectedElectrode]===port));el.classList.toggle('incompatible',Boolean(state.selectedElectrode&&terminalFor[state.selectedElectrode]!==port));});
    const connectedCount = Object.values(state.connections).filter(Boolean).length;
    const wiresInventory = $('#inventoryList [data-item="wires"]');
    wiresInventory.hidden = false;
    wiresInventory.querySelector('b').textContent = 'Connecting wires';
    wiresInventory.querySelector('small').textContent = `${connectedCount}/3 connected · select to connect`;
    $('#connectionProgress').hidden = !state.temperatureChecked;
    $('.workstation').classList.toggle('has-connection-progress', state.temperatureChecked);
    $('#connectionCount').textContent = `${connectedCount}/3 Connected`;
    for (const port of ['WE','RE','CE']) $(`#connection${port}`).textContent = state.connections[port] ? 'Connected' : 'Not connected';
    const terminalPoints = updateTerminalPositions();
    const nextWireKey = Object.keys(wireInfo).find(key => !state.connections[wireInfo[key].port]);
    for (const [key, info] of Object.entries(wireInfo)) {
      const connected = state.connections[info.port], wiringActive = state.wiringStarted && state.temperatureChecked;
      const path = $(info.path), handle = $(info.handle), end = terminalPoints[info.port];
      path.classList.toggle('visible', wiringActive && connected);
      if (!wireDrag || wireDrag.key !== key) path.setAttribute('d', `M${info.source[0]} ${info.source[1]} C${info.source[0]-105} ${info.source[1]+230} ${end[0]+135} ${end[1]+185} ${end[0]} ${end[1]}`);
      handle.classList.toggle('available', wiringActive && key === nextWireKey);
      handle.setAttribute('aria-disabled', String(!wiringActive || key !== nextWireKey));
      if (!wireDrag || wireDrag.key !== key) { handle.setAttribute('cx', info.rest[0]); handle.setAttribute('cy', info.rest[1]); }
    }
    $('#powerSwitch').classList.toggle('on',state.powered);$('#powerLed').classList.toggle('on',state.powered);$('#powerStatus').textContent=state.powered?'Potentiostat on':'Potentiostat off';
    const ready=setupReady();$('#startBtn').disabled=!(ready&&(state.simulation==='idle'||state.simulation==='complete'||state.simulation==='stopped'));
    if(state.simulation==='idle'||state.simulation==='stopped')$('#simulationMessage').textContent=nextSetupStep();
    $('#pauseBtn').disabled=!['running','paused'].includes(state.simulation);$('#pauseBtn').textContent=state.simulation==='paused'?'Resume':'Pause';$('#stopBtn').disabled=!['running','paused'].includes(state.simulation);
    $('#labStatus').textContent=state.simulation==='running'?'Simulation running':ready?'Setup ready':'Setup required';$('#labLed').classList.toggle('ready',ready);$('#labLed').classList.toggle('running',state.simulation==='running');
    updateCalculations();updateInstructor();
    paintReadings();drawChart();
  }
  function reset() {
    clearTimeout(state.stirTimer);clearTimeout(state.rinseTimer);clearTimeout(state.transferTimer);state.stirTimer=null;state.rinseTimer=null;state.transferTimer=null;state.stirMotion=false;equipmentDrag=null;if(wireDrag?.handle)wireDrag.handle.style.pointerEvents='';wireDrag=null;$('#wirePreview').classList.remove('visible');
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    $('#voiceStatus').textContent='Speech stopped.';
    clearInterval(state.timer);state.timer=null;state.selectedItem=null;state.selectedElectrode=null;
    Object.keys(state.placed).forEach(key=>state.placed[key]="potentiostat cell holder".split(" ").includes(key));state.supportPlaced={};Object.keys(state.connections).forEach(port=>state.connections[port]=false);
    state.electrolyte=false;state.rinseWater=false;state.rinsePouring=false;state.rinseToCell=false;state.rinseInCell=false;state.specimenRinsed=false;state.rinsing=false;state.workingDetached=false;state.solutionMeasured=false;state.pipetteInCell=false;state.stirred=false;state.rodInCell=false;state.temperatureChecked=false;state.thermometerInCell=false;state.powered=false;state.wiringStarted=false;state.simulation='idle';state.seconds=0;state.ecorr=state.icorr=state.rate=state.current=state.potential=null;state.points=[];
    $('#working').setAttribute('transform','');$('#working').style.opacity='';
    $('#simulationMessage').textContent='Prepare the specimen and electrolyte, place the electrodes, connect all ports, then power the instrument.';paint();window.scrollTo({top:0,behavior:'smooth'});toast('Experiment reset. Begin with specimen and electrolyte preparation.');
  }
  function onSceneClick(event) {
    if (suppressSceneClick) { suppressSceneClick = false; return; }
    const port=event.target.closest('[data-port]');if(port){toast(state.temperatureChecked?'Grab the matching free wire end and drag it to this terminal.':'Finish adding and stirring the NaCl solution, then check the temperature before connecting leads.');return;}
    if(event.target.closest('#powerSwitch')){if(!state.placed.potentiostat){invalid('Place the potentiostat before switching it on.');return;}if(['running','paused'].includes(state.simulation)){toast('Stop the scan before switching potentiostat power.','error');return;}if(!state.powered&&!readyForPower()){invalid('Complete every guided preparation and lead connection step before switching on.');return;}state.powered=!state.powered;paint();toast(`Potentiostat ${state.powered?'powered on':'powered off'}.`,'success');return;}
    const zoneTarget=event.target.closest('[data-zone]');
    const supportObject=event.target.closest('.support-object[data-support]');
    if (supportObject?.dataset.support==='beaker' && state.rinsePouring) { toast('Distilled water is pouring. Wait for the rinse water to settle.');return; }
    if (supportObject?.dataset.support==='beaker' && state.rinseWater && !state.specimenRinsed) {
      state.selectedItem=null;state.selectedElectrode=null;paint();
      toast('Beaker is filled. Drag it into the cell to pour rinse water.');return;
    }
    if (supportObject?.dataset.support==='water' && state.supportPlaced.water && !state.rinseWater && !state.rinseInCell && !state.rinsing && !state.rinsePouring && !state.specimenRinsed) { useSupportTool('water','beakerZone'); return; }
    if (supportObject?.dataset.support==='cylinder' && state.supportPlaced.cylinder && !state.solutionMeasured) { useSupportTool('cylinder','solutionZone'); return; }
    const usingObjectAsTarget=(state.selectedItem==='water'&&supportObject?.dataset.support==='beaker')||(state.selectedItem==='cylinder'&&supportObject?.dataset.support==='electrolyte');
    if(supportObject&&state.supportPlaced[supportObject.dataset.support]&&!usingObjectAsTarget){selectItem(supportObject.dataset.support);return;}
    if(zoneTarget&&state.selectedItem&&supportIds[state.selectedItem]&&useSupportTool(state.selectedItem,zoneTarget.dataset.zone))return;
    if(zoneTarget&&state.selectedItem){placeEquipment(state.selectedItem,zoneTarget.dataset.zone);return;}
    const electrode=event.target.closest('.electrode[data-component]');
    if(electrode){const key=electrode.id;state.selectedElectrode=key;state.selectedItem=key;paint();toast(`${labels[key][0]} selected. Drag its free wire end to the matching terminal.`);return;}
    const component=event.target.closest('[data-component]');if(component){const key=component.dataset.component;if(labels[key]){state.selectedItem=key;state.selectedElectrode=electrodeKeys.includes(key)?key:null;paint();toast(`${labels[key][0]} selected.`);}}
  }
  let wireDrag = null, suppressSceneClick = false;
  const wireInfo = {
    working: { port: 'WE', path: '#wireWE', handle: '#plugWE', source: [708, 120], rest: [708, 120] },
    reference: { port: 'RE', path: '#wireRE', handle: '#plugRE', source: [758, 120], rest: [758, 120] },
    counter: { port: 'CE', path: '#wireCE', handle: '#plugCE', source: [808, 120], rest: [808, 120] }
  };
  $('#sceneEquipment').append($('#potentiostat'), $('#cables'), $('#wirePlugs'));
  $('#assetPotentiostat').addEventListener('load', paint);
  const potentiostatTerminalViewPoints = { WE: [190, 340], RE: [360, 340], CE: [530, 340] };
  function potentiostatViewPointToClient(x, y) {
    const rect = $('#assetPotentiostat').getBoundingClientRect();
    const scale = Math.min(rect.width / 720, rect.height / 440);
    return { x: rect.left + (rect.width - 720 * scale) / 2 + x * scale, y: rect.top + (rect.height - 440 * scale) / 2 + y * scale, scale };
  }
  function updateTerminalPositions() {
    const scene = $('#sceneEquipment'), potentiostat = $('#potentiostat'), asset = $('#assetPotentiostat');
    const sceneInverse = scene.getScreenCTM().inverse(), potentiostatInverse = potentiostat.getScreenCTM().inverse();
    const result = {};
    for (const [port, [x, y]] of Object.entries(potentiostatTerminalViewPoints)) {
      const clientPoint = potentiostatViewPointToClient(x, y), screenPoint = $('#labScene').createSVGPoint();
      screenPoint.x = clientPoint.x; screenPoint.y = clientPoint.y;
      const scenePoint = screenPoint.matrixTransform(sceneInverse);
      const potPoint = screenPoint.matrixTransform(potentiostatInverse);
      result[port] = [scenePoint.x, scenePoint.y];
      const hit = $(`[data-port="${port}"] .port-hit`);
      hit.setAttribute('cx', potPoint.x); hit.setAttribute('cy', potPoint.y);
    }
    const potentiostatArtwork = asset.getBoundingClientRect();
    const artworkScale = Math.min(potentiostatArtwork.width / 720, potentiostatArtwork.height / 440);
    const artworkX = 45 + (potentiostatArtwork.width - 720 * artworkScale) / 2;
    const artworkY = 70 + (potentiostatArtwork.height - 440 * artworkScale) / 2;
    const powerX = artworkX + 500 * artworkScale, powerY = artworkY + 90 * artworkScale;
    const powerTarget = $('#powerSwitch');
    powerTarget.querySelector('circle').setAttribute('cx', powerX); powerTarget.querySelector('circle').setAttribute('cy', powerY);
    powerTarget.querySelector('text').setAttribute('x', powerX); powerTarget.querySelector('text').setAttribute('y', powerY + 4);
    return result;
  }
  const supportDragPositions = { beaker: { rest: [650, 164] }, pipette: { rest: [755, 385], cell: [400, 255] }, rod: { rest: [855, 385], cell: [430, 335] }, thermometer: { rest: [755, 292], cell: [420, 160] } };
  let equipmentDrag = null;
  const setSupportPosition = (key, position) => $('#supportEquipment').querySelector(`[data-support="${key}"]`).setAttribute('transform', `translate(${position[0]} ${position[1]})`);
  function inCellDrop(point) { return ((point.x - 750) / 142) ** 2 + ((point.y - 315) / 145) ** 2 <= 1; }
  function finishRinse() {
    clearTimeout(state.rinseTimer); state.rinseTimer = null;
    state.rinsing = false; state.rinseInCell = false; state.rinseToCell = false; state.specimenRinsed = true; state.workingDetached = false;
    $('#working').setAttribute('transform', ''); $('#working').style.opacity = '';
    paint(); toast('Working Electrode Successfully Rinsed.', 'success');
  }
  function svgPoint(event) {
    const svg = $('#labScene'), point = svg.createSVGPoint();
    point.x = event.clientX; point.y = event.clientY;
    return point.matrixTransform($('#sceneEquipment').getScreenCTM().inverse());
  }
  function updateWirePreview(point) {
    const path = $('#wirePreview'), [sx, sy] = wireDrag.start;
    path.setAttribute('d', `M${sx} ${sy} C${sx-105} ${sy+230} ${point.x+135} ${point.y+185} ${point.x} ${point.y}`);
    path.style.stroke = colours[wireDrag.key]; path.classList.add('visible');
    const info = wireInfo[wireDrag.key], handle = $(info.handle);
    handle.setAttribute('cx', point.x); handle.setAttribute('cy', point.y);
  }
  function portAtClientPoint(clientX, clientY) {
    for (const port of ['WE','RE','CE']) {
      const [x, y] = potentiostatTerminalViewPoints[port], center = potentiostatViewPointToClient(x, y);
      if (!center.scale) continue;
      const radius = 27 * center.scale;
      const dx = (clientX - center.x) / radius, dy = (clientY - center.y) / radius;
      if (dx * dx + dy * dy <= 1) return port;
    }
    return null;
  }
  $('#labScene').addEventListener('pointerdown', event => {
    if (event.button !== 0 || ['running','paused'].includes(state.simulation)) return;
    const supportObject = event.target.closest('.support-object[data-support]');
    const supportKey = supportObject?.dataset.support;
    if (supportKey === 'beaker' && state.supportPlaced.beaker && state.rinseWater && !state.specimenRinsed && !state.rinsePouring) {
      equipmentDrag = { kind: 'beaker-pour', element: supportObject, start: svgPoint(event), origin: supportDragPositions.beaker.rest, pointerId: event.pointerId, moved: false };
      supportObject.setPointerCapture(event.pointerId); event.preventDefault(); return;
    }
    if (supportObject && ['pipette','rod','thermometer'].includes(supportKey) && state.supportPlaced[supportKey] && (supportKey !== 'rod' || !state.stirred) && (supportKey !== 'thermometer' || !state.temperatureChecked) && (supportKey !== 'pipette' || !state.electrolyte)) {
      const start = svgPoint(event), transform = supportDragPositions[supportKey].rest;
      const element = supportObject;
      equipmentDrag = { kind: supportKey, element, start, origin: state[`${supportKey}InCell`] ? supportDragPositions[supportKey].cell : transform, pointerId: event.pointerId, moved: false };
      element.setPointerCapture(event.pointerId); event.preventDefault(); return;
    }
    const working = event.target.closest('#working.electrode');
    if (working && state.rinseWater && !state.specimenRinsed) {
      equipmentDrag = { kind: 'rinse-electrode', element: working, start: svgPoint(event), pointerId: event.pointerId, moved: false };
      state.workingDetached = true; working.setAttribute('transform', ''); working.style.opacity = '1';
      working.setPointerCapture(event.pointerId); paint(); event.preventDefault(); return;
    }
    const handle = event.target.closest('.wire-free-end[data-wire]');
    if (!handle || event.button !== 0) return;
    const key = handle.dataset.wire;
    if (!state.temperatureChecked || !state.wiringStarted || !state.placed[key] || state.connections[wireInfo[key].port]) return;
    wireDrag = { key, start: wireInfo[key].source, pointerId: event.pointerId, handle };
    handle.style.pointerEvents = 'none'; handle.setPointerCapture(event.pointerId);
    state.selectedElectrode = key; state.selectedItem = key;
    $('#wirePreview').classList.remove('visible');
  });
  $('#labScene').addEventListener('pointermove', event => {
    if (wireDrag && event.pointerId === wireDrag.pointerId) { updateWirePreview(svgPoint(event)); return; }
    if (!equipmentDrag || event.pointerId !== equipmentDrag.pointerId) return;
    const point = svgPoint(event), drag = equipmentDrag;
    if (Math.hypot(point.x - drag.start.x, point.y - drag.start.y) > 5) drag.moved = true;
    if (drag.kind === 'rinse-electrode') {
      const dx = point.x - drag.start.x, dy = point.y - drag.start.y;
      drag.element.setAttribute('transform', `translate(${dx} ${dy})`);
    } else {
      const dx = point.x - drag.start.x, dy = point.y - drag.start.y;
      setSupportPosition(drag.kind === 'beaker-pour' ? 'beaker' : drag.kind, [drag.origin[0] + dx, drag.origin[1] + dy]);
    }
  });
  $('#labScene').addEventListener('pointerup', event => {
    if (equipmentDrag && event.pointerId === equipmentDrag.pointerId) {
      const drag = equipmentDrag, point = svgPoint(event), hits = document.elementsFromPoint(event.clientX, event.clientY);
      equipmentDrag = null;
      if (!drag.moved) return;
      suppressSceneClick = true;
      if (drag.kind === 'beaker-pour') {
        setSupportPosition('beaker', supportDragPositions.beaker.rest);
        if (!inCellDrop(point)) { paint(); invalid('Drag the filled beaker into the electrochemical cell to pour the rinse water.'); return; }
        state.rinsePouring = true; state.rinseToCell = true; state.selectedItem = null; state.selectedElectrode = null; paint();
        toast('Pouring rinse water from the beaker into the electrochemical cell.');
        clearTimeout(state.rinseTimer); state.rinseTimer = setTimeout(() => {
          state.rinsePouring = false; state.rinseToCell = false; state.rinseWater = false; state.rinseInCell = true; state.rinsing = true; paint();
          toast('Rinse water is washing the mild steel working electrode in the cell.');
          state.rinseTimer = setTimeout(finishRinse, 1700);
        }, 1100);
        return;
      }
      if (drag.kind === 'rinse-electrode') {
        const overBeaker = hits.some(node => node.closest?.('[data-support="beaker"]'));
        if (!overBeaker || !state.rinseWater) {
          state.workingDetached = false; drag.element.setAttribute('transform', ''); drag.element.style.opacity = '';
          paint(); invalid('Move the Working Electrode over the beaker to rinse it.'); return;
        }
        drag.element.setAttribute('transform', 'translate(418 -141)');
        state.rinsing = true; state.selectedItem = null; state.selectedElectrode = null; paint();
        toast('Rinsing the mild steel Working Electrode…');
        clearTimeout(state.rinseTimer); state.rinseTimer = setTimeout(finishRinse, 1900); return;
      }
      const validCellDrop = inCellDrop(point);
      const validOrder = drag.kind === 'pipette' ? state.solutionMeasured && !state.electrolyte : drag.kind === 'rod' ? state.electrolyte && !state.stirred : state.electrolyte && state.stirred;
      if (!validCellDrop || !validOrder) {
        setSupportPosition(drag.kind, supportDragPositions[drag.kind].rest); paint();
        invalid(drag.kind === 'pipette' ? 'Measure the electrolyte first, then drag the Pipette into the cell.' : drag.kind === 'rod' ? 'Place the Glass Rod in the electrolyte after adding solution.' : 'Place the thermometer inside the cell after stirring the electrolyte.'); return;
      }
      setSupportPosition(drag.kind, supportDragPositions[drag.kind].cell); state.selectedItem = null; state.selectedElectrode = null;
      if (drag.kind === 'pipette') {
        state.pipetteInCell = true; state.electrolyte = true; paint(); toast('Sodium chloride solution transferred into the cell.', 'success');
        clearTimeout(state.transferTimer); state.transferTimer = setTimeout(() => { state.pipetteInCell = false; state.transferTimer = null; paint(); }, 1000);
      } else if (drag.kind === 'rod') {
        state.rodInCell = true; state.stirMotion = true; paint(); toast('Stirring the electrolyte.');
        clearTimeout(state.stirTimer); state.stirTimer = setTimeout(() => { state.stirMotion = false; state.stirred = true; state.rodInCell = false; state.stirTimer = null; paint(); toast('Stirring complete. The rod returned to its resting position.', 'success'); }, 2600);
      } else {
        state.thermometerInCell = true; state.temperatureChecked = true; paint(); toast('Cell temperature checked: 25 °C.', 'success');
      }
      return;
    }
    if (!wireDrag || event.pointerId !== wireDrag.pointerId) return;
    const drag = wireDrag, portName = portAtClientPoint(event.clientX, event.clientY);
    $('#wirePreview').classList.remove('visible'); wireDrag = null; drag.handle.style.pointerEvents = '';
    if (portName) {
      state.selectedItem = drag.key; state.selectedElectrode = drag.key;
      const requiredPort = wireInfo[drag.key].port;
      if (portName !== requiredPort) {
        const portColor = { WE: 'red', RE: 'blue', CE: 'green' }[portName];
        invalid(`Incorrect Connection! The ${wireColorNames[drag.key]} ${requiredPort} wire must connect to the ${portColor} ${portName} port.`, portName);
      } else portClick(portName);
      suppressSceneClick = true;
    } else { state.selectedItem = null; state.selectedElectrode = null; }
    paint();
  });
  $('#labScene').addEventListener('pointercancel', () => { if (wireDrag) wireDrag.handle.style.pointerEvents = ''; if (equipmentDrag?.kind === 'rinse-electrode') { equipmentDrag.element.setAttribute('transform', ''); equipmentDrag.element.style.opacity = ''; state.workingDetached = false; } else if (equipmentDrag?.kind) setSupportPosition(equipmentDrag.kind === 'beaker-pour' ? 'beaker' : equipmentDrag.kind, supportDragPositions[equipmentDrag.kind === 'beaker-pour' ? 'beaker' : equipmentDrag.kind].rest); wireDrag = null; equipmentDrag = null; $('#wirePreview').classList.remove('visible'); paint(); });
  let inventoryDrag = null, suppressInventoryClick = false;
  const electrodeHeads = { working: [458,120], reference: [508,120], counter: [558,120] };
  $('#inventoryList').addEventListener('pointerdown', event => {
    if (equipmentTourArmed || equipmentTourActive) { event.preventDefault(); return; }
    const button = event.target.closest('[data-item]'), key = button?.dataset.item;
    if (event.button !== 0 || !electrodeKeys.includes(key) || state.placed[key]) return;
    inventoryDrag = { key, button, pointerId: event.pointerId, origin: [event.clientX,event.clientY], moved: false };
    button.setPointerCapture(event.pointerId); state.selectedItem = key; state.selectedElectrode = key;
  });
  document.addEventListener('pointermove', event => {
    if (!inventoryDrag || event.pointerId !== inventoryDrag.pointerId) return;
    const drag = inventoryDrag;
    if (Math.hypot(event.clientX-drag.origin[0],event.clientY-drag.origin[1]) > 5) drag.moved = true;
    if (!drag.moved) return;
    const point = svgPoint(event), head = electrodeHeads[drag.key], electrode = $(`#${drag.key}`);
    electrode.style.display = ''; electrode.style.opacity = '.78'; electrode.setAttribute('transform',`translate(${point.x-250-head[0]} ${point.y-head[1]})`);
  });
  document.addEventListener('pointerup', event => {
    if (!inventoryDrag || event.pointerId !== inventoryDrag.pointerId) return;
    const drag = inventoryDrag; inventoryDrag = null; suppressInventoryClick = true; setTimeout(() => { suppressInventoryClick = false; }, 0);
    const electrode = $(`#${drag.key}`), zone = document.elementsFromPoint(event.clientX,event.clientY).map(node=>node.closest?.('.electrode-slot[data-zone]')).find(Boolean)?.dataset.zone;
    electrode.style.opacity = ''; electrode.setAttribute('transform','');
    if (drag.moved && zone) { state.selectedItem = drag.key; state.selectedElectrode = drag.key; placeEquipment(drag.key,zone); }
    else { electrode.style.display = 'none'; state.selectedItem = drag.key; state.selectedElectrode = drag.key; paint(); if (drag.moved) invalid(`Drop the ${labels[drag.key][0]} into its highlighted cell position.`); }
  });
  document.addEventListener('pointercancel', event => {
    if (!inventoryDrag || event.pointerId !== inventoryDrag.pointerId) return;
    const electrode = $(`#${inventoryDrag.key}`); inventoryDrag = null; electrode.style.display = 'none'; electrode.style.opacity = ''; electrode.setAttribute('transform',''); paint();
  });
  $('#inventoryList').addEventListener('click',event=>{if(suppressInventoryClick){suppressInventoryClick=false;return;}if(equipmentTourActive){event.preventDefault();return;}const item=event.target.closest('[data-item]');if(item)selectItem(item.dataset.item);});
  const equipmentTip = $('#equipmentTooltip'), equipmentTipName = $('#equipmentTooltipName'), equipmentTipDescription = $('#equipmentTooltipDescription'), equipmentTipNext = $('#equipmentTooltipNext');
  const equipmentTourWelcome = $('#equipmentTourWelcome');
  const seenEquipmentTips = new Set();
  try { JSON.parse(sessionStorage.getItem('electrochem-vlab-equipment-tips') || '[]').forEach(key => seenEquipmentTips.add(key)); } catch {}
  let currentEquipmentTipKey = null, equipmentTipTimer = null, equipmentTourArmed = false, equipmentTourActive = false, equipmentTourCards = [], equipmentTourIndex = -1;
  const equipmentTourIsDone = () => { try { return localStorage.getItem('electrochem-vlab-equipment-tour-done') === 'yes'; } catch { return false; } };
  const markEquipmentTourDone = () => { try { localStorage.setItem('electrochem-vlab-equipment-tour-done', 'yes'); } catch {} };
  function hideEquipmentTooltip() {
    if (equipmentTip.hidden) return;
    currentEquipmentTipKey = null; equipmentTip.classList.remove('visible'); clearTimeout(equipmentTipTimer);
    equipmentTipTimer = setTimeout(() => { equipmentTip.hidden = true; }, 170);
  }
  function placeEquipmentTooltip(card, key) {
    equipmentTip.hidden = false; equipmentTip.classList.remove('visible');
    equipmentTip.style.left = '-10000px'; equipmentTip.style.top = '0px';
    const cardBounds = card.getBoundingClientRect(), tipBounds = equipmentTip.getBoundingClientRect(), gap = 9, pad = 8;
    let left = cardBounds.left < window.innerWidth / 2 ? cardBounds.right + gap : cardBounds.left - tipBounds.width - gap;
    if (left + tipBounds.width > window.innerWidth - pad) left = cardBounds.left - tipBounds.width - gap;
    if (left < pad) left = Math.min(window.innerWidth - tipBounds.width - pad, cardBounds.right + gap);
    let top = cardBounds.top + (cardBounds.height - tipBounds.height) / 2;
    if (top + tipBounds.height > window.innerHeight - pad) top = window.innerHeight - tipBounds.height - pad;
    equipmentTip.style.left = `${Math.round(left)}px`; equipmentTip.style.top = `${Math.max(pad, Math.round(top))}px`;
    requestAnimationFrame(() => { if (currentEquipmentTipKey === key) equipmentTip.classList.add('visible'); });
  }
  function finishEquipmentTour() {
    equipmentTourActive = false; equipmentTourArmed = false;
    equipmentTourCards.forEach(card => card.classList.remove('equipment-tour-focus'));
    equipmentTourCards = []; equipmentTourIndex = -1; equipmentTip.classList.remove('is-tour'); equipmentTipNext.hidden = true;
    markEquipmentTourDone(); hideEquipmentTooltip();
  }
  function showEquipmentTourStep() {
    const card = equipmentTourCards[equipmentTourIndex], info = card && equipmentDescriptions[card.dataset.item];
    if (!card || !info) { finishEquipmentTour(); return; }
    equipmentTourCards.forEach(item => item.classList.toggle('equipment-tour-focus', item === card));
    card.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    seenEquipmentTips.add(card.dataset.item);
    try { sessionStorage.setItem('electrochem-vlab-equipment-tips', JSON.stringify([...seenEquipmentTips])); } catch {}
    currentEquipmentTipKey = card.dataset.item; equipmentTip.classList.add('is-tour');
    equipmentTip.setAttribute('role', 'dialog');
    equipmentTipName.textContent = info.name; equipmentTipDescription.textContent = info.description;
    equipmentTipNext.hidden = false;
    equipmentTipNext.textContent = equipmentTourIndex === equipmentTourCards.length - 1 ? 'Finish' : 'Next';
    placeEquipmentTooltip(card, card.dataset.item);
  }
  function startEquipmentTourFrom(card) {
    const visibleCards = [...document.querySelectorAll('#inventoryList .inventory-item[data-item]')]
      .filter(item => !item.hidden && getComputedStyle(item).display !== 'none' && equipmentDescriptions[item.dataset.item]);
    const first = visibleCards.indexOf(card);
    if (first < 0) return;
    equipmentTourCards = [...visibleCards.slice(first), ...visibleCards.slice(0, first)];
    equipmentTourIndex = 0; equipmentTourArmed = false; equipmentTourActive = true;
    showEquipmentTourStep();
  }
  function showEquipmentTooltip(card) {
    if (equipmentTourActive) return;
    if (equipmentTourArmed) { startEquipmentTourFrom(card); return; }
    const key = card.dataset.item, info = equipmentDescriptions[key];
    if (!info) return;
    if (seenEquipmentTips.has(key)) { if (currentEquipmentTipKey !== key) hideEquipmentTooltip(); return; }
    seenEquipmentTips.add(key); currentEquipmentTipKey = key;
    try { sessionStorage.setItem('electrochem-vlab-equipment-tips', JSON.stringify([...seenEquipmentTips])); } catch {}
    equipmentTipName.textContent = info.name; equipmentTipDescription.textContent = info.description;
    equipmentTipNext.hidden = true; equipmentTip.classList.remove('is-tour'); equipmentTip.setAttribute('role', 'tooltip');
    clearTimeout(equipmentTipTimer); placeEquipmentTooltip(card, key);
  }
  equipmentTipNext.addEventListener('click', () => {
    equipmentTourCards[equipmentTourIndex]?.classList.remove('equipment-tour-focus');
    if (equipmentTourIndex >= equipmentTourCards.length - 1) finishEquipmentTour();
    else { equipmentTourIndex += 1; showEquipmentTourStep(); }
  });
  $('#equipmentTourContinue').addEventListener('click', () => { equipmentTourWelcome.close(); equipmentTourArmed = true; });
  $('#equipmentTourSkip').addEventListener('click', () => { equipmentTourWelcome.close(); equipmentTourArmed = false; markEquipmentTourDone(); });
  function maybeShowEquipmentTourWelcome() {
    if (!equipmentTourIsDone() && !equipmentTourWelcome.open) equipmentTourWelcome.showModal();
  }
  document.querySelectorAll('#inventoryList .inventory-item[data-item]').forEach(card => {
    card.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') showEquipmentTooltip(card); });
    card.addEventListener('pointerleave', event => { if (event.pointerType !== 'touch' && !equipmentTourActive) hideEquipmentTooltip(); });
    card.addEventListener('pointerdown', event => { if (event.pointerType === 'touch') showEquipmentTooltip(card); });
    card.addEventListener('focus', () => showEquipmentTooltip(card));
    card.addEventListener('blur', () => { if (!equipmentTourActive) hideEquipmentTooltip(); });
  });
  document.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' && !event.target.closest?.('#inventoryList .inventory-item') && !event.target.closest?.('#equipmentTooltip')) {
      if (equipmentTourActive) finishEquipmentTour(); else hideEquipmentTooltip();
    }
  });
  document.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' && event.buttons && currentEquipmentTipKey) {
      if (equipmentTourActive) finishEquipmentTour(); else hideEquipmentTooltip();
    }
  });
  $('#labScene').addEventListener('click',onSceneClick);
  $('#startBtn').addEventListener('click',startSimulation);
  $('#completionClose').addEventListener('click',()=>$('#experimentCompleteDialog').close());
  $('#pauseBtn').addEventListener('click',()=>{if(state.simulation==='running'){state.simulation='paused';$('#simulationMessage').textContent='Scan paused.';}else if(state.simulation==='paused'){state.simulation='running';$('#simulationMessage').textContent='Scan resumed.';}paint();});
  $('#stopBtn').addEventListener('click',()=>{if(state.timer)clearInterval(state.timer);state.timer=null;state.simulation='stopped';$('#simulationMessage').textContent='Scan stopped. Start again when ready.';paint();});
  $('#voicePlay').addEventListener('click',()=>{if('speechSynthesis' in window&&window.speechSynthesis.paused){window.speechSynthesis.resume();$('#voiceStatus').textContent='Speaking';}else readInstruction();});
  $('#voicePause').addEventListener('click',()=>{if(!('speechSynthesis' in window)){ $('#voiceStatus').textContent='Speech playback is unavailable in this browser.';return;}if(window.speechSynthesis.speaking&&!window.speechSynthesis.paused)window.speechSynthesis.pause();else $('#voiceStatus').textContent='No instruction is currently speaking.';});
  $('#voiceReplay').addEventListener('click',readInstruction);
  $('#voiceStop').addEventListener('click',()=>{speechRequestId++;if('speechSynthesis' in window)window.speechSynthesis.cancel();$('#voiceStatus').textContent='Stopped';});
  $('#voiceLanguage').addEventListener('change',()=>{sessionStorage.setItem('electrochem-vlab-language',$('#voiceLanguage').value);speechRequestId++;if('speechSynthesis' in window)window.speechSynthesis.cancel();lastVoiceInstruction='';updateInstructor();});
  $('#ewForm').addEventListener('submit',event=>{event.preventDefault();const correct=checkStudentAnswer('#ewAnswer','#ewFeedback',()=>Number($('#atomicWeight').value)/Number($('#valency').value));$('#ewResult').textContent=correct?`Equivalent weight: ${(Number($('#atomicWeight').value)/Number($('#valency').value)).toFixed(4)} g/equiv`:'';});
  $('#rateForm').addEventListener('submit',event=>{event.preventDefault();if(state.simulation!=='complete'){ $('#calcStatus').textContent='Complete the polarization scan first.'; return; }checkStudentAnswer('#rateAnswer','#rateFeedback',()=>.00327*state.icorr*Number($('#rateEW').value)/Number($('#density').value),'#obsRate');});
  $('#resetBtn').addEventListener('click',reset);$('#helpBtn')?.addEventListener('click',()=>$('#helpDialog').showModal());
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){state.selectedItem=null;state.selectedElectrode=null;paint();}});
  document.querySelectorAll('[data-language-choice]').forEach(button=>button.addEventListener('click',()=>{
    $('#voiceLanguage').value=button.dataset.languageChoice;
    $('#autoRead').checked=true;
    sessionStorage.setItem('electrochem-vlab-language',button.dataset.languageChoice);
    document.body.classList.add('lab-open');
    lastVoiceInstruction='';
    paint();
    maybeShowEquipmentTourWelcome();
  }));
  const savedLanguage=sessionStorage.getItem('electrochem-vlab-language');
  if(savedLanguage==='en'||savedLanguage==='hi'){ $('#voiceLanguage').value=savedLanguage;$('#autoRead').checked=true;document.body.classList.add('lab-open');if(!equipmentTourIsDone())setTimeout(maybeShowEquipmentTourWelcome,0); }
  else { $('#autoRead').checked=false; }
  window.addEventListener('pagehide',()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();});
  window.addEventListener('resize',paint);window.addEventListener('scroll',updateInstructor,true);paint();
})();
