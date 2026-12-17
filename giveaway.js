/* Christmas giveaway (سحب الميلاد) — shared settings and helpers.
   Used by giveaway.html (students + live draw) and giveaway-admin.html (team).
   Needs firebase-init.js loaded first. */
const GW = {
  id: "xmas2026",
  startsAt: new Date("2026-12-17T00:00:00+02:00"),  // friends' accounts must be created after this to count as invites
  closesAt: new Date("2026-12-23T23:59:00+02:00"),
  drawAt:   new Date("2026-12-24T20:00:00+02:00"),
  prizeExpires: "2027-01-31T23:59:00+02:00",         // discount prizes valid until
  consolation: { pct: 15, expires: "2026-12-31T23:59:00+02:00" },
  ticketsByLevel: { Basic: 1, Classic: 2, Gold: 3, Platinum: 4 },
  minViewersToShow: 50,
  // 1 = grand prize. The draw runs from 10 up to 1.
  prizes: [
    { id: 1,  ar: "خصم 50% على دورة BIM Coordinator", en: "50% off the BIM Coordinator course", kind: "discount", course: "BIM Coordinator", pct: 50 },
    { id: 2,  ar: "دورة مجانية: AutoCAD أو Photoshop أو Illustrator", en: "A free course: AutoCAD, Photoshop or Illustrator", kind: "manual" },
    { id: 3,  ar: "خصم 30% على أي دورة", en: "30% off any course", kind: "discount", course: "*", pct: 30 },
    { id: 4,  ar: "خصم 25% على أي دورة", en: "25% off any course", kind: "discount", course: "*", pct: 25 },
    { id: 5,  ar: "جلسة لتطوير السيرة الذاتية وملف الأعمال", en: "A CV and portfolio session", kind: "manual" },
    { id: 6,  ar: "خصم 20% على خدمات Academic Collaboration", en: "20% off Academic Collaboration services", kind: "manual" },
    { id: 7,  ar: "1,000 نقطة", en: "1,000 points", kind: "points", points: 1000 },
    { id: 8,  ar: "750 نقطة",   en: "750 points",   kind: "points", points: 750 },
    { id: 9,  ar: "500 نقطة",   en: "500 points",   kind: "points", points: 500 },
    { id: 10, ar: "250 نقطة",   en: "250 points",   kind: "points", points: 250 }
  ]
};

function gwRef() { return db.collection("giveaways").doc(GW.id); }
function gwPrize(id) { return GW.prizes.find(p => p.id === id); }

// Phones are matched on their last 8 digits, so "+961 71 967 714" and "71967714" are the same person.
function gwPhoneKey(phone) {
  const d = String(phone || "").replace(/\D/g, "");
  return d.length >= 7 ? d.slice(-8) : "";
}

// "Mohammad Khaled Ali" -> "Mohammad A."  (names are never shown in full on public screens)
function gwMaskName(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "—";
  if (parts.length === 1) return parts[0];
  return parts[0] + " " + parts[parts.length - 1].charAt(0) + ".";
}

function gwTicketLabel(n) { return "#" + String(n).padStart(4, "0"); }

function gwLevelTickets(points) {
  return GW.ticketsByLevel[computeLevel(points).name] || 1;
}

function gwRandomInt(max) {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0] % max;
}

// Student joins the giveaway. Runs in the student's browser.
async function gwJoin({ instagram, facebook, inviterPhone, inviterStudentId }) {
  const user = auth.currentUser;
  if (!user) throw new Error("NOT_LOGGED_IN");
  const me = await getCurrentStudentData();
  if (!me) throw new Error("PROFILE_MISSING");
  const myKey = gwPhoneKey(me.phone);

  let referredByUid = "";
  const invKey = gwPhoneKey(inviterPhone);
  if (invKey && invKey !== myKey) {
    const p = await gwRef().collection("phones").doc(invKey).get();
    if (p.exists && p.data().uid !== user.uid) referredByUid = p.data().uid;
  }
  if (!referredByUid && inviterStudentId && inviterStudentId !== me.studentId) {
    const l = await db.collection("studentIdLookup").doc(String(inviterStudentId).trim()).get();
    if (l.exists && l.data().uid !== user.uid) referredByUid = l.data().uid;
  }

  const entry = {
    uid: user.uid,
    studentId: me.studentId || "",
    name: me.name || "",
    phone: me.phone || "",
    instagram: String(instagram || "").trim().replace(/^@/, ""),
    facebook: String(facebook || "").trim(),
    inviterPhone: String(inviterPhone || "").trim(),
    referredByUid,
    igVerified: false,
    fbVerified: false,
    excluded: false,
    joinedAt: firebase.firestore.FieldValue.serverTimestamp()
  };
  await gwRef().collection("entries").doc(user.uid).set(entry);

  if (myKey) {
    try { await gwRef().collection("phones").doc(myKey).set({ uid: user.uid, studentId: me.studentId || "" }); } catch (e) { /* phone already taken: the team will see it */ }
  }
  if (referredByUid) {
    try {
      await gwRef().collection("entries").doc(referredByUid).collection("referrals").doc(user.uid)
        .set({ name: gwMaskName(me.name), at: firebase.firestore.FieldValue.serverTimestamp() });
    } catch (e) { /* inviter has not joined yet: still counted from this entry at closing */ }
  }
  return entry;
}
