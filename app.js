const STORAGE_KEY = "nclexDailyPractice.v4";
const ROLE = document.body.dataset.role || "student";
const letters = ["A", "B", "C", "D", "E", "F"];
const defaultSlots = [
  { label: "11 AM Set", time: "11:00" },
  { label: "3 PM Set", time: "15:00" },
  { label: "7 PM Set", time: "19:00" },
  { label: "10 PM Set", time: "22:00" }
];
const syllabus = [
  "Endocrine system", "Cardiovascular system", "Neurology", "Musculoskeletal", "Fluid & Electrolyte", "Respiratory system", "Haematology", "Integumentary, Burn", "Eye", "Ear", "HIV", "Urinary system", "Reproductive system male and female", "Growth & Development", "Maternity - Antepartum", "Maternity - Intrapartum", "Maternity - Postpartum", "Mental", "Gastrointestinal (GI)"
];
const questionBank = [
  makeQuestion("Endocrine system", "SATA", "A client with SIADH has confusion, headache, and serum sodium 118 mEq/L.", ["Serum osmolality: 260 mOsm/kg", "Urine specific gravity: 1.034", "Reports drinking large amounts of water", "New irritability"], "Which nursing interventions are appropriate? Select all that apply.", [["Restrict oral fluids as prescribed.",1,"Fluid restriction reduces water retention and helps raise serum sodium."],["Monitor neurologic status frequently.",1,"Severe hyponatremia can cause cerebral edema, seizures, and decreased LOC."],["Encourage 3 L of free water daily.",0,"Free water worsens dilutional hyponatremia."],["Initiate seizure precautions.",1,"Sodium 118 is severe hyponatremia, so seizures are a major risk."],["Administer hypertonic saline if prescribed.",1,"3% saline may be used for severe symptomatic hyponatremia."],["Recommend a low-sodium diet.",0,"The problem is excess water retention, not excess sodium intake."]], "SIADH = too much water, too little sodium. Choose restrict water and protect brain."),
  makeQuestion("Cardiovascular system", "NGN Case Study", "A client 6 hours post open-heart surgery has sudden decreased chest tube drainage and restlessness.", ["BP: 84/52 mm Hg", "HR: 126/min", "Jugular vein distention", "Muffled heart sounds", "Urine output: 20 mL/hr"], "Which actions should the nurse implement first? Select all that apply.", [["Notify the cardiac surgeon immediately.",1,"Cardiac tamponade is life-threatening and needs rapid provider notification."],["Prepare for emergency pericardiocentesis.",1,"Removing pericardial fluid is definitive emergency treatment."],["Increase IV fluids as prescribed.",1,"Fluids may support preload while definitive care is arranged."],["Place the client flat in bed.",0,"Flat positioning does not treat obstructive shock and may worsen breathing."],["Continuously monitor ECG and vital signs.",1,"Continuous monitoring detects deterioration while emergency care starts."],["Wait for echocardiogram before acting.",0,"Do not delay treatment with classic tamponade signs and instability."]], "Beck's triad after cardiac surgery means tamponade until proven otherwise."),
  makeQuestion("Neurology", "Priority", "A client with a suspected stroke has facial droop, slurred speech, and right arm weakness that began 45 minutes ago.", ["BP: 188/96 mm Hg", "Blood glucose: 92 mg/dL", "Unequal hand grasps", "No anticoagulant history available"], "Which actions are priorities? Select all that apply.", [["Determine the exact time symptoms began.",1,"Time last known well determines eligibility for reperfusion therapy."],["Keep the client NPO until swallow screening.",1,"Stroke increases aspiration risk."],["Prepare for a noncontrast CT scan.",1,"CT helps distinguish ischemic from hemorrhagic stroke."],["Give aspirin before imaging.",0,"A hemorrhagic stroke must be ruled out before antiplatelets."],["Assess airway and oxygenation.",1,"ABCs remain the first priority."],["Lower BP rapidly to normal range.",0,"Aggressive BP lowering can reduce cerebral perfusion unless specifically prescribed."]], "Stroke: time is brain, check glucose, CT first, protect swallow."),
  makeQuestion("Musculoskeletal", "SATA", "A client has a long-leg cast applied after a tibial fracture and reports severe pain unrelieved by opioids.", ["Toes pale and cool", "Pain with passive stretch", "Paresthesia in foot", "Capillary refill: 5 seconds"], "Which findings/actions are priority? Select all that apply.", [["Notify the provider immediately.",1,"These are signs of compartment syndrome."],["Elevate the extremity above heart level.",0,"Extreme elevation can reduce arterial flow."],["Assess neurovascular status frequently.",1,"Perfusion and nerve function can deteriorate quickly."],["Prepare for possible fasciotomy.",1,"Fasciotomy relieves pressure and prevents tissue death."],["Apply heat to improve circulation.",0,"Heat can increase swelling and is unsafe."],["Loosen restrictive dressings as prescribed.",1,"Removing external pressure may improve perfusion while awaiting definitive care."]], "Pain out of proportion plus passive stretch pain = compartment syndrome."),
  makeQuestion("Fluid & Electrolyte", "Priority", "A client with vomiting has potassium 2.8 mEq/L and muscle weakness.", ["ECG: flattened T waves", "Reports palpitations", "Receiving furosemide", "Bowel sounds decreased"], "Which nursing actions are appropriate? Select all that apply.", [["Place the client on cardiac monitoring.",1,"Hypokalemia can cause dangerous dysrhythmias."],["Administer potassium replacement as prescribed.",1,"Replacement corrects the deficit."],["Give IV potassium by rapid IV push.",0,"IV potassium push can cause cardiac arrest."],["Assess digoxin use.",1,"Hypokalemia increases digoxin toxicity risk."],["Encourage potassium-rich foods if allowed.",1,"Diet can help mild or ongoing replacement needs."],["Ignore because 2.8 is normal.",0,"2.8 mEq/L is low and clinically significant."]], "K low = weak muscles and risky rhythms; never IV push potassium."),
  makeQuestion("Respiratory system", "NGN", "A client with COPD is increasingly drowsy after receiving high-flow oxygen.", ["Respirations: 8/min", "SpO2: 99%", "PaCO2 elevated", "Uses accessory muscles"], "Which actions are appropriate? Select all that apply.", [["Assess respiratory effort and level of consciousness.",1,"Drowsiness can signal CO2 retention and respiratory failure."],["Notify the provider/rapid response as indicated.",1,"Hypoventilation is urgent."],["Titrate oxygen as prescribed to target range.",1,"COPD oxygen targets are often lower and individualized."],["Encourage sedatives for anxiety.",0,"Sedatives can further depress respirations."],["Prepare for ventilatory support if worsening.",1,"Noninvasive or invasive support may be needed."],["Focus only on SpO2 because 99% is ideal.",0,"Oxygen saturation alone can miss hypercapnia."]], "COPD: look at ventilation, not just oxygen number."),
  makeQuestion("Haematology", "SATA", "A client with thrombocytopenia has a platelet count of 18,000/mm3.", ["Petechiae on legs", "Bleeding gums", "Takes aspirin daily", "No active major bleeding"], "Which interventions are appropriate? Select all that apply.", [["Institute bleeding precautions.",1,"Low platelets create high bleeding risk."],["Avoid IM injections when possible.",1,"IM injections can cause hematoma."],["Use a soft toothbrush.",1,"This reduces mucosal trauma."],["Administer aspirin for pain.",0,"Aspirin worsens bleeding risk."],["Monitor for occult blood.",1,"Internal bleeding can occur."],["Encourage contact sports.",0,"Trauma can cause serious bleeding."]], "Low platelets = protect from bleeding and avoid trauma."),
  makeQuestion("Integumentary, Burn", "Priority", "A client arrives after a house fire with facial burns and singed nasal hair.", ["Hoarse voice", "Soot around mouth", "Respirations: 28/min", "Anxiety"], "Which actions are priority? Select all that apply.", [["Assess airway immediately.",1,"Airway edema can progress rapidly after inhalation injury."],["Prepare for early intubation if ordered.",1,"Early airway protection may be lifesaving."],["Apply ice directly to burns.",0,"Ice can worsen tissue damage."],["Administer humidified oxygen.",1,"Oxygen supports tissue perfusion and inhalation injury care."],["Remove constrictive jewelry.",1,"Swelling can impair circulation."],["Delay care until burn depth is measured.",0,"Airway comes before burn-depth assessment."]], "Burn priority: airway first, especially face/soot/hoarseness."),
  makeQuestion("Eye", "Priority", "A client reports sudden painless loss of vision in one eye described as a curtain coming down.", ["History of diabetes", "No eye pain", "Flashes of light", "New floaters"], "Which actions are appropriate? Select all that apply.", [["Treat as possible retinal detachment.",1,"Curtain-like vision loss is classic for retinal detachment."],["Notify ophthalmology urgently.",1,"Rapid treatment may preserve vision."],["Patch both eyes as prescribed to limit movement.",1,"Limiting eye movement can reduce further detachment."],["Massage the eye firmly.",0,"Pressure can worsen injury."],["Teach that floaters are always harmless.",0,"New floaters with flashes can be urgent."],["Keep the client NPO if surgery is possible.",1,"Surgery may be needed quickly."]], "Curtain vision loss = retinal detachment emergency."),
  makeQuestion("Ear", "SATA", "A child has acute otitis media and severe ear pain.", ["Fever", "Tugging at ear", "Bulging tympanic membrane", "Recent upper respiratory infection"], "Which teaching points are appropriate? Select all that apply.", [["Complete the full antibiotic course if prescribed.",1,"Stopping early can lead to recurrence or resistance."],["Use analgesics as prescribed.",1,"Pain control is important."],["Avoid inserting cotton swabs into the ear canal.",1,"Swabs can injure the canal or eardrum."],["Place oil drops if the eardrum may be ruptured.",0,"Unapproved drops can be unsafe with perforation."],["Report drainage or worsening symptoms.",1,"Drainage may indicate rupture or complication."],["Share leftover antibiotics later.",0,"Antibiotics should not be shared or reused."]], "Ear infection: pain control, finish meds, protect the ear."),
  makeQuestion("HIV", "SATA", "A client newly diagnosed with HIV asks how to protect their partner.", ["Viral load detectable", "Starting antiretroviral therapy", "Multiple questions about transmission", "No opportunistic infections"], "Which teaching is appropriate? Select all that apply.", [["Take antiretroviral therapy exactly as prescribed.",1,"Viral suppression reduces disease progression and transmission risk."],["Use condoms consistently.",1,"Barrier protection reduces transmission."],["Do not share needles.",1,"Shared needles transmit bloodborne pathogens."],["Stop medication once feeling better.",0,"Stopping ART can cause viral rebound and resistance."],["Keep follow-up viral load testing.",1,"Monitoring confirms treatment response."],["HIV spreads through casual hugging.",0,"HIV is not spread by casual contact."]], "HIV: adherence plus viral load monitoring plus safer sex."),
  makeQuestion("Urinary system", "Priority", "A client with chronic kidney disease has potassium 6.4 mEq/L.", ["Peaked T waves", "Weakness", "Urine output decreased", "Creatinine elevated"], "Which actions are priority? Select all that apply.", [["Place on cardiac monitor.",1,"Hyperkalemia can cause fatal dysrhythmias."],["Notify provider immediately.",1,"K 6.4 with ECG changes is urgent."],["Prepare to administer calcium gluconate as prescribed.",1,"Calcium stabilizes the cardiac membrane."],["Encourage high-potassium foods.",0,"This worsens hyperkalemia."],["Prepare insulin with glucose if prescribed.",1,"This shifts potassium into cells temporarily."],["Ignore peaked T waves.",0,"Peaked T waves are a danger sign."]], "High K kills with rhythms; calcium protects the heart first."),
  makeQuestion("Reproductive system male and female", "SATA", "A client has pelvic inflammatory disease and asks about treatment.", ["Lower abdominal pain", "Fever", "Cervical motion tenderness", "New sexual partner"], "Which teaching points are appropriate? Select all that apply.", [["Complete all prescribed antibiotics.",1,"Full treatment helps prevent complications."],["Partner evaluation and treatment may be needed.",1,"Reinfection can occur if partners are untreated."],["Abstain from sex until treatment is complete as instructed.",1,"This reduces transmission and reinfection."],["Stop antibiotics when pain improves.",0,"Symptoms can improve before infection is cleared."],["Report worsening pain or fever.",1,"Could indicate abscess or worsening infection."],["PID has no fertility impact.",0,"PID can increase infertility and ectopic pregnancy risk."]], "PID: treat patient and partner, finish antibiotics, protect fertility."),
  makeQuestion("Growth & Development", "Priority", "A 9-month-old infant is brought for a well visit.", ["Sits without support", "Transfers objects hand to hand", "Stranger anxiety", "Parent asks about safety"], "Which guidance is appropriate? Select all that apply.", [["Use rear-facing car seat.",1,"Rear-facing is safest for infants and toddlers within seat limits."],["Keep small objects out of reach.",1,"Choking risk is high at this age."],["Introduce whole grapes as finger food.",0,"Whole grapes are choking hazards."],["Expect stranger anxiety.",1,"Stranger anxiety is common around this age."],["Lower crib mattress.",1,"Mobility increases fall risk."],["Give honey for cough.",0,"Honey is unsafe under 12 months due to botulism risk."]], "Infants explore with mouth; safety and choking prevention matter."),
  makeQuestion("Maternity - Antepartum", "SATA", "A pregnant client at 34 weeks has severe preeclampsia and is receiving magnesium sulfate.", ["BP: 168/108 mm Hg", "Headache and blurred vision", "Respirations: 10/min", "Urine output: 22 mL/hr", "Reflexes: 1+"], "Which actions should the nurse take? Select all that apply.", [["Stop the magnesium sulfate infusion.",1,"Low respirations and decreased reflexes suggest magnesium toxicity."],["Notify the provider immediately.",1,"Possible toxicity and severe preeclampsia require urgent action."],["Prepare calcium gluconate.",1,"Calcium gluconate is the antidote for magnesium toxicity."],["Dim lights and reduce stimulation.",1,"Low stimulation helps reduce seizure risk."],["Encourage ambulation.",0,"Ambulation is unsafe with seizure risk and possible toxicity."],["Ignore low urine output.",0,"Low urine output increases magnesium toxicity risk." ]], "Mag toxicity: respirations down, reflexes down, renal output down."),
  makeQuestion("Maternity - Intrapartum", "Priority", "A laboring client has recurrent late decelerations on the fetal monitor.", ["Contractions every 2 minutes", "Oxytocin infusing", "Client supine", "FHR baseline 150/min"], "Which actions are appropriate? Select all that apply.", [["Reposition the client side-lying.",1,"Side-lying improves uteroplacental perfusion."],["Stop or reduce oxytocin per protocol.",1,"Too frequent contractions can reduce fetal oxygenation."],["Administer IV fluid bolus as prescribed.",1,"Fluids can improve maternal perfusion."],["Prepare for provider notification.",1,"Persistent late decels require escalation."],["Encourage pushing immediately.",0,"Pushing is not appropriate unless fully dilated and directed."],["Ignore because late decels are benign.",0,"Late decelerations suggest uteroplacental insufficiency." ]], "Late decels = placental oxygen problem. Reposition, stop oxytocin, fluids, notify."),
  makeQuestion("Maternity - Postpartum", "SATA", "A postpartum client has heavy lochia and a boggy uterus 1 hour after birth.", ["BP: 90/58 mm Hg", "HR: 118/min", "Fundus above umbilicus", "Saturated pad in 15 minutes"], "Which actions should the nurse take? Select all that apply.", [["Massage the fundus.",1,"Uterine atony is treated first with fundal massage."],["Assess bladder distention.",1,"A full bladder can prevent uterine contraction."],["Notify provider if bleeding continues.",1,"Hemorrhage can become life-threatening."],["Prepare uterotonic medications as ordered.",1,"Uterotonics help the uterus contract."],["Leave client alone to rest.",0,"Heavy bleeding requires immediate action."],["Encourage ambulation now.",0,"Instability and bleeding make ambulation unsafe." ]], "Boggy uterus with heavy bleeding = massage fundus first."),
  makeQuestion("Mental", "Priority", "A client says, 'I cannot go on anymore' and gives away personal belongings.", ["Flat affect", "Recent job loss", "Has access to pills", "Refuses to make future plans"], "Which actions are priority? Select all that apply.", [["Ask directly about suicidal thoughts and plan.",1,"Direct assessment does not cause suicide and identifies risk."],["Stay with the client and ensure safety.",1,"Immediate safety is priority."],["Remove access to harmful items.",1,"Means restriction lowers risk."],["Keep the statement secret.",0,"Safety overrides confidentiality when self-harm risk exists."],["Notify the mental health provider/team.",1,"High-risk findings require escalation."],["Tell the client to cheer up.",0,"Dismissive reassurance is not therapeutic." ]], "Suicide risk: ask directly, stay safe, remove means, notify."),
  makeQuestion("Gastrointestinal (GI)", "SATA", "A client with cirrhosis is admitted with confusion and asterixis.", ["Ammonia elevated", "Jaundice", "Ascites", "History of GI bleed"], "Which interventions are appropriate? Select all that apply.", [["Administer lactulose as prescribed.",1,"Lactulose lowers ammonia by trapping it in the gut."],["Monitor mental status.",1,"Worsening encephalopathy can impair airway and safety."],["Assess for GI bleeding.",1,"Bleeding increases ammonia and worsens encephalopathy."],["Encourage high-protein supplements without order.",0,"Protein needs are individualized during encephalopathy."],["Implement fall precautions.",1,"Confusion increases injury risk."],["Give sedatives freely for agitation.",0,"Sedatives can worsen mental status and respiratory safety." ]], "Cirrhosis confusion plus asterixis = hepatic encephalopathy; lower ammonia and keep safe.")
];
function makeQuestion(topic, type, scenario, findings, prompt, options, clue) { return { topic, type, scenario, findings, prompt, options: options.map(([a,b,c]) => [a, Boolean(b), c]), priority: ["Assess the most serious risk first.", "Choose safe and immediate nursing actions.", "Escalate unstable findings early."], strategy: "NCLEX strategy: identify the life-threatening pattern, apply ABCs/safety, then choose the action that prevents the most serious harm.", clinicalClue: clue, trick: clue }; }
const state = loadState();
state.slots ||= structuredClone(defaultSlots);
registerPwa();
if (ROLE === "admin") initAdmin(); else initStudent();

function initAdmin() {
  hydrateSelects(); renderSlotEditor(); renderAdmin();
  $("copyStudentLink").addEventListener("click", copyStudentLink);
  $("saveSlotsBtn").addEventListener("click", saveSlots);
  $("enableNotifyBtn").addEventListener("click", enableNotifications);
  $("testNotifyBtn").addEventListener("click", () => showNotification("NCLEX Admin", "Notifications ready. Slot reminders will work while the app is active."));
  $("generateBtn").addEventListener("click", generateDailyDraft);
  $("sendBtn").addEventListener("click", sendDraft);
  $("instantGenerateBtn").addEventListener("click", generateInstantDraft);
  $("instantSendBtn").addEventListener("click", () => { generateInstantDraft(); sendDraft(); });
  $("resetBtn").addEventListener("click", clearToday);
  scheduleAdminSlotChecks();
}
function initStudent() {
  $("quizForm").addEventListener("submit", gradeQuiz);
  $("studentNotifyBtn")?.addEventListener("click", enableNotifications);
  renderStudent();
}
function hydrateSelects() {
  fillSelect($("setSlot"), state.slots.map((slot, i) => ({ value: String(i), label: slot.label + " (" + slot.time + ")" })));
  fillSelect($("dailyTopic"), syllabus.map(topic => ({ value: topic, label: topic })));
  fillSelect($("instantTopic"), syllabus.map(topic => ({ value: topic, label: topic })));
  $("studentLinkLabel").textContent = new URL("index.html", location.href).href;
}
function renderSlotEditor() {
  $("slotEditor").innerHTML = state.slots.map((slot, i) => '<div class="slot-row"><input aria-label="Slot name" data-slot-label="' + i + '" value="' + escapeHtml(slot.label) + '"><input aria-label="Slot time" data-slot-time="' + i + '" type="time" value="' + escapeHtml(slot.time) + '"></div>').join("");
}
function saveSlots() {
  state.slots = state.slots.map((slot, i) => ({ label: document.querySelector('[data-slot-label="' + i + '"]').value.trim() || defaultSlots[i].label, time: document.querySelector('[data-slot-time="' + i + '"]').value || defaultSlots[i].time }));
  saveState(); hydrateSelects(); renderSlotEditor(); showNotification("NCLEX Admin", "Daily slots saved.");
}
function generateDailyDraft() {
  const slot = state.slots[Number($("setSlot").value)] || state.slots[0];
  const count = Number($("questionCount").value);
  const topics = $("topicMode").value === "selected" ? [$("dailyTopic").value] : syllabus;
  state.draft = makeSet("Daily Practice - " + slot.label, slot.label, count, topics);
  saveState(); renderAdmin();
}
function generateInstantDraft() {
  const topic = $("instantTopic").value;
  const count = Number($("instantCount").value);
  state.draft = makeSet("Instant Practice - " + topic, "Instant", count, [topic]);
  saveState(); renderAdmin();
}
function makeSet(title, slot, count, topics) {
  const pool = questionBank.filter(q => topics.includes(q.topic));
  const source = pool.length ? pool : questionBank;
  const start = Math.floor(Date.now() / 1000) % source.length;
  const questions = Array.from({ length: count }, (_, i) => structuredClone(source[(start + i) % source.length])).map((q, i) => ({ ...q, id: "q-" + Date.now() + "-" + i }));
  return { id: crypto.randomUUID(), date: todayKey(), slot, title, questions };
}
function sendDraft() {
  if (!state.draft) generateDailyDraft();
  state.sent = structuredClone(state.draft); state.answers = null; saveState(); renderAdmin();
  showNotification("NCLEX Questions Sent", "Student set is ready: " + state.sent.title);
}
function clearToday() { state.draft = null; state.sent = null; state.answers = null; saveState(); renderAdmin(); }
function renderAdmin() {
  const draftQuestions = $("draftQuestions"); draftQuestions.innerHTML = "";
  $("draftTitle").textContent = state.draft ? state.draft.title : "Draft questions";
  $("adminState").textContent = state.sent ? "Sent to student" : "Not sent";
  $("adminState").className = "pill " + (state.sent ? "ready" : "muted");
  const questions = state.draft?.questions || questionBank.slice(0, 2);
  questions.forEach((question, index) => draftQuestions.appendChild(renderQuestion(question, index, { review: true })));
}
function renderStudent() {
  const quizForm = $("quizForm"), resultPanel = $("resultPanel"), emptyStudent = $("emptyStudent");
  quizForm.innerHTML = ""; resultPanel.innerHTML = "";
  const sent = state.sent?.date === todayKey() ? state.sent : null;
  emptyStudent.classList.toggle("hidden", Boolean(sent)); quizForm.classList.toggle("hidden", !sent); resultPanel.classList.toggle("hidden", !state.answers || !sent);
  $("studentSetTitle").textContent = sent ? sent.title : "No set sent yet"; $("studentStatus").textContent = sent ? "Ready" : "Waiting for admin"; $("studentStatus").className = "pill " + (sent ? "ready" : "muted");
  if (!sent) return;
  sent.questions.forEach((question, index) => quizForm.appendChild(renderQuestion(question, index, { interactive: true, answers: state.answers })));
  if (!state.answers) { const wrap = document.createElement("div"); wrap.className = "submit-wrap"; wrap.innerHTML = '<button class="submit-btn" type="submit">Submit Answers</button>'; quizForm.appendChild(wrap); } else renderResults(sent);
}
function gradeQuiz(event) {
  event.preventDefault(); if (!state.sent) return;
  const answers = {}; state.sent.questions.forEach(q => { answers[q.id] = letters.filter(letter => { const input = document.querySelector('[name="' + q.id + '"][value="' + letter + '"]'); return input && input.checked; }); });
  state.answers = answers; saveState(); renderStudent(); $("resultPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}
function renderQuestion(question, index, mode = {}) {
  const node = document.querySelector("#questionTemplate").content.firstElementChild.cloneNode(true);
  node.querySelector(".question-number").textContent = "Question " + (index + 1) + " - " + question.type;
  node.querySelector(".topic-chip").textContent = "Topic: " + question.topic;
  node.querySelector(".scenario").textContent = question.scenario; node.querySelector(".prompt").textContent = question.prompt;
  node.querySelector(".findings").innerHTML = "<strong>Assessment Findings</strong><ul>" + question.findings.map(f => "<li>" + escapeHtml(f) + "</li>").join("") + "</ul>";
  node.querySelector(".priority").innerHTML = "<h3>Nursing Priorities</h3><ul>" + question.priority.map(p => "<li>" + escapeHtml(p) + "</li>").join("") + "</ul>";
  node.querySelector(".trick").innerHTML = "<h3>Memory Trick</h3><p>" + escapeHtml(question.trick) + "</p>";
  const selected = mode.answers?.[question.id] || [];
  node.querySelector(".options").innerHTML = question.options.map(([text, correct], i) => { const letter = letters[i]; const checked = selected.includes(letter); const showVerdict = Boolean(mode.answers); return '<label class="option-row"><span class="letter">' + letter + '</span><input type="checkbox" name="' + question.id + '" value="' + letter + '" ' + (checked ? "checked" : "") + " " + (mode.interactive && !mode.answers ? "" : "disabled") + '><span>' + escapeHtml(text) + '</span>' + (showVerdict ? '<span class="verdict ' + (correct ? "correct" : "wrong") + '">' + (correct ? "Correct" : "Incorrect") + '</span>' : '') + '</label>'; }).join("");
  return node;
}
function renderResults(sent) {
  let earned = 0; const total = sent.questions.length;
  const details = sent.questions.map((q, index) => { const correctLetters = q.options.map((o, i) => o[1] ? letters[i] : null).filter(Boolean); const selectedLetters = state.answers[q.id] || []; const isCorrect = arraysEqual(correctLetters, selectedLetters); if (isCorrect) earned += 1; return '<article class="answer-card"><div class="answer-head"><h3>Question ' + (index + 1) + ': ' + (isCorrect ? "Correct" : "Needs review") + '</h3><span class="answer-key">Correct answers: ' + correctLetters.join(", ") + '</span></div><div class="answer-layout"><section class="rationale-box wide"><h4>Rationale</h4>' + q.options.map(([text, correct, why], i) => '<p class="' + (correct ? "correct" : "wrong") + '"><strong>' + letters[i] + ' ' + (correct ? "OK" : "X") + '</strong> ' + escapeHtml(text) + ' - ' + escapeHtml(why) + '</p>').join("") + '</section><section class="rationale-box strategy"><h4>NCLEX Strategy</h4><p>' + escapeHtml(q.strategy) + '</p></section><section class="rationale-box trick-box"><h4>Memory Trick</h4><p>' + escapeHtml(q.trick) + '</p></section><section class="rationale-box clue"><h4>Key Clinical Clue</h4><p>' + escapeHtml(q.clinicalClue) + '</p></section></div></article>'; }).join("");
  $("resultPanel").innerHTML = '<div class="result-summary"><h2>Result: ' + earned + '/' + total + '</h2><p><strong>Key takeaway:</strong> NCLEX me safe, immediate, priority action choose karo jo sabse serious harm prevent kare.</p></div>' + details;
}
function scheduleAdminSlotChecks() {
  if (ROLE !== "admin") return;
  setInterval(() => { const now = new Date(); const hhmm = String(now.getHours()).padStart(2,"0") + ":" + String(now.getMinutes()).padStart(2,"0"); const key = todayKey() + "-" + hhmm; if (state.lastSlotNotice === key) return; const slot = state.slots.find(s => s.time === hhmm); if (slot) { state.lastSlotNotice = key; saveState(); showNotification("NCLEX Slot Time", slot.label + " ka time ho gaya. Admin app open karke questions send karo."); } }, 30000);
}
async function registerPwa() { if ("serviceWorker" in navigator) { try { await navigator.serviceWorker.register("sw.js"); } catch {} } }
async function enableNotifications() { if (!("Notification" in window)) return alert("Notifications is browser me supported nahi hain."); const permission = await Notification.requestPermission(); if (permission === "granted") showNotification("NCLEX Practice", "Notifications enabled."); }
async function showNotification(title, body) { if (!("Notification" in window) || Notification.permission !== "granted") return; const reg = await navigator.serviceWorker?.ready.catch(() => null); if (reg?.showNotification) reg.showNotification(title, { body, icon: "icons/icon.svg", badge: "icons/icon.svg", data: { url: ROLE === "admin" ? "admin.html" : "index.html" } }); else new Notification(title, { body }); }
function copyStudentLink() { const url = new URL("index.html", location.href).href; navigator.clipboard?.writeText(url); $("studentLinkLabel").textContent = url; }
function fillSelect(select, options) { select.innerHTML = options.map(o => '<option value="' + escapeHtml(o.value) + '">' + escapeHtml(o.label) + '</option>').join(""); }
function arraysEqual(a, b) { return a.length === b.length && a.every(item => b.includes(item)); }
function todayKey() { return new Date().toLocaleDateString("en-CA"); }
function loadState() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; } }
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c])); }
function $(id) { return document.getElementById(id); }
