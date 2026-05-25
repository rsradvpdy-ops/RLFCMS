(function () {
  "use strict";

  const firebaseConfig = {
    useFirebase: false,
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
  };
  const supabaseConfig = {
    useSupabase: true,
    url: "https://xrlzlyplqhpouevvcyhk.supabase.co/rest/v1/",
    anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhybHpseXBscWhwb3VldnZjeWhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5MTcwNTAsImV4cCI6MjA5NDQ5MzA1MH0.QbVH4sytlOzzNe2eV7CVSH6lFcxFUf8iKCjqvY-TsAA",
    table: "rlfcms_data"
  };

  const STORAGE_KEY = "rlfcms-web-data-v1";
  const META_KEY = "rlfcms-web-meta-v1";
  const CLOUD_CONFIG_KEY = "rlfcms-cloud-config-v1";
  const LARGE_DB_KEY = "rlfcms-web-large-db-v1";
  const LARGE_DB_POINTER = "__indexeddb__";
  const SYNC_EVENT = "rlfcms-sync";
  const DEFAULT_ADMIN_PASSWORD = "Admin@1511";
  const LEGACY_ADMIN_PASSWORDS = ["Admin123"];
  const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  let cloudConfig = loadCloudConfig();
  applyCloudConfig(cloudConfig);
  const POLICY_TYPES = [
    "TW-Liability/Act Only",
    "TW-Package",
    "Pvt. Car Liability/Act Only",
    "Pvt. Car Package",
    "Commercial Liability/Act Only",
    "Commercial Package",
    "Misc. Policy",
    "Standalone OD",
    "Others"
  ];
  const POLICY_STATUSES = ["Pending", "Confirmed", "DOL Not Covered", "Bogus"];
  const OD_STATUSES = ["Pending", "Settled", "Partly Settled", "Repudiated"];
  const YES_NO = ["Yes", "No"];
  const YES_NO_NA = ["Yes", "No", "NA"];
  const CASE_TYPES = ["MACT", "WC"];
  const LOSS_TYPES = ["Injury", "Death", "TPPD"];
  const CLAIM_STATUSES = ["Pending", "Disposed", "DFD", "Appeal", "Execution"];
  const STAGES = ["Notice", "Counter", "Enquiry", "Evidence", "Arguments", "Order", "Disposed"];
  const VEHICLE_CATEGORIES = ["MCWG", "MCWoG", "LMV", "MMV", "HTV", "HTV + Hazardous"];
  const VEHICLE_TYPES = ["TW", "Pvt. Car", "GCV", "PCV", "Misc."];
  const VEHICLE_INVOLVEMENT_OPTIONS = ["Single Vehicle", "Two Vehicles", "Multiple Vehicles"];
  const CLAIM_FILED_OPTIONS = ["166 of MV Act", "163A of MV Act", "140 of MV Act", "164 of MV (Amended) Act", "22 of EC Act"];
  const DL_TYPES = ["MCWG", "MCWoG", "LMV", "LMV-T", "HTV", "HTV + Hazardous", "Others"];
  const PERMIT_TYPES = ["Not Applicable", "Goods Carrying", "National", "Stage Carriage (Bus)", "Contract Carriage (Taxi & Cab)", "Special", "Temporary", "Others"];
  const LEGAL_RELATIONS = ["Spouse", "Son", "Daughter", "Mother", "Father", "Siblings", "Others"];
  const GENDERS = ["Male", "Female", "Other"];
  const MAIL_FREQUENCIES = ["Daily", "Weekly", "Fortnight", "Monthly"];
  const USER_ROLES = ["Admin", "Advocate", "Staff", "Legal Officer", "Others"];
  const CLOUD_PROVIDERS = ["Supabase", "Firebase", "PocketBase", "Appwrite", "Local Browser"];
  const CLOSURE_TYPES = ["Court Award", "Pay & Recover", "Lok Adalat Award", "Exoneration on Merit", "Exoneration on Non-Merit"];
  const PECUNIARY_DAMAGE_HEADS = [
    "Medical expenses",
    "Future medical expenses",
    "Transportation expenses",
    "Extra nourishment expenses",
    "Attender / attendant charges",
    "Damage to clothes and articles",
    "Loss of income during treatment period",
    "Loss of earning during laid-up period",
    "Loss of future earning capacity",
    "Permanent disability affecting earning power",
    "Artificial limb / prosthesis expenses",
    "Physiotherapy / rehabilitation expenses",
    "Educational loss / loss of academic year",
    "Property damage / vehicle damage",
    "Funeral expenses",
    "Medical expenses before death",
    "Loss of dependency",
    "Loss of estate",
    "Future care / nursing expenses",
    "Misc. Amount"
  ];
  const NON_PECUNIARY_DAMAGE_HEADS = [
    "Pain and suffering",
    "Mental agony",
    "Mental shock and trauma",
    "Loss of amenities of life",
    "Loss of enjoyment of life",
    "Permanent disability",
    "Functional disability",
    "Disfigurement",
    "Loss of expectation of life",
    "Loss of marital prospects",
    "Loss of consortium (spousal consortium)",
    "Parental consortium",
    "Filial consortium",
    "Loss of love and affection",
    "Loss of happiness",
    "Loss of comfort and convenience",
    "Loss of expectancy of life",
    "Shortening of life span",
    "Inconvenience, hardship, discomfort, disappointment and frustration",
    "Misc. Amount"
  ];
  const EXPORT_CATEGORIES = [
    "Claimant Advocate Details",
    "Company Details",
    "Investigator Details",
    "MACT Details",
    "Claim Details",
    "Hearing Details",
    "Documents Status",
    "Master Data"
  ];
  const DOC_NAMES = [
    "Summon",
    "Claim Petition",
    "Investigation Report",
    "Accident Register",
    "IP Records",
    "Discharge Summary",
    "Disability Certificate",
    "Death Certificate/Summary",
    "Medical Bills",
    "RC/FC",
    "Policy",
    "Permit",
    "Driving License",
    "FIR",
    "Rough Sketch",
    "161 Statements",
    "MVI Reports",
    "Chargesheet",
    "Criminal Court Judgment",
    "Vakalat",
    "Counter Statement",
    "Proof/Chief Affidavit",
    "Written Argument",
    "Set-aside Application, If any",
    "170 Application",
    "Legalheir Certificate",
    "Award Copy",
    "Legal Opinion",
    "Deposit Receipt"
  ];
  const FILING_NAMES = ["Vakalat", "Counter", "Set-Aside", "Proof Affidavit", "Written Arguments", "Other Documents"];
  const VICTIM_POSITION_OPTIONS = [
    "Pedestrian",
    "Push Cart Vendor",
    "Cyclist",
    "Third Party Driver (TP Driver)",
    "Insured Vehicle Driver (IV Driver)",
    "Third Party Occupant (TP Occupant)",
    "Insured Vehicle Occupant (IV Occupant)",
    "Others"
  ];
  const REQUIRED_NEW_CLAIM_FIELDS = [
    ["Status", "status"],
    ["Case Type", "caseType"],
    ["Loss Type", "lossType"],
    ["Case Number", "caseNo"],
    ["Case Year", "caseYear"],
    ["Court Name", "court"],
    ["Court Location", "courtPlace"],
    ["Claimant Name", "claimant"],
    ["Age", "claimantAge"],
    ["Occupation", "claimantOccupation"],
    ["Claimed Income (per month)", "claimedIncome"],
    ["Claimant Advocate Name", "claimantAdvocate"],
    ["Insured Name", "insuredName"],
    ["Insurer Name", "insurerName"],
    ["Claim Filed U/s.", "claimFiledUs"],
    ["IV Reg. No.", "vehicle"],
    ["No. of Vehicle/s Involved", "vehicleInvolved"],
    ["TP Vehicle Category", "tpVehicleCategory"],
    ["IV Category", "ivVehicleCategory"],
    ["Claim Amount", "amount"],
    ["Accident Date", "accidentDate"],
    ["Filing Date", "filingDate"],
    ["Police Station Name", "policeStationName"],
    ["FIR Number", "firNumber"],
    ["Case Brief as per Claim Petition", "caseBrief"]
  ];

  const state = {
    db: loadDb(),
    view: "home",
    user: null,
    activeClaimId: null,
    activeClaimMainTab: "add",
    activeClaimTab: "claim",
    selected: {},
    filters: {},
    loginCaptcha: createCaptcha(),
    loginDraft: { id: "", password: "", captcha: "" },
    sessionId: "",
    homeFilter: null,
    activeStakeholderTab: "company",
    detailEdit: {},
    editingStakeholder: {},
    editingRow: {},
    draftClaim: null,
    pendingMactDocument: null,
    missingClaimFields: [],
    dmsFilter: "All Documents",
    dmsSearch: "",
    activeBackupTab: "backup",
    cloudSyncStatus: "Not synced",
    cloudTransferProgress: 0,
    localBrowserTransferReady: false,
    userEditMode: false,
    dirtySource: `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,
    remote: null,
    applyingRemote: false,
    localDirty: loadMeta().localDirty,
    lastLocalChangeAt: loadMeta().lastLocalChangeAt,
    lastRemoteUpdatedAt: loadMeta().lastRemoteUpdatedAt
  };

  const channel = "BroadcastChannel" in window ? new BroadcastChannel(SYNC_EVENT) : null;
  if (channel) {
    channel.onmessage = (event) => {
      if (event.data && event.data.type === "db" && event.data.source !== state.dirtySource) {
        if (isUserEditing()) return;
        state.db = mergeDb(state.db, event.data.db, { preferRemote: true });
        saveLocal(false);
        if (enforceActiveSession("This user ID was opened in another browser. This page has been logged out.")) return;
        render();
      }
    };
  }

  function defaultDb() {
    return {
      users: [defaultAdminUser()],
      claims: [],
      companies: [],
      advocates: [],
      investigators: [],
      mactLocations: [],
      claimLocks: [],
      deletedItems: [],
      activeSessions: {}
    };
  }

  function defaultAdminUser() {
    return {
      name: "Administrator",
      role: "Admin",
      id: "Admin",
      password: DEFAULT_ADMIN_PASSWORD,
      email: "",
      mobile: "",
      mailFrequency: "Daily",
      mailStartDate: "",
      pushMail: false,
      active: true
    };
  }

  function normalizeDb(data) {
    const db = data && typeof data === "object" ? data : defaultDb();
    db.users = Array.isArray(db.users) ? db.users : [];
    const admin = db.users.find((u) => String(u.id || "").toLowerCase() === "admin");
    if (!admin) db.users.unshift(defaultAdminUser());
    else Object.assign(admin, {
      name: admin.name || "Administrator",
      role: admin.role || "Admin",
      id: admin.id || "Admin",
      password: !admin.password || LEGACY_ADMIN_PASSWORDS.includes(admin.password) ? DEFAULT_ADMIN_PASSWORD : admin.password,
      mobile: admin.mobile || "",
      active: admin.active !== false
    });
    db.users.forEach((user) => {
      user.mobile = user.mobile || "";
      user.email = user.email || "";
      user.companyName = user.companyName || "";
    });
    db.deletedItems = Array.isArray(db.deletedItems) ? db.deletedItems : [];
    db.claims = db.claims || [];
    db.claims = db.claims.filter((claim) => !isTestClaimRow(claim));
    db.claims.forEach((claim) => {
      claim.documents = normalizeDocuments(claim.documents);
      claim.additionalDocuments = normalizeAdditionalDocuments(claim.additionalDocuments);
      claim.additionalFilingDetails = normalizeAdditionalFilingDetails(claim.additionalFilingDetails);
      claim.investigationCaseBrief = claim.investigationCaseBrief || "";
    });
    db.companies = (db.companies || []).filter((row) => !isTestNamedRow(row, ["name", "legalOfficer"]));
    db.advocates = (db.advocates || []).filter((row) => !isTestNamedRow(row, ["name", "place"]));
    db.investigators = (db.investigators || []).filter((row) => !isTestNamedRow(row, ["name", "place"]));
    db.mactLocations = (db.mactLocations || []).filter((row) => !isTestNamedRow(row, ["mactName", "payeeName"]));
    db.users = db.users.filter((user) => !isTesterUserRow(user));
    db.claimLocks = Array.isArray(db.claimLocks) ? db.claimLocks : [];
    db.activeSessions = db.activeSessions && typeof db.activeSessions === "object" ? db.activeSessions : {};
    removeDeletedRowsFromDb(db);
    removeDeletedFilesFromDb(db);
    return db;
  }

  function cleanDbForSync(db) {
    return normalizeDb(JSON.parse(JSON.stringify(db || defaultDb())));
  }

  function cloudDbForSync(db) {
    return JSON.parse(JSON.stringify(cleanDbForSync(db), (key, value) => {
      if (key === "dataUrl") return undefined;
      return value;
    }));
  }

  function isTestClaimRow(claim) {
    const values = [
      claim?.refNumber,
      claim?.claimNo,
      claim?.caseNo,
      claim?.claimant,
      claim?.insuredName,
      claim?.caseBrief
    ].map((value) => String(value || "").trim().toLowerCase());
    return values.some((value) => value === "test" || value === "testing" || value === "test claim" || value === "testing claim" || value.includes("test claim"));
  }

  function isTesterUserRow(user) {
    const id = String(user?.id || "").trim().toLowerCase();
    const name = String(user?.name || "").trim().toLowerCase();
    if (id === "admin") return false;
    return ["test", "tester", "testing"].includes(id)
      || ["test", "tester", "testing"].includes(name)
      || id.includes("test")
      || name.includes("test")
      || id.includes("tester")
      || name.includes("tester");
  }

  function isTestNamedRow(row, keys) {
    return keys.some((key) => {
      const value = String(row?.[key] || "").trim().toLowerCase();
      return value === "test"
        || value === "testing"
        || value.startsWith("test ")
        || value.startsWith("testing ")
        || value.includes(" tester")
        || value.includes("test company")
        || value.includes("test advocate")
        || value.includes("test investigator")
        || value.includes("test mact");
    });
  }

  function normalizeDocuments(documents) {
    const rows = Array.isArray(documents) ? documents : [];
    return DOC_NAMES.map((name) => {
      const match = rows.find((doc) => doc && doc.name === name);
      return { name, files: Array.isArray(match?.files) ? match.files : [] };
    });
  }

  function normalizeAdditionalDocuments(documents) {
    if (!Array.isArray(documents)) return [];
    return documents
      .filter((doc) => doc && (doc.name || (Array.isArray(doc.files) && doc.files.length)))
      .map((doc) => ({
        id: doc.id || uid("other-doc"),
        name: doc.name || "Additional Document",
        files: Array.isArray(doc.files) ? doc.files : []
      }));
  }

  function findDocumentSlot(claim, name) {
    const docName = (name || "").trim();
    if (!claim || !docName) return null;
    claim.documents = normalizeDocuments(claim.documents);
    const standardIndex = claim.documents.findIndex((doc) => doc.name.toLowerCase() === docName.toLowerCase());
    if (standardIndex >= 0) return { kind: "standard", index: standardIndex, doc: claim.documents[standardIndex] };
    claim.additionalDocuments = normalizeAdditionalDocuments(claim.additionalDocuments);
    let additionalIndex = claim.additionalDocuments.findIndex((doc) => doc.name.toLowerCase() === docName.toLowerCase());
    if (additionalIndex < 0) {
      claim.additionalDocuments.push({ id: uid("other-doc"), name: docName, files: [] });
      additionalIndex = claim.additionalDocuments.length - 1;
    }
    return { kind: "additional", index: additionalIndex, doc: claim.additionalDocuments[additionalIndex] };
  }

  function normalizeAdditionalFilingDetails(rows) {
    if (!Array.isArray(rows)) return [];
    return rows
      .filter((row) => row && (row.name || row.receivedDate || row.filingDate || (Array.isArray(row.files) && row.files.length)))
      .map((row) => ({
        id: row.id || uid("filing-doc"),
        name: row.name || "Additional Document",
        receivedDate: row.receivedDate || "",
        filingDate: row.filingDate || "",
        files: Array.isArray(row.files) ? row.files : []
      }));
  }

  function deletedFileIds(db) {
    return new Set((db?.deletedItems || [])
      .map((item) => item?.payload?.id)
      .filter(Boolean));
  }

  function deletedIdsByArea(db, area) {
    return new Set((db?.deletedItems || [])
      .filter((item) => item?.restore?.area === area)
      .map((item) => item?.payload?.id)
      .filter(Boolean));
  }

  function removeDeletedRowsFromDb(db) {
    const deletedClaimIds = deletedIdsByArea(db, "claim");
    if (deletedClaimIds.size) db.claims = (db.claims || []).filter((claim) => !deletedClaimIds.has(claim?.id));
    const deletedStakeholderIds = new Map();
    (db.deletedItems || [])
      .filter((item) => item?.restore?.area === "stakeholder" && item?.restore?.collection && item?.payload?.id)
      .forEach((item) => {
        const ids = deletedStakeholderIds.get(item.restore.collection) || new Set();
        ids.add(item.payload.id);
        deletedStakeholderIds.set(item.restore.collection, ids);
      });
    deletedStakeholderIds.forEach((ids, collection) => {
      if (Array.isArray(db[collection])) db[collection] = db[collection].filter((row) => !ids.has(row?.id));
    });
    const deletedUserIds = deletedIdsByArea(db, "user");
    if (deletedUserIds.size) db.users = (db.users || []).filter((user) => !deletedUserIds.has(user?.id));
    return db;
  }

  function filterDeletedFiles(files, deletedIds) {
    if (!deletedIds || !deletedIds.size) return Array.isArray(files) ? files : [];
    return (Array.isArray(files) ? files : []).filter((file) => !file?.id || !deletedIds.has(file.id));
  }

  function removeDeletedFilesFromDb(db) {
    const deletedIds = deletedFileIds(db);
    if (!deletedIds.size) return db;
    (db.claims || []).forEach((claim) => {
      claim.documents = normalizeDocuments(claim.documents).map((doc) => ({
        ...doc,
        files: filterDeletedFiles(doc.files, deletedIds)
      }));
      claim.additionalDocuments = normalizeAdditionalDocuments(claim.additionalDocuments)
        .map((doc) => ({ ...doc, files: filterDeletedFiles(doc.files, deletedIds) }))
        .filter((doc) => doc.name || doc.files.length);
      claim.additionalFilingDetails = normalizeAdditionalFilingDetails(claim.additionalFilingDetails)
        .map((row) => ({ ...row, files: filterDeletedFiles(row.files, deletedIds) }));
      ["orderCopies", "legalOpinions"].forEach((key) => {
        claim[key] = filterDeletedFiles(claim[key], deletedIds);
      });
    });
    return db;
  }

  function mergeDb(localData, remoteData, options = {}) {
    const preferRemote = !!options.preferRemote;
    const local = normalizeDb(localData);
    const remote = normalizeDb(remoteData);
    return normalizeDb({
      users: mergeByKey(local.users, remote.users, "id", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote),
      claims: mergeByKey(local.claims, remote.claims, "id", (localClaim, remoteClaim) => mergeClaims(localClaim, remoteClaim, preferRemote), preferRemote),
      companies: mergeByKey(local.companies, remote.companies, "id", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote),
      advocates: mergeByKey(local.advocates, remote.advocates, "id", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote),
      investigators: mergeByKey(local.investigators, remote.investigators, "id", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote),
      mactLocations: mergeByKey(local.mactLocations, remote.mactLocations, "id", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote),
      claimLocks: mergeByKey(local.claimLocks, remote.claimLocks, "claimId", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote),
      deletedItems: mergeByKey(local.deletedItems, remote.deletedItems, "id", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote),
      activeSessions: preferRemote
        ? { ...(local.activeSessions || {}), ...(remote.activeSessions || {}) }
        : { ...(remote.activeSessions || {}), ...(local.activeSessions || {}) }
    });
  }

  function mergeByKey(localRows, remoteRows, key, merger, preferRemote = false) {
    const merged = new Map();
    (remoteRows || []).forEach((row) => {
      if (row && row[key]) merged.set(row[key], row);
    });
    (localRows || []).forEach((row) => {
      if (!row || !row[key]) return;
      if (merged.has(row[key])) merged.set(row[key], merger(row, merged.get(row[key])));
      else merged.set(row[key], row);
    });
    return Array.from(merged.values());
  }

  function mergeObjects(local, remote, preferRemote = false) {
    return preferRemote ? { ...(local || {}), ...(remote || {}) } : { ...(remote || {}), ...(local || {}) };
  }

  function mergeClaims(local, remote, preferRemote = false) {
    const claim = mergeObjects(local, remote, preferRemote);
    claim.documents = mergeDocuments(local?.documents, remote?.documents, preferRemote);
    claim.additionalDocuments = mergeByKey(
      normalizeAdditionalDocuments(local?.additionalDocuments),
      normalizeAdditionalDocuments(remote?.additionalDocuments),
      "id",
      (localDoc, remoteDoc) => ({
        ...(preferRemote ? localDoc : remoteDoc),
        ...(preferRemote ? remoteDoc : localDoc),
        files: mergeByKey(localDoc.files || [], remoteDoc.files || [], "id", (localFile, remoteFile) => mergeObjects(localFile, remoteFile, preferRemote), preferRemote)
      }),
      preferRemote
    );
    claim.additionalFilingDetails = mergeByKey(
      normalizeAdditionalFilingDetails(local?.additionalFilingDetails),
      normalizeAdditionalFilingDetails(remote?.additionalFilingDetails),
      "id",
      (localRow, remoteRow) => ({
        ...(preferRemote ? localRow : remoteRow),
        ...(preferRemote ? remoteRow : localRow),
        files: mergeByKey(localRow.files || [], remoteRow.files || [], "id", (localFile, remoteFile) => mergeObjects(localFile, remoteFile, preferRemote), preferRemote)
      }),
      preferRemote
    );
    claim.orderCopies = mergeByKey(local?.orderCopies || [], remote?.orderCopies || [], "id", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote);
    claim.legalOpinions = mergeByKey(local?.legalOpinions || [], remote?.legalOpinions || [], "id", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote);
    claim.hearings = mergeByKey(local?.hearings || [], remote?.hearings || [], "id", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote);
    claim.injuries = mergeByKey(local?.injuries || [], remote?.injuries || [], "id", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote);
    claim.deaths = mergeByKey(local?.deaths || [], remote?.deaths || [], "id", (localRow, remoteRow) => mergeObjects(localRow, remoteRow, preferRemote), preferRemote);
    return claim;
  }

  function mergeDocuments(localDocs, remoteDocs, preferRemote = false) {
    const local = normalizeDocuments(localDocs);
    const remote = normalizeDocuments(remoteDocs);
    return DOC_NAMES.map((name) => {
      const localDoc = local.find((doc) => doc.name === name) || { name, files: [] };
      const remoteDoc = remote.find((doc) => doc.name === name) || { name, files: [] };
      return {
        name,
        files: mergeByKey(localDoc.files || [], remoteDoc.files || [], "id", (localFile, remoteFile) => mergeObjects(localFile, remoteFile, preferRemote), preferRemote)
      };
    });
  }

  function loadDb() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === LARGE_DB_POINTER) return defaultDb();
      return normalizeDb(raw ? JSON.parse(raw) : defaultDb());
    } catch (error) {
      return defaultDb();
    }
  }

  function saveLocal(broadcast = true, markDirty = false) {
    if (markDirty && !state.applyingRemote) {
      state.localDirty = true;
      state.lastLocalChangeAt = nowStamp();
      saveMeta();
    }
    try {
      state.db = cleanDbForSync(state.db);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.db));
    } catch (error) {
      if (isStorageQuotaError(error)) {
        saveLargeDb(state.db).catch((dbError) => {
          state.cloudSyncStatus = `Large local backup failed: ${dbError.message || dbError}`;
          console.warn("IndexedDB backup failed.", dbError);
        });
        try {
          localStorage.setItem(STORAGE_KEY, LARGE_DB_POINTER);
        } catch (pointerError) {
          console.warn("Unable to save local database pointer.", pointerError);
        }
      } else {
        throw error;
      }
    }
    if (broadcast && channel) channel.postMessage({ type: "db", db: state.db, source: state.dirtySource });
  }

  function isStorageQuotaError(error) {
    return error && (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED" || error.code === 22 || error.code === 1014);
  }

  function openLargeDb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("IndexedDB is not available in this browser."));
      const request = indexedDB.open("rlfcms-large-store", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("kv");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Unable to open IndexedDB."));
    });
  }

  async function saveLargeDb(db) {
    const store = await openLargeDb();
    return new Promise((resolve, reject) => {
      const tx = store.transaction("kv", "readwrite");
      tx.objectStore("kv").put(JSON.stringify(db), LARGE_DB_KEY);
      tx.oncomplete = () => {
        store.close();
        resolve();
      };
      tx.onerror = () => {
        store.close();
        reject(tx.error || new Error("Unable to save large local database."));
      };
    });
  }

  async function loadLargeDb() {
    if (localStorage.getItem(STORAGE_KEY) !== LARGE_DB_POINTER) return false;
    try {
      const store = await openLargeDb();
      const raw = await new Promise((resolve, reject) => {
        const tx = store.transaction("kv", "readonly");
        const request = tx.objectStore("kv").get(LARGE_DB_KEY);
        request.onsuccess = () => resolve(request.result || "");
        request.onerror = () => reject(request.error || new Error("Unable to read large local database."));
        tx.oncomplete = () => store.close();
      });
      if (!raw) return false;
      state.db = normalizeDb(JSON.parse(raw));
      state.cloudSyncStatus = "Large local data loaded from browser database.";
      return true;
    } catch (error) {
      state.cloudSyncStatus = `Large local data load failed: ${error.message || error}`;
      console.warn("IndexedDB load failed.", error);
      return false;
    }
  }

  async function startApp() {
    await loadLargeDb();
    render();
    initRealtime();
    initSupabase();
  }

  function persist() {
    saveLocal(true, true);
    pushRemote();
    render();
  }

  function clearRowSelections() {
    const hadSelection = Object.values(state.selected || {}).some(Boolean);
    if (!hadSelection) return false;
    state.selected = {};
    state.userEditMode = false;
    state.editingRow = {};
    state.editingStakeholder = {};
    return true;
  }

  function loadMeta() {
    try {
      const raw = localStorage.getItem(META_KEY);
      const meta = raw ? JSON.parse(raw) : {};
      return {
        localDirty: !!meta.localDirty,
        lastLocalChangeAt: meta.lastLocalChangeAt || "",
        lastRemoteUpdatedAt: meta.lastRemoteUpdatedAt || ""
      };
    } catch (error) {
      return { localDirty: false, lastLocalChangeAt: "", lastRemoteUpdatedAt: "" };
    }
  }

  function saveMeta() {
    localStorage.setItem(META_KEY, JSON.stringify({
      localDirty: !!state.localDirty,
      lastLocalChangeAt: state.lastLocalChangeAt || "",
      lastRemoteUpdatedAt: state.lastRemoteUpdatedAt || ""
    }));
  }

  function defaultCloudConfig() {
    return {
      provider: supabaseConfig.useSupabase ? "Supabase" : "Local Browser",
      storageName: "RLFCMS Supabase",
      supabaseUrl: supabaseConfig.url || "",
      supabaseAnonKey: supabaseConfig.anonKey || "",
      supabaseTable: supabaseConfig.table || "rlfcms_data",
      firebaseApiKey: firebaseConfig.apiKey || "",
      firebaseAuthDomain: firebaseConfig.authDomain || "",
      firebaseProjectId: firebaseConfig.projectId || "",
      firebaseAppId: firebaseConfig.appId || "",
      pocketbaseUrl: "",
      pocketbaseCollection: "rlfcms_data",
      pocketbaseRecordKey: "main",
      appwriteEndpoint: "",
      appwriteProjectId: "",
      appwriteDatabaseId: "",
      appwriteCollectionId: "",
      appwriteApiKey: "",
      appwriteDocumentId: "main",
      transferSourceProvider: "Supabase",
      transferTargetProvider: "PocketBase"
    };
  }

  function loadCloudConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(CLOUD_CONFIG_KEY) || "null");
      return { ...defaultCloudConfig(), ...(saved || {}) };
    } catch (error) {
      return defaultCloudConfig();
    }
  }

  function saveCloudConfig(config) {
    cloudConfig = { ...defaultCloudConfig(), ...(cloudConfig || {}), ...config };
    delete cloudConfig.pendingProvider;
    if (cloudConfig.provider === "Local Browser" && !cloudConfig.localBrowserTransferReady) {
      state.localBrowserTransferReady = false;
    }
    localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(cloudConfig));
    applyCloudConfig(cloudConfig);
  }

  function applyCloudConfig(config) {
    const provider = config.pendingProvider || config.provider || "Supabase";
    supabaseConfig.useSupabase = provider === "Supabase";
    supabaseConfig.url = config.supabaseUrl || supabaseConfig.url;
    supabaseConfig.anonKey = config.supabaseAnonKey || supabaseConfig.anonKey;
    supabaseConfig.table = config.supabaseTable || "rlfcms_data";
    firebaseConfig.useFirebase = provider === "Firebase";
    firebaseConfig.apiKey = config.firebaseApiKey || "";
    firebaseConfig.authDomain = config.firebaseAuthDomain || "";
    firebaseConfig.projectId = config.firebaseProjectId || "";
    firebaseConfig.appId = config.firebaseAppId || "";
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  async function initRealtime() {
    if (!firebaseConfig.useFirebase || !firebaseConfig.apiKey || !firebaseConfig.projectId) return;
    try {
      await loadScript("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js");
      await loadScript("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore-compat.js");
      const { useFirebase, ...appConfig } = firebaseConfig;
      const app = firebase.initializeApp(appConfig);
      const db = firebase.firestore(app);
      state.remote = db.collection("rlfcms").doc("main-data");
      state.remote.onSnapshot((snapshot) => {
        const payload = snapshot.data();
        if (!payload || !payload.db) return;
        if (state.localDirty) return;
        state.applyingRemote = true;
        state.db = mergeDb(state.db, payload.db, { preferRemote: true });
        saveLocal(true);
        state.applyingRemote = false;
        render();
      });
      await state.remote.set({ db: state.db, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
    } catch (error) {
      console.warn("Firebase realtime sync is not available.", error);
    }
  }

  function pushRemote() {
    const provider = cloudConfig.provider || "Supabase";
    state.db = cleanDbForSync(state.db);
    if (provider === "Supabase") return pushSupabase();
    if (provider === "Firebase" && state.remote && !state.applyingRemote) {
      return state.remote.set({ db: state.db, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).catch((error) => {
        state.cloudSyncStatus = `Firebase save failed: ${error.message || error}`;
        console.warn("Firebase save failed.", error);
      });
    }
    if (provider === "PocketBase" || provider === "Appwrite") {
      return writeCloudProvider(provider, state.db).catch((error) => {
        state.cloudSyncStatus = `${provider} save failed: ${error.message || error}`;
        console.warn(`${provider} save failed.`, error);
      });
    }
  }

  async function initSupabase() {
    if (!supabaseConfig.useSupabase || !supabaseConfig.url || !supabaseConfig.anonKey) return;
    try {
      await pullSupabase();
      if (state.supabasePollTimer) clearInterval(state.supabasePollTimer);
      state.supabasePollTimer = setInterval(() => pullSupabase(), 10000);
      window.addEventListener("online", () => pullSupabase({ force: true }));
      window.addEventListener("focus", () => pullSupabase({ force: true }));
    } catch (error) {
      console.warn("Supabase data share is not available.", error);
    }
  }

  async function pullSupabase(options = {}) {
    const force = !!options.force;
    if (state.supabasePulling) return;
    if (state.applyingRemote) return;
    if (isUserEditing()) return;
    if (!force && isManagementView()) return;
    if (state.localDirty) {
      state.cloudSyncStatus = "Local changes waiting to sync";
      return;
    }
    state.supabasePulling = true;
    state.applyingRemote = true;
    try {
      const response = await fetchWithTimeout(`${supabaseEndpoint()}?id=eq.main&select=data,updated_at`, {
        headers: supabaseHeaders()
      });
      if (!response.ok) {
        state.cloudSyncStatus = `Cloud sync failed (${response.status}): ${await supabaseErrorText(response)}`;
        return;
      }
      const rows = await response.json();
      if (!rows[0] || !rows[0].data) return;
      const remoteUpdatedAt = rows[0].updated_at || "";
      const remoteDb = cleanDbForSync(rows[0].data);
      if (remoteUpdatedAt && state.lastRemoteUpdatedAt && remoteUpdatedAt <= state.lastRemoteUpdatedAt && !hasMoreDataRows(state.db, remoteDb)) return;
      const mergedDb = cleanDbForSync(mergeDb(state.db, remoteDb, { preferRemote: true }));
      const shouldBackfillRemote = hasMoreDataRows(mergedDb, remoteDb);
      state.db = mergedDb;
      state.lastRemoteUpdatedAt = remoteUpdatedAt;
      state.cloudSyncStatus = `Cloud storage synced${remoteUpdatedAt ? ` at ${formatDateTime(remoteUpdatedAt)}` : ""}`;
      saveLocal(true);
      saveMeta();
      if (enforceActiveSession("This user ID was opened in another browser. This page has been logged out.")) return;
      if (!isManagementView() || force) render();
      if (shouldBackfillRemote) setTimeout(() => pushSupabase(), 300);
    } catch (error) {
      state.cloudSyncStatus = `Cloud sync failed: ${error.message || error}`;
      console.warn("Supabase pull failed.", error);
    } finally {
      state.applyingRemote = false;
      state.supabasePulling = false;
    }
  }

  function isUserEditing() {
    const el = document.activeElement;
    if (!el) return false;
    return !!el.closest("form") && ["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName);
  }

  function isManagementView() {
    return ["stakeholders", "users", "backup"].includes(state.view);
  }

  function hasMoreDataRows(localDb, remoteDb) {
    const keys = ["users", "claims", "companies", "advocates", "investigators", "mactLocations", "deletedItems"];
    return keys.some((key) => (localDb?.[key] || []).length > (remoteDb?.[key] || []).length);
  }

  async function pushSupabase() {
    if (state.applyingRemote && !await waitForRemoteIdle()) {
      state.cloudSyncStatus = "Cloud sync is busy. Please try again after the current cloud update finishes.";
      return false;
    }
    if (state.supabasePushing) {
      state.pendingSupabasePush = true;
      state.cloudSyncStatus = "Cloud sync queued.";
      return false;
    }
    state.supabasePushing = true;
    try {
      state.db = cleanDbForSync(state.db);
      const payload = { id: "main", data: cloudDbForSync(state.db), updated_at: new Date().toISOString() };
      let failure = "";
      let response = await fetchWithTimeout(`${supabaseEndpoint()}?on_conflict=id`, {
        method: "POST",
        headers: { ...supabaseHeaders(), Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify(payload)
      }, 60000);
      if (!response.ok) {
        failure = await supabaseErrorText(response);
        response = await fetchWithTimeout(`${supabaseEndpoint()}?id=eq.main`, {
          method: "PATCH",
          headers: { ...supabaseHeaders(), Prefer: "return=minimal" },
          body: JSON.stringify(payload)
        }, 60000);
        if (!response.ok) failure = await supabaseErrorText(response) || failure;
      }
      if (response.ok) {
        state.localDirty = false;
        state.lastRemoteUpdatedAt = payload.updated_at;
        saveMeta();
      }
      state.cloudSyncStatus = response.ok ? `Cloud storage synced at ${formatDateTime(payload.updated_at)}. Claim data synced; uploaded file contents stay local.` : `Cloud sync failed (${response.status}): ${failure}`;
      return response.ok;
    } catch (error) {
      state.cloudSyncStatus = `Cloud sync failed: ${error.message || error}`;
      console.warn("Supabase save failed.", error);
      return false;
    } finally {
      state.supabasePushing = false;
      if (state.pendingSupabasePush) {
        state.pendingSupabasePush = false;
        setTimeout(() => pushSupabase(), 250);
      }
    }
  }

  function fetchWithTimeout(url, options = {}, timeoutMs = 20000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer));
  }

  function cloudJsonHeaders(provider) {
    if (provider === "PocketBase") return { "Content-Type": "application/json" };
    if (provider === "Appwrite") {
      const headers = {
        "Content-Type": "application/json",
        "X-Appwrite-Project": cloudConfig.appwriteProjectId || ""
      };
      if (cloudConfig.appwriteApiKey) headers["X-Appwrite-Key"] = cloudConfig.appwriteApiKey;
      return headers;
    }
    return { "Content-Type": "application/json" };
  }

  function providerBaseUrl(provider) {
    if (provider === "PocketBase") return (cloudConfig.pocketbaseUrl || "").replace(/\/$/, "");
    if (provider === "Appwrite") return (cloudConfig.appwriteEndpoint || "").replace(/\/$/, "");
    return "";
  }

  async function readCloudProvider(provider) {
    if (provider === "Local Browser") return cleanDbForSync(state.db);
    if (provider === "Supabase") {
      const response = await fetchWithTimeout(`${supabaseEndpoint()}?id=eq.main&select=data,updated_at`, { headers: supabaseHeaders() });
      if (!response.ok) throw new Error(`Supabase read failed (${response.status}): ${await supabaseErrorText(response)}`);
      const rows = await response.json();
      return cleanDbForSync(rows[0]?.data || state.db);
    }
    if (provider === "Firebase") return readFirebaseProvider();
    if (provider === "PocketBase") return readPocketBaseProvider();
    if (provider === "Appwrite") return readAppwriteProvider();
    throw new Error(`Unsupported provider: ${provider}`);
  }

  async function writeCloudProvider(provider, db) {
    const cleanDb = cleanDbForSync(db);
    if (provider === "Local Browser") {
      state.db = cleanDb;
      saveLocal(true, true);
      return true;
    }
    if (provider === "Supabase") return writeSupabaseProvider(cleanDb);
    if (provider === "Firebase") return writeFirebaseProvider(cleanDb);
    if (provider === "PocketBase") return writePocketBaseProvider(cleanDb);
    if (provider === "Appwrite") return writeAppwriteProvider(cleanDb);
    throw new Error(`Unsupported provider: ${provider}`);
  }

  async function writeSupabaseProvider(db) {
    const payload = { id: "main", data: cloudDbForSync(db), updated_at: new Date().toISOString() };
    let response = await fetchWithTimeout(`${supabaseEndpoint()}?on_conflict=id`, {
      method: "POST",
      headers: { ...supabaseHeaders(), Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify(payload)
    }, 60000);
    if (!response.ok) {
      response = await fetchWithTimeout(`${supabaseEndpoint()}?id=eq.main`, {
        method: "PATCH",
        headers: { ...supabaseHeaders(), Prefer: "return=minimal" },
        body: JSON.stringify(payload)
      }, 60000);
    }
    if (!response.ok) throw new Error(`Supabase write failed (${response.status}): ${await supabaseErrorText(response)}`);
    return true;
  }

  async function firebaseDb() {
    if (!cloudConfig.firebaseApiKey || !cloudConfig.firebaseProjectId || !cloudConfig.firebaseAppId) {
      throw new Error("Firebase API key, project ID, and app ID are required.");
    }
    await loadScriptOnce("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js");
    await loadScriptOnce("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore-compat.js");
    const appName = "rlfcms-cloud-transfer";
    const existing = firebase.apps.find((app) => app.name === appName);
    const app = existing || firebase.initializeApp({
      apiKey: cloudConfig.firebaseApiKey,
      authDomain: cloudConfig.firebaseAuthDomain,
      projectId: cloudConfig.firebaseProjectId,
      appId: cloudConfig.firebaseAppId
    }, appName);
    return firebase.firestore(app);
  }

  async function readFirebaseProvider() {
    const db = await firebaseDb();
    const snapshot = await db.collection("rlfcms").doc("main-data").get();
    return normalizeDb(snapshot.data()?.db || state.db);
  }

  async function writeFirebaseProvider(db) {
    const firestore = await firebaseDb();
    await firestore.collection("rlfcms").doc("main-data").set({
      db: normalizeDb(db),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
    return true;
  }

  async function readPocketBaseProvider() {
    const base = providerBaseUrl("PocketBase");
    const collection = cloudConfig.pocketbaseCollection || "rlfcms_data";
    const key = cloudConfig.pocketbaseRecordKey || "main";
    if (!base) throw new Error("PocketBase URL is required.");
    const url = `${base}/api/collections/${encodeURIComponent(collection)}/records?filter=${encodeURIComponent(`recordKey="${key}"`)}&perPage=1`;
    const response = await fetchWithTimeout(url, { headers: cloudJsonHeaders("PocketBase") });
    if (!response.ok) throw new Error(`PocketBase read failed (${response.status}): ${await response.text()}`);
    const payload = await response.json();
    return normalizeDb(payload.items?.[0]?.data || state.db);
  }

  async function writePocketBaseProvider(db) {
    const base = providerBaseUrl("PocketBase");
    const collection = cloudConfig.pocketbaseCollection || "rlfcms_data";
    const key = cloudConfig.pocketbaseRecordKey || "main";
    if (!base) throw new Error("PocketBase URL is required.");
    const searchUrl = `${base}/api/collections/${encodeURIComponent(collection)}/records?filter=${encodeURIComponent(`recordKey="${key}"`)}&perPage=1`;
    const found = await fetchWithTimeout(searchUrl, { headers: cloudJsonHeaders("PocketBase") });
    const rows = found.ok ? await found.json() : { items: [] };
    const body = JSON.stringify({ recordKey: key, data: normalizeDb(db), updated_at: new Date().toISOString() });
    const id = rows.items?.[0]?.id;
    const url = id
      ? `${base}/api/collections/${encodeURIComponent(collection)}/records/${encodeURIComponent(id)}`
      : `${base}/api/collections/${encodeURIComponent(collection)}/records`;
    const response = await fetchWithTimeout(url, {
      method: id ? "PATCH" : "POST",
      headers: cloudJsonHeaders("PocketBase"),
      body
    });
    if (!response.ok) throw new Error(`PocketBase write failed (${response.status}): ${await response.text()}`);
    return true;
  }

  async function readAppwriteProvider() {
    const base = providerBaseUrl("Appwrite");
    const docId = cloudConfig.appwriteDocumentId || "main";
    if (!base || !cloudConfig.appwriteProjectId || !cloudConfig.appwriteDatabaseId || !cloudConfig.appwriteCollectionId) {
      throw new Error("Appwrite endpoint, project ID, database ID, and collection ID are required.");
    }
    const url = `${base}/v1/databases/${encodeURIComponent(cloudConfig.appwriteDatabaseId)}/collections/${encodeURIComponent(cloudConfig.appwriteCollectionId)}/documents/${encodeURIComponent(docId)}`;
    const response = await fetchWithTimeout(url, { headers: cloudJsonHeaders("Appwrite") });
    if (!response.ok) throw new Error(`Appwrite read failed (${response.status}): ${await response.text()}`);
    const payload = await response.json();
    return normalizeDb(typeof payload.data === "string" ? JSON.parse(payload.data) : payload.data || state.db);
  }

  async function writeAppwriteProvider(db) {
    const base = providerBaseUrl("Appwrite");
    const docId = cloudConfig.appwriteDocumentId || "main";
    if (!base || !cloudConfig.appwriteProjectId || !cloudConfig.appwriteDatabaseId || !cloudConfig.appwriteCollectionId) {
      throw new Error("Appwrite endpoint, project ID, database ID, and collection ID are required.");
    }
    const documentUrl = `${base}/v1/databases/${encodeURIComponent(cloudConfig.appwriteDatabaseId)}/collections/${encodeURIComponent(cloudConfig.appwriteCollectionId)}/documents/${encodeURIComponent(docId)}`;
    const bodyData = { data: JSON.stringify(normalizeDb(db)), updated_at: new Date().toISOString() };
    let response = await fetchWithTimeout(documentUrl, {
      method: "PATCH",
      headers: cloudJsonHeaders("Appwrite"),
      body: JSON.stringify({ data: bodyData })
    });
    if (response.status === 404) {
      const createUrl = `${base}/v1/databases/${encodeURIComponent(cloudConfig.appwriteDatabaseId)}/collections/${encodeURIComponent(cloudConfig.appwriteCollectionId)}/documents`;
      response = await fetchWithTimeout(createUrl, {
        method: "POST",
        headers: cloudJsonHeaders("Appwrite"),
        body: JSON.stringify({ documentId: docId, data: bodyData })
      });
    }
    if (!response.ok) throw new Error(`Appwrite write failed (${response.status}): ${await response.text()}`);
    return true;
  }

  function loadScriptOnce(src) {
    if (document.querySelector(`script[src="${src}"]`)) return Promise.resolve();
    return loadScript(src);
  }

  function waitForRemoteIdle(timeoutMs = 45000) {
    const startedAt = Date.now();
    return new Promise((resolve) => {
      const check = () => {
        if (!state.applyingRemote) return resolve(true);
        if (Date.now() - startedAt >= timeoutMs) return resolve(false);
        setTimeout(check, 250);
      };
      check();
    });
  }

  async function supabaseErrorText(response) {
    try {
      const payload = await response.clone().json();
      return payload.message || payload.details || payload.hint || JSON.stringify(payload);
    } catch (error) {
      try {
        return await response.text();
      } catch (textError) {
        return response.statusText || "Unknown Supabase error";
      }
    }
  }

  function supabaseEndpoint() {
    return `${supabaseConfig.url.replace(/\/$/, "")}/${supabaseConfig.table}`;
  }

  function supabaseHeaders() {
    return {
      apikey: supabaseConfig.anonKey,
      Authorization: `Bearer ${supabaseConfig.anonKey}`,
      "Content-Type": "application/json"
    };
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  function nowStamp() {
    return new Date().toISOString();
  }

  function formatDate(value) {
    if (!value) return "";
    const parts = value.split("-");
    return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : value;
  }

  function formatDateTime(value) {
    if (!value) return "";
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    }
    return formatDate(value);
  }

  function daysBetween(start, end) {
    const a = start ? new Date(start) : null;
    const b = end ? new Date(end) : null;
    if (!a || !b || Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return "";
    return Math.max(0, Math.floor((b.setHours(0, 0, 0, 0) - a.setHours(0, 0, 0, 0)) / 86400000));
  }

  function datePart(value) {
    return value ? String(value).slice(0, 10) : "";
  }

  function limitationStatus(accidentDate, filingDate) {
    const diff = daysBetween(accidentDate, filingDate);
    return diff !== "" && diff > 183 ? "Yes" : "No";
  }

  function delayStatus(diff) {
    return diff !== "" && Number(diff) >= 1 ? "Delay" : "No Delay";
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function csvEsc(value) {
    return `"${String(value ?? "").replace(/"/g, "\"\"")}"`;
  }

  function createCaptcha(length = 6) {
    let captcha = "";
    for (let i = 0; i < length; i += 1) {
      captcha += CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)];
    }
    return captcha;
  }

  function isLegalOfficer(user = state.user) {
    return String(user?.role || "").toLowerCase() === "legal officer";
  }

  function scopedCompany(user = state.user) {
    return String(user?.companyName || "").trim();
  }

  function companyMatchesClaim(claim, company) {
    if (!company) return true;
    return String(claim.insurerName || "").trim().toLowerCase() === String(company || "").trim().toLowerCase();
  }

  function visibleClaims() {
    if (isLegalOfficer() && !scopedCompany()) return [];
    const company = isLegalOfficer() ? scopedCompany() : "";
    return (state.db.claims || []).filter((claim) => companyMatchesClaim(claim, company));
  }

  function legalOfficerCompanyHiddenInput() {
    const company = scopedCompany();
    return isLegalOfficer() ? `<input type="hidden" name="company" value="${esc(company)}">` : "";
  }

  function companyFilterField(value = "") {
    const company = scopedCompany();
    if (isLegalOfficer()) {
      return `<div class="field"><label for="company">Company Name</label><input id="company" value="${esc(company)}" disabled>${legalOfficerCompanyHiddenInput()}</div>`;
    }
    return field("Company Name", "company", value, "text", state.db.companies.map((c) => c.name).filter(Boolean));
  }

  function uniqueOptions(values) {
    const seen = new Set();
    return values
      .map((value) => String(value || "").trim())
      .filter((value) => {
        const key = value.toLowerCase();
        if (!value || seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((a, b) => a.localeCompare(b));
  }

  function searchAdvocateOptions() {
    const claimAdvocates = visibleClaims().map((c) => c.claimantAdvocate);
    return uniqueOptions(isLegalOfficer()
      ? claimAdvocates
      : [
        ...(state.db.advocates || []).map((a) => a.name),
        ...claimAdvocates
      ]);
  }

  function legalOfficerNotice() {
    const company = scopedCompany();
    if (!isLegalOfficer()) return "";
    return company
      ? `<p class="status-line">Company access: ${esc(company)}</p>`
      : `<p class="notice">No company is assigned to this Legal Officer account. Ask Admin to set Default Company Name in User Management.</p>`;
  }

  function isReadOnlyClaimView() {
    return state.view === "claim" && state.activeClaimMainTab === "case" && (isLegalOfficer() || isClaimClosedLocked(currentClaim()));
  }

  function isClaimClosedLocked(claim = currentClaim()) {
    return !!claim?.closedAt && claim.reopenUnlocked !== true;
  }

  function canReopenClaim(claim = currentClaim()) {
    return isClaimClosedLocked(claim) && state.user?.role === "Admin";
  }

  function canOpenClaim(claim) {
    return !!claim && (!isLegalOfficer() || (!!scopedCompany() && companyMatchesClaim(claim, scopedCompany())));
  }

  function download(filename, text, type = "text/csv") {
    const blob = new Blob([text], { type: `${type};charset=utf-8` });
    downloadBlob(filename, blob);
  }

  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function openStoredFile(file) {
    if (!file || !file.dataUrl) return alert("No uploaded file is available to view.");
    try {
      const blob = dataUrlToBlob(file.dataUrl, file.type);
      const url = URL.createObjectURL(blob);
      showFilePreview(file, url);
    } catch (error) {
      console.warn("Stored document preview failed.", error);
      showFilePreview(file, file.dataUrl, false);
    }
  }

  function dataUrlToBlob(dataUrl, fallbackType = "") {
    const parts = String(dataUrl || "").split(",");
    if (parts.length < 2) throw new Error("Invalid stored file data.");
    const meta = parts[0] || "";
    const isBase64 = /;base64/i.test(meta);
    const type = (meta.match(/^data:([^;]+)/i) || [])[1] || fallbackType || "application/octet-stream";
    const raw = isBase64 ? atob(parts.slice(1).join(",")) : decodeURIComponent(parts.slice(1).join(","));
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i += 1) bytes[i] = raw.charCodeAt(i);
    return new Blob([bytes], { type });
  }

  function showFilePreview(file, url, revokeUrl = true) {
    const type = file.type || "";
    const canPreview = type.startsWith("image/") || type === "application/pdf" || type.startsWith("text/");
    const modal = document.createElement("div");
    modal.className = "modal-backdrop";
    modal.innerHTML = `<div class="modal-card file-preview-modal">
      <h3>${esc(file.name || "Uploaded Document")}</h3>
      ${canPreview ? `<iframe class="file-preview-frame" src="${esc(url)}" title="${esc(file.name || "Uploaded Document")}"></iframe>` : `<div class="file-preview-frame file-preview-empty"><p class="status-line">Preview is not available for this file type. Use Download to open it on this device.</p></div>`}
      <div class="actions"><a class="btn blue" href="${esc(url)}" target="_blank" rel="noopener">Open</a><a class="btn primary" href="${esc(url)}" download="${esc(file.name || "document")}">Download</a><button class="btn" type="button" data-modal-close>Close</button></div>
    </div>`;
    document.body.appendChild(modal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal || event.target.dataset.modalClose !== undefined) {
        modal.remove();
        if (revokeUrl) setTimeout(() => URL.revokeObjectURL(url), 500);
      }
    });
  }

  function closureTotals(data) {
    const closureType = data.closureType || "";
    const insurerShare = isExonerationClosure(closureType) ? 0 : Number(data.insurerShare || 0);
    if (closureType === "Lok Adalat Award") {
      const totalPayable = insurerShare.toFixed(2);
      return {
        totalDays: data.totalDays || "",
        remainingDays: data.remainingDays || "",
        interestAmount: data.interestAmount || "",
        totalPayable,
        insurerShare: totalPayable
      };
    }
    if (isExonerationClosure(closureType)) {
      return {
        totalDays: "",
        remainingDays: "",
        interestAmount: "",
        totalPayable: "0.00",
        insurerShare: "0.00"
      };
    }
    const totalDays = daysBetween(data.interestFrom, data.interestTo);
    const dismissal = Number(data.dismissalDays || 0);
    const remainingDays = totalDays === "" ? "" : Math.max(0, Number(totalDays) - dismissal);
    const interestAmount = remainingDays === "" ? "" : ((insurerShare * Number(data.rateOfInterest || 0) * Number(remainingDays)) / 36500).toFixed(2);
    const totalPayable = remainingDays === "" ? "" : (insurerShare + Number(interestAmount || 0) + Number(data.costAmount || 0)).toFixed(2);
    return {
      totalDays: totalDays === "" ? "" : String(totalDays),
      remainingDays: remainingDays === "" ? "" : String(remainingDays),
      interestAmount,
      totalPayable
    };
  }

  function isExonerationClosure(type) {
    return type === "Exoneration on Merit" || type === "Exoneration on Non-Merit";
  }

  function statusForClosureType(type) {
    if (type === "Exoneration on Non-Merit") return "DFD";
    if (["Court Award", "Pay & Recover", "Lok Adalat Award", "Exoneration on Merit"].includes(type)) return "Disposed";
    return "";
  }

  function compensationKey(label) {
    return label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  }

  function compensationFieldName(section, label) {
    return `compensation_${section}_${compensationKey(label)}`;
  }

  function normalizeCompensationHeads(claim) {
    const heads = claim.compensationHeads || {};
    return {
      pecuniary: { ...(heads.pecuniary || {}) },
      nonPecuniary: { ...(heads.nonPecuniary || {}) }
    };
  }

  function compensationSectionTotal(heads, section) {
    return Object.values(heads[section] || {})
      .reduce((sum, value) => sum + Number(value || 0), 0)
      .toFixed(2);
  }

  function compensationTotal(heads) {
    return (Number(compensationSectionTotal(heads, "pecuniary")) + Number(compensationSectionTotal(heads, "nonPecuniary")))
      .toFixed(2);
  }

  function compensationTotalField(label, name, value, extra = "") {
    return `<div class="field compensation-total-field ${extra}"><label for="${name}">${esc(label)}</label><input id="${name}" name="${name}" type="number" value="${esc(value)}" readonly></div>`;
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function field(label, name, value = "", type = "text", options = null, extra = "", step = "") {
    return fieldWithAttrs(label, name, value, type, options, extra, step, "");
  }

  function fieldWithAttrs(label, name, value = "", type = "text", options = null, extra = "", step = "", attrs = "") {
    const required = isMandatoryClaimField(name);
    const missing = isClaimValidationActive() && state.missingClaimFields.includes(name);
    const classes = ["field", extra, required ? "required-field" : "", missing ? "missing-field" : ""].filter(Boolean).join(" ");
    const labelText = `${esc(label)}${required ? ` <span class="required-star">*</span>` : ""}`;
    if (options) {
      return `<div class="${classes}"><label for="${name}">${labelText}</label><select id="${name}" name="${name}" ${attrs}>
        <option value="">Select</option>${options.map((o) => `<option value="${esc(o)}" ${o === value ? "selected" : ""}>${esc(o)}</option>`).join("")}
      </select></div>`;
    }
    const tag = type === "textarea"
      ? `<textarea id="${name}" name="${name}" ${attrs}>${esc(value)}</textarea>`
      : `<input id="${name}" name="${name}" type="${type}" value="${esc(value)}" ${step ? `step="${esc(step)}"` : ""} ${attrs}>`;
    return `<div class="${classes}"><label for="${name}">${labelText}</label>${tag}</div>`;
  }

  function isMandatoryClaimField(name) {
    if (isMandatoryClosureField(name)) return true;
    const listed = REQUIRED_NEW_CLAIM_FIELDS.some(([, key]) => key === name);
    if (!listed || state.view !== "claim") return false;
    if (["tpVehicleCategory", "tpVehicleType"].includes(name)) {
      const formVehicleInvolved = document.querySelector('[data-form="claim"] [name="vehicleInvolved"]')?.value;
      const claimVehicleInvolved = formVehicleInvolved || currentClaim()?.vehicleInvolved || state.draftClaim?.vehicleInvolved || "";
      if (claimVehicleInvolved === "Single Vehicle") return false;
    }
    if (state.activeClaimMainTab === "add") return true;
    const tab = state.activeClaimTab === "claim" ? "summary" : state.activeClaimTab;
    return state.activeClaimMainTab === "case" && tab === "summary" && !!state.detailEdit.summary;
  }

  function isClaimValidationActive() {
    const tab = state.activeClaimTab === "claim" ? "summary" : state.activeClaimTab;
    return state.view === "claim"
      && (state.activeClaimMainTab === "add"
        || (state.activeClaimMainTab === "case" && tab === "summary" && !!state.detailEdit.summary)
        || (state.activeClaimMainTab === "case" && tab === "closure"));
  }

  function closureRequiredFields(data = currentClaim() || {}) {
    const type = data.closureType || "";
    const showInterest = type === "Court Award" || type === "Pay & Recover" || !type;
    const fields = ["closureType", "judgeName", isExonerationClosure(type) ? "dateOfOrder" : "dateOfAward", "totalAward"];
    if (type === "Pay & Recover" || isExonerationClosure(type)) fields.push("closureReason");
    if (!isExonerationClosure(type)) fields.push("insurerShare");
    if (showInterest) {
      fields.push("rateOfInterest", "interestFrom", "interestTo", "dismissalDays", "costAmount");
    }
    return fields;
  }

  function isMandatoryClosureField(name) {
    const tab = state.activeClaimTab === "claim" ? "summary" : state.activeClaimTab;
    if (state.view !== "claim" || state.activeClaimMainTab !== "case" || tab !== "closure") return false;
    return closureRequiredFields({ ...(currentClaim() || {}), ...formValues(document.querySelector('[data-form="claim"]')) }).includes(name);
  }

  function yearOptions(start = 1990, extraYears = 1) {
    const end = new Date().getFullYear() + extraYears;
    const years = [];
    for (let year = end; year >= start; year -= 1) years.push(String(year));
    return years;
  }

  function claimFiledField(c) {
    const selected = String(c.claimFiledUs || "").split("/").map((x) => x.trim()).filter(Boolean);
    const required = isMandatoryClaimField("claimFiledUs");
    const missing = isClaimValidationActive() && state.missingClaimFields.includes("claimFiledUs");
    const caseType = c.caseType || "";
    return `<div class="field ${required ? "required-field" : ""} ${missing ? "missing-field" : ""}"><label for="claimFiledUs">Claim Filed U/s.${required ? ` <span class="required-star">*</span>` : ""}</label><select id="claimFiledUs" name="claimFiledUs" multiple size="5">
      ${CLAIM_FILED_OPTIONS.map((o) => `<option value="${esc(o)}" ${selected.includes(o) ? "selected" : ""} ${caseType === "MACT" && o === "22 of EC Act" ? "disabled" : ""}>${esc(o)}</option>`).join("")}
    </select></div>`;
  }

  function formValues(form) {
    const data = {};
    if (!form) return data;
    new FormData(form).forEach((value, key) => {
      if (key in data) data[key] = `${data[key]} / ${String(value).trim()}`;
      else data[key] = String(value).trim();
    });
    return data;
  }

  function formValuesIncludingDisabled(form) {
    const data = {};
    if (!form) return data;
    form.querySelectorAll("input[name], select[name], textarea[name]").forEach((el) => {
      if (el.type === "file" || el.type === "button" || el.type === "submit" || el.type === "reset") return;
      if ((el.type === "checkbox" || el.type === "radio") && !el.checked) return;
      const values = el.tagName === "SELECT" && el.multiple
        ? Array.from(el.selectedOptions).map((option) => option.value)
        : [el.value];
      values.forEach((value) => {
        const clean = String(value).trim();
        if (el.name in data) data[el.name] = `${data[el.name]} / ${clean}`;
        else data[el.name] = clean;
      });
    });
    return data;
  }

  function currentClaim() {
    return state.db.claims.find((claim) => claim.id === state.activeClaimId) || null;
  }

  function currentUserLockId() {
    return `${state.user?.id || ""}:${state.dirtySource}`;
  }

  function sessionKey(user = state.user) {
    return String(user?.id || "").trim().toLowerCase();
  }

  function startUserSession(user) {
    state.sessionId = uid("session");
    state.db.activeSessions = state.db.activeSessions || {};
    state.db.activeSessions[sessionKey(user)] = {
      sessionId: state.sessionId,
      userId: user.id || "",
      userName: user.name || user.id || "",
      startedAt: nowStamp()
    };
    clearUserClaimLocks(user.id);
    saveLocal(true, true);
    pushRemote();
  }

  function preserveCurrentSession(db) {
    if (!state.user || !state.sessionId) return db;
    db.activeSessions = db.activeSessions || {};
    db.activeSessions[sessionKey()] = {
      sessionId: state.sessionId,
      userId: state.user.id || "",
      userName: state.user.name || state.user.id || "",
      startedAt: nowStamp()
    };
    return db;
  }

  function enforceActiveSession(message = "This login was opened somewhere else. Please login again.") {
    if (!state.user || !state.sessionId) return false;
    const active = state.db.activeSessions?.[sessionKey()];
    if (!active || active.sessionId === state.sessionId) return false;
    state.user = null;
    state.sessionId = "";
    state.loginCaptcha = createCaptcha();
    state.loginDraft = { id: "", password: "", captcha: "" };
    state.view = "home";
    render();
    appAlert(message, "Logged Out");
    return true;
  }

  function activeClaimLock(claimId) {
    state.db.claimLocks = Array.isArray(state.db.claimLocks) ? state.db.claimLocks : [];
    const cutoff = Date.now() - (30 * 60 * 1000);
    state.db.claimLocks = state.db.claimLocks.filter((lock) => {
      const at = Date.parse(lock.updatedAt || lock.startedAt || "");
      return lock.claimId && (!at || at >= cutoff);
    });
    return state.db.claimLocks.find((lock) => lock.claimId === claimId) || null;
  }

  function sameUserId(a, b) {
    return String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase();
  }

  function clearUserClaimLocks(userId) {
    if (!userId) return;
    state.db.claimLocks = (state.db.claimLocks || []).filter((lock) => !sameUserId(lock.userId, userId));
  }

  function releaseClaimLock(claimId) {
    if (!claimId) return;
    state.db.claimLocks = (state.db.claimLocks || []).filter((lock) => {
      return !(lock.claimId === claimId && lock.lockId === currentUserLockId());
    });
  }

  async function acquireClaimLock(claimId) {
    if (!claimId) return false;
    const lock = activeClaimLock(claimId);
    if (lock && lock.lockId !== currentUserLockId() && !sameUserId(lock.userId, state.user?.id)) {
      await appAlert(`Another user is working on this claim: ${lock.userName || lock.userId || "Unknown user"} (${lock.userId || "No ID"}). Please try again after that user updates the claim.`, "Claim Locked");
      return false;
    }
    state.db.claimLocks = (state.db.claimLocks || []).filter((item) => item.claimId !== claimId);
    state.db.claimLocks.push({
      claimId,
      lockId: currentUserLockId(),
      userId: state.user?.id || "",
      userName: state.user?.name || state.user?.id || "",
      role: state.user?.role || "",
      startedAt: nowStamp(),
      updatedAt: nowStamp()
    });
    saveLocal(true, true);
    pushRemote();
    return true;
  }

  function blankClaim() {
    const now = new Date();
    const ref = `RLFCMS-${now.getFullYear()}-${String(state.db.claims.length + 1).padStart(4, "0")}`;
    return {
      id: uid("claim"),
      refNumber: ref,
      registrationDate: today(),
      category: "Insurance",
      status: "Pending",
      claimNo: "",
      caseType: "",
      lossType: "",
      caseNo: "",
      caseYear: "",
      court: "",
      courtPlace: "",
      claimant: "",
      claimantAge: "",
      claimantOccupation: "",
      claimedIncome: "",
      claimantAdvocate: "",
      claimantAdvocateContact: "",
      insuredName: "",
      insurerName: "",
      otherRespondent: "",
      vehicle: "",
      vehicleInvolved: "",
      accidentDate: "",
      filingDate: "",
      dateOfSummon: "",
      firstHearing: "",
      claimFiledUs: "",
      policeStationName: "",
      firNumber: "",
      investigatorName: "",
      investigatorNumber: "",
      hearingDate: "",
      stage: "",
      subStage: "",
      accidentDateTime: "",
      firDateTime: "",
      ivDriverName: "",
      policyNumber: "",
      policyType: "",
      policyStartDate: "",
      policyEndDate: "",
      closeProximity: "",
      policyStatus: "",
      policyValid: "",
      tpVehicleCategory: "",
      tpVehicleType: "",
      dlNumber: "",
      dlType: "",
      dlValidFrom: "",
      dlValidTo: "",
      dlIsValid: "",
      fcAvailable: "",
      fcValidFrom: "",
      fcValidTo: "",
      fcIsValid: "",
      permitNumber: "",
      permitType: "",
      permitValidFrom: "",
      permitValidTo: "",
      permitIsValid: "",
      accidentRegisterDateTime: "",
      accidentRegisterTat: "",
      accidentRegisterDelay: "",
      firTat: "",
      firDelay: "",
      limitationBarred: "",
      amount: "",
      cnrNumber: "",
      lastHearing: "",
      odReported: "",
      odClaimStatus: "Pending",
      odReason: "",
      claimCategory: "",
      contestLmType: "",
      additionalDefenses: "",
      investigatorContactNo: "",
      irReceivedDate: "",
      factsOfCase: "",
      caseBrief: "",
      investigationCaseBrief: "",
      internalNotes: "",
      victimPosition: "",
      judgeName: "",
      closureType: "",
      closureReason: "",
      dateOfAward: "",
      dateOfOrder: "",
      totalAward: "",
      insurerShare: "",
      rateOfInterest: "",
      interestFrom: "",
      interestTo: "",
      totalDays: "",
      dismissalDays: "",
      remainingDays: "",
      interestAmount: "",
      costAmount: "",
      totalPayable: "",
      compensationHeads: {},
      orderCopies: [],
      legalOpinions: [],
      connectedClaims: [],
      hearings: [],
      injuries: [],
      deaths: [],
      additionalDocuments: [],
      additionalFilingDetails: [],
      filings: FILING_NAMES.map((name) => ({ name, uploaded: "No", receiptDate: "", filingDate: "" })),
      documents: DOC_NAMES.map((name) => ({ name, files: [] }))
    };
  }

  function appLayout(body) {
    const nav = isLegalOfficer()
      ? [
        ["home", "Home"],
        ["search", "Search Claims"],
        ["export", "Export"]
      ]
      : [
        ["home", "Home"],
        ["claim", "Claim Registration"],
        ["search", "Search Claims"],
        ["stakeholders", "Stakeholder Details"],
        ["export", "Export"]
      ];
    if (!isLegalOfficer() && state.user && state.user.role === "Admin") nav.push(["users", "User Management"]);
    if (!isLegalOfficer() && state.user && state.user.role === "Admin") nav.push(["backup", "Vault Backup"]);
    return `<div class="app-shell">
      <aside class="sidebar">
        <div class="brand"><img class="sidebar-logo" src="assets/rsr-panel-logo.png" alt="RSR Law Firm logo"><span>RLFCMS</span></div>
        <div class="user-note">User: ${esc(state.user.name || state.user.id)} <span>(${esc(state.user.id)})</span></div>
        <nav class="nav">
          ${nav.map(([id, label]) => `<button type="button" data-nav="${id}" class="${(id === "claim" && state.view === "claim" && state.activeClaimMainTab === "add") || (id === "search" && state.view === "claim" && state.activeClaimMainTab === "case") || (id !== "claim" && state.view === id) ? "active" : ""}">${label}</button>`).join("")}
        </nav>
        <button class="logout" type="button" data-action="logout">Log out</button>
      </aside>
      <main class="main">
        <div class="top-title"><span>RSR Law Firm Claims Management System</span><small>(Motor Vehicles Act, 1988 &amp; Workmen's Compensation Act, 1923)</small></div>
        <div class="content">${body}</div>
      </main>
    </div>`;
  }

  function renderLogin() {
    const draft = state.loginDraft || {};
    return `<div class="login-shell">
      <div class="login-brand-panel">
        <div class="login-logo-row" aria-label="MACT RLFCMS EC">
          <div class="advocate-mark">MACT</div>
          <img class="login-main-logo" src="assets/rsr-login-logo.png" alt="RLFCMS logo">
          <div class="advocate-mark">EC</div>
        </div>
        <div class="login-about-title">About RLFCMS</div>
        <h1><span>RSR LAW FIRM</span><small>Claims Management System</small></h1>
        <p>RSR Law Firm Claims Management System (RLFCMS) is a professionally designed web-based legal management platform developed by Advocate Mr. R. Rajasekar, B.A., LL.B., in his capacity as a Panel Advocate for General Insurance Companies. The system is created to support insurance companies in the efficient handling of Third Party Motor Accident Claims and Workmen Compensation matters through a secure and centralized digital workspace. RLFCMS streamlines claim monitoring, case management, document handling, and legal workflow processes with improved accuracy and operational efficiency. The platform enables seamless coordination between legal teams and insurance companies while ensuring secure data management and systematic claim administration. Designed with practical litigation requirements in mind, RLFCMS enhances productivity, transparency, and professional case handling standards.</p>
      </div>
      <form class="login-card" data-form="login">
        <img class="login-card-logo" src="assets/rsr-login-logo.png" alt="RSR Law Firm Claims Management System logo">
        <h2>Secure Login</h2>
        ${field("User ID", "id", draft.id || "")}
        ${field("Password", "password", draft.password || "", "password")}
        <div class="captcha-box" aria-label="Login captcha">
          <div class="captcha-code">${esc(state.loginCaptcha)}</div>
          <button class="btn mini" type="button" data-action="refresh-captcha" title="Refresh captcha">Refresh</button>
        </div>
        ${field("Enter Captcha", "captcha", draft.captcha || "")}
        <div class="actions"><button class="btn blue" type="submit">Login</button></div>
      </form>
    </div>`;
  }

  function renderHome() {
    const claims = visibleClaims();
    const total = claims.length;
    const count = (fn) => claims.filter(fn).length;
    const current = today();
    const pending = count((c) => c.status === "Pending");
    const disposed = count((c) => c.status === "Disposed");
    const past = count((c) => c.hearingDate && c.hearingDate < current);
    const todayHearings = count((c) => c.hearingDate === current);
    const upcoming = count((c) => c.hearingDate && c.hearingDate > current);
    const dfd = count((c) => c.status === "DFD");
    const appeal = count((c) => c.status === "Appeal");
    const execution = count((c) => c.status === "Execution");
    const contestable = count((c) => c.claimCategory === "Contest");
    const compromise = count((c) => c.claimCategory === "Fit For Compromise");
    const lm = count((c) => c.claimCategory === "Loss Minimization");
    const recentWorked = claims
      .filter((c) => c.lastWorkedBy === state.user?.id)
      .sort((a, b) => String(b.lastWorkedAt || "").localeCompare(String(a.lastWorkedAt || "")))
      .slice(0, 5);
    const filtered = state.homeFilter ? claims.filter(homeFilterFn(state.homeFilter)) : recentWorked;
    const metrics = [
      ["Total Claims", total, "all"],
      ["Pending", pending, "pending"],
      ["Disposed", disposed, "disposed"],
      ["DFD Claims", dfd, "dfd"],
      ["Appeal", appeal, "appeal"],
      ["Execution", execution, "execution"],
      ["Contestable", contestable, "contestable"],
      ["Compromise", compromise, "compromise"],
      ["Loss Minimization", lm, "loss-minimization"],
      ["Past Hearings", past, "past-hearings"],
      ["Today Hearing", todayHearings, "today-hearing"],
      ["Upcoming Hearings", upcoming, "upcoming"]
    ];
    return `<h2 class="page-title">Home</h2>
      ${legalOfficerNotice()}
      <div class="home-overview">
        <div class="cards">
          ${metrics.map(([label, value, filter]) => metric(label, value, filter)).join("")}
        </div>
      </div>
      <div class="section">
        <h3>Recent Claims</h3>
        ${claimsTable(filtered, true)}
      </div>`;
  }

  function metric(label, value, filter) {
    return `<button class="metric" type="button" data-home-filter="${filter}"><b>${value}</b><span>${esc(label)}</span></button>`;
  }

  function homeFilterFn(filter) {
    return {
      all: () => true,
      pending: (c) => c.status === "Pending",
      disposed: (c) => c.status === "Disposed",
      "past-hearings": (c) => c.hearingDate && c.hearingDate < today(),
      "today-hearing": (c) => c.hearingDate === today(),
      upcoming: (c) => c.hearingDate && c.hearingDate > today(),
      dfd: (c) => c.status === "DFD",
      appeal: (c) => c.status === "Appeal",
      execution: (c) => c.status === "Execution",
      contestable: (c) => c.claimCategory === "Contest",
      compromise: (c) => c.claimCategory === "Fit For Compromise",
      "loss-minimization": (c) => c.claimCategory === "Loss Minimization"
    }[filter] || (() => true);
  }

  function renderClaimEditor() {
    const claim = currentClaim() || state.draftClaim || blankClaim();
    if (isLegalOfficer() && !canOpenClaim(claim)) return "<div class='notice'>This claim is not available for your company access.</div>";
    if (!currentClaim() && state.activeClaimMainTab === "add") state.draftClaim = claim;
    if (!state.activeClaimId) state.activeClaimId = claim.id;
    if (state.activeClaimMainTab === "filing" || state.activeClaimMainTab === "export") state.activeClaimMainTab = "add";
    if (state.activeClaimMainTab === "documents") state.activeClaimMainTab = "case";
    if (state.activeClaimTab === "aiAssist") state.activeClaimTab = "documents";
    const mainTabs = [];
    const isAdd = state.activeClaimMainTab === "add";
    return `<h2 class="page-title ${isAdd ? "" : "claim-details-title"}">${isAdd ? "Claim Registration" : claimDetailsHeading(claim)}</h2>
      ${mainTabs.length ? `<div class="tabs">${mainTabs.map(([id, label]) => `<button type="button" data-claim-main-tab="${id}" class="${state.activeClaimMainTab === id ? "active" : ""}">${label}</button>`).join("")}</div>` : ""}
      <form data-form="claim">
        <input type="hidden" name="id" value="${esc(claim.id)}">
        ${renderClaimMainTab(claim)}
        ${isAdd ? `<div class="actions claim-submit-actions"><button class="btn primary" type="submit">Generate New Claim</button></div>` : ""}
      </form>`;
  }

  function renderClaimMainTab(claim) {
    if (state.activeClaimMainTab === "case") return renderCaseDetailTabs(claim);
    return renderClaimTab(claim);
  }

  function claimDetailsHeading(claim) {
    const parts = ["CLAIM DETAILS", claim.caseType, claim.caseNo, claim.caseYear, claim.courtPlace, claim.insurerName]
      .filter(Boolean)
      .map((part) => String(part).toUpperCase());
    return esc(parts.join(" | "));
  }

  function renderCaseDetailTabs(claim) {
    const subTabs = [
      ["summary", "Petition Details"],
      ["accident", "Accident/FIR Details"],
      ["iv", "IV Records"],
      ["victim", "Victim Details"],
      ["related", "Related Claims"],
      ["strategy", "Claim Strategy"],
      ["hearing", "Hearing Details"],
      ["filingDetails", "Filing Details"],
      ["closure", "Closure"],
      ["documents", "DMS"]
    ];
    const active = state.activeClaimTab === "claim" ? "summary" : state.activeClaimTab;
    return `<div class="tabs">${subTabs.map(([id, label]) => `<button type="button" data-claim-tab="${id}" class="${active === id ? "active" : ""}">${label}</button>`).join("")}</div>
      ${active === "summary" ? renderCaseDetailsGrid(claim) : renderClaimTabForSub(active, claim)}`;
  }

  function renderClaimTabForSub(tab, claim) {
    const previous = state.activeClaimTab;
    state.activeClaimTab = tab;
    const html = renderClaimTab(claim);
    state.activeClaimTab = previous;
    return html;
  }

  function renderClaimTab(c) {
    switch (state.activeClaimTab) {
      case "accident":
        const accidentRegisterDiff = daysBetween(datePart(c.accidentDateTime || c.accidentDate), datePart(c.accidentRegisterDateTime));
        const firDiff = daysBetween(datePart(c.accidentDateTime || c.accidentDate), datePart(c.firDateTime));
        return `<div class="section"><h3>Accident/FIR Details</h3>${subheadActions("accident")}<div class="grid-3">
          ${field("Accident Date & Time", "accidentDateTime", c.accidentDateTime, "datetime-local")}
          ${field("Accident Register Date & Time", "accidentRegisterDateTime", c.accidentRegisterDateTime, "datetime-local")}
          ${field("Different Days (Accident Date to Accident Register)", "accidentRegisterTat", accidentRegisterDiff, "text")}
          ${field("Delay Status", "accidentRegisterDelay", delayStatus(accidentRegisterDiff))}
          ${field("Police Station Name", "policeStationName", c.policeStationName)}
          ${field("FIR No.", "firNumber", c.firNumber)}
          ${field("FIR Date & Time", "firDateTime", c.firDateTime, "datetime-local")}
          ${field("Different Days (Accident Date to FIR Date)", "firTat", firDiff, "text")}
          ${field("Delay Status", "firDelay", delayStatus(firDiff))}
        </div></div>`;
      case "iv":
        return `<div class="section"><h3>IV Records</h3>${subheadActions("iv")}<div class="grid-3">
          ${field("Policy Number", "policyNumber", c.policyNumber)}
          ${field("Policy Type", "policyType", c.policyType, "text", POLICY_TYPES)}
          ${field("Policy Start Date", "policyStartDate", c.policyStartDate, "date")}
          ${field("Policy End Date", "policyEndDate", c.policyEndDate, "date")}
          ${field("Close Proximity", "closeProximity", c.closeProximity, "text", YES_NO_NA)}
          ${field("Policy Status", "policyStatus", c.policyStatus, "text", POLICY_STATUSES)}
          ${field("Policy is Valid", "policyValid", c.policyValid, "text", YES_NO_NA)}
          ${field("IV Driver Name", "ivDriverName", c.ivDriverName)}
          ${field("DL Number", "dlNumber", c.dlNumber)}
          ${field("DL Type", "dlType", c.dlType, "text", DL_TYPES)}
          ${field("DL From Date", "dlValidFrom", c.dlValidFrom, "date")}
          ${field("DL To Date", "dlValidTo", c.dlValidTo, "date")}
          ${field("DL is Valid", "dlIsValid", c.dlIsValid, "text", YES_NO_NA)}
          ${field("FC Available", "fcAvailable", c.fcAvailable, "text", YES_NO_NA)}
          ${field("FC From Date", "fcValidFrom", c.fcValidFrom, "date")}
          ${field("FC To Date", "fcValidTo", c.fcValidTo, "date")}
          ${field("FC is Valid", "fcIsValid", c.fcIsValid, "text", YES_NO_NA)}
          ${field("Permit Number", "permitNumber", c.permitNumber)}
          ${field("Permit Type", "permitType", c.permitType, "text", PERMIT_TYPES)}
          ${field("Permit From Date", "permitValidFrom", c.permitValidFrom, "date")}
          ${field("Permit To Date", "permitValidTo", c.permitValidTo, "date")}
          ${field("Permit is Valid", "permitIsValid", c.permitIsValid, "text", YES_NO_NA)}
        </div></div>`;
      case "victim":
        return renderVictims(c);
      case "related":
        return renderRelatedClaims(c);
      case "closure":
        return renderClosure(c);
      case "filingDetails":
        return renderFilingDetails(c);
      case "hearing":
        return renderHearings(c);
      case "documents":
        return renderDocuments(c);
      case "strategy":
        return `<div class="section"><h3>Claim Strategy</h3>${subheadActions("strategy")}<div class="grid-3">
          ${investigatorField(c)}
          ${field("Inv. Contact No.", "investigatorContactNo", c.investigatorContactNo || c.investigatorNumber)}
          ${field("IR Received Date", "irReceivedDate", c.irReceivedDate, "date")}
          ${field("Claim Category", "claimCategory", c.claimCategory, "text", ["Contest", "Fit For Compromise", "Loss Minimization"])}
          ${field("Contest / LM Type", "contestLmType", c.contestLmType)}
          ${field("Additional Defenses, If any", "additionalDefenses", c.additionalDefenses, "textarea", null, "span-3")}
          ${field("Case Brief as per Investigation Report", "investigationCaseBrief", c.investigationCaseBrief, "textarea", null, "span-3")}
          ${field("Advocate Note", "internalNotes", c.internalNotes, "textarea", null, "span-3")}
        </div></div>`;
      default:
        const limitation = limitationStatus(c.accidentDate, c.filingDate);
        return `<div class="section"><h3>Petition Details</h3><div class="vertical-3">
          ${field("Status", "status", c.status, "text", CLAIM_STATUSES)}
          ${field("Claim Number", "claimNo", c.claimNo)}
          ${field("Case Type", "caseType", c.caseType, "text", CASE_TYPES)}
          ${field("Loss Type", "lossType", c.lossType, "text", LOSS_TYPES)}
          ${field("Case Number", "caseNo", c.caseNo)}
          ${field("Case Year", "caseYear", c.caseYear, "text", yearOptions())}
          ${field("Court Name", "court", c.court)}
          ${courtLocationField(c)}
          ${field("Claimant Name", "claimant", c.claimant)}
          ${field("Age", "claimantAge", c.claimantAge, "number")}
          ${field("Occupation", "claimantOccupation", c.claimantOccupation)}
          ${field("Claimed Income (per month)", "claimedIncome", c.claimedIncome, "number")}
          ${advocateField(c)}
          ${field("Claimt. Adv. No.", "claimantAdvocateContact", c.claimantAdvocateContact)}
          ${field("Insured Name", "insuredName", c.insuredName)}
          ${companyField(c)}
          ${field("Other Respondent", "otherRespondent", c.otherRespondent)}
          ${claimFiledField(c)}
          ${field("Policy No.", "policyNumber", c.policyNumber)}
          ${field("IV Reg. No.", "vehicle", c.vehicle)}
          ${field("No. of Vehicle/s Involved", "vehicleInvolved", c.vehicleInvolved, "text", VEHICLE_INVOLVEMENT_OPTIONS)}
          ${fieldWithAttrs("TP Vehicle Category", "tpVehicleCategory", c.vehicleInvolved === "Single Vehicle" ? "" : c.tpVehicleCategory, "text", VEHICLE_CATEGORIES, "", "", c.vehicleInvolved === "Single Vehicle" ? "disabled" : "")}
          ${fieldWithAttrs("TP Vehicle Type", "tpVehicleType", c.vehicleInvolved === "Single Vehicle" ? "" : c.tpVehicleType, "text", VEHICLE_TYPES, "", "", c.vehicleInvolved === "Single Vehicle" ? "disabled" : "")}
          ${field("IV Category", "ivVehicleCategory", c.ivVehicleCategory, "text", VEHICLE_CATEGORIES)}
          ${field("IV Type", "ivVehicleType", c.ivVehicleType, "text", VEHICLE_TYPES)}
          ${field("Victim Position/Capacity", "victimPosition", c.victimPosition, "text", VICTIM_POSITION_OPTIONS)}
          ${field("Claim Amount", "amount", c.amount, "number")}
          ${field("Accident Date", "accidentDate", c.accidentDate, "date")}
          ${field("Filing Date", "filingDate", c.filingDate, "date")}
          ${field("Limitation Barred", "limitationBarred", c.limitationBarred || limitation, "text", YES_NO)}
          ${field("Date of Summon", "dateOfSummon", c.dateOfSummon, "date")}
          ${field("Police Station Name", "policeStationName", c.policeStationName)}
          ${field("FIR Number", "firNumber", c.firNumber)}
          ${field("Case Brief as per Claim Petition", "caseBrief", c.caseBrief, "textarea", null, "span-3")}
          ${field("Internal Notes", "internalNotes", c.internalNotes, "textarea", null, "span-3")}
        </div></div>`;
    }
  }

  function subheadActions(key, extra = "") {
    const claim = currentClaim();
    const closed = isClaimClosedLocked(claim);
    const adminReopen = key === "summary" && canReopenClaim(claim)
      ? `<button class="btn gold" type="button" data-action="reopen-claim">Reopen</button>`
      : "";
    const adminDelete = key === "summary" && state.user?.role === "Admin"
      ? `<button class="btn danger" type="button" data-action="delete-claim">Delete Claim</button>`
      : "";
    if (isReadOnlyClaimView()) {
      return key === "summary" && (adminReopen || adminDelete)
        ? `<div class="actions subhead-actions">${adminReopen}${adminDelete}</div>`
        : "";
    }
    const editing = !!state.detailEdit[key];
    return `<div class="actions subhead-actions">
      <button class="btn blue" type="button" data-detail-modify="${key}">Modify</button>
      <button class="btn primary" type="submit" ${editing ? "" : "disabled"}>Update</button>
      ${!editing ? adminReopen : ""}${!editing ? adminDelete : ""}${closed ? "" : extra}
    </div>`;
  }

  function advocateField(c) {
    const options = state.db.advocates.map((a) => a.name).filter(Boolean);
    const required = isMandatoryClaimField("claimantAdvocate");
    const missing = isClaimValidationActive() && state.missingClaimFields.includes("claimantAdvocate");
    return `<div class="field ${required ? "required-field" : ""} ${missing ? "missing-field" : ""}">
      <label for="claimantAdvocate">Claimant Advocate Name${required ? ` <span class="required-star">*</span>` : ""}</label>
      <input id="claimantAdvocate" name="claimantAdvocate" list="advocateList" value="${esc(c.claimantAdvocate)}" data-advocate-contact>
      <datalist id="advocateList">${options.map((o) => `<option value="${esc(o)}"></option>`).join("")}</datalist>
    </div>`;
  }

  function companyField(c) {
    const options = state.db.companies.map((x) => x.name).filter(Boolean);
    const required = isMandatoryClaimField("insurerName");
    const missing = isClaimValidationActive() && state.missingClaimFields.includes("insurerName");
    return `<div class="field ${required ? "required-field" : ""} ${missing ? "missing-field" : ""}">
      <label for="insurerName">Insurer Name${required ? ` <span class="required-star">*</span>` : ""}</label>
      <input id="insurerName" name="insurerName" list="companyList" value="${esc(c.insurerName)}" data-company-name>
      <datalist id="companyList">${options.map((o) => `<option value="${esc(o)}"></option>`).join("")}</datalist>
    </div>`;
  }

  function investigatorField(c) {
    const options = (state.db.investigators || []).map((x) => x.name).filter(Boolean);
    return `<div class="field">
      <label for="investigatorName">Investigator Name</label>
      <input id="investigatorName" name="investigatorName" list="investigatorList" value="${esc(c.investigatorName)}" data-investigator-contact>
      <datalist id="investigatorList">${options.map((o) => `<option value="${esc(o)}"></option>`).join("")}</datalist>
    </div>`;
  }

  function courtLocationField(c) {
    const options = (state.db.mactLocations || []).map((x) => x.mactName).filter(Boolean);
    const required = isMandatoryClaimField("courtPlace");
    const missing = isClaimValidationActive() && state.missingClaimFields.includes("courtPlace");
    return `<div class="field ${required ? "required-field" : ""} ${missing ? "missing-field" : ""}">
      <label for="courtPlace">Court Location${required ? ` <span class="required-star">*</span>` : ""}</label>
      <input id="courtPlace" name="courtPlace" list="mactList" value="${esc(c.courtPlace)}" data-court-location>
      <datalist id="mactList">${options.map((o) => `<option value="${esc(o)}"></option>`).join("")}</datalist>
    </div>`;
  }

  function renderHearings(c) {
    const editing = state.editingRow.hearings ? selectedRow("hearings") : null;
    const savedHearing = {
      cnrNumber: c.cnrNumber,
      filingDate: c.filingDate,
      lastHearing: c.lastHearing,
      nextHearing: c.hearingDate,
      stage: c.stage,
      subStage: c.subStage
    };
    const source = editing || (rowHasValue(savedHearing) ? savedHearing : selectedRow("hearings")) || {};
    return `<div class="section"><h3>Hearing Details</h3><div class="grid-3">
      ${field("CNR No.", "cnrNumber", source.cnrNumber || "")}
      ${field("Filing Date", "filingDate", source.filingDate || "", "date")}
      ${field("Last Hearing", "lastHearing", source.lastHearing || "", "date")}
      ${field("Next Hearing", "hearingDate", source.nextHearing || "", "date")}
      ${field("Stage", "stage", source.stage || "", "text", STAGES)}
      ${field("Sub Stage", "subStage", source.subStage || "")}
    </div></div>
    <div class="section"><h3>Hearing History</h3>
      <div class="actions">
        <button class="btn primary" type="button" data-row-add="hearings">${editing ? "Update" : "Add"}</button>
        <button class="btn blue" type="button" data-row-edit="hearings">Edit</button>
        <button class="btn danger" type="button" data-row-delete="hearings">Delete</button>
      </div>
      ${rowTable("hearings", c.hearings || [], ["claimNo", "caseNo", "caseYear", "courtPlace", "claimant", "claimantAdvocate", "cnrNumber", "filingDate", "lastHearing", "nextHearing", "stage", "subStage"])}
    </div>`;
  }

  function renderVictims(c) {
    const loss = c.lossType || "";
    const editingInjury = state.editingRow.injuries ? selectedRow("injuries") : null;
    const editingDeath = state.editingRow.deaths ? selectedRow("deaths") : null;
    const savedInjury = {
      name: c.injuryName,
      age: c.injuryAge,
      occupation: c.injuryOccupation,
      income: c.injuryIncome,
      admissionDate: c.injuryAdmissionDate,
      dischargeDate: c.injuryDischargeDate,
      hospitalization: c.injuryHospitalization,
      hospitalName: c.injuryHospitalName,
      medicalBills: c.injuryMedicalBills,
      injuryDetails: c.injuryDetails,
      surgeryDetails: c.surgeryDetails
    };
    const savedDeath = {
      name: c.legalName,
      age: c.legalAge,
      gender: c.legalGender,
      relationship: c.legalRelationship,
      other: c.legalOther
    };
    const injurySource = editingInjury || (rowHasValue(savedInjury) ? savedInjury : selectedRow("injuries")) || {};
    const deathSource = editingDeath || (rowHasValue(savedDeath) ? savedDeath : selectedRow("deaths")) || {};
    let body = "";
    if (loss === "Death") {
      body = `<div class="grid-3">
        ${field("Deceased Name", "deathName", c.deathName || "")}
        ${field("Age", "deathAge", c.deathAge || "")}
        ${field("Occupation", "deathOccupation", c.deathOccupation || "")}
        ${field("Income (per month)", "deathIncome", c.deathIncome || "", "number")}
      </div>
      <h3 style="margin-top:16px">Legalheir Details</h3>
      <div class="grid-3">
        ${field("Name", "legalName", deathSource.name || c.legalName || "")}
        ${field("Age", "legalAge", deathSource.age || c.legalAge || "")}
        ${field("Gender", "legalGender", deathSource.gender || c.legalGender || "", "text", GENDERS)}
        ${field("Relationship with deceased", "legalRelationship", deathSource.relationship || c.legalRelationship || "", "text", LEGAL_RELATIONS)}
        ${field("If other specify", "legalOther", deathSource.other || c.legalOther || "")}
      </div>
      <div class="actions">
        <button class="btn primary" type="button" data-row-add="deaths">${editingDeath ? "Update" : "Add"}</button>
        <button class="btn blue" type="button" data-row-edit="deaths">Edit</button>
        <button class="btn danger" type="button" data-row-delete="deaths">Delete</button>
      </div>
      ${rowTable("deaths", c.deaths || [], ["name", "age", "gender", "relationship", "other"])}`
    } else if (loss === "TPPD") {
      body = `<div class="grid-3">
        ${field("TP Property Type", "tpPropertyType", c.tpPropertyType, "text", ["Movable", "Immovable"])}
        ${field("Asset Description", "assetDescription", c.assetDescription)}
        ${field("Asset Damage Details", "assetDamageDetails", c.assetDamageDetails, "textarea", null, "span-3")}
        ${field("Estimated Loss", "estimatedLossAmount", c.estimatedLossAmount, "number")}
        ${field("Actual Loss", "actualLossAmount", c.actualLossAmount, "number")}
      </div>`;
    } else if (loss === "Injury") {
      body = `<h3>Injury Selection</h3>
      <div class="grid-3">
        ${field("Injured Name", "injuryName", injurySource.name || c.injuryName || "")}
        ${field("Age", "injuryAge", injurySource.age || c.injuryAge || "")}
        ${field("Occupation", "injuryOccupation", injurySource.occupation || c.injuryOccupation || "")}
        ${field("Income (per month)", "injuryIncome", injurySource.income || c.injuryIncome || "", "number")}
        ${field("Admission Date", "injuryAdmissionDate", injurySource.admissionDate || c.injuryAdmissionDate || "", "date")}
        ${field("Discharge Date", "injuryDischargeDate", injurySource.dischargeDate || c.injuryDischargeDate || "", "date")}
        ${field("Hospitalization", "injuryHospitalization", injurySource.hospitalization || c.injuryHospitalization || "")}
        ${field("Hospital Name", "injuryHospitalName", injurySource.hospitalName || c.injuryHospitalName || "")}
        ${field("Medical Bills", "injuryMedicalBills", injurySource.medicalBills || c.injuryMedicalBills || "", "number")}
        ${field("Injury Details", "injuryDetails", injurySource.injuryDetails || injurySource.details || c.injuryDetails || "", "textarea", null, "span-3")}
        ${field("Surgery Details", "surgeryDetails", injurySource.surgeryDetails || c.surgeryDetails || "", "textarea", null, "span-3")}
      </div>
      <div class="actions">
        <button class="btn primary" type="button" data-row-add="injuries">${editingInjury ? "Update" : "Add"}</button>
        <button class="btn blue" type="button" data-row-edit="injuries">Edit</button>
        <button class="btn danger" type="button" data-row-delete="injuries">Delete</button>
      </div>
      ${rowTable("injuries", c.injuries || [], ["name", "age", "occupation", "income", "admissionDate", "dischargeDate", "hospitalization", "hospitalName", "medicalBills", "injuryDetails", "surgeryDetails"])}`;
    }
    const natureOfLossField = loss
      ? `${fieldWithAttrs("Nature of Loss", "lossTypeDisplay", loss, "text", LOSS_TYPES, "", "", "disabled")}<input type="hidden" name="lossType" value="${esc(loss)}">`
      : field("Nature of Loss", "lossType", loss, "text", LOSS_TYPES);
    return `<div class="section"><h3>Victim Details</h3>
      <div class="grid-3">${natureOfLossField}</div>
      ${body || `<p class="status-line">Select Nature of Loss to enter relevant details.</p>`}
    </div>`;
  }

  function renderConnected(c) {
    const connected = connectedClaims(c);
    return `<div class="section"><h3>Connected Claim Details</h3>
      <div class="grid-3">
        ${field("No. of Connected Claim/s.", "connectedCount", String(connected.length))}
      </div>
      ${rowTable("connectedClaims", connected, ["claimNo", "caseNo", "caseYear", "courtPlace", "claimant", "claimantAdvocate", "amount", "status"])}
    </div>`;
  }

  function renderRelatedClaims(c) {
    return `${renderConnected(c)}
      <div class="section"><h3>Own Damage Claim</h3>${subheadActions("related")}<div class="grid-3">
        ${field("OD Reported", "odReported", c.odReported, "text", YES_NO)}
        ${field("OD Claim Status", "odClaimStatus", c.odClaimStatus, "text", OD_STATUSES)}
        ${field("Reason for Partly Settled/Repudiation", "odReason", c.odReason, "textarea", null, "span-3")}
      </div></div>`;
  }

  function renderClosure(c) {
    const totals = closureTotals(c);
    const type = c.closureType || "";
    const showReason = type === "Pay & Recover" || isExonerationClosure(type);
    const reasonLabel = type === "Pay & Recover" ? "Reason for Pay & Recover" : "Reason for Exoneration";
    const showOrderDate = isExonerationClosure(type);
    const showInterest = type === "Court Award" || type === "Pay & Recover" || !type;
    const showShare = type !== "Court Award" && type !== "Pay & Recover";
    const shareValue = isExonerationClosure(type) ? "0.00" : (totals.insurerShare || c.insurerShare);
    const payableValue = type === "Lok Adalat Award" || isExonerationClosure(type) ? totals.totalPayable : totals.totalPayable;
    const closeButton = `<button class="btn danger" type="button" data-action="close-claim">Close</button>`;
    return `<div class="section"><h3>Closure</h3>${subheadActions("closure", closeButton)}<div class="grid-3">
      ${field("Closure Type", "closureType", type, "text", CLOSURE_TYPES)}
      ${showReason ? field(reasonLabel, "closureReason", c.closureReason) : ""}
      ${field("Judge Name", "judgeName", c.judgeName)}
      ${showOrderDate ? field("Date of Order", "dateOfOrder", c.dateOfOrder || c.dateOfAward, "date") : field("Date of Award", "dateOfAward", c.dateOfAward, "date")}
      ${field("Total Award", "totalAward", c.totalAward, "number")}
      ${showShare ? field("Our Insurer's Share", "insurerShare", shareValue, "number") : field("Our Insurer's Share", "insurerShare", c.insurerShare, "number")}
      ${showInterest ? field("Rate of Interest", "rateOfInterest", c.rateOfInterest, "number", null, "", "0.1") : ""}
      ${showInterest ? field("Interest From", "interestFrom", c.interestFrom, "date") : ""}
      ${showInterest ? field("Interest To", "interestTo", c.interestTo, "date") : ""}
      ${showInterest ? field("Total Days", "totalDays", totals.totalDays) : ""}
      ${showInterest ? field("Dismissal Days", "dismissalDays", c.dismissalDays, "number") : ""}
      ${showInterest ? field("Remaining Days", "remainingDays", totals.remainingDays) : ""}
      ${showInterest ? field("Interest Amount", "interestAmount", totals.interestAmount) : ""}
      ${showInterest ? field("Cost Amount", "costAmount", c.costAmount, "number") : ""}
      ${field("Total Payable", "totalPayable", payableValue)}
    </div>
    ${isExonerationClosure(type) ? "" : renderCompensationHeads(c)}</div>`;
  }

  function renderCompensationHeads(c) {
    const heads = normalizeCompensationHeads(c);
    const pecuniaryTotal = compensationSectionTotal(heads, "pecuniary");
    const nonPecuniaryTotal = compensationSectionTotal(heads, "nonPecuniary");
    return `<div class="compensation-section">
      ${renderCompensationTable(heads)}
      <div class="compensation-total-row">
        <div class="grid-2 compensation-head-totals">
          ${compensationTotalField("Total Pecuniary Amount", "compensationPecuniaryTotal", pecuniaryTotal)}
          ${compensationTotalField("Total Non-Pecuniary Amount", "compensationNonPecuniaryTotal", nonPecuniaryTotal)}
        </div>
        ${compensationTotalField("Total Award (Pecuniary + Non-Pecuniary)", "compensationTotalAmount", compensationTotal(heads), "compensation-award-total")}
      </div>
    </div>`;
  }

  function renderCompensationTable(heads) {
    const rowCount = Math.max(PECUNIARY_DAMAGE_HEADS.length, NON_PECUNIARY_DAMAGE_HEADS.length);
    const cell = (section, label, values) => label
      ? `<div class="compensation-entry"><span>${esc(label)}</span><input type="number" name="${compensationFieldName(section, label)}" value="${esc(values[compensationKey(label)] || "")}" step="0.01" data-compensation-amount></div>`
      : "";
    return `<div class="compensation-card compact-compensation">
      <div class="table-wrap"><table class="compensation-table"><thead>
        <tr><th colspan="2">Heads of Compensation</th></tr>
        <tr><th>Pecuniary Damages</th><th>Non-Pecuniary Damages</th></tr>
      </thead><tbody>
        ${Array.from({ length: rowCount }, (_, i) => `<tr>
          <td>${cell("pecuniary", PECUNIARY_DAMAGE_HEADS[i], heads.pecuniary)}</td>
          <td>${cell("nonPecuniary", NON_PECUNIARY_DAMAGE_HEADS[i], heads.nonPecuniary)}</td>
        </tr>`).join("")}
      </tbody></table></div>
    </div>`;
  }

  function closureUpload(label, key, files) {
    return `<div class="upload-card"><div class="upload-card-head"><h3>${esc(label)}</h3>
      ${isReadOnlyClaimView() ? "" : `<label class="btn blue" for="${key}Upload">Upload</label>
      <input id="${key}Upload" class="file-input-hidden" type="file" multiple data-closure-upload="${key}">`}
      </div>
      <div class="table-wrap"><table><thead><tr><th>File</th><th>Date</th><th>Action</th></tr></thead><tbody>
        ${files.map((f, i) => `<tr><td>${esc(f.name)}</td><td>${esc(formatDate(f.date))}</td><td><button class="btn" type="button" data-view-closure="${key}:${i}">View</button>${isReadOnlyClaimView() ? "" : `<button class="btn danger" type="button" data-delete-closure="${key}:${i}">Delete</button>`}</td></tr>`).join("")}
        ${files.length ? "" : `<tr><td colspan="3" class="empty-row">No attached documents yet.</td></tr>`}
      </tbody></table></div>
    </div>`;
  }

  function renderFilingDetails(c) {
    const additionalRows = normalizeAdditionalFilingDetails(c.additionalFilingDetails);
    c.additionalFilingDetails = additionalRows;
    const rows = [
      ["Vakalatnama", "vakalatReceivedDate", "vakalatFiledDate"],
      ["Counter Statement", "counterReceivedDate", "counterFiledDate"],
      ["170 Application", "app170ReceivedDate", "app170FiledDate"],
      ["Written Arguments", "writtenArgumentsReceivedDate", "writtenArgumentsFiledDate"],
      ["Set-aside Application", "setAsideReceivedDate", "setAsideFiledDate"]
    ];
    const addButton = isReadOnlyClaimView() ? "" : `<button class="btn primary" type="button" data-action="add-filing-document">Add</button>`;
    return `<div class="section"><h3>Filing Details</h3>${subheadActions("filingDetails", addButton)}
      <div class="table-wrap"><table><thead><tr><th>Documents</th><th>Received Date</th><th>Filing Date</th><th>Action</th></tr></thead><tbody>
        ${rows.map(([label, received, filed]) => `<tr>
          <td>${esc(label)}</td>
          <td><input type="date" name="${received}" value="${esc(c[received] || "")}"></td>
          <td><input type="date" name="${filed}" value="${esc(c[filed] || "")}"></td>
          <td class="muted-cell">-</td>
        </tr>`).join("")}
        ${additionalRows.map((row, i) => `<tr>
          <td><input type="text" name="additionalFilingName-${i}" value="${esc(row.name)}" placeholder="Additional Document"></td>
          <td><input type="date" name="additionalFilingReceivedDate-${i}" value="${esc(row.receivedDate)}"></td>
          <td><input type="date" name="additionalFilingDate-${i}" value="${esc(row.filingDate)}"><input type="hidden" name="additionalFilingId-${i}" value="${esc(row.id)}"></td>
          <td>${isReadOnlyClaimView() ? `<span class="muted-cell">View only</span>` : `<button class="btn danger" type="button" data-delete-filing-row="${i}">Delete</button>`}</td>
        </tr>`).join("")}
      </tbody></table></div>
    </div>`;
  }

  function connectedClaims(c) {
    const policy = (c.policyNumber || "").toLowerCase();
    const accident = datePart(c.accidentDate || c.accidentDateTime);
    if (!policy || !accident) return [];
    return state.db.claims
      .filter((x) => x.id !== c.id && (x.policyNumber || "").toLowerCase() === policy && datePart(x.accidentDate || x.accidentDateTime) === accident)
      .map((x) => ({
        id: x.id,
        claimNo: x.claimNo,
        caseNo: x.caseNo,
        caseYear: x.caseYear,
        courtPlace: x.courtPlace,
        claimant: x.claimant,
        claimantAdvocate: x.claimantAdvocate,
        amount: x.amount,
        status: x.status
      }));
  }

  function renderCaseDetailsGrid(c) {
    if (state.detailEdit.summary) {
      return `<div class="section"><h3>Petition Details</h3>${subheadActions("summary")}
        <div class="vertical-3">
          ${field("Status", "status", c.status, "text", CLAIM_STATUSES)}
          ${field("Claim Number", "claimNo", c.claimNo)}
          ${field("Case Type", "caseType", c.caseType, "text", CASE_TYPES)}
          ${field("Loss Type", "lossType", c.lossType, "text", LOSS_TYPES)}
          ${field("Case Number", "caseNo", c.caseNo)}
          ${field("Case Year", "caseYear", c.caseYear, "text", yearOptions())}
          ${field("Court Name", "court", c.court)}
          ${courtLocationField(c)}
          ${field("Claimant Name", "claimant", c.claimant)}
          ${field("Age", "claimantAge", c.claimantAge, "number")}
          ${field("Occupation", "claimantOccupation", c.claimantOccupation)}
          ${field("Claimed Income (per month)", "claimedIncome", c.claimedIncome, "number")}
          ${advocateField(c)}
          ${field("Claimt. Adv. No.", "claimantAdvocateContact", c.claimantAdvocateContact)}
          ${field("Insured Name", "insuredName", c.insuredName)}
          ${companyField(c)}
          ${field("Other Respondent", "otherRespondent", c.otherRespondent)}
          ${claimFiledField(c)}
          ${field("Policy No.", "policyNumber", c.policyNumber)}
          ${field("IV Reg. No.", "vehicle", c.vehicle)}
          ${field("No. of Vehicle/s Involved", "vehicleInvolved", c.vehicleInvolved, "text", VEHICLE_INVOLVEMENT_OPTIONS)}
          ${fieldWithAttrs("TP Vehicle Category", "tpVehicleCategory", c.vehicleInvolved === "Single Vehicle" ? "" : c.tpVehicleCategory, "text", VEHICLE_CATEGORIES, "", "", c.vehicleInvolved === "Single Vehicle" ? "disabled" : "")}
          ${fieldWithAttrs("TP Vehicle Type", "tpVehicleType", c.vehicleInvolved === "Single Vehicle" ? "" : c.tpVehicleType, "text", VEHICLE_TYPES, "", "", c.vehicleInvolved === "Single Vehicle" ? "disabled" : "")}
          ${field("IV Category", "ivVehicleCategory", c.ivVehicleCategory, "text", VEHICLE_CATEGORIES)}
          ${field("IV Type", "ivVehicleType", c.ivVehicleType, "text", VEHICLE_TYPES)}
          ${field("Victim Position/Capacity", "victimPosition", c.victimPosition, "text", VICTIM_POSITION_OPTIONS)}
          ${field("Claim Amount", "amount", c.amount, "number")}
          ${field("Accident Date", "accidentDate", c.accidentDate, "date")}
          ${field("Filing Date", "filingDate", c.filingDate, "date")}
          ${field("Limitation Barred", "limitationBarred", c.limitationBarred, "text", YES_NO)}
          ${field("Date of Summon", "dateOfSummon", c.dateOfSummon, "date")}
          ${field("Police Station Name", "policeStationName", c.policeStationName)}
          ${field("FIR Number", "firNumber", c.firNumber)}
          ${field("Case Brief as per Claim Petition", "caseBrief", c.caseBrief, "textarea")}
          ${field("Internal Notes", "internalNotes", c.internalNotes, "textarea")}
        </div>
      </div>`;
    }
    return `<div class="section"><h3>Petition Details</h3>${subheadActions("summary")}
      <div class="vertical-3 readonly-fields">
        ${detail("Reference Number", c.refNumber)}
        ${detail("Date of Registration", formatDate(c.registrationDate))}
        ${detail("Status", c.status)}
        ${detail("Claim Number", c.claimNo)}
        ${detail("Case Type", c.caseType)}
        ${detail("Loss Type", c.lossType)}
        ${detail("Case Number", c.caseNo)}
        ${detail("Case Year", c.caseYear)}
        ${detail("Court Name", c.court)}
        ${detail("Court Location", c.courtPlace)}
        ${detail("Claimant Name", c.claimant)}
        ${detail("Age", c.claimantAge)}
        ${detail("Occupation", c.claimantOccupation)}
        ${detail("Claimed Income (per month)", c.claimedIncome)}
        ${detail("Claimant Advocate Name", c.claimantAdvocate)}
        ${detail("Claimt. Adv. No.", c.claimantAdvocateContact)}
        ${detail("Insured Name", c.insuredName)}
        ${detail("Insurer Name", c.insurerName)}
        ${detail("Other Respondent", c.otherRespondent)}
        ${detail("Claim Filed U/s.", c.claimFiledUs)}
        ${detail("Policy No.", c.policyNumber)}
        ${detail("IV Reg. No.", c.vehicle)}
        ${detail("No. of Vehicle/s Involved", c.vehicleInvolved)}
        ${detail("TP Vehicle Category", c.tpVehicleCategory)}
        ${detail("TP Vehicle Type", c.tpVehicleType)}
        ${detail("IV Category", c.ivVehicleCategory)}
        ${detail("IV Type", c.ivVehicleType)}
        ${detail("Victim Position/Capacity", c.victimPosition)}
        ${detail("Claim Amount", c.amount)}
        ${detail("Accident Date", formatDate(c.accidentDate))}
        ${detail("Filing Date", formatDate(c.filingDate))}
        ${detail("Limitation Barred", c.limitationBarred)}
        ${detail("Date of Summon", formatDate(c.dateOfSummon))}
        ${detail("Police Station Name", c.policeStationName)}
        ${detail("FIR Number", c.firNumber)}
        ${detail("Case Brief as per Claim Petition", c.caseBrief)}
        ${detail("Internal Notes", c.internalNotes)}
      </div>
    </div>`;
  }

  function renderFilings(c) {
    const filings = c.filings && c.filings.length ? c.filings : FILING_NAMES.map((name) => ({ name, uploaded: "No", receiptDate: "", filingDate: "" }));
    return `<div class="section"><h3>Filing</h3>
      <div class="actions"><button class="btn primary" type="submit">Save</button><button class="btn blue" type="button" data-action="download-selected">Download Selected</button><button class="btn gold" type="button" data-action="download-all">Download All</button></div>
      <div class="table-wrap"><table><thead><tr><th>Select</th><th>Document</th><th>Date of Receipt</th><th>Filing Date</th><th>Uploaded Yes/No</th><th>Upload</th><th>View</th><th>Delete</th></tr></thead><tbody>
        ${filings.map((d, i) => `<tr>
          <td><input type="checkbox" name="filingSelected-${i}"></td>
          <td>${esc(d.name)}<input type="hidden" name="filingName-${i}" value="${esc(d.name)}"></td>
          <td><input type="date" name="filingReceiptDate-${i}" value="${esc(d.receiptDate)}"></td>
          <td><input type="date" name="filingFilingDate-${i}" value="${esc(d.filingDate)}"></td>
          <td><select name="filingUploaded-${i}">${YES_NO.map((o) => `<option value="${o}" ${d.uploaded === o ? "selected" : ""}>${o}</option>`).join("")}</select></td>
          <td><button class="btn" type="button" data-mark-uploaded="filingUploaded-${i}">Upload</button></td>
          <td><button class="btn" type="button" data-action="view-upload">View</button></td>
          <td><button class="btn danger" type="button" data-clear-uploaded="filingUploaded-${i}">Delete</button></td>
        </tr>`).join("")}
      </tbody></table></div>
    </div>`;
  }

  function renderClaimLocalExport(c) {
    return `<div class="section"><h3>Export</h3>
      <div class="actions">
        <button class="btn primary" type="button" data-action="export-current-case">Export This Claim CSV</button>
      </div>
      <p class="status-line">The removed search, case details, company, and advocate export buttons are not shown here.</p>
    </div>`;
  }

  function renderDocuments(c) {
    const readonly = isReadOnlyClaimView();
    const docs = normalizeDocuments(c.documents);
    c.documents = docs;
    const otherDocs = normalizeAdditionalDocuments(c.additionalDocuments);
    c.additionalDocuments = otherDocs;
    const dmsOptions = ["All Documents", ...DOC_NAMES, "Other Documents"];
    const filter = state.dmsFilter || "All Documents";
    const visibleStandardDocs = docs
      .map((doc, docIndex) => ({ doc, docIndex }))
      .filter(({ doc }) => filter === "All Documents" || doc.name === filter);
    const visibleOtherDocs = otherDocs
      .map((doc, docIndex) => ({ doc, docIndex }))
      .filter(() => filter === "All Documents" || filter === "Other Documents");
    const documentRows = [
      ...visibleStandardDocs.flatMap(({ doc, docIndex }) => {
        const files = doc.files && doc.files.length ? doc.files : [null];
        return files.map((file, fileIndex) => ({
          group: doc.name,
          file,
          upload: `dmsUpload-${docIndex}`,
          uploadAttr: `data-doc-upload="${docIndex}"`,
          view: file ? `data-view-doc="${docIndex}:${fileIndex}"` : "",
          del: file ? `data-delete-doc="${docIndex}:${fileIndex}"` : ""
        }));
      }),
      ...visibleOtherDocs.flatMap(({ doc, docIndex }) => {
        const files = doc.files && doc.files.length ? doc.files : [null];
        return files.map((file, fileIndex) => ({
          group: `Other Documents - ${doc.name}`,
          file,
          upload: `dmsOtherUpload-${docIndex}`,
          uploadAttr: `data-other-doc-upload="${docIndex}"`,
          view: file ? `data-view-other-doc="${docIndex}:${fileIndex}"` : "",
          del: file ? `data-delete-other-doc="${docIndex}:${fileIndex}"` : ""
        }));
      })
    ];
    return `<div class="section documents-section"><h3>DMS (Document Management System)</h3>
      <div class="dms-toolbar">
        <div class="field"><label for="dmsFilter">Filter / Search Documents</label><select id="dmsFilter" data-dms-filter>
          ${dmsOptions.map((option) => `<option value="${esc(option)}" ${filter === option ? "selected" : ""}>${esc(option)}</option>`).join("")}
        </select></div>
        ${filter === "Other Documents" && !readonly ? `<button class="btn primary" type="button" data-action="add-additional-doc">Add Additional Documents</button>` : ""}
      </div>
      <div class="table-wrap"><table class="dms-table"><thead><tr><th>Document Name</th><th>File Name</th><th>Uploaded Date & Time</th><th>Action</th></tr></thead><tbody>
        ${documentRows.map((row, rowIndex) => `<tr>
          <td>${esc(row.group)}</td>
          <td>${row.file ? esc(row.file.name) : `<span class="muted-cell">No file uploaded</span>`}</td>
          <td>${row.file ? esc(formatDateTime(row.file.uploadedAt || row.file.date)) : `<span class="muted-cell">-</span>`}</td>
          <td>
            ${readonly ? "" : `<label class="btn blue" for="${row.upload}-${rowIndex}">Upload</label><input id="${row.upload}-${rowIndex}" class="file-input-hidden" type="file" multiple ${row.uploadAttr}>`}
            ${row.file ? `<button class="btn" type="button" ${row.view}>View</button>${readonly ? "" : `<button class="btn danger" type="button" ${row.del}>Delete</button>`}` : ""}
          </td>
        </tr>`).join("") || `<tr><td colspan="4" class="empty-row">No document rows found for this filter.</td></tr>`}
      </tbody></table></div>
    </div>`;
  }

  function rowTable(kind, rows, keys) {
    return `<div class="table-wrap" style="margin-top:12px"><table><thead><tr><th>Select</th>${keys.map((k) => `<th>${esc(labelize(k))}</th>`).join("")}</tr></thead><tbody>
      ${rows.map((row) => `<tr class="${state.selected[kind] === row.id ? "selected" : ""}" data-select-row-kind="${esc(kind)}" data-select-row-id="${esc(row.id)}">
        <td><input type="radio" name="select-${kind}" value="${esc(row.id)}" ${state.selected[kind] === row.id ? "checked" : ""}></td>
        ${keys.map((k) => `<td>${esc(row[k])}</td>`).join("")}
      </tr>`).join("")}
    </tbody></table></div>`;
  }

  function labelize(key) {
    return key.replace(/([A-Z])/g, " $1").replace(/^./, (ch) => ch.toUpperCase());
  }

  function renderSearch() {
    const filtered = visibleClaims().filter((c) => {
      const f = state.filters;
      return (!f.homeFilter || homeFilterFn(f.homeFilter)(c))
        && (!f.claimNo || (c.claimNo || "").toLowerCase().includes(f.claimNo.toLowerCase()))
        && (!f.caseNo || (c.caseNo || "").toLowerCase().includes(f.caseNo.toLowerCase()))
        && (!f.caseYear || (c.caseYear || "").toLowerCase().includes(f.caseYear.toLowerCase()))
        && (!f.caseType || c.caseType === f.caseType)
        && (!f.policyNumber || (c.policyNumber || "").toLowerCase().includes(f.policyNumber.toLowerCase()))
        && (!f.vehicle || (c.vehicle || "").toLowerCase().includes(f.vehicle.toLowerCase()))
        && (!f.courtPlace || (c.courtPlace || "").toLowerCase().includes(f.courtPlace.toLowerCase()))
        && (!f.company || (c.insurerName || "").toLowerCase().includes(f.company.toLowerCase()))
        && (!f.advocate || (c.claimantAdvocate || "").toLowerCase().includes(f.advocate.toLowerCase()));
    });
    return `<h2 class="page-title">Search Claims</h2>
      ${legalOfficerNotice()}
      <form class="section" data-form="search"><div class="grid-3">
        ${field("Claim Number", "claimNo", state.filters.claimNo || "")}
        ${field("Policy Number", "policyNumber", state.filters.policyNumber || "")}
        ${field("IV Reg. No.", "vehicle", state.filters.vehicle || "")}
        ${companyFilterField(state.filters.company || "")}
        ${field("Claimant Advocate", "advocate", state.filters.advocate || "", "text", searchAdvocateOptions())}
        ${field("Case Type", "caseType", state.filters.caseType || "", "text", CASE_TYPES)}
        ${field("Case Number", "caseNo", state.filters.caseNo || "")}
        ${field("Case Year", "caseYear", state.filters.caseYear || "", "text", yearOptions())}
        ${field("Court Location", "courtPlace", state.filters.courtPlace || "", "text", (state.db.mactLocations || []).map((m) => m.mactName).filter(Boolean))}
      </div><div class="actions"><button class="btn blue" type="submit">Search</button><button class="btn" type="button" data-action="clear-search">Clear</button></div></form>
      ${claimsTable(filtered, true)}`;
  }

  function claimsTable(rows, selectable) {
    return `<div class="table-wrap"><table><thead><tr>${selectable ? "<th>Open</th>" : ""}<th>Ref. No.</th><th>Claim No.</th><th>Case Type</th><th>Case No.</th><th>Case Year</th><th>Court Location</th><th>Claimant Name</th><th>Claimant Advocate Name</th><th>Status</th></tr></thead><tbody>
      ${rows.map((c) => `<tr>
        ${selectable ? `<td><button class="btn" type="button" data-open-claim="${esc(c.id)}">Open</button></td>` : ""}
        <td>${esc(c.refNumber)}</td><td>${esc(c.claimNo)}</td><td>${esc(c.caseType)}</td><td>${esc(c.caseNo)}</td><td>${esc(c.caseYear)}</td><td>${esc(c.courtPlace)}</td><td>${esc(c.claimant)}</td><td>${esc(c.claimantAdvocate)}</td><td>${esc(c.status)}</td>
      </tr>`).join("")}
    </tbody></table></div>`;
  }

  function renderStakeholders() {
    return `<h2 class="page-title">Stakeholder Details</h2>
      <div class="tabs">
        <button type="button" data-stakeholder-tab="company" class="${state.activeStakeholderTab === "company" ? "active" : ""}">Company</button>
        <button type="button" data-stakeholder-tab="advocate" class="${state.activeStakeholderTab === "advocate" ? "active" : ""}">Claimant Advocate</button>
        <button type="button" data-stakeholder-tab="investigator" class="${state.activeStakeholderTab === "investigator" ? "active" : ""}">Investigator</button>
        <button type="button" data-stakeholder-tab="mact" class="${state.activeStakeholderTab === "mact" ? "active" : ""}">MACT Location</button>
      </div>
      ${state.activeStakeholderTab === "advocate" ? renderAdvocates() : state.activeStakeholderTab === "investigator" ? renderInvestigators() : state.activeStakeholderTab === "mact" ? renderMactLocations() : renderCompanies()}`;
  }

  function renderCompanies() {
    const editing = !!state.editingStakeholder.company;
    return `<form class="section" data-form="company"><h3>Add Company</h3>
      <input type="hidden" name="selected" value="${esc(state.selected.company || "")}">
      <div class="grid-2">
        ${field("Company Name", "name")}
        ${field("Legal Officer", "legalOfficer")}
        ${field("Father Name", "fatherName")}
        ${field("Age", "age", "", "number")}
        ${field("Designation", "designation")}
        ${field("Mobile Number", "mobile")}
        ${field("Mail ID", "email")}
        ${field("Address", "address", "", "textarea", null, "span-2")}
      </div>
      <div class="actions"><button class="btn primary" type="submit">${editing ? "Update" : "Save"}</button><button class="btn blue" type="button" data-action="update-company">Modify</button><button class="btn danger" type="button" data-action="delete-company">Delete</button></div>
      ${simpleTable(state.db.companies, ["name", "legalOfficer", "fatherName", "age", "designation", "mobile", "email"], "company")}
    </form>`;
  }

  function renderAdvocates() {
    const editing = !!state.editingStakeholder.advocate;
    return `<form class="section" data-form="advocate"><h3>Add Claimant Advocate</h3>
      <input type="hidden" name="selected" value="${esc(state.selected.advocate || "")}">
      <div class="grid-2">
        ${field("Name", "name")}
        ${field("Place of Practice", "place")}
        ${field("Mobile Number", "mobile")}
        ${field("Landline Number", "landline")}
      </div>
      <div class="actions"><button class="btn primary" type="submit">${editing ? "Update" : "Save"}</button><button class="btn blue" type="button" data-action="update-advocate">Modify</button><button class="btn danger" type="button" data-action="delete-advocate">Delete</button></div>
      ${simpleTable(state.db.advocates, ["name", "place", "mobile", "landline"], "advocate")}
    </form>`;
  }

  function renderInvestigators() {
    const editing = !!state.editingStakeholder.investigator;
    return `<form class="section" data-form="investigator"><h3>Investigator</h3>
      <input type="hidden" name="selected" value="${esc(state.selected.investigator || "")}">
      <div class="grid-2">
        ${field("Name of Investigator", "name")}
        ${field("Place/Area of Handling", "place")}
        ${field("Mobile No.", "mobile")}
        ${field("Landline No.", "landline")}
      </div>
      <div class="actions"><button class="btn primary" type="submit">${editing ? "Update" : "Save"}</button><button class="btn blue" type="button" data-action="update-investigator">Modify</button><button class="btn danger" type="button" data-action="delete-investigator">Delete</button></div>
      ${simpleTable(state.db.investigators || [], ["name", "place", "mobile", "landline"], "investigator")}
    </form>`;
  }

  function renderMactLocations() {
    const editing = !!state.editingStakeholder.mact;
    return `<form class="section" data-form="mact"><h3>MACT Location</h3>
      <input type="hidden" name="selected" value="${esc(state.selected.mact || "")}">
      <div class="grid-2">
        ${field("MACT Name", "mactName")}
        ${field("Payee Name", "payeeName")}
        ${field("Bank Name", "bankName")}
        ${field("IFSC Code", "ifsc")}
        ${field("MICR Code", "micr")}
        ${field("A/c Type", "accountType")}
        ${field("Bank A/c. No.", "accountNo")}
        <div class="field"><label>Authentic Document</label><input type="file" data-mact-upload="authenticDocument"></div>
      </div>
      <div class="actions"><button class="btn primary" type="submit">${editing ? "Update" : "Save"}</button><button class="btn blue" type="button" data-action="update-mact">Modify</button><button class="btn danger" type="button" data-action="delete-mact">Delete</button></div>
      ${simpleTable(state.db.mactLocations || [], ["mactName", "payeeName", "bankName", "ifsc", "accountNo", "authenticDocument"], "mact")}
    </form>`;
  }

  function simpleTable(rows, keys, kind) {
    return `<div class="table-wrap" style="margin-top:12px"><table><thead><tr><th>Select</th>${keys.map((k) => `<th>${esc(labelize(k))}</th>`).join("")}</tr></thead><tbody>
      ${rows.map((row) => `<tr class="${state.selected[kind] === row.id ? "selected" : ""}" data-select-row-kind="${esc(kind)}" data-select-row-id="${esc(row.id)}"><td><button class="select-dot ${state.selected[kind] === row.id ? "active" : ""}" type="button" title="Select row" data-select-${kind}="${esc(row.id)}"></button></td>${keys.map((k) => `<td>${tableCell(row, k)}</td>`).join("")}</tr>`).join("")}
    </tbody></table></div>`;
  }

  function tableCell(row, key) {
    if (key === "authenticDocument" && row[key]?.dataUrl) return `<button class="icon-btn" type="button" title="View" data-view-stakeholder-doc="${esc(row.id)}">View</button>`;
    return esc(row[key]);
  }

  function appAlert(message, title = "RLFCMS") {
    return showAppModal({ title, message, confirmText: "OK", alertOnly: true });
  }

  function appConfirm(message, title = "Please Confirm") {
    return showAppModal({ title, message, confirmText: "Yes", cancelText: "No" });
  }

  function showAppModal({ title, message, confirmText = "OK", cancelText = "", alertOnly = false }) {
    return new Promise((resolve) => {
      const modal = document.createElement("div");
      modal.className = "modal-backdrop";
      modal.innerHTML = `<div class="modal-card app-message-modal" role="dialog" aria-modal="true">
        <h3>${esc(title)}</h3>
        <p>${esc(message)}</p>
        <div class="actions">
          <button class="btn primary" type="button" data-modal-confirm>${esc(confirmText)}</button>
          ${alertOnly ? "" : `<button class="btn" type="button" data-modal-cancel>${esc(cancelText || "No")}</button>`}
        </div>
      </div>`;
      document.body.appendChild(modal);
      const close = (value) => {
        modal.remove();
        resolve(value);
      };
      modal.querySelector("[data-modal-confirm]")?.focus();
      modal.addEventListener("click", (event) => {
        if (event.target === modal || event.target.dataset.modalCancel !== undefined) close(false);
        if (event.target.dataset.modalConfirm !== undefined) close(true);
      });
      modal.addEventListener("keydown", (event) => {
        if (event.key === "Escape") close(false);
      });
    });
  }

  function alert(message) {
    appAlert(message);
  }

  function renderExport() {
    const categories = isLegalOfficer() ? ["Claim Details", "Hearing Details", "Documents Status"] : EXPORT_CATEGORIES;
    return `<h2 class="page-title">Export</h2>
      ${legalOfficerNotice()}
      <form class="section" data-form="export"><h3>Export Claims by Category</h3>
        <div class="grid-3">
          ${field("Claim Status", "status", "", "text", CLAIM_STATUSES)}
          ${companyFilterField("")}
          ${field("Claimant Advocate Name", "advocate", "", "text", searchAdvocateOptions())}
          ${field("Hearing Date From", "hearingFrom", "", "date")}
          ${field("Hearing Date To", "hearingTo", "", "date")}
          ${field("Export Category", "category", "", "text", categories)}
        </div>
        <div class="actions"><button class="btn primary" type="submit">Download CSV</button></div>
      </form>
      <p class="status-line">Select at least one filter before downloading. Master Data includes Claim Details and Documents Status.</p>`;
  }

  function renderUsers() {
    if (!state.user || state.user.role !== "Admin") return "<div class='notice'>Admin access required.</div>";
    const selectedUser = state.db.users.find((u) => u.id === state.selected.user);
    const values = selectedUser ? { ...selectedUser, active: selectedUser.active ? "Active" : "Inactive" } : {};
    const locked = !!selectedUser && !state.userEditMode;
    const attrs = locked ? "disabled" : "";
    return `<h2 class="page-title">User Management</h2>
      <form class="section" data-form="user"><div class="grid-3">
        ${fieldWithAttrs("User Name", "name", values.name || "", "text", null, "", "", attrs)}
        ${fieldWithAttrs("Role", "role", values.role || "", "text", USER_ROLES, "", "", attrs)}
        <div class="legal-officer-company ${values.role === "Legal Officer" ? "" : "hidden"}">${fieldWithAttrs("Company Name", "companyName", values.companyName || "", "text", state.db.companies.map((c) => c.name).filter(Boolean), "", "", attrs)}</div>
        ${fieldWithAttrs("User ID", "id", values.id || "", "text", null, "", "", selectedUser ? "readonly" : "")}
        ${fieldWithAttrs("Password", "password", values.password || "", "password", null, "", "", attrs)}
        ${fieldWithAttrs("Mobile Number", "mobile", values.mobile || "", "text", null, "", "", attrs)}
        ${fieldWithAttrs("Mail ID", "email", values.email || "", "email", null, "", "", attrs)}
        ${fieldWithAttrs("Status", "active", values.active || "Active", "text", ["Active", "Inactive"], "", "", attrs)}
      </div><div class="actions"><button class="btn primary" type="${selectedUser ? "button" : "submit"}" ${selectedUser ? `data-action="new-user"` : `data-user-submit="create"`}>Create ID</button><button class="btn blue" type="button" data-action="modify-user">Modify</button><button class="btn gold" type="submit" data-user-submit="update" ${state.userEditMode ? "" : "disabled"}>Update</button><button class="btn danger" type="button" data-action="delete-user">Delete</button></div>
      ${locked ? `<p class="status-line">Selected user details are locked. Click Modify to edit, then Update to save that row.</p>` : ""}
      </form>
      ${simpleTable(state.db.users.map((u) => ({ ...u, active: u.active ? "Active" : "Inactive" })), ["name", "role", "companyName", "id", "mobile", "email", "active"], "user")}`;
  }

  function renderCaseDetails() {
    const c = currentClaim();
    if (!c) return "<div class='notice'>No claim selected.</div>";
    return `<h2 class="page-title">Petition Details</h2>
      <div class="section"><h3>Registration</h3><div class="grid-3">
        ${detail("Ref. Number", c.refNumber)}
        ${detail("Date of Registration", formatDate(c.registrationDate))}
        ${detail("Claim No", c.claimNo)}
      </div></div>
      <div class="section"><h3>Petition Details</h3><div class="grid-3">
        ${detail("Case Type", c.caseType)}${detail("Case No", c.caseNo)}${detail("Court Location", c.courtPlace)}
        ${detail("Claimant Name", c.claimant)}${detail("Age", c.claimantAge)}${detail("Occupation", c.claimantOccupation)}
        ${detail("Claimed Income (per month)", c.claimedIncome)}${detail("Claimant Advocate", c.claimantAdvocate)}${detail("Claimt. Adv. No.", c.claimantAdvocateContact)}
        ${detail("Date of Summon", formatDate(c.dateOfSummon))}${detail("First Hearing", formatDate(c.firstHearing))}${detail("Claim Filed U/s.", c.claimFiledUs)}
        ${detail("Police Station Name", c.policeStationName)}${detail("FIR Number", c.firNumber)}${detail("Investigator Name", c.investigatorName)}
      </div></div>
      <div class="section"><h3>IV Records</h3><div class="grid-3">
        ${detail("Policy Number", c.policyNumber)}${detail("Policy Type", c.policyType)}${detail("Policy Start Date", formatDate(c.policyStartDate))}
        ${detail("Policy End Date", formatDate(c.policyEndDate))}${detail("Close Proximity", c.closeProximity)}${detail("Policy Status", c.policyStatus)}
        ${detail("Policy is Valid", c.policyValid)}${detail("IV Reg. No.", c.vehicle)}${detail("No. of Vehicle/s Involved", c.vehicleInvolved)}
      </div></div>
      <div class="actions"><button class="btn blue" type="button" data-action="back-to-edit">Modify/Edit Claim</button></div>`;
  }

  function detail(label, value) {
    return `<div class="field"><label>${esc(label)}</label><div>${esc(value)}</div></div>`;
  }

  async function saveStakeholder(kind, rows, data, requiredKey, label) {
    delete data.selected;
    if (!String(data[requiredKey] || "").trim()) return alert(`Enter ${label} details before saving.`);
    const existing = state.selected[kind] ? rows.find((row) => row.id === state.selected[kind]) : null;
    const isUpdate = !!existing && !!state.editingStakeholder[kind];
    if (isUpdate && !await appConfirm(`Update this ${label}?`)) return;
    const target = isUpdate ? existing : { id: uid(kind) };
    Object.assign(target, data);
    if (!isUpdate) rows.push(target);
    state.selected[kind] = target.id;
    state.editingStakeholder[kind] = false;
    persist();
  }

  function render() {
    const app = document.getElementById("app");
    if (!state.user) {
      app.innerHTML = renderLogin();
      return;
    }
    if (enforceActiveSession()) return;
    if (isLegalOfficer() && !["home", "search", "export", "claim"].includes(state.view)) state.view = "home";
    const views = {
      home: renderHome,
      claim: renderClaimEditor,
      search: renderSearch,
      stakeholders: renderStakeholders,
      export: renderExport,
      users: renderUsers,
      backup: renderBackup,
      details: renderCaseDetails
    };
    app.innerHTML = appLayout((views[state.view] || renderHome)());
    lockCaseFields();
  }

  function lockCaseFields() {
    if (state.view !== "claim" || state.activeClaimMainTab !== "case") return;
    const tab = state.activeClaimTab === "claim" ? "summary" : state.activeClaimTab;
    if (isInlineRowEditorTab(tab)) return;
    if (!isReadOnlyClaimView() && (tab === "documents" || state.detailEdit[tab])) return;
    document.querySelectorAll('form[data-form="claim"] input:not([type="hidden"]):not([name^="select-"]), form[data-form="claim"] select, form[data-form="claim"] textarea').forEach((el) => {
      if (el.type === "file" || el.dataset.dmsFilter !== undefined) return;
      el.disabled = true;
    });
    document.querySelectorAll('form[data-form="claim"] button').forEach((button) => {
      if (button.dataset.claimTab
        || button.dataset.detailModify
        || button.dataset.rowAdd
        || button.dataset.rowEdit
        || button.dataset.rowDelete
        || isRealtimeDocumentButton(button)) return;
      button.disabled = true;
    });
  }

  function isInlineRowEditorTab(tab) {
    return tab === "victim" || tab === "hearing";
  }

  function isRealtimeDocumentButton(button) {
    return !!(button.dataset.viewDoc
      || button.dataset.viewOtherDoc
      || button.dataset.viewClosure
      || button.dataset.viewFilingDoc
      || button.dataset.deleteDoc
      || button.dataset.deleteOtherDoc
      || button.dataset.deleteClosure
      || button.dataset.deleteFilingRow
      || button.dataset.markUploaded
      || button.dataset.clearUploaded
      || button.dataset.action === "delete-claim"
      || button.dataset.action === "reopen-claim"
      || button.dataset.action === "close-claim"
      || button.dataset.action === "add-filing-document"
      || button.dataset.action === "add-additional-doc");
  }
  function deletedItemTitle(type, payload) {
    if (type === "Claim") return payload.refNumber || payload.claimNo || payload.caseNo || "Claim";
    if (type === "Document") return payload.documentName || payload.name || "Document";
    if (type === "Filing Detail") return payload.name || "Filing Detail";
    if (type === "Closure Document") return payload.name || "Closure Document";
    return payload.name || payload.mactName || payload.id || type;
  }

  function recordDeletedItem(type, payload, restore) {
    state.db.deletedItems = Array.isArray(state.db.deletedItems) ? state.db.deletedItems : [];
    state.db.deletedItems.unshift({
      id: uid("deleted"),
      type,
      title: deletedItemTitle(type, payload),
      userName: state.user?.name || state.user?.id || "Unknown User",
      userId: state.user?.id || "",
      deletedAt: nowStamp(),
      payload: JSON.parse(JSON.stringify(payload || {})),
      restore: JSON.parse(JSON.stringify(restore || {}))
    });
  }

  function restoreDeletedItem(id) {
    const index = (state.db.deletedItems || []).findIndex((item) => item.id === id);
    if (index < 0) return;
    const item = state.db.deletedItems[index];
    const restore = item.restore || {};
    if (restore.area === "claim") {
      state.db.claims.push(item.payload);
    } else if (restore.area === "standard-document") {
      const claim = state.db.claims.find((c) => c.id === restore.claimId);
      if (!claim) return alert("Original claim not found. Restore the claim first.");
      claim.documents = normalizeDocuments(claim.documents);
      const slot = findDocumentSlot(claim, restore.documentName);
      slot.doc.files = [...(slot.doc.files || []), item.payload];
    } else if (restore.area === "additional-document") {
      const claim = state.db.claims.find((c) => c.id === restore.claimId);
      if (!claim) return alert("Original claim not found. Restore the claim first.");
      claim.additionalDocuments = normalizeAdditionalDocuments(claim.additionalDocuments);
      let row = claim.additionalDocuments.find((doc) => doc.id === restore.documentId || doc.name === restore.documentName);
      if (!row) {
        row = { id: restore.documentId || uid("other-doc"), name: restore.documentName || item.payload.documentName || "Additional Document", files: [] };
        claim.additionalDocuments.push(row);
      }
      row.files = [...(row.files || []), item.payload];
    } else if (restore.area === "filing-row") {
      const claim = state.db.claims.find((c) => c.id === restore.claimId);
      if (!claim) return alert("Original claim not found. Restore the claim first.");
      claim.additionalFilingDetails = normalizeAdditionalFilingDetails(claim.additionalFilingDetails);
      claim.additionalFilingDetails.push(item.payload);
    } else if (restore.area === "claim-row") {
      const claim = state.db.claims.find((c) => c.id === restore.claimId);
      if (!claim) return alert("Original claim not found. Restore the claim first.");
      claim[restore.kind] = [...(claim[restore.kind] || []), item.payload];
    } else if (restore.area === "closure-document") {
      const claim = state.db.claims.find((c) => c.id === restore.claimId);
      if (!claim) return alert("Original claim not found. Restore the claim first.");
      claim[restore.key] = [...(claim[restore.key] || []), item.payload];
    } else if (restore.area === "stakeholder") {
      const rows = state.db[restore.collection];
      if (Array.isArray(rows)) rows.push(item.payload);
    }
    state.db.deletedItems.splice(index, 1);
    persist();
  }

  function renderDeletedItems() {
    const rows = state.db.deletedItems || [];
    return `<div class="section">
      <h3>Restore Deleted Items</h3>
      <p class="status-line">Deleted claims, documents, and details are listed here with the deleted item name, user, date, and time.</p>
      <div class="table-wrap"><table><thead><tr><th>Type</th><th>Description / Name</th><th>Deleted By</th><th>Deleted Date & Time</th><th>Action</th></tr></thead><tbody>
        ${rows.map((item) => `<tr>
          <td>${esc(item.type)}</td>
          <td>${esc(item.title)}</td>
          <td>${esc(item.userName || item.userId)}</td>
          <td>${esc(formatDateTime(item.deletedAt))}</td>
          <td><button class="btn primary" type="button" data-restore-item="${esc(item.id)}">Restore</button><button class="btn danger" type="button" data-delete-restore-item="${esc(item.id)}">Delete</button></td>
        </tr>`).join("") || `<tr><td colspan="5" class="empty-row">No deleted items available for restore.</td></tr>`}
      </tbody></table></div>
    </div>`;
  }

  function renderBackup() {
    if (!state.user || state.user.role !== "Admin") return "<div class='notice'>Admin access required.</div>";
    const active = state.activeBackupTab || "backup";
    return `<h2 class="page-title">Vault Backup</h2>
      <div class="tabs">
        <button type="button" data-backup-tab="backup" class="${active === "backup" ? "active" : ""}">Backup</button>
        <button type="button" data-backup-tab="cloud" class="${active === "cloud" ? "active" : ""}">Cloud Storage</button>
        <button type="button" data-backup-tab="restore" class="${active === "restore" ? "active" : ""}">Restore</button>
      </div>
      ${active === "backup" ? `<div class="section">
        <h3>Backup and Data Share</h3>
        <p class="status-line">Push Data downloads a JSON backup. Pull Data imports a backup JSON file.</p>
        <p class="status-line">Cloud status: ${esc(state.cloudSyncStatus)}</p>
        <div class="actions">
          <button class="btn primary" type="button" data-action="push-data">Push Data</button>
          <label class="btn danger" for="pullDataFile">Pull Data</label>
          <input id="pullDataFile" type="file" accept="application/json" style="display:none">
        </div>
      </div>` : active === "cloud" ? renderCloudStorage() : renderDeletedItems()}`;
  }

  function renderCloudStorage() {
    const config = cloudConfig || defaultCloudConfig();
    const provider = config.pendingProvider || config.provider || "Supabase";
    const localReady = !!(config.localBrowserTransferReady || state.localBrowserTransferReady);
    return `<form class="section" data-form="cloud-storage">
      <h3>Vault Backup in Cloud Storage</h3>
      <p class="status-line">For 10 GB or larger storage, use a hosted PocketBase, Supabase, Firebase, or Appwrite project with enough plan capacity. PocketBase is ready here through its URL, collection, and record key fields.</p>
      <p class="status-line">Save your cloud details here, then use Sync Cloud Storage to push the current RLFCMS data and pull the latest stored data.</p>
      ${provider === "Local Browser" && !localReady ? `<p class="notice">Local Browser selected. First transfer old data from your previous cloud provider to Local Browser. After successful transfer, local browser data will work in real time on this browser.</p>` : ""}
      <p class="status-line">Cloud status: ${esc(state.cloudSyncStatus)}</p>
      ${state.cloudTransferProgress ? `<div class="transfer-progress"><div style="width:${Math.max(0, Math.min(100, state.cloudTransferProgress))}%"></div><span>${esc(String(state.cloudTransferProgress))}%</span></div>` : ""}
      <div class="grid-2">
        ${field("Cloud Storage Name", "storageName", config.storageName || "")}
        ${field("Cloud Provider", "provider", provider, "text", CLOUD_PROVIDERS)}
      </div>
      <div class="cloud-provider-fields">
        <div class="grid-2 ${provider === "Supabase" ? "" : "hidden"}" data-provider-fields="Supabase">
          ${field("Supabase URL", "supabaseUrl", config.supabaseUrl || "")}
          ${field("Supabase Anon Key", "supabaseAnonKey", config.supabaseAnonKey || "", "password")}
          ${field("Supabase Table Name", "supabaseTable", config.supabaseTable || "rlfcms_data")}
        </div>
        <div class="grid-2 ${provider === "Firebase" ? "" : "hidden"}" data-provider-fields="Firebase">
          ${field("Firebase API Key", "firebaseApiKey", config.firebaseApiKey || "", "password")}
          ${field("Firebase Auth Domain", "firebaseAuthDomain", config.firebaseAuthDomain || "")}
          ${field("Firebase Project ID", "firebaseProjectId", config.firebaseProjectId || "")}
          ${field("Firebase App ID", "firebaseAppId", config.firebaseAppId || "")}
        </div>
        <div class="grid-2 ${provider === "PocketBase" ? "" : "hidden"}" data-provider-fields="PocketBase">
          ${field("PocketBase URL", "pocketbaseUrl", config.pocketbaseUrl || "")}
          ${field("PocketBase Collection", "pocketbaseCollection", config.pocketbaseCollection || "rlfcms_data")}
          ${field("PocketBase Record Key", "pocketbaseRecordKey", config.pocketbaseRecordKey || "main")}
        </div>
        <div class="grid-2 ${provider === "Appwrite" ? "" : "hidden"}" data-provider-fields="Appwrite">
          ${field("Appwrite Endpoint", "appwriteEndpoint", config.appwriteEndpoint || "")}
          ${field("Appwrite Project ID", "appwriteProjectId", config.appwriteProjectId || "")}
          ${field("Appwrite Database ID", "appwriteDatabaseId", config.appwriteDatabaseId || "")}
          ${field("Appwrite Collection ID", "appwriteCollectionId", config.appwriteCollectionId || "")}
          ${field("Appwrite API Key", "appwriteApiKey", config.appwriteApiKey || "", "password")}
          ${field("Appwrite Document ID", "appwriteDocumentId", config.appwriteDocumentId || "main")}
        </div>
      </div>
      <div class="transfer-panel">
        <h3>Transfer Data Between Providers</h3>
        <div class="grid-2">
          ${field("Transfer From", "transferSourceProvider", config.transferSourceProvider || "Supabase", "text", CLOUD_PROVIDERS)}
          ${field("Transfer To", "transferTargetProvider", config.transferTargetProvider || "PocketBase", "text", CLOUD_PROVIDERS)}
        </div>
        <p class="status-line">The app reads the older data from the source, merges it into RLFCMS, then writes the merged data to the selected target provider.</p>
      </div>
      <div class="actions">
        <button class="btn primary" type="submit">Save Cloud Settings</button>
        <button class="btn blue" type="button" data-action="sync-cloud-storage">Sync Cloud Storage</button>
        <button class="btn gold" type="button" data-action="transfer-cloud-provider">Transfer Data</button>
      </div>
    </form>`;
  }

  async function transferCloudProvider() {
    const source = cloudConfig.transferSourceProvider || "Supabase";
    const target = cloudConfig.transferTargetProvider || "Firebase";
    if (source === target) return alert("Select different source and target providers.");
    if (!await appConfirm(`Transfer data from ${source} to ${target}?`)) return;
    state.cloudTransferProgress = 10;
    state.cloudSyncStatus = `Transferring data from ${source} to ${target}...`;
    render();
    try {
      state.cloudTransferProgress = 25;
      render();
      const sourceDb = await readCloudProvider(source);
      state.cloudTransferProgress = 55;
      render();
      state.db = mergeDb(state.db, sourceDb, { preferRemote: true });
      state.cloudTransferProgress = 75;
      render();
      await writeCloudProvider(target, state.db);
      state.cloudTransferProgress = 100;
      cloudConfig.lastTransfer = { source, target, at: nowStamp() };
      if (target === "Local Browser") {
        state.localBrowserTransferReady = true;
        cloudConfig.localBrowserTransferReady = true;
        cloudConfig.provider = "Local Browser";
      }
      localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(cloudConfig));
      saveLocal(true, false);
      state.cloudSyncStatus = target === "Local Browser"
        ? "Transfer complete: old data moved to Local Browser. Local browser data is now active in real time on this browser."
        : `Transfer complete: ${source} to ${target}. You can now select ${target} as Cloud Provider and sync.`;
      alert(state.cloudSyncStatus);
      state.cloudTransferProgress = 0;
      render();
    } catch (error) {
      state.cloudSyncStatus = `Transfer failed: ${error.message || error}`;
      alert(state.cloudSyncStatus);
      state.cloudTransferProgress = 0;
      render();
    }
  }

  async function syncActiveCloudProvider() {
    const provider = cloudConfig.provider || "Supabase";
    try {
      state.db = preserveCurrentSession(cleanDbForSync(state.db));
      const remoteDb = await readCloudProvider(provider);
      state.db = preserveCurrentSession(cleanDbForSync(mergeDb(state.db, remoteDb, { preferRemote: false })));
      await writeCloudProvider(provider, state.db);
      state.localDirty = false;
      state.lastRemoteUpdatedAt = nowStamp();
      state.cloudSyncStatus = provider === "Supabase"
        ? `Supabase cloud storage synced at ${formatDateTime(state.lastRemoteUpdatedAt)}. Claim data synced; uploaded file contents remain stored locally on the uploading browser.`
        : `${provider} cloud storage synced at ${formatDateTime(state.lastRemoteUpdatedAt)}`;
      saveLocal(true, false);
      saveMeta();
      return true;
    } catch (error) {
      state.cloudSyncStatus = `${provider} sync failed: ${error.message || error}`;
      console.warn(`${provider} sync failed.`, error);
      return false;
    }
  }

  async function closeCurrentClaim() {
    const claim = currentClaim();
    if (!claim) return alert("No claim selected.");
    const form = document.querySelector('[data-form="claim"]');
    if (form) mergeOpenClaimForm();
    const closureData = form ? { ...currentClaim(), ...formValues(form) } : currentClaim();
    if (!validateClosureForm(closureData || {})) return;
    const closureType = currentClaim()?.closureType || closureData?.closureType || "";
    const nextStatus = statusForClosureType(closureType);
    if (!nextStatus) return alert("Select Closure Type before closing the claim.");
    if (!await appConfirm(`Close this claim as ${nextStatus}?`)) return;
    if (!await acquireClaimLock(claim.id)) return;
    claim.status = nextStatus;
    claim.closedAt = nowStamp();
    claim.reopenUnlocked = false;
    claim.closedBy = state.user?.id || "";
    claim.lastWorkedBy = state.user?.id || "";
    claim.lastWorkedByName = state.user?.name || state.user?.id || "";
    claim.lastWorkedAt = nowStamp();
    releaseClaimLock(claim.id);
    persist();
    alert(`Claim closed. Status changed to ${nextStatus}.`);
  }

  function saveClaimFromForm(form) {
    const data = formValues(form);
    let claim = state.db.claims.find((c) => c.id === data.id);
    const isNew = !claim;
    if (!claim) {
      claim = blankClaim();
      claim.id = data.id || claim.id;
      state.db.claims.push(claim);
    }
    if ("accidentDate" in data || "filingDate" in data) {
      data.limitationBarred = limitationStatus(data.accidentDate || claim.accidentDate, data.filingDate || claim.filingDate);
    }
    if (data.caseType === "WC") {
      data.claimFiledUs = "22 of EC Act";
    } else if (data.caseType === "MACT") {
      data.claimFiledUs = String(data.claimFiledUs || claim.claimFiledUs || "")
        .split("/")
        .map((x) => x.trim())
        .filter((x) => x && x !== "22 of EC Act")
        .join(" / ");
    }
    if (data.vehicleInvolved === "Single Vehicle") {
      data.tpVehicleCategory = "";
      data.tpVehicleType = "";
    }
    if ("accidentDateTime" in data || "accidentRegisterDateTime" in data) {
      data.accidentRegisterTat = String(daysBetween(datePart(data.accidentDateTime || data.accidentDate || claim.accidentDateTime || claim.accidentDate), datePart(data.accidentRegisterDateTime || claim.accidentRegisterDateTime)));
      data.accidentRegisterDelay = delayStatus(data.accidentRegisterTat);
    }
    if ("accidentDateTime" in data || "firDateTime" in data) {
      data.firTat = String(daysBetween(datePart(data.accidentDateTime || data.accidentDate || claim.accidentDateTime || claim.accidentDate), datePart(data.firDateTime || claim.firDateTime)));
      data.firDelay = delayStatus(data.firTat);
    }
    if ("closureType" in data && isExonerationClosure(data.closureType)) {
      data.insurerShare = "0.00";
      data.totalPayable = "0.00";
      data.dateOfAward = data.dateOfAward || data.dateOfOrder || "";
    }
    if ("closureType" in data && data.closureType === "Lok Adalat Award") {
      data.totalPayable = Number(data.insurerShare || 0).toFixed(2);
    }
    if ("closureType" in data || "insurerShare" in data || "rateOfInterest" in data || "interestFrom" in data || "interestTo" in data || "dismissalDays" in data || "costAmount" in data) {
      Object.assign(data, closureTotals({ ...claim, ...data }));
    }
    Object.assign(claim, data);
    if (claim.status === "Pending") {
      claim.closedAt = "";
      claim.closedBy = "";
      claim.reopenUnlocked = false;
    }
    claim.lastWorkedBy = state.user?.id || "";
    claim.lastWorkedByName = state.user?.name || state.user?.id || "";
    claim.lastWorkedAt = nowStamp();
    saveCompensationFromData(claim, data);
    if ("filingName-0" in data) {
      claim.filings = FILING_NAMES.map((name, i) => ({
        name: data[`filingName-${i}`] || name,
        receiptDate: data[`filingReceiptDate-${i}`] || "",
        filingDate: data[`filingFilingDate-${i}`] || "",
        uploaded: data[`filingUploaded-${i}`] || "No"
      }));
    }
    if ("docName-0" in data) {
      const previousDocs = normalizeDocuments(claim.documents);
      claim.documents = DOC_NAMES.map((name, i) => ({
        name: data[`docName-${i}`] || name,
        files: (previousDocs[i] || {}).files || []
      }));
    }
    claim.additionalDocuments = normalizeAdditionalDocuments(claim.additionalDocuments);
    const filingDetailIndexes = Object.keys(data)
      .filter((key) => key.startsWith("additionalFilingName-"))
      .map((key) => Number(key.split("-")[1]))
      .sort((a, b) => a - b);
    if (filingDetailIndexes.length) {
      const previousFilingDetails = normalizeAdditionalFilingDetails(claim.additionalFilingDetails);
      claim.additionalFilingDetails = filingDetailIndexes.map((i) => ({
        id: data[`additionalFilingId-${i}`] || uid("filing-doc"),
        name: data[`additionalFilingName-${i}`] || "Additional Document",
        receivedDate: data[`additionalFilingReceivedDate-${i}`] || "",
        filingDate: data[`additionalFilingDate-${i}`] || "",
        files: previousFilingDetails[i]?.files || []
      }));
    }
    claim.additionalFilingDetails = normalizeAdditionalFilingDetails(claim.additionalFilingDetails);
    if (!claim.refNumber) claim.refNumber = `RLFCMS-${new Date().getFullYear()}-${String(state.db.claims.indexOf(claim) + 1).padStart(4, "0")}`;
    if (!claim.registrationDate) claim.registrationDate = today();
    state.activeClaimId = claim.id;
    state.detailEdit = {};
    state.missingClaimFields = [];
    saveLocal(true, true);
    pushRemote();
    if (isNew) {
      alert(`New claim is generated with Reference Number: ${claim.refNumber} and Date of Registration: ${formatDate(claim.registrationDate)}.`);
      state.draftClaim = null;
      state.activeClaimMainTab = "case";
      state.activeClaimTab = "summary";
      state.view = "claim";
    } else {
      releaseClaimLock(claim.id);
    }
    render();
  }

  function saveCompensationFromData(claim, data) {
    const keys = Object.keys(data).filter((key) => key.startsWith("compensation_"));
    if (!keys.length) return;
    const heads = normalizeCompensationHeads(claim);
    PECUNIARY_DAMAGE_HEADS.forEach((label) => {
      const key = compensationKey(label);
      const fieldName = compensationFieldName("pecuniary", label);
      heads.pecuniary[key] = data[fieldName] || "";
    });
    NON_PECUNIARY_DAMAGE_HEADS.forEach((label) => {
      const key = compensationKey(label);
      const fieldName = compensationFieldName("nonPecuniary", label);
      heads.nonPecuniary[key] = data[fieldName] || "";
    });
    claim.compensationHeads = heads;
    claim.compensationPecuniaryTotal = compensationSectionTotal(heads, "pecuniary");
    claim.compensationNonPecuniaryTotal = compensationSectionTotal(heads, "nonPecuniary");
    claim.compensationTotalAmount = compensationTotal(heads);
  }

  function validateNewClaim(data) {
    const missing = REQUIRED_NEW_CLAIM_FIELDS
      .filter(([, key]) => !(data.vehicleInvolved === "Single Vehicle" && ["tpVehicleCategory", "tpVehicleType"].includes(key)))
      .filter(([, key]) => !data[key])
      .map(([, key]) => key);
    state.missingClaimFields = missing;
    if (missing.length) {
      state.draftClaim = { ...(state.draftClaim || blankClaim()), ...data };
      render();
      requestAnimationFrame(() => {
        const first = document.querySelector(".missing-field input, .missing-field select, .missing-field textarea");
        if (first) first.focus();
      });
      return false;
    }
    state.missingClaimFields = [];
    return true;
  }

  function validateCaseDetailsUpdate(data) {
    const missing = REQUIRED_NEW_CLAIM_FIELDS
      .filter(([, key]) => !(data.vehicleInvolved === "Single Vehicle" && ["tpVehicleCategory", "tpVehicleType"].includes(key)))
      .filter(([, key]) => !data[key])
      .map(([, key]) => key);
    state.missingClaimFields = missing;
    if (missing.length) {
      const claim = currentClaim();
      if (claim) Object.assign(claim, data);
      state.detailEdit.summary = true;
      render();
      requestAnimationFrame(() => {
        const first = document.querySelector(".missing-field input, .missing-field select, .missing-field textarea");
        if (first) first.focus();
      });
      return false;
    }
    state.missingClaimFields = [];
    return true;
  }

  function validateClosureForm(data) {
    const missing = closureRequiredFields(data)
      .filter((key) => !data[key])
      .map((key) => key);
    state.missingClaimFields = missing;
    if (missing.length) {
      const claim = currentClaim();
      if (claim) Object.assign(claim, data);
      state.detailEdit.closure = true;
      render();
      requestAnimationFrame(() => {
        const first = document.querySelector(".missing-field input, .missing-field select, .missing-field textarea");
        if (first) first.focus();
      });
      return false;
    }
    state.missingClaimFields = [];
    return true;
  }

  function rowHasValue(values) {
    return Object.values(values || {}).some((value) => String(value ?? "").trim() !== "");
  }

  async function addRow(kind, values) {
    const claim = currentClaim();
    if (!claim) return;
    if (!rowHasValue(values)) return alert("Fill at least one field before adding a row.");
    if (!isInlineRowKind(kind) && !await acquireRowEditLock(claim.id)) return;
    const target = state.db.claims.find((item) => item.id === claim.id);
    if (!target) return;
    target[kind] = Array.isArray(target[kind]) ? target[kind] : [];
    const row = { id: uid(kind), ...values };
    target[kind].push(row);
    state.selected[kind] = row.id;
    state.editingRow[kind] = "";
    releaseClaimLock(target.id);
    persist();
  }

  function selectedRow(kind) {
    const claim = currentClaim();
    return claim && claim[kind] ? claim[kind].find((r) => r.id === state.selected[kind]) : null;
  }

  async function editRow(kind, values) {
    const row = selectedRow(kind);
    const claim = currentClaim();
    if (!row) return alert("Select a row first.");
    if (!rowHasValue(values)) return alert("Fill at least one field before updating a row.");
    if (!await appConfirm("Update selected row?")) return;
    if (!isInlineRowKind(kind) && !await acquireRowEditLock(claim?.id)) return;
    Object.assign(row, values);
    releaseClaimLock(claim.id);
    persist();
  }

  async function deleteRow(kind) {
    const claim = currentClaim();
    if (!claim || !state.selected[kind]) return alert("Select a row first.");
    if (isClaimClosedLocked(claim)) return alert("This claim is closed. Admin must click Reopen before modification.");
    if (!await appConfirm("Delete selected row?")) return;
    if (!isInlineRowKind(kind) && !await acquireRowEditLock(claim.id)) return;
    const row = (claim[kind] || []).find((r) => r.id === state.selected[kind]);
    if (row) recordDeletedItem(`${labelize(kind)} Detail`, row, { area: "claim-row", claimId: claim.id, kind });
    claim[kind] = (claim[kind] || []).filter((r) => r.id !== state.selected[kind]);
    state.selected[kind] = "";
    state.editingRow[kind] = "";
    releaseClaimLock(claim.id);
    persist();
  }

  function claimExportFields() {
    return [
      ["Ref. No.", "refNumber"],
      ["Date of Registration", "registrationDate"],
      ["Status", "status"],
      ["Claim No", "claimNo"],
      ["Case Type", "caseType"],
      ["Loss Type", "lossType"],
      ["Case No", "caseNo"],
      ["Case Year", "caseYear"],
      ["Court Name", "court"],
      ["Court Location", "courtPlace"],
      ["Claimant Name", "claimant"],
      ["Age", "claimantAge"],
      ["Occupation", "claimantOccupation"],
      ["Claimed Income (per month)", "claimedIncome"],
      ["Claimant Advocate", "claimantAdvocate"],
      ["Claimt. Adv. No.", "claimantAdvocateContact"],
      ["Insured Name", "insuredName"],
      ["Insurer Name", "insurerName"],
      ["Other Respondent", "otherRespondent"],
      ["Claim Filed U/s.", "claimFiledUs"],
      ["Policy No.", "policyNumber"],
      ["IV Reg. No.", "vehicle"],
      ["No. of Vehicle/s Involved", "vehicleInvolved"],
      ["TP Vehicle Category", "tpVehicleCategory"],
      ["TP Vehicle Type", "tpVehicleType"],
      ["IV Category", "ivVehicleCategory"],
      ["IV Type", "ivVehicleType"],
      ["Victim Position/Capacity", "victimPosition"],
      ["Claim Amount", "amount"],
      ["Accident Date", "accidentDate"],
      ["Filing Date", "filingDate"],
      ["Limitation Barred", "limitationBarred"],
      ["Date of Summon", "dateOfSummon"],
      ["Police Station Name", "policeStationName"],
      ["FIR Number", "firNumber"],
      ["Case Brief as per Claim Petition", "caseBrief"],
      ["Internal Notes", "internalNotes"],
      ["Accident Date & Time", "accidentDateTime"],
      ["Accident Register Date & Time", "accidentRegisterDateTime"],
      ["Different Days (Accident Date to Accident Register)", "accidentRegisterTat"],
      ["Accident Register Delay Status", "accidentRegisterDelay"],
      ["FIR Date & Time", "firDateTime"],
      ["Different Days (Accident Date to FIR Date)", "firTat"],
      ["FIR Delay Status", "firDelay"],
      ["Policy Type", "policyType"],
      ["Policy Start Date", "policyStartDate"],
      ["Policy End Date", "policyEndDate"],
      ["Close Proximity", "closeProximity"],
      ["Policy Status", "policyStatus"],
      ["Policy is Valid", "policyValid"],
      ["IV Driver Name", "ivDriverName"],
      ["DL Number", "dlNumber"],
      ["DL Type", "dlType"],
      ["DL From Date", "dlValidFrom"],
      ["DL To Date", "dlValidTo"],
      ["DL is Valid", "dlIsValid"],
      ["FC Available", "fcAvailable"],
      ["FC From Date", "fcValidFrom"],
      ["FC To Date", "fcValidTo"],
      ["FC is Valid", "fcIsValid"],
      ["Permit Number", "permitNumber"],
      ["Permit Type", "permitType"],
      ["Permit From Date", "permitValidFrom"],
      ["Permit To Date", "permitValidTo"],
      ["Permit is Valid", "permitIsValid"],
      ["Nature of Loss", "lossType"],
      ["TP Property Type", "tpPropertyType"],
      ["Asset Description", "assetDescription"],
      ["Asset Damage Details", "assetDamageDetails"],
      ["Estimated Loss", "estimatedLossAmount"],
      ["Actual Loss", "actualLossAmount"],
      ["Injury Details", (c) => summarizeRows(c.injuries, ["name", "age", "occupation", "income", "admissionDate", "dischargeDate", "hospitalization", "hospitalName", "medicalBills", "injuryDetails", "surgeryDetails"])],
      ["Legalheir Details", (c) => summarizeRows(c.deaths, ["name", "age", "gender", "relationship", "other"])],
      ["No. of Connected Claims", (c) => connectedClaims(c).length],
      ["Connected Claim Details", (c) => summarizeRows(connectedClaims(c), ["claimNo", "caseNo", "caseYear", "courtPlace", "claimant", "claimantAdvocate", "amount", "status"])],
      ["OD Reported", "odReported"],
      ["OD Claim Status", "odClaimStatus"],
      ["Reason for Partly Settled/Repudiation", "odReason"],
      ["Investigator Name", "investigatorName"],
      ["Inv. Contact No.", "investigatorContactNo"],
      ["IR Received Date", "irReceivedDate"],
      ["Claim Category", "claimCategory"],
      ["Contest / LM Type", "contestLmType"],
      ["Case Brief as per Investigation Report", "investigationCaseBrief"],
      ["Advocate Note", "internalNotes"],
      ["CNR No.", "cnrNumber"],
      ["Last Hearing", "lastHearing"],
      ["Next Hearing", "hearingDate"],
      ["Stage", "stage"],
      ["Sub Stage", "subStage"],
      ["Hearing History", (c) => summarizeRows(c.hearings, ["filingDate", "lastHearing", "nextHearing", "stage", "subStage"])],
      ["Vakalatnama Received", "vakalatReceivedDate"],
      ["Vakalatnama Filed", "vakalatFiledDate"],
      ["Counter Statement Received", "counterReceivedDate"],
      ["Counter Statement Filed", "counterFiledDate"],
      ["170 Application Received", "app170ReceivedDate"],
      ["170 Application Filed", "app170FiledDate"],
      ["Written Arguments Received", "writtenArgumentsReceivedDate"],
      ["Written Arguments Filed", "writtenArgumentsFiledDate"],
      ["Set-aside Application Received", "setAsideReceivedDate"],
      ["Set-aside Application Filed", "setAsideFiledDate"],
      ["Additional Filing Documents", (c) => summarizeRows(normalizeAdditionalFilingDetails(c.additionalFilingDetails), ["name", "receivedDate", "filingDate"])],
      ["Judge Name", "judgeName"],
      ["Date of Award", "dateOfAward"],
      ["Total Award", "totalAward"],
      ["Our Insurer's Share", "insurerShare"],
      ["Rate of Interest", "rateOfInterest"],
      ["Interest From", "interestFrom"],
      ["Interest To", "interestTo"],
      ["Total Days", "totalDays"],
      ["Dismissal Days", "dismissalDays"],
      ["Remaining Days", "remainingDays"],
      ["Interest Amount", "interestAmount"],
      ["Cost Amount", "costAmount"],
      ["Total Payable", "totalPayable"],
      ...compensationExportFields()
    ];
  }

  function compensationExportFields() {
    return [
      ...PECUNIARY_DAMAGE_HEADS.map((label) => [`Compensation - ${label}`, (c) => normalizeCompensationHeads(c).pecuniary[compensationKey(label)] || ""]),
      ...NON_PECUNIARY_DAMAGE_HEADS.map((label) => [`Compensation - ${label}`, (c) => normalizeCompensationHeads(c).nonPecuniary[compensationKey(label)] || ""])
    ];
  }

  function summarizeRows(rows, keys) {
    return (rows || []).map((row) => keys.map((key) => `${labelize(key)}: ${row?.[key] || "-"}`).join(" | ")).join("; ");
  }

  function yesNo(value) {
    return value ? "Yes" : "No";
  }

  function documentExportHeaders() {
    return [...DOC_NAMES.map((name) => `${name} Uploaded Yes/No`), "Other Documents"];
  }

  function documentExportRow(claim) {
    const docs = normalizeDocuments(claim.documents);
    const standard = DOC_NAMES.map((name) => {
      const doc = docs.find((row) => row.name === name);
      return yesNo(doc && doc.files && doc.files.length);
    });
    const other = normalizeAdditionalDocuments(claim.additionalDocuments)
      .map((doc) => `${doc.name}: ${yesNo((doc.files || []).length)}`)
      .join("; ");
    return [...standard, other];
  }

  function claimDetailsExport(claims) {
    const fields = claimExportFields();
    const headers = fields.map(([label]) => label);
    const rows = claims.map((claim) => [
      ...fields.map(([, getter]) => typeof getter === "function" ? getter(claim) : claim[getter])
    ]);
    return [headers, ...rows].map((row) => row.map(csvEsc).join(",")).join("\n");
  }

  function masterDataExport(claims) {
    const fields = claimExportFields();
    const headers = [...fields.map(([label]) => label), ...documentExportHeaders()];
    const rows = claims.map((claim) => [
      ...fields.map(([, getter]) => typeof getter === "function" ? getter(claim) : claim[getter]),
      ...documentExportRow(claim)
    ]);
    return [headers, ...rows].map((row) => row.map(csvEsc).join(",")).join("\n");
  }

  function latestHearingDetails(claim) {
    const hearings = Array.isArray(claim.hearings) ? claim.hearings.filter(Boolean) : [];
    const latest = hearings.length ? hearings[hearings.length - 1] : {};
    return {
      cnrNumber: latest.cnrNumber || claim.cnrNumber || "",
      filingDate: latest.filingDate || claim.filingDate || "",
      lastHearing: latest.lastHearing || claim.lastHearing || "",
      nextHearing: latest.nextHearing || claim.hearingDate || "",
      stage: latest.stage || claim.stage || "",
      subStage: latest.subStage || claim.subStage || ""
    };
  }

  function hearingDetailsExport(claims) {
    const headers = ["Sl. No", "Case Type", "Case No", "Case Year", "Court Name", "Court Location", "Claimant Name", "Claimant Advocate Name", "CNR Number", "Filing Date", "Last Hearing", "Next Hearing", "Stage", "Sub Stage"];
    const rows = claims.map((claim, index) => {
      const hearing = latestHearingDetails(claim);
      return [
        index + 1,
        claim.caseType,
        claim.caseNo,
        claim.caseYear,
        claim.court,
        claim.courtPlace,
        claim.claimant,
        claim.claimantAdvocate,
        hearing.cnrNumber,
        hearing.filingDate,
        hearing.lastHearing,
        hearing.nextHearing,
        hearing.stage,
        hearing.subStage
      ];
    });
    return [headers, ...rows].map((row) => row.map(csvEsc).join(",")).join("\n");
  }

  function buildExport(category, claims) {
    if (category === "Claimant Advocate Details" || category === "Advocate Details") {
      const h = ["Name", "Place of Practice", "Mobile", "Landline"];
      return [h, ...state.db.advocates.map((a) => [a.name, a.place, a.mobile, a.landline])].map((r) => r.map(csvEsc).join(",")).join("\n");
    }
    if (category === "Company Details") {
      const h = ["Company Name", "Legal Officer", "Father Name", "Age", "Designation", "Mobile", "Email", "Address"];
      return [h, ...state.db.companies.map((c) => [c.name, c.legalOfficer, c.fatherName, c.age, c.designation, c.mobile, c.email, c.address])].map((r) => r.map(csvEsc).join(",")).join("\n");
    }
    if (category === "Investigator Details") {
      const h = ["Name of Investigator", "Place/Area of Handling", "Mobile No.", "Landline No."];
      return [h, ...(state.db.investigators || []).map((i) => [i.name, i.place, i.mobile, i.landline])].map((r) => r.map(csvEsc).join(",")).join("\n");
    }
    if (category === "MACT Details") {
      const h = ["MACT Name", "Payee Name", "Bank Name", "IFSC Code", "MICR Code", "A/c Type", "Bank A/c. No."];
      return [h, ...(state.db.mactLocations || []).map((m) => [m.mactName, m.payeeName, m.bankName, m.ifsc, m.micr, m.accountType, m.accountNo])].map((r) => r.map(csvEsc).join(",")).join("\n");
    }
    if (category === "Claim Details" || category === "Case Details" || category === "Petition Details") return claimDetailsExport(claims);
    if (category === "Hearing Details") return hearingDetailsExport(claims);
    if (category === "Master Data" || category === "Entire Claim Details") return masterDataExport(claims);
    const docHeaders = ["Ref. No.", "Claim No", "Case No", "Case Type", "Court Location", "Claimant Name", ...documentExportHeaders()];
    const docRows = claims.map((c) => [c.refNumber, c.claimNo, c.caseNo, c.caseType, c.courtPlace, c.claimant, ...documentExportRow(c)]);
    if (category === "Documents Status") return [docHeaders, ...docRows].map((r) => r.map(csvEsc).join(",")).join("\n");
    return claimDetailsExport(claims);
  }

  document.addEventListener("submit", async (event) => {
    const form = event.target;
    const name = form.dataset.form;
    if (!name) return;
    event.preventDefault();
    const data = formValues(form);
    if (name === "login") {
      state.loginDraft = data;
      const activeUsers = state.db.users.filter((u) => u.active !== false);
      const enteredId = String(data.id || "").toLowerCase();
      const knownUser = activeUsers.find((u) => String(u.id || "").toLowerCase() === enteredId);
      const passwordMatchesAnyUser = activeUsers.some((u) => u.password === data.password);
      const errors = [];
      if (data.captcha !== state.loginCaptcha) errors.push("Incorrect Captcha");
      if (!knownUser) {
        errors.push(passwordMatchesAnyUser ? "Incorrect User ID" : "Incorrect User ID and Incorrect Password");
      } else if (knownUser.password !== data.password) {
        errors.push("Incorrect Password");
      }
      if (errors.length) {
        state.loginCaptcha = createCaptcha();
        render();
        return alert(errors.join(". "));
      }
      state.user = knownUser;
      startUserSession(knownUser);
      state.loginDraft = { id: "", password: "", captcha: "" };
      state.loginCaptcha = createCaptcha();
      state.view = "home";
      state.filters = {};
      state.homeFilter = null;
      render();
    }
    if (name === "claim") {
      const isGenerate = state.activeClaimMainTab === "add" && !state.db.claims.some((c) => c.id === formValues(form).id);
      const isSummaryUpdate = state.activeClaimMainTab === "case" && !!state.detailEdit.summary;
      if (isGenerate && !validateNewClaim(data)) return;
      if (isSummaryUpdate && !validateCaseDetailsUpdate(data)) return;
      if (!isGenerate && isSummaryUpdate && !await appConfirm("Update this claim?")) return;
      saveClaimFromForm(form);
    }
    if (name === "search") {
      if (isLegalOfficer()) data.company = scopedCompany();
      state.filters = data;
      render();
    }
    if (name === "company") {
      await saveStakeholder("company", state.db.companies, data, "name", "company");
    }
    if (name === "advocate") {
      await saveStakeholder("advocate", state.db.advocates, data, "name", "claimant advocate");
    }
    if (name === "investigator") {
      state.db.investigators = state.db.investigators || [];
      await saveStakeholder("investigator", state.db.investigators, data, "name", "investigator");
    }
    if (name === "mact") {
      state.db.mactLocations = state.db.mactLocations || [];
      if (state.pendingMactDocument) data.authenticDocument = state.pendingMactDocument;
      state.pendingMactDocument = null;
      await saveStakeholder("mact", state.db.mactLocations, data, "mactName", "MACT location");
    }
    if (name === "cloud-storage") {
      if (!await appConfirm("Save cloud storage settings?")) return;
      saveCloudConfig(data);
      state.cloudSyncStatus = data.provider === "Firebase"
        ? "Firebase cloud settings saved."
        : data.provider === "Supabase"
          ? "Supabase cloud settings saved. Use Sync Cloud Storage to connect and transfer data."
          : data.provider === "Local Browser"
            ? "Local Browser selected. Transfer old data to Local Browser first; after successful transfer, browser data works in real time here."
            : `${data.provider} connection fields saved. Use a storage plan with at least 10 GB capacity, then sync.`;
      render();
    }
    if (name === "user") {
      if (state.userSubmitMode === "update" && !state.userEditMode) return alert("Select a user and click Modify before updating.");
      if (!data.id || !data.password) return alert("Enter User ID and Password.");
      if (data.role === "Legal Officer" && !data.companyName) return alert("Select Default Company Name for Legal Officer.");
      let user = state.db.users.find((u) => u.id.toLowerCase() === data.id.toLowerCase());
      const isUpdate = !!user;
      const mode = state.userSubmitMode || (isUpdate ? "update" : "create");
      state.userSubmitMode = "";
      if (mode === "create" && isUpdate) return alert("This User ID already exists. Use Update to change it.");
      if (mode === "update" && !isUpdate) return alert("Select an existing User ID before updating.");
      if (mode === "update" && !await appConfirm("Update this user?")) return;
      if (!user) {
        user = {};
        state.db.users.push(user);
      }
      Object.assign(user, data, { active: data.active !== "Inactive" });
      state.selected.user = user.id;
      state.userEditMode = false;
      persist();
    }
    if (name === "export") {
      if (isLegalOfficer()) data.company = scopedCompany();
      const hasFilter = !!(data.status || data.company || data.advocate || data.hearingFrom || data.hearingTo || data.category);
      if (!hasFilter) return alert("Select at least one filter before generating the report.");
      const from = data.hearingFrom ? new Date(data.hearingFrom) : null;
      const to = data.hearingTo ? new Date(data.hearingTo) : null;
      const claims = visibleClaims().filter((c) => {
        const hearing = c.hearingDate ? new Date(c.hearingDate) : null;
        return (!data.status || c.status === data.status)
          && (!data.company || (c.insurerName || "").toLowerCase().includes(data.company.toLowerCase()))
          && (!data.advocate || (c.claimantAdvocate || "").toLowerCase().includes(data.advocate.toLowerCase()))
          && (!from || (hearing && hearing >= from))
          && (!to || (hearing && hearing <= to));
      });
      const category = data.category || "Claim Details";
      download(`RLFCMS_${category.replace(/\W+/g, "_")}.csv`, buildExport(category, claims));
    }
  });

  document.addEventListener("click", async (event) => {
    const target = event.target.closest("button");
    if (!target) {
      const row = event.target.closest("[data-select-row-kind]");
      if (row) {
        state.selected[row.dataset.selectRowKind] = row.dataset.selectRowId;
        if (row.dataset.selectRowKind === "user") {
          const u = state.db.users.find((x) => x.id === row.dataset.selectRowId);
          if (u) {
            state.userEditMode = false;
            render();
            return;
          }
        }
        render();
      }
      if (!event.target.closest("form, table, .tabs, .nav, .modal-card, .actions, .field")) {
        if (clearRowSelections()) render();
      }
      return;
    }
    const nav = target.dataset.nav;
    if (nav) {
      if (isLegalOfficer() && !["home", "search", "export"].includes(nav)) {
        state.view = "home";
        render();
        return;
      }
      state.view = nav;
      state.missingClaimFields = [];
      if (nav === "claim") {
        const claim = blankClaim();
        state.draftClaim = claim;
        state.activeClaimId = claim.id;
        state.activeClaimMainTab = "add";
        state.activeClaimTab = "claim";
        state.missingClaimFields = [];
      }
      render();
      return;
    }
    const tab = target.dataset.claimTab;
    if (tab) {
      const form = document.querySelector('[data-form="claim"]');
      if (form && currentClaim() && (state.activeClaimMainTab === "add" || state.detailEdit[state.activeClaimTab])) saveClaimFromForm(form);
      state.activeClaimTab = tab;
      state.missingClaimFields = [];
      render();
      return;
    }
    const mainTab = target.dataset.claimMainTab;
    if (mainTab) {
      const form = document.querySelector('[data-form="claim"]');
      if (form && currentClaim() && (state.activeClaimMainTab === "add" || state.detailEdit[state.activeClaimTab])) saveClaimFromForm(form);
      state.activeClaimMainTab = mainTab;
      if (mainTab === "add") state.activeClaimTab = "claim";
      else state.missingClaimFields = [];
      if (mainTab === "case" && state.activeClaimTab === "claim") state.activeClaimTab = "summary";
      render();
      return;
    }
    const stakeholderTab = target.dataset.stakeholderTab;
    if (stakeholderTab) {
      state.activeStakeholderTab = stakeholderTab;
      render();
      return;
    }
    const backupTab = target.dataset.backupTab;
    if (backupTab) {
      state.activeBackupTab = backupTab;
      render();
      return;
    }
    const action = target.dataset.action;
    const userSubmit = target.dataset.userSubmit;
    if (userSubmit) state.userSubmitMode = userSubmit;
    const homeFilter = target.dataset.homeFilter;
    if (homeFilter) {
      state.homeFilter = homeFilter;
      state.view = "search";
      state.filters = isLegalOfficer() ? { homeFilter, company: scopedCompany() } : { homeFilter };
      render();
      return;
    }
    const markUploaded = target.dataset.markUploaded;
    if (markUploaded) {
      const input = document.querySelector(`[name="${markUploaded}"]`);
      if (input) input.value = "Yes";
      mergeOpenClaimForm();
      persist();
      return;
    }
    const clearUploaded = target.dataset.clearUploaded;
    if (clearUploaded) {
      const input = document.querySelector(`[name="${clearUploaded}"]`);
      if (input) input.value = "No";
      mergeOpenClaimForm();
      persist();
      return;
    }
    if (action === "logout") {
      state.user = null;
      state.sessionId = "";
      state.loginCaptcha = createCaptcha();
      render();
    }
    if (action === "refresh-captcha") {
      state.loginCaptcha = createCaptcha();
      render();
      return;
    }
    if (action === "new-claim") {
      const claim = blankClaim();
      state.draftClaim = claim;
      state.activeClaimId = claim.id;
      state.activeClaimMainTab = "add";
      state.activeClaimTab = "claim";
      state.missingClaimFields = [];
      render();
    }
    if (action === "view-case-details") {
      const form = document.querySelector('[data-form="claim"]');
      if (form) saveClaimFromForm(form);
      state.activeClaimMainTab = "case";
      state.activeClaimTab = "summary";
      state.missingClaimFields = [];
      state.view = "claim";
      render();
    }
    if (action === "back-to-edit") {
      state.view = "claim";
      state.activeClaimMainTab = "add";
      state.missingClaimFields = [];
      render();
    }
    if (action === "export-current-case") {
      const form = document.querySelector('[data-form="claim"]');
      if (form) saveClaimFromForm(form);
      const claim = currentClaim();
      if (claim) download(`${claim.refNumber || "RLFCMS_Claim"}.csv`, buildExport("Petition Details", [claim]));
    }
    if (action === "delete-claim") {
      if (!state.user || state.user.role !== "Admin") return alert("Admin access required.");
      const claim = currentClaim();
      if (!claim) return alert("No claim selected.");
      if (!await appConfirm(`Delete claim ${claim.refNumber || claim.claimNo || ""}? You can restore it from Vault Backup.`)) return;
      recordDeletedItem("Claim", claim, { area: "claim" });
      state.db.claims = state.db.claims.filter((c) => c.id !== claim.id);
      state.activeClaimId = null;
      state.view = "search";
      state.activeClaimMainTab = "add";
      state.activeClaimTab = "claim";
      persist();
      return;
    }
    if (action === "new-user") {
      state.selected.user = "";
      state.userEditMode = false;
      render();
      requestAnimationFrame(() => document.querySelector('form[data-form="user"] [name="name"]')?.focus());
      return;
    }
    if (action === "close-claim") {
      await closeCurrentClaim();
      return;
    }
    if (action === "reopen-claim") {
      if (!state.user || state.user.role !== "Admin") return alert("Admin access required.");
      const claim = currentClaim();
      if (!claim || !isClaimClosedLocked(claim)) return alert("No closed claim selected.");
      if (!await appConfirm("Reopen this claim for modification?")) return;
      claim.reopenUnlocked = true;
      claim.reopenedAt = nowStamp();
      claim.reopenedBy = state.user?.id || "";
      state.detailEdit = {};
      persist();
      alert("Claim reopened. Use Modify in Petition Details to change the status to Pending.");
      return;
    }
    if (action === "update-company") loadStakeholderSelection("company");
    if (action === "update-advocate") loadStakeholderSelection("advocate");
    if (action === "update-investigator") loadStakeholderSelection("investigator");
    if (action === "update-mact") loadStakeholderSelection("mact");
    if (action === "delete-company") await deleteStakeholder("company", state.db.companies);
    if (action === "delete-advocate") await deleteStakeholder("advocate", state.db.advocates);
    if (action === "delete-investigator") await deleteStakeholder("investigator", state.db.investigators);
    if (action === "delete-mact") await deleteStakeholder("mact", state.db.mactLocations);
    if (action === "modify-user") loadUserSelection();
    if (action === "delete-user") await deleteUser();
    if (action === "view-upload") alert("Uploaded document viewing will work after cloud file storage is connected.");
    if (action === "download-selected" || action === "download-all") alert("Document download will work after cloud file storage is connected.");
    if (action === "add-filing-document") addFilingDocumentRow();
    if (action === "add-additional-doc") addAdditionalDocument();
    if (action === "sync-cloud-storage") {
      const cloudForm = target.closest("form[data-form='cloud-storage']");
      if (cloudForm) {
        const data = formValues(cloudForm);
        saveCloudConfig(data);
      }
      if ((cloudConfig.provider || "Supabase") === "Local Browser") {
        if (cloudConfig.localBrowserTransferReady || state.localBrowserTransferReady) {
          saveLocal(true, true);
          state.cloudSyncStatus = "Local Browser storage is active and saved in real time on this browser.";
          alert(state.cloudSyncStatus);
          render();
          return;
        }
        state.cloudSyncStatus = "First transfer old data to Local Browser. After the transfer succeeds, Local Browser storage will work in real time on this browser.";
        alert(state.cloudSyncStatus);
        render();
        return;
      }
      state.cloudSyncStatus = "Syncing...";
      render();
      syncActiveCloudProvider().then((ok) => {
        alert(ok ? "Cloud storage synced successfully." : state.cloudSyncStatus);
        render();
      });
    }
    if (action === "transfer-cloud-provider") {
      const cloudForm = target.closest("form[data-form='cloud-storage']");
      if (cloudForm) {
        const data = formValues(cloudForm);
        saveCloudConfig({ ...cloudConfig, ...data, provider: cloudConfig.provider || "Supabase" });
      }
      transferCloudProvider();
      return;
    }
    if (action === "push-data") {
      download(`RLFCMS_Backup_${today()}.json`, JSON.stringify(state.db, null, 2), "application/json");
    }
    const restoreItem = target.dataset.restoreItem;
    if (restoreItem) {
      restoreDeletedItem(restoreItem);
      return;
    }
    const deleteRestoreItem = target.dataset.deleteRestoreItem;
    if (deleteRestoreItem) {
      const index = (state.db.deletedItems || []).findIndex((item) => item.id === deleteRestoreItem);
      if (index >= 0 && await appConfirm("Delete this restore item permanently? This cannot be undone.")) {
        state.db.deletedItems.splice(index, 1);
        persist();
      }
      return;
    }
    const viewDoc = target.dataset.viewDoc;
    if (viewDoc) {
      const [docIndex, fileIndex] = viewDoc.split(":").map(Number);
      const file = currentClaim()?.documents?.[docIndex]?.files?.[fileIndex];
      openStoredFile(file);
    }
    const viewOtherDoc = target.dataset.viewOtherDoc;
    if (viewOtherDoc) {
      const [docIndex, fileIndex] = viewOtherDoc.split(":").map(Number);
      const file = currentClaim()?.additionalDocuments?.[docIndex]?.files?.[fileIndex];
      openStoredFile(file);
    }
    const deleteDoc = target.dataset.deleteDoc;
    if (deleteDoc) {
      const [docIndex, fileIndex] = deleteDoc.split(":").map(Number);
      const claim = currentClaim();
      if (claim?.documents?.[docIndex]?.files?.[fileIndex] && await appConfirm("Delete this uploaded document?")) {
        const file = claim.documents[docIndex].files[fileIndex];
        recordDeletedItem("Document", { ...file, documentName: claim.documents[docIndex].name }, { area: "standard-document", claimId: claim.id, documentName: claim.documents[docIndex].name });
        claim.documents[docIndex].files.splice(fileIndex, 1);
        persist();
      }
      return;
    }
    const deleteOtherDoc = target.dataset.deleteOtherDoc;
    if (deleteOtherDoc) {
      const [docIndex, fileIndex] = deleteOtherDoc.split(":").map(Number);
      const claim = currentClaim();
      if (claim?.additionalDocuments?.[docIndex]?.files?.[fileIndex] && await appConfirm("Delete this uploaded document?")) {
        const row = claim.additionalDocuments[docIndex];
        const file = row.files[fileIndex];
        recordDeletedItem("Document", { ...file, documentName: row.name }, { area: "additional-document", claimId: claim.id, documentId: row.id, documentName: row.name });
        claim.additionalDocuments[docIndex].files.splice(fileIndex, 1);
        if (!claim.additionalDocuments[docIndex].files.length) claim.additionalDocuments.splice(docIndex, 1);
        persist();
      }
      return;
    }
    const viewClosure = target.dataset.viewClosure;
    if (viewClosure) {
      const [key, index] = viewClosure.split(":");
      const file = currentClaim()?.[key]?.[Number(index)];
      openStoredFile(file);
    }
    const deleteClosure = target.dataset.deleteClosure;
    if (deleteClosure) {
      const [key, index] = deleteClosure.split(":");
      const claim = currentClaim();
      const fileIndex = Number(index);
      if (claim?.[key]?.[fileIndex] && await appConfirm("Delete this uploaded document?")) {
        recordDeletedItem("Closure Document", claim[key][fileIndex], { area: "closure-document", claimId: claim.id, key });
        claim[key].splice(fileIndex, 1);
        persist();
      }
      return;
    }
    const viewFilingDoc = target.dataset.viewFilingDoc;
    if (viewFilingDoc) {
      const [rowIndex, fileIndex] = viewFilingDoc.split(":").map(Number);
      const file = currentClaim()?.additionalFilingDetails?.[rowIndex]?.files?.[fileIndex];
      openStoredFile(file);
    }
    const deleteFilingRow = target.dataset.deleteFilingRow;
    if (deleteFilingRow !== undefined) {
      const claim = currentClaim();
      const index = Number(deleteFilingRow);
      if (claim?.additionalFilingDetails?.[index] && await appConfirm("Delete this additional document row?")) {
        recordDeletedItem("Filing Detail", claim.additionalFilingDetails[index], { area: "filing-row", claimId: claim.id });
        claim.additionalFilingDetails.splice(index, 1);
        persist();
      }
      return;
    }
    const stakeholderDoc = target.dataset.viewStakeholderDoc;
    if (stakeholderDoc) {
      const row = (state.db.mactLocations || []).find((m) => m.id === stakeholderDoc);
      openStoredFile(row?.authenticDocument);
    }
    const detailModify = target.dataset.detailModify;
    if (detailModify) {
      if (isClaimClosedLocked(currentClaim())) return alert("This claim is closed. Admin must click Reopen before modification.");
      if (!await acquireClaimLock(state.activeClaimId)) return;
      state.detailEdit[detailModify] = true;
      state.missingClaimFields = [];
      render();
      return;
    }
    if (action === "clear-search") {
      state.filters = {};
      render();
    }
    const openId = target.dataset.openClaim;
    if (openId) {
      const claim = state.db.claims.find((c) => c.id === openId);
      if (!canOpenClaim(claim)) return alert("This claim is not available for your company access.");
      state.activeClaimId = openId;
      state.activeClaimMainTab = "case";
      state.activeClaimTab = "summary";
      state.view = "claim";
      render();
    }
    const companyId = target.dataset.selectCompany;
    if (companyId) {
      state.selected.company = companyId;
      render();
      return;
    }
    const advocateId = target.dataset.selectAdvocate;
    if (advocateId) {
      state.selected.advocate = advocateId;
      render();
      return;
    }
    const investigatorId = target.dataset.selectInvestigator;
    if (investigatorId) {
      state.selected.investigator = investigatorId;
      render();
      return;
    }
    const mactId = target.dataset.selectMact;
    if (mactId) {
      state.selected.mact = mactId;
      render();
      return;
    }
    const userId = target.dataset.selectUser;
    if (userId) {
      state.selected.user = userId;
      state.userEditMode = false;
      render();
      return;
    }
    const add = target.dataset.rowAdd;
    if (add) {
      await handleRow("add", add);
      return;
    }
    const edit = target.dataset.rowEdit;
    if (edit) {
      await beginRowEdit(edit);
      return;
    }
    const update = target.dataset.rowUpdate;
    if (update) {
      await handleRow("update", update);
      return;
    }
    const del = target.dataset.rowDelete;
    if (del) {
      await deleteRow(del);
      return;
    }
  });

  document.addEventListener("change", (event) => {
    const radio = event.target;
    if (radio.closest('[data-form="claim"]')) {
      autoSaveVictimDetails(radio.name);
      autoSaveHearingDetails(radio.name);
    }
    if (radio.matches("[data-dms-filter]")) {
      state.dmsFilter = radio.value || "All Documents";
      render();
      return;
    }
    if (radio.name === "provider" && radio.closest('[data-form="cloud-storage"]')) {
      const form = radio.closest("form");
      const data = formValues(form);
      cloudConfig = { ...cloudConfig, ...data, provider: cloudConfig.provider || "Supabase", pendingProvider: data.provider };
      render();
      return;
    }
    if (radio.name === "role" && radio.closest('[data-form="user"]')) {
      toggleLegalOfficerCompanyField(radio.closest("form"));
      return;
    }
    if (radio.name && radio.name.startsWith("select-")) {
      state.selected[radio.name.replace("select-", "")] = radio.value;
      render();
    }
    if (radio.matches("[data-advocate-contact]")) {
      const adv = state.db.advocates.find((a) => a.name === radio.value);
      const box = document.querySelector('[name="claimantAdvocateContact"]');
      if (adv && box) box.value = adv.mobile || adv.landline || "";
    }
    if (radio.matches("[data-investigator-contact]")) {
      const inv = (state.db.investigators || []).find((i) => i.name === radio.value);
      const contact = document.querySelector('[name="investigatorContactNo"]');
      const number = document.querySelector('[name="investigatorNumber"]');
      const value = inv ? inv.mobile || inv.landline || "" : "";
      if (contact) contact.value = value;
      if (number) number.value = value;
    }
    if (radio.matches("[data-company-name]")) {
      const company = state.db.companies.find((c) => c.name === radio.value);
      if (company) radio.value = company.name;
    }
    if (radio.matches("[data-court-location]")) {
      const mact = (state.db.mactLocations || []).find((m) => m.mactName === radio.value);
      if (mact) radio.value = mact.mactName;
    }
    if (radio.name === "lossType" && state.activeClaimMainTab === "case" && state.activeClaimTab === "victim") {
      const form = document.querySelector('[data-form="claim"]');
      if (form) saveClaimFromForm(form);
    }
    if (["caseType", "vehicleInvolved"].includes(radio.name) && radio.closest('[data-form="claim"]')) {
      mergeOpenClaimForm();
      render();
      return;
    }
    if (radio.name === "closureType" && state.activeClaimMainTab === "case" && state.activeClaimTab === "closure") {
      const form = document.querySelector('[data-form="claim"]');
      if (form) mergeOpenClaimForm();
      render();
      return;
    }
    if (radio.id === "pullDataFile" && radio.files && radio.files[0]) {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const imported = JSON.parse(reader.result);
          if (!imported || !Array.isArray(imported.claims)) throw new Error("Invalid backup");
          state.db = preserveCurrentSession(normalizeDb(imported));
          saveLocal(true, true);
          state.cloudSyncStatus = "Imported data. Syncing cloud storage...";
          render();
          const syncResult = await pushRemote();
          render();
          alert(syncResult === false ? `Data imported locally, but cloud sync failed: ${state.cloudSyncStatus}` : "Data imported and cloud storage synced successfully.");
        } catch (error) {
          alert("Invalid RLFCMS backup file.");
        }
      };
      reader.readAsText(radio.files[0]);
    }
    if (radio.dataset.docUpload && radio.files && radio.files.length) {
      mergeOpenClaimForm();
      const claim = currentClaim();
      if (!claim) return;
      const index = Number(radio.dataset.docUpload);
      claim.documents = normalizeDocuments(claim.documents);
      const doc = claim.documents[index];
      showUploadNameModal({
        title: "Upload DMS Document",
        defaultName: doc.name,
        files: radio.files,
        onUpload: (name, files) => {
          const slot = findDocumentSlot(claim, name) || { doc };
          slot.doc.files = [...(slot.doc.files || []), ...files];
          state.dmsFilter = slot.kind === "additional" ? "Other Documents" : slot.doc.name;
        }
      });
      radio.value = "";
    }
    if (radio.dataset.otherDocUpload && radio.files && radio.files.length) {
      mergeOpenClaimForm();
      const claim = currentClaim();
      if (!claim) return;
      const index = Number(radio.dataset.otherDocUpload);
      claim.additionalDocuments = normalizeAdditionalDocuments(claim.additionalDocuments);
      const doc = claim.additionalDocuments[index];
      if (!doc) return;
      showUploadNameModal({
        title: "Upload DMS Document",
        defaultName: doc.name,
        files: radio.files,
        onUpload: (name, files) => {
          doc.name = name;
          doc.files = [...(doc.files || []), ...files];
          state.dmsFilter = "Other Documents";
        }
      });
      radio.value = "";
    }
    if (radio.dataset.filingUpload && radio.files && radio.files.length) {
      mergeOpenClaimForm();
      const claim = currentClaim();
      if (!claim) return;
      const index = Number(radio.dataset.filingUpload);
      claim.additionalFilingDetails = normalizeAdditionalFilingDetails(claim.additionalFilingDetails);
      const row = claim.additionalFilingDetails[index];
      if (!row) return;
      showUploadNameModal({
        title: "Upload Filing Document",
        defaultName: row.name || "Additional Document",
        files: radio.files,
        onUpload: (name, files) => {
          row.name = name;
          row.files = [...(row.files || []), ...files];
        }
      });
      radio.value = "";
    }
    if (radio.dataset.closureUpload && radio.files && radio.files.length) {
      mergeOpenClaimForm();
      const claim = currentClaim();
      if (!claim) return;
      const key = radio.dataset.closureUpload;
      filesToStoredFiles(radio.files).then((files) => {
        claim[key] = [...(claim[key] || []), ...files];
        persist();
      });
      radio.value = "";
    }
    if (radio.dataset.mactUpload && radio.files && radio.files[0]) {
      const file = radio.files[0];
      fileToDataUrl(file).then((dataUrl) => {
        state.pendingMactDocument = { id: uid("file"), name: file.name, date: today(), uploadedAt: nowStamp(), type: file.type, dataUrl };
      });
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.matches("[data-dms-search]")) {
      state.dmsSearch = event.target.value;
      render();
      requestAnimationFrame(() => {
        const search = document.querySelector("[data-dms-search]");
        if (search) {
          search.focus();
          search.setSelectionRange(search.value.length, search.value.length);
        }
      });
      return;
    }
    if (event.target.name && state.missingClaimFields.includes(event.target.name) && event.target.value) {
      state.missingClaimFields = state.missingClaimFields.filter((name) => name !== event.target.name);
      event.target.closest(".field")?.classList.remove("missing-field");
    }
    if (event.target.closest('[data-form="claim"]')) {
      updateDraftFromOpenForm();
      autoSaveVictimDetails(event.target.name);
      autoSaveHearingDetails(event.target.name);
    }
    if (["accidentDate", "filingDate"].includes(event.target.name)) {
      const form = document.querySelector('[data-form="claim"]');
      const box = form?.elements.limitationBarred;
      if (form && box) box.value = limitationStatus(form.elements.accidentDate?.value, form.elements.filingDate?.value);
    }
    if (["accidentDateTime", "accidentRegisterDateTime", "firDateTime"].includes(event.target.name)) {
      const form = document.querySelector('[data-form="claim"]');
      if (form) {
        const accident = datePart(form.elements.accidentDateTime?.value || form.elements.accidentDate?.value);
        const registerDiff = daysBetween(accident, datePart(form.elements.accidentRegisterDateTime?.value));
        const firDiff = daysBetween(accident, datePart(form.elements.firDateTime?.value));
        if (form.elements.accidentRegisterTat) form.elements.accidentRegisterTat.value = registerDiff;
        if (form.elements.accidentRegisterDelay) form.elements.accidentRegisterDelay.value = delayStatus(registerDiff);
        if (form.elements.firTat) form.elements.firTat.value = firDiff;
        if (form.elements.firDelay) form.elements.firDelay.value = delayStatus(firDiff);
      }
    }
    if (["injuryAdmissionDate", "injuryDischargeDate"].includes(event.target.name)) {
      const form = document.querySelector('[data-form="claim"]');
      const box = form?.elements.injuryHospitalization;
      if (form && box) box.value = daysBetween(form.elements.injuryAdmissionDate?.value, form.elements.injuryDischargeDate?.value);
    }
    if (event.target.matches("[data-compensation-amount]")) {
      const form = document.querySelector('[data-form="claim"]');
      if (form?.elements.compensationTotalAmount) {
        const data = formValues(form);
        const heads = { pecuniary: {}, nonPecuniary: {} };
        PECUNIARY_DAMAGE_HEADS.forEach((label) => {
          heads.pecuniary[compensationKey(label)] = data[compensationFieldName("pecuniary", label)] || "";
        });
        NON_PECUNIARY_DAMAGE_HEADS.forEach((label) => {
          heads.nonPecuniary[compensationKey(label)] = data[compensationFieldName("nonPecuniary", label)] || "";
        });
        if (form.elements.compensationPecuniaryTotal) form.elements.compensationPecuniaryTotal.value = compensationSectionTotal(heads, "pecuniary");
        if (form.elements.compensationNonPecuniaryTotal) form.elements.compensationNonPecuniaryTotal.value = compensationSectionTotal(heads, "nonPecuniary");
        form.elements.compensationTotalAmount.value = compensationTotal(heads);
      }
    }
    const names = ["closureType", "insurerShare", "rateOfInterest", "interestFrom", "interestTo", "dismissalDays", "costAmount"];
    if (!names.includes(event.target.name)) return;
    const form = document.querySelector('[data-form="claim"]');
    if (!form) return;
    const totals = closureTotals(formValues(form));
    Object.entries(totals).forEach(([key, value]) => {
      const box = form.elements[key];
      if (box) box.value = value;
    });
  });

  window.addEventListener("beforeunload", (event) => {
    if (!state.user) return;
    event.preventDefault();
    event.returnValue = "Do you want to leave this page?";
  });

  window.addEventListener("keydown", async (event) => {
    const refreshKey = event.key === "F5" || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "r");
    if (!refreshKey || !state.user) return;
    event.preventDefault();
    const goHome = await appConfirm("Browser refresh selected. Go to Home page?");
    if (goHome) {
      state.view = "home";
      state.activeClaimMainTab = "add";
      state.activeClaimTab = "claim";
      state.missingClaimFields = [];
      render();
    }
  });

  function updateDraftFromOpenForm() {
    const form = document.querySelector('[data-form="claim"]');
    if (!form || state.activeClaimMainTab !== "add") return;
    const claim = currentClaim();
    if (claim) return;
    state.draftClaim = { ...(state.draftClaim || blankClaim()), ...formValues(form) };
    state.activeClaimId = state.draftClaim.id;
  }

  function autoSaveHearingDetails(changedName) {
    const hearingFields = ["cnrNumber", "filingDate", "lastHearing", "hearingDate", "stage", "subStage"];
    if (!hearingFields.includes(changedName) || state.activeClaimTab !== "hearing") return;
    const form = document.querySelector('[data-form="claim"]');
    const claim = currentClaim();
    if (!form || !claim) return;
    const data = formValues(form);
    hearingFields.forEach((key) => {
      claim[key] = data[key] || "";
    });
    claim.lastWorkedBy = state.user?.id || "";
    claim.lastWorkedByName = state.user?.name || state.user?.id || "";
    claim.lastWorkedAt = nowStamp();
    saveLocal(true, true);
    pushRemote();
  }

  function autoSaveVictimDetails(changedName) {
    const victimFields = [
      "lossType",
      "deathName",
      "deathAge",
      "deathOccupation",
      "deathIncome",
      "legalName",
      "legalAge",
      "legalGender",
      "legalRelationship",
      "legalOther",
      "tpPropertyType",
      "assetDescription",
      "assetDamageDetails",
      "estimatedLossAmount",
      "actualLossAmount",
      "injuryName",
      "injuryAge",
      "injuryOccupation",
      "injuryIncome",
      "injuryAdmissionDate",
      "injuryDischargeDate",
      "injuryHospitalization",
      "injuryHospitalName",
      "injuryMedicalBills",
      "injuryDetails",
      "surgeryDetails"
    ];
    if (!victimFields.includes(changedName) || state.activeClaimTab !== "victim") return;
    const form = document.querySelector('[data-form="claim"]');
    const claim = currentClaim();
    if (!form || !claim) return;
    const data = formValues(form);
    victimFields.forEach((key) => {
      if (key in data) claim[key] = data[key] || "";
    });
    claim.lastWorkedBy = state.user?.id || "";
    claim.lastWorkedByName = state.user?.name || state.user?.id || "";
    claim.lastWorkedAt = nowStamp();
    saveLocal(true, true);
    pushRemote();
  }

  function mergeOpenClaimForm() {
    const form = document.querySelector('[data-form="claim"]');
    if (!form) return;
    const data = formValues(form);
    const claim = currentClaim();
    if (claim) {
      if ("closureType" in data && isExonerationClosure(data.closureType)) {
        data.insurerShare = "0.00";
        data.totalPayable = "0.00";
        data.dateOfAward = data.dateOfAward || data.dateOfOrder || "";
      }
      if (data.caseType === "WC") {
        data.claimFiledUs = "22 of EC Act";
      } else if (data.caseType === "MACT") {
        data.claimFiledUs = String(data.claimFiledUs || claim.claimFiledUs || "")
          .split("/")
          .map((x) => x.trim())
          .filter((x) => x && x !== "22 of EC Act")
          .join(" / ");
      }
      if (data.vehicleInvolved === "Single Vehicle") {
        data.tpVehicleCategory = "";
        data.tpVehicleType = "";
      }
      if ("closureType" in data || "insurerShare" in data || "rateOfInterest" in data || "interestFrom" in data || "interestTo" in data || "dismissalDays" in data || "costAmount" in data) {
        Object.assign(data, closureTotals({ ...claim, ...data }));
      }
      Object.assign(claim, data);
      claim.lastWorkedBy = state.user?.id || "";
      claim.lastWorkedByName = state.user?.name || state.user?.id || "";
      claim.lastWorkedAt = nowStamp();
      saveCompensationFromData(claim, data);
    } else if (state.activeClaimMainTab === "add") {
      if (data.caseType === "WC") data.claimFiledUs = "22 of EC Act";
      if (data.caseType === "MACT") {
        data.claimFiledUs = String(data.claimFiledUs || "")
          .split("/")
          .map((x) => x.trim())
          .filter((x) => x && x !== "22 of EC Act")
          .join(" / ");
      }
      if (data.vehicleInvolved === "Single Vehicle") {
        data.tpVehicleCategory = "";
        data.tpVehicleType = "";
      }
      state.draftClaim = { ...(state.draftClaim || blankClaim()), ...data };
    }
  }

  async function filesToStoredFiles(fileList) {
    return Promise.all(Array.from(fileList || []).map(async (file) => ({
      id: uid("file"),
      name: file.name,
      date: today(),
      uploadedAt: nowStamp(),
      type: file.type,
      dataUrl: await fileToDataUrl(file)
    })));
  }

  function showUploadNameModal({ title = "Upload Document", defaultName = "Document", files, onUpload }) {
    if (!files || !files.length) return;
    const selectedFiles = Array.from(files);
    const modal = document.createElement("div");
    modal.className = "modal-backdrop";
    modal.innerHTML = `<form class="modal-card">
      <h3>${esc(title)}</h3>
      <div class="field"><label>Document Name</label><input name="documentName" value="${esc(defaultName)}" required></div>
      <div class="upload-preview">${selectedFiles.map((file) => `<span>${esc(file.name)}</span>`).join("")}</div>
      <div class="actions"><button class="btn primary" type="submit">Upload</button><button class="btn" type="button" data-modal-close>Cancel</button></div>
    </form>`;
    document.body.appendChild(modal);
    const nameInput = modal.querySelector("[name='documentName']");
    nameInput.focus();
    nameInput.select();
    modal.addEventListener("click", (event) => {
      if (event.target === modal || event.target.dataset.modalClose !== undefined) modal.remove();
    });
    modal.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = nameInput.value.trim();
      if (!name) return alert("Enter document name.");
      filesToStoredFiles(selectedFiles).then((storedFiles) => {
        onUpload(name, storedFiles);
        modal.remove();
        persist();
      });
    });
  }

  function fillCurrentForm(data) {
    const form = document.querySelector("form.section, form[data-form='user']");
    if (!form) return;
    Object.entries(data).forEach(([key, value]) => {
      const input = form.elements[key];
      if (input && typeof value !== "object") input.value = value ?? "";
    });
    toggleLegalOfficerCompanyField(form);
  }

  function toggleLegalOfficerCompanyField(form = document.querySelector('form[data-form="user"]')) {
    if (!form) return;
    const box = form.querySelector(".legal-officer-company");
    if (!box) return;
    box.classList.toggle("hidden", form.elements.role?.value !== "Legal Officer");
  }

  function addFilingDocumentRow() {
    const form = document.querySelector('[data-form="claim"]');
    if (form) {
      mergeOpenClaimForm();
    }
    const claim = currentClaim();
    if (!claim) return alert("Open a claim before adding filing documents.");
    if (form) {
      const data = formValues(form);
      const indexes = Object.keys(data)
        .filter((key) => key.startsWith("additionalFilingName-"))
        .map((key) => Number(key.split("-")[1]))
        .sort((a, b) => a - b);
      if (indexes.length) {
        const previousFilingDetails = normalizeAdditionalFilingDetails(claim.additionalFilingDetails);
        claim.additionalFilingDetails = normalizeAdditionalFilingDetails(indexes.map((i) => ({
          id: data[`additionalFilingId-${i}`] || uid("filing-doc"),
          name: data[`additionalFilingName-${i}`] || "Additional Document",
          receivedDate: data[`additionalFilingReceivedDate-${i}`] || "",
          filingDate: data[`additionalFilingDate-${i}`] || "",
          files: previousFilingDetails[i]?.files || []
        })));
      }
    }
    claim.additionalFilingDetails = normalizeAdditionalFilingDetails(claim.additionalFilingDetails);
    claim.additionalFilingDetails.push({
      id: uid("filing-doc"),
      name: "Additional Document",
      receivedDate: "",
      filingDate: ""
    });
    state.detailEdit.filingDetails = true;
    state.activeClaimMainTab = "case";
    state.activeClaimTab = "filingDetails";
    persist();
  }

  function loadStakeholderSelection(kind) {
    const maps = {
      company: state.db.companies,
      advocate: state.db.advocates,
      investigator: state.db.investigators || [],
      mact: state.db.mactLocations || []
    };
    const id = state.selected[kind];
    if (!id) return alert("Select a row first.");
    const row = (maps[kind] || []).find((x) => x.id === id);
    if (row) {
      state.editingStakeholder[kind] = true;
      render();
      requestAnimationFrame(() => fillCurrentForm(row));
    }
  }

  function loadUserSelection() {
    const id = state.selected.user;
    if (!id) return alert("Select a user first.");
    const user = state.db.users.find((x) => x.id === id);
    if (!user) return alert("Selected user is not available.");
    state.userEditMode = true;
    render();
  }

  async function deleteStakeholder(kind, rows) {
    const id = state.selected[kind];
    if (!id) return alert("Select a row first.");
    if (!await appConfirm("Delete selected entry?")) return;
    const index = rows.findIndex((row) => row.id === id);
    if (index >= 0) {
      const collection = { company: "companies", advocate: "advocates", investigator: "investigators", mact: "mactLocations" }[kind];
      recordDeletedItem(labelize(kind), rows[index], { area: "stakeholder", collection });
      rows.splice(index, 1);
    }
    state.selected[kind] = "";
    state.editingStakeholder[kind] = false;
    persist();
  }

  async function deleteUser() {
    const id = state.selected.user;
    if (!id) return alert("Select a user first.");
    if (String(id).toLowerCase() === "admin") return alert("Admin user cannot be deleted.");
    if (!await appConfirm("Delete selected user?")) return;
    const user = state.db.users.find((row) => row.id === id);
    if (user) recordDeletedItem("User", user, { area: "user" });
    state.db.users = state.db.users.filter((user) => user.id !== id);
    state.selected.user = "";
    state.userEditMode = false;
    persist();
  }

  function addAdditionalDocument() {
    const claim = currentClaim();
    if (!claim) return alert("Open a claim before adding documents.");
    const modal = document.createElement("div");
    modal.className = "modal-backdrop";
    modal.innerHTML = `<form class="modal-card">
      <h3>Add Additional Document</h3>
      <div class="field"><label>Document Name</label><input name="documentName" required></div>
      <div class="field"><label>Upload Document</label><input name="documents" type="file" multiple required></div>
      <div class="actions"><button class="btn primary" type="submit">Save</button><button class="btn" type="button" data-modal-close>Cancel</button></div>
    </form>`;
    document.body.appendChild(modal);
    modal.querySelector("[name='documentName']").focus();
    modal.addEventListener("click", (event) => {
      if (event.target === modal || event.target.dataset.modalClose !== undefined) modal.remove();
    });
    modal.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = modal.querySelector("[name='documentName']").value.trim();
      const input = modal.querySelector("[name='documents']");
      if (!name || !input.files.length) return alert("Enter document name and choose file.");
      Promise.all(Array.from(input.files).map(async (file) => ({
        id: uid("file"),
        name: file.name,
        date: today(),
        uploadedAt: nowStamp(),
        type: file.type,
        dataUrl: await fileToDataUrl(file)
      }))).then((files) => {
        claim.additionalDocuments = normalizeAdditionalDocuments(claim.additionalDocuments);
        claim.additionalDocuments.push({ id: uid("other-doc"), name, files });
        state.activeClaimMainTab = "case";
        state.activeClaimTab = "documents";
        modal.remove();
        persist();
      });
    });
  }

  function rowDetailTab(kind) {
    if (kind === "hearings") return "hearing";
    if (kind === "injuries" || kind === "deaths") return "victim";
    if (kind === "connectedClaims") return "connected";
    return "";
  }

  function isInlineRowKind(kind) {
    return kind === "hearings" || kind === "injuries" || kind === "deaths";
  }

  async function ensureRowEditMode(kind) {
    const tab = rowDetailTab(kind);
    if (!tab || state.activeClaimMainTab !== "case" || state.detailEdit[tab]) return true;
    if (isClaimClosedLocked(currentClaim())) {
      alert("This claim is closed. Admin must click Reopen before modification.");
      return false;
    }
    if (isInlineRowKind(kind)) return true;
    if (!await acquireRowEditLock(state.activeClaimId)) return false;
    if (isInlineRowEditorTab(tab)) return true;
    state.detailEdit[tab] = true;
    state.missingClaimFields = [];
    return true;
  }

  async function acquireRowEditLock(claimId) {
    const claim = currentClaim();
    if (!claimId || isClaimClosedLocked(claim)) return false;
    const lock = activeClaimLock(claimId);
    if (lock && lock.lockId !== currentUserLockId() && sameUserId(lock.userId, state.user?.id)) {
      state.db.claimLocks = (state.db.claimLocks || []).filter((item) => item.claimId !== claimId);
      saveLocal(true, true);
      pushRemote();
    }
    return acquireClaimLock(claimId);
  }

  async function beginRowEdit(kind) {
    if (!state.selected[kind]) return alert("Select a row first.");
    if (!await ensureRowEditMode(kind)) return;
    state.editingRow[kind] = state.selected[kind];
    render();
  }

  async function handleRow(mode, kind) {
    const tab = rowDetailTab(kind);
    const needsEditMode = tab && state.activeClaimMainTab === "case" && !isInlineRowEditorTab(tab) && !state.detailEdit[tab];
    if (!await ensureRowEditMode(kind)) return;
    const form = document.querySelector('[data-form="claim"]');
    const data = needsEditMode ? formValuesIncludingDisabled(form) : formValues(form);
    const updating = state.editingRow[kind] && selectedRow(kind);
    const unlockForInput = () => {
      render();
      requestAnimationFrame(() => {
        const first = document.querySelector('form[data-form="claim"] input:not([type="hidden"]):not([disabled]), form[data-form="claim"] select:not([disabled]), form[data-form="claim"] textarea:not([disabled])');
        if (first) first.focus();
      });
    };
    if (kind === "hearings") {
      const claim = currentClaim();
      const hearingEntryValues = {
        cnrNumber: data.cnrNumber,
        filingDate: data.filingDate,
        lastHearing: data.lastHearing,
        nextHearing: data.hearingDate,
        stage: data.stage,
        subStage: data.subStage
      };
      if (!rowHasValue(hearingEntryValues)) return alert("Fill at least one hearing field before adding a row.");
      if (claim) {
        Object.assign(claim, {
          cnrNumber: data.cnrNumber || claim.cnrNumber,
          filingDate: data.filingDate || claim.filingDate,
          lastHearing: data.lastHearing || claim.lastHearing,
          hearingDate: data.hearingDate || claim.hearingDate,
          stage: data.stage || claim.stage,
          subStage: data.subStage || claim.subStage
        });
      }
      const values = {
        claimNo: data.claimNo || claim?.claimNo || "",
        caseNo: data.caseNo || claim?.caseNo || "",
        caseYear: data.caseYear || claim?.caseYear || "",
        courtPlace: data.courtPlace || claim?.courtPlace || "",
        claimant: data.claimant || claim?.claimant || "",
        claimantAdvocate: data.claimantAdvocate || claim?.claimantAdvocate || "",
        cnrNumber: data.cnrNumber,
        filingDate: data.filingDate,
        lastHearing: data.lastHearing,
        nextHearing: data.hearingDate,
        stage: data.stage,
        subStage: data.subStage
      };
      if (needsEditMode && !rowHasValue(values)) {
        unlockForInput();
        return;
      }
      if (updating) {
        await editRow(kind, values);
        state.editingRow[kind] = "";
        return persist();
      }
      return await addRow(kind, values);
    }
    if (kind === "injuries") {
      const values = {
        name: data.injuryName,
        age: data.injuryAge,
        occupation: data.injuryOccupation,
        income: data.injuryIncome,
        admissionDate: data.injuryAdmissionDate,
        dischargeDate: data.injuryDischargeDate,
        hospitalization: data.injuryHospitalization || String(daysBetween(data.injuryAdmissionDate, data.injuryDischargeDate)),
        hospitalName: data.injuryHospitalName,
        medicalBills: data.injuryMedicalBills,
        injuryDetails: data.injuryDetails,
        surgeryDetails: data.surgeryDetails
      };
      if (needsEditMode && !rowHasValue(values)) {
        unlockForInput();
        return;
      }
      if (updating) {
        await editRow(kind, values);
        state.editingRow[kind] = "";
        return persist();
      }
      return await addRow(kind, values);
    }
    if (kind === "deaths") {
      const values = { name: data.legalName, age: data.legalAge, gender: data.legalGender, relationship: data.legalRelationship, other: data.legalOther };
      if (needsEditMode && !rowHasValue(values)) {
        unlockForInput();
        return;
      }
      if (updating) {
        await editRow(kind, values);
        state.editingRow[kind] = "";
        return persist();
      }
      return await addRow(kind, values);
    }
    if (kind === "connectedClaims") {
      return await addRow(kind, { ref: data.connectedRef, claimNo: data.connectedClaimNo, remarks: data.connectedRemarks });
    }
  }

  startApp();
})();









