// ============================================================
//  SPX Airport Guide — AI Assistant Module
// ============================================================

const AI_KNOWLEDGE = {
  'gate a1':       { reply: 'Gate A1 is in the A Concourse on Floor 2 (Gate Area). From Security, take the escalator to Floor 2 and follow Gate A signs. Walking time: ~5 min from Security. ✈', dest: 'gate_a1' },
  'gate a2':       { reply: 'Gate A2 is on Floor 2, A Concourse, right next to Gate A1. Follow signs after Immigration. ~6 min walk. ✈', dest: 'gate_a2' },
  'gate a3':       { reply: 'Gate A3 is the last gate in the A Concourse, Floor 2. Walk straight after Immigration — it\'s at the end of the corridor. ✈', dest: 'gate_a3' },
  'gate b1':       { reply: 'Gate B1 is in the B Concourse on Floor 2. After Immigration, follow B-Gates signs to the right. ~6 min walk. ✈', dest: 'gate_b1' },
  'gate b2':       { reply: 'Gate B2 is in the middle of the B Concourse, Floor 2, between B1 and B3. ✈', dest: 'gate_b2' },
  'gate b3':       { reply: 'Gate B3 is the last gate in the B Concourse on Floor 2. Follow B-Gates signs after Immigration. ✈', dest: 'gate_b3' },
  'gate c1':       { reply: 'Gate C1 is in the C Concourse on Floor 2. After Immigration, follow C-Gates signs. ~5 min walk. ✈', dest: 'gate_c1' },
  'gate c2':       { reply: 'Gate C2 is in the C Concourse on Floor 2, next to C1. ✈', dest: 'gate_c2' },
  'atm':           { reply: 'There are 3 ATMs at SPX Airport:\n🏧 ATM at Main Entrance (Ground Floor)\n🏧 ATM in Departures Hall (Floor 1)\n🏧 ATM at Gate Area (Floor 2)\nAll accept Visa, Mastercard and international cards.', dest: 'atm_1' },
  'cash':          { reply: 'ATMs are available on all 3 floors. Currency exchange is at the Ground Floor entrance. We accept all major currencies. 💱', dest: 'exchange' },
  'currency':      { reply: 'Currency Exchange is on the Ground Floor near the entrance. We exchange all major currencies. ATMs are also on all floors. 💱', dest: 'exchange' },
  'restaurant':    { reply: 'SPX has great dining:\n🍽️ Nile View Restaurant — Floor 1, Departures (Egyptian & International cuisine)\n🍖 Pharaoh\'s Grill — Floor 1, near Gates (grilled specialties)\nBoth open 24 hours, accept cards and EGP.', dest: 'rest_nile' },
  'food':          { reply: 'For dining at SPX:\n🍽️ Nile View Restaurant — Floor 1 (Egyptian & International)\n🍖 Pharaoh\'s Grill — Floor 1 (grilled dishes)\n☕ Oasis Café — Ground Floor (coffee & snacks)\n☕ Sphinx Espresso — Floor 1 (specialty coffee)', dest: 'rest_nile' },
  'eat':           { reply: 'Hungry? Here are your options:\n🍽️ Nile View Restaurant — Floor 1\n🍖 Pharaoh\'s Grill — Floor 1\n☕ Oasis Café — Ground Floor\n☕ Sphinx Espresso — Floor 1', dest: 'rest_nile' },
  'cafe':          { reply: 'Coffee lovers:\n☕ Oasis Café — Ground Floor, near Entrance. Pastries, juices, coffee.\n☕ Sphinx Espresso — Floor 1, Departures Hall. Specialty coffees and light bites.', dest: 'cafe_oasis' },
  'coffee':        { reply: 'For coffee at SPX:\n☕ Oasis Café — Ground Floor near entrance\n☕ Sphinx Espresso — Floor 1, Departures Hall\nBoth serve espresso-based drinks, cold brew and snacks.', dest: 'cafe_oasis' },
  'lounge':        { reply: 'The Sphinx Executive Lounge is on Floor 2 (Gate Area), near the gate concourse. It offers panoramic views, buffet dining, showers, fast WiFi and business facilities. Access is complimentary for Business class passengers. 🛋️', dest: 'lounge' },
  'prayer':        { reply: 'The Prayer Room is on Floor 1, Departures Hall. It has separate facilities for men and women, prayer mats, Qibla direction markers, and ablution (wudu) areas. Always open. 🕌', dest: 'prayer' },
  'mosque':        { reply: 'The Prayer Room is on Floor 1, Departures Hall. Open 24/7, with separate areas for men and women, prayer mats, and ablution facilities. 🕌', dest: 'prayer' },
  'medical':       { reply: 'The Medical Centre is on the Ground Floor, open 24 hours. Qualified doctors and nurses available. Airport Pharmacy is on Floor 1. Emergency services always available. 🏥', dest: 'medical' },
  'doctor':        { reply: 'Medical services are on the Ground Floor (Medical Centre, 24h) and Floor 1 (Pharmacy). Emergency assistance available at all times. 🏥', dest: 'medical' },
  'pharmacy':      { reply: 'The Airport Pharmacy is on Floor 1, near the Departures Hall. Open from 06:00 to 23:00. For emergencies, the Medical Centre on Ground Floor is open 24/7. 💊', dest: 'pharmacy' },
  'wifi':          { reply: "Free high-speed WiFi is available throughout the entire terminal. 📶\nNetwork: SPX-Free-WiFi\nPassword: Not required — just connect and go!", dest: 'wifi' },
  'internet':      { reply: 'Free WiFi is available everywhere in SPX terminal. Connect to "SPX-Free-WiFi" — no password needed. Speed is up to 100Mbps. 📶', dest: 'wifi' },
  'duty free':     { reply: 'Duty Free World is on Floor 1, Departures Hall. Wide selection of perfumes, cosmetics, electronics, fashion, food & beverages at tax-free prices. Major cards accepted. 🛍️', dest: 'dutyfree' },
  'shop':          { reply: 'Shopping at SPX:\n🛍️ Duty Free World — Floor 1 (tax-free)\n🎁 Egypt Gifts & Souvenirs — Floor 1 (local gifts)\n📚 Sky Books & Press — Floor 1 (books, magazines)\nAll shops accept international cards.', dest: 'shop_egypt' },
  'shopping':      { reply: 'Shopping options at SPX:\n🛍️ Duty Free World — Floor 1\n🎁 Egypt Gifts & Souvenirs — Floor 1\n📚 Sky Books & Press — Floor 1', dest: 'dutyfree' },
  'souvenir':      { reply: 'For Egyptian souvenirs and gifts:\n🎁 Egypt Gifts & Souvenirs on Floor 1, Departures Hall. They carry papyrus, statuettes, jewelry and traditional crafts.', dest: 'shop_egypt' },
  'checkin':       { reply: 'Check-in is on the Ground Floor:\n🛄 Zone A — Left side of the main entrance\n🛄 Zone B — Right side of the main entrance\nCounters open 3 hours before departure. Self check-in kiosks available in both zones.', dest: 'checkin_a' },
  'check-in':      { reply: 'Check-in counters are on the Ground Floor. Zone A on the left, Zone B on the right as you enter. Open from 3 hours before your flight. 🛄', dest: 'checkin_a' },
  'security':      { reply: 'Security Checkpoint is on Floor 1, after check-in. Please have your boarding pass and passport/ID ready. Remove laptops, tablets, and liquids from your bag. 🔒 Average wait: 5–10 minutes.', dest: 'security' },
  'immigration':   { reply: 'Immigration and Passport Control is on Floor 1, right after the Security Checkpoint. Have your passport, visa (if required), and entry forms ready. 🛂', dest: 'immigration' },
  'passport':      { reply: 'Passport Control / Immigration is on Floor 1, after Security. Have your travel documents ready. For Egyptian citizens, use the fast-track E-Gate if available. 🛂', dest: 'immigration' },
  'baggage':       { reply: 'Baggage Reclaim is on the Ground Floor in the Arrivals area. Baggage wrapping service also available at the same location. Lost & Found desk is nearby. 🧳', dest: 'baggage' },
  'luggage':       { reply: 'Baggage Reclaim is on the Ground Floor (Arrivals). Baggage wrapping is also available. If you have lost luggage, the Lost & Found desk is right there. 🧳', dest: 'baggage' },
  'taxi':          { reply: 'Taxis and ground transport are at the Ground Floor main exit. Official airport taxis, Uber/Careem pickup zone, hotel shuttles and car rental desks are all there. 🚕 Open 24/7.', dest: 'taxi' },
  'transport':     { reply: 'Ground transport at the main exit, Ground Floor:\n🚕 Official Airport Taxis\n🚌 Public Buses\n🚗 Private Transfers\n🏨 Hotel Shuttles\nAll available 24/7.', dest: 'taxi' },
  'parking':       { reply: 'Car parking is around the airport perimeter. Short-term and long-term options, both covered and open-air. VIP valet parking available at the main entrance. 🅿️ Open 24/7.', dest: 'entrance' },
  'restroom':      { reply: 'Restrooms are available on all floors:\n🚻 Ground Floor — near Entrance\n🚻 Floor 1 — Departures Hall\n🚻 Floor 2 — Gate Area\nAll are clean, accessible, and fully maintained.', dest: 'restroom_0' },
  'toilet':        { reply: 'Toilets and restrooms are on all 3 floors of the terminal. You\'ll find them near the entrance (G), in departures (F1), and near the gates (F2). 🚻', dest: 'restroom_0' },
  'wheelchair':    { reply: 'Wheelchair assistance and accessibility services are available throughout the terminal. Please contact our staff at any Information Desk or call +20 2 3576 0001. All floors have lifts and accessible routes. ♿', dest: 'info' },
  'information':   { reply: 'The Information Desk is on the Ground Floor, near the main entrance. Our staff speak Arabic, English and other languages. Open 24/7 to assist you. ℹ️', dest: 'info' },
  'hello':         { reply: 'Hello! Welcome to Sphinx International Airport SPX! 👋\nI\'m your AI Airport Guide — I can help you find any gate, service, restaurant, or navigate the terminal.\nWhat can I help you with today?', dest: null },
  'hi':            { reply: 'Hi there! Welcome to SPX Airport. 👋 How can I help you today? Ask me about gates, dining, services, or anything else!', dest: null },
  'help':          { reply: 'I can help you find:\n✈ Gates (A1–A3, B1–B3, C1–C2)\n🍽️ Restaurants & Cafes\n🏧 ATMs & Currency Exchange\n🕌 Prayer Rooms\n🛋️ Executive Lounge\n🔒 Security & Immigration\n🏥 Medical Services\n🛍️ Shopping & Duty Free\n🧳 Baggage Reclaim\n🚕 Transport & Taxis\n\nJust ask me anything!', dest: null },
  'thank':         { reply: 'You\'re welcome! Have a wonderful journey from Sphinx International Airport. ✈ Safe travels! 🙏', dest: null },
  'spa':           { reply: 'The Spa & Wellness centre is on Floor 1, Departures Hall. Services include massage, facial treatments, manicure and more. Open 06:00–22:00.', dest: null },
  'shower':        { reply: 'Shower facilities are available near the Executive Lounge on Floor 2. Fresh towels and toiletries are provided. Open 06:00–23:00.', dest: 'lounge' },
  'kids':          { reply: "The Children's Play Area is on Floor 1, near the Departures Hall. Supervised play equipment for kids of all ages. Open 24/7 and free of charge. 🎠", dest: 'kids_area' },
  'children':      { reply: "The Children's Play Area is on Floor 1, Departures Hall — great for keeping kids entertained before your flight! 🎠 Baby care rooms are also nearby.", dest: 'kids_area' },
};

function getAIResponse(q) {
  const ql = q.toLowerCase();

  for (const [key, val] of Object.entries(AI_KNOWLEDGE)) {
    if (ql.includes(key)) return val;
  }

  // Fallback responses
  if (ql.includes('how long') || ql.includes('walk time')) {
    return { reply: 'Approximate walking times from Security Checkpoint:\n✈ Gates A: 4–6 min\n✈ Gates B: 5–7 min\n✈ Gates C: 5–7 min\n🛋️ Lounge: 6 min\n🕌 Prayer Room: 2 min\n🍽️ Restaurants: 3–4 min\n\nUse the Navigation tool for precise routes!', dest: null };
  }
  if (ql.includes('floor') || ql.includes('level')) {
    return { reply: 'SPX Airport has 3 floors:\n🏢 Ground Floor — Entrance, Check-in, Arrivals, ATM, Medical, Baggage\n🏢 Floor 1 — Departures, Security, Immigration, Dining, Shopping, Prayer Room\n🏢 Floor 2 — Gates (A/B/C), Executive Lounge, ATM', dest: null };
  }
  if (ql.includes('open') || ql.includes('hour') || ql.includes('time')) {
    return { reply: 'SPX Airport is open 24/7 all year. Most services run 24 hours. Shops: 06:00–23:00. Spa: 06:00–22:00. Medical & ATMs: always available.', dest: null };
  }
  if (ql.includes('egypt') || ql.includes('pyramid') || ql.includes('giza')) {
    return { reply: 'Sphinx International Airport is located in Giza, Egypt — just 5km from the Great Pyramids of Giza! 🛕 It\'s one of the closest airports to any wonder of the ancient world.', dest: null };
  }

  return {
    reply: `I'm working on expanding my knowledge about "${q}".\n\nFor detailed assistance, please:\n• Visit the Information Desk on the Ground Floor\n• Check the Airport Directory section above\n• Use the Navigation tool for directions\n\nIs there anything else I can help you with? 😊`,
    dest: null
  };
}

function sendAI() {
  const input = document.getElementById('ai-input');
  const q = input.value.trim();
  if (!q) return;

  const chat = document.getElementById('ai-chat');

  // User message
  const userMsg = document.createElement('div');
  userMsg.className = 'ai-msg user';
  userMsg.innerHTML = `
    <div class="ai-avatar user"><i class="fas fa-user"></i></div>
    <div class="ai-bubble user">${q}</div>`;
  chat.appendChild(userMsg);
  input.value = '';

  // Typing indicator
  const typing = document.createElement('div');
  typing.className = 'ai-msg';
  typing.innerHTML = `
    <div class="ai-avatar bot"><i class="fas fa-robot"></i></div>
    <div class="ai-bubble bot">
      <div class="ai-typing-dots"><span></span><span></span><span></span></div>
    </div>`;
  chat.appendChild(typing);
  chat.scrollTop = chat.scrollHeight;

  setTimeout(() => {
    typing.remove();
    const { reply, dest } = getAIResponse(q);

    let navBtn = '';
    if (dest) {
      const destNode = AIRPORT_NODES.find(n => n.id === dest);
      if (destNode) {
        navBtn = `<div style="margin-top:12px;">
          <button onclick="navigateTo('${dest}')"
            style="background:var(--blue);color:#fff;border:none;padding:9px 16px;border-radius:10px;
            cursor:pointer;font-size:13px;font-weight:600;width:100%;display:flex;align-items:center;
            justify-content:center;gap:6px;">
            <i class='fas fa-route'></i> Navigate to ${destNode.icon} ${destNode.name}
          </button>
        </div>`;
      }
    }

    const botMsg = document.createElement('div');
    botMsg.className = 'ai-msg';
    botMsg.innerHTML = `
      <div class="ai-avatar bot"><i class="fas fa-robot"></i></div>
      <div class="ai-bubble bot" style="white-space:pre-line;">${reply}${navBtn}</div>`;
    chat.appendChild(botMsg);
    chat.scrollTop = chat.scrollHeight;
  }, 1000 + Math.random() * 600);
}

function aiSuggest(q) {
  document.getElementById('ai-input').value = q;
  sendAI();
}
