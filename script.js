(() => {
  const $ = (selector) => document.querySelector(selector);
  const electrodeKeys = ['working', 'reference', 'counter'];
  const terminalFor = { working: 'WE', reference: 'RE', counter: 'CE' };
  const colours = { working: '#2d9664', reference: '#d7e1e5', counter: '#c95661' };
  const labels = {
    potentiostat: ['Potentiostat', 'Controls working-electrode potential and measures cell current.'],
    cell: ['Electrochemical cell', 'One transparent cell holds electrolyte and the three electrodes.'],
    holder: ['Electrode holder', 'Keeps the three electrodes aligned and separated in the shared cell.'],
    working: ['Working electrode · mild steel', 'The metal specimen whose corrosion response is simulated.'],
    reference: ['Reference electrode · Ag/AgCl', 'Provides the stable reference potential. Its tip sits close to WE without touching.'],
    counter: ['Counter electrode · platinum mesh', 'Carries balancing current and completes the electrochemical circuit.'],
    wires: ['Connecting wires', 'Select an electrode, then click its matching potentiostat port to establish a lead.'],
    beaker: ['Beaker', 'Collects distilled rinse water for preparing the mild steel specimen.'], cylinder: ['Measuring cylinder', 'Measures the selected electrolyte volume before transfer.'], water: ['Distilled water bottle', 'Dispenses rinse water into the beaker before specimen preparation.'],
    electrolyte: ['Electrolyte container', 'Supplies the selected electrolyte to the measuring cylinder.'], pipette: ['Pipette', 'Transfers the measured electrolyte from the cylinder into the cell.'], rod: ['Glass rod', 'Mixes the electrolyte in the cell after transfer.'], thermometer: ['Thermometer', 'Checks the electrolyte temperature in the cell.']
  };
  const speechLanguages = { en: 'en-US', hi: 'hi-IN', hinglish: 'hi-IN', bn: 'bn-IN', ta: 'ta-IN', te: 'te-IN', mr: 'mr-IN' };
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
    placed: { potentiostat: false, cell: false, holder: false, working: false, reference: false, counter: false },
    supportPlaced: {}, connections: { WE: false, RE: false, CE: false },
    electrolyte: false, rinseWater: false, specimenRinsed: false, solutionMeasured: false, stirred: false, temperatureChecked: false,
    powered: false, simulation: 'idle', seconds: 0, timer: null, stirMotion: false, stirTimer: null,
    ecorr: null, icorr: null, rate: null, current: null, potential: null, points: []
  };
  let chartSize = { width: 300, height: 72 };

  function toast(text, kind = 'info') {
    const box = $('#sceneToast'); box.textContent = text; box.dataset.kind = kind; box.classList.add('visible');
    clearTimeout(toast.timer); toast.timer = setTimeout(() => box.classList.remove('visible'), 2600);
  }
  function selectItem(key) {
    if (state.simulation === 'running' || state.simulation === 'paused') return;
    state.selectedItem = state.selectedItem === key ? null : key;
    state.selectedElectrode = electrodeKeys.includes(state.selectedItem) ? state.selectedItem : null;
    paint();
    if (!state.selectedItem) { toast('Selection cleared.'); return; }
    const [name] = labels[key] || ['Equipment', ''];
    if (electrodeKeys.includes(key) && state.placed[key]) toast(`${name} selected. Compatible potentiostat port highlighted.`);
    else if (key === 'electrolyte' && state.supportPlaced.electrolyte) toast('Electrolyte source selected. Use the measuring cylinder to measure it first.');
    else if (key === 'wires') {
      const connected = Object.values(state.connections).filter(Boolean).length;
      toast(connected === 3 ? 'All three leads are connected. Next, add electrolyte to the cell.' : `${connected} of 3 leads connected. Select an electrode, then click its matching terminal.`);
    }
    else if (supportIds[key] && state.supportPlaced[key]) {
      const next = { water: 'Click the beaker to dispense distilled rinse water.', beaker: 'Click the mild steel working electrode to rinse the specimen.', cylinder: 'Click the electrolyte container to measure a volume.', pipette: 'Click the cell to transfer the measured electrolyte.', rod: 'Click inside the cell to stir the electrolyte.', thermometer: 'Click inside the cell to check its temperature.' };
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
      { done: state.rinseWater, item: 'water', zone: 'beakerZone', instruction: 'Select Distilled water and click the beaker.' },
      { done: state.specimenRinsed, item: 'beaker', zone: 'specimenZone', instruction: 'Select Beaker and click the mild steel working electrode.' },
      { done: state.solutionMeasured, item: 'cylinder', zone: 'solutionZone', instruction: 'Select Measuring cylinder and click the electrolyte container.' },
      { done: state.electrolyte, item: 'pipette', zone: 'cellZone', instruction: 'Select Pipette and click the cell.' },
      { done: state.stirred, item: 'rod', zone: 'cellZone', instruction: 'Select Glass rod and click the cell.' },
      { done: state.temperatureChecked, item: 'thermometer', zone: 'cellZone', instruction: 'Select Thermometer and click the cell.' }
    ];
    const nextAction = actions.find(action => !action.done);
    if (!nextAction) { invalid('Solution preparation is complete. Continue with electrode connections.'); return true; }
    if (item !== nextAction.item || zone !== nextAction.zone) { invalid(`Complete this step first: ${nextAction.instruction}`); return true; }
    if ((zone === 'cellZone' || zone === 'specimenZone') && !state.placed.cell) { invalid('Place the electrochemical cell first.'); return true; }
    const finish = (message, nextItem = null) => { state.selectedItem = nextItem; paint(); toast(message, 'success'); };
    if (item === 'water' && zone === 'beakerZone') {
      if (!state.supportPlaced.beaker) { invalid('Place the beaker first, then select distilled water and click the beaker.'); return true; }
      state.rinseWater = true; finish('Distilled rinse water added to the beaker. Click the mild steel specimen to rinse the coupon.', 'beaker'); return true;
    }
    if (item === 'beaker' && zone === 'specimenZone') {
      if (!state.rinseWater) { invalid('First select Distilled water and click the beaker to prepare rinse water.'); return true; }
      state.specimenRinsed = true; finish('Mild steel specimen rinsed.'); return true;
    }
    if (item === 'cylinder' && zone === 'solutionZone') {
      if (!state.supportPlaced.electrolyte) { invalid('Place the electrolyte container first.'); return true; }
      state.solutionMeasured = true; finish('Electrolyte measured in the cylinder. Select Pipette and click the cell to transfer it.'); return true;
    }
    if (item === 'pipette' && zone === 'cellZone') {
      if (!state.solutionMeasured) { invalid('Measure the electrolyte first: select Measuring cylinder, then click the electrolyte container.'); return true; }
      state.electrolyte = true; finish(`${$('#solutionType').selectedOptions[0].text} transferred into the cell.`); return true;
    }
    if (item === 'rod' && zone === 'cellZone') {
      if (!state.electrolyte) { invalid('Transfer electrolyte into the cell with the pipette before stirring.'); return true; }
      state.stirred = true; state.stirMotion = true; clearTimeout(state.stirTimer);
      state.stirTimer = setTimeout(() => { state.stirMotion = false; state.stirTimer = null; paint(); }, 2400);
      finish('Stirring the electrolyte in the cell.'); return true;
    }
    if (item === 'thermometer' && zone === 'cellZone') {
      if (!state.electrolyte) { invalid('Add electrolyte to the cell before measuring its temperature.'); return true; }
      state.temperatureChecked = true; finish('Cell temperature checked: 25 °C (simulated lab condition).'); return true;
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
    if (port !== requiredPort) { invalid(`Connection rejected. ${labels[key][0]} must connect to ${requiredPort}.`, port); return; }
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
    if (!state.placed.potentiostat) return 'Place the potentiostat in its highlighted bay.';
    if (!state.placed.cell) return 'Place the electrochemical cell in the centre of the bench.';
    if (!state.placed.holder) return 'Place the electrode holder on the cell rim.';
    if (electrodeKeys.some(key => !state.placed[key])) return 'Place the working, reference, and counter electrodes in their matching holder slots.';
    for (const key of ['beaker','water','cylinder','electrolyte','pipette','rod','thermometer']) if (!state.supportPlaced[key]) return `Place the ${labels[key][0].toLowerCase()} in the support area.`;
    if (!state.rinseWater) return 'Select Distilled water, then click the beaker.';
    if (!state.specimenRinsed) return 'Select Beaker, then click the mild steel working electrode.';
    if (!state.solutionMeasured) return 'Select Measuring cylinder, then click the electrolyte container.';
    if (!state.electrolyte) return 'Select Pipette, then click the cell to transfer solution.';
    if (!state.stirred) return 'Select Glass rod, then click the cell to stir.';
    if (!state.temperatureChecked) return 'Select Thermometer, then click the cell to check temperature.';
    if (!Object.values(state.connections).every(Boolean)) return 'Connect WE, RE, and CE to their matching potentiostat ports.';
    if (!state.powered) return 'Turn on the potentiostat.';
    return 'Setup ready. Start the scan.';
  }
  function calculateModel() {
    const concentration = [0.1, 0.5, 1.0, 2.0][Number($('#concentration').value)];
    const acid = $('#solutionType').value === 'HCl';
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
      if (state.seconds >= 12) { state.simulation = 'complete'; clearInterval(state.timer); state.timer = null; $('#simulationMessage').textContent = 'Scan complete · simulated educational result'; paint(); }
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
    if (['running','paused'].includes(state.simulation)) return { title: 'Scan in progress', instruction: 'Watch the potentiostat display and live response below.', target: null };
    const equipmentStep = (key, title, instruction, targetSelector) => {
      if (state.placed[key]) return null;
      const selected = state.selectedItem === key;
      return { title, instruction: selected ? instruction : `Select ${labels[key][0]} in Inventory.`, target: selected ? targetSelector : `#inventoryList [data-item="${key}"]` };
    };
    let step = equipmentStep('potentiostat','Place the potentiostat','Click its highlighted bay on the bench.','#potAnchor');
    if (step) return step;
    step = equipmentStep('cell','Place the electrochemical cell','Click the highlighted centre position.','#cellAnchor');
    if (step) return step;
    step = equipmentStep('holder','Place the electrode holder','Click the highlighted holder seat on the cell.','.electrode-slot[data-zone="holderZone"]');
    if (step) return step;
    const nextElectrode = electrodeKeys.find(key => !state.placed[key]);
    if (nextElectrode) {
      const selected = state.selectedItem === nextElectrode;
      const port = terminalFor[nextElectrode];
      return { title: `Place the ${labels[nextElectrode][0]}`, instruction: selected ? `Click the highlighted ${port} slot on the holder.` : `Select ${labels[nextElectrode][0]} in Inventory.`, target: selected ? `.electrode-slot[data-zone="slot${port}"]` : `#inventoryList [data-item="${nextElectrode}"]` };
    }
    const supportOrder = ['beaker','water','cylinder','electrolyte','pipette','rod','thermometer'];
    const nextSupport = supportOrder.find(key => !state.supportPlaced[key]);
    if (nextSupport) {
      const selected = state.selectedItem === nextSupport;
      return { title: `Place the ${labels[nextSupport][0]}`, instruction: selected ? 'Click inside the highlighted support equipment area.' : `Select ${labels[nextSupport][0]} in Inventory.`, target: selected ? '#supportAnchor' : `#inventoryList [data-item="${nextSupport}"]` };
    }
    const actions = [
      { done: state.rinseWater, item: 'water', title: 'Prepare rinse water', instruction: 'Click the beaker to dispense distilled water.', target: '[data-support="beaker"]' },
      { done: state.specimenRinsed, item: 'beaker', title: 'Rinse the steel specimen', instruction: 'Click the mild steel working electrode.', target: '#working' },
      { done: state.solutionMeasured, item: 'cylinder', title: 'Measure electrolyte', instruction: 'Click the electrolyte container.', target: '[data-support="electrolyte"]' },
      { done: state.electrolyte, item: 'pipette', title: 'Transfer electrolyte', instruction: 'Click inside the electrochemical cell.', target: '#cellTouch' },
      { done: state.stirred, item: 'rod', title: 'Stir the solution', instruction: 'Click inside the electrochemical cell.', target: '#cellTouch' },
      { done: state.temperatureChecked, item: 'thermometer', title: 'Check solution temperature', instruction: 'Click inside the electrochemical cell.', target: '#cellTouch' }
    ];
    const action = actions.find(value => !value.done);
    if (action) {
      const selected = state.selectedItem === action.item;
      return { title: action.title, instruction: selected ? action.instruction : `Click the ${labels[action.item][0]} in the support equipment area.`, target: selected ? action.target : `#supportEquipment [data-support="${action.item}"]` };
    }
    const connection = Object.entries(terminalFor).find(([key,port]) => !state.connections[port]);
    if (connection) {
      const [key,port] = connection;
      const selected = state.selectedItem === key && state.selectedElectrode === key;
      return { title: `Connect the ${labels[key][0]}`, instruction: selected ? `Click the matching ${port} terminal on the potentiostat.` : `Select ${labels[key][0]} in Inventory.`, target: selected ? `#potentiostat [data-port="${port}"]` : `#inventoryList [data-item="${key}"]` };
    }
    if (!state.powered) return { title: 'Switch on the potentiostat', instruction: 'Click the potentiostat power switch.', target: '#powerSwitch' };
    return { title: 'Preparation complete', instruction: 'All required steps are done. Click Start to begin the scan.', target: null };
  }
  let guideTarget = null, lastVoiceInstruction = '';
  function instructionText(text, language) {
    if (language === 'en') return text;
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
  function readInstruction() {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) { $('#voiceStatus').textContent = 'Speech playback is unavailable in this browser.'; return; }
    const language = $('#voiceLanguage').value, text = instructionText($('#guideInstruction').textContent, language);
    if (!text) { $('#voiceStatus').textContent = 'A translation for this instruction is unavailable.'; return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text), code = speechLanguages[language];
    utterance.lang = code;
    const voices = window.speechSynthesis.getVoices(), voice = voices.find(item => item.lang.toLowerCase() === code.toLowerCase()) || voices.find(item => item.lang.toLowerCase().startsWith(code.slice(0,2)));
    if (voice) utterance.voice = voice;
    $('#voiceStatus').textContent = voice ? `Reading in ${$('#voiceLanguage').selectedOptions[0].text}.` : `Reading with the browser voice; no ${$('#voiceLanguage').selectedOptions[0].text} voice is installed.`;
    utterance.onend = () => { $('#voiceStatus').textContent = 'Instruction finished.'; };
    utterance.onerror = event => { if (event.error !== 'canceled' && event.error !== 'interrupted') $('#voiceStatus').textContent = 'Speech playback could not start.'; };
    window.speechSynthesis.speak(utterance);
  }
  function updateInstructor() {
    const step = getInstructorStep();
    $('#guideTitle').textContent = step.title;
    $('#guideInstruction').textContent = step.instruction;
    const voiceStep = `${step.title}\n${step.instruction}`;
    if (voiceStep !== lastVoiceInstruction) {
      lastVoiceInstruction = voiceStep;
      if ($('#autoRead').checked) readInstruction();
    }
    const target = step.target ? $(step.target) : null;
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
      arrow.style.left = `${tx - ux * 26.5 - 26.5}px`;
      arrow.style.top = `${ty - uy * 26.5 - 10}px`;
      arrow.style.transform = `rotate(${Math.atan2(dy,dx)}rad)`;
      arrow.classList.add('visible');
    } else $('#guideArrow').classList.remove('visible');
    guideTarget = target;
  }
  function setDescription(key) {
    const d=labels[key]; if(!d)return;
    $('#selectedName').textContent=d[0];$('#selectedDescription').textContent=d[1];
    $('#selectionTag').textContent=state.placed[key]||state.supportPlaced[key]?'PLACED':'SELECTED';
  }
  function paint() {
    $('.workstation').classList.toggle('has-started', state.simulation !== 'idle');
    document.querySelectorAll('.inventory-item').forEach(button=>{
      const key=button.dataset.item,connectedCount=Object.values(state.connections).filter(Boolean).length,placed=state.placed[key]||state.supportPlaced[key]||(key==='wires'&&connectedCount===3);
      button.classList.toggle('selected',state.selectedItem===key);button.classList.toggle('placed',Boolean(placed));
      button.setAttribute('aria-pressed',String(state.selectedItem===key));
      button.title=labels[key]?.[0]||key;
      button.setAttribute('aria-label',labels[key]?.[0]||key);
      button.querySelector('small').textContent=key==='wires'?`${connectedCount} / 3 leads connected`:placed?'Placed on bench':(electrodeKeys.includes(key)?'Select, then place in cell':(key==='potentiostat'?'Place on instrument bay':key==='cell'?'Place at centre anchor':key==='holder'?'Seat on cell rim':key==='electrolyte'?'Place, then click cell':'Select to place on bench'));
    });
    for(const [id,key] of [['potentiostat','potentiostat'],['cell','cell'],['holder','holder'],['working','working'],['reference','reference'],['counter','counter']]){$(`#${id}`).style.display=state.placed[key]?'':'none';}
    $('#supportEquipment').querySelectorAll('[data-support]').forEach(el=>el.style.display=state.supportPlaced[el.dataset.support]?'':'none');
    $('#potAnchor').classList.toggle('active',state.selectedItem==='potentiostat');$('#cellAnchor').classList.toggle('active',state.selectedItem==='cell');$('#cellTouch').classList.toggle('active',state.selectedItem==='electrolyte'&&state.supportPlaced.electrolyte);$('#supportAnchor').classList.toggle('active',Boolean(state.selectedItem&&supportIds[state.selectedItem]&&!(state.selectedItem==='electrolyte'&&state.supportPlaced.electrolyte)));
    $('#electrolyteLiquid').setAttribute('opacity',state.electrolyte?'.92':'0');$('#liquidSurface').setAttribute('opacity',state.electrolyte?'1':'0');$('#solutionText').setAttribute('opacity',state.electrolyte?'1':'0');
    $('#cell').classList.toggle('scan-active',state.simulation==='running');$('#cell').classList.toggle('stirred',state.stirred);$('#working').classList.toggle('scan-active',state.simulation==='running');$('#working').classList.toggle('specimen-rinsed',state.specimenRinsed);
    $('#supportEquipment').querySelector('[data-support="beaker"] path:nth-child(2)').setAttribute('fill-opacity',state.rinseWater?'.86':'0');
    $('#supportEquipment').querySelector('[data-support="cylinder"] path:nth-child(2)').setAttribute('fill-opacity',state.solutionMeasured?'.9':'0');
    $('#supportEquipment').querySelector('[data-support="pipette"]').setAttribute('transform',state.electrolyte?'translate(300 265)':'translate(755 438)');
    $('#supportEquipment').querySelector('[data-support="rod"]').setAttribute('transform',state.stirred?'translate(300 335)':'translate(855 438)');
    $('#rodStir').classList.toggle('stirring',state.stirMotion);
    $('#supportEquipment').querySelector('[data-support="thermometer"]').setAttribute('transform',state.temperatureChecked?'translate(300 275)':'translate(755 292)');
    $('#supportEquipment').querySelector('[data-support="thermometer"] text').textContent=state.temperatureChecked?'25 °C':'TEMP';
    $('#cellTouch').classList.toggle('active',Boolean(state.selectedItem&&['electrolyte','pipette','rod','thermometer'].includes(state.selectedItem)&&state.supportPlaced.electrolyte));
    if (!$('#scanBubbles')) {
      const bubbles = document.createElementNS('http://www.w3.org/2000/svg', 'g'); bubbles.id = 'scanBubbles'; bubbles.setAttribute('class', 'scan-bubbles');
      [[434,368,4],[476,386,5],[526,362,4],[570,390,3]].forEach(([cx,cy,r],i)=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);c.style.animationDelay=`${i*.22}s`;bubbles.append(c);});
      $('#cell').append(bubbles);
    }
    $('#scanBubbles').style.opacity=state.simulation==='running'&&state.electrolyte?'1':'0';
    if (!$('#specimenGlow')) { const glow=document.createElementNS('http://www.w3.org/2000/svg','rect');glow.id='specimenGlow';glow.setAttribute('x','445');glow.setAttribute('y','339');glow.setAttribute('width','26');glow.setAttribute('height','53');glow.setAttribute('rx','5');glow.setAttribute('fill','none');glow.setAttribute('stroke','#68d8c4');glow.setAttribute('stroke-width','3');$('#working').append(glow); }
    $('#specimenGlow').style.opacity=state.simulation==='running'||state.specimenRinsed?'1':'0';
    document.querySelectorAll('.electrode-slot').forEach(el=>el.classList.toggle('active',state.selectedItem==='holder'?el.dataset.zone==='holderZone':Boolean(state.selectedItem&&el.dataset.zone===`slot${terminalFor[state.selectedItem]||''}`)));
    document.querySelectorAll('.electrode-hit-target').forEach(el=>el.classList.toggle('active',Boolean(state.selectedItem&&el.dataset.zone===`slot${terminalFor[state.selectedItem]||''}`)));
    document.querySelectorAll('.port-target').forEach(el=>{const port=el.dataset.port,key=Object.keys(terminalFor).find(k=>terminalFor[k]===port);el.classList.toggle('connected',state.connections[port]);el.classList.toggle('compatible',Boolean(state.selectedElectrode&&terminalFor[state.selectedElectrode]===port));el.classList.toggle('incompatible',Boolean(state.selectedElectrode&&terminalFor[state.selectedElectrode]!==port));});
    $('#wireWE').classList.toggle('visible',state.connections.WE);$('#wireRE').classList.toggle('visible',state.connections.RE);$('#wireCE').classList.toggle('visible',state.connections.CE);
    $('#plugWE').classList.toggle('connected',state.connections.WE);$('#plugRE').classList.toggle('connected',state.connections.RE);$('#plugCE').classList.toggle('connected',state.connections.CE);
    $('#powerSwitch').classList.toggle('on',state.powered);$('#powerLed').classList.toggle('on',state.powered);$('#powerStatus').textContent=state.powered?'Potentiostat on':'Potentiostat off';$('#powerReadout').textContent=state.powered?'On':'Off';
    $('#potStatus').textContent=state.placed.potentiostat?'Placed':'Not placed';$('#cellStatus').textContent=state.placed.cell?(state.specimenRinsed?'Specimen rinsed':'Specimen prep needed'):'Not placed';$('#electrodeStatus').textContent=`${electrodeKeys.filter(k=>state.placed[k]).length} / 3 placed`;$('#electrolyteStatus').textContent=state.electrolyte?(state.temperatureChecked?'Mixed · 25 °C checked':state.stirred?'Added · stir complete':$('#solutionType').value+' added'):'Not added';
    $('#statusWE').textContent=state.connections.WE?'Connected':'Open';$('#statusRE').textContent=state.connections.RE?'Connected':'Open';$('#statusCE').textContent=state.connections.CE?'Connected':'Open';
    const ready=setupReady();$('#startBtn').disabled=!(ready&&(state.simulation==='idle'||state.simulation==='complete'||state.simulation==='stopped'));
    if(state.simulation==='idle'||state.simulation==='stopped')$('#simulationMessage').textContent=nextSetupStep();
    $('#pauseBtn').disabled=!['running','paused'].includes(state.simulation);$('#pauseBtn').textContent=state.simulation==='paused'?'Resume':'Pause';$('#stopBtn').disabled=!['running','paused'].includes(state.simulation);
    $('#labStatus').textContent=state.simulation==='running'?'Simulation running':ready?'Setup ready':'Setup required';$('#labLed').classList.toggle('ready',ready);$('#labLed').classList.toggle('running',state.simulation==='running');
    if(state.selectedItem)setDescription(state.selectedItem);else if(state.selectedElectrode)setDescription(state.selectedElectrode);else{$('#selectedName').textContent='Workstation status';$('#selectedDescription').textContent='Select equipment from the inventory or bench to inspect its role and status.';$('#selectionTag').textContent=ready?'READY':'SETUP';}
    updateCalculations();updateInstructor();
    paintReadings();drawChart();
  }
  function reset() {
    clearTimeout(state.stirTimer);state.stirTimer=null;state.stirMotion=false;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    $('#voiceStatus').textContent='Speech stopped.';
    clearInterval(state.timer);state.timer=null;state.selectedItem=null;state.selectedElectrode=null;
    Object.keys(state.placed).forEach(key=>state.placed[key]=false);state.supportPlaced={};Object.keys(state.connections).forEach(port=>state.connections[port]=false);
    state.electrolyte=false;state.rinseWater=false;state.specimenRinsed=false;state.solutionMeasured=false;state.stirred=false;state.temperatureChecked=false;state.powered=false;state.simulation='idle';state.seconds=0;state.ecorr=state.icorr=state.rate=state.current=state.potential=null;state.points=[];$('#solutionType').value='NaCl';$('#concentration').value='1';$('#concValue').textContent='0.5 M';
    $('#simulationMessage').textContent='Place the cell and electrodes, add electrolyte, connect all ports, then power the instrument.';paint();window.scrollTo({top:0,behavior:'smooth'});toast('Experiment reset. Select the equipment to begin.');
  }
  function onSceneClick(event) {
    const port=event.target.closest('[data-port]');if(port){portClick(port.dataset.port);return;}
    if(event.target.closest('#powerSwitch')){if(!state.placed.potentiostat){invalid('Place the potentiostat before switching it on.');return;}if(['running','paused'].includes(state.simulation)){toast('Stop the scan before switching potentiostat power.','error');return;}if(!state.powered&&!readyForPower()){invalid('Complete every guided preparation and lead connection step before switching on.');return;}state.powered=!state.powered;paint();toast(`Potentiostat ${state.powered?'powered on':'powered off'}.`,'success');return;}
    const zoneTarget=event.target.closest('[data-zone]');
    const supportObject=event.target.closest('.support-object[data-support]');
    const usingObjectAsTarget=(state.selectedItem==='water'&&supportObject?.dataset.support==='beaker')||(state.selectedItem==='cylinder'&&supportObject?.dataset.support==='electrolyte');
    if(supportObject&&state.supportPlaced[supportObject.dataset.support]&&!usingObjectAsTarget){selectItem(supportObject.dataset.support);return;}
    if(zoneTarget&&state.selectedItem&&supportIds[state.selectedItem]&&useSupportTool(state.selectedItem,zoneTarget.dataset.zone))return;
    const electrode=event.target.closest('.electrode[data-component]');
    if(electrode){const key=electrode.id;state.selectedElectrode=key;state.selectedItem=key;setDescription(key);paint();toast(`${labels[key][0]} selected. Click its matching terminal.`);return;}
    if(zoneTarget&&state.selectedItem){placeEquipment(state.selectedItem,zoneTarget.dataset.zone);return;}
    const component=event.target.closest('[data-component]');if(component){const key=component.dataset.component;if(labels[key]){state.selectedItem=key;state.selectedElectrode=electrodeKeys.includes(key)?key:null;paint();toast(`${labels[key][0]} selected.`);}}
  }
  $('#inventoryList').addEventListener('click',event=>{const item=event.target.closest('[data-item]');if(item)selectItem(item.dataset.item);});
  $('#labScene').addEventListener('click',onSceneClick);
  $('#startBtn').addEventListener('click',startSimulation);
  $('#pauseBtn').addEventListener('click',()=>{if(state.simulation==='running'){state.simulation='paused';$('#simulationMessage').textContent='Scan paused.';}else if(state.simulation==='paused'){state.simulation='running';$('#simulationMessage').textContent='Scan resumed.';}paint();});
  $('#stopBtn').addEventListener('click',()=>{if(state.timer)clearInterval(state.timer);state.timer=null;state.simulation='stopped';$('#simulationMessage').textContent='Scan stopped. Start again when ready.';paint();});
  $('#voicePlay').addEventListener('click',readInstruction);
  $('#voicePause').addEventListener('click',()=>{if(!('speechSynthesis' in window)){ $('#voiceStatus').textContent='Speech playback is unavailable in this browser.';return;}if(window.speechSynthesis.speaking&&!window.speechSynthesis.paused){window.speechSynthesis.pause();$('#voiceStatus').textContent='Speech paused.';}else $('#voiceStatus').textContent='There is no active speech to pause.';});
  $('#voiceResume').addEventListener('click',()=>{if(!('speechSynthesis' in window)){ $('#voiceStatus').textContent='Speech playback is unavailable in this browser.';return;}if(window.speechSynthesis.paused){window.speechSynthesis.resume();$('#voiceStatus').textContent='Speech resumed.';}else $('#voiceStatus').textContent='Speech is not paused.';});
  $('#voiceStop').addEventListener('click',()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();$('#voiceStatus').textContent='Speech stopped.';});
  $('#voiceLanguage').addEventListener('change',()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();$('#voiceStatus').textContent='Language changed. Press Read to hear this step.';});
  $('#ewForm').addEventListener('submit',event=>{event.preventDefault();const correct=checkStudentAnswer('#ewAnswer','#ewFeedback',()=>Number($('#atomicWeight').value)/Number($('#valency').value));$('#ewResult').textContent=correct?`Equivalent weight: ${(Number($('#atomicWeight').value)/Number($('#valency').value)).toFixed(4)} g/equiv`:'';});
  $('#rateForm').addEventListener('submit',event=>{event.preventDefault();if(state.simulation!=='complete'){ $('#calcStatus').textContent='Complete the polarization scan first.'; return; }checkStudentAnswer('#rateAnswer','#rateFeedback',()=>.00327*state.icorr*Number($('#rateEW').value)/Number($('#density').value),'#obsRate');});
  $('#resetBtn').addEventListener('click',reset);$('#helpBtn').addEventListener('click',()=>$('#helpDialog').showModal());
  $('#solutionType').addEventListener('change',paint);$('#concentration').addEventListener('input',()=>{$('#concValue').textContent=['0.1','0.5','1.0','2.0'][Number($('#concentration').value)]+' M';});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){state.selectedItem=null;state.selectedElectrode=null;paint();}});
  window.addEventListener('resize',()=>{drawChart();updateInstructor();});window.addEventListener('scroll',updateInstructor,true);$('#concValue').textContent='0.5 M';paint();
})();
