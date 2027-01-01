(() => {
  /* ------------------------------------------------------------------------
     Aesthetic Home Preloader
     ------------------------------------------------------------------------ */
  (function initAppPreloader() {
    try {
      const savedMode = localStorage.getItem("personal-links-cyber-mode-v3");
      if (savedMode === "midnight-cyan" || savedMode === "carbon-gold") {
        document.documentElement.setAttribute("data-cyber-mode", savedMode);
      }
    } catch {
      // Ignore storage errors
    }

    const preloader = document.getElementById("appPreloader");
    const progressFill = document.getElementById("preloaderProgressFill");
    const statusText = document.getElementById("preloaderStatusText");
    const pctText = document.getElementById("preloaderPctText");
    const body = document.body;

    if (!preloader) {
      body?.classList.remove("is-preloading");
      return;
    }

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const minDurationMs = reducedMotion ? 250 : 2200;
    const maxWaitMs = 3500;
    const startedAt = performance.now();
    let isDismissed = false;
    let assetsReady = document.readyState === "complete";
    let progress = 0;

    if (!assetsReady) {
      window.addEventListener("load", () => {
        assetsReady = true;
      }, { once: true });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.catch(() => {});
    }

    const updateProgressUi = (value) => {
      const clamped = Math.max(0, Math.min(100, Math.round(value)));
      if (progressFill) progressFill.style.width = `${clamped}%`;
      if (pctText) pctText.textContent = `${String(clamped).padStart(2, "0")}%`;
      if (statusText) {
        if (clamped < 35) {
          statusText.textContent = "Initializing workspace";
        } else if (clamped < 72) {
          statusText.textContent = "Loading modules";
        } else if (clamped < 99) {
          statusText.textContent = "Preparing interface";
        } else {
          statusText.textContent = "Ready";
        }
      }
    };

    const dismiss = () => {
      if (isDismissed) return;
      isDismissed = true;
      updateProgressUi(100);
      setTimeout(() => {
        body?.classList.add("is-preloading-exit");
        body?.classList.remove("is-preloading");
        preloader.classList.add("is-exit");
        setTimeout(() => {
          preloader.hidden = true;
          body?.classList.remove("is-preloading-exit");
        }, reducedMotion ? 180 : 720);
      }, reducedMotion ? 40 : 220);
    };

    const tick = (now) => {
      if (isDismissed) return;
      const elapsed = now - startedAt;
      const timeProgress = Math.min(1, elapsed / minDurationMs);
      const eased = 1 - Math.pow(1 - timeProgress, 3);
      const cap = assetsReady || elapsed >= maxWaitMs ? 100 : 92;
      const target = Math.min(cap, eased * 100);
      progress = Math.max(progress, target);
      updateProgressUi(progress);

      if ((elapsed >= minDurationMs && assetsReady) || elapsed >= maxWaitMs) {
        dismiss();
        return;
      }
      requestAnimationFrame(tick);
    };

    updateProgressUi(0);
    requestAnimationFrame(tick);
  })();

  const root = document.documentElement;
  const matrixCanvas = document.getElementById("matrixRain");
  const brandModeTag = document.getElementById("brandModeTag");
  const modeButtons = Array.from(document.querySelectorAll(".mode-btn[data-cyber-mode]"));
  const searchInput = document.getElementById("searchInput");
  const filterPillsWrap = document.querySelector(".filter-pills");
  const indexSection = document.getElementById("indexSection");
  const indexGrid = document.getElementById("indexGrid");
  const indexFullList = document.getElementById("indexFullList");
  const indexSummary = document.getElementById("indexSummary");
  const toggleFullIndexBtn = document.getElementById("toggleFullIndexBtn");
  const sectionPageBar = document.getElementById("sectionPageBar");
  const backToHomeBtn = document.getElementById("backToHomeBtn");
  const topBackBtn = document.getElementById("topBackBtn");
  const sectionPageLabel = document.getElementById("sectionPageLabel");
  const toggleAddSectionBtn = document.getElementById("toggleAddSectionBtn");
  const addSectionPanel = document.getElementById("addSectionPanel");
  const closeAddSectionPanelBtn = document.getElementById("closeAddSectionPanelBtn");
  const cancelAddSectionBtn = document.getElementById("cancelAddSectionBtn");
  const addSectionForm = document.getElementById("addSectionForm");
  const newSectionTitleInput = document.getElementById("newSectionTitleInput");
  const newSectionEyebrowInput = document.getElementById("newSectionEyebrowInput");
  const newSectionBadgeInput = document.getElementById("newSectionBadgeInput");
  const customSectionsContainer = document.getElementById("customSectionsContainer");

  const vaultSection = document.getElementById("vaultSection");
  const passwordsGrid = document.getElementById("passwordsGrid");
  const addPasswordCardBtn = document.getElementById("addPasswordCardBtn");
  const emptyState = document.getElementById("emptyState");
  const resetFilterBtn = document.getElementById("resetFilterBtn");
  const liveClock = document.getElementById("liveClock");
  const indiaClock = document.getElementById("indiaClock");
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  const toastUndoBtn = document.getElementById("toastUndoBtn");

  const editModal = document.getElementById("editModal");
  const editModalTitle = document.getElementById("editModalTitle");
  const editPasswordForm = document.getElementById("editPasswordForm");
  const editCardTitle = document.getElementById("editCardTitle");
  const editEntriesList = document.getElementById("editEntriesList");
  const addEntryBtn = document.getElementById("addEntryBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const cancelModalBtn = document.getElementById("cancelModalBtn");
  const resetCardBtn = document.getElementById("resetCardBtn");

  const addItemModal = document.getElementById("addItemModal");
  const addItemModalTitle = document.getElementById("addItemModalTitle");
  const closeAddItemModalBtn = document.getElementById("closeAddItemModalBtn");
  const cancelAddItemModalBtn = document.getElementById("cancelAddItemModalBtn");
  const addItemForm = document.getElementById("addItemForm");
  const addItemSectionSelect = document.getElementById("addItemSectionSelect");
  const addItemSubcatGroup = document.getElementById("addItemSubcatGroup");
  const addItemSubcatSelect = document.getElementById("addItemSubcatSelect");
  const addItemMovieTypeGroup = document.getElementById("addItemMovieTypeGroup");
  const addItemMovieTypeSelect = document.getElementById("addItemMovieTypeSelect");
  const addItemTitleInput = document.getElementById("addItemTitleInput");
  const addItemSingleUrlGroup = document.getElementById("addItemSingleUrlGroup");
  const addItemUrlInput = document.getElementById("addItemUrlInput");
  const fetchMovieTitleBtn = document.getElementById("fetchMovieTitleBtn");
  const addItemTitleFetchStatus = document.getElementById("addItemTitleFetchStatus");
  const addItemSeriesLinksGroup = document.getElementById("addItemSeriesLinksGroup");
  const addSeriesLinksList = document.getElementById("addSeriesLinksList");
  const addSeriesLinkRowBottomBtn = document.getElementById("addSeriesLinkRowBottomBtn");
  const addItemLogoPreview = document.getElementById("addItemLogoPreview");
  const addItemDuplicateWarning = document.getElementById("addItemDuplicateWarning");
  const addItemBadgeInput = document.getElementById("addItemBadgeInput");
  const addItemDescInput = document.getElementById("addItemDescInput");
  const addItemTagsInput = document.getElementById("addItemTagsInput");
  const addItemTagPresets = document.getElementById("addItemTagPresets");
  const addItemPosterGroup = document.getElementById("addItemPosterGroup");
  const addItemPosterInput = document.getElementById("addItemPosterInput");
  const addItemPosterPreview = document.getElementById("addItemPosterPreview");
  const addItemSizeGroup = document.getElementById("addItemSizeGroup");
  const addItemSizeLabel = document.getElementById("addItemSizeLabel");
  const addItemSizeInput = document.getElementById("addItemSizeInput");
  const addItemSizeHint = document.getElementById("addItemSizeHint");
  const addItemStaticSeriesSizesWrap = document.getElementById("addItemStaticSeriesSizesWrap");
  const addItemStaticSeriesSizesList = document.getElementById("addItemStaticSeriesSizesList");
  const addItemSubmitBtn = document.getElementById("addItemSubmitBtn");
  const addItemStorageHint = document.getElementById("addItemStorageHint");

  const pinnedSection = document.getElementById("pinnedSection");
  const pinnedGrid = document.getElementById("pinnedGrid");
  const pinnedHint = document.getElementById("pinnedHint");

  const notesSection = document.getElementById("notesSection");
  const notesHint = document.getElementById("notesHint");
  const notesAddForm = document.getElementById("notesAddForm");
  const noteTextInput = document.getElementById("noteTextInput");
  const notesList = document.getElementById("notesList");
  const notesEmpty = document.getElementById("notesEmpty");

  const qrModal = document.getElementById("qrModal");
  const qrModalTitle = document.getElementById("qrModalTitle");
  const qrHeaderAvatar = document.getElementById("qrHeaderAvatar");
  const qrDomainPill = document.getElementById("qrDomainPill");
  const qrDomainText = document.getElementById("qrDomainText");
  const qrStage = document.getElementById("qrStage");
  const qrFrame = document.getElementById("qrFrame");
  const qrUrlPreview = document.getElementById("qrUrlPreview");
  const qrUrlProtocol = document.getElementById("qrUrlProtocol");
  const qrUrlText = document.getElementById("qrUrlText");
  const copyQrUrlBtn = document.getElementById("copyQrUrlBtn");
  const downloadQrBtn = document.getElementById("downloadQrBtn");
  const closeQrModalBtn = document.getElementById("closeQrModalBtn");
  const doneQrModalBtn = document.getElementById("doneQrModalBtn");
  const shareFromQrBtn = document.getElementById("shareFromQrBtn");

  const addItemCleanNote = document.getElementById("addItemCleanNote");
  const logoModeTabs = Array.from(document.querySelectorAll(".logo-mode-tab[data-logo-mode]"));
  const logoPanelUrl = document.getElementById("logoPanelUrl");
  const logoPanelEmoji = document.getElementById("logoPanelEmoji");
  const logoPanelColor = document.getElementById("logoPanelColor");
  const customLogoUrlInput = document.getElementById("customLogoUrlInput");
  const customLogoEmojiInput = document.getElementById("customLogoEmojiInput");
  const logoEmojiPresets = document.getElementById("logoEmojiPresets");
  const logoColorSwatches = document.getElementById("logoColorSwatches");

  const shareModal = document.getElementById("shareModal");
  const shareModalTitle = document.getElementById("shareModalTitle");
  const closeShareModalBtn = document.getElementById("closeShareModalBtn");
  const doneShareModalBtn = document.getElementById("doneShareModalBtn");
  const shareUrlCopyBtn = document.getElementById("shareUrlCopyBtn");
  const shareUrlText = document.getElementById("shareUrlText");
  const sharePlatformsGrid = document.getElementById("sharePlatformsGrid");
  const shareNativeBtn = document.getElementById("shareNativeBtn");
  const shareTrackingHint = document.getElementById("shareTrackingHint");

  const noteViewModal = document.getElementById("noteViewModal");
  const noteViewStatus = document.getElementById("noteViewStatus");
  const noteViewLength = document.getElementById("noteViewLength");
  const noteViewBody = document.getElementById("noteViewBody");
  const closeNoteViewModalBtn = document.getElementById("closeNoteViewModalBtn");
  const doneNoteViewModalBtn = document.getElementById("doneNoteViewModalBtn");
  const toggleDoneNoteViewBtn = document.getElementById("toggleDoneNoteViewBtn");
  const copyNoteViewBtn = document.getElementById("copyNoteViewBtn");
  const editNoteViewBtn = document.getElementById("editNoteViewBtn");

  const STORAGE_KEY = "personal-links-passwords-v1";
  const CUSTOM_ITEMS_KEY = "personal-links-custom-items-v1";
  const CUSTOM_SECTIONS_KEY = "personal-links-custom-sections-v1";
  const LEGACY_LINKEDIN_KEY = "personal-links-custom-linkedin-v1";
  const DELETED_STATIC_KEY = "personal-links-deleted-static-v1";
  const STATIC_OVERRIDES_KEY = "personal-links-static-overrides-v1";
  const PINNED_KEY = "personal-links-pinned-v1";
  const NOTES_KEY = "personal-links-notes-v1";
  const WATCHED_MOVIES_KEY = "personal-links-watched-movies-v1";
  const MOVIE_SORT_KEY = "personal-links-movie-sort-v1";
  const SERIES_SORT_KEY = "personal-links-series-sort-v1";
  const RECENT_LINKS_KEY = "personal-links-recent-links-v1";
  const CONNECTED_LINKEDIN_KEY = "personal-links-connected-linkedin-v1";
  const SYNC_URL_OVERRIDE_KEY = "personal-links-firebase-url-v1";

  const AVATAR_CLASSES = [
    "avatar--sky",
    "avatar--indigo",
    "avatar--emerald",
    "avatar--amber",
    "avatar--rose",
    "avatar--violet",
    "avatar--cyan",
    "avatar--teal",
    "avatar--orange",
    "avatar--fuchsia",
    "avatar--slate",
    "avatar--university",
  ];

  const BASE_LINK_SECTIONS = [
    {
      key: "university",
      num: "01",
      sectionId: "universitySection",
      gridId: "linksGrid",
      hintId: "universityHint",
      hintSuffix: "official portal & marksheet records",
      title: "Marksheets",
      defaultBadge: "Marksheet",
      actionLabel: "View",
      urlPlaceholder: "https://exam.saurashtrauniversity.ac.in/...",
    },
    {
      key: "github",
      num: "02",
      sectionId: "githubSection",
      gridId: "githubGrid",
      hintId: "githubHint",
      hintSuffix: "curated GitHub utilities & repositories",
      title: "GitHub Sites",
      defaultBadge: "GitHub",
      actionLabel: "View",
      urlPlaceholder: "https://github.com/...",
    },
    {
      key: "learning",
      num: "03",
      sectionId: "learningSection",
      gridId: "learningGrid",
      hintId: "learningHint",
      hintSuffix: "cybersecurity, AI & Linux resources",
      title: "Personal Learning",
      defaultBadge: "Learning",
      actionLabel: "View",
      urlPlaceholder: "https://example.com/course",
    },
    {
      key: "google-ai",
      num: "04",
      sectionId: "googleSection",
      gridId: "googleGrid",
      hintId: "googleHint",
      hintSuffix: "AI studio, design & Labs tools",
      title: "Google AI & Labs",
      defaultBadge: "Google AI",
      actionLabel: "View",
      urlPlaceholder: "https://labs.google.com/...",
    },
    {
      key: "indian-gov",
      num: "05",
      sectionId: "govSection",
      gridId: "govGrid",
      hintId: "govHint",
      hintSuffix: "official telecom, aviation & immigration portals",
      title: "Indian Government",
      defaultBadge: "Gov Portal",
      actionLabel: "View",
      urlPlaceholder: "https://...",
    },
    {
      key: "other",
      num: "06",
      sectionId: "otherSection",
      gridId: "otherGrid",
      hintId: "otherHint",
      hintSuffix: "web tools, media & references",
      title: "Other Sites",
      defaultBadge: "Web Link",
      actionLabel: "View",
      urlPlaceholder: "https://example.com",
    },
    {
      key: "linkedin",
      num: "07",
      sectionId: "linkedinSection",
      gridId: "linkedinGrid",
      hintId: "linkedinHint",
      emptyId: "linkedinEmpty",
      hintSuffix: "LinkedIn profile links",
      title: "LinkedIn",
      defaultBadge: "LinkedIn",
      actionLabel: "View",
      urlPlaceholder: "https://www.linkedin.com/in/username/",
    },
    {
      key: "movies",
      num: "08",
      sectionId: "moviesSection",
      gridId: "moviesGrid",
      hintId: "moviesHint",
      emptyId: "moviesEmpty",
      hintSuffix: "movies",
      title: "Movies",
      defaultBadge: "Movie",
      actionLabel: "View",
      urlPlaceholder: "https://...",
    },
    {
      key: "web-series",
      num: "09",
      sectionId: "webSeriesSection",
      gridId: "webSeriesGrid",
      hintId: "webSeriesHint",
      emptyId: "webSeriesEmpty",
      hintSuffix: "web series",
      title: "Web Series",
      defaultBadge: "Series",
      actionLabel: "View",
      urlPlaceholder: "https://...",
    },
  ];

  const SECTION_SUBCATEGORIES = {
    university: [
      { value: "marksheet", label: "Marksheet", defaultBadge: "Marksheet" },
    ],
    linkedin: [
      { value: "linkedin", label: "LinkedIn", defaultBadge: "LinkedIn" },
    ],
    movies: [
      { value: "movies", label: "Movies", defaultBadge: "Movie" },
    ],
    "web-series": [
      { value: "web-series", label: "Web Series", defaultBadge: "Series" },
    ],
  };

  const DEFAULT_PASSWORDS = [
    {
      id: "jeell-password",
      title: "Jeell's Password",
      initials: "JP",
      avatarClass: "avatar--violet",
      wide: true,
      entries: [
        { label: "Instagram", value: "It’s.JeellMeht@#90990.gram" },
        { label: "LinkedIn", value: "It’s.JeellMeht@#90990.in" },
        { label: "Google", value: "It’s.JeellMeht@#90990" },
        { label: "FaceBook", value: "It’s.JeellMeht@#90990.book" },
        { label: "RSAA", value: "It’s.JeellMeht@#90990.rsaa" },
        { label: "Saurashtra Uni", value: "It’s.JeellMeht@#90990.uni" },
      ],
    },
    {
      id: "pankaj-password",
      title: "Pankaj's Password",
      initials: "PP",
      avatarClass: "avatar--sky",
      wide: false,
      entries: [
        { label: "Instagram", value: "" },
        { label: "Google", value: "" },
        { label: "FaceBook", value: "" },
      ],
    },
    {
      id: "bijal-password",
      title: "Bijal's Password",
      initials: "BP",
      avatarClass: "avatar--fuchsia",
      wide: false,
      entries: [
        { label: "Instagram", value: "Mrs.BPMeht@2026" },
        { label: "Google", value: "" },
        { label: "FaceBook", value: "" },
      ],
    },
  ];

  let activeCategory = "all";
  let activeSectionView = null;
  let toastTimer = null;
  let undoAction = null;
  let editingCardId = null;
  let editingLinkTarget = null;
  let duplicateConfirmedKey = "";
  let addItemTitleEditedByUser = false;
  let lastAutoSuggestedTitle = "";
  let urlPreviewTimer = null;
  let movieTitleFetchTimer = null;
  let movieTitleFetchSeq = 0;
  let movieTitleFetchController = null;
  const seriesRowFetchState = new WeakMap();
  const seriesRowFetchTimers = new WeakMap();
  const remoteMediaMetaCache = new Map();
  let sizeInputFlashTimers = new WeakMap();
  let editingNoteId = null;
  let activeNoteViewId = null;
  let activeQrData = null;
  let activeShareData = null;
  let selectedLogoMode = "auto";
  let selectedLogoColorClass = "avatar--sky";
  let highlightTimer = null;
  const revealedCards = new Set();
  const staticCardRegistry = new Map();

  const VAULT_ENC_KEY = "personal-links-passwords-enc-v1";
  const VAULT_KDF_ITERATIONS = 310000;
  const VAULT_AUTO_LOCK_MS = 5 * 60 * 1000;
  const vaultSecurityBtn = document.getElementById("vaultSecurityBtn");
  const vaultSecurityBtnLabel = document.getElementById("vaultSecurityBtnLabel");
  const vaultManageBtn = document.getElementById("vaultManageBtn");
  const vaultHint = document.getElementById("vaultHint");
  const vaultSecurityModal = document.getElementById("vaultSecurityModal");
  const vaultSecurityTitle = document.getElementById("vaultSecurityTitle");
  const vaultSecurityDesc = document.getElementById("vaultSecurityDesc");
  const vaultSecurityForm = document.getElementById("vaultSecurityForm");
  const vaultCurrentPassGroup = document.getElementById("vaultCurrentPassGroup");
  const vaultCurrentPassInput = document.getElementById("vaultCurrentPassInput");
  const vaultNewPassGroup = document.getElementById("vaultNewPassGroup");
  const vaultNewPassLabel = document.getElementById("vaultNewPassLabel");
  const vaultNewPassInput = document.getElementById("vaultNewPassInput");
  const vaultConfirmPassGroup = document.getElementById("vaultConfirmPassGroup");
  const vaultConfirmPassInput = document.getElementById("vaultConfirmPassInput");
  const vaultWarningNote = document.getElementById("vaultWarningNote");
  const vaultDisableEncBtn = document.getElementById("vaultDisableEncBtn");
  const vaultSecuritySubmitBtn = document.getElementById("vaultSecuritySubmitBtn");
  const closeVaultSecurityModalBtn = document.getElementById("closeVaultSecurityModalBtn");
  const cancelVaultSecurityBtn = document.getElementById("cancelVaultSecurityBtn");

  let vaultCryptoKey = null;
  let vaultAutoLockTimer = null;
  let vaultModalMode = "enable"; // "enable" | "change"
  let vaultEncryptChain = Promise.resolve();

  function isValidVaultEnvelope(env) {
    return Boolean(
      env &&
        typeof env === "object" &&
        env.v === 1 &&
        typeof env.salt === "string" &&
        typeof env.iv === "string" &&
        typeof env.ct === "string" &&
        env.salt.length > 0 &&
        env.iv.length > 0 &&
        env.ct.length > 0
    );
  }

  function loadVaultEnvelope() {
    try {
      const raw = localStorage.getItem(VAULT_ENC_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return isValidVaultEnvelope(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  let vaultEncEnvelope = loadVaultEnvelope();

  function isVaultEncrypted() {
    return Boolean(vaultEncEnvelope);
  }

  function isVaultLocked() {
    return isVaultEncrypted() && !vaultCryptoKey;
  }

  function supportsWebCrypto() {
    return Boolean(window.isSecureContext && window.crypto && window.crypto.subtle);
  }

  function bytesToBase64(bytes) {
    let binary = "";
    const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    for (let i = 0; i < view.length; i += 1) {
      binary += String.fromCharCode(view[i]);
    }
    return btoa(binary);
  }

  function base64ToBytes(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  async function deriveVaultKey(passphrase, saltBytes, iterations = VAULT_KDF_ITERATIONS) {
    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
      "raw",
      enc.encode(passphrase),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return window.crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: saltBytes,
        iterations,
        hash: "SHA-256",
      },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptCardsWithKey(cards, key, saltB64, iterations = VAULT_KDF_ITERATIONS) {
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const enc = new TextEncoder();
    const plaintext = enc.encode(JSON.stringify(cards));
    const ctBuf = await window.crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      plaintext
    );
    return {
      v: 1,
      alg: "AES-GCM",
      kdf: "PBKDF2-SHA256",
      iter: iterations,
      salt: saltB64,
      iv: bytesToBase64(iv),
      ct: bytesToBase64(new Uint8Array(ctBuf)),
      updatedAt: Date.now(),
    };
  }

  async function decryptCardsWithKey(envelope, key) {
    const iv = base64ToBytes(envelope.iv);
    const ct = base64ToBytes(envelope.ct);
    const ptBuf = await window.crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      key,
      ct
    );
    const dec = new TextDecoder();
    const parsed = JSON.parse(dec.decode(ptBuf));
    return Array.isArray(parsed) ? parsed : [];
  }

  function clearVaultAutoLockTimer() {
    if (vaultAutoLockTimer) {
      clearTimeout(vaultAutoLockTimer);
      vaultAutoLockTimer = null;
    }
  }

  function resetVaultAutoLockTimer() {
    clearVaultAutoLockTimer();
    if (!isVaultEncrypted() || isVaultLocked()) return;
    vaultAutoLockTimer = setTimeout(() => {
      lockVault({ announce: true, reason: "Vault auto-locked after 5 min idle" });
    }, VAULT_AUTO_LOCK_MS);
  }

  function syncVaultSecurityUi() {
    if (!vaultSecurityBtn || !vaultSecurityBtnLabel) return;
    vaultSecurityBtn.classList.remove("is-encrypted", "is-locked");
    if (isVaultLocked()) {
      vaultSecurityBtn.classList.add("is-locked");
      vaultSecurityBtnLabel.textContent = "Unlock";
      if (vaultManageBtn) vaultManageBtn.hidden = true;
      if (vaultHint) vaultHint.textContent = "Vault is encrypted & locked — enter passphrase to unlock";
    } else if (isVaultEncrypted()) {
      vaultSecurityBtn.classList.add("is-encrypted");
      vaultSecurityBtnLabel.textContent = "Lock";
      if (vaultManageBtn) vaultManageBtn.hidden = false;
      if (vaultHint) vaultHint.textContent = "Encrypted (AES-256-GCM) · auto-locks after 5 min idle";
    } else {
      vaultSecurityBtnLabel.textContent = "Encrypt";
      if (vaultManageBtn) vaultManageBtn.hidden = true;
      if (vaultHint) vaultHint.textContent = "Click Show to reveal or Copy to copy passwords";
    }
  }

  function syncEncryptedVaultToCloud() {
    if (!vaultEncEnvelope) return;
    const envelopeSnapshot = vaultEncEnvelope;
    runCloudWrite(async () => {
      await firebaseRequest("PUT", "passwordsEnc", envelopeSnapshot);
      await firebaseRequest("DELETE", "passwords");
    });
  }

  function persistEncryptedVault({ syncCloud = true } = {}) {
    if (!vaultEncEnvelope || !vaultCryptoKey) return Promise.resolve(false);
    const cardsSnapshot = JSON.parse(JSON.stringify(passwordCardsData));
    const saltB64 = vaultEncEnvelope.salt;
    const iter = Number(vaultEncEnvelope.iter) || VAULT_KDF_ITERATIONS;
    const key = vaultCryptoKey;
    vaultEncryptChain = vaultEncryptChain
      .then(async () => {
        const nextEnv = await encryptCardsWithKey(cardsSnapshot, key, saltB64, iter);
        vaultEncEnvelope = nextEnv;
        safeSetItem(VAULT_ENC_KEY, JSON.stringify(nextEnv));
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
        notifyLocalStateChanged();
        if (syncCloud) {
          syncEncryptedVaultToCloud();
        }
        return true;
      })
      .catch(() => {
        showToast("Failed to re-encrypt vault");
        return false;
      });
    return vaultEncryptChain;
  }

  function lockVault({ announce = true, reason = "Vault locked" } = {}) {
    if (!isVaultEncrypted()) return;
    clearVaultAutoLockTimer();
    vaultCryptoKey = null;
    passwordCardsData = [];
    revealedCards.clear();
    if (editModal && !editModal.hidden) {
      closeEditModal();
    }
    syncVaultSecurityUi();
    renderPasswords();
    refreshAll();
    if (announce) showToast(reason);
  }

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_PASSWORDS));
  }

  function loadPasswords() {
    if (isVaultEncrypted()) return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) return cloneDefaults();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : cloneDefaults();
    } catch {
      return cloneDefaults();
    }
  }

  function loadJsonArray(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function loadCustomItems() {
    const items = loadJsonArray(CUSTOM_ITEMS_KEY);
    const legacyLinkedin = loadJsonArray(LEGACY_LINKEDIN_KEY);
    if (legacyLinkedin.length > 0) {
      legacyLinkedin.forEach((profile) => {
        if (profile && profile.name && profile.url) {
          items.push({
            id: profile.id || `li-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            section: "linkedin",
            category: "linkedin",
            title: profile.name,
            url: profile.url,
            badge: "LinkedIn",
            desc: "",
          });
        }
      });
      safeSetItem(CUSTOM_ITEMS_KEY, JSON.stringify(items));
      localStorage.removeItem(LEGACY_LINKEDIN_KEY);
    }
    return items.map((item) => {
      if (!item) return item;
      const normalized =
        item.section === "linkedin" && item.category === "add-linkedin"
          ? { ...item, category: "linkedin" }
          : { ...item };
      if (Array.isArray(normalized.seriesLinks)) {
        normalized.seriesLinks = normalized.seriesLinks
          .map((link, idx) => {
            const url = sanitizeHttpUrl(link?.url || "") || "";
            const partSize = normalizeSizeGb(link?.sizeGb);
            return {
              label: String(link?.label || `Part ${idx + 1}`).trim() || `Part ${idx + 1}`,
              url,
              ...(partSize ? { sizeGb: partSize } : {}),
            };
          })
          .filter((link) => Boolean(link.url));
      }
      const normItemSize = normalizeSizeGb(normalized.sizeGb);
      if (normItemSize) normalized.sizeGb = normItemSize;
      else delete normalized.sizeGb;
      if (
        normalized.section === "movies" &&
        (normalized.mediaType === "series" ||
          (Array.isArray(normalized.seriesLinks) && normalized.seriesLinks.length > 0))
      ) {
        normalized.section = "web-series";
        normalized.category = "web-series";
        normalized.mediaType = "series";
      }
      return normalized;
    });
  }

  function loadJsonObject(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  let passwordCardsData = loadPasswords();
  let customSectionsData = loadJsonArray(CUSTOM_SECTIONS_KEY);
  let customItemsData = loadCustomItems();
  let deletedStaticKeys = new Set(loadJsonArray(DELETED_STATIC_KEY));
  let staticOverridesData = loadJsonObject(STATIC_OVERRIDES_KEY);
  let pinnedCardIds = new Set(loadJsonArray(PINNED_KEY));
  let notesData = loadJsonArray(NOTES_KEY);
  let watchedMovieIds = new Set(loadJsonArray(WATCHED_MOVIES_KEY));
  let activeMovieFilter = "all"; // "all" | "unwatched" | "watched"
  let activeSeriesFilter = "all"; // "all" | "unwatched" | "watched"
  let activeMovieTypeFilter = "all"; // legacy alias kept unused for compatibility
  let activeMovieSort = (() => {
    try {
      const saved = localStorage.getItem(MOVIE_SORT_KEY);
      return ["az", "za", "unwatched-first", "size-desc", "size-asc"].includes(saved) ? saved : "az";
    } catch {
      return "az";
    }
  })();
  let activeSeriesSort = (() => {
    try {
      const saved = localStorage.getItem(SERIES_SORT_KEY);
      return ["az", "za", "unwatched-first", "most-progress", "size-desc", "size-asc"].includes(saved) ? saved : "az";
    } catch {
      return "az";
    }
  })();
  const activeSectionTags = Object.create(null); // sectionKey -> Set<lowercaseTag>
  let recentLinksData = loadJsonArray(RECENT_LINKS_KEY).filter((x) => x && x.url && x.title);
  let connectedLinkedinIds = new Set(loadJsonArray(CONNECTED_LINKEDIN_KEY));
  let activeLinkedinFilter = "all"; // "all" | "unconnected" | "connected"

  function getAllLinkSections() {
    const customSections = customSectionsData.map((sec, idx) => ({
      ...sec,
      num: String(BASE_LINK_SECTIONS.length + 2 + idx).padStart(2, "0"),
      sectionId: `sec-${sec.key}`,
      gridId: `grid-${sec.key}`,
      hintId: `hint-${sec.key}`,
      emptyId: `empty-${sec.key}`,
      isCustom: true,
    }));
    return [...BASE_LINK_SECTIONS, ...customSections];
  }

  let suppressFileAutoSave = false;
  let scheduleFileAutoSaveFn = null;
  function notifyLocalStateChanged() {
    if (suppressFileAutoSave) return;
    if (typeof scheduleFileAutoSaveFn === "function") {
      scheduleFileAutoSaveFn();
    }
  }

  const UNSAFE_OBJECT_KEYS = new Set(["__proto__", "constructor", "prototype"]);

  function isSafeObjectKey(key) {
    return typeof key === "string" && key.length > 0 && !UNSAFE_OBJECT_KEYS.has(key);
  }

  function safeSetItem(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch {
      if (typeof showToast === "function") {
        showToast("Storage full — free space or remove large wallpaper");
      }
      return false;
    }
  }

  function sanitizeHttpUrl(rawUrl) {
    const trimmed = String(rawUrl || "").trim();
    if (!trimmed) return "";
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
      return parsed.href;
    } catch {
      return "";
    }
  }

  function sanitizeWallpaperUrl(rawUrl) {
    return sanitizeHttpUrl(rawUrl);
  }

  function sanitizeWallpaperDataUrl(rawUrl) {
    const s = String(rawUrl || "").trim();
    return /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(s) ? s : "";
  }

  function toSafeCssUrl(rawUrl) {
    const clean = sanitizeWallpaperDataUrl(rawUrl) || sanitizeWallpaperUrl(rawUrl);
    if (!clean) return "";
    return clean.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n\f]/g, "");
  }

  function debounce(fn, waitMs = 100) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), waitMs);
    };
  }

  function savePasswords() {
    if (isVaultEncrypted()) {
      if (vaultCryptoKey) {
        persistEncryptedVault({ syncCloud: false });
        resetVaultAutoLockTimer();
      }
      return;
    }
    safeSetItem(STORAGE_KEY, JSON.stringify(passwordCardsData));
    notifyLocalStateChanged();
  }

  function saveCustomSections() {
    safeSetItem(CUSTOM_SECTIONS_KEY, JSON.stringify(customSectionsData));
    notifyLocalStateChanged();
  }

  function saveCustomItems() {
    safeSetItem(CUSTOM_ITEMS_KEY, JSON.stringify(customItemsData));
    notifyLocalStateChanged();
  }

  function saveDeletedStaticKeys() {
    safeSetItem(DELETED_STATIC_KEY, JSON.stringify(Array.from(deletedStaticKeys)));
    notifyLocalStateChanged();
  }

  function saveStaticOverrides() {
    safeSetItem(STATIC_OVERRIDES_KEY, JSON.stringify(staticOverridesData));
    notifyLocalStateChanged();
  }

  function savePinnedCards() {
    safeSetItem(PINNED_KEY, JSON.stringify(Array.from(pinnedCardIds)));
    notifyLocalStateChanged();
  }

  function saveNotes() {
    safeSetItem(NOTES_KEY, JSON.stringify(notesData));
    notifyLocalStateChanged();
  }

  function saveWatchedMovies() {
    safeSetItem(WATCHED_MOVIES_KEY, JSON.stringify(Array.from(watchedMovieIds)));
    notifyLocalStateChanged();
  }

  function saveRecentLinks() {
    safeSetItem(RECENT_LINKS_KEY, JSON.stringify(recentLinksData));
  }

  function cloudSetWatchedMovie(movieId, isWatched) {
    if (!movieId) return;
    const safeId = toSafeDbKey(movieId);
    runCloudWrite(() =>
      isWatched
        ? firebaseRequest("PATCH", "watchedMovies", { [safeId]: movieId })
        : firebaseRequest("DELETE", `watchedMovies/${safeId}`)
    );
  }

  function saveConnectedLinkedin() {
    safeSetItem(CONNECTED_LINKEDIN_KEY, JSON.stringify(Array.from(connectedLinkedinIds)));
    notifyLocalStateChanged();
  }

  function cloudSetConnectedLinkedin(profileId, isConnected) {
    if (!profileId) return;
    const safeId = toSafeDbKey(profileId);
    runCloudWrite(() =>
      isConnected
        ? firebaseRequest("PATCH", "connectedLinkedin", { [safeId]: profileId })
        : firebaseRequest("DELETE", `connectedLinkedin/${safeId}`)
    );
  }

  /* ------------------------------------------------------------------------
     Cross-Device Cloud Sync (Firebase Realtime Database REST + Live SSE)
     ------------------------------------------------------------------------ */
  let syncEventSource = null;
  let syncPollTimer = null;
  let syncState = "local"; // "local" | "connecting" | "live" | "error"
  let syncLastError = "";
  let remoteSnapshot = {};
  let pendingCloudWrites = 0;
  let cloudWriteQueue = Promise.resolve();
  let hasDeferredRemoteSnapshot = false;
  let sseErrorCount = 0;
  let lastCloudPullAt = 0;
  let lastLocalNoteMutationAt = 0;
  let suppressNoteCloudRePush = false;

  function toSafeDbKey(str) {
    return encodeURIComponent(String(str)).replace(/[.%~*!'()]/g, (ch) =>
      `~${ch.charCodeAt(0).toString(16).padStart(2, "0")}`
    );
  }

  function normalizeFirebaseDbUrl(rawUrl) {
    const trimmed = (rawUrl || "").trim();
    if (!trimmed) return "";
    const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      const parsed = new URL(withScheme);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
      let pathname = parsed.pathname.replace(/\/+$/, "");
      if (pathname.endsWith(".json")) pathname = pathname.slice(0, -5);
      return `${parsed.origin}${pathname}`;
    } catch {
      return "";
    }
  }

  function getSyncConfig() {
    const fileCfg =
      window.PERSONAL_LINKS_SYNC_CONFIG &&
      typeof window.PERSONAL_LINKS_SYNC_CONFIG === "object"
        ? window.PERSONAL_LINKS_SYNC_CONFIG
        : {};
    const fileUrl = normalizeFirebaseDbUrl(fileCfg.firebaseDbUrl || "");
    const localUrl = normalizeFirebaseDbUrl(localStorage.getItem(SYNC_URL_OVERRIDE_KEY) || "");
    const rootPath =
      String(fileCfg.rootPath || "personal-links-v1")
        .trim()
        .replace(/^\/+|\/+$/g, "") || "personal-links-v1";
    const logosPath =
      String(fileCfg.logosPath || `${rootPath}-logos`)
        .trim()
        .replace(/^\/+|\/+$/g, "") || `${rootPath}-logos`;
    return {
      dbUrl: fileUrl || localUrl,
      fileUrl,
      localUrl,
      rootPath,
      logosPath,
    };
  }

  function buildDbEndpoint(subPath = "") {
    const { dbUrl, rootPath } = getSyncConfig();
    if (!dbUrl) return "";
    const cleanSub = subPath ? `/${subPath.replace(/^\/+/, "")}` : "";
    return `${dbUrl}/${rootPath}${cleanSub}.json`;
  }

  function updateSyncStatusUi(state, errorMessage = "") {
    syncState = state;
    syncLastError = errorMessage;

    if (addItemStorageHint) {
      addItemStorageHint.textContent =
        state === "live"
          ? "Synced live across all devices"
          : "Saved locally (connect Cloud Sync to share across devices)";
    }
  }

  async function firebaseRequest(method, subPath = "", body = undefined, { keepalive = false } = {}) {
    const endpoint = buildDbEndpoint(subPath);
    if (!endpoint) return null;

    const options = { method };
    if (keepalive) {
      options.keepalive = true;
    }
    if (body !== undefined) {
      options.headers = { "Content-Type": "application/json" };
      options.body = JSON.stringify(body);
    }

    const res = await fetch(endpoint, options);
    if (!res.ok) {
      let detail = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson && errJson.error) detail = errJson.error;
      } catch {
        // ignore JSON parse error
      }
      throw new Error(detail);
    }

    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  function flushDeferredRemoteSnapshot() {
    if (!hasDeferredRemoteSnapshot) return;
    if (pendingCloudWrites > 0 || editingNoteId !== null) return;
    hasDeferredRemoteSnapshot = false;
    applyRemoteSnapshot(remoteSnapshot);
  }

  function runCloudWrite(taskFn) {
    const { dbUrl } = getSyncConfig();
    if (!dbUrl) return;
    pendingCloudWrites += 1;
    cloudWriteQueue = cloudWriteQueue
      .then(() => taskFn())
      .then(() => {
        if (syncState !== "live") {
          updateSyncStatusUi("live");
        }
      })
      .catch((err) => {
        updateSyncStatusUi("error", err?.message || "Sync write failed");
        showToast("Cloud sync failed — check database rules or connection");
      })
      .finally(() => {
        pendingCloudWrites = Math.max(0, pendingCloudWrites - 1);
        flushDeferredRemoteSnapshot();
      });
  }

  function syncStaticCardsDomWithDeletedSet() {
    staticCardRegistry.forEach((entry, key) => {
      if (deletedStaticKeys.has(key)) {
        if (entry.card.isConnected) {
          entry.card.remove();
        }
        return;
      }

      if (!entry.card.isConnected && entry.grid) {
        let insertBeforeEl = null;
        if (entry.nextSibling && entry.nextSibling.parentNode === entry.grid) {
          insertBeforeEl = entry.nextSibling;
        } else {
          let passedCurrent = false;
          for (const [otherKey, otherEntry] of staticCardRegistry.entries()) {
            if (otherKey === key) {
              passedCurrent = true;
              continue;
            }
            if (
              passedCurrent &&
              otherEntry.grid === entry.grid &&
              otherEntry.card.isConnected
            ) {
              insertBeforeEl = otherEntry.card;
              break;
            }
          }
          if (!insertBeforeEl) {
            insertBeforeEl = entry.grid.querySelector('[data-custom-item="true"]');
          }
        }
        entry.grid.insertBefore(entry.card, insertBeforeEl || null);
      }
    });
  }

  function mergePasswordsFromCloud(remotePasswordsMap, remoteDeletedPwMap) {
    const deletedPwIds = new Set(
      Object.entries(remoteDeletedPwMap || {})
        .filter(([, val]) => Boolean(val))
        .map(([k, val]) => (typeof val === "string" ? val : k))
    );

    const nextList = [];
    const defaultIds = new Set(DEFAULT_PASSWORDS.map((d) => d.id));

    DEFAULT_PASSWORDS.forEach((def) => {
      if (deletedPwIds.has(def.id)) return;
      const remoteCard = remotePasswordsMap[toSafeDbKey(def.id)];
      if (remoteCard && remoteCard.id && Array.isArray(remoteCard.entries)) {
        nextList.push(JSON.parse(JSON.stringify(remoteCard)));
      } else {
        nextList.push(JSON.parse(JSON.stringify(def)));
      }
    });

    const extraCards = Object.values(remotePasswordsMap || {})
      .filter(
        (card) =>
          card &&
          card.id &&
          Array.isArray(card.entries) &&
          !defaultIds.has(card.id) &&
          !deletedPwIds.has(card.id)
      )
      .sort(
        (a, b) =>
          (a.createdAt || 0) - (b.createdAt || 0) ||
          String(a.id).localeCompare(String(b.id))
      );

    extraCards.forEach((card) => {
      nextList.push(JSON.parse(JSON.stringify(card)));
    });

    return nextList;
  }

  function applyRemoteSnapshot(snapshot) {
    const prevSuppress = suppressFileAutoSave;
    suppressFileAutoSave = true;
    try {
      const data = snapshot && typeof snapshot === "object" ? snapshot : {};

    const remoteDeletedMap =
      data.deletedStatic && typeof data.deletedStatic === "object"
        ? data.deletedStatic
        : {};
    deletedStaticKeys = new Set(
      Object.entries(remoteDeletedMap)
        .filter(([, val]) => Boolean(val))
        .map(([k, val]) => (typeof val === "string" ? val : k))
    );
    saveDeletedStaticKeys();
    syncStaticCardsDomWithDeletedSet();

    const remoteSectionsMap =
      data.customSections && typeof data.customSections === "object"
        ? data.customSections
        : {};
    customSectionsData = Object.values(remoteSectionsMap)
      .filter((sec) => sec && sec.key && sec.title)
      .sort(
        (a, b) =>
          (a.createdAt || 0) - (b.createdAt || 0) ||
          String(a.key).localeCompare(String(b.key))
      );
    saveCustomSections();

    const remoteItemsMap =
      data.customItems && typeof data.customItems === "object"
        ? data.customItems
        : {};
    customItemsData = Object.values(remoteItemsMap)
      .filter((item) => item && item.id && item.title && sanitizeHttpUrl(item.url))
      .map((item) => {
        const next = { ...item, url: sanitizeHttpUrl(item.url) };
        if (Array.isArray(item.seriesLinks)) {
          next.seriesLinks = item.seriesLinks
            .map((link, idx) => {
              const url = sanitizeHttpUrl(link?.url || "") || "";
              const partSize = normalizeSizeGb(link?.sizeGb);
              return {
                label: String(link?.label || `Part ${idx + 1}`).trim() || `Part ${idx + 1}`,
                url,
                ...(partSize ? { sizeGb: partSize } : {}),
              };
            })
            .filter((link) => Boolean(link.url));
        }
        const normItemSize = normalizeSizeGb(item.sizeGb);
        if (normItemSize) next.sizeGb = normItemSize;
        else delete next.sizeGb;
        if (
          next.section === "movies" &&
          (next.mediaType === "series" ||
            (Array.isArray(next.seriesLinks) && next.seriesLinks.length > 0))
        ) {
          next.section = "web-series";
          next.category = "web-series";
          next.mediaType = "series";
        }
        return next;
      })
      .sort(
        (a, b) =>
          (a.createdAt || 0) - (b.createdAt || 0) ||
          String(a.id).localeCompare(String(b.id))
      );
    saveCustomItems();

    if (isValidVaultEnvelope(data.passwordsEnc)) {
      const incomingEnv = data.passwordsEnc;
      const saltChanged = !vaultEncEnvelope || vaultEncEnvelope.salt !== incomingEnv.salt;
      const envChanged = !vaultEncEnvelope || vaultEncEnvelope.ct !== incomingEnv.ct || vaultEncEnvelope.iv !== incomingEnv.iv;
      vaultEncEnvelope = incomingEnv;
      safeSetItem(VAULT_ENC_KEY, JSON.stringify(incomingEnv));
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      if (vaultCryptoKey && !saltChanged && envChanged) {
        const keyRef = vaultCryptoKey;
        decryptCardsWithKey(incomingEnv, keyRef)
          .then((cards) => {
            if (vaultCryptoKey !== keyRef) return;
            passwordCardsData = cards;
            renderPasswords();
            refreshAll();
          })
          .catch(() => {
            lockVault({ announce: true, reason: "Vault changed remotely — please unlock" });
          });
      } else if (saltChanged) {
        vaultCryptoKey = null;
        clearVaultAutoLockTimer();
        passwordCardsData = [];
        revealedCards.clear();
      }
      syncVaultSecurityUi();
    } else if (!isVaultEncrypted()) {
      const remotePasswordsMap =
        data.passwords && typeof data.passwords === "object" ? data.passwords : {};
      const remoteDeletedPwMap =
        data.deletedPasswords && typeof data.deletedPasswords === "object"
          ? data.deletedPasswords
          : {};
      passwordCardsData = mergePasswordsFromCloud(remotePasswordsMap, remoteDeletedPwMap);
      savePasswords();
    }

    const remoteOverridesMap =
      data.staticOverrides && typeof data.staticOverrides === "object"
        ? data.staticOverrides
        : {};
    staticOverridesData = {};
    Object.values(remoteOverridesMap).forEach((entry) => {
      if (entry && isSafeObjectKey(entry.key)) {
        const sanitizedUrl = entry.url ? sanitizeHttpUrl(entry.url) : "";
        staticOverridesData[entry.key] = sanitizedUrl
          ? { ...entry, url: sanitizedUrl }
          : { ...entry, url: undefined };
      }
    });
    saveStaticOverrides();
    staticCardRegistry.forEach((entry, key) => {
      if (entry.isStaticSeries) applyStaticSeriesOverride(key);
      else applyStaticCardOverride(key);
    });

    const remotePinnedMap =
      data.pinnedCards && typeof data.pinnedCards === "object" ? data.pinnedCards : {};
    pinnedCardIds = new Set(
      Object.entries(remotePinnedMap)
        .filter(([, val]) => Boolean(val))
        .map(([k, val]) => (typeof val === "string" ? val : k))
    );
    savePinnedCards();

    const remoteNotesMap =
      data.notes && typeof data.notes === "object" ? data.notes : {};
    const localNotesById = new Map(
      notesData
        .filter((n) => n && n.id)
        .map((n) => [n.id, n])
    );
    const mergedNotesMap = new Map();
    const notesToPushBack = [];

    Object.values(remoteNotesMap)
      .filter((note) => note && note.id && typeof note.text === "string")
      .forEach((remoteNote) => {
        const localNote = localNotesById.get(remoteNote.id);
        const remoteUpdated = Number(remoteNote.updatedAt || remoteNote.createdAt || 0);
        const localUpdated = localNote ? Number(localNote.updatedAt || localNote.createdAt || 0) : 0;
        if (localNote && localUpdated > remoteUpdated) {
          mergedNotesMap.set(remoteNote.id, localNote);
          notesToPushBack.push(localNote);
        } else {
          mergedNotesMap.set(remoteNote.id, remoteNote);
        }
      });

    notesData = Array.from(mergedNotesMap.values()).sort(
      (a, b) =>
        (a.createdAt || 0) - (b.createdAt || 0) ||
        String(a.id).localeCompare(String(b.id))
    );
    saveNotes();

    if (!suppressNoteCloudRePush && notesToPushBack.length > 0 && getSyncConfig().dbUrl) {
      notesToPushBack.forEach((newerNote) => {
        cloudSaveNote(newerNote);
      });
    }

    const remoteWatchedMap =
      data.watchedMovies && typeof data.watchedMovies === "object"
        ? data.watchedMovies
        : {};
    watchedMovieIds = new Set(
      Object.entries(remoteWatchedMap)
        .filter(([, val]) => Boolean(val))
        .map(([k, val]) => (typeof val === "string" ? val : k))
    );
    saveWatchedMovies();

    const remoteConnectedMap =
      data.connectedLinkedin && typeof data.connectedLinkedin === "object"
        ? data.connectedLinkedin
        : {};
    connectedLinkedinIds = new Set(
      Object.entries(remoteConnectedMap)
        .filter(([, val]) => Boolean(val))
        .map(([k, val]) => (typeof val === "string" ? val : k))
    );
    saveConnectedLinkedin();

    if (activeSectionView && !getSectionPageMeta(activeSectionView)) {
      activeSectionView = null;
      activeCategory = "all";
      if (window.location.hash.startsWith("#page-")) {
        try {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        } catch {
          window.location.hash = "";
        }
      }
    }

    syncCustomFilterPills();
    syncSectionSelectOptions();
    renderCustomSections();
    renderCustomItems();
    renderPasswords();
    renderNotes();
    renderPinnedCards();
    syncPinButtonsUi();
    refreshAll();
    } finally {
      suppressFileAutoSave = prevSuppress;
    }
  }

  function applySsePathMutation(path, data, isPatch) {
    const segments = String(path || "/")
      .split("/")
      .filter(Boolean);

    if (segments.some((seg) => !isSafeObjectKey(seg))) return;

    if (segments.length === 0) {
      if (!isPatch) {
        remoteSnapshot = data && typeof data === "object" ? data : {};
      } else if (data && typeof data === "object") {
        Object.entries(data).forEach(([k, v]) => {
          if (!isSafeObjectKey(k)) return;
          if (v === null) {
            delete remoteSnapshot[k];
          } else {
            remoteSnapshot[k] = v;
          }
        });
      }
      return;
    }

    let target = remoteSnapshot;
    for (let i = 0; i < segments.length - 1; i += 1) {
      const seg = segments[i];
      if (!Object.prototype.hasOwnProperty.call(target, seg) || !target[seg] || typeof target[seg] !== "object") {
        if (data === null && !isPatch) return;
        target[seg] = {};
      }
      target = target[seg];
    }

    const leaf = segments[segments.length - 1];
    if (!isPatch) {
      if (data === null) {
        delete target[leaf];
      } else {
        target[leaf] = data;
      }
    } else if (data && typeof data === "object") {
      if (!Object.prototype.hasOwnProperty.call(target, leaf) || !target[leaf] || typeof target[leaf] !== "object") {
        target[leaf] = {};
      }
      Object.entries(data).forEach(([k, v]) => {
        if (!isSafeObjectKey(k)) return;
        if (v === null) {
          delete target[leaf][k];
        } else {
          target[leaf][k] = v;
        }
      });
    }
  }

  async function pullFromCloud({ announce = false } = {}) {
    const { dbUrl } = getSyncConfig();
    if (!dbUrl) {
      updateSyncStatusUi("local");
      return false;
    }
    if (!navigator.onLine) {
      return false;
    }

    try {
      const pullStartedAt = Date.now();
      const data = await firebaseRequest("GET");
      lastCloudPullAt = Date.now();
      const hasNewerLocalNoteWrite = lastLocalNoteMutationAt >= pullStartedAt;
      remoteSnapshot = data && typeof data === "object" ? data : {};
      if (pendingCloudWrites === 0 && editingNoteId === null && !hasNewerLocalNoteWrite) {
        hasDeferredRemoteSnapshot = false;
        applyRemoteSnapshot(remoteSnapshot);
        updateSyncStatusUi("live");
        if (announce) showToast("Synced from cloud");
      } else {
        hasDeferredRemoteSnapshot = true;
        if (announce) showToast("Sync queued — finishing local edits first");
      }
      return true;
    } catch (err) {
      updateSyncStatusUi("error", err?.message || "Failed to fetch cloud data");
      if (announce) showToast("Cloud pull failed — check URL & rules");
      return false;
    }
  }

  function buildFullStatePayload() {
    const deletedStatic = {};
    deletedStaticKeys.forEach((key) => {
      deletedStatic[toSafeDbKey(key)] = key;
    });

    const customItems = {};
    customItemsData.forEach((item) => {
      if (item && item.id) {
        customItems[toSafeDbKey(item.id)] = item;
      }
    });

    const customSections = {};
    customSectionsData.forEach((sec) => {
      if (sec && sec.key) {
        customSections[toSafeDbKey(sec.key)] = sec;
      }
    });

    const passwords = {};
    const presentIds = new Set();
    if (!isVaultEncrypted()) {
      passwordCardsData.forEach((card) => {
        if (card && card.id) {
          passwords[toSafeDbKey(card.id)] = card;
          presentIds.add(card.id);
        }
      });
    }

    const deletedPasswords = {};
    if (!isVaultEncrypted()) {
      DEFAULT_PASSWORDS.forEach((def) => {
        if (!presentIds.has(def.id)) {
          deletedPasswords[toSafeDbKey(def.id)] = def.id;
        }
      });
      if (remoteSnapshot && remoteSnapshot.deletedPasswords && typeof remoteSnapshot.deletedPasswords === "object") {
        Object.entries(remoteSnapshot.deletedPasswords).forEach(([k, val]) => {
          const id = typeof val === "string" ? val : k;
          if (val && id && !presentIds.has(id) && isSafeObjectKey(k)) {
            deletedPasswords[k] = id;
          }
        });
      }
    }

    const staticOverrides = {};
    Object.values(staticOverridesData).forEach((entry) => {
      if (entry && entry.key) {
        staticOverrides[toSafeDbKey(entry.key)] = entry;
      }
    });

    const pinnedCards = {};
    pinnedCardIds.forEach((id) => {
      pinnedCards[toSafeDbKey(id)] = id;
    });

    const notes = {};
    notesData.forEach((note) => {
      if (note && note.id) {
        notes[toSafeDbKey(note.id)] = note;
      }
    });

    const watchedMovies = {};
    watchedMovieIds.forEach((id) => {
      watchedMovies[toSafeDbKey(id)] = id;
    });

    const connectedLinkedin = {};
    connectedLinkedinIds.forEach((id) => {
      connectedLinkedin[toSafeDbKey(id)] = id;
    });

    return {
      deletedStatic,
      customItems,
      customSections,
      passwords,
      ...(vaultEncEnvelope ? { passwordsEnc: vaultEncEnvelope } : {}),
      deletedPasswords,
      staticOverrides,
      pinnedCards,
      notes,
      watchedMovies,
      connectedLinkedin,
      meta: { updatedAt: Date.now() },
    };
  }

  async function pushLocalToCloud({ announce = false } = {}) {
    const { dbUrl } = getSyncConfig();
    if (!dbUrl) {
      showToast("Connect a Firebase URL first");
      return false;
    }
    try {
      const payload = buildFullStatePayload();
      await firebaseRequest("PUT", "", payload);
      remoteSnapshot = payload;
      updateSyncStatusUi("live");
      if (announce) showToast("Local data pushed to cloud");
      return true;
    } catch (err) {
      updateSyncStatusUi("error", err?.message || "Failed to push to cloud");
      if (announce) showToast("Cloud push failed — check URL & rules");
      return false;
    }
  }

  function stopCloudSyncConnections() {
    if (syncEventSource) {
      syncEventSource.close();
      syncEventSource = null;
    }
    if (syncPollTimer) {
      clearInterval(syncPollTimer);
      syncPollTimer = null;
    }
  }

  function startCloudSync() {
    stopCloudSyncConnections();
    const { dbUrl } = getSyncConfig();
    if (!dbUrl) {
      updateSyncStatusUi("local");
      return;
    }

    updateSyncStatusUi("connecting");
    sseErrorCount = 0;

    const streamUrl = buildDbEndpoint();
    let sseStarted = false;
    if (typeof window.EventSource === "function" && streamUrl) {
      try {
        const es = new EventSource(streamUrl);
        syncEventSource = es;
        sseStarted = true;

        const handleStreamEvent = (isPatch) => (event) => {
          try {
            const payload = JSON.parse(event.data);
            if (!payload || typeof payload.path !== "string") return;
            applySsePathMutation(payload.path, payload.data, isPatch);
            if (pendingCloudWrites === 0 && editingNoteId === null) {
              hasDeferredRemoteSnapshot = false;
              applyRemoteSnapshot(remoteSnapshot);
            } else {
              hasDeferredRemoteSnapshot = true;
            }
            sseErrorCount = 0;
            updateSyncStatusUi("live");
          } catch {
            // ignore malformed keep-alive payloads
          }
        };

        es.addEventListener("put", handleStreamEvent(false));
        es.addEventListener("patch", handleStreamEvent(true));
        es.addEventListener("open", () => {
          sseErrorCount = 0;
          updateSyncStatusUi("live");
        });
        es.addEventListener("error", () => {
          sseErrorCount += 1;
          if (sseErrorCount >= 3) {
            updateSyncStatusUi("error", "Live sync disconnected");
            es.close();
            if (syncEventSource === es) syncEventSource = null;
          } else if (syncState !== "error") {
            updateSyncStatusUi("connecting");
          }
        });
      } catch {
        sseStarted = false;
      }
    }

    if (!sseStarted) {
      pullFromCloud();
    }

    syncPollTimer = setInterval(() => {
      if (document.hidden || !navigator.onLine) return;
      if (!syncEventSource || syncEventSource.readyState !== 1) {
        if (sseErrorCount < 6) {
          pullFromCloud();
        }
      }
    }, 10000);
  }

  function cloudSetDeletedStatic(key, isDeleted) {
    const safeKey = toSafeDbKey(key);
    runCloudWrite(() =>
      isDeleted
        ? firebaseRequest("PATCH", "deletedStatic", { [safeKey]: key })
        : firebaseRequest("DELETE", `deletedStatic/${safeKey}`)
    );
  }

  function cloudSaveCustomItem(item) {
    if (!item || !item.id) return;
    runCloudWrite(() =>
      firebaseRequest("PUT", `customItems/${toSafeDbKey(item.id)}`, item)
    );
  }

  function cloudDeleteCustomItem(itemId) {
    if (!itemId) return;
    runCloudWrite(() =>
      firebaseRequest("DELETE", `customItems/${toSafeDbKey(itemId)}`)
    );
  }

  function cloudSaveCustomSection(sec) {
    if (!sec || !sec.key) return;
    runCloudWrite(() =>
      firebaseRequest("PUT", `customSections/${toSafeDbKey(sec.key)}`, sec)
    );
  }

  function cloudDeleteCustomSection(secKey, removedItems = []) {
    if (!secKey) return;
    runCloudWrite(async () => {
      await firebaseRequest("DELETE", `customSections/${toSafeDbKey(secKey)}`);
      if (removedItems.length > 0) {
        const patchMap = Object.create(null);
        removedItems.forEach((item) => {
          if (item && item.id) {
            const k = toSafeDbKey(item.id);
            if (isSafeObjectKey(k)) patchMap[k] = null;
          }
        });
        await firebaseRequest("PATCH", "customItems", patchMap);
      }
    });
  }

  function cloudRestoreCustomSection(sec, restoredItems = []) {
    if (!sec || !sec.key) return;
    runCloudWrite(async () => {
      await firebaseRequest("PUT", `customSections/${toSafeDbKey(sec.key)}`, sec);
      if (restoredItems.length > 0) {
        const patchMap = Object.create(null);
        restoredItems.forEach((item) => {
          if (item && item.id) {
            const k = toSafeDbKey(item.id);
            if (isSafeObjectKey(k)) patchMap[k] = item;
          }
        });
        await firebaseRequest("PATCH", "customItems", patchMap);
      }
    });
  }

  function cloudSavePasswordCard(card) {
    if (isVaultEncrypted()) {
      syncEncryptedVaultToCloud();
      return;
    }
    if (!card || !card.id) return;
    const safeId = toSafeDbKey(card.id);
    runCloudWrite(async () => {
      await firebaseRequest("DELETE", `deletedPasswords/${safeId}`);
      await firebaseRequest("PUT", `passwords/${safeId}`, card);
    });
  }

  function cloudDeletePasswordCard(cardId) {
    if (isVaultEncrypted()) {
      syncEncryptedVaultToCloud();
      return;
    }
    if (!cardId) return;
    const safeId = toSafeDbKey(cardId);
    runCloudWrite(async () => {
      await firebaseRequest("PATCH", "deletedPasswords", { [safeId]: cardId });
      await firebaseRequest("DELETE", `passwords/${safeId}`);
    });
  }

  function cloudSaveStaticOverride(entry) {
    if (!entry || !entry.key) return;
    runCloudWrite(() =>
      firebaseRequest("PUT", `staticOverrides/${toSafeDbKey(entry.key)}`, entry)
    );
  }

  function cloudSetPinnedCard(pinId, isPinned) {
    if (!pinId) return;
    const safeId = toSafeDbKey(pinId);
    runCloudWrite(() =>
      isPinned
        ? firebaseRequest("PATCH", "pinnedCards", { [safeId]: pinId })
        : firebaseRequest("DELETE", `pinnedCards/${safeId}`)
    );
  }

  function cloudSaveNote(note, { keepalive = false } = {}) {
    if (!note || !note.id) return;
    lastLocalNoteMutationAt = Date.now();
    runCloudWrite(() =>
      firebaseRequest("PUT", `notes/${toSafeDbKey(note.id)}`, note, { keepalive })
    );
  }

  function cloudDeleteNote(noteId) {
    if (!noteId) return;
    lastLocalNoteMutationAt = Date.now();
    runCloudWrite(() =>
      firebaseRequest("DELETE", `notes/${toSafeDbKey(noteId)}`)
    );
  }

  /* ------------------------------------------------------------------------
     Theme & Cybersecurity Mode (Midnight Cyan & Carbon Gold)
     ------------------------------------------------------------------------ */
  const CYBER_MODE_STORAGE_KEY = "personal-links-cyber-mode-v3";
  const DEFAULT_CYBER_MODE = "midnight-cyan";
  const CYBER_MODES = {
    "midnight-cyan": {
      label: "MIDNIGHT CYAN",
      toastLabel: "Midnight Slate + Cyan",
      themeColor: "#38bdf8",
      trail: "rgba(56, 189, 248, 0.78)",
      ember: "rgba(0, 229, 255, 0.62)",
      head: "#e0f2fe",
      lightTrail: "rgba(2, 132, 199, 0.52)",
      lightEmber: "rgba(14, 165, 233, 0.45)",
      lightHead: "#0369a1",
    },
    "carbon-gold": {
      label: "CARBON GOLD",
      toastLabel: "Deep Carbon + Gold",
      themeColor: "#f5b041",
      trail: "rgba(245, 176, 65, 0.78)",
      ember: "rgba(245, 158, 11, 0.56)",
      head: "#fef3c7",
      lightTrail: "rgba(180, 83, 9, 0.5)",
      lightEmber: "rgba(217, 119, 6, 0.42)",
      lightHead: "#92400e",
    },
  };
  const CYBER_MODE_ORDER = Object.keys(CYBER_MODES);
  const themeColorMeta = document.getElementById("themeColorMeta");
  let activeCyberMode = DEFAULT_CYBER_MODE;

  root.setAttribute("data-theme", "dark");

  function applyCyberMode(modeKey, { announce = false, persist = true } = {}) {
    const nextMode = CYBER_MODES[modeKey] ? modeKey : DEFAULT_CYBER_MODE;
    activeCyberMode = nextMode;
    root.setAttribute("data-cyber-mode", nextMode);

    if (brandModeTag) {
      brandModeTag.textContent = CYBER_MODES[nextMode].label;
    }

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", CYBER_MODES[nextMode].themeColor);
    }

    modeButtons.forEach((btn) => {
      const active = btn.getAttribute("data-cyber-mode") === nextMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try {
        localStorage.setItem(CYBER_MODE_STORAGE_KEY, nextMode);
      } catch {
        // Ignore storage errors
      }
    }

    if (announce) {
      showToast(`Theme: ${CYBER_MODES[nextMode].toastLabel}`);
    }
  }

  localStorage.removeItem("personal-links-cyber-mode-v1");
  localStorage.removeItem("personal-links-cyber-mode-v2");
  let savedCyberMode = DEFAULT_CYBER_MODE;
  try {
    const storedMode = localStorage.getItem(CYBER_MODE_STORAGE_KEY);
    if (storedMode && CYBER_MODES[storedMode]) {
      savedCyberMode = storedMode;
    }
  } catch {
    // Ignore storage errors
  }
  applyCyberMode(savedCyberMode, { persist: false });

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const modeKey = btn.getAttribute("data-cyber-mode") || DEFAULT_CYBER_MODE;
      applyCyberMode(modeKey, { announce: true });
    });
  });

  function cycleCyberMode() {
    const currentIdx = CYBER_MODE_ORDER.indexOf(activeCyberMode);
    const nextMode = CYBER_MODE_ORDER[(currentIdx + 1) % CYBER_MODE_ORDER.length];
    applyCyberMode(nextMode, { announce: true });
  }

  /* ------------------------------------------------------------------------
     Live Clock
     ------------------------------------------------------------------------ */
  function updateClock() {
    if (!liveClock && !indiaClock) return;
    const now = new Date();
    const timeOptions = {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    };
    if (liveClock) {
      liveClock.textContent = now.toLocaleTimeString("en-US", timeOptions);
    }
    if (indiaClock) {
      indiaClock.textContent = now.toLocaleTimeString("en-US", {
        ...timeOptions,
        timeZone: "Asia/Kolkata",
      });
    }
  }

  updateClock();
  setInterval(() => {
    if (!document.hidden) updateClock();
  }, 1000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateClock();
  });

  /* ------------------------------------------------------------------------
     Toast & Clipboard
     ------------------------------------------------------------------------ */
  function showToast(message, onUndo = null) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    undoAction = typeof onUndo === "function" ? onUndo : null;
    if (toastUndoBtn) {
      toastUndoBtn.hidden = !undoAction;
    }
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(
      () => {
        toast.classList.remove("is-visible");
        undoAction = null;
        if (toastUndoBtn) toastUndoBtn.hidden = true;
      },
      undoAction ? 4200 : 2200
    );
  }

  toastUndoBtn?.addEventListener("click", () => {
    if (!undoAction) return;
    const fn = undoAction;
    undoAction = null;
    clearTimeout(toastTimer);
    toast?.classList.remove("is-visible");
    if (toastUndoBtn) toastUndoBtn.hidden = true;
    fn();
  });

  async function copyValue(text, label) {
    const rawStr = String(text ?? "");
    const trimmed = rawStr.trim();
    const isSingleHttpUrl = /^https?:\/\/\S+$/i.test(trimmed);
    const cleaned = isSingleHttpUrl ? cleanTrackingUrl(trimmed).url : rawStr;
    const wasCleaned = isSingleHttpUrl && cleaned !== trimmed;
    const copyLabel = wasCleaned ? `${label} (cleaned)` : label;
    try {
      await navigator.clipboard.writeText(cleaned);
      showToast(`${copyLabel} copied`);
    } catch {
      const helper = document.createElement("textarea");
      helper.value = cleaned;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      let ok = false;
      try {
        helper.select();
        ok = document.execCommand("copy");
      } finally {
        helper.remove();
      }
      showToast(ok ? `${copyLabel} copied` : `Could not copy ${copyLabel}`);
    }
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-label") || "Value";
      if (value) copyValue(value, label);
    });
  });

  /* ------------------------------------------------------------------------
     Spotlight Pointer Effect & Helpers
     ------------------------------------------------------------------------ */
  function attachSpotlight(card) {
    if (card.dataset.spotlightBound === "true") return;
    card.dataset.spotlightBound = "true";
    let rect = null;
    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    card.addEventListener("pointerenter", () => {
      rect = card.getBoundingClientRect();
    }, { passive: true });

    card.addEventListener("pointermove", (event) => {
      if (!rect) rect = card.getBoundingClientRect();
      lastX = event.clientX - rect.left;
      lastY = event.clientY - rect.top;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        card.style.setProperty("--mouse-x", `${lastX}px`);
        card.style.setProperty("--mouse-y", `${lastY}px`);
        rafId = 0;
      });
    }, { passive: true });

    card.addEventListener("pointerleave", () => {
      rect = null;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }, { passive: true });
  }

  function getInitials(name, fallback = "LK") {
    const words = name.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return fallback;
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  const TRACKING_QUERY_PARAMS = new Set([
    "fbclid",
    "gclid",
    "gclsrc",
    "dclid",
    "msclkid",
    "igsh",
    "igshid",
    "si",
    "ref_src",
    "ref_url",
    "mc_cid",
    "mc_eid",
    "trk",
    "trkinfo",
    "scid",
    "yclid",
    "_openstat",
    "mkt_tok",
    "s_kwcid",
    "spm",
  ]);

  function cleanTrackingUrl(rawUrl) {
    const trimmed = String(rawUrl || "").trim();
    if (!trimmed) return { url: "", removedCount: 0 };
    const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      const parsed = new URL(withScheme);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return { url: trimmed, removedCount: 0 };
      }
      const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
      const keysToDelete = [];
      parsed.searchParams.forEach((_, key) => {
        const lowerKey = key.toLowerCase();
        if (
          lowerKey.startsWith("utm_") ||
          TRACKING_QUERY_PARAMS.has(lowerKey) ||
          ((host === "linkedin.com" || host.endsWith(".linkedin.com")) &&
            lowerKey === "originalsubdomain")
        ) {
          keysToDelete.push(key);
        }
      });
      const uniqueKeys = Array.from(new Set(keysToDelete));
      uniqueKeys.forEach((key) => parsed.searchParams.delete(key));
      return { url: parsed.href, removedCount: uniqueKeys.length };
    } catch {
      return { url: trimmed, removedCount: 0 };
    }
  }

  function normalizeUrl(rawUrl) {
    const trimmed = String(rawUrl || "").trim();
    if (!trimmed) return null;
    const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      const parsed = new URL(withScheme);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
      return cleanTrackingUrl(parsed.href).url;
    } catch {
      return null;
    }
  }

  /* ------------------------------------------------------------------------
     SVG Icon Helpers
     ------------------------------------------------------------------------ */
  function createSvgIcon(type) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.9");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    if (type === "copy") {
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("width", "14");
      rect.setAttribute("height", "14");
      rect.setAttribute("x", "8");
      rect.setAttribute("y", "8");
      rect.setAttribute("rx", "2");
      rect.setAttribute("ry", "2");
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2");
      svg.append(rect, path);
    } else if (type === "edit") {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z");
      svg.append(path);
    } else if (type === "eye") {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z");
      const circle = document.createElementNS(ns, "circle");
      circle.setAttribute("cx", "12");
      circle.setAttribute("cy", "12");
      circle.setAttribute("r", "3");
      svg.append(path, circle);
    } else if (type === "eye-off") {
      const p1 = document.createElementNS(ns, "path");
      p1.setAttribute("d", "M9.88 9.88a3 3 0 1 0 4.24 4.24");
      const p2 = document.createElementNS(ns, "path");
      p2.setAttribute("d", "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68");
      const p3 = document.createElementNS(ns, "path");
      p3.setAttribute("d", "M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61");
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", "2");
      line.setAttribute("x2", "22");
      line.setAttribute("y1", "2");
      line.setAttribute("y2", "22");
      svg.append(p1, p2, p3, line);
    } else if (type === "trash") {
      const p1 = document.createElementNS(ns, "path");
      p1.setAttribute("d", "M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2");
      svg.append(p1);
    } else if (type === "arrow-up-right") {
      const p1 = document.createElementNS(ns, "path");
      p1.setAttribute("d", "M7 17 17 7M7 7h10v10");
      svg.append(p1);
    } else if (type === "plus") {
      const p1 = document.createElementNS(ns, "path");
      p1.setAttribute("d", "M12 5v14M5 12h14");
      svg.append(p1);
    } else if (type === "star") {
      const poly = document.createElementNS(ns, "polygon");
      poly.setAttribute(
        "points",
        "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      );
      svg.append(poly);
    } else if (type === "check") {
      const poly = document.createElementNS(ns, "polyline");
      poly.setAttribute("points", "20 6 9 17 4 12");
      svg.append(poly);
    } else if (type === "qr") {
      const r1 = document.createElementNS(ns, "rect");
      r1.setAttribute("width", "6");
      r1.setAttribute("height", "6");
      r1.setAttribute("x", "3");
      r1.setAttribute("y", "3");
      r1.setAttribute("rx", "1");
      const r2 = document.createElementNS(ns, "rect");
      r2.setAttribute("width", "6");
      r2.setAttribute("height", "6");
      r2.setAttribute("x", "15");
      r2.setAttribute("y", "3");
      r2.setAttribute("rx", "1");
      const r3 = document.createElementNS(ns, "rect");
      r3.setAttribute("width", "6");
      r3.setAttribute("height", "6");
      r3.setAttribute("x", "3");
      r3.setAttribute("y", "15");
      r3.setAttribute("rx", "1");
      const p1 = document.createElementNS(ns, "path");
      p1.setAttribute("d", "M15 15h2v2h-2zM19 15h2v2h-2zM15 19h2v2h-2zM19 19h2v2h-2zM17 17h2v2h-2z");
      svg.append(r1, r2, r3, p1);
    } else if (type === "share") {
      const c1 = document.createElementNS(ns, "circle");
      c1.setAttribute("cx", "18");
      c1.setAttribute("cy", "5");
      c1.setAttribute("r", "3");
      const c2 = document.createElementNS(ns, "circle");
      c2.setAttribute("cx", "6");
      c2.setAttribute("cy", "12");
      c2.setAttribute("r", "3");
      const c3 = document.createElementNS(ns, "circle");
      c3.setAttribute("cx", "18");
      c3.setAttribute("cy", "19");
      c3.setAttribute("r", "3");
      const l1 = document.createElementNS(ns, "line");
      l1.setAttribute("x1", "8.59");
      l1.setAttribute("y1", "13.51");
      l1.setAttribute("x2", "15.42");
      l1.setAttribute("y2", "17.49");
      const l2 = document.createElementNS(ns, "line");
      l2.setAttribute("x1", "15.41");
      l2.setAttribute("y1", "6.51");
      l2.setAttribute("x2", "8.59");
      l2.setAttribute("y2", "10.49");
      svg.append(c1, c2, c3, l1, l2);
    } else if (type === "search") {
      const circle = document.createElementNS(ns, "circle");
      circle.setAttribute("cx", "11");
      circle.setAttribute("cy", "11");
      circle.setAttribute("r", "7");
      const line = document.createElementNS(ns, "path");
      line.setAttribute("d", "m20 20-3.5-3.5");
      svg.append(circle, line);
    }

    return svg;
  }

  /* ------------------------------------------------------------------------
     QR Code Share Modal
     ------------------------------------------------------------------------ */
  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function isInFinderPattern(row, col, count) {
    const inTopLeft = row < 7 && col < 7;
    const inTopRight = row < 7 && col >= count - 7;
    const inBottomLeft = row >= count - 7 && col < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  }

  function drawFinderEye(ctx, startX, startY, cellSize, outerColor, innerColor) {
    const outerSize = cellSize * 7;
    const midSize = cellSize * 5;
    const innerSize = cellSize * 3;

    ctx.fillStyle = outerColor;
    drawRoundedRectPath(ctx, startX, startY, outerSize, outerSize, cellSize * 1.8);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    drawRoundedRectPath(
      ctx,
      startX + cellSize,
      startY + cellSize,
      midSize,
      midSize,
      cellSize * 1.15
    );
    ctx.fill();

    ctx.fillStyle = innerColor;
    drawRoundedRectPath(
      ctx,
      startX + cellSize * 2,
      startY + cellSize * 2,
      innerSize,
      innerSize,
      cellSize * 0.85
    );
    ctx.fill();
  }

  /* ------------------------------------------------------------------------
     Cloud Logos Loader (Firebase Realtime Database + IndexedDB Cache)
     ------------------------------------------------------------------------ */
  const CLOUD_LOGOS_DB_NAME = "personal-links-logos-db";
  const CLOUD_LOGOS_STORE = "meta";
  const CLOUD_LOGOS_CACHE_KEY = "pack";
  const CLOUD_SITE_LOGOS_CACHE_KEY = "sitesPack";
  const CLOUD_SITE_LOGO_MAX_BYTES = 96 * 1024;
  const cloudLogosMap = new Map();
  const cloudSiteLogosMap = new Map();
  const cloudSiteLogosInFlight = new Set();
  let cloudSiteLogosVersion = "";
  let cloudLogosSettled = false;
  let cloudSiteLogosSettled = false;
  let cloudLogosFetchPromise = null;
  const pendingCloudLogoCallbacks = [];
  const pendingCloudSiteLogoCallbacks = [];

  function isLocalLogoPath(value) {
    return typeof value === "string" && value.startsWith("logos/");
  }

  function dbKeyToLogoPath(dbKey) {
    const fileName = String(dbKey || "").replace(/_([^_]+)$/, ".$1");
    return `logos/${fileName}`;
  }

  function toSiteLogoHostKey(hostname) {
    const lower = String(hostname || "").toLowerCase().replace(/^www\./, "").trim();
    if (!lower) return "";
    return `host_${lower.replace(/[^a-z0-9-]/g, "_")}`;
  }

  function toCustomLogoUrlKey(url) {
    const input = String(url || "").trim();
    if (!input) return "";
    let hash = 2166136261;
    for (let i = 0; i < input.length; i += 1) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return `url_${(hash >>> 0).toString(16)}`;
  }

  function resolveCloudLogoDataUrl(logoPath) {
    if (!isLocalLogoPath(logoPath)) return logoPath || "";
    return cloudLogosMap.get(logoPath) || "";
  }

  function resolveCloudSiteLogoForHost(hostname) {
    const key = toSiteLogoHostKey(hostname);
    return key ? cloudSiteLogosMap.get(key) || "" : "";
  }

  function resolveCloudSiteLogoForUrl(url) {
    const key = toCustomLogoUrlKey(url);
    return key ? cloudSiteLogosMap.get(key) || "" : "";
  }

  function flushCloudLogoCallbacks() {
    while (pendingCloudLogoCallbacks.length > 0) {
      const cb = pendingCloudLogoCallbacks.shift();
      try {
        cb();
      } catch {
        // ignore individual callback errors
      }
    }
  }

  function flushCloudSiteLogoCallbacks() {
    while (pendingCloudSiteLogoCallbacks.length > 0) {
      const cb = pendingCloudSiteLogoCallbacks.shift();
      try {
        cb();
      } catch {
        // ignore individual callback errors
      }
    }
  }

  function whenCloudLogosReady(cb) {
    if (typeof cb !== "function") return;
    if (cloudLogosSettled) {
      cb();
      return;
    }
    pendingCloudLogoCallbacks.push(cb);
  }

  function whenCloudSiteLogosReady(cb) {
    if (typeof cb !== "function") return;
    if (cloudSiteLogosSettled) {
      cb();
      return;
    }
    pendingCloudSiteLogoCallbacks.push(cb);
  }

  function openCloudLogosDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(CLOUD_LOGOS_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(CLOUD_LOGOS_STORE)) {
          db.createObjectStore(CLOUD_LOGOS_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("IndexedDB open failed"));
    });
  }

  async function readCachedLogosEntry(cacheKey) {
    try {
      const db = await openCloudLogosDb();
      return await new Promise((resolve) => {
        const tx = db.transaction(CLOUD_LOGOS_STORE, "readonly");
        const req = tx.objectStore(CLOUD_LOGOS_STORE).get(cacheKey);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch {
      return null;
    }
  }

  async function writeCachedLogosEntry(cacheKey, pack) {
    try {
      const db = await openCloudLogosDb();
      await new Promise((resolve) => {
        const tx = db.transaction(CLOUD_LOGOS_STORE, "readwrite");
        tx.objectStore(CLOUD_LOGOS_STORE).put(pack, cacheKey);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // ignore cache write errors (e.g. private browsing)
    }
  }

  function applyCloudLogoPack(filesObj) {
    if (!filesObj || typeof filesObj !== "object") return 0;
    let count = 0;
    cloudLogosMap.clear();
    Object.entries(filesObj).forEach(([key, dataUrl]) => {
      if (typeof dataUrl === "string" && dataUrl.startsWith("data:image/")) {
        cloudLogosMap.set(dbKeyToLogoPath(key), dataUrl);
        count += 1;
      }
    });
    return count;
  }

  function applyCloudSiteLogosPack(sitesObj) {
    if (!sitesObj || typeof sitesObj !== "object") return 0;
    let count = 0;
    cloudSiteLogosMap.clear();
    Object.entries(sitesObj).forEach(([key, dataUrl]) => {
      if (typeof dataUrl === "string" && dataUrl.startsWith("data:image/")) {
        cloudSiteLogosMap.set(key, dataUrl);
        count += 1;
      }
    });
    return count;
  }

  function serializeCloudSiteLogos() {
    const out = {};
    cloudSiteLogosMap.forEach((val, key) => {
      out[key] = val;
    });
    return out;
  }

  function applyCloudLogosToDom() {
    document.querySelectorAll("img[data-cloud-logo]").forEach((img) => {
      const dataUrl = resolveCloudLogoDataUrl(img.dataset.cloudLogo || "");
      if (dataUrl && img.getAttribute("src") !== dataUrl) {
        img.src = dataUrl;
      }
    });
    document.querySelectorAll("link[data-cloud-icon]").forEach((link) => {
      const dataUrl = resolveCloudLogoDataUrl(link.dataset.cloudIcon || "");
      if (dataUrl && link.getAttribute("href") !== dataUrl) {
        link.setAttribute("href", dataUrl);
      }
    });
  }

  function hydrateCloudLogos({ forceCheck = false } = {}) {
    if (cloudLogosFetchPromise && !forceCheck) return cloudLogosFetchPromise;

    cloudLogosFetchPromise = (async () => {
      let cachedVersion = "";
      let hasCachedPack = false;
      let hasCachedSites = false;

      try {
        const [cachedPack, cachedSites] = await Promise.all([
          readCachedLogosEntry(CLOUD_LOGOS_CACHE_KEY),
          readCachedLogosEntry(CLOUD_SITE_LOGOS_CACHE_KEY),
        ]);
        if (cachedPack && cachedPack.files && applyCloudLogoPack(cachedPack.files) > 0) {
          hasCachedPack = true;
          cachedVersion = String(cachedPack.version || "");
          applyCloudLogosToDom();
        }
        if (cachedSites && cachedSites.sites && typeof cachedSites.sites === "object") {
          applyCloudSiteLogosPack(cachedSites.sites);
          cloudSiteLogosVersion = String(cachedSites.version || "");
          hasCachedSites = true;
        }
        if (hasCachedPack) {
          // Cached bundled logos are immediately usable
          cloudLogosSettled = true;
          flushCloudLogoCallbacks();
        }
        if (hasCachedSites) {
          cloudSiteLogosSettled = true;
          flushCloudSiteLogoCallbacks();
        }
      } catch {
        // continue to network fetch
      }

      const { dbUrl, logosPath } = getSyncConfig();
      if (dbUrl && navigator.onLine) {
        const base = `${dbUrl}/${logosPath}`;

        const syncBundledPack = (async () => {
          try {
            let needsDownload = !hasCachedPack;
            let targetVersion = cachedVersion;
            if (!needsDownload) {
              const verRes = await fetch(`${base}/version.json`);
              if (verRes.ok) {
                const remoteVersion = await verRes.json();
                const verStr = remoteVersion == null ? "" : String(remoteVersion);
                if (verStr && verStr !== cachedVersion) {
                  needsDownload = true;
                  targetVersion = verStr;
                }
              }
            }
            if (needsDownload) {
              const filesRes = await fetch(`${base}/files.json`);
              if (filesRes.ok) {
                const files = await filesRes.json();
                if (files && applyCloudLogoPack(files) > 0) {
                  let version = targetVersion || String(Date.now());
                  if (!targetVersion) {
                    try {
                      const verRes = await fetch(`${base}/version.json`);
                      if (verRes.ok) {
                        const remoteVersion = await verRes.json();
                        if (remoteVersion != null) version = String(remoteVersion);
                      }
                    } catch {
                      // keep fallback timestamp version
                    }
                  }
                  await writeCachedLogosEntry(CLOUD_LOGOS_CACHE_KEY, { version, files });
                  applyCloudLogosToDom();
                }
              }
            }
          } catch {
            // keep cached logos or fall back to external favicons/initials
          } finally {
            cloudLogosSettled = true;
            flushCloudLogoCallbacks();
            if (cloudLogosMap.size > 0) {
              applyCloudLogosToDom();
            }
          }
        })();

        const syncSitesPack = (async () => {
          try {
            const siteVerRes = await fetch(`${base}/sitesVersion.json`);
            if (siteVerRes.ok) {
              const remoteSiteVer = await siteVerRes.json();
              const remoteVerStr = remoteSiteVer == null ? "" : String(remoteSiteVer);
              if (remoteVerStr && remoteVerStr !== cloudSiteLogosVersion) {
                const sitesRes = await fetch(`${base}/sites.json`);
                if (sitesRes.ok) {
                  const sites = await sitesRes.json();
                  if (sites && typeof sites === "object") {
                    applyCloudSiteLogosPack(sites);
                    cloudSiteLogosVersion = remoteVerStr;
                    await writeCachedLogosEntry(CLOUD_SITE_LOGOS_CACHE_KEY, {
                      version: remoteVerStr,
                      sites,
                    });
                  }
                }
              }
            }
          } catch {
            // ignore if sites node does not exist yet or offline
          } finally {
            cloudSiteLogosSettled = true;
            flushCloudSiteLogoCallbacks();
          }
        })();

        await Promise.allSettled([syncBundledPack, syncSitesPack]);
      } else {
        cloudLogosSettled = true;
        cloudSiteLogosSettled = true;
        flushCloudLogoCallbacks();
        flushCloudSiteLogoCallbacks();
      }
    })();

    return cloudLogosFetchPromise;
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(reader.error || new Error("FileReader failed"));
      reader.readAsDataURL(blob);
    });
  }

  function loadImageFromObjectUrl(objectUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Image decode failed"));
      img.src = objectUrl;
    });
  }

  async function fetchImageBlobAsCompactDataUrl(url, maxSize = 128) {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 6000) : null;
    try {
      const res = await fetch(url, {
        mode: "cors",
        ...(controller ? { signal: controller.signal } : {}),
      });
      if (!res.ok) return "";
      const blob = await res.blob();
      if (!blob || blob.size < 100) return "";
      const type = (blob.type || "").toLowerCase();
      if (type && !type.startsWith("image/")) return "";

      if (type.includes("svg")) {
        if (blob.size > 64 * 1024) return "";
        const dataUrl = await blobToDataUrl(blob);
        return dataUrl.startsWith("data:image/") ? dataUrl : "";
      }

      const rawDataUrl = await blobToDataUrl(blob);
      const objectUrl = URL.createObjectURL(blob);
      try {
        const img = await loadImageFromObjectUrl(objectUrl);
        const w = img.naturalWidth || 0;
        const h = img.naturalHeight || 0;
        if (!w || !h) return "";

        if (w <= maxSize && h <= maxSize && blob.size <= CLOUD_SITE_LOGO_MAX_BYTES) {
          return rawDataUrl.startsWith("data:image/") ? rawDataUrl : "";
        }

        const scale = Math.min(1, maxSize / Math.max(w, h));
        const targetW = Math.max(1, Math.round(w * scale));
        const targetH = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (!ctx) return "";
        ctx.drawImage(img, 0, 0, targetW, targetH);

        let compact = "";
        try {
          compact = canvas.toDataURL("image/webp", 0.88);
        } catch {
          compact = "";
        }
        if (!compact || !compact.startsWith("data:image/webp")) {
          compact = canvas.toDataURL("image/png");
        }
        if (compact.length > CLOUD_SITE_LOGO_MAX_BYTES * 1.4) return "";
        return compact;
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    } catch {
      return "";
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function saveCloudSiteLogoDataUrl(siteKey, dataUrl) {
    if (!siteKey || typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) {
      return false;
    }
    const nextVersion = String(Date.now());
    cloudSiteLogosMap.set(siteKey, dataUrl);
    cloudSiteLogosVersion = nextVersion;
    await writeCachedLogosEntry(CLOUD_SITE_LOGOS_CACHE_KEY, {
      version: nextVersion,
      sites: serializeCloudSiteLogos(),
    });

    const { dbUrl, logosPath } = getSyncConfig();
    if (!dbUrl || !navigator.onLine) return false;
    const base = `${dbUrl}/${logosPath}`;
    try {
      const putRes = await fetch(`${base}/sites/${encodeURIComponent(siteKey)}.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataUrl),
      });
      if (!putRes.ok) return false;
      await fetch(`${base}/sitesVersion.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextVersion),
      });
      return true;
    } catch {
      return false;
    }
  }

  async function ensureCloudLogoForLink(rawUrl, logoConfig = null) {
    const { dbUrl } = getSyncConfig();
    if (!dbUrl || !navigator.onLine) return;

    const normalized = logoConfig ? normalizeLogoConfig(logoConfig) : null;
    if (normalized?.type === "color" || normalized?.type === "emoji") return;

    if (normalized?.type === "url") {
      const urlKey = toCustomLogoUrlKey(normalized.value);
      if (!urlKey || cloudSiteLogosMap.has(urlKey) || cloudSiteLogosInFlight.has(urlKey)) return;
      cloudSiteLogosInFlight.add(urlKey);
      try {
        const dataUrl = await fetchImageBlobAsCompactDataUrl(normalized.value, 128);
        if (dataUrl) {
          await saveCloudSiteLogoDataUrl(urlKey, dataUrl);
        }
      } finally {
        cloudSiteLogosInFlight.delete(urlKey);
      }
      return;
    }

    const hostname = extractValidHostname(rawUrl);
    if (!hostname) return;
    const candidates = getSiteLogoCandidates(hostname);
    // Already covered by one of the 36 bundled cloud logos
    if (candidates[0] && isLocalLogoPath(candidates[0])) return;

    const hostKey = toSiteLogoHostKey(hostname);
    if (!hostKey || cloudSiteLogosMap.has(hostKey) || cloudSiteLogosInFlight.has(hostKey)) return;
    cloudSiteLogosInFlight.add(hostKey);
    try {
      const lower = hostname.toLowerCase().replace(/^www\./, "");
      const corsCandidates = [
        `https://icon.horse/icon/${encodeURIComponent(lower)}`,
        `https://${hostname}/favicon.ico`,
      ];
      for (const candidateUrl of corsCandidates) {
        const dataUrl = await fetchImageBlobAsCompactDataUrl(candidateUrl, 128);
        if (dataUrl) {
          await saveCloudSiteLogoDataUrl(hostKey, dataUrl);
          return;
        }
      }
    } finally {
      cloudSiteLogosInFlight.delete(hostKey);
    }
  }

  function getExternalFaviconCandidates(hostname) {
    if (!hostname) return [];
    const lower = hostname.toLowerCase().replace(/^www\./, "");
    return [
      `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=128`,
      `https://icons.duckduckgo.com/ip3/${encodeURIComponent(lower)}.ico`,
      `https://${hostname}/favicon.ico`,
    ];
  }

  function getSiteLogoCandidates(hostname) {
    if (!hostname) return [];
    const lower = hostname.toLowerCase().replace(/^www\./, "");
    if (
      lower === "saurashtrauniversity.ac.in" ||
      lower.endsWith(".saurashtrauniversity.ac.in")
    ) {
      return ["logos/su.png"];
    }
    if (lower === "linkedin.com" || lower.endsWith(".linkedin.com")) {
      return ["logos/linkedin.png"];
    }
    const localLogos = {
      "github1s.com": "logos/github1s.svg",
      "gitdiagram.com": "logos/gitdiagram.svg",
      "gitingest.com": "logos/gitingest.svg",
      "deepwiki.com": "logos/deepwiki.png",
      "gitreverse.com": "logos/gitreverse.png",
      "github.com": "logos/github.svg",
      "netacad.com": "logos/netacad.png",
      "jiopc.embibe.com": "logos/jiopc-embibe.ico",
      "instagram.com": "logos/instagram.webp",
      "facebook.com": "logos/facebook.png",
      "aistudio.google.com": "logos/ai-studio.png",
      "stitch.google.com": "logos/stitch.png",
      "developers.google.com": "logos/google-new.svg",
      "google.com": "logos/google-new.svg",
      "labs.google.com": "logos/labs-google.png",
      "anubhav.trai.gov.in": "logos/trai-myspeed.png",
      "trai.gov.in": "logos/trai-myspeed.png",
      "airsuvidha.civilaviation.gov.in": "logos/air-suvidha.png",
      "digiyatrafoundation.com": "logos/digi-yatra.ico",
      "ftittp.mha.gov.in": "logos/fti-ttp.png",
      "motionsites.ai": "logos/motionsites.png",
      "arena.ai": "logos/arena-ai.png",
      "rabex.in": "logos/rabex.png",
      "quickref.me": "logos/quickref.png",
      "designprompts.dev": "logos/designprompts.svg",
      "thugtv.st": "logos/thugtv.png",
      "mkvbase.site": "logos/mkvbase.png",
      "kartoons.to": "logos/kartoons.png",
      "mindblown.ai": "logos/mindblown-ai.png",
      "linkedin.com": "logos/linkedin.png",
    };
    if (localLogos[lower]) {
      return [localLogos[lower]];
    }
    return [
      `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=128`,
      `https://icons.duckduckgo.com/ip3/${encodeURIComponent(lower)}.ico`,
      `https://${hostname}/favicon.ico`,
    ];
  }

  function getSiteLogoUrl(hostname) {
    return getSiteLogoCandidates(hostname)[0] || "";
  }

  function syncLogoFitClass(container, img) {
    if (!container || !img) return;
    const w = img.naturalWidth || 0;
    const h = img.naturalHeight || 0;
    if (!w || !h) return;
    const ratio = Math.max(w / h, h / w);
    container.classList.toggle("is-logo-wide", ratio > 1.25);
  }

  function applyAutoSiteLogo(img, hostname, { onLoaded, onExhausted } = {}) {
    const candidates = getSiteLogoCandidates(hostname);
    if (!img || candidates.length === 0) {
      onExhausted?.();
      return;
    }

    const startCandidateList = (list, { checkConnected = true } = {}) => {
      if (checkConnected && !img.isConnected) return;
      if (!list || list.length === 0) {
        onExhausted?.();
        return;
      }
      let idx = 0;
      const tryNext = (skipConnectedCheck = false) => {
        if (!skipConnectedCheck && !img.isConnected) return;
        if (idx >= list.length) {
          onExhausted?.();
          return;
        }
        const nextSrc = list[idx];
        if (nextSrc && nextSrc.startsWith("data:")) {
          img.loading = "eager";
        }
        img.src = nextSrc;
        idx += 1;
      };

      img.addEventListener("load", () => {
        if (!img.isConnected) return;
        if (img.naturalWidth > 0) {
          syncLogoFitClass(img.parentElement, img);
          onLoaded?.();
        } else {
          tryNext();
        }
      });

      img.addEventListener("error", () => {
        if (!img.isConnected) return;
        tryNext();
      });
      tryNext(!checkConnected);
    };

    if (isLocalLogoPath(candidates[0])) {
      const localKey = candidates[0];
      const immediate = resolveCloudLogoDataUrl(localKey);
      if (immediate) {
        startCandidateList([immediate, ...getExternalFaviconCandidates(hostname)], { checkConnected: false });
        return;
      }
      whenCloudLogosReady(() => {
        const resolved = resolveCloudLogoDataUrl(localKey);
        const list = resolved
          ? [resolved, ...getExternalFaviconCandidates(hostname)]
          : getExternalFaviconCandidates(hostname);
        startCandidateList(list);
      });
      return;
    }

    const buildDynamicList = () => {
      const cachedSite = resolveCloudSiteLogoForHost(hostname);
      return cachedSite ? [cachedSite, ...candidates] : candidates;
    };

    const immediateSite = resolveCloudSiteLogoForHost(hostname);
    if (immediateSite) {
      startCandidateList([immediateSite, ...candidates], { checkConnected: false });
      return;
    }

    if (!cloudSiteLogosSettled) {
      whenCloudSiteLogosReady(() => {
        startCandidateList(buildDynamicList());
      });
      return;
    }

    startCandidateList(candidates, { checkConnected: false });
  }

  function extractValidHostname(rawUrl) {
    const normalized = normalizeUrl(rawUrl || "");
    if (!normalized) return "";
    try {
      const parsed = new URL(normalized);
      const host = parsed.hostname.toLowerCase();
      if (!host || (!host.includes(".") && host !== "localhost")) return "";
      return parsed.hostname;
    } catch {
      return "";
    }
  }

  function suggestTitleFromUrl(rawUrl) {
    const normalized = normalizeUrl(rawUrl || "");
    if (!normalized) return "";
    try {
      const parsed = new URL(normalized);
      const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
      if (!host || (!host.includes(".") && host !== "localhost")) return "";

      if (host === "linkedin.com" || host.endsWith(".linkedin.com")) {
        const match = parsed.pathname.match(/^\/in\/([^/?#]+)/i);
        if (match && match[1]) {
          return decodeURIComponent(match[1])
            .replace(/[-_]+/g, " ")
            .replace(/\b\w/g, (ch) => ch.toUpperCase())
            .trim();
        }
      }

      const knownTitles = {
        "github.com": "GitHub",
        "chatgpt.com": "ChatGPT",
        "youtube.com": "YouTube",
        "youtu.be": "YouTube",
        "google.com": "Google",
        "aistudio.google.com": "Google AI Studio",
        "linkedin.com": "LinkedIn",
        "instagram.com": "Instagram",
        "facebook.com": "Facebook",
      };
      if (knownTitles[host]) return knownTitles[host];

      const parts = host.split(".");
      const core = parts.length >= 3 && parts[parts.length - 1].length <= 3 && parts[parts.length - 2].length <= 3
        ? parts[parts.length - 3]
        : parts.length >= 2
          ? parts[parts.length - 2]
          : parts[0];
      if (!core) return "";
      return core.charAt(0).toUpperCase() + core.slice(1);
    } catch {
      return "";
    }
  }

  function getQrMonogram(title) {
    const words = String(title || "LK")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (words.length >= 2) {
      return `${words[0][0]}${words[1][0]}`.toUpperCase();
    }
    return (words[0] || "LK").slice(0, 2).toUpperCase();
  }

  function isInsideCenterBadge(row, col, count, halfSpan) {
    const center = Math.floor(count / 2);
    return Math.abs(row - center) <= halfSpan && Math.abs(col - center) <= halfSpan;
  }

  function openQrModal(title, rawUrl, logoConfig = null) {
    if (!qrModal || !qrFrame || !rawUrl) return;
    const url = cleanTrackingUrl(rawUrl).url || rawUrl;
    const cleanTitle = title || "Link";
    const monogram = getQrMonogram(cleanTitle);
    let hostname = "";
    let protocolLabel = "LINK";
    try {
      const parsed = new URL(url);
      hostname = parsed.hostname.replace(/^www\./, "");
      protocolLabel = parsed.protocol.replace(":", "").toUpperCase() || "LINK";
    } catch {
      hostname = "";
    }

    activeQrData = { title: cleanTitle, url, hostname, monogram };
    if (qrModalTitle) qrModalTitle.textContent = cleanTitle;
    if (qrUrlText) {
      qrUrlText.textContent = url;
    } else if (qrUrlPreview) {
      qrUrlPreview.textContent = url;
    }
    if (qrUrlProtocol) {
      qrUrlProtocol.textContent = protocolLabel;
    }
    if (qrDomainPill && qrDomainText) {
      if (hostname) {
        qrDomainText.textContent = hostname;
        qrDomainPill.hidden = false;
      } else {
        qrDomainPill.hidden = true;
      }
    }

    if (qrHeaderAvatar) {
      qrHeaderAvatar.className = "avatar avatar--university qr-header-avatar";
      qrHeaderAvatar.innerHTML = "";
      const initialsSpan = document.createElement("span");
      initialsSpan.className = "avatar-initials";
      initialsSpan.textContent = monogram;
      qrHeaderAvatar.append(initialsSpan);
      applyLogoConfigToAvatar(qrHeaderAvatar, url, logoConfig, {
        fallbackClass: "avatar--university",
        initials: monogram,
      });
    }

    qrFrame.innerHTML = "";

    let renderedCanvas = false;
    if (typeof window.qrcode === "function") {
      try {
        const qr = window.qrcode(0, "H");
        qr.addData(url);
        qr.make();
        const count = qr.getModuleCount();
        const scale = 2; // 2x retina crispness
        const size = 216 * scale;
        const margin = 14 * scale;
        const cellSize = Math.floor((size - margin * 2) / count);
        const actualSize = cellSize * count + margin * 2;
        const badgeHalfModules = count >= 29 ? 3 : 2;

        const canvas = document.createElement("canvas");
        canvas.width = actualSize;
        canvas.height = actualSize;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const styles = getComputedStyle(document.documentElement);
          const accentColor = styles.getPropertyValue("--accent").trim() || "#e11d48";

          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, actualSize, actualSize);

          const grad = ctx.createLinearGradient(0, 0, actualSize, actualSize);
          grad.addColorStop(0, "#070b14");
          grad.addColorStop(0.55, "#111827");
          grad.addColorStop(1, "#1e162b");

          const dotSize = cellSize * 0.86;
          const dotOffset = (cellSize - dotSize) / 2;
          const dotRadius = dotSize * 0.36;

          ctx.fillStyle = grad;
          for (let row = 0; row < count; row += 1) {
            for (let col = 0; col < count; col += 1) {
              if (isInFinderPattern(row, col, count)) continue;
              if (isInsideCenterBadge(row, col, count, badgeHalfModules)) continue;
              if (qr.isDark(row, col)) {
                drawRoundedRectPath(
                  ctx,
                  margin + col * cellSize + dotOffset,
                  margin + row * cellSize + dotOffset,
                  dotSize,
                  dotSize,
                  dotRadius
                );
                ctx.fill();
              }
            }
          }

          const eyeCoords = [
            [margin, margin],
            [margin + (count - 7) * cellSize, margin],
            [margin, margin + (count - 7) * cellSize],
          ];
          eyeCoords.forEach(([ex, ey]) => {
            drawFinderEye(ctx, ex, ey, cellSize, "#070b14", accentColor);
          });

          // Draw sleek center emblem inside the high-error-correction safe zone
          const centerIndex = Math.floor(count / 2);
          const centerPx = margin + (centerIndex + 0.5) * cellSize;
          const haloSize = (badgeHalfModules * 2 + 1) * cellSize;
          const badgeSize = haloSize - cellSize * 1.1;

          ctx.fillStyle = "#ffffff";
          drawRoundedRectPath(
            ctx,
            centerPx - haloSize / 2,
            centerPx - haloSize / 2,
            haloSize,
            haloSize,
            haloSize * 0.28
          );
          ctx.fill();

          ctx.fillStyle = accentColor;
          drawRoundedRectPath(
            ctx,
            centerPx - badgeSize / 2,
            centerPx - badgeSize / 2,
            badgeSize,
            badgeSize,
            badgeSize * 0.28
          );
          ctx.fill();

          ctx.fillStyle = "#ffffff";
          ctx.font = `700 ${Math.round(badgeSize * 0.44)}px "JetBrains Mono", monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(monogram, centerPx, centerPx + 1);

          qrFrame.append(canvas);
          renderedCanvas = true;
        }
      } catch {
        renderedCanvas = false;
      }
    }

    if (!renderedCanvas) {
      const msg = document.createElement("p");
      msg.className = "qr-offline-msg";
      msg.textContent = "QR library unavailable offline. Copy the link below instead.";
      msg.style.padding = "20px";
      msg.style.textAlign = "center";
      msg.style.fontSize = "0.85rem";
      msg.style.color = "#4a5264";
      qrFrame.append(msg);
    }

    if (qrStage) {
      qrStage.style.transform = "";
    }
    qrModal.hidden = false;
  }

  function closeQrModal() {
    if (!qrModal) return;
    qrModal.hidden = true;
    activeQrData = null;
  }

  function getCardLogoConfig(card) {
    if (!card) return null;
    if (card.dataset.staticCard === "true" && card.dataset.cardKey) {
      return staticOverridesData[card.dataset.cardKey]?.logo || null;
    }
    if (card.dataset.customItem === "true" && card.dataset.itemId) {
      return customItemsData.find((it) => it.id === card.dataset.itemId)?.logo || null;
    }
    const pinBtn = card.querySelector('[data-action="pin-card"]');
    const pinId = pinBtn?.dataset?.pinId || "";
    if (pinId) {
      if (staticCardRegistry.has(pinId)) return staticOverridesData[pinId]?.logo || null;
      return customItemsData.find((it) => it.id === pinId)?.logo || null;
    }
    return null;
  }

  function openShareModal(title, rawUrl) {
    if (!shareModal || !rawUrl) return;
    const { url, removedCount } = cleanTrackingUrl(rawUrl);
    const cleanUrl = url || rawUrl;
    const cleanTitle = String(title || "Link").trim();
    activeShareData = { title: cleanTitle, url: cleanUrl };

    if (shareModalTitle) shareModalTitle.textContent = `Share ${cleanTitle}`;
    if (shareUrlText) shareUrlText.textContent = cleanUrl;
    if (shareNativeBtn) {
      shareNativeBtn.hidden = typeof navigator.share !== "function";
    }
    if (shareTrackingHint) {
      shareTrackingHint.textContent =
        removedCount > 0
          ? `Removed ${removedCount} tracking ${removedCount === 1 ? "param" : "params"} automatically`
          : "Clean URL ready to share";
    }
    shareModal.hidden = false;
  }

  function closeShareModal() {
    if (!shareModal) return;
    shareModal.hidden = true;
    activeShareData = null;
  }

  function attachShareButtonToCard(card) {
    const footer = card.querySelector(".card-footer");
    if (!footer || footer.querySelector('[data-action="share-card"]')) return;

    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "copy-btn copy-btn--share";
    shareBtn.dataset.action = "share-card";
    shareBtn.title = "Share Link (WhatsApp, Instagram, LinkedIn...)";
    shareBtn.setAttribute("aria-label", "Share Link");
    shareBtn.append(createSvgIcon("share"));
    shareBtn.addEventListener("click", () => {
      const liveTitle = card.querySelector(".card-title")?.textContent?.trim() || "Link";
      const liveUrl = card.querySelector("a.primary-action")?.getAttribute("href") || "";
      if (liveUrl) openShareModal(liveTitle, liveUrl);
    });
    footer.append(shareBtn);
  }

  function attachQrButtonToCard(card) {
    const footer = card.querySelector(".card-footer");
    if (!footer || footer.querySelector('[data-action="qr-card"]')) return;

    const qrBtn = document.createElement("button");
    qrBtn.type = "button";
    qrBtn.className = "copy-btn copy-btn--edit";
    qrBtn.dataset.action = "qr-card";
    qrBtn.title = "Show QR Code";
    qrBtn.setAttribute("aria-label", "Show QR Code");
    qrBtn.append(createSvgIcon("qr"));
    qrBtn.addEventListener("click", () => {
      const liveTitle = card.querySelector(".card-title")?.textContent?.trim() || "Link";
      const liveUrl = card.querySelector("a.primary-action")?.getAttribute("href") || "";
      if (liveUrl) openQrModal(liveTitle, liveUrl, getCardLogoConfig(card));
    });
    footer.append(qrBtn);
  }

  closeQrModalBtn?.addEventListener("click", closeQrModal);
  doneQrModalBtn?.addEventListener("click", closeQrModal);
  shareFromQrBtn?.addEventListener("click", () => {
    if (!activeQrData?.url) return;
    const { title, url } = activeQrData;
    closeQrModal();
    openShareModal(title, url);
  });
  qrModal?.addEventListener("click", (event) => {
    if (event.target === qrModal) closeQrModal();
  });

  closeShareModalBtn?.addEventListener("click", closeShareModal);
  doneShareModalBtn?.addEventListener("click", closeShareModal);
  shareModal?.addEventListener("click", (event) => {
    if (event.target === shareModal) closeShareModal();
  });

  shareUrlCopyBtn?.addEventListener("click", () => {
    if (activeShareData?.url) {
      copyValue(activeShareData.url, `${activeShareData.title} link`);
    }
  });

  sharePlatformsGrid?.addEventListener("click", async (event) => {
    const btn = event.target instanceof Element ? event.target.closest("[data-share-platform]") : null;
    if (!btn || !activeShareData?.url) return;
    const platform = btn.getAttribute("data-share-platform");
    const { title, url } = activeShareData;
    const message = `${title}\n${url}`;
    const encUrl = encodeURIComponent(url);
    const encMsg = encodeURIComponent(message);
    const encTitle = encodeURIComponent(title);

    if (platform === "whatsapp") {
      window.open(`https://wa.me/?text=${encMsg}`, "_blank", "noopener,noreferrer");
      return;
    }
    if (platform === "telegram") {
      window.open(`https://t.me/share/url?url=${encUrl}&text=${encTitle}`, "_blank", "noopener,noreferrer");
      return;
    }
    if (platform === "linkedin") {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}`, "_blank", "noopener,noreferrer");
      return;
    }
    if (platform === "x") {
      window.open(`https://twitter.com/intent/tweet?text=${encTitle}&url=${encUrl}`, "_blank", "noopener,noreferrer");
      return;
    }
    if (platform === "email") {
      window.location.href = `mailto:?subject=${encTitle}&body=${encMsg}`;
      return;
    }
    if (platform === "instagram") {
      await copyValue(message, `${title} (paste in Instagram)`);
      window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
      return;
    }
    if (platform === "copy-msg") {
      await copyValue(message, `${title} message`);
      return;
    }
    if (platform === "native" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: title, url });
      } catch {
        // User cancelled share sheet
      }
    }
  });

  qrUrlPreview?.addEventListener("click", () => {
    if (activeQrData?.url) {
      copyValue(activeQrData.url, `${activeQrData.title} link`);
    }
  });

  copyQrUrlBtn?.addEventListener("click", () => {
    if (activeQrData?.url) {
      copyValue(activeQrData.url, `${activeQrData.title} link`);
    }
  });

  if (qrStage && window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) {
    qrStage.addEventListener("pointermove", (event) => {
      const rect = qrStage.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      qrStage.style.transform = `perspective(700px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
    });
    qrStage.addEventListener("pointerleave", () => {
      qrStage.style.transform = "";
    });
  }

  downloadQrBtn?.addEventListener("click", () => {
    if (!qrFrame || !activeQrData) return;
    const canvas = qrFrame.querySelector("canvas");
    const safeName = (activeQrData.title || "link")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "link";

    if (canvas) {
      const cardW = 540;
      const cardH = 640;
      const exportCanvas = document.createElement("canvas");
      exportCanvas.width = cardW;
      exportCanvas.height = cardH;
      const ectx = exportCanvas.getContext("2d");

      if (ectx) {
        const styles = getComputedStyle(document.documentElement);
        const accentColor = styles.getPropertyValue("--accent").trim() || "#e11d48";

        // Sleek dark share card backdrop
        const bgGrad = ectx.createLinearGradient(0, 0, cardW, cardH);
        bgGrad.addColorStop(0, "#0b0e17");
        bgGrad.addColorStop(1, "#131726");
        ectx.fillStyle = bgGrad;
        drawRoundedRectPath(ectx, 0, 0, cardW, cardH, 36);
        ectx.fill();

        // Top ambient accent glow
        const glow = ectx.createRadialGradient(cardW / 2, 40, 10, cardW / 2, 40, 260);
        glow.addColorStop(0, `${accentColor}44`);
        glow.addColorStop(1, "transparent");
        ectx.fillStyle = glow;
        ectx.fillRect(0, 0, cardW, cardH);

        // White QR card
        const qrDrawSize = 380;
        const qrBoxPad = 24;
        const qrBoxSize = qrDrawSize + qrBoxPad * 2;
        const qrBoxX = (cardW - qrBoxSize) / 2;
        const qrBoxY = 56;

        ectx.fillStyle = "#ffffff";
        drawRoundedRectPath(ectx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 28);
        ectx.fill();
        ectx.drawImage(canvas, qrBoxX + qrBoxPad, qrBoxY + qrBoxPad, qrDrawSize, qrDrawSize);

        // Title & domain caption
        ectx.fillStyle = "#f8fafc";
        ectx.font = '700 28px "Plus Jakarta Sans", sans-serif';
        ectx.textAlign = "center";
        ectx.textBaseline = "middle";
        const titleText = activeQrData.title.length > 28
          ? `${activeQrData.title.slice(0, 26)}…`
          : activeQrData.title;
        ectx.fillText(titleText, cardW / 2, qrBoxY + qrBoxSize + 52);

        if (activeQrData.hostname) {
          ectx.fillStyle = "#94a3b8";
          ectx.font = '500 18px "JetBrains Mono", monospace';
          ectx.fillText(activeQrData.hostname, cardW / 2, qrBoxY + qrBoxSize + 92);
        }

        const a = document.createElement("a");
        a.href = exportCanvas.toDataURL("image/png");
        a.download = `${safeName}-qr-card.png`;
        a.click();
        showToast("Aesthetic QR card downloaded");
        return;
      }

      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = `${safeName}-qr.png`;
      a.click();
      showToast("QR code downloaded");
      return;
    }

    const img = qrFrame.querySelector("img");
    if (img?.src) {
      const a = document.createElement("a");
      a.href = img.src;
      a.download = `${safeName}-qr.png`;
      a.click();
    } else {
      showToast("QR image not available to download");
    }
  });

  /* ------------------------------------------------------------------------
     Auto Website Logo (Favicon), Pin Favorites & Link Card Actions
     ------------------------------------------------------------------------ */
  function normalizeLogoConfig(logo) {
    if (!logo || typeof logo !== "object") return null;
    const type = String(logo.type || "auto");
    if (type === "url") {
      const cleanImg = normalizeUrl(logo.value || "");
      return cleanImg ? { type: "url", value: cleanImg } : null;
    }
    if (type === "emoji") {
      const emoji = String(logo.value || "").trim();
      return emoji ? { type: "emoji", value: emoji, colorClass: AVATAR_CLASSES.includes(logo.colorClass) ? logo.colorClass : "" } : null;
    }
    if (type === "color") {
      const colorClass = AVATAR_CLASSES.includes(logo.colorClass) ? logo.colorClass : "avatar--sky";
      return { type: "color", colorClass };
    }
    return null;
  }

  function applyAvatarColorClass(avatar, nextClass) {
    if (!avatar || !nextClass || !AVATAR_CLASSES.includes(nextClass)) return;
    AVATAR_CLASSES.forEach((cls) => avatar.classList.remove(cls));
    avatar.classList.add(nextClass);
  }

  function applyLogoConfigToAvatar(avatar, rawUrl, logoConfig, { fallbackClass = "", initials = "" } = {}) {
    if (!avatar) return;
    const normalized = normalizeLogoConfig(logoConfig);

    avatar.classList.remove("has-favicon", "is-logo-wide", "has-emoji-logo");
    avatar.querySelector(".avatar-favicon")?.remove();
    avatar.querySelector(".avatar-emoji")?.remove();

    if (fallbackClass) {
      applyAvatarColorClass(avatar, fallbackClass);
    }

    if (initials && !avatar.querySelector("svg")) {
      let span = avatar.querySelector(".avatar-initials");
      if (!span) {
        span = document.createElement("span");
        span.className = "avatar-initials";
        avatar.textContent = "";
        avatar.append(span);
      }
      span.textContent = initials;
    } else if (!avatar.querySelector(".avatar-initials") && !avatar.querySelector("svg")) {
      const span = document.createElement("span");
      span.className = "avatar-initials";
      span.textContent = avatar.textContent.trim();
      avatar.textContent = "";
      avatar.append(span);
    }

    if (normalized?.type === "color") {
      applyAvatarColorClass(avatar, normalized.colorClass);
      return;
    }

    if (normalized?.type === "emoji") {
      if (normalized.colorClass) applyAvatarColorClass(avatar, normalized.colorClass);
      const emojiSpan = document.createElement("span");
      emojiSpan.className = "avatar-emoji";
      emojiSpan.textContent = normalized.value;
      avatar.append(emojiSpan);
      avatar.classList.add("has-emoji-logo");
      return;
    }

    if (normalized?.type === "url") {
      const cachedCustomUrl = resolveCloudSiteLogoForUrl(normalized.value);
      const urlCandidates =
        cachedCustomUrl && cachedCustomUrl !== normalized.value
          ? [cachedCustomUrl, normalized.value]
          : [normalized.value];
      let urlIdx = 0;
      const img = document.createElement("img");
      img.className = "avatar-favicon";
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      const tryNextUrl = () => {
        if (!img.isConnected) return;
        if (urlIdx >= urlCandidates.length) {
          avatar.classList.remove("has-favicon", "is-logo-wide");
          img.remove();
          return;
        }
        const nextUrl = urlCandidates[urlIdx];
        if (nextUrl && nextUrl.startsWith("data:")) {
          img.loading = "eager";
        }
        img.src = nextUrl;
        urlIdx += 1;
      };
      img.addEventListener("load", () => {
        if (img.naturalWidth > 0 && img.isConnected) {
          syncLogoFitClass(avatar, img);
          avatar.classList.add("has-favicon");
        } else {
          tryNextUrl();
        }
      });
      img.addEventListener("error", () => {
        tryNextUrl();
      });
      avatar.append(img);
      tryNextUrl();
      return;
    }

    if (!rawUrl) return;
    let hostname = "";
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        hostname = parsed.hostname;
      }
    } catch {
      return;
    }
    if (!hostname) return;

    const img = document.createElement("img");
    img.className = "avatar-favicon";
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    avatar.append(img);
    applyAutoSiteLogo(img, hostname, {
      onLoaded: () => {
        avatar.classList.add("has-favicon");
      },
      onExhausted: () => {
        avatar.classList.remove("has-favicon", "is-logo-wide");
        img.remove();
      },
    });
  }

  function attachFaviconToCard(card, rawUrl, logoConfig = null, fallbackClass = "") {
    const avatar = card.querySelector(".avatar");
    if (!avatar) return;
    if (card.dataset.category === "movies" || card.dataset.category === "web-series") {
      const normalized = logoConfig ? normalizeLogoConfig(logoConfig) : null;
      if (!normalized) {
        avatar.classList.remove("has-favicon", "is-logo-wide", "has-emoji-logo");
        avatar.innerHTML = "";
        avatar.textContent = "JM";
        if (fallbackClass) applyAvatarColorClass(avatar, fallbackClass);
        return;
      }
    }
    applyLogoConfigToAvatar(avatar, rawUrl, logoConfig, { fallbackClass });
  }

  function syncPinButtonsUi() {
    document.querySelectorAll('[data-action="pin-card"]').forEach((btn) => {
      const pinId = btn.dataset.pinId || "";
      const pinned = Boolean(pinId && pinnedCardIds.has(pinId));
      btn.classList.toggle("is-pinned", pinned);
      btn.title = pinned ? "Unpin from Quick Access" : "Pin to Quick Access";
      btn.setAttribute("aria-label", btn.title);
      btn.setAttribute("aria-pressed", String(pinned));
      const card = btn.closest(".link-card");
      const moreBtn = card?.querySelector(".card-more-btn");
      if (moreBtn) {
        moreBtn.classList.toggle("has-pinned", pinned);
      }
    });
  }

  function togglePinCard(pinId, title) {
    if (!pinId) return;
    const willPin = !pinnedCardIds.has(pinId);
    if (willPin) {
      pinnedCardIds.add(pinId);
    } else {
      pinnedCardIds.delete(pinId);
    }
    savePinnedCards();
    cloudSetPinnedCard(pinId, willPin);
    syncPinButtonsUi();
    renderPinnedCards();
    refreshAll();
    showToast(willPin ? `${title} pinned to Quick Access` : `${title} unpinned`);
  }

  function attachPinButtonToCard(card, pinId) {
    const footer = card.querySelector(".card-footer");
    if (!footer || footer.querySelector('[data-action="pin-card"]')) return;

    const title = card.querySelector(".card-title")?.textContent?.trim() || "item";
    const pinBtn = document.createElement("button");
    pinBtn.type = "button";
    pinBtn.className = "copy-btn copy-btn--pin";
    pinBtn.dataset.action = "pin-card";
    pinBtn.dataset.pinId = pinId;
    pinBtn.append(createSvgIcon("star"));
    pinBtn.addEventListener("click", () => {
      const liveTitle = card.querySelector(".card-title")?.textContent?.trim() || title;
      togglePinCard(pinId, liveTitle);
    });
    footer.append(pinBtn);
  }

  function attachEditButtonToCard(card, onEdit) {
    const footer = card.querySelector(".card-footer");
    if (!footer || footer.querySelector('[data-action="edit-card"]')) return;

    const title = card.querySelector(".card-title")?.textContent?.trim() || "item";
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "copy-btn copy-btn--edit";
    editBtn.dataset.action = "edit-card";
    editBtn.title = `Edit ${title}`;
    editBtn.setAttribute("aria-label", `Edit ${title}`);
    editBtn.append(createSvgIcon("edit"));
    editBtn.addEventListener("click", () => {
      onEdit(card);
    });
    footer.append(editBtn);
  }

  function buildPinnedCardDataList() {
    const results = [];
    pinnedCardIds.forEach((pinId) => {
      if (staticCardRegistry.has(pinId)) {
        if (deletedStaticKeys.has(pinId)) return;
        const entry = staticCardRegistry.get(pinId);
        const card = entry.card;
        const secMeta = getAllLinkSections().find((s) => s.key === entry.sectionKey);
        results.push({
          pinId,
          title: card.querySelector(".card-title")?.textContent?.trim() || entry.title,
          desc: card.querySelector(".card-desc")?.textContent?.trim() || "",
          badge: card.querySelector(".badge:not([data-size-badge]):not([data-series-meta])")?.textContent?.trim() || secMeta?.defaultBadge || "Link",
          url: card.querySelector("a.primary-action")?.getAttribute("href") || "",
          actionLabel:
            card.querySelector("a.primary-action span")?.textContent?.trim() ||
            secMeta?.actionLabel ||
            "View",
          avatarClass:
            Array.from(card.querySelector(".avatar")?.classList || []).find((c) =>
              c.startsWith("avatar--")
            ) || "avatar--sky",
          initials:
            card.querySelector(".avatar-initials")?.textContent?.trim() ||
            getInitials(card.querySelector(".card-title")?.textContent?.trim() || "LK"),
          logo: staticOverridesData[pinId]?.logo || null,
        });
        return;
      }

      const customItem = customItemsData.find((item) => item.id === pinId);
      if (customItem) {
        const secMeta = getAllLinkSections().find((s) => s.key === customItem.section);
        results.push({
          pinId,
          title: customItem.title,
          desc: customItem.desc || "",
          badge: customItem.badge || secMeta?.defaultBadge || "Link",
          url: customItem.url,
          actionLabel: secMeta?.actionLabel || "View",
          avatarClass: AVATAR_CLASSES[0],
          initials: getInitials(customItem.title),
          logo: customItem.logo || null,
        });
      }
    });
    return results.sort((a, b) => compareAlpha(a.title, b.title));
  }

  function renderPinnedCards() {
    if (!pinnedGrid) return;
    pinnedGrid.innerHTML = "";
    const items = buildPinnedCardDataList();

    if (pinnedHint) {
      pinnedHint.textContent = `${items.length} pinned ${items.length === 1 ? "link" : "links"}`;
    }

    items.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "link-card";
      card.dataset.pinnedClone = "true";

      const spotlight = document.createElement("div");
      spotlight.className = "card-spotlight";
      spotlight.setAttribute("aria-hidden", "true");

      const inner = document.createElement("div");
      inner.className = "card-inner";

      const top = document.createElement("div");
      top.className = "card-top";

      const avatar = document.createElement("div");
      avatar.className = `avatar ${item.avatarClass}`;
      avatar.setAttribute("aria-hidden", "true");
      const initialsSpan = document.createElement("span");
      initialsSpan.className = "avatar-initials";
      initialsSpan.textContent = item.initials;
      avatar.append(initialsSpan);

      const badgeGroup = document.createElement("div");
      badgeGroup.className = "badge-group";
      const pinBadge = document.createElement("span");
      pinBadge.className = "badge badge--accent";
      pinBadge.textContent = "Pinned";
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = item.badge;
      badgeGroup.append(pinBadge, badge);
      top.append(avatar, badgeGroup);

      const body = document.createElement("div");
      body.className = "card-body";
      const title = document.createElement("h3");
      title.className = "card-title";
      title.textContent = item.title;
      body.append(title);
      if (item.desc) {
        const desc = document.createElement("p");
        desc.className = "card-desc";
        desc.textContent = item.desc;
        body.append(desc);
      }

      const footer = document.createElement("div");
      footer.className = "card-footer";

      const safeItemUrl = sanitizeHttpUrl(item.url) || "#";
      const link = document.createElement("a");
      link.href = safeItemUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "primary-action";
      const linkLabel = document.createElement("span");
      linkLabel.textContent = item.actionLabel;
      link.append(linkLabel, createSvgIcon("arrow-up-right"));

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "copy-btn";
      copyBtn.title = "Copy link";
      copyBtn.setAttribute("data-copy", safeItemUrl);
      copyBtn.setAttribute("data-label", `${item.title} link`);
      copyBtn.setAttribute("aria-label", `Copy ${item.title} link`);
      copyBtn.append(createSvgIcon("copy"));
      copyBtn.addEventListener("click", () => {
        copyValue(safeItemUrl, `${item.title} link`);
      });

      footer.append(link, copyBtn);
      inner.append(top, body, footer);
      card.append(spotlight, inner);
      attachSpotlight(card);
      attachShareButtonToCard(card);
      attachQrButtonToCard(card);
      attachPinButtonToCard(card, item.pinId);
      attachFaviconToCard(card, item.url, item.logo || null, item.avatarClass);
      pinnedGrid.append(card);
    });
  }

  /* ------------------------------------------------------------------------
     Quick Notes & Checklist (Synced Across Devices)
     ------------------------------------------------------------------------ */
  function cleanAndFormatNoteLinks(rawText) {
    let text = String(rawText ?? "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    // Rejoin URLs accidentally split across a newline right after '?' or '&'
    text = text.replace(/([?&])\s*\n\s*/g, "$1");
    let cleanedCount = 0;
    const seenUrls = new Set();
    const outLines = [];

    text.split("\n").forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line) return;
      const updatedLine = line.replace(/https?:\/\/[^\s]+/gi, (match) => {
        const res = cleanTrackingUrl(match);
        const cleaned = typeof res === "string" ? res : res?.url || match;
        if (cleaned !== match) cleanedCount += 1;
        return cleaned;
      });
      // Deduplicate exact standalone URL lines
      if (/^https?:\/\/\S+$/i.test(updatedLine)) {
        const key = updatedLine.toLowerCase();
        if (seenUrls.has(key)) {
          cleanedCount += 1;
          return;
        }
        seenUrls.add(key);
      }
      outLines.push(updatedLine);
    });

    return { text: outLines.join("\n"), cleanedCount };
  }

  let activeNoteEditCleanup = null;

  function renderNotes() {
    if (typeof activeNoteEditCleanup === "function") {
      activeNoteEditCleanup();
      activeNoteEditCleanup = null;
    }
    if (!notesList) return;
    notesList.innerHTML = "";

    const total = notesData.length;
    const doneCount = notesData.filter((n) => n.done).length;
    if (notesHint) {
      notesHint.textContent = total
        ? `${total} ${total === 1 ? "note" : "notes"} · ${doneCount} done`
        : "0 notes saved";
    }
    if (notesEmpty) {
      notesEmpty.hidden = total > 0;
    }
    notesList.hidden = total === 0;

    notesData.forEach((note) => {
      const li = document.createElement("li");
      li.className = `note-item${note.done ? " is-done" : ""}`;

      if (editingNoteId === note.id) {
        li.classList.add("is-editing");
        const originalText = note.text;
        let autoSaveTimer = null;
        let isClosingEdit = false;

        const editForm = document.createElement("form");
        editForm.className = "note-edit-form";

        const editInput = document.createElement("textarea");
        editInput.className = "modal-input note-edit-input";
        editInput.rows = 6;
        editInput.value = note.text;
        editInput.required = true;
        editInput.placeholder = "Write or edit your full note here...";

        const autoResizeEditBox = () => {
          editInput.style.height = "auto";
          const nextH = Math.min(Math.max(editInput.scrollHeight + 8, 180), Math.round(window.innerHeight * 0.62));
          editInput.style.height = `${nextH}px`;
        };

        const editActions = document.createElement("div");
        editActions.className = "note-edit-actions";

        const editHint = document.createElement("span");
        editHint.className = "section-hint note-edit-hint";
        editHint.textContent = "Auto-saves when you exit · Ctrl+Enter to finish";

        const persistEditDraft = ({ announce = false, keepalive = false } = {}) => {
          const nextText = editInput.value.trim();
          if (!nextText) return false;
          const changed = nextText !== note.text;
          if (!changed && !keepalive) return true;
          note.text = nextText;
          note.updatedAt = Date.now();
          lastLocalNoteMutationAt = note.updatedAt;
          saveNotes();
          cloudSaveNote(note, { keepalive });
          editHint.textContent = "✓ Auto-saved";
          if (announce) showToast("Note auto-saved");
          return true;
        };

        const scheduleDraftAutoSave = () => {
          clearTimeout(autoSaveTimer);
          const nextText = editInput.value.trim();
          if (!nextText || nextText === note.text) return;
          editHint.textContent = "Auto-saving…";
          autoSaveTimer = setTimeout(() => {
            persistEditDraft({ announce: false });
          }, 400);
        };

        editInput.addEventListener("input", () => {
          autoResizeEditBox();
          scheduleDraftAutoSave();
        });

        const finishAndCloseEdit = ({ announceToast = true } = {}) => {
          if (isClosingEdit) return;
          isClosingEdit = true;
          clearTimeout(autoSaveTimer);
          const nextText = editInput.value.trim();
          const hadChanges = nextText && nextText !== originalText;
          if (nextText) {
            if (nextText !== note.text) {
              note.text = nextText;
              note.updatedAt = Date.now();
              lastLocalNoteMutationAt = note.updatedAt;
              saveNotes();
              cloudSaveNote(note, { keepalive: true });
            }
          }
          editingNoteId = null;
          renderNotes();
          refreshAll();
          flushDeferredRemoteSnapshot();
          if (announceToast && hadChanges) {
            showToast("Note auto-saved");
          }
        };

        const cancelAndDiscardEdit = () => {
          if (isClosingEdit) return;
          isClosingEdit = true;
          clearTimeout(autoSaveTimer);
          if (note.text !== originalText) {
            note.text = originalText;
            note.updatedAt = Date.now();
            lastLocalNoteMutationAt = note.updatedAt;
            saveNotes();
            cloudSaveNote(note, { keepalive: true });
          }
          editingNoteId = null;
          renderNotes();
          refreshAll();
          flushDeferredRemoteSnapshot();
          showToast("Edit cancelled");
        };

        const editButtons = document.createElement("div");
        editButtons.className = "note-edit-btns";

        const cleanLinksBtn = document.createElement("button");
        cleanLinksBtn.type = "button";
        cleanLinksBtn.className = "secondary-btn note-clean-links-btn";
        cleanLinksBtn.title = "Join broken links, strip utm/tracking params, and format 1 per line";
        cleanLinksBtn.textContent = "Clean Links";
        cleanLinksBtn.addEventListener("click", () => {
          const result = cleanAndFormatNoteLinks(editInput.value);
          editInput.value = result.text;
          autoResizeEditBox();
          persistEditDraft({ announce: false });
          if (result.cleanedCount > 0) {
            showToast(`Cleaned ${result.cleanedCount} link${result.cleanedCount === 1 ? "" : "s"}`);
          } else {
            showToast("Links already clean & formatted");
          }
        });

        const saveEditBtn = document.createElement("button");
        saveEditBtn.type = "submit";
        saveEditBtn.className = "save-btn";
        saveEditBtn.textContent = "Save";

        const cancelEditBtn = document.createElement("button");
        cancelEditBtn.type = "button";
        cancelEditBtn.className = "secondary-btn";
        cancelEditBtn.textContent = "Cancel";
        cancelEditBtn.addEventListener("click", cancelAndDiscardEdit);

        editInput.addEventListener("keydown", (event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            cancelAndDiscardEdit();
            return;
          }
          if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
            event.preventDefault();
            editForm.requestSubmit();
          }
        });

        editForm.addEventListener("submit", (event) => {
          event.preventDefault();
          const nextText = editInput.value.trim();
          if (!nextText) {
            showToast("Note cannot be empty");
            editInput.focus();
            return;
          }
          finishAndCloseEdit({ announceToast: false });
          showToast("Note saved");
        });

        // Auto-save & exit when clicking outside the note edit card
        const handleOutsidePointerDown = (event) => {
          if (isClosingEdit) return;
          if (event.target instanceof Node && !li.contains(event.target)) {
            finishAndCloseEdit({ announceToast: true });
          }
        };

        // Flush draft immediately with keepalive when leaving tab or closing page
        const handleVisibilityFlush = () => {
          if (document.hidden) {
            clearTimeout(autoSaveTimer);
            persistEditDraft({ announce: false, keepalive: true });
          }
        };
        const handleBeforeUnloadFlush = () => {
          clearTimeout(autoSaveTimer);
          persistEditDraft({ announce: false, keepalive: true });
        };

        document.addEventListener("pointerdown", handleOutsidePointerDown);
        document.addEventListener("visibilitychange", handleVisibilityFlush);
        window.addEventListener("beforeunload", handleBeforeUnloadFlush);

        activeNoteEditCleanup = () => {
          clearTimeout(autoSaveTimer);
          document.removeEventListener("pointerdown", handleOutsidePointerDown);
          document.removeEventListener("visibilitychange", handleVisibilityFlush);
          window.removeEventListener("beforeunload", handleBeforeUnloadFlush);
        };

        editButtons.append(cleanLinksBtn, cancelEditBtn, saveEditBtn);
        editActions.append(editHint, editButtons);
        editForm.append(editInput, editActions);
        li.append(editForm);
        notesList.append(li);
        setTimeout(() => {
          autoResizeEditBox();
          editInput.focus();
          const endPos = editInput.value.length;
          editInput.setSelectionRange(endPos, endPos);
        }, 0);
        return;
      }

      const main = document.createElement("div");
      main.className = "note-item-main";

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "note-check-btn";
      checkBtn.title = note.done ? "Mark as pending" : "Mark as done";
      checkBtn.setAttribute("aria-label", checkBtn.title);
      checkBtn.setAttribute("aria-pressed", String(Boolean(note.done)));
      checkBtn.append(createSvgIcon("check"));
      checkBtn.addEventListener("click", () => {
        note.done = !note.done;
        note.updatedAt = Date.now();
        lastLocalNoteMutationAt = note.updatedAt;
        saveNotes();
        cloudSaveNote(note);
        renderNotes();
        refreshAll();
      });

      const textSpan = document.createElement("span");
      textSpan.className = "note-text is-clamped";
      textSpan.textContent = note.text;

      main.append(checkBtn, textSpan);

      const actions = document.createElement("div");
      actions.className = "note-actions";

      const viewBtn = document.createElement("button");
      viewBtn.type = "button";
      viewBtn.className = "note-view-btn";
      viewBtn.title = "View full note";
      viewBtn.setAttribute("aria-label", "View full note");
      viewBtn.append(createSvgIcon("eye"), document.createTextNode("View"));
      viewBtn.addEventListener("click", () => {
        openNoteViewModal(note.id);
      });

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "note-icon-btn";
      copyBtn.title = "Copy note";
      copyBtn.setAttribute("aria-label", "Copy note");
      copyBtn.append(createSvgIcon("copy"));
      copyBtn.addEventListener("click", () => {
        copyValue(note.text, "Note");
      });

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "note-icon-btn";
      editBtn.title = "Edit note";
      editBtn.setAttribute("aria-label", "Edit note");
      editBtn.append(createSvgIcon("edit"));
      editBtn.addEventListener("click", () => {
        editingNoteId = note.id;
        renderNotes();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "note-icon-btn note-icon-btn--danger";
      delBtn.title = "Delete note";
      delBtn.setAttribute("aria-label", "Delete note");
      delBtn.append(createSvgIcon("trash"));
      delBtn.addEventListener("click", () => {
        const idx = notesData.findIndex((n) => n.id === note.id);
        if (idx === -1) return;
        const [removed] = notesData.splice(idx, 1);
        saveNotes();
        cloudDeleteNote(removed.id);
        renderNotes();
        refreshAll();
        showToast("Note deleted", () => {
          notesData.splice(idx, 0, removed);
          saveNotes();
          cloudSaveNote(removed);
          renderNotes();
          refreshAll();
          showToast("Note restored");
        });
      });

      const dlTxtBtn = document.createElement("button");
      dlTxtBtn.type = "button";
      dlTxtBtn.className = "note-icon-btn note-icon-btn--dl";
      dlTxtBtn.title = "Download note as .txt";
      dlTxtBtn.setAttribute("aria-label", "Download note as .txt");
      dlTxtBtn.textContent = ".txt";
      dlTxtBtn.addEventListener("click", () => {
        exportNotes([note], "txt", {
          title: "Personal Links — Note",
          filenameBase: (note.text || "note").slice(0, 32),
        });
      });

      const dlDocxBtn = document.createElement("button");
      dlDocxBtn.type = "button";
      dlDocxBtn.className = "note-icon-btn note-icon-btn--dl note-icon-btn--docx";
      dlDocxBtn.title = "Download note as .docx";
      dlDocxBtn.setAttribute("aria-label", "Download note as .docx");
      dlDocxBtn.textContent = ".docx";
      dlDocxBtn.addEventListener("click", () => {
        exportNotes([note], "docx", {
          title: "Personal Links — Note",
          filenameBase: (note.text || "note").slice(0, 32),
        });
      });

      const noteActionBtns = document.createElement("div");
      noteActionBtns.className = "note-actions-icons";
      noteActionBtns.append(dlTxtBtn, dlDocxBtn, copyBtn, editBtn, delBtn);
      actions.append(viewBtn, noteActionBtns);
      li.append(main, actions);
      notesList.append(li);
    });
  }

  function appendSafeLinkifiedText(container, text) {
    const raw = String(text || "");
    const urlRegex = /(https?:\/\/[^\s]+)/gi;
    let lastIdx = 0;
    let match;

    while ((match = urlRegex.exec(raw)) !== null) {
      if (match.index > lastIdx) {
        container.append(document.createTextNode(raw.slice(lastIdx, match.index)));
      }
      const rawMatched = match[0];
      const stripped = rawMatched.replace(/[.,;:!?)\]]+$/, "");
      const trailing = rawMatched.slice(stripped.length);
      const safeUrl = sanitizeHttpUrl(cleanTrackingUrl(stripped).url || stripped);
      if (safeUrl) {
        const link = document.createElement("a");
        link.href = safeUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "note-view-link";
        link.textContent = stripped;
        container.append(link);
      } else {
        container.append(document.createTextNode(stripped));
      }
      if (trailing) {
        container.append(document.createTextNode(trailing));
      }
      lastIdx = match.index + rawMatched.length;
    }

    if (lastIdx < raw.length) {
      container.append(document.createTextNode(raw.slice(lastIdx)));
    }
  }

  function syncNoteViewModalUi(note) {
    if (!note) return;
    if (noteViewStatus) {
      noteViewStatus.textContent = note.done ? "Done" : "Pending";
      noteViewStatus.classList.toggle("is-done", Boolean(note.done));
    }
    if (toggleDoneNoteViewBtn) {
      toggleDoneNoteViewBtn.textContent = note.done ? "Mark Pending" : "Mark Done";
    }
    if (noteViewLength) {
      const len = String(note.text || "").length;
      noteViewLength.textContent = `${len} ${len === 1 ? "char" : "chars"}`;
    }
    if (noteViewBody) {
      noteViewBody.innerHTML = "";
      appendSafeLinkifiedText(noteViewBody, note.text);
    }
  }

  function openNoteViewModal(noteId) {
    if (!noteViewModal) return;
    const note = notesData.find((n) => n.id === noteId);
    if (!note) return;
    activeNoteViewId = note.id;
    syncNoteViewModalUi(note);
    noteViewModal.hidden = false;
  }

  function closeNoteViewModal() {
    if (!noteViewModal) return;
    noteViewModal.hidden = true;
    activeNoteViewId = null;
  }

  closeNoteViewModalBtn?.addEventListener("click", closeNoteViewModal);
  doneNoteViewModalBtn?.addEventListener("click", closeNoteViewModal);
  noteViewModal?.addEventListener("click", (event) => {
    if (event.target === noteViewModal) closeNoteViewModal();
  });

  toggleDoneNoteViewBtn?.addEventListener("click", () => {
    const note = notesData.find((n) => n.id === activeNoteViewId);
    if (!note) return;
    note.done = !note.done;
    note.updatedAt = Date.now();
    lastLocalNoteMutationAt = note.updatedAt;
    saveNotes();
    cloudSaveNote(note);
    renderNotes();
    refreshAll();
    syncNoteViewModalUi(note);
  });

  copyNoteViewBtn?.addEventListener("click", () => {
    const note = notesData.find((n) => n.id === activeNoteViewId);
    if (!note) return;
    copyValue(note.text, "Note");
  });

  editNoteViewBtn?.addEventListener("click", () => {
    const targetId = activeNoteViewId;
    if (!targetId) return;
    closeNoteViewModal();
    editingNoteId = targetId;
    renderNotes();
  });

  /* ------------------------------------------------------------------------
     Notes Export (.txt & Valid OOXML .docx — Zero Dependencies, Works Offline)
     ------------------------------------------------------------------------ */
  const downloadSingleNoteTxtBtn = document.getElementById("downloadSingleNoteTxtBtn");
  const downloadSingleNoteDocxBtn = document.getElementById("downloadSingleNoteDocxBtn");

  const CRC32_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i += 1) {
      let c = i;
      for (let k = 0; k < 8; k += 1) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[i] = c >>> 0;
    }
    return table;
  })();

  function computeCrc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i += 1) {
      crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function escapeXmlText(str) {
    return String(str || "")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function buildStoredZipBlob(files, mimeType) {
    const encoder = new TextEncoder();
    const localChunks = [];
    const centralChunks = [];
    let offset = 0;

    files.forEach(({ name, content }) => {
      const nameBytes = encoder.encode(name);
      const dataBytes = content instanceof Uint8Array ? content : encoder.encode(content);
      const crc = computeCrc32(dataBytes);
      const size = dataBytes.length;

      // Local file header (30 bytes + name)
      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
      lv.setUint16(8, 0, true); // STORE
      lv.setUint16(10, 0x0000, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      localChunks.push(localHeader, dataBytes);

      // Central directory header (46 bytes + name)
      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0x0000, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      centralChunks.push(centralHeader);
      offset += localHeader.length + dataBytes.length;
    });

    const cdSize = centralChunks.reduce((sum, arr) => sum + arr.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localChunks, ...centralChunks, eocd], { type: mimeType });
  }

  function makeDocxParagraphXml(text, { bold = false, size = 21, color = "1F2937", spaceAfter = 90 } = {}) {
    const rPr = [
      '<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>',
      bold ? "<w:b/>" : "",
      `<w:color w:val="${color}"/>`,
      `<w:sz w:val="${size}"/>`,
      `<w:szCs w:val="${size}"/>`,
    ].join("");
    const tabParts = String(text ?? "").split("\t");
    const runsXml = tabParts
      .map((part, idx) => {
        const safe = escapeXmlText(part);
        const textXml = `<w:r><w:rPr>${rPr}</w:rPr><w:t xml:space="preserve">${safe}</w:t></w:r>`;
        return idx < tabParts.length - 1 ? `${textXml}<w:r><w:tab/></w:r>` : textXml;
      })
      .join("");
    return `<w:p><w:pPr><w:wordWrap w:val="1"/><w:jc w:val="left"/><w:spacing w:after="${spaceAfter}" w:line="276" w:lineRule="auto"/></w:pPr>${runsXml}</w:p>`;
  }

  function buildDocxBlobFromNotes(title, notesList) {
    const dateStr = new Date().toLocaleString();
    const paragraphs = [];
    paragraphs.push(makeDocxParagraphXml(title, { bold: true, size: 30, color: "5B21B6", spaceAfter: 60 }));
    paragraphs.push(makeDocxParagraphXml(`Exported on ${dateStr}  •  ${notesList.length} note${notesList.length === 1 ? "" : "s"}`, { size: 18, color: "6B7280", spaceAfter: 180 }));

    notesList.forEach((note, idx) => {
      const status = note.done ? "[DONE]" : "[PENDING]";
      const heading = notesList.length > 1 ? `${idx + 1}. ${status}` : `Status: ${status}`;
      paragraphs.push(makeDocxParagraphXml(heading, { bold: true, size: 22, color: note.done ? "059669" : "B45309", spaceAfter: 50 }));
      const fullLines = String(note.text ?? "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
      fullLines.forEach((line) => {
        paragraphs.push(makeDocxParagraphXml(line, { size: 21, color: "111827", spaceAfter: 60 }));
      });
      if (idx < notesList.length - 1) {
        paragraphs.push(makeDocxParagraphXml("", { spaceAfter: 120 }));
      }
    });

    const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

    const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

    const docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>`;

    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${paragraphs.join("\n    ")}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="360" w:footer="360" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

    return buildStoredZipBlob(
      [
        { name: "[Content_Types].xml", content: contentTypesXml },
        { name: "_rels/.rels", content: rootRelsXml },
        { name: "word/document.xml", content: documentXml },
        { name: "word/_rels/document.xml.rels", content: docRelsXml },
      ],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );
  }

  function formatNotesAsTxt(title, notesList) {
    const lines = [
      title,
      `Exported on: ${new Date().toLocaleString()}`,
      `Total: ${notesList.length} note${notesList.length === 1 ? "" : "s"}`,
      "============================================================",
      "",
    ];
    notesList.forEach((note, idx) => {
      const status = note.done ? "[DONE]" : "[PENDING]";
      const prefix = notesList.length > 1 ? `${idx + 1}. ` : "";
      lines.push(`${prefix}${status}`);
      const normalizedText = String(note.text ?? "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
      normalizedText.split("\n").forEach((line) => lines.push(line));
      if (idx < notesList.length - 1) {
        lines.push("", "------------------------------------------------------------", "");
      }
    });
    return `\uFEFF${lines.join("\r\n")}`;
  }

  function makeSafeNoteFilename(base, ext) {
    const slug = String(base || "note")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 36);
    return `${slug || "note"}.${ext}`;
  }

  function downloadBlobFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportNotes(notesList, format, { title = "Personal Links — Quick Notes", filenameBase = "personal-notes" } = {}) {
    if (!Array.isArray(notesList) || notesList.length === 0) {
      showToast("No notes to download yet");
      return;
    }
    const ext = format === "docx" ? "docx" : "txt";
    const filename = makeSafeNoteFilename(filenameBase, ext);
    if (ext === "docx") {
      const blob = buildDocxBlobFromNotes(title, notesList);
      downloadBlobFile(blob, filename);
    } else {
      const txt = formatNotesAsTxt(title, notesList);
      const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
      downloadBlobFile(blob, filename);
    }
    showToast(`Downloaded ${filename}`);
  }

  downloadSingleNoteTxtBtn?.addEventListener("click", () => {
    const note = notesData.find((n) => n.id === activeNoteViewId);
    if (!note) return;
    exportNotes([note], "txt", {
      title: "Personal Links — Note",
      filenameBase: (note.text || "note").slice(0, 32),
    });
  });

  downloadSingleNoteDocxBtn?.addEventListener("click", () => {
    const note = notesData.find((n) => n.id === activeNoteViewId);
    if (!note) return;
    exportNotes([note], "docx", {
      title: "Personal Links — Note",
      filenameBase: (note.text || "note").slice(0, 32),
    });
  });

  const autoResizeAddNoteBox = () => {
    if (!noteTextInput || noteTextInput.tagName !== "TEXTAREA") return;
    noteTextInput.style.height = "auto";
    const nextH = Math.min(Math.max(noteTextInput.scrollHeight + 4, 54), 260);
    noteTextInput.style.height = `${nextH}px`;
  };

  noteTextInput?.addEventListener("input", autoResizeAddNoteBox);
  noteTextInput?.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      notesAddForm?.requestSubmit();
    }
  });

  notesAddForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!noteTextInput) return;
    const text = noteTextInput.value.trim();
    if (!text) {
      showToast("Enter a note first");
      noteTextInput.focus();
      return;
    }
    const now = Date.now();
    const newNote = {
      id: `note-${now}-${Math.random().toString(36).slice(2, 6)}`,
      text,
      done: false,
      createdAt: now,
      updatedAt: now,
    };
    notesData.push(newNote);
    noteTextInput.value = "";
    autoResizeAddNoteBox();
    saveNotes();
    cloudSaveNote(newNote);
    renderNotes();
    refreshAll();
    showToast("Note added");
  });

  /* ------------------------------------------------------------------------
     Static Link Cards Setup & Delete Support
     ------------------------------------------------------------------------ */
  function attachDeleteButtonToCard(card, onDelete) {
    const footer = card.querySelector(".card-footer");
    if (!footer || footer.querySelector('[data-action="delete-card"]')) return;

    const title = card.querySelector(".card-title")?.textContent?.trim() || "item";
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "copy-btn copy-btn--danger";
    deleteBtn.dataset.action = "delete-card";
    deleteBtn.title = `Delete ${title}`;
    deleteBtn.setAttribute("aria-label", `Delete ${title}`);
    deleteBtn.append(createSvgIcon("trash"));
    deleteBtn.addEventListener("click", () => {
      onDelete(card, title);
    });
    footer.append(deleteBtn);
  }

  /* ------------------------------------------------------------------------
     Tags / Sub-folders, Posters, File Sizes (GB) & Series Progress Helpers
     ------------------------------------------------------------------------ */
  function normalizeSizeGb(raw) {
    if (raw === null || raw === undefined || raw === "") return null;
    let val = NaN;
    if (typeof raw === "number") {
      val = raw;
    } else {
      const cleaned = String(raw)
        .replace(/&nbsp;/gi, " ")
        .replace(/\u00a0/g, " ")
        .trim()
        .toLowerCase()
        .replace(/,/g, ".");
      if (!cleaned) return null;
      const match = cleaned.match(/^(\d+(?:\.\d+)?)\s*(tib|tb|gib|gb|mib|mb|t|g|m)?$/i);
      if (!match) return null;
      const num = parseFloat(match[1]);
      const unit = (match[2] || "gb").toLowerCase();
      if (!Number.isFinite(num) || num <= 0) return null;
      if (unit === "tb" || unit === "tib" || unit === "t") val = num * 1024;
      else if (unit === "mb" || unit === "mib" || unit === "m") val = num / 1024;
      else val = num;
    }
    if (!Number.isFinite(val) || val <= 0 || val > 10000) return null;
    const rounded = val >= 1 ? Math.round(val * 100) / 100 : Math.round(val * 1000) / 1000;
    return rounded > 0 ? rounded : null;
  }

  function bytesToSizeGb(rawBytes) {
    const bytes = Number(rawBytes);
    if (!Number.isFinite(bytes) || bytes <= 0) return null;
    const gb = bytes / (1024 * 1024 * 1024);
    if (gb < 0.05 || gb > 500) return null;
    return normalizeSizeGb(gb);
  }

  function formatSizeGb(gb) {
    const n = normalizeSizeGb(gb);
    if (!n) return "";
    const formatted = n >= 1 ? Number(n.toFixed(2)) : Number(n.toFixed(3));
    return `${formatted} GB`;
  }

  function parseSizeFromText(rawText, { minGb = 0.05, maxGb = 500, labeledOnly = false, strictCaseBare = false } = {}) {
    const text = String(rawText || "")
      .replace(/&nbsp;/gi, " ")
      .replace(/\u00a0/g, " ");
    if (!text) return null;
    const unitRe = "(?:TiB|TB|GiB|GB|MiB|MB)";
    const numRe = "(\\d+(?:[.,]\\d{1,3})?\\s*" + unitRe + ")";
    const patterns = labeledOnly
      ? [
          { re: new RegExp(`(?:file\\s*size|total\\s*size|filesize|size)[\\s:\\-–—_*|\\x60]{0,16}${numRe}`, "gi") },
        ]
      : [
          { re: new RegExp(`(?:file\\s*size|total\\s*size|filesize|size)[\\s:\\-–—_*|\\x60]{0,16}${numRe}`, "gi") },
          { re: new RegExp(`[\\[(]\\s*${numRe}\\s*[\\])]`, "gi") },
          { re: new RegExp(`\\b${numRe}\\b`, strictCaseBare ? "g" : "gi") },
        ];
    for (const { re } of patterns) {
      let match;
      while ((match = re.exec(text)) !== null) {
        if (match[1]) {
          const sizeGb = normalizeSizeGb(match[1]);
          if (sizeGb && sizeGb >= minGb && sizeGb <= maxGb) {
            return sizeGb;
          }
        }
      }
    }
    return null;
  }

  function flashSizeInput(inputEl) {
    if (!inputEl) return;
    const prevTimer = sizeInputFlashTimers.get(inputEl);
    if (prevTimer) clearTimeout(prevTimer);
    inputEl.classList.remove("is-auto-filled");
    void inputEl.offsetWidth;
    inputEl.classList.add("is-auto-filled");
    const timer = setTimeout(() => {
      inputEl.classList.remove("is-auto-filled");
      sizeInputFlashTimers.delete(inputEl);
    }, 1800);
    sizeInputFlashTimers.set(inputEl, timer);
  }

  function getCardSizeGb(card) {
    if (!card) return 0;
    if (isSeriesCollectionCard(card)) {
      const manualOrComputed = normalizeSizeGb(card.dataset.sizeGb);
      let rowSum = 0;
      card.querySelectorAll(".series-ep-row").forEach((row) => {
        const rs = normalizeSizeGb(row.dataset.epSizeGb);
        if (rs) rowSum += rs;
      });
      if (manualOrComputed) return manualOrComputed;
      return rowSum > 0 ? Math.round(rowSum * 100) / 100 : 0;
    }
    return normalizeSizeGb(card.dataset.sizeGb) || 0;
  }

  function ensureMovieMetaRow(card) {
    if (!card || isSeriesCollectionCard(card)) return null;
    const body = card.querySelector(".card-body");
    if (!body) return null;
    let metaRow = body.querySelector(":scope > .movie-meta-row");
    if (!metaRow) {
      metaRow = document.createElement("div");
      metaRow.className = "movie-meta-row";
      const watchBtn = body.querySelector(':scope > [data-action="toggle-watched"]');
      if (watchBtn) {
        body.insertBefore(metaRow, watchBtn);
        metaRow.append(watchBtn);
      } else {
        body.append(metaRow);
      }
    }
    return metaRow;
  }

  function applyCardSizeBadge(card, sizeGb) {
    if (!card) return;
    const norm = normalizeSizeGb(sizeGb);
    const isSeries = isSeriesCollectionCard(card);
    const isMovie = card.dataset.category === "movies" && !isSeries;

    if (isMovie) {
      const topExisting = card.querySelector(".badge-group [data-size-badge]");
      if (topExisting) topExisting.remove();
      const body = card.querySelector(".card-body");
      if (!body) return;
      const existingChip = body.querySelector(".movie-size-chip[data-size-badge]");
      if (!norm) {
        if (existingChip) existingChip.remove();
        return;
      }
      const label = formatSizeGb(norm);
      const chip = existingChip || document.createElement("span");
      chip.className = "movie-size-chip";
      chip.dataset.sizeBadge = "true";
      chip.textContent = label;
      chip.title = `File size: ${label}`;
      chip.setAttribute("aria-label", `File size ${label}`);
      const metaRow = ensureMovieMetaRow(card);
      if (metaRow && chip.parentNode !== metaRow) {
        metaRow.append(chip);
      }
      return;
    }

    const badgeGroup = card.querySelector(".badge-group");
    if (!badgeGroup) return;
    const existing = badgeGroup.querySelector("[data-size-badge]");
    if (!norm) {
      if (existing) existing.remove();
      return;
    }
    const label = formatSizeGb(norm);
    const badge = existing || document.createElement("span");
    badge.className = "badge badge--size";
    badge.dataset.sizeBadge = "true";
    badge.textContent = label;
    badge.title = `File size: ${label}`;
    badge.setAttribute("aria-label", `File size ${label}`);
    if (!existing) {
      const mainBadge = badgeGroup.querySelector(".badge:not([data-size-badge]):not([data-series-meta])");
      if (mainBadge) badgeGroup.insertBefore(badge, mainBadge);
      else badgeGroup.append(badge);
    }
  }

  function applySeriesRowSizeUi(row, sizeGb) {
    if (!row) return;
    const norm = normalizeSizeGb(sizeGb);
    if (norm) row.dataset.epSizeGb = String(norm);
    else delete row.dataset.epSizeGb;

    let titleWrap = row.querySelector(".series-ep-title-wrap");
    const titleSpan = row.querySelector(".series-ep-title");
    const existing = row.querySelector(".series-ep-size");
    if (!norm) {
      if (existing) existing.remove();
      return;
    }
    if (titleSpan && !titleWrap) {
      titleWrap = document.createElement("div");
      titleWrap.className = "series-ep-title-wrap";
      titleSpan.parentNode.insertBefore(titleWrap, titleSpan);
      titleWrap.append(titleSpan);
    }
    if (!titleWrap) return;
    const label = formatSizeGb(norm);
    const pill = existing || document.createElement("span");
    pill.className = "series-ep-size";
    pill.textContent = label;
    pill.title = `Part size: ${label}`;
    if (!existing) {
      const nextPill = titleWrap.querySelector(".series-ep-next-pill");
      if (nextPill) titleWrap.insertBefore(pill, nextPill);
      else titleWrap.append(pill);
    }
  }

  function computePartsSizeSum(list) {
    let sum = 0;
    (list || []).forEach((val) => {
      const n = normalizeSizeGb(val);
      if (n) sum += n;
    });
    return sum > 0 ? Math.round(sum * 100) / 100 : null;
  }

  function updateAddItemSizeHint({ autoMessage = "", state = "" } = {}) {
    if (!addItemSizeHint) return;
    addItemSizeHint.classList.remove("is-auto-size", "is-loading");
    if (autoMessage) {
      addItemSizeHint.textContent = autoMessage;
      if (state === "auto") addItemSizeHint.classList.add("is-auto-size");
      else if (state === "loading") addItemSizeHint.classList.add("is-loading");
      addItemSizeHint.hidden = false;
      return;
    }
    if (editingLinkTarget?.type === "static-series" && addItemStaticSeriesSizesList) {
      const vals = Array.from(addItemStaticSeriesSizesList.querySelectorAll(".series-part-size-input")).map((el) => el.value);
      const sum = computePartsSizeSum(vals);
      if (sum) {
        addItemSizeHint.textContent = `Auto total from parts: ${formatSizeGb(sum)} (leave box above empty to auto-sum)`;
        addItemSizeHint.classList.add("is-auto-size");
        addItemSizeHint.hidden = false;
      } else {
        addItemSizeHint.textContent = "Enter total GB above or individual part sizes below.";
        addItemSizeHint.hidden = false;
      }
      return;
    }
    if (isAddModalSeriesMode() && addSeriesLinksList) {
      const vals = Array.from(addSeriesLinksList.querySelectorAll(".series-link-size-input")).map((el) => el.value);
      const sum = computePartsSizeSum(vals);
      if (sum) {
        addItemSizeHint.textContent = `Auto total from parts: ${formatSizeGb(sum)} (leave blank to auto-sum)`;
        addItemSizeHint.classList.add("is-auto-size");
        addItemSizeHint.hidden = false;
      } else {
        addItemSizeHint.textContent = "Paste part links above — GB auto-fills per part & sums here.";
        addItemSizeHint.hidden = false;
      }
      return;
    }
    addItemSizeHint.textContent = "";
    addItemSizeHint.hidden = true;
  }

  function renderStaticSeriesSizeInputs(card, partSizesMap = null) {
    if (!addItemStaticSeriesSizesWrap || !addItemStaticSeriesSizesList) return;
    addItemStaticSeriesSizesList.innerHTML = "";
    const rows = card ? Array.from(card.querySelectorAll(".series-ep-row")) : [];
    if (rows.length === 0) {
      addItemStaticSeriesSizesWrap.hidden = true;
      return;
    }
    rows.forEach((epRow, idx) => {
      const rowWrap = document.createElement("div");
      rowWrap.className = "series-part-size-row";
      const labelEl = document.createElement("span");
      labelEl.className = "series-part-size-label";
      labelEl.textContent = epRow.dataset.epLabel || epRow.querySelector(".series-ep-title")?.textContent?.trim() || `Part ${idx + 1}`;
      const input = document.createElement("input");
      input.type = "text";
      input.inputMode = "decimal";
      input.className = "modal-input modal-input--mono series-part-size-input";
      input.placeholder = "e.g. 2.1";
      input.autocomplete = "off";
      input.dataset.partIndex = String(idx);
      const savedSize = normalizeSizeGb(partSizesMap?.[`p_${idx}`]) || normalizeSizeGb(epRow.dataset.epSizeGb);
      if (savedSize) input.value = String(savedSize);
      input.setAttribute("aria-label", `${labelEl.textContent} size in GB`);
      input.addEventListener("input", updateAddItemSizeHint);
      rowWrap.append(labelEl, input);
      addItemStaticSeriesSizesList.append(rowWrap);
    });
    addItemStaticSeriesSizesWrap.hidden = false;
    updateAddItemSizeHint();
  }

  function collectStaticSeriesPartSizesFromModal() {
    if (!addItemStaticSeriesSizesList) return {};
    const out = {};
    addItemStaticSeriesSizesList.querySelectorAll(".series-part-size-input").forEach((input) => {
      const idx = input.dataset.partIndex;
      const sizeGb = normalizeSizeGb(input.value);
      if (idx !== undefined && sizeGb) {
        out[`p_${idx}`] = sizeGb;
      }
    });
    return out;
  }

  const TAG_PRESETS_MEDIA = [
    "Gujarati", "Hindi", "South", "English",
    "Thriller", "Comedy", "Action", "Drama", "Romance",
    "2026", "2025", "2024",
  ];
  const TAG_PRESETS_LINKS = [
    "AI", "Cybersecurity", "Tools", "Finance",
    "Linux", "Dev", "Design", "Reference", "Media",
  ];

  function normalizeTagsList(tags) {
    const arr = Array.isArray(tags) ? tags : parseTagsInput(String(tags || ""));
    const seen = new Set();
    const out = [];
    arr.forEach((raw) => {
      const cleaned = String(raw || "").trim().replace(/\s+/g, " ").slice(0, 28);
      if (!cleaned) return;
      const key = cleaned.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      out.push(cleaned);
    });
    return out.slice(0, 12);
  }

  function parseTagsInput(raw) {
    return normalizeTagsList(
      String(raw || "")
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean)
    );
  }

  function getCardTags(card) {
    if (!card) return [];
    return parseTagsInput(card.dataset.tags || "");
  }

  function renderCardTagsUi(card, tags, sectionKey) {
    if (!card) return;
    const body = card.querySelector(".card-body");
    if (!body) return;
    const existing = body.querySelector(".card-tags");
    const list = normalizeTagsList(tags);
    if (list.length === 0) {
      if (existing) existing.remove();
      return;
    }
    const wrap = existing || document.createElement("div");
    wrap.className = "card-tags";
    wrap.innerHTML = "";
    list.forEach((tag) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "card-tag-chip";
      chip.textContent = tag;
      chip.title = `Filter by ${tag}`;
      chip.addEventListener("click", (event) => {
        event.stopPropagation();
        if (!sectionKey) return;
        toggleSectionTagFilter(sectionKey, tag);
      });
      wrap.append(chip);
    });
    if (!existing) {
      const epList = body.querySelector(".series-ep-list");
      const watchTarget = body.querySelector(".movie-meta-row") || body.querySelector('[data-action="toggle-watched"]');
      if (epList) body.insertBefore(wrap, epList);
      else if (watchTarget) body.insertBefore(wrap, watchTarget);
      else body.append(wrap);
    }
  }

  function applyCardPoster(card, rawPosterUrl, title = "") {
    if (!card) return;
    const inner = card.querySelector(".card-inner");
    if (!inner) return;
    const safeUrl = sanitizeHttpUrl(rawPosterUrl || "") || "";
    const existingWrap = inner.querySelector(":scope > .card-poster-wrap");
    if (!safeUrl) {
      if (existingWrap) existingWrap.remove();
      card.classList.remove("has-poster");
      return;
    }
    const wrap = existingWrap || document.createElement("div");
    wrap.className = "card-poster-wrap";
    let img = wrap.querySelector("img.card-poster-img");
    if (!img) {
      img = document.createElement("img");
      img.className = "card-poster-img";
      img.loading = "lazy";
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      wrap.innerHTML = "";
      wrap.append(img);
    }
    img.alt = title ? `${title} poster` : "Poster";
    if (img.dataset.srcUrl !== safeUrl) {
      img.dataset.srcUrl = safeUrl;
      img.onerror = () => {
        wrap.remove();
        card.classList.remove("has-poster");
      };
      img.src = safeUrl;
    }
    card.classList.add("has-poster");
    if (!existingWrap) {
      inner.prepend(wrap);
    }
  }

  function applyStaticSeriesOverride(key) {
    const entry = staticCardRegistry.get(key);
    if (!entry || !entry.isStaticSeries) return;
    const { card, sectionKey, original } = entry;
    const override = staticOverridesData[key];
    const title = override?.title || original.title;
    const titleEl = card.querySelector(".card-title");
    if (titleEl) titleEl.textContent = title;
    const effectiveTags = Array.isArray(override?.tags)
      ? normalizeTagsList(override.tags)
      : normalizeTagsList(original.tags || []);
    card.dataset.tags = effectiveTags.join(",");
    const effectivePoster = sanitizeHttpUrl(override?.poster || original.poster || "") || "";
    card.dataset.poster = effectivePoster;
    const partSizesMap = override?.partSizes && typeof override.partSizes === "object" ? override.partSizes : null;
    let partsSum = 0;
    card.querySelectorAll(".series-ep-row").forEach((row, idx) => {
      const initialRowSize = normalizeSizeGb(row.dataset.epSizeGbInitial);
      const rowSize = normalizeSizeGb(partSizesMap?.[`p_${idx}`]) || initialRowSize;
      applySeriesRowSizeUi(row, rowSize);
      if (rowSize) partsSum += rowSize;
    });
    const manualSize = normalizeSizeGb(override?.sizeGb);
    const effectiveSizeGb = manualSize || (partsSum > 0 ? Math.round(partsSum * 100) / 100 : normalizeSizeGb(original.sizeGb));
    if (effectiveSizeGb) card.dataset.sizeGb = String(effectiveSizeGb);
    else delete card.dataset.sizeGb;
    applyCardSizeBadge(card, effectiveSizeGb);
    renderCardTagsUi(card, effectiveTags, sectionKey);
    applyCardPoster(card, effectivePoster, title);
    updateSeriesCollectionSearchIndex();
  }

  function getActiveTagSet(sectionKey) {
    if (!activeSectionTags[sectionKey]) {
      activeSectionTags[sectionKey] = new Set();
    }
    return activeSectionTags[sectionKey];
  }

  function toggleSectionTagFilter(sectionKey, tagLabel) {
    const norm = String(tagLabel || "").trim().toLowerCase();
    if (!norm) return;
    const set = getActiveTagSet(sectionKey);
    if (set.has(norm)) set.delete(norm);
    else set.add(norm);
    renderSectionTagBar(sectionKey);
    applyFilters();
  }

  function renderSectionTagBar(sectionKey) {
    const sec = getAllLinkSections().find((s) => s.key === sectionKey);
    if (!sec) return;
    const sectionEl = document.getElementById(sec.sectionId);
    const gridEl = document.getElementById(sec.gridId);
    if (!sectionEl || !gridEl) return;

    const tagCounts = new Map();
    const tagDisplay = new Map();
    gridEl.querySelectorAll(":scope > .link-card").forEach((card) => {
      getCardTags(card).forEach((tag) => {
        const key = tag.toLowerCase();
        tagCounts.set(key, (tagCounts.get(key) || 0) + 1);
        if (!tagDisplay.has(key)) tagDisplay.set(key, tag);
      });
    });

    const activeSet = getActiveTagSet(sectionKey);
    Array.from(activeSet).forEach((activeKey) => {
      if (!tagCounts.has(activeKey)) activeSet.delete(activeKey);
    });

    let bar = sectionEl.querySelector(`.tag-filter-bar[data-tag-bar="${sectionKey}"]`);
    if (tagCounts.size === 0) {
      if (bar) bar.hidden = true;
      return;
    }

    if (!bar) {
      bar = document.createElement("div");
      bar.className = "tag-filter-bar";
      bar.dataset.tagBar = sectionKey;
      bar.setAttribute("role", "group");
      bar.setAttribute("aria-label", `Filter ${sec.title} by tag`);
      sectionEl.insertBefore(bar, gridEl);
    }

    bar.hidden = false;
    bar.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = `tag-filter-chip${activeSet.size === 0 ? " is-active" : ""}`;
    allBtn.setAttribute("aria-pressed", String(activeSet.size === 0));
    allBtn.textContent = "All Tags";
    allBtn.addEventListener("click", () => {
      activeSet.clear();
      renderSectionTagBar(sectionKey);
      applyFilters();
    });
    bar.append(allBtn);

    const sortedKeys = Array.from(tagCounts.keys()).sort((a, b) =>
      compareAlpha(tagDisplay.get(a) || a, tagDisplay.get(b) || b)
    );
    sortedKeys.forEach((key) => {
      const label = tagDisplay.get(key) || key;
      const isSelected = activeSet.has(key);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `tag-filter-chip${isSelected ? " is-active" : ""}`;
      chip.setAttribute("aria-pressed", String(isSelected));
      const countSpan = document.createElement("span");
      countSpan.className = "tag-filter-count";
      countSpan.textContent = String(tagCounts.get(key) || 0);
      chip.append(document.createTextNode(`${label} `), countSpan);
      chip.addEventListener("click", () => toggleSectionTagFilter(sectionKey, label));
      bar.append(chip);
    });
  }

  function renderAllSectionTagBars() {
    getAllLinkSections().forEach((sec) => renderSectionTagBar(sec.key));
  }

  function syncModalTagPresets(sectionKey) {
    if (!addItemTagPresets) return;
    const isMedia = sectionKey === "movies" || sectionKey === "web-series";
    const presets = isMedia ? TAG_PRESETS_MEDIA : TAG_PRESETS_LINKS;
    const currentSet = new Set(parseTagsInput(addItemTagsInput?.value || "").map((t) => t.toLowerCase()));
    addItemTagPresets.innerHTML = "";
    presets.forEach((tag) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `modal-tag-preset-btn${currentSet.has(tag.toLowerCase()) ? " is-selected" : ""}`;
      btn.textContent = tag;
      btn.addEventListener("click", () => {
        if (!addItemTagsInput) return;
        const list = parseTagsInput(addItemTagsInput.value);
        const idx = list.findIndex((t) => t.toLowerCase() === tag.toLowerCase());
        if (idx >= 0) list.splice(idx, 1);
        else list.push(tag);
        addItemTagsInput.value = list.join(", ");
        syncModalTagPresets(addItemSectionSelect?.value || sectionKey);
      });
      addItemTagPresets.append(btn);
    });
  }

  function updatePosterMiniPreview(rawUrl) {
    if (!addItemPosterPreview) return;
    const safeUrl = sanitizeHttpUrl(rawUrl || "") || "";
    addItemPosterPreview.innerHTML = "";
    if (!safeUrl) {
      const span = document.createElement("span");
      span.textContent = "No Poster";
      addItemPosterPreview.append(span);
      return;
    }
    const img = document.createElement("img");
    img.src = safeUrl;
    img.alt = "Poster preview";
    img.referrerPolicy = "no-referrer";
    img.onerror = () => {
      addItemPosterPreview.innerHTML = "";
      const span = document.createElement("span");
      span.textContent = "Invalid";
      addItemPosterPreview.append(span);
    };
    addItemPosterPreview.append(img);
  }

  function applyStaticCardOverride(key) {
    const entry = staticCardRegistry.get(key);
    if (!entry) return;
    if (entry.isStaticSeries) {
      applyStaticSeriesOverride(key);
      return;
    }
    const { card, sectionKey, original } = entry;
    const override = staticOverridesData[key];
    const data = override
      ? {
          title: override.title || original.title,
          url: override.url || original.url,
          badge: override.badge || original.badge,
          desc: typeof override.desc === "string" ? override.desc : original.desc,
          category: override.category || original.category,
        }
      : original;

    const titleEl = card.querySelector(".card-title");
    if (titleEl) titleEl.textContent = data.title;

    const safeDataUrl = sanitizeHttpUrl(data.url) || sanitizeHttpUrl(original.url) || "#";
    const anchor = card.querySelector("a.primary-action");
    if (anchor) anchor.setAttribute("href", safeDataUrl);

    const copyBtn = card.querySelector(".copy-btn:not([data-action])");
    if (copyBtn) {
      copyBtn.setAttribute("data-copy", safeDataUrl);
      copyBtn.setAttribute("data-label", `${data.title} link`);
    }

    const badgeEl = card.querySelector(".badge:not([data-size-badge]):not([data-series-meta])");
    if (badgeEl) badgeEl.textContent = data.badge;

    const bodyEl = card.querySelector(".card-body");
    if (bodyEl) {
      let descEl = bodyEl.querySelector(".card-desc");
      if (data.desc) {
        if (!descEl) {
          descEl = document.createElement("p");
          descEl.className = "card-desc";
          bodyEl.append(descEl);
        }
        descEl.textContent = data.desc;
      } else if (descEl) {
        descEl.remove();
      }
    }

    const initialsEl = card.querySelector(".avatar-initials");
    if (initialsEl && !original.hasSvgAvatar) {
      initialsEl.textContent = getInitials(data.title, original.initials);
    }

    card.dataset.category = data.category;
    const effectiveTags = Array.isArray(override?.tags)
      ? normalizeTagsList(override.tags)
      : normalizeTagsList(original.tags || []);
    card.dataset.tags = effectiveTags.join(",");
    const effectivePoster = sanitizeHttpUrl(override?.poster || original.poster || "") || "";
    card.dataset.poster = effectivePoster;
    const effectiveSizeGb = normalizeSizeGb(override?.sizeGb) || normalizeSizeGb(original.sizeGb);
    if (effectiveSizeGb) card.dataset.sizeGb = String(effectiveSizeGb);
    else delete card.dataset.sizeGb;
    const secMeta = getAllLinkSections().find((s) => s.key === sectionKey);
    const sizeSearchChunk = effectiveSizeGb ? `${formatSizeGb(effectiveSizeGb)} ${effectiveSizeGb}gb` : "";
    card.dataset.search = `${secMeta?.title || sectionKey} ${data.title} ${data.badge} ${data.desc} ${effectiveTags.join(" ")} ${sizeSearchChunk}`.toLowerCase();
    applyCardSizeBadge(card, effectiveSizeGb);
    renderCardTagsUi(card, effectiveTags, sectionKey);
    applyCardPoster(card, effectivePoster, data.title);
    attachFaviconToCard(card, data.url, override?.logo || null, original.avatarClass || "");
  }

  function deleteStaticCard(card, title) {
    const key = card.dataset.cardKey;
    if (!key) return;
    const liveTitle = card.querySelector(".card-title")?.textContent?.trim() || title;
    deletedStaticKeys.add(key);
    saveDeletedStaticKeys();
    cloudSetDeletedStatic(key, true);
    card.remove();
    renderPinnedCards();
    refreshAll();
    showToast(`${liveTitle} deleted`, () => {
      deletedStaticKeys.delete(key);
      saveDeletedStaticKeys();
      cloudSetDeletedStatic(key, false);
      syncStaticCardsDomWithDeletedSet();
      renderPinnedCards();
      refreshAll();
      showToast(`${liveTitle} restored`);
    });
  }

  function initStaticCards() {
    BASE_LINK_SECTIONS.forEach((sec) => {
      const grid = document.getElementById(sec.gridId);
      if (!grid) return;
      const cards = Array.from(grid.querySelectorAll(".link-card"));
      cards.forEach((card, idx) => {
        const title = card.querySelector(".card-title")?.textContent?.trim() || `item-${idx}`;
        const key = `${sec.key}::${idx}::${title}`;
        const url = card.querySelector("a.primary-action")?.getAttribute("href") || "";
        const badge = card.querySelector(".badge:not([data-size-badge]):not([data-series-meta])")?.textContent?.trim() || sec.defaultBadge;
        const desc = card.querySelector(".card-desc")?.textContent?.trim() || "";
        const category = card.dataset.category || sec.key;
        const tags = parseTagsInput(card.dataset.tags || "");
        const poster = sanitizeHttpUrl(card.dataset.poster || "") || "";
        const sizeGb = normalizeSizeGb(card.dataset.sizeGb);
        const avatarEl = card.querySelector(".avatar");
        const hasSvgAvatar = Boolean(avatarEl && avatarEl.querySelector("svg"));
        const avatarClass = avatarEl
          ? Array.from(avatarEl.classList).find((c) => AVATAR_CLASSES.includes(c)) || ""
          : "";
        const initials = avatarEl && !hasSvgAvatar ? avatarEl.textContent.trim() : getInitials(title);

        card.dataset.cardKey = key;
        card.dataset.staticCard = "true";
        if (card.dataset.seriesCollection === "true" || card.dataset.seriesCard === "true") {
          card.querySelectorAll(".series-ep-row").forEach((row) => {
            if (row.dataset.epSizeGb && !row.dataset.epSizeGbInitial) {
              row.dataset.epSizeGbInitial = row.dataset.epSizeGb;
            }
          });
          staticCardRegistry.set(key, {
            card,
            grid,
            sectionKey: sec.key,
            nextSibling: card.nextElementSibling,
            title,
            isStaticSeries: true,
            original: { title, url: "", badge, desc, category, tags, poster, sizeGb, initials, hasSvgAvatar, avatarClass },
          });
          attachSpotlight(card);
          const headRight = card.querySelector(".series-card-head-right");
          if (headRight && !headRight.querySelector('[data-action="edit-static-series"]')) {
            const editBtn = document.createElement("button");
            editBtn.type = "button";
            editBtn.className = "series-group-action-btn";
            editBtn.dataset.action = "edit-static-series";
            editBtn.title = `Edit ${title} size, tags & poster`;
            editBtn.setAttribute("aria-label", `Edit ${title}`);
            editBtn.append(createSvgIcon("edit"));
            editBtn.addEventListener("click", (event) => {
              event.stopPropagation();
              openEditLinkModal({ type: "static-series", key });
            });
            headRight.append(editBtn);
          }
          applyStaticSeriesOverride(key);
          return;
        }
        staticCardRegistry.set(key, {
          card,
          grid,
          sectionKey: sec.key,
          nextSibling: card.nextElementSibling,
          title,
          original: { title, url, badge, desc, category, tags, poster, sizeGb, initials, hasSvgAvatar, avatarClass },
        });
        attachSpotlight(card);
        attachShareButtonToCard(card);
        attachQrButtonToCard(card);
        attachPinButtonToCard(card, key);
        attachEditButtonToCard(card, () => openEditLinkModal({ type: "static", key }));
        attachDeleteButtonToCard(card, deleteStaticCard);
        applyStaticCardOverride(key);
        if (deletedStaticKeys.has(key)) {
          card.remove();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Custom Sections & Custom Link Cards (All Sections)
     ------------------------------------------------------------------------ */
  function syncSectionSelectOptions() {
    if (!addItemSectionSelect) return;
    const prevValue = addItemSectionSelect.value;
    addItemSectionSelect.innerHTML = "";
    const allSections = getAllLinkSections();

    allSections.forEach((sec) => {
      const option = document.createElement("option");
      option.value = sec.key;
      option.textContent = `${sec.num} · ${sec.title}`;
      addItemSectionSelect.append(option);
    });

    if (allSections.some((sec) => sec.key === prevValue)) {
      addItemSectionSelect.value = prevValue;
    }
  }

  function syncCustomFilterPills() {
    if (!filterPillsWrap) return;
    filterPillsWrap.querySelectorAll('[data-custom-pill="true"]').forEach((el) => el.remove());

    customSectionsData.forEach((sec) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-pill${activeCategory === sec.key ? " is-active" : ""}`;
      btn.dataset.filter = sec.key;
      btn.dataset.customPill = "true";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(activeCategory === sec.key));

      const countSpan = document.createElement("span");
      countSpan.className = "pill-count";
      countSpan.textContent = "0";

      btn.append(document.createTextNode(`${sec.title} `), countSpan);
      filterPillsWrap.append(btn);
    });
  }

  function renderCustomSections() {
    if (!customSectionsContainer) return;
    customSectionsContainer.innerHTML = "";

    const customSections = getAllLinkSections().filter((sec) => sec.isCustom);

    customSections.forEach((sec) => {
      const sectionEl = document.createElement("section");
      sectionEl.className = "custom-link-section";
      sectionEl.id = sec.sectionId;
      sectionEl.setAttribute("aria-label", sec.title);

      const header = document.createElement("div");
      header.className = "section-header";

      const titleWrap = document.createElement("div");
      const eyebrow = document.createElement("span");
      eyebrow.className = "section-eyebrow";
      eyebrow.textContent = sec.eyebrow || "Custom Section";

      const heading = document.createElement("h2");
      heading.className = "section-title";

      const numSpan = document.createElement("span");
      numSpan.className = "section-number";
      numSpan.textContent = sec.num;

      heading.append(numSpan, document.createTextNode(` ${sec.title}`));
      titleWrap.append(eyebrow, heading);

      const controls = document.createElement("div");
      controls.className = "index-controls";

      const hint = document.createElement("span");
      hint.className = "section-hint";
      hint.id = sec.hintId;
      hint.textContent = `0 ${sec.hintSuffix}`;

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "action-chip-btn action-chip-btn--edit";
      addBtn.append(createSvgIcon("plus"), document.createTextNode("Add"));
      addBtn.addEventListener("click", () => openAddItemModal(sec.key));

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "action-chip-btn action-chip-btn--danger";
      deleteBtn.title = `Delete ${sec.title} section`;
      deleteBtn.setAttribute("aria-label", `Delete ${sec.title} section`);
      deleteBtn.append(createSvgIcon("trash"), document.createTextNode("Delete"));
      deleteBtn.addEventListener("click", () => {
        const secIndex = customSectionsData.findIndex((entry) => entry.key === sec.key);
        if (secIndex === -1) return;

        const [removedSection] = customSectionsData.splice(secIndex, 1);
        const removedItems = customItemsData.filter((item) => item.section === sec.key);
        customItemsData = customItemsData.filter((item) => item.section !== sec.key);

        if (activeCategory === sec.key || activeSectionView === sec.key) {
          activeSectionView = null;
          setActiveFilter("all");
          if (window.location.hash === `#page-${sec.key}`) {
            try {
              window.history.replaceState(null, "", window.location.pathname + window.location.search);
            } catch {
              window.location.hash = "";
            }
          }
        }

        saveCustomSections();
        saveCustomItems();
        cloudDeleteCustomSection(sec.key, removedItems);
        syncCustomFilterPills();
        syncSectionSelectOptions();
        renderCustomSections();
        renderCustomItems();
        refreshAll();

        showToast(`${removedSection.title} section deleted`, () => {
          customSectionsData.splice(secIndex, 0, removedSection);
          customItemsData.push(...removedItems);
          saveCustomSections();
          saveCustomItems();
          cloudRestoreCustomSection(removedSection, removedItems);
          syncCustomFilterPills();
          syncSectionSelectOptions();
          renderCustomSections();
          renderCustomItems();
          refreshAll();
          showToast(`${removedSection.title} section restored`);
        });
      });

      controls.append(hint, addBtn, deleteBtn);
      header.append(titleWrap, controls);

      const grid = document.createElement("div");
      grid.className = "bento-grid";
      grid.id = sec.gridId;

      const emptyNote = document.createElement("div");
      emptyNote.className = "empty-section-note";
      emptyNote.id = sec.emptyId;
      emptyNote.textContent = "No links in this section yet — click + Add to add your first link.";

      sectionEl.append(header, grid, emptyNote);
      customSectionsContainer.append(sectionEl);
    });
  }

  function createCustomLinkCard(item, idx) {
    const allSections = getAllLinkSections();
    const secMeta = allSections.find((s) => s.key === item.section) || BASE_LINK_SECTIONS[5];
    const card = document.createElement("article");
    card.className = "link-card";
    const itemTags = normalizeTagsList(item.tags || []);
    const itemPoster = sanitizeHttpUrl(item.poster || "") || "";
    const itemSizeGb = normalizeSizeGb(item.sizeGb);
    card.dataset.category = item.category || secMeta.key;
    card.dataset.tags = itemTags.join(",");
    card.dataset.poster = itemPoster;
    if (itemSizeGb) card.dataset.sizeGb = String(itemSizeGb);
    card.dataset.customItem = "true";
    card.dataset.itemId = item.id;
    const sizeSearchChunk = itemSizeGb ? `${formatSizeGb(itemSizeGb)} ${itemSizeGb}gb` : "";
    card.dataset.search = `${secMeta.title} ${item.title} ${item.badge || ""} ${item.desc || ""} ${itemTags.join(" ")} ${sizeSearchChunk}`.toLowerCase();

    const spotlight = document.createElement("div");
    spotlight.className = "card-spotlight";
    spotlight.setAttribute("aria-hidden", "true");

    const inner = document.createElement("div");
    inner.className = "card-inner";

    const top = document.createElement("div");
    top.className = "card-top";

    const avatar = document.createElement("div");
    avatar.className = `avatar ${AVATAR_CLASSES[idx % AVATAR_CLASSES.length]}`;
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = getInitials(item.title);

    const badgeGroup = document.createElement("div");
    badgeGroup.className = "badge-group";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = item.badge || secMeta.defaultBadge;
    badgeGroup.append(badge);
    top.append(avatar, badgeGroup);

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.title;
    body.append(title);

    if (item.desc) {
      const desc = document.createElement("p");
      desc.className = "card-desc";
      desc.textContent = item.desc;
      body.append(desc);
    }

    const footer = document.createElement("div");
    footer.className = "card-footer";

    const safeCustomUrl = sanitizeHttpUrl(item.url) || "#";
    const link = document.createElement("a");
    link.href = safeCustomUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "primary-action";

    const linkLabel = document.createElement("span");
    linkLabel.textContent = secMeta.actionLabel;
    link.append(linkLabel, createSvgIcon("arrow-up-right"));

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "copy-btn";
    copyBtn.title = "Copy link";
    copyBtn.setAttribute("data-copy", safeCustomUrl);
    copyBtn.setAttribute("data-label", `${item.title} link`);
    copyBtn.setAttribute("aria-label", `Copy ${item.title} link`);
    copyBtn.append(createSvgIcon("copy"));
    copyBtn.addEventListener("click", () => {
      copyValue(safeCustomUrl, `${item.title} link`);
    });

    footer.append(link, copyBtn);
    inner.append(top, body, footer);
    card.append(spotlight, inner);
    const defaultAvatarClass = AVATAR_CLASSES[idx % AVATAR_CLASSES.length];
    applyCardSizeBadge(card, itemSizeGb);
    renderCardTagsUi(card, itemTags, item.section || secMeta.key);
    applyCardPoster(card, itemPoster, item.title);
    attachSpotlight(card);
    attachFaviconToCard(card, item.url, item.logo || null, defaultAvatarClass);
    attachShareButtonToCard(card);
    attachQrButtonToCard(card);
    attachPinButtonToCard(card, item.id);
    attachEditButtonToCard(card, () => openEditLinkModal({ type: "custom", id: item.id }));
    attachDeleteButtonToCard(card, () => {
      const removedIndex = customItemsData.findIndex((entry) => entry.id === item.id);
      if (removedIndex === -1) return;
      const [removed] = customItemsData.splice(removedIndex, 1);
      saveCustomItems();
      cloudDeleteCustomItem(item.id);
      renderCustomItems();
      renderPinnedCards();
      refreshAll();
      showToast(`${item.title} deleted`, () => {
        customItemsData.splice(removedIndex, 0, removed);
        saveCustomItems();
        cloudSaveCustomItem(removed);
        renderCustomItems();
        renderPinnedCards();
        refreshAll();
        showToast(`${item.title} restored`);
      });
    });

    return card;
  }

  function isCustomSeriesItem(item) {
    return Boolean(
      item &&
      (item.section === "web-series" ||
        (item.section === "movies" &&
          (item.mediaType === "series" || (Array.isArray(item.seriesLinks) && item.seriesLinks.length > 0))))
    );
  }

  function createCustomSeriesCardEl(item, idx = 0) {
    const links = (Array.isArray(item.seriesLinks) && item.seriesLinks.length > 0
      ? item.seriesLinks
      : [{ label: "Part 1", url: item.url }]
    )
      .map((link, lIdx) => ({
        label: String(link?.label || `Part ${lIdx + 1}`).trim() || `Part ${lIdx + 1}`,
        url: sanitizeHttpUrl(link?.url || "") || "",
        sizeGb: normalizeSizeGb(link?.sizeGb),
      }))
      .filter((link) => Boolean(link.url));

    const partsSizeSum = computePartsSizeSum(links.map((l) => l.sizeGb));
    const itemSizeGb = normalizeSizeGb(item.sizeGb) || partsSizeSum;

    const card = document.createElement("article");
    card.className = "link-card link-card--series-card";
    if (links.length >= 4) card.classList.add("link-card--series-wide");
    const itemTags = normalizeTagsList(item.tags || []);
    const itemPoster = sanitizeHttpUrl(item.poster || "") || "";
    card.dataset.category = "web-series";
    card.dataset.tags = itemTags.join(",");
    card.dataset.poster = itemPoster;
    if (itemSizeGb) card.dataset.sizeGb = String(itemSizeGb);
    card.dataset.seriesCard = "true";
    card.dataset.seriesCollection = "true";
    card.dataset.customItem = "true";
    card.dataset.customSeriesItem = "true";
    card.dataset.itemId = item.id;
    const partSearchChunks = links.map((l) => `${l.label} ${l.sizeGb ? formatSizeGb(l.sizeGb) : ""}`).join(" ");
    const sizeSearchChunk = itemSizeGb ? `${formatSizeGb(itemSizeGb)} ${itemSizeGb}gb` : "";
    card.dataset.search = `series web series ${item.title} ${partSearchChunks} ${item.desc || ""} ${item.badge || ""} ${itemTags.join(" ")} ${sizeSearchChunk}`.toLowerCase();

    const spotlight = document.createElement("div");
    spotlight.className = "card-spotlight";
    spotlight.setAttribute("aria-hidden", "true");

    const inner = document.createElement("div");
    inner.className = "card-inner";

    const top = document.createElement("div");
    top.className = "card-top";

    const avatar = document.createElement("div");
    const fallbackClass = AVATAR_CLASSES[idx % AVATAR_CLASSES.length] || "avatar--amber";
    avatar.className = `avatar ${fallbackClass}`;
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "JM";
    if (item.logo) {
      applyLogoConfigToAvatar(avatar, item.url || "", item.logo, { fallbackClass, initials: "JM" });
    }

    const badgeGroup = document.createElement("div");
    badgeGroup.className = "badge-group";

    const partsBadge = document.createElement("span");
    partsBadge.className = "badge badge--accent";
    partsBadge.dataset.seriesMeta = "parts";
    partsBadge.textContent = `${links.length} ${links.length === 1 ? "Part" : "Parts"}`;

    const typeBadge = document.createElement("span");
    typeBadge.className = "badge";
    typeBadge.textContent = item.badge || "Series";

    badgeGroup.append(partsBadge, typeBadge);
    top.append(avatar, badgeGroup);

    const body = document.createElement("div");
    body.className = "card-body series-card-body";

    const head = document.createElement("div");
    head.className = "series-card-head";

    const titleEl = document.createElement("h3");
    titleEl.className = "card-title";
    titleEl.textContent = item.title;

    const headRight = document.createElement("div");
    headRight.className = "series-card-head-right";

    const summaryEl = document.createElement("span");
    summaryEl.className = "series-collection-summary";
    summaryEl.setAttribute("data-series-summary", "");
    summaryEl.textContent = `0/${links.length} watched`;

    const actions = document.createElement("div");
    actions.className = "series-group-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "series-group-action-btn";
    editBtn.title = `Edit ${item.title}`;
    editBtn.setAttribute("aria-label", `Edit ${item.title}`);
    editBtn.append(createSvgIcon("edit"));
    editBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      openEditLinkModal({ type: "custom", id: item.id });
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "series-group-action-btn series-group-action-btn--danger";
    deleteBtn.title = `Delete ${item.title}`;
    deleteBtn.setAttribute("aria-label", `Delete ${item.title}`);
    deleteBtn.append(createSvgIcon("trash"));
    deleteBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const removedIndex = customItemsData.findIndex((entry) => entry.id === item.id);
      if (removedIndex === -1) return;
      const [removed] = customItemsData.splice(removedIndex, 1);
      saveCustomItems();
      cloudDeleteCustomItem(item.id);
      renderCustomItems();
      renderPinnedCards();
      refreshAll();
      showToast(`${item.title} deleted`, () => {
        customItemsData.splice(removedIndex, 0, removed);
        saveCustomItems();
        cloudSaveCustomItem(removed);
        renderCustomItems();
        renderPinnedCards();
        refreshAll();
        showToast(`${item.title} restored`);
      });
    });

    actions.append(editBtn, deleteBtn);
    headRight.append(summaryEl, actions);
    head.append(titleEl, headRight);
    body.append(head);

    if (item.desc) {
      const descEl = document.createElement("p");
      descEl.className = "card-desc";
      descEl.textContent = item.desc;
      body.append(descEl);
    }

    const list = document.createElement("div");
    list.className = "series-ep-list";
    if (links.length >= 4) list.classList.add("series-ep-list--two-col");

    links.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "series-ep-row";
      row.dataset.epShow = item.title;
      row.dataset.epLabel = entry.label;
      row.dataset.epSearch = `${item.title} ${entry.label} ${item.desc || ""} series web series`.toLowerCase();

      const labelEl = document.createElement("span");
      labelEl.className = "series-ep-title";
      labelEl.textContent = entry.label;

      if (entry.sizeGb) {
        row.dataset.epSizeGb = String(entry.sizeGb);
        row.dataset.epSearch = `${row.dataset.epSearch} ${formatSizeGb(entry.sizeGb)} ${entry.sizeGb}gb`.toLowerCase();
      }

      const rowActions = document.createElement("div");
      rowActions.className = "series-ep-actions";

      const watchBtn = document.createElement("button");
      watchBtn.type = "button";
      watchBtn.className = "series-ep-watch-btn";
      watchBtn.dataset.action = "toggle-series-ep-watched";
      watchBtn.title = "Mark as Watched";
      watchBtn.setAttribute("aria-pressed", "false");
      watchBtn.setAttribute("aria-label", `Mark ${item.title} ${entry.label} as watched`);

      const openLink = document.createElement("a");
      openLink.href = entry.url;
      openLink.target = "_blank";
      openLink.rel = "noopener noreferrer";
      openLink.className = "series-ep-open";
      openLink.setAttribute("aria-label", `View ${item.title} ${entry.label}`);
      const openText = document.createElement("span");
      openText.textContent = "View";
      openLink.append(openText, createSvgIcon("arrow-up-right"));

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "series-ep-copy";
      copyBtn.title = "Copy link";
      copyBtn.setAttribute("data-copy", entry.url);
      copyBtn.setAttribute("data-label", `${item.title} ${entry.label} link`);
      copyBtn.setAttribute("aria-label", `Copy ${item.title} ${entry.label} link`);
      copyBtn.append(createSvgIcon("copy"));
      copyBtn.addEventListener("click", () => {
        copyValue(entry.url, `${item.title} ${entry.label} link`);
      });

      rowActions.append(watchBtn, openLink, copyBtn);
      row.append(labelEl, rowActions);
      if (entry.sizeGb) applySeriesRowSizeUi(row, entry.sizeGb);
      list.append(row);
    });

    body.append(list);
    applyCardSizeBadge(card, itemSizeGb);
    renderCardTagsUi(card, itemTags, "web-series");
    inner.append(top, body);
    applyCardPoster(card, itemPoster, item.title);
    card.append(spotlight, inner);
    attachSpotlight(card);
    return card;
  }

  function updateSeriesCollectionSearchIndex() {
    document.querySelectorAll('#webSeriesGrid .link-card[data-series-card="true"], #webSeriesGrid .link-card--series-collection').forEach((card) => {
      const title = card.querySelector(".card-title")?.textContent?.trim() || "";
      const tags = (card.dataset.tags || "").replace(/,/g, " ");
      const cardSize = normalizeSizeGb(card.dataset.sizeGb);
      const chunks = ["series", "web series", title, tags, "hubcloud"];
      if (cardSize) chunks.push(formatSizeGb(cardSize), `${cardSize}gb`);
      card.querySelectorAll(".series-ep-row").forEach((row) => {
        if (row.dataset.epSearch) chunks.push(row.dataset.epSearch);
        const rowSize = normalizeSizeGb(row.dataset.epSizeGb);
        if (rowSize) chunks.push(formatSizeGb(rowSize), `${rowSize}gb`);
      });
      card.dataset.search = chunks.join(" ").toLowerCase();
    });
  }

  function renderCustomItems() {
    const allSections = getAllLinkSections();
    allSections.forEach((sec) => {
      const grid = document.getElementById(sec.gridId);
      if (!grid) return;
      grid.querySelectorAll('[data-custom-item="true"]').forEach((el) => el.remove());
    });

    const webSeriesGrid = document.getElementById("webSeriesGrid");

    customItemsData.forEach((item, idx) => {
      if (isCustomSeriesItem(item) && webSeriesGrid) {
        webSeriesGrid.append(createCustomSeriesCardEl(item, idx));
        return;
      }
      const secMeta = allSections.find((s) => s.key === item.section);
      const grid = secMeta ? document.getElementById(secMeta.gridId) : null;
      if (grid) {
        grid.append(createCustomLinkCard(item, idx));
      }
    });
    updateSeriesCollectionSearchIndex();
    syncPinButtonsUi();
  }

  /* ------------------------------------------------------------------------
     Render Password Cards (with Add & Delete)
     ------------------------------------------------------------------------ */
  function maskPassword(value) {
    const len = Math.max(8, Math.min(value.length, 18));
    return "•".repeat(len);
  }

  const PASSWORD_LOCAL_LOGOS = [
    { keys: ["ai studio", "aistudio"], src: "logos/ai-studio.png" },
    { keys: ["instagram", "insta", "ig"], src: "logos/instagram.webp" },
    { keys: ["linkedin"], src: "logos/linkedin.png" },
    { keys: ["google", "gmail"], src: "logos/google-new.svg" },
    { keys: ["facebook", "fb"], src: "logos/facebook.png" },
    { keys: ["saurashtra"], src: "logos/su.png" },
    { keys: ["github1s"], src: "logos/github1s.svg" },
    { keys: ["gitdiagram"], src: "logos/gitdiagram.svg" },
    { keys: ["gitingest"], src: "logos/gitingest.svg" },
    { keys: ["gitreverse"], src: "logos/gitreverse.png" },
    { keys: ["deepwiki"], src: "logos/deepwiki.png" },
    { keys: ["github"], src: "logos/github.svg" },
    { keys: ["rsaa", "rosary"], src: "logos/rsaa.png" },
    { keys: ["stitch"], src: "logos/stitch.png" },
    { keys: ["netacad", "cisco"], src: "logos/netacad.png" },
    { keys: ["jiopc", "embibe"], src: "logos/jiopc-embibe.ico" },
    { keys: ["air suvidha", "airsuvidha"], src: "logos/air-suvidha.png" },
    { keys: ["digi yatra", "digiyatra"], src: "logos/digi-yatra.ico" },
    { keys: ["fti-ttp", "ftittp"], src: "logos/fti-ttp.png" },
    { keys: ["trai", "myspeed"], src: "logos/trai-myspeed.png" },
    { keys: ["motionsites"], src: "logos/motionsites.png" },
    { keys: ["arena.ai", "lmarena", "arena ai"], src: "logos/arena-ai.png" },
    { keys: ["rabex"], src: "logos/rabex.png" },
    { keys: ["quickref"], src: "logos/quickref.png" },
    { keys: ["designprompts"], src: "logos/designprompts.svg" },
    { keys: ["thugtv"], src: "logos/thugtv.png" },
    { keys: ["mkvbase"], src: "logos/mkvbase.png" },
    { keys: ["kartoons"], src: "logos/kartoons.png" },
    { keys: ["mindblown"], src: "logos/mindblown-ai.png" },
  ];

  const PASSWORD_SERVICE_DOMAINS = [
    // AI & Dev Tools
    ["google ai studio", "aistudio.google.com"],
    ["stack overflow", "stackoverflow.com"],
    ["stackoverflow", "stackoverflow.com"],
    ["hugging face", "huggingface.co"],
    ["huggingface", "huggingface.co"],
    ["digitalocean", "digitalocean.com"],
    ["geeksforgeeks", "geeksforgeeks.org"],
    ["chatgpt", "chatgpt.com"],
    ["openai", "openai.com"],
    ["claude", "claude.ai"],
    ["anthropic", "anthropic.com"],
    ["gemini", "gemini.google.com"],
    ["perplexity", "perplexity.ai"],
    ["copilot", "copilot.microsoft.com"],
    ["deepseek", "deepseek.com"],
    ["grok", "grok.com"],
    ["mistral", "mistral.ai"],
    ["midjourney", "midjourney.com"],
    ["gitlab", "gitlab.com"],
    ["bitbucket", "bitbucket.org"],
    ["vercel", "vercel.com"],
    ["netlify", "netlify.com"],
    ["render", "render.com"],
    ["railway", "railway.app"],
    ["heroku", "heroku.com"],
    ["firebase", "firebase.google.com"],
    ["supabase", "supabase.com"],
    ["cloudflare", "cloudflare.com"],
    ["docker", "docker.com"],
    ["npmjs", "npmjs.com"],
    ["npm", "npmjs.com"],
    ["pypi", "pypi.org"],
    ["aws", "aws.amazon.com"],
    ["azure", "azure.microsoft.com"],
    ["leetcode", "leetcode.com"],
    ["hackerrank", "hackerrank.com"],
    ["codechef", "codechef.com"],
    ["codeforces", "codeforces.com"],
    ["kaggle", "kaggle.com"],
    ["replit", "replit.com"],
    ["codepen", "codepen.io"],
    ["figma", "figma.com"],
    ["canva", "canva.com"],
    ["notion", "notion.so"],
    ["obsidian", "obsidian.md"],
    ["linear", "linear.app"],
    ["jira", "atlassian.com"],
    ["atlassian", "atlassian.com"],
    ["trello", "trello.com"],
    ["asana", "asana.com"],
    ["postman", "postman.com"],
    ["shopify", "shopify.com"],
    ["wordpress", "wordpress.com"],
    ["godaddy", "godaddy.com"],
    ["namecheap", "namecheap.com"],
    ["hostinger", "hostinger.com"],
    ["adobe", "adobe.com"],
    ["cursor", "cursor.com"],
    // Social & Messaging
    ["whatsapp", "whatsapp.com"],
    ["telegram", "telegram.org"],
    ["snapchat", "snapchat.com"],
    ["twitter", "x.com"],
    ["threads", "threads.net"],
    ["reddit", "reddit.com"],
    ["discord", "discord.com"],
    ["pinterest", "pinterest.com"],
    ["tiktok", "tiktok.com"],
    ["quora", "quora.com"],
    ["medium", "medium.com"],
    ["substack", "substack.com"],
    ["tumblr", "tumblr.com"],
    ["signal", "signal.org"],
    ["bluesky", "bsky.app"],
    ["skype", "skype.com"],
    ["slack", "slack.com"],
    ["zoom", "zoom.us"],
    ["teams", "teams.microsoft.com"],
    ["truecaller", "truecaller.com"],
    ["x", "x.com"],
    // Email, Cloud & Productivity
    ["protonmail", "proton.me"],
    ["proton", "proton.me"],
    ["outlook", "outlook.com"],
    ["hotmail", "outlook.com"],
    ["onedrive", "onedrive.live.com"],
    ["microsoft", "microsoft.com"],
    ["yahoo", "yahoo.com"],
    ["icloud", "icloud.com"],
    ["apple", "apple.com"],
    ["zoho", "zoho.com"],
    ["dropbox", "dropbox.com"],
    ["mega", "mega.nz"],
    ["evernote", "evernote.com"],
    ["bitwarden", "bitwarden.com"],
    ["1password", "1password.com"],
    ["lastpass", "lastpass.com"],
    ["nordvpn", "nordvpn.com"],
    ["expressvpn", "expressvpn.com"],
    ["wikipedia", "wikipedia.org"],
    ["mozilla", "mozilla.org"],
    ["firefox", "mozilla.org"],
    ["brave", "brave.com"],
    ["opera", "opera.com"],
    // Streaming & Entertainment
    ["youtube music", "music.youtube.com"],
    ["youtube", "youtube.com"],
    ["yt", "youtube.com"],
    ["netflix", "netflix.com"],
    ["prime video", "primevideo.com"],
    ["primevideo", "primevideo.com"],
    ["jiohotstar", "hotstar.com"],
    ["hotstar", "hotstar.com"],
    ["disney", "disneyplus.com"],
    ["sonyliv", "sonyliv.com"],
    ["zee5", "zee5.com"],
    ["jiocinema", "jiocinema.com"],
    ["spotify", "spotify.com"],
    ["jiosaavn", "jiosaavn.com"],
    ["saavn", "jiosaavn.com"],
    ["gaana", "gaana.com"],
    ["soundcloud", "soundcloud.com"],
    ["twitch", "twitch.tv"],
    ["crunchyroll", "crunchyroll.com"],
    ["imdb", "imdb.com"],
    ["bookmyshow", "bookmyshow.com"],
    // Shopping, Food & Travel
    ["amazon", "amazon.in"],
    ["flipkart", "flipkart.com"],
    ["myntra", "myntra.com"],
    ["meesho", "meesho.com"],
    ["ajio", "ajio.com"],
    ["nykaa", "nykaa.com"],
    ["tatacliq", "tatacliq.com"],
    ["snapdeal", "snapdeal.com"],
    ["ebay", "ebay.com"],
    ["aliexpress", "aliexpress.com"],
    ["zomato", "zomato.com"],
    ["swiggy", "swiggy.com"],
    ["blinkit", "blinkit.com"],
    ["zepto", "zeptonow.com"],
    ["bigbasket", "bigbasket.com"],
    ["dominos", "dominos.co.in"],
    ["uber", "uber.com"],
    ["ola", "olacabs.com"],
    ["rapido", "rapido.bike"],
    ["makemytrip", "makemytrip.com"],
    ["goibibo", "goibibo.com"],
    ["cleartrip", "cleartrip.com"],
    ["irctc", "irctc.co.in"],
    ["airbnb", "airbnb.com"],
    ["booking", "booking.com"],
    ["oyo", "oyorooms.com"],
    // Payments, Banking & Finance
    ["google pay", "pay.google.com"],
    ["gpay", "pay.google.com"],
    ["phonepe", "phonepe.com"],
    ["paytm", "paytm.com"],
    ["paypal", "paypal.com"],
    ["stripe", "stripe.com"],
    ["razorpay", "razorpay.com"],
    ["mobikwik", "mobikwik.com"],
    ["freecharge", "freecharge.in"],
    ["cred", "cred.club"],
    ["wise", "wise.com"],
    ["revolut", "revolut.com"],
    ["sbi", "onlinesbi.sbi"],
    ["hdfc", "hdfcbank.com"],
    ["icici", "icicibank.com"],
    ["axis bank", "axisbank.com"],
    ["axisbank", "axisbank.com"],
    ["kotak", "kotak.com"],
    ["pnb", "pnbindia.in"],
    ["canara", "canarabank.com"],
    ["indusind", "indusind.com"],
    ["idfc", "idfcfirstbank.com"],
    ["zerodha", "zerodha.com"],
    ["kite", "kite.zerodha.com"],
    ["groww", "groww.in"],
    ["upstox", "upstox.com"],
    ["angelone", "angelone.in"],
    ["coinbase", "coinbase.com"],
    ["binance", "binance.com"],
    ["wazirx", "wazirx.com"],
    ["coindcx", "coindcx.com"],
    // Gov, Telecom & Learning
    ["digilocker", "digilocker.gov.in"],
    ["uidai", "uidai.gov.in"],
    ["aadhaar", "uidai.gov.in"],
    ["aadhar", "uidai.gov.in"],
    ["epfo", "epfindia.gov.in"],
    ["umang", "web.umang.gov.in"],
    ["mygov", "mygov.in"],
    ["incometax", "incometax.gov.in"],
    ["parivahan", "parivahan.gov.in"],
    ["airtel", "airtel.in"],
    ["jio", "jio.com"],
    ["bsnl", "bsnl.co.in"],
    ["vi", "myvi.in"],
    ["coursera", "coursera.org"],
    ["udemy", "udemy.com"],
    ["edx", "edx.org"],
    ["khan academy", "khanacademy.org"],
    ["duolingo", "duolingo.com"],
    ["unacademy", "unacademy.com"],
    ["physicswallah", "pw.live"],
    ["nptel", "nptel.ac.in"],
    // Gaming & Hardware
    ["epic games", "epicgames.com"],
    ["epicgames", "epicgames.com"],
    ["steam", "steampowered.com"],
    ["playstation", "playstation.com"],
    ["psn", "playstation.com"],
    ["xbox", "xbox.com"],
    ["nintendo", "nintendo.com"],
    ["roblox", "roblox.com"],
    ["minecraft", "minecraft.net"],
    ["chess.com", "chess.com"],
    ["chess", "chess.com"],
    ["valorant", "playvalorant.com"],
    ["riot", "riotgames.com"],
    ["ubisoft", "ubisoft.com"],
    ["blizzard", "blizzard.com"],
    ["battlenet", "battle.net"],
    ["samsung", "samsung.com"],
    ["oneplus", "oneplus.in"],
    ["xiaomi", "mi.com"],
    ["realme", "realme.com"],
    ["oppo", "oppo.com"],
    ["vivo", "vivo.com"],
    ["nothing", "nothing.tech"],
    ["dell", "dell.com"],
    ["lenovo", "lenovo.com"],
    ["nvidia", "nvidia.com"],
    ["amd", "amd.com"],
    ["intel", "intel.com"],
    ["hp", "hp.com"],
    ["terabox", "terabox.com"],
    ["rediffmail", "rediff.com"],
    ["rediff", "rediff.com"],
    ["naukri", "naukri.com"],
    ["internshala", "internshala.com"],
    ["unstop", "unstop.com"],
    ["ea", "ea.com"],
  ];

  const COMMON_PASSWORD_TLDS = new Set([
    "com", "in", "org", "net", "io", "ai", "co", "gov", "edu", "ac", "me",
    "dev", "app", "tech", "site", "xyz", "info", "biz", "club", "live",
    "online", "store", "shop", "tv", "st", "to", "so", "md", "nz", "uk",
    "us", "ca", "de", "fr", "jp", "au", "eu", "gg", "fm", "ly", "be", "ch",
    "cc", "pro", "cloud", "pages", "sbi", "bank", "bike", "mov", "sh", "gl",
  ]);

  function escapeRegexToken(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function matchesServiceKey(text, key) {
    if (!key) return false;
    if (key.length <= 5 || !/^[a-z0-9]{6,}$/i.test(key)) {
      const re = new RegExp(`(?:^|[^a-z0-9])${escapeRegexToken(key)}(?:$|[^a-z0-9])`, "i");
      return re.test(text);
    }
    return text.includes(key);
  }

  function hasCommonTld(hostname) {
    const parts = String(hostname || "").toLowerCase().split(".");
    if (parts.length < 2) return false;
    return COMMON_PASSWORD_TLDS.has(parts[parts.length - 1]);
  }

  function extractEmbeddedHostname(raw, { includeEmail = true } = {}) {
    // Explicit http(s) URL anywhere in label (allows any valid TLD)
    const urlMatch = raw.match(/https?:\/\/[^\s)\]]+/i);
    if (urlMatch && urlMatch[0]) {
      const host = extractValidHostname(urlMatch[0]);
      if (host) return host;
    }

    // Bare domain (whole label or embedded), guarded by common TLDs to avoid matching "Mr.Smith"
    const direct = extractValidHostname(raw);
    if (direct && hasCommonTld(direct) && !raw.includes("@")) return direct;

    const domainMatch = raw.match(/(?:^|[\s([{"'])((?:[a-z0-9-]+\.)+[a-z]{2,})(?:[/?#:\s)\]}"']|$)/i);
    if (domainMatch && domainMatch[1]) {
      const host = extractValidHostname(domainMatch[1]);
      if (host && hasCommonTld(host)) return host;
    }

    // Email address inside label (used as fallback after service name matching)
    if (includeEmail) {
      const emailMatch = raw.match(/[a-z0-9._%+-]+@([a-z0-9.-]+\.[a-z]{2,})/i);
      if (emailMatch && emailMatch[1]) {
        const host = extractValidHostname(emailMatch[1]);
        if (host) return host;
      }
    }

    return "";
  }

  function findDirectoryLinkHostname(labelText) {
    const clean = labelText.toLowerCase().trim();
    if (clean.length < 3) return "";

    const matches = (title, href) => {
      const normTitle = String(title || "").toLowerCase().trim();
      if (!normTitle || !href) return "";
      if (normTitle === clean || (normTitle.length >= 3 && clean.includes(normTitle))) {
        return extractValidHostname(href);
      }
      return "";
    };

    for (const item of customItemsData) {
      const host = matches(item?.title, item?.url);
      if (host) return host;
    }

    const staticCards = document.querySelectorAll(".link-card[href]");
    for (const card of staticCards) {
      const title = card.querySelector(".card-title")?.textContent || card.dataset.title || "";
      const host = matches(title, card.getAttribute("href"));
      if (host) return host;
    }

    return "";
  }

  function getPasswordServiceLogo(label) {
    const raw = String(label || "").trim();
    const text = raw.toLowerCase();
    if (!text) return null;

    const toLogoResult = (hostname) => {
      const firstCandidate = getSiteLogoCandidates(hostname)[0];
      if (firstCandidate && !firstCandidate.startsWith("http")) {
        return { src: firstCandidate, hostname };
      }
      return { hostname };
    };

    // 1. Explicit URL or embedded domain takes priority (excluding email domains so "Instagram (me@gmail.com)" keeps Instagram)
    const embeddedHost = extractEmbeddedHostname(raw, { includeEmail: false });
    if (embeddedHost) {
      return toLogoResult(embeddedHost);
    }

    // 2. Local bundled logos (offline-safe & instant)
    for (const item of PASSWORD_LOCAL_LOGOS) {
      if (item.keys.some((key) => matchesServiceKey(text, key))) {
        return { src: item.src };
      }
    }

    // 3. Popular global & Indian services -> favicon lookup
    for (const [key, domain] of PASSWORD_SERVICE_DOMAINS) {
      if (matchesServiceKey(text, key)) {
        return toLogoResult(domain);
      }
    }

    // 4. Match against user's own saved / directory links
    const dirHost = findDirectoryLinkHostname(text);
    if (dirHost) {
      return toLogoResult(dirHost);
    }

    // 5. Fallback to email domain if label is an email (e.g. "me@outlook.com")
    const emailHost = extractEmbeddedHostname(raw, { includeEmail: true });
    if (emailHost) {
      return toLogoResult(emailHost);
    }

    return null;
  }

  function renderPasswordLogoInto(logoWrap, label) {
    if (!logoWrap) return;
    const rawLabel = String(label || "").trim();
    const serviceLogo = getPasswordServiceLogo(rawLabel);
    const nextKey = serviceLogo
      ? `${serviceLogo.src || ""}|${serviceLogo.hostname || ""}`
      : `init|${getInitials(rawLabel || "PW")}`;

    if (logoWrap.dataset.logoKey === nextKey) return;
    logoWrap.dataset.logoKey = nextKey;
    logoWrap.innerHTML = "";
    logoWrap.classList.remove("is-logo-wide");

    const showInitials = () => {
      logoWrap.innerHTML = "";
      logoWrap.classList.remove("is-logo-wide");
      logoWrap.textContent = getInitials(rawLabel || "PW");
    };

    const tryHostnameLogo = (hostname) => {
      const logoImg = document.createElement("img");
      logoImg.alt = "";
      logoImg.decoding = "async";
      logoImg.referrerPolicy = "no-referrer";
      logoWrap.append(logoImg);
      applyAutoSiteLogo(logoImg, hostname, {
        onExhausted: () => {
          logoImg.remove();
          showInitials();
        },
      });
    };

    if (serviceLogo?.src) {
      const attachLogoSrc = (srcUrl, checkConnected = true) => {
        if ((checkConnected && !logoWrap.isConnected) || logoWrap.dataset.logoKey !== nextKey) return;
        const logoImg = document.createElement("img");
        logoImg.alt = "";
        logoImg.decoding = "async";
        logoImg.addEventListener("load", () => {
          if (!logoImg.isConnected) return;
          if (logoImg.naturalWidth > 0) {
            syncLogoFitClass(logoWrap, logoImg);
          } else if (serviceLogo.hostname) {
            logoImg.remove();
            tryHostnameLogo(serviceLogo.hostname);
          } else {
            showInitials();
          }
        });
        logoImg.addEventListener("error", () => {
          if (!logoImg.isConnected) return;
          logoImg.remove();
          if (serviceLogo.hostname) {
            tryHostnameLogo(serviceLogo.hostname);
          } else {
            showInitials();
          }
        });
        logoWrap.append(logoImg);
        logoImg.src = srcUrl;
      };

      if (isLocalLogoPath(serviceLogo.src)) {
        const immediate = resolveCloudLogoDataUrl(serviceLogo.src);
        if (immediate) {
          attachLogoSrc(immediate, false);
          return;
        }
        whenCloudLogosReady(() => {
          if (!logoWrap.isConnected || logoWrap.dataset.logoKey !== nextKey) return;
          const resolved = resolveCloudLogoDataUrl(serviceLogo.src);
          if (resolved) {
            attachLogoSrc(resolved, true);
          } else if (serviceLogo.hostname) {
            tryHostnameLogo(serviceLogo.hostname);
          } else {
            showInitials();
          }
        });
        return;
      }

      attachLogoSrc(serviceLogo.src, false);
      return;
    }

    if (serviceLogo?.hostname) {
      tryHostnameLogo(serviceLogo.hostname);
      return;
    }

    showInitials();
  }

  function renderPasswords() {
    if (!passwordsGrid) return;
    passwordsGrid.innerHTML = "";
    syncVaultSecurityUi();

    if (isVaultLocked()) {
      const lockedCard = document.createElement("div");
      lockedCard.className = "vault-locked-card";
      lockedCard.dataset.category = "password";

      const iconWrap = document.createElement("div");
      iconWrap.className = "vault-locked-icon";
      const lockSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      lockSvg.setAttribute("viewBox", "0 0 24 24");
      lockSvg.setAttribute("fill", "none");
      lockSvg.setAttribute("stroke", "currentColor");
      lockSvg.setAttribute("stroke-width", "2");
      lockSvg.setAttribute("stroke-linecap", "round");
      lockSvg.setAttribute("stroke-linejoin", "round");
      lockSvg.setAttribute("aria-hidden", "true");
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", "3");
      rect.setAttribute("y", "11");
      rect.setAttribute("width", "18");
      rect.setAttribute("height", "11");
      rect.setAttribute("rx", "2");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M7 11V7a5 5 0 0 1 10 0v4");
      lockSvg.append(rect, path);
      iconWrap.append(lockSvg);

      const title = document.createElement("h3");
      title.className = "vault-locked-title";
      title.textContent = "Vault Encrypted & Locked";

      const desc = document.createElement("p");
      desc.className = "vault-locked-desc";
      desc.textContent = "Your saved passwords are encrypted with AES-256-GCM. Enter your master passphrase to unlock.";

      const form = document.createElement("form");
      form.className = "vault-unlock-form";

      const passInput = document.createElement("input");
      passInput.type = "password";
      passInput.className = "modal-input";
      passInput.id = "vaultUnlockInput";
      passInput.placeholder = "Master passphrase";
      passInput.setAttribute("aria-label", "Master passphrase to unlock vault");
      passInput.autocomplete = "current-password";
      passInput.required = true;

      const unlockBtn = document.createElement("button");
      unlockBtn.type = "submit";
      unlockBtn.className = "save-btn";
      unlockBtn.textContent = "Unlock";

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const passphrase = passInput.value;
        if (!passphrase) return;
        if (!supportsWebCrypto()) {
          showToast("Unlock requires HTTPS or localhost");
          return;
        }
        unlockBtn.disabled = true;
        unlockBtn.textContent = "Unlocking…";
        try {
          const salt = base64ToBytes(vaultEncEnvelope.salt);
          const iter = Number(vaultEncEnvelope.iter) || VAULT_KDF_ITERATIONS;
          const key = await deriveVaultKey(passphrase, salt, iter);
          const cards = await decryptCardsWithKey(vaultEncEnvelope, key);
          vaultCryptoKey = key;
          passwordCardsData = cards;
          resetVaultAutoLockTimer();
          renderPasswords();
          refreshAll();
          showToast("Vault unlocked");
        } catch {
          passInput.value = "";
          passInput.focus();
          showToast("Incorrect master passphrase");
        } finally {
          unlockBtn.disabled = false;
          unlockBtn.textContent = "Unlock";
        }
      });

      form.append(passInput, unlockBtn);
      lockedCard.append(iconWrap, title, desc, form);
      passwordsGrid.append(lockedCard);
      return;
    }

    passwordCardsData.forEach((cardData, idx) => {
      const entries = Array.isArray(cardData.entries) ? cardData.entries : [];
      const isRevealed = revealedCards.has(cardData.id);
      const filledCount = entries.filter((e) => String(e?.value || "").trim() !== "").length;
      const searchTerms = [
        cardData.title,
        "password",
        ...entries.map((e) => String(e?.label || "")),
      ]
        .join(" ")
        .toLowerCase();

      const card = document.createElement("article");
      card.className = `password-card${cardData.wide ? " password-card--wide" : ""}`;
      card.dataset.category = "password";
      card.dataset.search = searchTerms;
      card.style.animationDelay = `${0.05 * idx}s`;

      const spotlight = document.createElement("div");
      spotlight.className = "card-spotlight";
      spotlight.setAttribute("aria-hidden", "true");

      const inner = document.createElement("div");
      inner.className = "card-inner";

      const head = document.createElement("div");
      head.className = "password-card-head";

      const identity = document.createElement("div");
      identity.className = "password-card-identity";

      const avatar = document.createElement("div");
      const safeAvatarClass = AVATAR_CLASSES.includes(cardData.avatarClass)
        ? cardData.avatarClass
        : AVATAR_CLASSES[0];
      avatar.className = `avatar ${safeAvatarClass}`;
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = cardData.initials;

      const titleGroup = document.createElement("div");
      const titleEl = document.createElement("h3");
      titleEl.className = "card-title";
      titleEl.textContent = cardData.title;

      const descEl = document.createElement("p");
      descEl.className = "card-desc";
      descEl.textContent = `${filledCount} of ${entries.length} saved`;

      titleGroup.append(titleEl, descEl);
      identity.append(avatar, titleGroup);

      const actions = document.createElement("div");
      actions.className = "password-card-actions";

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "action-chip-btn";
      toggleBtn.append(
        createSvgIcon(isRevealed ? "eye-off" : "eye"),
        document.createTextNode(isRevealed ? "Hide" : "Show")
      );
      toggleBtn.addEventListener("click", () => {
        if (revealedCards.has(cardData.id)) {
          revealedCards.delete(cardData.id);
        } else {
          revealedCards.add(cardData.id);
        }
        renderPasswords();
        refreshAll();
      });

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "action-chip-btn action-chip-btn--edit";
      editBtn.append(createSvgIcon("edit"), document.createTextNode("Edit"));
      editBtn.addEventListener("click", () => {
        openEditModal(cardData.id);
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "action-chip-btn action-chip-btn--danger";
      deleteBtn.title = `Delete ${cardData.title}`;
      deleteBtn.setAttribute("aria-label", `Delete ${cardData.title}`);
      deleteBtn.append(createSvgIcon("trash"), document.createTextNode("Delete"));
      deleteBtn.addEventListener("click", () => {
        const removedIndex = passwordCardsData.findIndex((c) => c.id === cardData.id);
        if (removedIndex === -1) return;
        const [removed] = passwordCardsData.splice(removedIndex, 1);
        savePasswords();
        cloudDeletePasswordCard(cardData.id);
        renderPasswords();
        refreshAll();
        showToast(`${cardData.title} deleted`, () => {
          passwordCardsData.splice(removedIndex, 0, removed);
          savePasswords();
          cloudSavePasswordCard(removed);
          renderPasswords();
          refreshAll();
          showToast(`${cardData.title} restored`);
        });
      });

      actions.append(toggleBtn, editBtn, deleteBtn);
      head.append(identity, actions);

      const rowsWrap = document.createElement("div");
      rowsWrap.className = "password-rows";

      [...cardData.entries]
        .sort((a, b) => compareAlpha(a.label, b.label))
        .forEach((entry) => {
        const row = document.createElement("div");
        row.className = "password-row";

        const main = document.createElement("div");
        main.className = "password-row-main";

        const logoWrap = document.createElement("div");
        logoWrap.className = "password-row-logo";
        logoWrap.setAttribute("aria-hidden", "true");
        renderPasswordLogoInto(logoWrap, entry.label);

        const info = document.createElement("div");
        info.className = "password-row-info";

        const serviceLabel = document.createElement("span");
        serviceLabel.className = "password-service";
        serviceLabel.textContent = entry.label || "Account";

        const valueEl = document.createElement("span");
        const entryValue = String(entry?.value || "");
        const hasValue = entryValue.trim() !== "";
        if (hasValue) {
          valueEl.className = "password-value";
          valueEl.textContent = isRevealed ? entryValue : maskPassword(entryValue);
        } else {
          valueEl.className = "password-value password-value--empty";
          valueEl.textContent = "Not set — click Edit";
          valueEl.addEventListener("click", () => {
            openEditModal(cardData.id);
          });
        }

        info.append(serviceLabel, valueEl);
        main.append(logoWrap, info);

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "row-copy-btn";
        copyBtn.disabled = !hasValue;
        copyBtn.title = hasValue ? `Copy ${entry.label} password` : "No password set";
        copyBtn.setAttribute("aria-label", `Copy ${entry.label} password`);
        copyBtn.append(createSvgIcon("copy"));
        if (hasValue) {
          copyBtn.addEventListener("click", () => {
            copyValue(entry.value, `${entry.label} password`);
          });
        }

        row.append(main, copyBtn);
        rowsWrap.append(row);
      });

      inner.append(head, rowsWrap);
      card.append(spotlight, inner);
      attachSpotlight(card);
      passwordsGrid.append(card);
    });
  }

  /* ------------------------------------------------------------------------
     Directory Index, Counts & Sequential Numbering
     ------------------------------------------------------------------------ */
  function updateAllCounts() {
    let totalLinkCards = 0;
    const allSections = getAllLinkSections();

    allSections.forEach((sec) => {
      const grid = document.getElementById(sec.gridId);
      const count = grid ? grid.querySelectorAll(".link-card").length : 0;
      totalLinkCards += count;

      const hintEl = document.getElementById(sec.hintId);
      if (hintEl) {
        if (sec.key === "movies" && grid) {
          let watchedCount = 0;
          let totalSizeGb = 0;
          grid.querySelectorAll(".link-card").forEach((card) => {
            if (isMovieCardWatched(card)) watchedCount += 1;
            totalSizeGb += getCardSizeGb(card);
          });
          const sizeText = totalSizeGb > 0 ? ` · ${formatSizeGb(totalSizeGb)} total` : "";
          hintEl.textContent = `${count} ${count === 1 ? "movie" : "movies"} · ${watchedCount} watched${sizeText}`;
        } else if (sec.key === "web-series" && grid) {
          let watchedCount = 0;
          let showCount = 0;
          let seriesPartsCount = 0;
          let totalSizeGb = 0;
          grid.querySelectorAll(".link-card").forEach((card) => {
            totalSizeGb += getCardSizeGb(card);
            if (isSeriesCollectionCard(card)) {
              const stats = getSeriesCollectionStats(card);
              const groups = card.querySelectorAll(".series-group").length;
              showCount += groups > 0 ? groups : 1;
              seriesPartsCount += stats.total;
              watchedCount += stats.watched;
              return;
            }
            showCount += 1;
            seriesPartsCount += 1;
            if (isMovieCardWatched(card)) watchedCount += 1;
          });
          const sizeText = totalSizeGb > 0 ? ` · ${formatSizeGb(totalSizeGb)} total` : "";
          hintEl.textContent = `${showCount} ${showCount === 1 ? "show" : "shows"} (${seriesPartsCount} ${seriesPartsCount === 1 ? "part" : "parts"}) · ${watchedCount} watched${sizeText}`;
        } else if (sec.key === "linkedin" && grid) {
          let connectedCount = 0;
          grid.querySelectorAll(".link-card").forEach((card) => {
            if (isLinkedinCardConnected(card)) connectedCount += 1;
          });
          hintEl.textContent = `${count} ${sec.hintSuffix} · ${connectedCount} connected`;
        } else {
          hintEl.textContent = `${count} ${sec.hintSuffix}`;
        }
      }
    });

    const passwordCount = passwordsGrid
      ? passwordsGrid.querySelectorAll(".password-card").length
      : 0;

    const categoryCounts = {
      all: totalLinkCards + passwordCount,
      marksheet: document.querySelectorAll('.link-card[data-category="marksheet"]:not([data-pinned-clone="true"])').length,
      portal: document.querySelectorAll('.link-card[data-category="portal"]:not([data-pinned-clone="true"])').length,
      github: document.querySelectorAll('.link-card[data-category="github"]:not([data-pinned-clone="true"])').length,
      learning: document.querySelectorAll('.link-card[data-category="learning"]:not([data-pinned-clone="true"])').length,
      "google-ai": document.querySelectorAll('.link-card[data-category="google-ai"]:not([data-pinned-clone="true"])').length,
      "indian-gov": document.querySelectorAll('.link-card[data-category="indian-gov"]:not([data-pinned-clone="true"])').length,
      other: document.querySelectorAll('.link-card[data-category="other"]:not([data-pinned-clone="true"])').length,
      linkedin: document.querySelectorAll('.link-card[data-category="linkedin"]:not([data-pinned-clone="true"])').length,
      movies: document.querySelectorAll('.link-card[data-category="movies"]:not([data-pinned-clone="true"])').length,
      "web-series": document.querySelectorAll('.link-card[data-category="web-series"]:not([data-pinned-clone="true"])').length,
      password: passwordCount,
      notes: notesData.length,
    };

    allSections
      .filter((sec) => sec.isCustom)
      .forEach((sec) => {
        const grid = document.getElementById(sec.gridId);
        categoryCounts[sec.key] = grid ? grid.querySelectorAll(".link-card").length : 0;
      });

    Object.entries(categoryCounts).forEach(([filter, count]) => {
      const pillCount = document.querySelector(`.filter-pill[data-filter="${filter}"] .pill-count`);
      if (pillCount) pillCount.textContent = String(count);
    });
  }

  function setActiveFilter(filterValue) {
    activeCategory = filterValue;
    document.querySelectorAll(".filter-pill").forEach((btn) => {
      const selected = (btn.dataset.filter || "all") === filterValue;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
    });
  }

  function getSectionPageMeta(sectionKey) {
    if (sectionKey === "password") {
      return { num: "10", title: "Saved Passwords" };
    }
    if (sectionKey === "notes") {
      return { num: "00", title: "Quick Notes & Checklist" };
    }
    return getAllLinkSections().find((sec) => sec.key === sectionKey) || null;
  }

  function highlightElement(el, block = "center") {
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block });
    if (el.classList.contains("link-card") || el.classList.contains("password-card")) {
      document.querySelectorAll(".is-highlighted").forEach((node) => {
        node.classList.remove("is-highlighted");
      });
      el.classList.add("is-highlighted");
      clearTimeout(highlightTimer);
      highlightTimer = setTimeout(() => {
        el.classList.remove("is-highlighted");
      }, 1800);
    }
  }

  function openSectionPage(
    sectionKey,
    { filterCategory = null, scrollTarget = null, updateHash = true } = {}
  ) {
    const meta = getSectionPageMeta(sectionKey);
    if (!meta) return;

    if (searchInput && searchInput.value) searchInput.value = "";
    activeSectionView = sectionKey;

    const nextFilter =
      filterCategory !== null
        ? filterCategory
        : sectionKey === "university"
          ? "all"
          : sectionKey;
    setActiveFilter(nextFilter);

    if (updateHash) {
      const cleanUrl = window.location.pathname + window.location.search;
      if (window.location.hash.startsWith("#page-")) {
        try {
          window.history.replaceState({ sectionPage: sectionKey }, "", cleanUrl);
        } catch {
          window.location.hash = "";
        }
      } else if (window.history.state?.sectionPage !== sectionKey) {
        try {
          window.history.pushState({ sectionPage: sectionKey }, "", cleanUrl);
        } catch {
          // ignore on restricted origins
        }
      }
    }

    applyFilters();

    if (scrollTarget) {
      highlightElement(scrollTarget, "center");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function goHome({ updateHash = true } = {}) {
    activeSectionView = null;
    if (searchInput && searchInput.value) searchInput.value = "";
    setActiveFilter("all");

    if (
      updateHash &&
      (window.location.hash.startsWith("#page-") || window.history.state?.sectionPage)
    ) {
      try {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      } catch {
        if (window.location.hash.startsWith("#page-")) {
          window.location.hash = "";
        }
      }
    }

    applyFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncRouteFromHash() {
    const hash = window.location.hash || "";
    if (hash.startsWith("#page-")) {
      const key = hash.slice("#page-".length);
      if (getSectionPageMeta(key)) {
        openSectionPage(key, { updateHash: false });
        return;
      }
    }
    activeSectionView = null;
    setActiveFilter("all");
    applyFilters();
  }

  function ensureCardIndexBadge(card, label) {
    const container =
      card.querySelector(".badge-group") || card.querySelector(".password-card-actions");
    if (!container) return;

    let badge = container.querySelector(".index-badge");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "index-badge";
      container.prepend(badge);
    }
    badge.textContent = label;
    badge.title = `Index ${label}`;
  }

  function buildDirectoryIndex() {
    const customSections = getAllLinkSections().filter((sec) => sec.isCustom);
    const sections = [
      ...BASE_LINK_SECTIONS.map((sec) => ({
        key: sec.key,
        num: sec.num,
        id: sec.sectionId,
        title: sec.title,
        selector: `#${sec.gridId} .link-card`,
      })),
      {
        key: "password",
        num: "10",
        id: "vaultSection",
        title: "Saved Passwords",
        selector: "#passwordsGrid .password-card",
      },
      ...customSections.map((sec) => ({
        key: sec.key,
        num: sec.num,
        id: sec.sectionId,
        title: sec.title,
        selector: `#${sec.gridId} .link-card`,
      })),
    ];

    if (indexGrid) indexGrid.innerHTML = "";
    if (indexFullList) indexFullList.innerHTML = "";

    let globalCounter = 0;

    sections.forEach((sec) => {
      const cards = Array.from(document.querySelectorAll(sec.selector));
      const startNum = globalCounter + 1;

      const items = cards.map((card) => {
        globalCounter += 1;
        const padded = String(globalCounter).padStart(2, "0");
        const numLabel = `#${padded}`;
        card.id = `item-${padded}`;
        card.dataset.indexNumber = padded;
        ensureCardIndexBadge(card, numLabel);

        const titleEl = card.querySelector(".card-title");
        return {
          numLabel,
          title: titleEl ? titleEl.textContent.trim() : `Item ${padded}`,
          card,
        };
      });

      const endNum = globalCounter;
      const rangeText =
        items.length > 0
          ? `#${String(startNum).padStart(2, "0")}–#${String(endNum).padStart(2, "0")}`
          : "Empty";

      if (indexGrid) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "index-card";

        const left = document.createElement("div");
        left.className = "index-card-left";

        const numSpan = document.createElement("span");
        numSpan.className = "index-card-num";
        numSpan.textContent = sec.num;

        const meta = document.createElement("div");
        meta.className = "index-card-meta";

        const titleSpan = document.createElement("span");
        titleSpan.className = "index-card-title";
        titleSpan.textContent = sec.title;

        const rangeSpan = document.createElement("span");
        rangeSpan.className = "index-card-range";
        rangeSpan.textContent = rangeText;

        meta.append(titleSpan, rangeSpan);
        left.append(numSpan, meta);

        const countSpan = document.createElement("span");
        countSpan.className = "index-card-count";
        countSpan.textContent = String(items.length);

        btn.append(left, countSpan);
        btn.addEventListener("click", () => {
          openSectionPage(sec.key);
        });
        indexGrid.append(btn);
      }

      if (indexFullList) {
        const group = document.createElement("div");
        group.className = "index-group";

        const head = document.createElement("div");
        head.className = "index-group-head";

        const groupTitle = document.createElement("span");
        groupTitle.className = "index-group-title";
        groupTitle.textContent = `${sec.num}. ${sec.title}`;

        const groupRange = document.createElement("span");
        groupRange.className = "index-group-range";
        groupRange.textContent = `${rangeText} (${items.length})`;

        head.append(groupTitle, groupRange);

        const list = document.createElement("ul");
        list.className = "index-items";

        items.forEach((item) => {
          const li = document.createElement("li");
          const itemBtn = document.createElement("button");
          itemBtn.type = "button";
          itemBtn.className = "index-item-btn";

          const itemNum = document.createElement("span");
          itemNum.className = "index-item-num";
          itemNum.textContent = item.numLabel;

          const itemName = document.createElement("span");
          itemName.className = "index-item-name";
          itemName.textContent = item.title;

          itemBtn.append(itemNum, itemName);
          itemBtn.addEventListener("click", () => {
            openSectionPage(sec.key, { scrollTarget: item.card });
          });
          li.append(itemBtn);
          list.append(li);
        });

        group.append(head, list);
        indexFullList.append(group);
      }
    });

    if (indexSummary) {
      const secCount = String(sections.length).padStart(2, "0");
      indexSummary.textContent = `${secCount} sections · ${globalCounter} items`;
    }

    if (toggleFullIndexBtn && indexFullList) {
      const isOpen = !indexFullList.hidden;
      toggleFullIndexBtn.textContent = isOpen
        ? `Hide Full List (${globalCounter})`
        : `Show Full List (${globalCounter})`;
    }
  }

  toggleFullIndexBtn?.addEventListener("click", () => {
    if (!indexFullList || !toggleFullIndexBtn) return;
    const willShow = indexFullList.hidden;
    indexFullList.hidden = !willShow;
    toggleFullIndexBtn.setAttribute("aria-expanded", String(willShow));
    const totalCount = document.querySelectorAll("[data-index-number]").length;
    toggleFullIndexBtn.textContent = willShow
      ? `Hide Full List (${totalCount})`
      : `Show Full List (${totalCount})`;
  });

  function compareAlpha(a, b) {
    return String(a || "").localeCompare(String(b || ""), undefined, {
      numeric: true,
      sensitivity: "base",
    });
  }

  function isFullWidthCard(card) {
    return (
      card.classList.contains("link-card--featured") ||
      card.classList.contains("password-card--wide")
    );
  }

  function sortGridCardsAlphabetically(grid, selector) {
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll(selector));
    if (cards.length < 2) return;
    const sorted = [...cards].sort((a, b) => {
      const aFull = isFullWidthCard(a) ? 0 : 1;
      const bFull = isFullWidthCard(b) ? 0 : 1;
      if (aFull !== bFull) return aFull - bFull;
      const titleA = a.querySelector(".card-title")?.textContent?.trim() || "";
      const titleB = b.querySelector(".card-title")?.textContent?.trim() || "";
      return compareAlpha(titleA, titleB);
    });
    const orderChanged = sorted.some((card, idx) => card !== cards[idx]);
    if (!orderChanged) return;
    const frag = document.createDocumentFragment();
    sorted.forEach((card) => frag.appendChild(card));
    grid.appendChild(frag);
  }

  function sortAllGridsAlphabetically() {
    getAllLinkSections().forEach((sec) => {
      const grid = document.getElementById(sec.gridId);
      if (sec.key === "movies") {
        applyMovieSort();
      } else if (sec.key === "web-series") {
        applySeriesSort();
      } else {
        sortGridCardsAlphabetically(grid, ":scope > .link-card");
      }
    });
    sortGridCardsAlphabetically(pinnedGrid, ":scope > .link-card");
    sortGridCardsAlphabetically(passwordsGrid, ":scope > .password-card");
  }

  function refreshAll() {
    sortAllGridsAlphabetically();
    ensureMovieWatchButtons();
    syncMovieWatchButtonsUi();
    ensureLinkedinConnectButtons();
    syncLinkedinConnectButtonsUi();
    ensureCardMoreMenus();
    syncPinButtonsUi();
    renderAllSectionTagBars();
    updateAllCounts();
    applyFilters();
    buildDirectoryIndex();
  }

  /* ------------------------------------------------------------------------
     LinkedIn Connected / Not Connected Toggle & Status Filter
     ------------------------------------------------------------------------ */
  function getLinkedinCardKey(card) {
    if (!card) return "";
    const href = card.querySelector("a.primary-action")?.getAttribute("href") || "";
    const title = card.querySelector(".card-title")?.textContent?.trim() || "";
    if (href) {
      return `li:${normalizeUrlForCompare(href) || href.toLowerCase()}`;
    }
    return title ? `li:${title.toLowerCase()}` : "";
  }

  function isLinkedinCardConnected(card) {
    const key = getLinkedinCardKey(card);
    return Boolean(key && connectedLinkedinIds.has(key));
  }

  function syncLinkedinConnectButtonsUi() {
    document.querySelectorAll('.link-card[data-category="linkedin"]').forEach((card) => {
      const btn = card.querySelector('[data-action="toggle-linkedin-connected"]');
      const connected = isLinkedinCardConnected(card);
      card.classList.toggle("is-linkedin-connected", connected);
      if (btn) {
        btn.classList.toggle("is-watched", connected);
        btn.setAttribute("aria-pressed", String(connected));
        btn.title = connected ? "Mark as Not Connected" : "Mark as Connected";
        btn.innerHTML = "";
        btn.append(
          createSvgIcon(connected ? "check" : "plus"),
          document.createTextNode(connected ? "Connected" : "Not Connected")
        );
      }
    });

    document.querySelectorAll("#linkedinStatusFilters [data-linkedin-filter]").forEach((btn) => {
      const isActive = btn.dataset.linkedinFilter === activeLinkedinFilter;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function toggleLinkedinConnected(card) {
    const key = getLinkedinCardKey(card);
    if (!key) return;
    const title = card.querySelector(".card-title")?.textContent?.trim() || "Profile";
    const willConnect = !connectedLinkedinIds.has(key);
    if (willConnect) {
      connectedLinkedinIds.add(key);
    } else {
      connectedLinkedinIds.delete(key);
    }
    saveConnectedLinkedin();
    cloudSetConnectedLinkedin(key, willConnect);
    syncLinkedinConnectButtonsUi();
    updateAllCounts();
    applyFilters();
    showToast(willConnect ? `${title} marked as Connected` : `${title} marked as Not Connected`);
  }

  function ensureLinkedinConnectButtons() {
    document.querySelectorAll('.link-card[data-category="linkedin"]').forEach((card) => {
      const body = card.querySelector(".card-body");
      if (!body || body.querySelector('[data-action="toggle-linkedin-connected"]')) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "movie-watched-btn";
      btn.dataset.action = "toggle-linkedin-connected";
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleLinkedinConnected(card);
      });
      body.append(btn);
    });
  }

  document.querySelectorAll("#linkedinStatusFilters [data-linkedin-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLinkedinFilter = btn.dataset.linkedinFilter || "all";
      syncLinkedinConnectButtonsUi();
      applyFilters();
    });
  });

  /* ------------------------------------------------------------------------
     Movies Watched / Unwatched, Type Filters, Sort & Random
     ------------------------------------------------------------------------ */
  function isSeriesCollectionCard(card) {
    return card?.dataset?.seriesCollection === "true" || card?.dataset?.seriesCard === "true";
  }

  function getSeriesEpisodeWatchKey(row) {
    if (!row) return "";
    const href = row.querySelector("a.series-ep-open")?.getAttribute("href") || "";
    const show = row.dataset.epShow || "";
    const label = row.dataset.epLabel || "";
    if (href) {
      return `movie:${normalizeUrlForCompare(href) || href.toLowerCase()}`;
    }
    const combined = `${show} ${label}`.trim();
    return combined ? `movie:${combined.toLowerCase()}` : "";
  }

  function isSeriesEpisodeWatched(row) {
    const key = getSeriesEpisodeWatchKey(row);
    return Boolean(key && watchedMovieIds.has(key));
  }

  function getSeriesCollectionStats(card) {
    if (!card) return { total: 0, watched: 0 };
    const rows = Array.from(card.querySelectorAll(".series-ep-row"));
    let watched = 0;
    rows.forEach((row) => {
      if (isSeriesEpisodeWatched(row)) watched += 1;
    });
    return { total: rows.length, watched };
  }

  function getMovieCardWatchKey(card) {
    if (!card) return "";
    const href = card.querySelector("a.primary-action")?.getAttribute("href") || "";
    const title = card.querySelector(".card-title")?.textContent?.trim() || "";
    if (href) {
      return `movie:${normalizeUrlForCompare(href) || href.toLowerCase()}`;
    }
    return title ? `movie:${title.toLowerCase()}` : "";
  }

  function getMovieCardType(card) {
    if (isSeriesCollectionCard(card)) return "series";
    const badgeText = (card?.querySelector(".badge:not([data-size-badge]):not([data-series-meta])")?.textContent || "").trim().toLowerCase();
    return badgeText.includes("series") ? "series" : "movie";
  }

  function applyMovieSort() {
    const grid = document.getElementById("moviesGrid");
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll(":scope > .link-card"));
    if (cards.length < 2) return;
    const sorted = [...cards].sort((a, b) => {
      const aCollection = isSeriesCollectionCard(a) ? 0 : 1;
      const bCollection = isSeriesCollectionCard(b) ? 0 : 1;
      if (aCollection !== bCollection) return aCollection - bCollection;
      const titleA = a.querySelector(".card-title")?.textContent?.trim() || "";
      const titleB = b.querySelector(".card-title")?.textContent?.trim() || "";
      if (activeMovieSort === "za") return compareAlpha(titleB, titleA);
      if (activeMovieSort === "size-desc" || activeMovieSort === "size-asc") {
        const sa = getCardSizeGb(a);
        const sb = getCardSizeGb(b);
        const aHas = sa > 0 ? 1 : 0;
        const bHas = sb > 0 ? 1 : 0;
        if (aHas !== bHas) return bHas - aHas;
        if (sa !== sb) return activeMovieSort === "size-desc" ? sb - sa : sa - sb;
        return compareAlpha(titleA, titleB);
      }
      if (activeMovieSort === "unwatched-first") {
        const wa = isMovieCardWatched(a) ? 1 : 0;
        const wb = isMovieCardWatched(b) ? 1 : 0;
        if (wa !== wb) return wa - wb;
        return compareAlpha(titleA, titleB);
      }
      return compareAlpha(titleA, titleB);
    });
    const orderChanged = sorted.some((card, idx) => card !== cards[idx]);
    if (!orderChanged) return;
    const frag = document.createDocumentFragment();
    sorted.forEach((card) => frag.appendChild(card));
    grid.appendChild(frag);
  }

  function applySeriesSort() {
    const grid = document.getElementById("webSeriesGrid");
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll(":scope > .link-card"));
    if (cards.length < 2) return;
    const sorted = [...cards].sort((a, b) => {
      const titleA = a.querySelector(".card-title")?.textContent?.trim() || "";
      const titleB = b.querySelector(".card-title")?.textContent?.trim() || "";
      if (activeSeriesSort === "za") return compareAlpha(titleB, titleA);
      if (activeSeriesSort === "size-desc" || activeSeriesSort === "size-asc") {
        const sa = getCardSizeGb(a);
        const sb = getCardSizeGb(b);
        const aHas = sa > 0 ? 1 : 0;
        const bHas = sb > 0 ? 1 : 0;
        if (aHas !== bHas) return bHas - aHas;
        if (sa !== sb) return activeSeriesSort === "size-desc" ? sb - sa : sa - sb;
        return compareAlpha(titleA, titleB);
      }
      if (activeSeriesSort === "unwatched-first") {
        const wa = isMovieCardWatched(a) ? 1 : 0;
        const wb = isMovieCardWatched(b) ? 1 : 0;
        if (wa !== wb) return wa - wb;
        return compareAlpha(titleA, titleB);
      }
      if (activeSeriesSort === "most-progress") {
        const sa = getSeriesCollectionStats(a);
        const sb = getSeriesCollectionStats(b);
        const pa = sa.total > 0 ? sa.watched / sa.total : 0;
        const pb = sb.total > 0 ? sb.watched / sb.total : 0;
        if (pb !== pa) return pb - pa;
        if (sb.watched !== sa.watched) return sb.watched - sa.watched;
        return compareAlpha(titleA, titleB);
      }
      return compareAlpha(titleA, titleB);
    });
    const orderChanged = sorted.some((card, idx) => card !== cards[idx]);
    if (!orderChanged) return;
    const frag = document.createDocumentFragment();
    sorted.forEach((card) => frag.appendChild(card));
    grid.appendChild(frag);
  }

  function isMovieCardWatched(card) {
    if (isSeriesCollectionCard(card)) {
      const stats = getSeriesCollectionStats(card);
      return stats.total > 0 && stats.watched === stats.total;
    }
    const key = getMovieCardWatchKey(card);
    return Boolean(key && watchedMovieIds.has(key));
  }

  function syncMovieWatchButtonsUi() {
    document.querySelectorAll('.link-card[data-category="movies"], .link-card[data-category="web-series"]').forEach((card) => {
      if (isSeriesCollectionCard(card)) {
        const stats = getSeriesCollectionStats(card);
        card.classList.toggle("is-movie-watched", stats.total > 0 && stats.watched === stats.total);

        const groupCount = card.querySelectorAll(".series-group").length;
        const showsBadgeEl = card.querySelector('[data-series-meta="shows"]');
        if (showsBadgeEl) {
          showsBadgeEl.textContent = `${groupCount} ${groupCount === 1 ? "Show" : "Shows"} · ${stats.total} ${stats.total === 1 ? "Part" : "Parts"}`;
        }
        const partsBadgeEl = card.querySelector('[data-series-meta="parts"]');
        if (partsBadgeEl) {
          partsBadgeEl.textContent = `${stats.total} ${stats.total === 1 ? "Part" : "Parts"}`;
        }

        const summaryEl = card.querySelector("[data-series-summary]");
        if (summaryEl) {
          summaryEl.textContent = `${stats.watched}/${stats.total} watched`;
        }

        card.querySelectorAll(".series-group").forEach((group) => {
          const groupRows = Array.from(group.querySelectorAll(".series-ep-row"));
          const groupWatched = groupRows.filter((r) => isSeriesEpisodeWatched(r)).length;
          const countEl = group.querySelector(".series-group-count");
          if (countEl) {
            countEl.textContent = groupWatched > 0
              ? `${groupWatched}/${groupRows.length} watched`
              : `${groupRows.length} ${groupRows.length === 1 ? "part" : "parts"}`;
          }
        });

        const rows = Array.from(card.querySelectorAll(".series-ep-row"));
        let nextUnwatchedRow = null;
        rows.forEach((row) => {
          const watched = isSeriesEpisodeWatched(row);
          if (!watched && !nextUnwatchedRow) nextUnwatchedRow = row;
          row.classList.toggle("is-series-ep-watched", watched);
          const btn = row.querySelector('[data-action="toggle-series-ep-watched"]');
          if (btn) {
            const label = `${row.dataset.epShow || ""} ${row.dataset.epLabel || ""}`.trim();
            btn.classList.toggle("is-watched", watched);
            btn.setAttribute("aria-pressed", String(watched));
            btn.title = watched ? "Mark as Unwatched" : "Mark as Watched";
            btn.setAttribute("aria-label", `Mark ${label} as ${watched ? "unwatched" : "watched"}`);
            btn.innerHTML = "";
            btn.append(createSvgIcon(watched ? "check" : "eye"));
          }
        });

        // Highlight Next Unwatched episode row
        rows.forEach((row) => {
          const isNext = row === nextUnwatchedRow && stats.watched < stats.total;
          row.classList.toggle("is-series-ep-next", isNext);
          let titleWrap = row.querySelector(".series-ep-title-wrap");
          const titleSpan = row.querySelector(".series-ep-title");
          if (titleSpan && !titleWrap) {
            titleWrap = document.createElement("div");
            titleWrap.className = "series-ep-title-wrap";
            titleSpan.parentNode.insertBefore(titleWrap, titleSpan);
            titleWrap.append(titleSpan);
          }
          const existingNext = row.querySelector(".series-ep-next-pill");
          if (isNext) {
            if (!existingNext && titleWrap) {
              const pill = document.createElement("span");
              pill.className = "series-ep-next-pill";
              pill.textContent = "Next";
              titleWrap.append(pill);
            }
          } else if (existingNext) {
            existingNext.remove();
          }
        });

        // Visual Progress Bar & Continue Watching button
        const bodyEl = card.querySelector(".series-card-body") || card.querySelector(".card-body");
        if (bodyEl && stats.total > 0) {
          const pct = Math.round((stats.watched / stats.total) * 100);
          let progBlock = bodyEl.querySelector(".series-progress-block");
          if (!progBlock) {
            progBlock = document.createElement("div");
            progBlock.className = "series-progress-block";
            const headEl = bodyEl.querySelector(".series-card-head");
            if (headEl && headEl.nextSibling) bodyEl.insertBefore(progBlock, headEl.nextSibling);
            else bodyEl.prepend(progBlock);
          }
          progBlock.innerHTML = "";

          const metaRow = document.createElement("div");
          metaRow.className = "series-progress-meta";
          const leftText = document.createElement("span");
          leftText.textContent = `${stats.watched}/${stats.total} watched`;
          const rightText = document.createElement("span");
          rightText.textContent = `${pct}%`;
          metaRow.append(leftText, rightText);

          const track = document.createElement("div");
          track.className = "series-progress-track";
          track.setAttribute("role", "progressbar");
          track.setAttribute("aria-valuenow", String(pct));
          track.setAttribute("aria-valuemin", "0");
          track.setAttribute("aria-valuemax", "100");
          const fill = document.createElement("div");
          fill.className = `series-progress-fill${pct === 100 ? " is-complete" : ""}`;
          fill.style.width = `${pct}%`;
          track.append(fill);

          progBlock.append(metaRow, track);

          if (nextUnwatchedRow) {
            const nextHref = sanitizeHttpUrl(nextUnwatchedRow.querySelector("a.series-ep-open")?.getAttribute("href") || "");
            const nextLabel = nextUnwatchedRow.dataset.epLabel || nextUnwatchedRow.querySelector(".series-ep-title")?.textContent?.trim() || "Next";
            if (nextHref) {
              const contLink = document.createElement("a");
              contLink.className = "series-continue-btn";
              contLink.href = nextHref;
              contLink.target = "_blank";
              contLink.rel = "noopener noreferrer";
              contLink.dataset.continueShow = nextUnwatchedRow.dataset.epShow || card.querySelector(".card-title")?.textContent?.trim() || "";
              contLink.dataset.continueLabel = nextLabel;
              contLink.textContent = `▶ Continue: ${nextLabel}`;
              progBlock.append(contLink);
            }
          } else {
            const doneBadge = document.createElement("span");
            doneBadge.className = "series-continue-btn is-complete";
            doneBadge.textContent = "✓ All Watched";
            progBlock.append(doneBadge);
          }
        }
        return;
      }

      const btn = card.querySelector('[data-action="toggle-watched"]');
      const watched = isMovieCardWatched(card);

      card.classList.toggle("is-movie-watched", watched);

      if (btn) {
        btn.classList.toggle("is-watched", watched);
        btn.setAttribute("aria-pressed", String(watched));
        btn.title = watched ? "Mark as Unwatched" : "Mark as Watched";
        btn.innerHTML = "";
        btn.append(
          createSvgIcon(watched ? "check" : "eye"),
          document.createTextNode(watched ? "Watched" : "Unwatched")
        );
      }
    });

    document.querySelectorAll("#moviesStatusFilters [data-movie-filter]").forEach((btn) => {
      const isActive = btn.dataset.movieFilter === activeMovieFilter;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelectorAll("#webSeriesStatusFilters [data-series-filter]").forEach((btn) => {
      const isActive = btn.dataset.seriesFilter === activeSeriesFilter;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    const sortSelect = document.getElementById("moviesSortSelect");
    if (sortSelect && sortSelect.value !== activeMovieSort) {
      sortSelect.value = activeMovieSort;
    }

    const seriesSortSelect = document.getElementById("webSeriesSortSelect");
    if (seriesSortSelect && seriesSortSelect.value !== activeSeriesSort) {
      seriesSortSelect.value = activeSeriesSort;
    }
  }

  function toggleSeriesEpisodeWatched(row) {
    const key = getSeriesEpisodeWatchKey(row);
    if (!key) return;
    const label = `${row.dataset.epShow || ""} ${row.dataset.epLabel || ""}`.trim() || "Episode";
    const willWatch = !watchedMovieIds.has(key);
    if (willWatch) {
      watchedMovieIds.add(key);
    } else {
      watchedMovieIds.delete(key);
    }
    saveWatchedMovies();
    cloudSetWatchedMovie(key, willWatch);
    syncMovieWatchButtonsUi();
    if (activeSeriesSort === "unwatched-first" || activeSeriesSort === "most-progress") applySeriesSort();
    updateAllCounts();
    applyFilters();
    showToast(willWatch ? `${label} marked as Watched` : `${label} marked as Unwatched`);
  }

  function toggleMovieWatched(card) {
    const key = getMovieCardWatchKey(card);
    if (!key) return;
    const title = card.querySelector(".card-title")?.textContent?.trim() || "Movie";
    const willWatch = !watchedMovieIds.has(key);
    if (willWatch) {
      watchedMovieIds.add(key);
    } else {
      watchedMovieIds.delete(key);
    }
    saveWatchedMovies();
    cloudSetWatchedMovie(key, willWatch);
    syncMovieWatchButtonsUi();
    if (activeMovieSort === "unwatched-first") applyMovieSort();
    updateAllCounts();
    applyFilters();
    showToast(willWatch ? `${title} marked as Watched` : `${title} marked as Unwatched`);
  }

  function ensureMovieWatchButtons() {
    document.querySelectorAll('.link-card[data-category="movies"], .link-card[data-category="web-series"]').forEach((card) => {
      if (isSeriesCollectionCard(card)) {
        card.querySelectorAll(".series-ep-row").forEach((row) => {
          const btn = row.querySelector('[data-action="toggle-series-ep-watched"]');
          if (!btn || btn.dataset.wired === "true") return;
          btn.dataset.wired = "true";
          btn.addEventListener("click", (event) => {
            event.stopPropagation();
            toggleSeriesEpisodeWatched(row);
          });
        });
        return;
      }

      const body = card.querySelector(".card-body");
      if (!body) return;
      const metaRow = ensureMovieMetaRow(card) || body;
      if (!body.querySelector('[data-action="toggle-watched"]')) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "movie-watched-btn";
        btn.dataset.action = "toggle-watched";
        btn.addEventListener("click", (event) => {
          event.stopPropagation();
          toggleMovieWatched(card);
        });
        metaRow.prepend(btn);
      } else {
        const existingBtn = body.querySelector('[data-action="toggle-watched"]');
        if (existingBtn && metaRow !== body && existingBtn.parentNode !== metaRow) {
          metaRow.prepend(existingBtn);
        }
      }
      const cardSize = normalizeSizeGb(card.dataset.sizeGb);
      if (cardSize && card.dataset.category === "movies") {
        applyCardSizeBadge(card, cardSize);
      }
    });
  }

  function pickRandomMovie() {
    const grid = document.getElementById("moviesGrid");
    if (!grid) return;
    if (activeSectionView !== "movies" && activeCategory !== "all" && activeCategory !== "movies") {
      openSectionPage("movies", { filterCategory: "movies" });
    }
    const allCards = Array.from(grid.querySelectorAll(":scope > .link-card"));
    const candidates = allCards.map((card) => ({
      el: card,
      card,
      watched: isMovieCardWatched(card),
      title: card.querySelector(".card-title")?.textContent?.trim() || "Movie",
    }));
    const unwatched = candidates.filter((item) => !item.watched);
    const pool = unwatched.length > 0 ? unwatched : candidates;
    if (pool.length === 0) {
      showToast("No movies to pick from");
      return;
    }
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked.card.hidden || picked.el.hidden) {
      activeMovieFilter = "all";
      syncMovieWatchButtonsUi();
      applyFilters();
    }
    document.querySelectorAll(".is-random-picked").forEach((el) => el.classList.remove("is-random-picked"));
    picked.el.scrollIntoView({ behavior: "smooth", block: "center" });
    void picked.el.offsetWidth;
    picked.el.classList.add("is-random-picked");
    setTimeout(() => picked.el.classList.remove("is-random-picked"), 3200);
    showToast(`Tonight's movie: ${picked.title}`);
  }

  function pickRandomSeries() {
    const grid = document.getElementById("webSeriesGrid");
    if (!grid) return;
    if (activeSectionView !== "web-series" && activeCategory !== "all" && activeCategory !== "web-series") {
      openSectionPage("web-series", { filterCategory: "web-series" });
    }
    const allCards = Array.from(grid.querySelectorAll(":scope > .link-card"));
    const candidates = [];
    allCards.forEach((card) => {
      if (isSeriesCollectionCard(card)) {
        card.querySelectorAll(".series-ep-row").forEach((row) => {
          candidates.push({
            el: row,
            card,
            watched: isSeriesEpisodeWatched(row),
            title: `${row.dataset.epShow || ""} · ${row.dataset.epLabel || ""}`.trim(),
          });
        });
        return;
      }
      candidates.push({
        el: card,
        card,
        watched: isMovieCardWatched(card),
        title: card.querySelector(".card-title")?.textContent?.trim() || "Web Series",
      });
    });
    const unwatched = candidates.filter((item) => !item.watched);
    const pool = unwatched.length > 0 ? unwatched : candidates;
    if (pool.length === 0) {
      showToast("No web series episodes to pick from");
      return;
    }
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked.card.hidden || picked.el.hidden) {
      activeSeriesFilter = "all";
      syncMovieWatchButtonsUi();
      applyFilters();
    }
    document.querySelectorAll(".is-random-picked").forEach((el) => el.classList.remove("is-random-picked"));
    picked.el.scrollIntoView({ behavior: "smooth", block: "center" });
    void picked.el.offsetWidth;
    picked.el.classList.add("is-random-picked");
    setTimeout(() => picked.el.classList.remove("is-random-picked"), 3200);
    showToast(`Tonight's series: ${picked.title}`);
  }

  document.querySelectorAll("#moviesStatusFilters [data-movie-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMovieFilter = btn.dataset.movieFilter || "all";
      syncMovieWatchButtonsUi();
      applyFilters();
    });
  });

  document.querySelectorAll("#webSeriesStatusFilters [data-series-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSeriesFilter = btn.dataset.seriesFilter || "all";
      syncMovieWatchButtonsUi();
      applyFilters();
    });
  });

  document.getElementById("moviesSortSelect")?.addEventListener("change", (event) => {
    activeMovieSort = event.target.value || "az";
    safeSetItem(MOVIE_SORT_KEY, activeMovieSort);
    applyMovieSort();
  });

  document.getElementById("webSeriesSortSelect")?.addEventListener("change", (event) => {
    activeSeriesSort = event.target.value || "az";
    safeSetItem(SERIES_SORT_KEY, activeSeriesSort);
    applySeriesSort();
  });

  document.getElementById("pickRandomMovieBtn")?.addEventListener("click", pickRandomMovie);
  document.getElementById("pickRandomSeriesBtn")?.addEventListener("click", pickRandomSeries);

  /* ------------------------------------------------------------------------
     Card 3-Dot More Actions Popover Menu (Copy / Share / QR / Pin / Edit / Delete)
     ------------------------------------------------------------------------ */
  let cardActionsPopover = null;
  let activePopoverTrigger = null;

  function ensureCardActionsPopoverEl() {
    if (cardActionsPopover) return cardActionsPopover;
    const el = document.createElement("div");
    el.id = "cardActionsPopover";
    el.className = "card-actions-popover";
    el.setAttribute("role", "menu");
    el.hidden = true;
    document.body.append(el);
    cardActionsPopover = el;
    return el;
  }

  function closeCardActionsPopover() {
    if (activePopoverTrigger) {
      activePopoverTrigger.setAttribute("aria-expanded", "false");
      activePopoverTrigger = null;
    }
    if (cardActionsPopover) {
      cardActionsPopover.hidden = true;
      cardActionsPopover.innerHTML = "";
    }
  }

  function openCardActionsPopover(triggerBtn, card) {
    if (activePopoverTrigger === triggerBtn && cardActionsPopover && !cardActionsPopover.hidden) {
      closeCardActionsPopover();
      return;
    }
    closeCardActionsPopover();

    const footer = card.querySelector(".card-footer");
    if (!footer) return;

    const specs = [
      { selector: ".copy-btn[data-copy]", label: "Copy Link" },
      { selector: '[data-action="share-card"]', label: "Share" },
      { selector: '[data-action="qr-card"]', label: "QR Code" },
      {
        selector: '[data-action="pin-card"]',
        getLabel: (btn) => (btn.classList.contains("is-pinned") ? "Unpin Link" : "Pin to Quick Access"),
        isPinned: (btn) => btn.classList.contains("is-pinned"),
      },
      { selector: '[data-action="edit-card"]', label: "Edit" },
      { selector: '[data-action="delete-card"]', label: "Delete", danger: true },
    ];

    const popover = ensureCardActionsPopoverEl();
    popover.innerHTML = "";

    let added = 0;
    specs.forEach((spec) => {
      const origBtn = footer.querySelector(spec.selector);
      if (!origBtn) return;

      const itemBtn = document.createElement("button");
      itemBtn.type = "button";
      itemBtn.className = "card-popover-item";
      itemBtn.setAttribute("role", "menuitem");
      if (spec.danger) itemBtn.classList.add("card-popover-item--danger");
      if (spec.isPinned && spec.isPinned(origBtn)) itemBtn.classList.add("is-pinned");

      const iconClone = origBtn.querySelector("svg")?.cloneNode(true);
      if (iconClone) itemBtn.append(iconClone);

      const labelText = spec.getLabel ? spec.getLabel(origBtn) : spec.label;
      const span = document.createElement("span");
      span.textContent = labelText;
      itemBtn.append(span);

      itemBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        closeCardActionsPopover();
        origBtn.click();
      });

      popover.append(itemBtn);
      added += 1;
    });

    if (added === 0) return;

    popover.hidden = false;
    activePopoverTrigger = triggerBtn;
    triggerBtn.setAttribute("aria-expanded", "true");

    // Measure & smart-position within viewport (auto-flip up near bottom)
    const btnRect = triggerBtn.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    const gap = 8;
    const pad = 10;

    let left = btnRect.right - popRect.width;
    if (left < pad) left = pad;
    if (left + popRect.width > window.innerWidth - pad) {
      left = window.innerWidth - popRect.width - pad;
    }

    let top = btnRect.bottom + gap;
    if (top + popRect.height > window.innerHeight - pad) {
      top = Math.max(pad, btnRect.top - popRect.height - gap);
    }

    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
  }

  function ensureCardMoreMenus() {
    document.querySelectorAll(".link-card").forEach((card) => {
      const footer = card.querySelector(".card-footer");
      if (!footer) return;
      if (!footer.querySelector(".copy-btn")) return;
      if (footer.querySelector('[data-action="card-more-menu"]')) return;

      const moreBtn = document.createElement("button");
      moreBtn.type = "button";
      moreBtn.className = "card-more-btn";
      moreBtn.dataset.action = "card-more-menu";
      moreBtn.title = "More options";
      moreBtn.setAttribute("aria-label", "More options");
      moreBtn.setAttribute("aria-haspopup", "menu");
      moreBtn.setAttribute("aria-expanded", "false");
      moreBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<circle cx="12" cy="5" r="2"></circle>' +
        '<circle cx="12" cy="12" r="2"></circle>' +
        '<circle cx="12" cy="19" r="2"></circle>' +
        "</svg>";

      const pinBtn = footer.querySelector('[data-action="pin-card"]');
      if (pinBtn?.classList.contains("is-pinned")) {
        moreBtn.classList.add("has-pinned");
      }

      moreBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        openCardActionsPopover(moreBtn, card);
      });

      footer.append(moreBtn);
    });
  }

  document.addEventListener("click", (event) => {
    if (!cardActionsPopover || cardActionsPopover.hidden) return;
    if (
      event.target instanceof Node &&
      !cardActionsPopover.contains(event.target) &&
      !activePopoverTrigger?.contains(event.target)
    ) {
      closeCardActionsPopover();
    }
  });

  window.addEventListener("scroll", closeCardActionsPopover, { passive: true });
  window.addEventListener("resize", closeCardActionsPopover, { passive: true });

  /* ------------------------------------------------------------------------
     Inline Add Section Panel
     ------------------------------------------------------------------------ */
  function openAddSectionPanel() {
    if (!addSectionPanel || !addSectionForm) return;
    addSectionForm.reset();
    addSectionPanel.hidden = false;
    toggleAddSectionBtn?.setAttribute("aria-expanded", "true");
    newSectionTitleInput?.focus();
  }

  function closeAddSectionPanel() {
    if (!addSectionPanel) return;
    addSectionPanel.hidden = true;
    toggleAddSectionBtn?.setAttribute("aria-expanded", "false");
  }

  toggleAddSectionBtn?.addEventListener("click", () => {
    if (!addSectionPanel) return;
    if (addSectionPanel.hidden) {
      openAddSectionPanel();
    } else {
      closeAddSectionPanel();
    }
  });

  closeAddSectionPanelBtn?.addEventListener("click", closeAddSectionPanel);
  cancelAddSectionBtn?.addEventListener("click", closeAddSectionPanel);

  addSectionForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!newSectionTitleInput) return;

    const title = newSectionTitleInput.value.trim();
    if (!title) {
      showToast("Enter a section name");
      newSectionTitleInput.focus();
      return;
    }

    const eyebrow = (newSectionEyebrowInput?.value || "").trim() || "Custom Section";
    const defaultBadge = (newSectionBadgeInput?.value || "").trim() || title;
    const key = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    const newSection = {
      key,
      title,
      eyebrow,
      defaultBadge,
      actionLabel: "View",
      hintSuffix: "custom links",
      urlPlaceholder: "https://example.com",
      createdAt: Date.now(),
    };

    customSectionsData.push(newSection);

    saveCustomSections();
    cloudSaveCustomSection(newSection);
    syncCustomFilterPills();
    syncSectionSelectOptions();
    renderCustomSections();
    renderCustomItems();
    refreshAll();
    closeAddSectionPanel();
    showToast(`${title} section added`);
  });

  /* ------------------------------------------------------------------------
     Add Link Modal (All Link Sections)
     ------------------------------------------------------------------------ */
  function isAddModalSeriesMode() {
    return addItemSectionSelect?.value === "web-series";
  }

  function syncSeriesLinkRemoveButtons() {
    if (!addSeriesLinksList) return;
    const rows = addSeriesLinksList.querySelectorAll(".series-modal-link-row");
    rows.forEach((row) => {
      const removeBtn = row.querySelector(".series-modal-remove-btn");
      if (removeBtn) removeBtn.disabled = rows.length <= 1;
    });
  }

  /* ------------------------------------------------------------------------
     Auto-Fetch Movie / Web Series Name From URL
     ------------------------------------------------------------------------ */
  function setMovieTitleFetchStatus(state, message = "") {
    if (!addItemTitleFetchStatus) return;
    addItemTitleFetchStatus.classList.remove("is-loading", "is-success", "is-error");
    if (!state || !message) {
      addItemTitleFetchStatus.hidden = true;
      addItemTitleFetchStatus.textContent = "";
      return;
    }
    addItemTitleFetchStatus.classList.add(`is-${state}`);
    addItemTitleFetchStatus.textContent = message;
    addItemTitleFetchStatus.hidden = false;
  }

  function cancelPendingMovieTitleFetch(row = null) {
    if (row) {
      const rowTimer = seriesRowFetchTimers.get(row);
      if (rowTimer) {
        clearTimeout(rowTimer);
        seriesRowFetchTimers.delete(row);
      }
      const prev = seriesRowFetchState.get(row);
      if (prev) {
        prev.seq += 1;
        if (prev.controller) {
          try {
            prev.controller.abort();
          } catch {
            // ignore
          }
          prev.controller = null;
        }
      }
      return;
    }
    clearTimeout(movieTitleFetchTimer);
    movieTitleFetchTimer = null;
    movieTitleFetchSeq += 1;
    if (movieTitleFetchController) {
      try {
        movieTitleFetchController.abort();
      } catch {
        // ignore
      }
      movieTitleFetchController = null;
    }
    if (addSeriesLinksList) {
      addSeriesLinksList.querySelectorAll(".series-modal-link-row").forEach((r) => {
        cancelPendingMovieTitleFetch(r);
      });
    }
  }

  function isGenericMediaTitle(text) {
    const clean = String(text || "").trim().toLowerCase();
    if (!clean || clean.length < 2) return true;
    const blocked = [
      "hubcloud",
      "hubdrive",
      "fast-dl",
      "fastdl",
      "nexdrive",
      "gdflix",
      "filepress",
      "gdtot",
      "share.google",
      "google drive",
      "drive",
      "download",
      "redirecting",
      "just a moment",
      "attention required",
      "cloudflare",
      "access denied",
      "403 forbidden",
      "404 not found",
      "not found",
      "error",
      "loading",
      "verify",
      "human",
      "welcome",
      "home",
      "share",
      "link",
      "file",
    ];
    return blocked.some((term) => clean === term || (clean.length < 22 && clean.includes(term)));
  }

  function cleanFetchedMediaTitle(rawText) {
    let text = String(rawText || "").replace(/\s+/g, " ").trim();
    if (!text) return "";

    // Strip common site suffixes like "| HubCloud" or "- Fast-DL"
    text = text.replace(/\s*[-|•–—]\s*(hubcloud|hubdrive|fast[\s-]?dl|nexdrive|gdflix|filepress|gdtot|hdhub4u|vegamovies|filmyzilla|mkvcinemas|bollyflix|imdb|justwatch|netflix|prime video|hotstar|jiohotstar|youtube).*$/i, "");
    // Strip file extensions
    text = text.replace(/\.(mkv|mp4|avi|mov|webm|zip|rar)$/i, "");
    // Strip common release/quality noise
    text = text.replace(/[._+]+/g, " ");
    text = text.replace(/\b(download|full movie|watch online|free|org|official|multi[\s-]?audio|dual[\s-]?audio|esubs?|msubs?|hq|hd|fhd|uhd|4k|2160p|1080p|720p|480p|360p|web[\s-]?dl|web[\s-]?rip|hd[\s-]?rip|bluray|blu[\s-]?ray|brrip|hdtv|hdts|camrip|predvd|x264|x265|h264|h265|hevc|10bit|8bit|aac|ddp?5\.?1|atmos|uncut|extended|hindi|english|gujarati|tamil|telugu|malayalam|kannada|punjabi|bengali|marathi|dubbed)\b/gi, " ");
    text = text.replace(/[\[\]()]{2,}/g, " ");
    text = text.replace(/\(\s*\)|\[\s*\]/g, " ");
    text = text.replace(/\s*[-|•–—:]+\s*$/g, "");
    text = text.replace(/^\s*[-|•–—:]+\s*/g, "");
    text = text.replace(/\s{2,}/g, " ").trim();

    if (!text || text.length < 2 || isGenericMediaTitle(text)) return "";
    // Reject opaque random IDs like "7vdv8oykdb1yvze"
    if (/^[a-z0-9]{10,}$/i.test(text) && /\d/.test(text) && /[a-z]/i.test(text)) return "";
    return text.slice(0, 90);
  }

  function splitShowAndPartFromTitle(cleanTitle) {
    let text = String(cleanTitle || "").replace(/\s+/g, " ").trim();
    if (!text) return { showTitle: "", partLabel: "" };

    // Normalize compact range forms like "1to 4" / "1to4" -> "1 to 4"
    text = text.replace(/(\d+)\s*to\s*(\d+)/gi, "$1 to $2");

    // 1. "<Show Name> Season 5 1 to 4" or "<Show Name> S1 (Part 1)"
    const seasonMatch = text.match(/^(.*?)\s+((?:season|s)\s*\d{1,2}(?:\s*(?:ep|episode|e|part|pt|\d+)\s*\d*(?:\s*(?:to|-)\s*\d+)?)?.*)$/i);
    if (seasonMatch && seasonMatch[1] && seasonMatch[1].trim().length >= 2) {
      return {
        showTitle: seasonMatch[1].trim(),
        partLabel: text,
      };
    }

    // 2. "<Show Name> Part 1" / "Ep 1 to 4" / "Vol 2"
    const partMatch = text.match(/^(.*?)\s+((?:part|pt|ep|episode|vol)\s*\d+(?:\s*(?:to|-)\s*\d+)?)$/i);
    if (partMatch && partMatch[1] && partMatch[1].trim().length >= 2) {
      return {
        showTitle: partMatch[1].trim(),
        partLabel: text,
      };
    }

    // 3. "<Show Name> 1 to 4" / "<Show Name> 1-4"
    const rangeMatch = text.match(/^(.*?)\s+(\d{1,3}\s*(?:to|-)\s*\d{1,3})$/i);
    if (rangeMatch && rangeMatch[1] && rangeMatch[1].trim().length >= 2) {
      return {
        showTitle: rangeMatch[1].trim(),
        partLabel: text,
      };
    }

    return { showTitle: text, partLabel: "" };
  }

  function findSavedMovieOrSeriesTitleByUrl(rawUrl) {
    const targetKey = normalizeUrlForCompare(rawUrl);
    if (!targetKey) return null;

    const grids = [
      document.getElementById("moviesGrid"),
      document.getElementById("webSeriesGrid"),
    ].filter(Boolean);

    for (const grid of grids) {
      for (const card of grid.querySelectorAll(":scope > .link-card")) {
        if (isSeriesCollectionCard(card)) {
          for (const row of card.querySelectorAll(".series-ep-row")) {
            const href = row.querySelector("a.series-ep-open")?.getAttribute("href") || "";
            if (normalizeUrlForCompare(href) === targetKey) {
              return {
                showTitle: row.dataset.epShow || "",
                partLabel: row.dataset.epLabel || "",
                sizeGb: normalizeSizeGb(row.dataset.epSizeGb),
              };
            }
          }
          continue;
        }
        const href = card.querySelector("a.primary-action")?.getAttribute("href") || "";
        if (normalizeUrlForCompare(href) === targetKey) {
          return {
            showTitle: card.querySelector(".card-title")?.textContent?.trim() || "",
            partLabel: "",
            sizeGb: normalizeSizeGb(card.dataset.sizeGb),
          };
        }
      }
    }
    return null;
  }

  function extractMediaTitleFromUrlSlug(rawUrl) {
    const normalized = normalizeUrl(rawUrl || "");
    if (!normalized) return "";
    try {
      const parsed = new URL(normalized);
      const queryTitle = parsed.searchParams.get("title") || parsed.searchParams.get("name") || parsed.searchParams.get("q");
      if (queryTitle) {
        const cleanedQuery = cleanFetchedMediaTitle(decodeURIComponent(queryTitle));
        if (cleanedQuery) return cleanedQuery;
      }

      const segments = parsed.pathname
        .split("/")
        .map((seg) => decodeURIComponent(seg || "").trim())
        .filter(Boolean);

      const skipSegments = new Set(["drive", "file", "files", "download", "dl", "view", "watch", "movie", "movies", "series", "web-series", "s", "d", "v", "f", "link", "links", "share", "open"]);
      for (let i = segments.length - 1; i >= 0; i -= 1) {
        const seg = segments[i];
        if (skipSegments.has(seg.toLowerCase())) continue;
        // Skip opaque random tokens (e.g. "7vdv8oykdb1yvze")
        if (/^[a-z0-9]{9,}$/i.test(seg) && !/[-_.\s]/.test(seg)) continue;
        if (/^\d+$/.test(seg)) continue;
        if (!/[-_.\s]/.test(seg) && seg.length < 4) continue;
        const cleaned = cleanFetchedMediaTitle(seg.replace(/[-_]+/g, " "));
        if (cleaned) {
          return cleaned.replace(/\b[a-z]/g, (ch) => ch.toUpperCase());
        }
      }
      return "";
    } catch {
      return "";
    }
  }

  async function fetchTitleViaTimeout(url, parentSignal, timeoutMs = 6500, { method = "GET", headersOnly = false } = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const onParentAbort = () => controller.abort();
    if (parentSignal) {
      if (parentSignal.aborted) {
        clearTimeout(timer);
        throw new Error("aborted");
      }
      parentSignal.addEventListener("abort", onParentAbort, { once: true });
    }
    try {
      const response = await fetch(url, {
        method,
        signal: controller.signal,
        credentials: "omit",
      });
      if (!response.ok) return headersOnly ? null : "";
      if (headersOnly) return response.headers;
      return await response.text();
    } finally {
      clearTimeout(timer);
      if (parentSignal) parentSignal.removeEventListener("abort", onParentAbort);
    }
  }

  function stripUrlFragmentForFetch(rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      parsed.hash = "";
      return parsed.toString();
    } catch {
      return String(rawUrl || "").split("#")[0];
    }
  }

  function isLikelyDirectFileUrl(rawUrl) {
    try {
      const pathname = new URL(rawUrl).pathname.toLowerCase();
      return /\.(mkv|mp4|avi|mov|webm|m4v|zip|rar|7z|iso)$/.test(pathname);
    } catch {
      return false;
    }
  }

  function getHubCloudMirrorLookupUrl(rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      const host = parsed.hostname.toLowerCase();
      if (/^(?:www\.)?hubcloud\.[a-z0-9.-]+$/.test(host) && host !== "hubcloud.mov" && host !== "www.hubcloud.mov") {
        if (/^\/drive\/[^/?#]+/i.test(parsed.pathname)) {
          return `https://hubcloud.mov${parsed.pathname}${parsed.search}`;
        }
      }
      return "";
    } catch {
      return "";
    }
  }

  function extractSizeFromHtmlDoc(doc, rawHtml = "") {
    if (doc) {
      // 1. Direct common file-host selectors (HubCloud, HubDrive, GDFlix, Fast-DL, NexDrive, etc.)
      const sizeSelectors = [
        "#size",
        "#filesize",
        "#file-size",
        ".size",
        ".filesize",
        ".file-size",
        "[itemprop='contentSize']",
        "[data-size]",
        "[data-filesize]",
      ];
      for (const selector of sizeSelectors) {
        const nodes = doc.querySelectorAll(selector);
        for (const el of nodes) {
          const candidates = [
            el.getAttribute("data-size"),
            el.getAttribute("data-filesize"),
            el.getAttribute("content"),
            el.textContent,
          ];
          for (const cand of candidates) {
            if (!cand) continue;
            const parsed =
              normalizeSizeGb(cand) ||
              parseSizeFromText(cand, { minGb: 0.01 });
            if (parsed) return parsed;
          }
        }
      }

      // 2. Meta tags & title
      const metaCandidates = [
        doc.querySelector('meta[property="og:title"]')?.getAttribute("content"),
        doc.querySelector('meta[name="twitter:title"]')?.getAttribute("content"),
        doc.querySelector("title")?.textContent,
        doc.querySelector('meta[property="og:description"]')?.getAttribute("content"),
        doc.querySelector('meta[name="description"]')?.getAttribute("content"),
        doc.querySelector('meta[name="twitter:description"]')?.getAttribute("content"),
      ].filter(Boolean);
      for (const candidate of metaCandidates) {
        const parsed = parseSizeFromText(candidate, { minGb: 0.05 });
        if (parsed) return parsed;
      }

      // 3. Structured JSON-LD
      const ldScripts = doc.querySelectorAll('script[type="application/ld+json"]');
      for (const scriptEl of ldScripts) {
        const jsonText = scriptEl.textContent || "";
        if (!jsonText) continue;
        try {
          const data = JSON.parse(jsonText);
          const rawVal =
            data?.contentSize ||
            data?.fileSize ||
            data?.size ||
            (Array.isArray(data?.["@graph"])
              ? data["@graph"].find((n) => n?.contentSize || n?.fileSize)?.contentSize
              : null);
          if (rawVal) {
            const parsed =
              normalizeSizeGb(rawVal) ||
              parseSizeFromText(String(rawVal), { minGb: 0.01 }) ||
              bytesToSizeGb(rawVal);
            if (parsed) return parsed;
          }
        } catch {
          // ignore malformed ld+json
        }
      }

      // 4. Labelled table rows / list items / info blocks (e.g. "File Size | 11.66 GB")
      const labelNodes = doc.querySelectorAll("li, tr, p, div, span, td, th, dt, dd");
      for (const el of labelNodes) {
        if (el.children.length > 4) continue;
        const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
        if (!txt || txt.length > 140) continue;
        if (/\b(?:file\s*size|total\s*size|size)\b/i.test(txt)) {
          let parsed = parseSizeFromText(txt, { labeledOnly: true, minGb: 0.01 });
          if (!parsed && el.nextElementSibling) {
            const nextTxt = (el.nextElementSibling.textContent || "").replace(/\s+/g, " ").trim();
            parsed = normalizeSizeGb(nextTxt) || parseSizeFromText(nextTxt, { minGb: 0.01 });
          }
          if (parsed) return parsed;
        }
      }

      // 5. Visible body text (without script/style/noscript/svg noise)
      if (doc.body) {
        const clone = doc.body.cloneNode(true);
        clone.querySelectorAll("script, style, noscript, svg, template").forEach((n) => n.remove());
        const visibleText = (clone.textContent || "").replace(/\s+/g, " ").slice(0, 40000);
        const labeled = parseSizeFromText(visibleText, { labeledOnly: true, minGb: 0.01 });
        if (labeled) return labeled;
        const bracketedOrBare = parseSizeFromText(visibleText, { minGb: 0.05, strictCaseBare: true });
        if (bracketedOrBare) return bracketedOrBare;
      }
    }

    // 6. Raw HTML / script fallback (e.g. JS-embedded file size or byte count)
    if (rawHtml) {
      const labeledRaw = parseSizeFromText(rawHtml, { labeledOnly: true, minGb: 0.01 });
      if (labeledRaw) return labeledRaw;
      const byteMatch = rawHtml.match(/"(?:file_?size|contentSize|size_bytes|total_bytes|length)"\s*:\s*"?(\d{7,14})"?/i);
      if (byteMatch && byteMatch[1]) {
        const parsedBytes = bytesToSizeGb(byteMatch[1]);
        if (parsedBytes) return parsedBytes;
      }
    }
    return null;
  }

  function extractMetadataFromHtmlText(htmlText) {
    try {
      const doc = new DOMParser().parseFromString(htmlText, "text/html");
      const ogTitle = doc.querySelector('meta[property="og:title"]')?.getAttribute("content") || "";
      const twTitle = doc.querySelector('meta[name="twitter:title"]')?.getAttribute("content") || "";
      const pageTitle = doc.querySelector("title")?.textContent || "";
      const fileNameEl =
        doc.querySelector("#filename, .file-name, .filename, [data-filename]")?.textContent ||
        doc.querySelector("h1, h2, .card-header")?.textContent ||
        "";
      let title = "";
      for (const candidate of [ogTitle, twTitle, pageTitle, fileNameEl]) {
        const cleaned = cleanFetchedMediaTitle(candidate);
        if (cleaned) {
          title = cleaned;
          break;
        }
      }
      const sizeGb = extractSizeFromHtmlDoc(doc, htmlText);
      return { title, sizeGb };
    } catch {
      return {
        title: "",
        sizeGb: parseSizeFromText(htmlText, { labeledOnly: true, minGb: 0.01 }),
      };
    }
  }

  function extractMetadataFromJinaText(rawText) {
    const text = String(rawText || "");
    if (!text) return { title: "", sizeGb: null };
    const titleMatch = text.match(/^Title:\s*(.+)$/im);
    const rawTitle = titleMatch ? titleMatch[1].trim() : "";
    const title = cleanFetchedMediaTitle(rawTitle);

    const contentIdx = text.search(/^Markdown Content:\s*/im);
    const body = contentIdx >= 0
      ? text.slice(contentIdx).replace(/^Markdown Content:\s*/i, "")
      : text
          .split(/\r?\n/)
          .filter((line) => !/^(?:URL Source|Warning|Published Time):/i.test(line.trim()))
          .join("\n");

    const sizeGb =
      parseSizeFromText(rawTitle, { minGb: 0.05, strictCaseBare: true }) ||
      parseSizeFromText(body, { labeledOnly: true, minGb: 0.01 }) ||
      parseSizeFromText(body, { minGb: 0.05, strictCaseBare: true });

    return { title, sizeGb };
  }

  function extractSizeFromValueOrList(rawValue, { minGb = 0.01 } = {}) {
    if (!rawValue) return null;
    const list = Array.isArray(rawValue) ? rawValue : [rawValue];
    for (const entry of list) {
      const str = String(entry || "").trim();
      if (!str) continue;
      const parsed =
        normalizeSizeGb(str) ||
        parseSizeFromText(str, { minGb, strictCaseBare: true });
      if (parsed) return parsed;
    }
    return null;
  }

  function getConfiguredMediaProxyUrl() {
    try {
      const cfg = window.PERSONAL_LINKS_SYNC_CONFIG?.mediaProxyUrl || "";
      const clean = String(cfg).trim();
      return clean && /^https?:\/\//i.test(clean) ? clean : "";
    } catch {
      return "";
    }
  }

  function isCaptchaChallengeHtml(htmlText) {
    const text = String(htmlText || "");
    if (!text) return false;
    return /class=["'][^"']*(?:cf-turnstile|g-recaptcha|h-captcha)|Please verify that you are human|Verify you are human|Checking your browser before accessing/i.test(text);
  }

  function extractR2MetaEndpointUrl(htmlText, pageUrl) {
    if (!htmlText || !pageUrl) return "";
    try {
      const base = new URL(pageUrl);
      const doc = new DOMParser().parseFromString(htmlText, "text/html");
      const rawEndpoint =
        doc.querySelector("#r2-panel[data-endpoint]")?.getAttribute("data-endpoint") ||
        doc.querySelector("[data-endpoint]")?.getAttribute("data-endpoint") ||
        "";
      if (!rawEndpoint) return "";
      const endpointUrl = new URL(rawEndpoint, base);
      if (endpointUrl.origin !== base.origin) return "";
      endpointUrl.searchParams.set("meta", "1");
      return endpointUrl.href;
    } catch {
      return "";
    }
  }

  function parseR2MetaJson(rawText) {
    if (!rawText) return null;
    try {
      const data = JSON.parse(rawText);
      if (!data || data.ok === false) return null;
      const rawTitle = String(data.title || data.cloud?.title || "").trim();
      const title = cleanFetchedMediaTitle(rawTitle);
      const sizeGb =
        normalizeSizeGb(data.size) ||
        bytesToSizeGb(data.size_bytes) ||
        normalizeSizeGb(data.cloud?.size) ||
        bytesToSizeGb(data.cloud?.size_bytes);
      if (!title && !sizeGb) return null;
      return { title, sizeGb };
    } catch {
      return null;
    }
  }

  async function fetchR2MetaViaProxy(metaUrl, signal) {
    const encoded = encodeURIComponent(metaUrl);
    const urls = [];
    const customProxyBase = getConfiguredMediaProxyUrl();
    if (customProxyBase) {
      const sep = customProxyBase.includes("?") ? "" : "?url=";
      urls.push({ url: `${customProxyBase}${sep}${encoded}`, wrapped: false });
    }
    urls.push({ url: `https://allorigins.hexlet.app/raw?url=${encoded}`, wrapped: false });
    urls.push({ url: `https://api.allorigins.win/get?url=${encoded}`, wrapped: true });

    for (const entry of urls) {
      try {
        const text = await fetchTitleViaTimeout(entry.url, signal, 10000);
        if (!text) continue;
        const jsonText = entry.wrapped ? (JSON.parse(text)?.contents || "") : text;
        const parsed = parseR2MetaJson(jsonText);
        if (parsed && (parsed.sizeGb || parsed.title)) return parsed;
      } catch {
        if (signal?.aborted) throw new Error("aborted");
      }
    }
    return null;
  }

  async function extractMetadataFromHtmlWithFollowUp(htmlText, pageUrl, signal) {
    const baseMeta = extractMetadataFromHtmlText(htmlText);
    if (baseMeta.sizeGb) return baseMeta;

    // Resolve Fast Download / R2 panel metadata endpoint (e.g. fast-dl.one/dl/...)
    const metaEndpointUrl = extractR2MetaEndpointUrl(htmlText, pageUrl);
    if (metaEndpointUrl) {
      const r2Meta = await fetchR2MetaViaProxy(metaEndpointUrl, signal);
      if (r2Meta) {
        return {
          title: r2Meta.title || baseMeta.title,
          sizeGb: r2Meta.sizeGb || baseMeta.sizeGb,
        };
      }
    }

    if (isCaptchaChallengeHtml(htmlText)) {
      return { ...baseMeta, captchaRequired: true };
    }
    return baseMeta;
  }

  function buildMediaMetaProviders(targetUrl, signal, { fastOnly = false } = {}) {
    const encoded = encodeURIComponent(targetUrl);
    const providers = [];

    // Optional user-configured proxy (e.g. free Cloudflare Worker) for instant unlimited fetches
    const customProxyBase = getConfiguredMediaProxyUrl();
    if (customProxyBase) {
      providers.push(async () => {
        const sep = customProxyBase.includes("?") ? "" : "?url=";
        const html = await fetchTitleViaTimeout(`${customProxyBase}${sep}${encoded}`, signal, 10000);
        if (!html) return null;
        return extractMetadataFromHtmlWithFollowUp(html, targetUrl, signal);
      });
    }

    // 1. AllOrigins (Hexlet mirror) /raw HTML proxy (fastest, CORS-enabled, verified on HubCloud, NextDrive, share.google & fast-dl.one/dl)
    providers.push(async () => {
      const html = await fetchTitleViaTimeout(`https://allorigins.hexlet.app/raw?url=${encoded}`, signal, 12000);
      if (!html) return null;
      return extractMetadataFromHtmlWithFollowUp(html, targetUrl, signal);
    });

    // 2. Jina Reader plain-text/markdown proxy (simple GET, CORS-enabled, verified on HubCloud & NextDrive)
    providers.push(async () => {
      const text = await fetchTitleViaTimeout(`https://r.jina.ai/${targetUrl}`, signal, 12000);
      if (!text) return null;
      return extractMetadataFromJinaText(text);
    });

    if (!fastOnly) {
      // 3. Microlink selector API fallback (may rate-limit with 429 on free tier)
      providers.push(async () => {
        const apiUrl = `https://api.microlink.io/?url=${encoded}&data.sizes.selectorAll=%23size&data.html.selector=body`;
        const text = await fetchTitleViaTimeout(apiUrl, signal, 12000);
        if (!text) return null;
        const payload = JSON.parse(text);
        if (payload?.status !== "success" || !payload?.data) return null;
        const rawTitle = payload.data.title || "";
        const rawDesc = payload.data.description || "";
        let title = cleanFetchedMediaTitle(rawTitle);
        let sizeGb =
          extractSizeFromValueOrList(payload.data.sizes, { minGb: 0.01 }) ||
          parseSizeFromText(rawTitle, { minGb: 0.05, strictCaseBare: true }) ||
          parseSizeFromText(rawDesc, { minGb: 0.05, strictCaseBare: true });
        if ((!sizeGb || !title) && payload.data.html) {
          const bodyMeta = extractMetadataFromHtmlText(payload.data.html);
          if (!title && bodyMeta.title) title = bodyMeta.title;
          if (!sizeGb && bodyMeta.sizeGb) sizeGb = bodyMeta.sizeGb;
        }
        return { title, sizeGb };
      });

      // 4. AllOrigins /get JSON proxy fallback
      providers.push(async () => {
        const text = await fetchTitleViaTimeout(`https://api.allorigins.win/get?url=${encoded}`, signal, 15000);
        if (!text) return null;
        const payload = JSON.parse(text);
        const html = payload?.contents || "";
        if (!html) return null;
        return extractMetadataFromHtmlWithFollowUp(html, targetUrl, signal);
      });
    }

    return providers;
  }

  async function raceMediaMetaProviders(providers, signal, initial = {}) {
    let bestTitle = initial.title || "";
    let bestSizeGb = initial.sizeGb || null;
    let captchaRequired = Boolean(initial.captchaRequired);
    if (providers.length === 0) return { title: bestTitle, sizeGb: bestSizeGb, captchaRequired };

    await new Promise((resolve) => {
      let remaining = providers.length;
      let graceTimer = null;
      let finished = false;

      const onAbort = () => finish();

      const finish = () => {
        if (finished) return;
        finished = true;
        if (graceTimer) clearTimeout(graceTimer);
        if (signal) signal.removeEventListener("abort", onAbort);
        resolve();
      };

      if (signal) {
        if (signal.aborted) {
          finish();
          return;
        }
        signal.addEventListener("abort", onAbort, { once: true });
      }

      providers.forEach((runProvider) => {
        runProvider()
          .then((meta) => {
            if (finished || !meta) return;
            if (!bestTitle && meta.title) bestTitle = meta.title;
            if (!bestSizeGb && meta.sizeGb) bestSizeGb = meta.sizeGb;
            if (meta.captchaRequired) captchaRequired = true;
            if (bestTitle && bestSizeGb) {
              finish();
            } else if (bestSizeGb && !graceTimer) {
              graceTimer = setTimeout(finish, 900);
            }
          })
          .catch(() => {
            // Ignore single provider errors so others can succeed
          })
          .finally(() => {
            remaining -= 1;
            if (remaining <= 0) finish();
          });
      });
    });

    if (signal?.aborted) throw new Error("aborted");
    return { title: bestTitle, sizeGb: bestSizeGb, captchaRequired };
  }

  async function fetchRemoteMediaMeta(rawUrl, signal) {
    const cleanUrl = stripUrlFragmentForFetch(rawUrl);
    const cached = remoteMediaMetaCache.get(cleanUrl);
    if (cached && cached.sizeGb) {
      return { ...cached };
    }

    // 0. If direct media file URL, try CORS HEAD Content-Length
    if (isLikelyDirectFileUrl(cleanUrl)) {
      try {
        const headers = await fetchTitleViaTimeout(cleanUrl, signal, 4000, {
          method: "HEAD",
          headersOnly: true,
        });
        const contentLen = headers?.get("content-length");
        const directSize = bytesToSizeGb(contentLen);
        if (directSize) {
          const result = { title: extractMediaTitleFromUrlSlug(cleanUrl), sizeGb: directSize };
          remoteMediaMetaCache.set(cleanUrl, result);
          return result;
        }
      } catch {
        if (signal?.aborted) throw new Error("aborted");
      }
    }

    let result = await raceMediaMetaProviders(
      buildMediaMetaProviders(cleanUrl, signal),
      signal,
      { title: cached?.title || "", sizeGb: null }
    );

    // Fallback for alternate HubCloud domains (e.g. hubcloud.cx JS redirect) via hubcloud.mov mirror
    if (!result.sizeGb) {
      const mirrorUrl = getHubCloudMirrorLookupUrl(cleanUrl);
      if (mirrorUrl) {
        const mirrorResult = await raceMediaMetaProviders(
          buildMediaMetaProviders(mirrorUrl, signal, { fastOnly: true }),
          signal,
          result
        );
        result = {
          title: result.title || mirrorResult.title,
          sizeGb: result.sizeGb || mirrorResult.sizeGb,
        };
      }
    }

    if (result.sizeGb) {
      remoteMediaMetaCache.set(cleanUrl, result);
    }
    return result;
  }

  function applyResolvedMovieTitle({ showTitle, partLabel = "", sizeGb = null }, { force = false, row = null, isSeriesMode = false, sourceUrl = "" } = {}) {
    let appliedAnything = false;
    let appliedSize = null;

    if (
      showTitle &&
      addItemTitleInput &&
      (force || !addItemTitleEditedByUser || addItemTitleInput.value.trim() === "" || addItemTitleInput.value.trim() === lastAutoSuggestedTitle)
    ) {
      addItemTitleInput.value = showTitle;
      lastAutoSuggestedTitle = showTitle;
      if (force) addItemTitleEditedByUser = false;
      appliedAnything = true;
    }

    if (isSeriesMode && row && partLabel) {
      const labelInput = row.querySelector(".series-link-label-input");
      if (
        labelInput &&
        (force || labelInput.dataset.labelEdited !== "true" || labelInput.value.trim() === "")
      ) {
        labelInput.value = partLabel;
        if (force) labelInput.dataset.labelEdited = "false";
        appliedAnything = true;
      }
    }

    const normSize = normalizeSizeGb(sizeGb);
    if (normSize) {
      if (isSeriesMode && row) {
        const rowSizeInput = row.querySelector(".series-link-size-input");
        const curVal = rowSizeInput ? rowSizeInput.value.trim() : "";
        const canAutoReplace = rowSizeInput && (curVal === "" || curVal === rowSizeInput.dataset.autoSizeValue);
        if (rowSizeInput && (force || canAutoReplace)) {
          rowSizeInput.value = String(normSize);
          rowSizeInput.dataset.autoSizeValue = String(normSize);
          if (sourceUrl) rowSizeInput.dataset.autoSizeUrl = sourceUrl;
          flashSizeInput(rowSizeInput);
          updateAddItemSizeHint();
          appliedAnything = true;
          appliedSize = normSize;
        }
      } else if (!isSeriesMode && addItemSizeInput) {
        const curVal = addItemSizeInput.value.trim();
        const canAutoReplace = curVal === "" || curVal === addItemSizeInput.dataset.autoSizeValue;
        if (force || canAutoReplace) {
          addItemSizeInput.value = String(normSize);
          addItemSizeInput.dataset.autoSizeValue = String(normSize);
          if (sourceUrl) addItemSizeInput.dataset.autoSizeUrl = sourceUrl;
          flashSizeInput(addItemSizeInput);
          updateAddItemSizeHint({
            autoMessage: `Auto-detected from link: ${formatSizeGb(normSize)}`,
            state: "auto",
          });
          appliedAnything = true;
          appliedSize = normSize;
        }
      }
    }

    return { appliedAnything, appliedSize };
  }

  async function resolveMovieTitleFromUrl(rawUrl, { force = false, row = null } = {}) {
    if (addItemSectionSelect?.value !== "movies" && addItemSectionSelect?.value !== "web-series") return;
    const normalized = normalizeUrl(rawUrl || "");
    if (!normalized) {
      if (!row) {
        setMovieTitleFetchStatus("", "");
        updateAddItemSizeHint();
      }
      return;
    }

    const isSeriesMode = isAddModalSeriesMode();
    cancelPendingMovieTitleFetch(row);

    let seq = 0;
    let rowState = null;
    if (row) {
      rowState = seriesRowFetchState.get(row) || { seq: 0, controller: null };
      rowState.seq += 1;
      seq = rowState.seq;
      seriesRowFetchState.set(row, rowState);
    } else {
      seq = movieTitleFetchSeq;
    }

    const isCurrent = () => (row ? seriesRowFetchState.get(row)?.seq === seq : seq === movieTitleFetchSeq);

    let localTitle = "";
    let localPartLabel = "";
    let localSizeGb = null;
    let localSource = "";

    // Clear stale auto-filled size when the user pastes/enters a different URL
    const targetSizeInput = isSeriesMode && row ? row.querySelector(".series-link-size-input") : addItemSizeInput;
    if (
      targetSizeInput &&
      targetSizeInput.dataset.autoSizeValue &&
      targetSizeInput.dataset.autoSizeUrl &&
      targetSizeInput.dataset.autoSizeUrl !== normalized &&
      targetSizeInput.value.trim() === targetSizeInput.dataset.autoSizeValue
    ) {
      targetSizeInput.value = "";
      delete targetSizeInput.dataset.autoSizeValue;
      delete targetSizeInput.dataset.autoSizeUrl;
      updateAddItemSizeHint();
    }

    // 1. Instant lookup from already-saved movies/series (skip short-circuit when user clicks Auto Fetch)
    const saved = !force ? findSavedMovieOrSeriesTitleByUrl(normalized) : null;
    if (saved && (saved.showTitle || saved.sizeGb)) {
      localTitle = saved.showTitle || "";
      localPartLabel = saved.partLabel || "";
      localSizeGb = saved.sizeGb || null;
      localSource = "saved list";
      applyResolvedMovieTitle(saved, { force, row, isSeriesMode, sourceUrl: normalized });
      updateAddItemLogoPreview();
      if (localTitle && localSizeGb) {
        const sizeMsg = ` · ${formatSizeGb(localSizeGb)}`;
        setMovieTitleFetchStatus(
          "success",
          `Auto-filled from saved list: "${localTitle}"${localPartLabel ? ` · ${localPartLabel}` : ""}${sizeMsg}`
        );
        return;
      }
    }

    // 2. Instant parse from URL slug (if descriptive)
    if (!localTitle || !localSizeGb) {
      const slugTitle = extractMediaTitleFromUrlSlug(normalized);
      const slugSize = parseSizeFromText(decodeURIComponent(normalized), { minGb: 0.05 });
      if (slugTitle || slugSize) {
        const parsedSlug = slugTitle
          ? (isSeriesMode ? splitShowAndPartFromTitle(slugTitle) : { showTitle: slugTitle, partLabel: "" })
          : { showTitle: "", partLabel: "" };
        if (!localTitle && parsedSlug.showTitle) {
          localTitle = parsedSlug.showTitle;
          localPartLabel = parsedSlug.partLabel;
          if (!localSource) localSource = "link";
        }
        if (!localSizeGb && slugSize) {
          localSizeGb = slugSize;
          if (!localSource) localSource = "link";
        }
        applyResolvedMovieTitle({ ...parsedSlug, sizeGb: slugSize }, { force, row, isSeriesMode, sourceUrl: normalized });
        updateAddItemLogoPreview();
        if (localTitle && localSizeGb) {
          setMovieTitleFetchStatus(
            "success",
            `Auto-filled from link: "${localTitle}" · ${formatSizeGb(localSizeGb)}`
          );
          return;
        }
      }
    }

    // 3. Live remote metadata fetch (always runs if sizeGb or title is still missing!)
    const controller = new AbortController();
    if (row && rowState) {
      rowState.controller = controller;
    } else {
      movieTitleFetchController = controller;
    }

    const rowSizeInput = row?.querySelector(".series-link-size-input");
    if (localTitle && !localSizeGb) {
      setMovieTitleFetchStatus("loading", `Got "${localTitle}" — checking file size (GB)...`);
    } else {
      setMovieTitleFetchStatus("loading", "Fetching name & size (GB) from link...");
    }
    if (!isSeriesMode && (!addItemSizeInput?.value.trim() || force)) {
      updateAddItemSizeHint({ autoMessage: "Detecting file size (GB) from link...", state: "loading" });
    }
    if (fetchMovieTitleBtn && !row) fetchMovieTitleBtn.disabled = true;
    const rowFetchBtn = row?.querySelector(".series-modal-fetch-btn");
    if (rowFetchBtn) rowFetchBtn.disabled = true;
    if (rowSizeInput && (!rowSizeInput.value.trim() || force)) {
      rowSizeInput.placeholder = "...";
    }

    try {
      const remoteMeta = await fetchRemoteMediaMeta(normalized, controller.signal);
      if (!isCurrent()) return;

      const finalSizeGb = remoteMeta.sizeGb || localSizeGb || null;
      const parsedRemoteTitle = remoteMeta.title
        ? (isSeriesMode ? splitShowAndPartFromTitle(remoteMeta.title) : { showTitle: remoteMeta.title, partLabel: "" })
        : { showTitle: "", partLabel: "" };
      const finalShowTitle = localTitle || parsedRemoteTitle.showTitle;
      const finalPartLabel = localPartLabel || parsedRemoteTitle.partLabel;

      if (finalShowTitle || finalSizeGb) {
        const { appliedAnything } = applyResolvedMovieTitle(
          {
            showTitle: parsedRemoteTitle.showTitle,
            partLabel: parsedRemoteTitle.partLabel,
            sizeGb: remoteMeta.sizeGb,
          },
          { force, row, isSeriesMode, sourceUrl: normalized }
        );
        const parts = [];
        if (finalShowTitle) parts.push(`"${finalShowTitle}"`);
        if (finalPartLabel) parts.push(finalPartLabel);
        if (finalSizeGb) parts.push(formatSizeGb(finalSizeGb));
        else parts.push("size not found");

        setMovieTitleFetchStatus(
          finalSizeGb ? "success" : "error",
          finalSizeGb
            ? `${appliedAnything ? "Auto-filled" : "Detected"}: ${parts.join(" · ")}`
            : remoteMeta.captchaRequired
              ? "This link requires human verification (CAPTCHA) — enter GB manually"
              : `Detected ${finalShowTitle ? `"${finalShowTitle}"` : "link"}, but GB size was not found — enter manually`
        );
        if (!finalSizeGb && !isSeriesMode && !addItemSizeInput?.value.trim()) {
          updateAddItemSizeHint({
            autoMessage: remoteMeta.captchaRequired
              ? "This link requires CAPTCHA verification — enter GB manually."
              : "Could not auto-detect GB — enter manually.",
            state: "",
          });
        }
        updateAddItemLogoPreview();
      } else {
        setMovieTitleFetchStatus(
          "error",
          remoteMeta.captchaRequired
            ? "This link requires human verification (CAPTCHA) — enter GB manually"
            : "Could not auto-detect name or GB size from this link — enter manually"
        );
        if (!isSeriesMode && !addItemSizeInput?.value.trim()) {
          updateAddItemSizeHint({
            autoMessage: remoteMeta.captchaRequired
              ? "This link requires CAPTCHA verification — enter GB manually."
              : "Could not auto-detect GB — enter manually.",
            state: "",
          });
        }
      }
    } catch {
      if (!isCurrent()) return;
      if (localTitle) {
        setMovieTitleFetchStatus("error", `Got "${localTitle}", but could not auto-detect GB size — enter manually`);
      } else {
        setMovieTitleFetchStatus("error", "Could not auto-detect name or GB size from this link — enter manually");
      }
      if (!isSeriesMode && !addItemSizeInput?.value.trim()) {
        updateAddItemSizeHint({ autoMessage: "Could not auto-detect GB — enter manually.", state: "" });
      }
    } finally {
      if (isCurrent()) {
        if (row && rowState) {
          rowState.controller = null;
        } else {
          movieTitleFetchController = null;
        }
        if (fetchMovieTitleBtn && !row) fetchMovieTitleBtn.disabled = false;
        if (rowFetchBtn) rowFetchBtn.disabled = false;
        if (rowSizeInput) rowSizeInput.placeholder = "GB";
      }
    }
  }

  const recentPastedUrls = new Map();

  function scheduleMovieTitleFetch(rawUrl, { row = null, immediate = false } = {}) {
    if (addItemSectionSelect?.value !== "movies" && addItemSectionSelect?.value !== "web-series") return;
    const normalized = normalizeUrl(rawUrl || "");
    if (!normalized) {
      cancelPendingMovieTitleFetch(row);
      if (!row) {
        setMovieTitleFetchStatus("", "");
        updateAddItemSizeHint();
      }
      return;
    }
    const key = row || "single";
    if (immediate) {
      recentPastedUrls.set(key, { url: normalized, at: Date.now() });
    } else {
      const recent = recentPastedUrls.get(key);
      if (recent && recent.url === normalized && Date.now() - recent.at < 250) {
        return;
      }
    }
    if (row) {
      const prevTimer = seriesRowFetchTimers.get(row);
      if (prevTimer) clearTimeout(prevTimer);
      const nextTimer = setTimeout(() => {
        seriesRowFetchTimers.delete(row);
        resolveMovieTitleFromUrl(rawUrl, { force: false, row });
      }, immediate ? 40 : 400);
      seriesRowFetchTimers.set(row, nextTimer);
      return;
    }
    clearTimeout(movieTitleFetchTimer);
    movieTitleFetchTimer = setTimeout(() => {
      resolveMovieTitleFromUrl(rawUrl, { force: false, row: null });
    }, immediate ? 40 : 400);
  }

  function createSeriesLinkInputRow(label = "", url = "", sizeGb = null) {
    const row = document.createElement("div");
    row.className = "series-modal-link-row";

    const labelInput = document.createElement("input");
    labelInput.type = "text";
    labelInput.className = "modal-input series-link-label-input";
    labelInput.placeholder = "e.g. Vishakha 1 to 4";
    labelInput.value = label;
    labelInput.dataset.labelEdited = label ? "true" : "false";
    labelInput.setAttribute("aria-label", "Part or season label");
    labelInput.addEventListener("input", () => {
      labelInput.dataset.labelEdited = labelInput.value.trim() !== "" ? "true" : "false";
    });

    const urlInput = document.createElement("input");
    urlInput.type = "text";
    urlInput.className = "modal-input modal-input--mono series-link-url-input";
    urlInput.placeholder = "https://hubcloud.mov/drive/...";
    urlInput.value = url;
    urlInput.setAttribute("aria-label", "Episode or part URL");
    urlInput.addEventListener("input", () => {
      scheduleMovieTitleFetch(urlInput.value, { row, immediate: false });
    });
    urlInput.addEventListener("paste", () => {
      setTimeout(() => {
        scheduleMovieTitleFetch(urlInput.value, { row, immediate: true });
      }, 0);
    });

    const sizeInput = document.createElement("input");
    sizeInput.type = "text";
    sizeInput.inputMode = "decimal";
    sizeInput.className = "modal-input modal-input--mono series-link-size-input";
    sizeInput.placeholder = "GB";
    sizeInput.autocomplete = "off";
    const normSize = normalizeSizeGb(sizeGb);
    if (normSize) sizeInput.value = String(normSize);
    sizeInput.title = "Part size in GB (optional)";
    sizeInput.setAttribute("aria-label", "Part size in GB");
    sizeInput.addEventListener("input", () => {
      delete sizeInput.dataset.autoSizeValue;
      delete sizeInput.dataset.autoSizeUrl;
      updateAddItemSizeHint();
    });

    const fetchBtn = document.createElement("button");
    fetchBtn.type = "button";
    fetchBtn.className = "series-modal-fetch-btn";
    fetchBtn.title = "Auto-fetch name & size from link";
    fetchBtn.setAttribute("aria-label", "Auto-fetch name and size from link");
    fetchBtn.append(createSvgIcon("search"));
    fetchBtn.addEventListener("click", () => {
      resolveMovieTitleFromUrl(urlInput.value, { force: true, row });
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "series-modal-remove-btn";
    removeBtn.title = "Remove link";
    removeBtn.setAttribute("aria-label", "Remove link row");
    removeBtn.append(createSvgIcon("trash"));
    removeBtn.addEventListener("click", () => {
      cancelPendingMovieTitleFetch(row);
      row.remove();
      syncSeriesLinkRemoveButtons();
      updateAddItemSizeHint();
    });

    row.append(labelInput, urlInput, sizeInput, fetchBtn, removeBtn);
    return row;
  }

  function resetSeriesLinkRows(links = []) {
    if (!addSeriesLinksList) return;
    addSeriesLinksList.innerHTML = "";
    const initial = links.length > 0 ? links : [{ label: "", url: "", sizeGb: null }];
    initial.forEach((entry) => {
      addSeriesLinksList.append(createSeriesLinkInputRow(entry.label || "", entry.url || "", entry.sizeGb));
    });
    syncSeriesLinkRemoveButtons();
    updateAddItemSizeHint();
  }

  function appendBlankSeriesLinkRow() {
    if (!addSeriesLinksList) return;
    const row = createSeriesLinkInputRow("", "", null);
    addSeriesLinksList.append(row);
    syncSeriesLinkRemoveButtons();
    updateAddItemSizeHint();
    row.querySelector(".series-link-label-input")?.focus();
  }

  function collectSeriesLinksFromModal() {
    if (!addSeriesLinksList) return { links: [], invalidInput: null };
    const rows = Array.from(addSeriesLinksList.querySelectorAll(".series-modal-link-row"));
    const links = [];
    let invalidInput = null;
    rows.forEach((row) => {
      const labelEl = row.querySelector(".series-link-label-input");
      const urlEl = row.querySelector(".series-link-url-input");
      const sizeEl = row.querySelector(".series-link-size-input");
      const rawLabel = (labelEl?.value || "").trim();
      const rawUrl = (urlEl?.value || "").trim();
      const partSize = normalizeSizeGb(sizeEl?.value || "");
      if (!rawLabel && !rawUrl) return;
      const normalized = normalizeUrl(rawUrl);
      if (!normalized) {
        if (!invalidInput) invalidInput = urlEl;
        return;
      }
      links.push({
        label: rawLabel || `Part ${links.length + 1}`,
        url: normalized,
        ...(partSize ? { sizeGb: partSize } : {}),
      });
    });
    return { links, invalidInput };
  }

  function syncAddModalFields({ preferredSubcat = null, preferredMovieType = null } = {}) {
    if (!addItemSectionSelect) return;
    const secKey = addItemSectionSelect.value;
    const secMeta = getAllLinkSections().find((s) => s.key === secKey);
    const subcats = SECTION_SUBCATEGORIES[secKey] || null;
    const isMoviesSection = secKey === "movies";
    const isWebSeriesSection = secKey === "web-series";
    const isMediaSection = isMoviesSection || isWebSeriesSection;

    if (addItemMovieTypeGroup && addItemMovieTypeSelect) {
      addItemMovieTypeGroup.hidden = true;
      addItemMovieTypeSelect.value = isWebSeriesSection ? "series" : "movie";
    }

    const isSeriesMode = isAddModalSeriesMode();

    if (addItemModalTitle && secMeta) {
      if (isMediaSection) {
        addItemModalTitle.textContent = editingLinkTarget
          ? `Edit ${isSeriesMode ? "Web Series" : "Movie"}`
          : `Add ${isSeriesMode ? "Web Series" : "Movie"}`;
      } else {
        addItemModalTitle.textContent = editingLinkTarget
          ? `Edit ${secMeta.title} Link`
          : `Add to ${secMeta.title}`;
      }
    }

    if (addItemSubcatGroup && addItemSubcatSelect) {
      if (subcats && !isMediaSection) {
        const prevSubcat = addItemSubcatSelect.value;
        addItemSubcatSelect.innerHTML = "";
        subcats.forEach((sub) => {
          const opt = document.createElement("option");
          opt.value = sub.value;
          opt.textContent = sub.label;
          addItemSubcatSelect.append(opt);
        });
        if (preferredSubcat && subcats.some((sub) => sub.value === preferredSubcat)) {
          addItemSubcatSelect.value = preferredSubcat;
        } else if (subcats.some((sub) => sub.value === activeCategory)) {
          addItemSubcatSelect.value = activeCategory;
        } else if (subcats.some((sub) => sub.value === prevSubcat)) {
          addItemSubcatSelect.value = prevSubcat;
        }
        addItemSubcatGroup.hidden = false;
      } else {
        addItemSubcatSelect.innerHTML = "";
        addItemSubcatGroup.hidden = true;
      }
    }

    if (addItemSingleUrlGroup) addItemSingleUrlGroup.hidden = isSeriesMode || editingLinkTarget?.type === "static-series";
    if (addItemSizeGroup) addItemSizeGroup.hidden = !isMediaSection;
    if (addItemSizeLabel) {
      addItemSizeLabel.textContent = isSeriesMode
        ? "Total Size (GB, Optional)"
        : "File Size (GB, Optional)";
    }
    if (addItemSizeInput) {
      addItemSizeInput.placeholder = isSeriesMode
        ? "Auto-sums parts, or enter total e.g. 8.5"
        : "e.g. 2.4 or 850 MB";
    }
    if (addItemStaticSeriesSizesWrap && editingLinkTarget?.type !== "static-series") {
      addItemStaticSeriesSizesWrap.hidden = true;
    }
    if (addItemPosterGroup) addItemPosterGroup.hidden = !isMediaSection;
    updateAddItemSizeHint();
    syncModalTagPresets(secKey);
    if (fetchMovieTitleBtn) fetchMovieTitleBtn.hidden = !isMoviesSection || isSeriesMode;
    if (!isMediaSection) {
      cancelPendingMovieTitleFetch();
      setMovieTitleFetchStatus("", "");
    }
    if (addItemUrlInput) {
      addItemUrlInput.required = !isSeriesMode && editingLinkTarget?.type !== "static-series";
      if (secMeta) addItemUrlInput.placeholder = secMeta.urlPlaceholder;
    }
    if (addItemSeriesLinksGroup) {
      const showSeriesLinks = isSeriesMode && editingLinkTarget?.type !== "static-series";
      addItemSeriesLinksGroup.hidden = !showSeriesLinks;
      if (showSeriesLinks && addSeriesLinksList && addSeriesLinksList.children.length === 0) {
        const carriedUrl = (addItemUrlInput?.value || "").trim();
        resetSeriesLinkRows(carriedUrl ? [{ label: "Part 1", url: carriedUrl }] : []);
      }
    }
    if (isSeriesMode) {
      if (addItemDuplicateWarning) addItemDuplicateWarning.hidden = true;
      if (addItemCleanNote) addItemCleanNote.hidden = true;
      if (addItemSubmitBtn) {
        addItemSubmitBtn.textContent = editingLinkTarget ? "Save Changes" : "Add Web Series";
      }
    } else if (addItemSubmitBtn) {
      addItemSubmitBtn.textContent = editingLinkTarget ? "Save Changes" : "Add Entry";
    }

    if (addItemTitleInput) {
      addItemTitleInput.placeholder = isSeriesMode
        ? "e.g. Vishakha"
        : isMoviesSection
          ? "e.g. Drishyam 3"
          : "e.g. Meet Dholakiya or GitHub Docs";
    }

    if (addItemBadgeInput && secMeta) {
      const selectedSub = subcats?.find((sub) => sub.value === addItemSubcatSelect?.value);
      addItemBadgeInput.placeholder = isSeriesMode
        ? "Default: Series"
        : `Default: ${selectedSub?.defaultBadge || secMeta.defaultBadge}`;
    }
  }

  function normalizeUrlForCompare(rawUrl) {
    const normalized = normalizeUrl(rawUrl || "");
    if (!normalized) return "";
    try {
      const parsed = new URL(normalized);
      const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
      const path = parsed.pathname.replace(/\/+$/, "");
      return `${host}${path}${parsed.search}`;
    } catch {
      return normalized.toLowerCase();
    }
  }

  function findDuplicateLink(rawUrl, excludeTarget = null) {
    const targetKey = normalizeUrlForCompare(rawUrl);
    if (!targetKey) return null;
    const allSections = getAllLinkSections();

    for (const [key, entry] of staticCardRegistry.entries()) {
      if (deletedStaticKeys.has(key)) continue;
      if (excludeTarget?.type === "static" && excludeTarget.key === key) continue;
      const override = staticOverridesData[key];
      const cardUrl = override?.url || entry.original.url;
      if (normalizeUrlForCompare(cardUrl) === targetKey) {
        const secMeta = allSections.find((s) => s.key === entry.sectionKey);
        return {
          title: override?.title || entry.original.title,
          sectionTitle: secMeta?.title || entry.sectionKey,
          compareKey: targetKey,
        };
      }
    }

    for (const item of customItemsData) {
      if (excludeTarget?.type === "custom" && excludeTarget.id === item.id) continue;
      if (Array.isArray(item.seriesLinks) && item.seriesLinks.length > 0) {
        const foundLink = item.seriesLinks.find(
          (entry) => normalizeUrlForCompare(entry.url) === targetKey
        );
        if (foundLink) {
          return {
            title: `${item.title} · ${foundLink.label}`,
            sectionTitle: "Web Series",
            compareKey: targetKey,
          };
        }
      }
      if (normalizeUrlForCompare(item.url) === targetKey) {
        const secMeta = allSections.find((s) => s.key === item.section);
        return {
          title: item.title,
          sectionTitle: secMeta?.title || item.section,
          compareKey: targetKey,
        };
      }
    }

    return null;
  }

  function updateDuplicateWarningUi() {
    if (!addItemDuplicateWarning || !addItemUrlInput) return null;
    const dup = findDuplicateLink(addItemUrlInput.value, editingLinkTarget);
    if (dup) {
      addItemDuplicateWarning.textContent = `Duplicate link warning: "${dup.title}" is already saved in ${dup.sectionTitle}.`;
      addItemDuplicateWarning.hidden = false;
      if (addItemSubmitBtn) {
        addItemSubmitBtn.textContent = editingLinkTarget ? "Save Anyway" : "Add Anyway";
      }
    } else {
      duplicateConfirmedKey = "";
      addItemDuplicateWarning.hidden = true;
      addItemDuplicateWarning.textContent = "";
      if (addItemSubmitBtn) {
        addItemSubmitBtn.textContent = editingLinkTarget ? "Save Changes" : "Add Entry";
      }
    }
    return dup;
  }

  function buildLogoColorSwatches() {
    if (!logoColorSwatches || logoColorSwatches.children.length > 0) return;
    AVATAR_CLASSES.forEach((cls) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `logo-color-swatch ${cls}`;
      btn.dataset.colorClass = cls;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.title = cls.replace("avatar--", "");
      btn.setAttribute("aria-label", `Color ${cls.replace("avatar--", "")}`);
      btn.addEventListener("click", () => {
        selectedLogoColorClass = cls;
        syncLogoPickerUi();
        updateAddItemLogoPreview();
      });
      logoColorSwatches.append(btn);
    });
  }

  function syncLogoPickerUi() {
    logoModeTabs.forEach((tab) => {
      const active = tab.getAttribute("data-logo-mode") === selectedLogoMode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    if (logoPanelUrl) logoPanelUrl.hidden = selectedLogoMode !== "url";
    if (logoPanelEmoji) logoPanelEmoji.hidden = selectedLogoMode !== "emoji";
    if (logoPanelColor) logoPanelColor.hidden = selectedLogoMode !== "color";
    if (logoColorSwatches) {
      logoColorSwatches.querySelectorAll(".logo-color-swatch").forEach((swatch) => {
        const active = swatch.dataset.colorClass === selectedLogoColorClass;
        swatch.classList.toggle("is-active", active);
        swatch.setAttribute("aria-checked", String(active));
      });
    }
  }

  function setLogoPickerState(logoConfig = null, defaultColorClass = "avatar--sky") {
    buildLogoColorSwatches();
    const normalized = normalizeLogoConfig(logoConfig);
    selectedLogoColorClass = normalized?.colorClass || (AVATAR_CLASSES.includes(defaultColorClass) ? defaultColorClass : "avatar--sky");
    if (customLogoUrlInput) customLogoUrlInput.value = normalized?.type === "url" ? normalized.value : "";
    if (customLogoEmojiInput) customLogoEmojiInput.value = normalized?.type === "emoji" ? normalized.value : "";
    selectedLogoMode = normalized?.type || "auto";
    syncLogoPickerUi();
  }

  function getSelectedLogoConfig() {
    if (selectedLogoMode === "url") {
      const cleanImg = normalizeUrl(customLogoUrlInput?.value || "");
      return cleanImg ? { type: "url", value: cleanImg } : null;
    }
    if (selectedLogoMode === "emoji") {
      const emoji = (customLogoEmojiInput?.value || "").trim();
      return emoji ? { type: "emoji", value: emoji } : null;
    }
    if (selectedLogoMode === "color") {
      return { type: "color", colorClass: selectedLogoColorClass };
    }
    return null;
  }

  logoModeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectedLogoMode = tab.getAttribute("data-logo-mode") || "auto";
      syncLogoPickerUi();
      updateAddItemLogoPreview();
    });
  });

  customLogoUrlInput?.addEventListener("input", () => {
    clearTimeout(urlPreviewTimer);
    urlPreviewTimer = setTimeout(() => updateAddItemLogoPreview(), 180);
  });

  customLogoEmojiInput?.addEventListener("input", () => {
    updateAddItemLogoPreview();
  });

  logoEmojiPresets?.addEventListener("click", (event) => {
    const btn = event.target instanceof Element ? event.target.closest("[data-emoji]") : null;
    if (!btn || !customLogoEmojiInput) return;
    customLogoEmojiInput.value = btn.getAttribute("data-emoji") || "";
    selectedLogoMode = "emoji";
    syncLogoPickerUi();
    updateAddItemLogoPreview();
  });

  function updateAddItemCleanNote() {
    if (!addItemCleanNote || !addItemUrlInput) return;
    const raw = addItemUrlInput.value.trim();
    const { removedCount } = cleanTrackingUrl(raw);
    addItemCleanNote.hidden = removedCount === 0;
  }

  function updateAddItemLogoPreview({ allowAutoTitle = false } = {}) {
    if (!addItemUrlInput) return;
    const rawUrl = addItemUrlInput.value;
    const hostname = extractValidHostname(rawUrl);

    if (
      allowAutoTitle &&
      addItemSectionSelect?.value !== "movies" &&
      addItemSectionSelect?.value !== "web-series" &&
      addItemTitleInput &&
      !addItemTitleEditedByUser &&
      (addItemTitleInput.value.trim() === "" || addItemTitleInput.value.trim() === lastAutoSuggestedTitle)
    ) {
      const suggested = suggestTitleFromUrl(rawUrl);
      if (suggested) {
        addItemTitleInput.value = suggested;
        lastAutoSuggestedTitle = suggested;
      }
    }

    updateAddItemCleanNote();

    if (!addItemLogoPreview) return;
    const fallbackLabel = addItemTitleInput?.value?.trim() || hostname || "LK";
    const initials = getInitials(fallbackLabel, "LK");
    const customLogo = getSelectedLogoConfig();
    const previewKey = customLogo
      ? JSON.stringify({ customLogo, initials })
      : `auto::${hostname}`;

    if (addItemLogoPreview.dataset.previewKey === previewKey) {
      const initialsEl = addItemLogoPreview.querySelector(".avatar-initials");
      if (initialsEl) initialsEl.textContent = initials;
      return;
    }

    addItemLogoPreview.dataset.previewKey = previewKey;
    applyLogoConfigToAvatar(addItemLogoPreview, rawUrl, customLogo, {
      fallbackClass: customLogo?.type === "color" ? customLogo.colorClass : "avatar--sky",
      initials,
    });
  }

  function openAddItemModal(sectionKey = "university") {
    if (!addItemModal || !addItemForm || !addItemSectionSelect) return;
    const allSections = getAllLinkSections();
    editingLinkTarget = null;
    duplicateConfirmedKey = "";
    addItemTitleEditedByUser = false;
    lastAutoSuggestedTitle = "";
    syncSectionSelectOptions();
    addItemForm.reset();
    addItemSectionSelect.disabled = false;
    addItemSectionSelect.value = allSections.some((s) => s.key === sectionKey)
      ? sectionKey
      : "university";
    const initialMovieType = sectionKey === "web-series" ? "series" : "movie";
    if (addItemMovieTypeSelect) addItemMovieTypeSelect.value = initialMovieType;
    resetSeriesLinkRows([]);
    if (addItemSubmitBtn) addItemSubmitBtn.textContent = "Add Entry";
    if (addItemTagsInput) addItemTagsInput.value = "";
    if (addItemSizeInput) {
      addItemSizeInput.value = "";
      delete addItemSizeInput.dataset.autoSizeValue;
      delete addItemSizeInput.dataset.autoSizeUrl;
    }
    if (addItemStaticSeriesSizesWrap) addItemStaticSeriesSizesWrap.hidden = true;
    if (addItemStaticSeriesSizesList) addItemStaticSeriesSizesList.innerHTML = "";
    if (addItemPosterInput) addItemPosterInput.value = "";
    updatePosterMiniPreview("");
    setLogoPickerState(null, "avatar--sky");
    syncAddModalFields({ preferredMovieType: initialMovieType });
    updateDuplicateWarningUi();
    updateAddItemLogoPreview();
    addItemModal.hidden = false;
    addItemTitleInput?.focus();
  }

  function openEditLinkModal(target) {
    if (!addItemModal || !addItemForm || !addItemSectionSelect) return;

    syncSectionSelectOptions();
    addItemForm.reset();
    editingLinkTarget = target;
    duplicateConfirmedKey = "";
    addItemTitleEditedByUser = true;
    lastAutoSuggestedTitle = "";

    if (target.type === "static") {
      const entry = staticCardRegistry.get(target.key);
      if (!entry) return;
      const override = staticOverridesData[target.key];
      const data = override
        ? {
            title: override.title || entry.original.title,
            url: override.url || entry.original.url,
            badge: override.badge || entry.original.badge,
            desc: typeof override.desc === "string" ? override.desc : entry.original.desc,
            category: override.category || entry.original.category,
          }
        : entry.original;

      addItemSectionSelect.value = entry.sectionKey;
      addItemSectionSelect.disabled = true;
      syncAddModalFields({ preferredSubcat: data.category });
      if (addItemTitleInput) addItemTitleInput.value = data.title;
      if (addItemUrlInput) addItemUrlInput.value = data.url;
      if (addItemBadgeInput) addItemBadgeInput.value = data.badge;
      if (addItemDescInput) addItemDescInput.value = data.desc;
      const staticTags = Array.isArray(override?.tags) ? override.tags : (entry.original.tags || []);
      if (addItemTagsInput) addItemTagsInput.value = staticTags.join(", ");
      const staticSize = normalizeSizeGb(override?.sizeGb) || normalizeSizeGb(entry.original.sizeGb);
      if (addItemSizeInput) {
        addItemSizeInput.value = staticSize ? String(staticSize) : "";
        delete addItemSizeInput.dataset.autoSizeValue;
        delete addItemSizeInput.dataset.autoSizeUrl;
      }
      const staticPoster = override?.poster || entry.original.poster || "";
      if (addItemPosterInput) addItemPosterInput.value = staticPoster;
      updatePosterMiniPreview(staticPoster);
      syncModalTagPresets(entry.sectionKey);
      setLogoPickerState(override?.logo || null, entry.original.avatarClass || "avatar--sky");
    } else if (target.type === "static-series") {
      const entry = staticCardRegistry.get(target.key);
      if (!entry) return;
      const override = staticOverridesData[target.key];
      addItemSectionSelect.value = entry.sectionKey;
      addItemSectionSelect.disabled = true;
      syncAddModalFields({ preferredMovieType: "series" });
      if (addItemTitleInput) addItemTitleInput.value = override?.title || entry.original.title;
      if (addItemBadgeInput) addItemBadgeInput.value = override?.badge || entry.original.badge;
      if (addItemDescInput) addItemDescInput.value = override?.desc || entry.original.desc;
      const seriesTags = Array.isArray(override?.tags) ? override.tags : (entry.original.tags || []);
      if (addItemTagsInput) addItemTagsInput.value = seriesTags.join(", ");
      const seriesManualSize = normalizeSizeGb(override?.sizeGb);
      if (addItemSizeInput) {
        addItemSizeInput.value = seriesManualSize ? String(seriesManualSize) : "";
        delete addItemSizeInput.dataset.autoSizeValue;
        delete addItemSizeInput.dataset.autoSizeUrl;
      }
      renderStaticSeriesSizeInputs(entry.card, override?.partSizes || null);
      const seriesPoster = override?.poster || entry.original.poster || "";
      if (addItemPosterInput) addItemPosterInput.value = seriesPoster;
      updatePosterMiniPreview(seriesPoster);
      syncModalTagPresets(entry.sectionKey);
      setLogoPickerState(override?.logo || null, entry.original.avatarClass || "avatar--amber");
    } else if (target.type === "custom") {
      const item = customItemsData.find((entry) => entry.id === target.id);
      if (!item) return;
      const isSeries = isCustomSeriesItem(item);
      addItemSectionSelect.value = isSeries ? "web-series" : item.section;
      addItemSectionSelect.disabled = false;
      resetSeriesLinkRows(
        isSeries && Array.isArray(item.seriesLinks)
          ? item.seriesLinks
          : item.url
            ? [{ label: "Part 1", url: item.url }]
            : []
      );
      syncAddModalFields({
        preferredSubcat: item.category,
        preferredMovieType: isSeries ? "series" : "movie",
      });
      if (addItemTitleInput) addItemTitleInput.value = item.title;
      if (addItemUrlInput) addItemUrlInput.value = item.url;
      if (addItemBadgeInput) addItemBadgeInput.value = item.badge || "";
      if (addItemDescInput) addItemDescInput.value = item.desc || "";
      if (addItemTagsInput) addItemTagsInput.value = normalizeTagsList(item.tags || []).join(", ");
      const customSize = normalizeSizeGb(item.sizeGb);
      if (addItemSizeInput) {
        addItemSizeInput.value = customSize ? String(customSize) : "";
        delete addItemSizeInput.dataset.autoSizeValue;
        delete addItemSizeInput.dataset.autoSizeUrl;
      }
      if (addItemPosterInput) addItemPosterInput.value = item.poster || "";
      updatePosterMiniPreview(item.poster || "");
      syncModalTagPresets(isSeries ? "web-series" : item.section);
      updateAddItemSizeHint();
      setLogoPickerState(item.logo || null, "avatar--sky");
    }

    if (addItemSubmitBtn) addItemSubmitBtn.textContent = "Save Changes";
    updateDuplicateWarningUi();
    updateAddItemLogoPreview();
    addItemModal.hidden = false;
    addItemTitleInput?.focus();
  }

  function closeAddItemModal() {
    if (!addItemModal) return;
    clearTimeout(urlPreviewTimer);
    cancelPendingMovieTitleFetch();
    setMovieTitleFetchStatus("", "");
    addItemModal.hidden = true;
    editingLinkTarget = null;
    duplicateConfirmedKey = "";
    addItemTitleEditedByUser = false;
    lastAutoSuggestedTitle = "";
    if (addItemDuplicateWarning) addItemDuplicateWarning.hidden = true;
    if (addItemCleanNote) addItemCleanNote.hidden = true;
    if (addItemStaticSeriesSizesWrap) addItemStaticSeriesSizesWrap.hidden = true;
    if (addItemStaticSeriesSizesList) addItemStaticSeriesSizesList.innerHTML = "";
    if (addItemSizeInput) {
      delete addItemSizeInput.dataset.autoSizeValue;
      delete addItemSizeInput.dataset.autoSizeUrl;
    }
    if (addItemSizeHint) addItemSizeHint.hidden = true;
    if (addItemLogoPreview) delete addItemLogoPreview.dataset.previewKey;
    if (addItemSectionSelect) addItemSectionSelect.disabled = false;
  }

  document.querySelectorAll(".add-section-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const secKey = btn.getAttribute("data-add-section") || "university";
      openAddItemModal(secKey);
    });
  });

  addItemTitleInput?.addEventListener("input", () => {
    addItemTitleEditedByUser = addItemTitleInput.value.trim() !== "";
    if (!addItemTitleEditedByUser) lastAutoSuggestedTitle = "";
    updateAddItemLogoPreview();
  });

  addItemUrlInput?.addEventListener("input", () => {
    duplicateConfirmedKey = "";
    updateDuplicateWarningUi();
    clearTimeout(urlPreviewTimer);
    urlPreviewTimer = setTimeout(() => {
      updateAddItemLogoPreview({ allowAutoTitle: true });
    }, 180);
    if (addItemSectionSelect?.value === "movies" && !isAddModalSeriesMode()) {
      scheduleMovieTitleFetch(addItemUrlInput.value, { immediate: false });
    }
  });

  addItemUrlInput?.addEventListener("paste", () => {
    setTimeout(() => {
      duplicateConfirmedKey = "";
      updateDuplicateWarningUi();
      updateAddItemLogoPreview({ allowAutoTitle: true });
      if (addItemSectionSelect?.value === "movies" && !isAddModalSeriesMode()) {
        scheduleMovieTitleFetch(addItemUrlInput.value, { immediate: true });
      }
    }, 0);
  });

  addItemSizeInput?.addEventListener("input", () => {
    delete addItemSizeInput.dataset.autoSizeValue;
    delete addItemSizeInput.dataset.autoSizeUrl;
    if (!isAddModalSeriesMode() && editingLinkTarget?.type !== "static-series") {
      updateAddItemSizeHint();
    }
  });

  fetchMovieTitleBtn?.addEventListener("click", () => {
    resolveMovieTitleFromUrl(addItemUrlInput?.value || "", { force: true });
  });
  addItemSectionSelect?.addEventListener("change", () => {
    if (addItemSectionSelect.value === "web-series" && addSeriesLinksList) {
      const currentRows = Array.from(addSeriesLinksList.querySelectorAll(".series-modal-link-row"));
      const allBlank = currentRows.every((r) => !(r.querySelector(".series-link-url-input")?.value || "").trim());
      const singleUrl = (addItemUrlInput?.value || "").trim();
      if (allBlank && singleUrl) {
        const showName = (addItemTitleInput?.value || "").trim();
        resetSeriesLinkRows([{ label: showName ? `${showName} 1 to 4` : "Part 1", url: singleUrl }]);
        const firstRow = addSeriesLinksList.querySelector(".series-modal-link-row");
        if (firstRow) scheduleMovieTitleFetch(singleUrl, { row: firstRow, immediate: true });
      } else if (currentRows.length === 0) {
        resetSeriesLinkRows([]);
      }
    }
    syncAddModalFields();
  });
  addItemMovieTypeSelect?.addEventListener("change", () => {
    const switchingToSeries = addItemMovieTypeSelect.value === "series";
    if (switchingToSeries && addSeriesLinksList) {
      const currentRows = Array.from(addSeriesLinksList.querySelectorAll(".series-modal-link-row"));
      const allBlank = currentRows.every((r) => !(r.querySelector(".series-link-url-input")?.value || "").trim());
      const singleUrl = (addItemUrlInput?.value || "").trim();
      if (allBlank && singleUrl) {
        const showName = (addItemTitleInput?.value || "").trim();
        resetSeriesLinkRows([{ label: showName ? `${showName} 1 to 4` : "Part 1", url: singleUrl }]);
        const firstRow = addSeriesLinksList.querySelector(".series-modal-link-row");
        if (firstRow) scheduleMovieTitleFetch(singleUrl, { row: firstRow, immediate: true });
      } else if (currentRows.length === 0) {
        resetSeriesLinkRows([]);
      }
    }
    syncAddModalFields({ preferredMovieType: addItemMovieTypeSelect.value });
  });
  addSeriesLinkRowBottomBtn?.addEventListener("click", appendBlankSeriesLinkRow);
  addItemSubcatSelect?.addEventListener("change", () => {
    const secKey = addItemSectionSelect?.value || "";
    const secMeta = getAllLinkSections().find((s) => s.key === secKey);
    const selectedSub = SECTION_SUBCATEGORIES[secKey]?.find(
      (sub) => sub.value === addItemSubcatSelect.value
    );
    if (addItemBadgeInput && secMeta) {
      addItemBadgeInput.placeholder = `Default: ${selectedSub?.defaultBadge || secMeta.defaultBadge}`;
    }
  });
  closeAddItemModalBtn?.addEventListener("click", closeAddItemModal);
  cancelAddItemModalBtn?.addEventListener("click", closeAddItemModal);

  addItemModal?.addEventListener("click", (event) => {
    if (event.target === addItemModal) closeAddItemModal();
  });

  addItemForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!addItemSectionSelect || !addItemTitleInput || !addItemUrlInput) return;

    const section = addItemSectionSelect.value;
    const allSections = getAllLinkSections();
    const secMeta = allSections.find((s) => s.key === section) || BASE_LINK_SECTIONS[0];
    const subcats = SECTION_SUBCATEGORIES[section] || null;
    const isSeriesMode = isAddModalSeriesMode();
    const category = subcats
      ? section === "movies"
        ? "movies"
        : addItemSubcatSelect?.value || subcats[0].value
      : section;
    const selectedSub = subcats?.find((sub) => sub.value === category);
    const title = addItemTitleInput.value.trim();
    const desc = (addItemDescInput?.value || "").trim();
    const tags = parseTagsInput(addItemTagsInput?.value || "");
    const rawSizeText = (addItemSizeInput?.value || "").trim();
    const sizeGb = (section === "movies" || section === "web-series") ? normalizeSizeGb(rawSizeText) : null;
    if ((section === "movies" || section === "web-series") && rawSizeText && !sizeGb) {
      showToast("Enter a valid size (e.g. 2.4 or 850 MB)");
      addItemSizeInput?.focus();
      return;
    }
    const poster = sanitizeHttpUrl(addItemPosterInput?.value || "") || "";
    const logo = getSelectedLogoConfig();

    if (!title) {
      showToast("Enter a name or title");
      addItemTitleInput.focus();
      return;
    }

    if (editingLinkTarget?.type === "static-series") {
      const key = editingLinkTarget.key;
      const partSizes = collectStaticSeriesPartSizesFromModal();
      const hasPartSizes = Object.keys(partSizes).length > 0;
      const overrideEntry = {
        key,
        title,
        badge: (addItemBadgeInput?.value || "").trim() || "Series",
        desc,
        tags,
        ...(sizeGb ? { sizeGb } : {}),
        ...(hasPartSizes ? { partSizes } : {}),
        ...(poster ? { poster } : {}),
        ...(logo ? { logo } : {}),
        updatedAt: Date.now(),
      };
      staticOverridesData[key] = overrideEntry;
      saveStaticOverrides();
      applyStaticSeriesOverride(key);
      cloudSaveStaticOverride(overrideEntry);
      if (activeSeriesSort === "size-desc" || activeSeriesSort === "size-asc") applySeriesSort();
      refreshAll();
      closeAddItemModal();
      showToast(`${title} updated`);
      return;
    }

    if (isSeriesMode) {
      const { links, invalidInput } = collectSeriesLinksFromModal();
      if (invalidInput) {
        showToast("Enter a valid URL for each link");
        invalidInput.focus();
        return;
      }
      if (links.length === 0) {
        showToast("Add at least one web series link");
        addSeriesLinksList?.querySelector(".series-link-url-input")?.focus();
        return;
      }
      const badge = (addItemBadgeInput?.value || "").trim() || "Series";
      if (editingLinkTarget?.type === "custom") {
        const idx = customItemsData.findIndex((entry) => entry.id === editingLinkTarget.id);
        if (idx !== -1) {
          const updatedItem = {
            ...customItemsData[idx],
            section: "web-series",
            category: "web-series",
            mediaType: "series",
            title,
            url: links[0].url,
            seriesLinks: links,
            badge,
            desc,
            tags,
          };
          if (sizeGb) updatedItem.sizeGb = sizeGb;
          else delete updatedItem.sizeGb;
          if (poster) updatedItem.poster = poster;
          else delete updatedItem.poster;
          if (logo) updatedItem.logo = logo;
          else delete updatedItem.logo;
          customItemsData[idx] = updatedItem;
          saveCustomItems();
          cloudSaveCustomItem(updatedItem);
          renderCustomItems();
          renderPinnedCards();
          if (activeSeriesSort === "size-desc" || activeSeriesSort === "size-asc") applySeriesSort();
          refreshAll();
          closeAddItemModal();
          showToast(`${title} updated`);
        }
        return;
      }
      const newSeries = {
        id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        section: "web-series",
        category: "web-series",
        mediaType: "series",
        title,
        url: links[0].url,
        seriesLinks: links,
        badge,
        desc,
        tags,
        ...(sizeGb ? { sizeGb } : {}),
        ...(poster ? { poster } : {}),
        ...(logo ? { logo } : {}),
        createdAt: Date.now(),
      };
      customItemsData.push(newSeries);
      saveCustomItems();
      cloudSaveCustomItem(newSeries);
      renderCustomItems();
      renderPinnedCards();
      refreshAll();
      closeAddItemModal();
      showToast(`${title} (${links.length} ${links.length === 1 ? "link" : "links"}) added to Web Series`);
      return;
    }

    const url = normalizeUrl(addItemUrlInput.value);
    const badge =
      (addItemBadgeInput?.value || "").trim() ||
      selectedSub?.defaultBadge ||
      secMeta.defaultBadge;

    if (!url) {
      showToast("Enter a valid URL");
      addItemUrlInput.focus();
      return;
    }

    const dup = updateDuplicateWarningUi();
    if (dup && duplicateConfirmedKey !== dup.compareKey) {
      duplicateConfirmedKey = dup.compareKey;
      showToast(`Already saved as "${dup.title}" — click again to save anyway`);
      addItemUrlInput.focus();
      return;
    }

    if (editingLinkTarget?.type === "static") {
      const key = editingLinkTarget.key;
      const overrideEntry = {
        key,
        title,
        url,
        badge,
        desc,
        category,
        tags,
        ...(section === "movies" && sizeGb ? { sizeGb } : {}),
        ...(poster ? { poster } : {}),
        ...(logo ? { logo } : {}),
        updatedAt: Date.now(),
      };
      staticOverridesData[key] = overrideEntry;
      saveStaticOverrides();
      applyStaticCardOverride(key);
      cloudSaveStaticOverride(overrideEntry);
      ensureCloudLogoForLink(url, logo);
      renderPinnedCards();
      if (section === "movies" && (activeMovieSort === "size-desc" || activeMovieSort === "size-asc")) applyMovieSort();
      refreshAll();
      closeAddItemModal();
      showToast(`${title} updated`);
      return;
    }

    if (editingLinkTarget?.type === "custom") {
      const idx = customItemsData.findIndex((entry) => entry.id === editingLinkTarget.id);
      if (idx !== -1) {
        const updatedItem = {
          ...customItemsData[idx],
          section,
          category,
          title,
          url,
          badge,
          desc,
          tags,
        };
        if (section === "movies" && sizeGb) updatedItem.sizeGb = sizeGb;
        else delete updatedItem.sizeGb;
        if (poster) updatedItem.poster = poster;
        else delete updatedItem.poster;
        if (section === "movies") {
          updatedItem.mediaType = "movie";
          delete updatedItem.seriesLinks;
        }
        if (logo) {
          updatedItem.logo = logo;
        } else {
          delete updatedItem.logo;
        }
        customItemsData[idx] = updatedItem;
        saveCustomItems();
        cloudSaveCustomItem(updatedItem);
        ensureCloudLogoForLink(url, logo);
        renderCustomItems();
        renderPinnedCards();
        if (section === "movies" && (activeMovieSort === "size-desc" || activeMovieSort === "size-asc")) applyMovieSort();
        refreshAll();
        closeAddItemModal();
        showToast(`${title} updated`);
      }
      return;
    }

    const newItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      section,
      category,
      ...(section === "movies" ? { mediaType: "movie" } : {}),
      title,
      url,
      badge,
      desc,
      tags,
      ...(section === "movies" && sizeGb ? { sizeGb } : {}),
      ...(poster ? { poster } : {}),
      ...(logo ? { logo } : {}),
      createdAt: Date.now(),
    };

    customItemsData.push(newItem);

    saveCustomItems();
    cloudSaveCustomItem(newItem);
    ensureCloudLogoForLink(url, logo);
    renderCustomItems();
    renderPinnedCards();
    refreshAll();
    closeAddItemModal();
    showToast(`${title} added`);
  });

  /* ------------------------------------------------------------------------
     Password Modal Logic (Edit & Create)
     ------------------------------------------------------------------------ */
  function createModalEntryRow(label = "", value = "") {
    const row = document.createElement("div");
    row.className = "modal-entry-row";

    const logoPreview = document.createElement("div");
    logoPreview.className = "password-row-logo modal-entry-logo";
    logoPreview.setAttribute("aria-hidden", "true");
    renderPasswordLogoInto(logoPreview, label);

    const labelInput = document.createElement("input");
    labelInput.type = "text";
    labelInput.className = "modal-input";
    labelInput.placeholder = "Platform (e.g. Netflix, gmail.com)";
    labelInput.setAttribute("aria-label", "Platform");
    labelInput.autocomplete = "off";
    labelInput.value = label;
    labelInput.required = true;

    let previewTimer = null;
    labelInput.addEventListener("input", () => {
      if (previewTimer) clearTimeout(previewTimer);
      previewTimer = setTimeout(() => {
        renderPasswordLogoInto(logoPreview, labelInput.value);
      }, 120);
    });

    const valueInput = document.createElement("input");
    valueInput.type = "text";
    valueInput.className = "modal-input modal-input--mono";
    valueInput.placeholder = "Password";
    valueInput.setAttribute("aria-label", "Password");
    valueInput.autocomplete = "off";
    valueInput.spellcheck = false;
    valueInput.value = value;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-row-btn";
    removeBtn.title = "Remove account";
    removeBtn.setAttribute("aria-label", "Remove account");
    removeBtn.append(createSvgIcon("trash"));
    removeBtn.addEventListener("click", () => {
      if (editEntriesList && editEntriesList.children.length > 1) {
        row.remove();
      } else {
        showToast("Keep at least one row");
      }
    });

    row.append(logoPreview, labelInput, valueInput, removeBtn);
    return row;
  }

  function openEditModal(cardId) {
    if (isVaultLocked()) {
      showToast("Unlock the vault first");
      document.getElementById("vaultUnlockInput")?.focus();
      return;
    }
    const cardData = passwordCardsData.find((c) => c.id === cardId);
    if (!cardData || !editModal || !editCardTitle || !editEntriesList) return;

    editingCardId = cardId;
    if (editModalTitle) editModalTitle.textContent = `Edit ${cardData.title}`;
    editCardTitle.value = cardData.title;
    editEntriesList.innerHTML = "";
    if (resetCardBtn) {
      resetCardBtn.hidden = !DEFAULT_PASSWORDS.some((d) => d.id === cardId);
    }

    cardData.entries.forEach((entry) => {
      editEntriesList.append(createModalEntryRow(entry.label, entry.value));
    });

    editModal.hidden = false;
    editCardTitle.focus();
  }

  function openNewPasswordModal() {
    if (isVaultLocked()) {
      showToast("Unlock the vault first");
      document.getElementById("vaultUnlockInput")?.focus();
      return;
    }
    if (!editModal || !editCardTitle || !editEntriesList) return;

    editingCardId = "__new__";
    if (editModalTitle) editModalTitle.textContent = "Add Password Card";
    editCardTitle.value = "";
    editCardTitle.placeholder = "e.g. Personal Accounts";
    editEntriesList.innerHTML = "";
    if (resetCardBtn) resetCardBtn.hidden = true;

    editEntriesList.append(createModalEntryRow("", ""));
    editModal.hidden = false;
    editCardTitle.focus();
  }

  function closeEditModal() {
    if (!editModal) return;
    editModal.hidden = true;
    editingCardId = null;
  }

  addPasswordCardBtn?.addEventListener("click", openNewPasswordModal);

  function openVaultSecurityModal(mode = "enable") {
    if (!vaultSecurityModal || !vaultSecurityForm) return;
    if (!supportsWebCrypto()) {
      showToast("AES-256-GCM encryption requires HTTPS or localhost");
      return;
    }
    vaultModalMode = mode;
    vaultSecurityForm.reset();
    if (mode === "enable") {
      if (vaultSecurityTitle) vaultSecurityTitle.textContent = "Encrypt Password Vault";
      if (vaultSecurityDesc) {
        vaultSecurityDesc.textContent =
          "Protect all saved passwords with a master passphrase (PBKDF2 310,000 iterations + AES-256-GCM). Only encrypted ciphertext is stored in localStorage & Firebase.";
      }
      if (vaultCurrentPassGroup) vaultCurrentPassGroup.hidden = true;
      if (vaultCurrentPassInput) vaultCurrentPassInput.required = false;
      if (vaultNewPassLabel) vaultNewPassLabel.textContent = "Master Passphrase";
      if (vaultNewPassInput) vaultNewPassInput.required = true;
      if (vaultConfirmPassGroup) vaultConfirmPassGroup.hidden = false;
      if (vaultConfirmPassInput) vaultConfirmPassInput.required = true;
      if (vaultDisableEncBtn) vaultDisableEncBtn.hidden = true;
      if (vaultWarningNote) vaultWarningNote.hidden = false;
      if (vaultSecuritySubmitBtn) vaultSecuritySubmitBtn.textContent = "Enable Encryption";
    } else {
      if (vaultSecurityTitle) vaultSecurityTitle.textContent = "Manage Vault Encryption";
      if (vaultSecurityDesc) {
        vaultSecurityDesc.textContent =
          "Change your master passphrase or disable encryption to return to plain local storage.";
      }
      if (vaultCurrentPassGroup) vaultCurrentPassGroup.hidden = false;
      if (vaultCurrentPassInput) vaultCurrentPassInput.required = true;
      if (vaultNewPassLabel) vaultNewPassLabel.textContent = "New Master Passphrase";
      if (vaultNewPassInput) vaultNewPassInput.required = true;
      if (vaultConfirmPassGroup) vaultConfirmPassGroup.hidden = false;
      if (vaultConfirmPassInput) vaultConfirmPassInput.required = true;
      if (vaultDisableEncBtn) vaultDisableEncBtn.hidden = false;
      if (vaultWarningNote) vaultWarningNote.hidden = false;
      if (vaultSecuritySubmitBtn) vaultSecuritySubmitBtn.textContent = "Update Passphrase";
    }
    vaultSecurityModal.hidden = false;
    (mode === "enable" ? vaultNewPassInput : vaultCurrentPassInput)?.focus();
  }

  function closeVaultSecurityModal() {
    if (!vaultSecurityModal) return;
    vaultSecurityModal.hidden = true;
    vaultSecurityForm?.reset();
  }

  vaultSecurityBtn?.addEventListener("click", () => {
    if (isVaultLocked()) {
      document.getElementById("vaultSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => document.getElementById("vaultUnlockInput")?.focus(), 180);
    } else if (isVaultEncrypted()) {
      lockVault({ announce: true });
    } else {
      openVaultSecurityModal("enable");
    }
  });

  vaultManageBtn?.addEventListener("click", () => {
    if (isVaultEncrypted() && !isVaultLocked()) {
      openVaultSecurityModal("change");
    }
  });

  closeVaultSecurityModalBtn?.addEventListener("click", closeVaultSecurityModal);
  cancelVaultSecurityBtn?.addEventListener("click", closeVaultSecurityModal);
  vaultSecurityModal?.addEventListener("click", (event) => {
    if (event.target === vaultSecurityModal) closeVaultSecurityModal();
  });

  vaultDisableEncBtn?.addEventListener("click", async () => {
    if (!vaultEncEnvelope) return;
    const current = vaultCurrentPassInput?.value || "";
    if (!current) {
      showToast("Enter your current passphrase to disable encryption");
      vaultCurrentPassInput?.focus();
      return;
    }
    try {
      const salt = base64ToBytes(vaultEncEnvelope.salt);
      const iter = Number(vaultEncEnvelope.iter) || VAULT_KDF_ITERATIONS;
      const checkKey = await deriveVaultKey(current, salt, iter);
      const cards = await decryptCardsWithKey(vaultEncEnvelope, checkKey);
      vaultEncEnvelope = null;
      vaultCryptoKey = null;
      clearVaultAutoLockTimer();
      passwordCardsData = cards;
      try {
        localStorage.removeItem(VAULT_ENC_KEY);
      } catch {
        // ignore
      }
      safeSetItem(STORAGE_KEY, JSON.stringify(passwordCardsData));
      notifyLocalStateChanged();
      if (getSyncConfig().dbUrl) {
        const pwMap = {};
        passwordCardsData.forEach((c) => {
          if (c && c.id) pwMap[toSafeDbKey(c.id)] = c;
        });
        runCloudWrite(async () => {
          await firebaseRequest("PUT", "passwords", pwMap);
          await firebaseRequest("DELETE", "passwordsEnc");
        });
      }
      closeVaultSecurityModal();
      renderPasswords();
      refreshAll();
      showToast("Vault encryption disabled");
    } catch {
      showToast("Incorrect current passphrase");
      vaultCurrentPassInput?.focus();
    }
  });

  vaultSecurityForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const current = vaultCurrentPassInput?.value || "";
    const nextPass = vaultNewPassInput?.value || "";
    const confirmPass = vaultConfirmPassInput?.value || "";
    if (nextPass.length < 6) {
      showToast("Passphrase must be at least 6 characters");
      vaultNewPassInput?.focus();
      return;
    }
    if (nextPass !== confirmPass) {
      showToast("Passphrases do not match");
      vaultConfirmPassInput?.focus();
      return;
    }
    if (vaultSecuritySubmitBtn) vaultSecuritySubmitBtn.disabled = true;
    try {
      let cardsToEncrypt = JSON.parse(JSON.stringify(passwordCardsData));
      if (vaultModalMode === "change" && vaultEncEnvelope) {
        const oldSalt = base64ToBytes(vaultEncEnvelope.salt);
        const oldIter = Number(vaultEncEnvelope.iter) || VAULT_KDF_ITERATIONS;
        const oldKey = await deriveVaultKey(current, oldSalt, oldIter);
        cardsToEncrypt = await decryptCardsWithKey(vaultEncEnvelope, oldKey);
      }
      const newSalt = window.crypto.getRandomValues(new Uint8Array(16));
      const newSaltB64 = bytesToBase64(newSalt);
      const newKey = await deriveVaultKey(nextPass, newSalt, VAULT_KDF_ITERATIONS);
      const env = await encryptCardsWithKey(cardsToEncrypt, newKey, newSaltB64, VAULT_KDF_ITERATIONS);
      vaultEncEnvelope = env;
      vaultCryptoKey = newKey;
      passwordCardsData = cardsToEncrypt;
      safeSetItem(VAULT_ENC_KEY, JSON.stringify(env));
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      notifyLocalStateChanged();
      syncEncryptedVaultToCloud();
      resetVaultAutoLockTimer();
      closeVaultSecurityModal();
      renderPasswords();
      refreshAll();
      showToast(vaultModalMode === "enable" ? "Vault encrypted with AES-256-GCM" : "Master passphrase updated");
    } catch {
      showToast(vaultModalMode === "change" ? "Incorrect current passphrase" : "Failed to enable encryption");
    } finally {
      if (vaultSecuritySubmitBtn) vaultSecuritySubmitBtn.disabled = false;
    }
  });

  ["pointerdown", "keydown"].forEach((evt) => {
    document.addEventListener(
      evt,
      () => {
        if (isVaultEncrypted() && !isVaultLocked()) {
          resetVaultAutoLockTimer();
        }
      },
      { passive: true }
    );
  });

  syncVaultSecurityUi();

  addEntryBtn?.addEventListener("click", () => {
    if (!editEntriesList) return;
    const row = createModalEntryRow("", "");
    editEntriesList.append(row);
    row.querySelector("input")?.focus();
  });

  closeModalBtn?.addEventListener("click", closeEditModal);
  cancelModalBtn?.addEventListener("click", closeEditModal);

  editModal?.addEventListener("click", (event) => {
    if (event.target === editModal) closeEditModal();
  });

  resetCardBtn?.addEventListener("click", () => {
    if (!editingCardId || editingCardId === "__new__") return;
    const def = DEFAULT_PASSWORDS.find((c) => c.id === editingCardId);
    if (!def) return;
    const idx = passwordCardsData.findIndex((c) => c.id === editingCardId);
    if (idx !== -1) {
      passwordCardsData[idx] = JSON.parse(JSON.stringify(def));
      savePasswords();
      cloudSavePasswordCard(passwordCardsData[idx]);
      renderPasswords();
      refreshAll();
      openEditModal(editingCardId);
      showToast("Reset to defaults");
    }
  });

  editPasswordForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!editingCardId || !editCardTitle || !editEntriesList) return;

    const rows = Array.from(editEntriesList.querySelectorAll(".modal-entry-row"));
    const nextEntries = rows
      .map((row) => {
        const inputs = row.querySelectorAll("input");
        return {
          label: (inputs[0]?.value || "").trim(),
          value: inputs[1]?.value || "",
        };
      })
      .filter((entry) => entry.label !== "");

    if (nextEntries.length === 0) {
      showToast("Add at least one account");
      return;
    }

    if (editingCardId === "__new__") {
      const nextTitle = editCardTitle.value.trim();
      if (!nextTitle) {
        showToast("Enter a card title");
        editCardTitle.focus();
        return;
      }

      const newCard = {
        id: `pw-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: nextTitle,
        initials: getInitials(nextTitle, "PW"),
        avatarClass: AVATAR_CLASSES[passwordCardsData.length % AVATAR_CLASSES.length],
        wide: false,
        entries: nextEntries,
        createdAt: Date.now(),
      };

      passwordCardsData.push(newCard);

      savePasswords();
      cloudSavePasswordCard(newCard);
      renderPasswords();
      refreshAll();
      closeEditModal();
      showToast(`${nextTitle} added`);
      return;
    }

    const cardIndex = passwordCardsData.findIndex((c) => c.id === editingCardId);
    if (cardIndex === -1) return;

    const nextTitle = editCardTitle.value.trim() || passwordCardsData[cardIndex].title;
    passwordCardsData[cardIndex] = {
      ...passwordCardsData[cardIndex],
      title: nextTitle,
      initials: getInitials(nextTitle, passwordCardsData[cardIndex].initials),
      entries: nextEntries,
    };

    savePasswords();
    cloudSavePasswordCard(passwordCardsData[cardIndex]);
    renderPasswords();
    refreshAll();
    closeEditModal();
    showToast(`${nextTitle} updated`);
  });

  /* ------------------------------------------------------------------------
     Search & Category Filtering
     ------------------------------------------------------------------------ */
  function filterCards(cards, categoryMatch, query) {
    let visible = 0;
    cards.forEach((card) => {
      const category = card.dataset.category || "";
      const haystack = (card.dataset.search || "").toLowerCase();
      const matchesCategory = categoryMatch ? categoryMatch(category) : true;
      const matchesQuery = !query || haystack.includes(query);
      const isVisible = matchesCategory && matchesQuery;

      card.hidden = !isVisible;
      if (isVisible) visible += 1;
    });
    return visible;
  }

  function applyFilters() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const isHomeView = activeSectionView === null && activeCategory === "all" && query === "";

    if (pinnedSection) {
      const hasPinned = pinnedGrid && pinnedGrid.children.length > 0;
      pinnedSection.hidden = !isHomeView || !hasPinned;
    }

    const recentSec = document.getElementById("recentSection");
    if (recentSec) {
      recentSec.hidden = !isHomeView || recentLinksData.length === 0;
    }

    if (indexSection) {
      indexSection.hidden = !isHomeView;
    }

    let totalVisible = 0;

    const noteItems = notesList ? Array.from(notesList.querySelectorAll(".note-item")) : [];
    let visibleNotes = 0;
    noteItems.forEach((li) => {
      const noteText = (li.querySelector(".note-text")?.textContent || "").toLowerCase();
      const matches = !query || noteText.includes(query);
      li.hidden = !matches;
      if (matches) visibleNotes += 1;
    });

    if (notesHint) {
      if (query !== "") {
        notesHint.textContent = `${visibleNotes} matching ${visibleNotes === 1 ? "note" : "notes"}`;
      } else {
        const doneCount = notesData.filter((n) => n.done).length;
        notesHint.textContent = notesData.length
          ? `${notesData.length} ${notesData.length === 1 ? "note" : "notes"} · ${doneCount} done`
          : "0 notes saved";
      }
    }

    if (notesSection) {
      const inNotesView =
        isHomeView ||
        activeSectionView === "notes" ||
        activeCategory === "notes" ||
        (query !== "" && visibleNotes > 0);
      notesSection.hidden = !inNotesView;
    }

    if (query !== "") {
      totalVisible += visibleNotes;
    }

    if (topBackBtn) {
      topBackBtn.hidden = isHomeView;
    }

    if (sectionPageBar) {
      sectionPageBar.hidden = isHomeView;
      if (!isHomeView && sectionPageLabel) {
        if (query !== "") {
          sectionPageLabel.textContent = "SEARCH // DIRECTORY";
        } else {
          const meta = getSectionPageMeta(activeSectionView || activeCategory);
          const activeSub =
            meta && SECTION_SUBCATEGORIES[meta.key]?.find((s) => s.value === activeCategory);
          sectionPageLabel.textContent = meta
            ? `${meta.num} // ${meta.title}${activeSub ? ` · ${activeSub.label}` : ""}`
            : "SECTION VIEW";
        }
      }
    }

    getAllLinkSections().forEach((sec) => {
      const sectionEl = document.getElementById(sec.sectionId);
      const gridEl = document.getElementById(sec.gridId);
      const emptyEl = sec.emptyId ? document.getElementById(sec.emptyId) : null;
      const cards = gridEl ? Array.from(gridEl.querySelectorAll(".link-card")) : [];
      const subcats = SECTION_SUBCATEGORIES[sec.key] || null;

      const inThisSection =
        query !== "" ||
        activeSectionView === sec.key ||
        Boolean(subcats && subcats.some((sub) => sub.value === activeCategory)) ||
        (activeSectionView === null && activeCategory === sec.key);

      if (!inThisSection) {
        if (gridEl) gridEl.hidden = true;
        if (emptyEl) emptyEl.hidden = true;
        if (sectionEl) sectionEl.hidden = true;
        return;
      }

      let visible = filterCards(
        cards,
        subcats
          ? (cat) => query !== "" || activeCategory === "all" || cat === activeCategory
          : () => query !== "" || activeCategory === "all" || activeCategory === sec.key,
        query
      );

      if (sec.key === "web-series") {
        cards.forEach((card) => {
          if (!isSeriesCollectionCard(card)) return;
          card.querySelectorAll(".series-ep-row, .series-group").forEach((el) => {
            el.hidden = false;
          });
        });
      }

      if (sec.key === "web-series" && query !== "") {
        cards.forEach((card) => {
          if (card.hidden || !isSeriesCollectionCard(card)) return;
          const groups = card.querySelectorAll(".series-group");
          const rows = Array.from(card.querySelectorAll(".series-ep-row"));
          const matchesEp = rows.some((row) =>
            (row.dataset.epSearch || "").toLowerCase().includes(query)
          );
          if (!matchesEp) return;
          if (groups.length > 0) {
            groups.forEach((group) => {
              let groupVisible = 0;
              group.querySelectorAll(".series-ep-row").forEach((row) => {
                const showRow = (row.dataset.epSearch || "").toLowerCase().includes(query);
                row.hidden = !showRow;
                if (showRow) groupVisible += 1;
              });
              group.hidden = groupVisible === 0;
            });
          } else {
            const titleText = (card.querySelector(".card-title")?.textContent || "").toLowerCase();
            if (!titleText.includes(query)) {
              rows.forEach((row) => {
                const showRow = (row.dataset.epSearch || "").toLowerCase().includes(query);
                row.hidden = !showRow;
              });
            }
          }
        });
      }

      if (sec.key === "movies" && activeMovieFilter !== "all" && query === "") {
        visible = 0;
        cards.forEach((card) => {
          if (card.hidden) return;
          const watched = isMovieCardWatched(card);
          const show = activeMovieFilter === "watched" ? watched : !watched;
          card.hidden = !show;
          if (show) visible += 1;
        });
      }

      if (sec.key === "web-series" && activeSeriesFilter !== "all" && query === "") {
        visible = 0;
        cards.forEach((card) => {
          if (card.hidden) return;
          if (isSeriesCollectionCard(card)) {
            const groups = card.querySelectorAll(".series-group");
            let matchingRows = 0;
            if (groups.length > 0) {
              groups.forEach((group) => {
                let groupVisible = 0;
                group.querySelectorAll(".series-ep-row").forEach((row) => {
                  const epWatched = isSeriesEpisodeWatched(row);
                  const showRow = activeSeriesFilter === "watched" ? epWatched : !epWatched;
                  row.hidden = !showRow;
                  if (showRow) {
                    groupVisible += 1;
                    matchingRows += 1;
                  }
                });
                group.hidden = groupVisible === 0;
              });
            } else {
              card.querySelectorAll(".series-ep-row").forEach((row) => {
                const epWatched = isSeriesEpisodeWatched(row);
                const showRow = activeSeriesFilter === "watched" ? epWatched : !epWatched;
                row.hidden = !showRow;
                if (showRow) matchingRows += 1;
              });
            }
            const showCard = matchingRows > 0;
            card.hidden = !showCard;
            if (showCard) visible += 1;
            return;
          }
          const watched = isMovieCardWatched(card);
          const show = activeSeriesFilter === "watched" ? watched : !watched;
          card.hidden = !show;
          if (show) visible += 1;
        });
      }

      if (sec.key === "linkedin" && activeLinkedinFilter !== "all" && query === "") {
        visible = 0;
        cards.forEach((card) => {
          if (card.hidden) return;
          const connected = isLinkedinCardConnected(card);
          const show = activeLinkedinFilter === "connected" ? connected : !connected;
          card.hidden = !show;
          if (show) visible += 1;
        });
      }

      const activeTagSet = activeSectionTags[sec.key];
      if (activeTagSet && activeTagSet.size > 0 && query === "") {
        visible = 0;
        cards.forEach((card) => {
          if (card.hidden) return;
          const cardTagSet = new Set(getCardTags(card).map((t) => t.toLowerCase()));
          const matchesAllTags = Array.from(activeTagSet).every((t) => cardTagSet.has(t));
          card.hidden = !matchesAllTags;
          if (matchesAllTags) visible += 1;
        });
      }

      const tagBarEl = sectionEl?.querySelector(`.tag-filter-bar[data-tag-bar="${sec.key}"]`);
      if (tagBarEl) {
        const hasAnyTags = Array.from(cards).some((c) => getCardTags(c).length > 0);
        tagBarEl.hidden = !hasAnyTags || query !== "" || (visible === 0 && !activeTagSet?.size);
      }

      totalVisible += visible;

      const keepEmptyVisible = !query && activeSectionView === sec.key;

      if (gridEl) gridEl.hidden = visible === 0;
      if (emptyEl) emptyEl.hidden = visible > 0 || !keepEmptyVisible;
      if (sectionEl) sectionEl.hidden = visible === 0 && !keepEmptyVisible;
    });

    const passwordCards = passwordsGrid
      ? Array.from(passwordsGrid.querySelectorAll(".password-card"))
      : [];
    const inVaultSection =
      query !== "" || activeSectionView === "password" || activeCategory === "password";

    let visiblePasswords = 0;
    if (inVaultSection) {
      visiblePasswords = filterCards(
        passwordCards,
        () => query !== "" || activeCategory === "all" || activeCategory === "password",
        query
      );
      totalVisible += visiblePasswords;
    }

    if (vaultSection) {
      vaultSection.hidden =
        !inVaultSection ||
        (visiblePasswords === 0 && !(!query && activeSectionView === "password"));
    }

    const showingEmptySectionWithNote =
      !query &&
      activeSectionView !== null &&
      (customSectionsData.some((sec) => sec.key === activeSectionView) ||
        activeSectionView === "linkedin" ||
        activeSectionView === "movies" ||
        activeSectionView === "web-series" ||
        activeSectionView === "notes");

    if (emptyState) {
      emptyState.hidden = isHomeView || totalVisible > 0 || showingEmptySectionWithNote;
    }
  }

  backToHomeBtn?.addEventListener("click", () => goHome());
  topBackBtn?.addEventListener("click", () => goHome());

  filterPillsWrap?.addEventListener("click", (event) => {
    const pill = event.target instanceof Element ? event.target.closest(".filter-pill") : null;
    if (!pill) return;
    const targetFilter = pill.getAttribute("data-filter") || "all";

    if (targetFilter === "all") {
      goHome();
      return;
    }

    if (targetFilter === "marksheet" || targetFilter === "portal") {
      openSectionPage("university", { filterCategory: targetFilter });
      return;
    }

    if (targetFilter === "linkedin") {
      openSectionPage("linkedin", { filterCategory: "linkedin" });
      return;
    }

    if (targetFilter === "movies") {
      openSectionPage("movies", { filterCategory: "movies" });
      return;
    }

    if (targetFilter === "web-series") {
      openSectionPage("web-series", { filterCategory: "web-series" });
      return;
    }

    if (targetFilter === "password") {
      openSectionPage("password", { filterCategory: "password" });
      return;
    }

    if (targetFilter === "notes") {
      openSectionPage("notes", { filterCategory: "notes" });
      return;
    }

    openSectionPage(targetFilter, { filterCategory: targetFilter });
  });

  searchInput?.addEventListener("input", debounce(applyFilters, 80));

  resetFilterBtn?.addEventListener("click", () => {
    goHome();
    searchInput?.focus();
  });

  function syncRouteFromState(event) {
    const stateKey = event?.state?.sectionPage;
    if (stateKey && getSectionPageMeta(stateKey)) {
      openSectionPage(stateKey, { updateHash: false });
      return;
    }
    syncRouteFromHash();
  }

  window.addEventListener("popstate", syncRouteFromState);
  window.addEventListener("hashchange", syncRouteFromHash);

  /* ------------------------------------------------------------------------
     Keyboard Shortcuts (/, Ctrl+K, Escape, M)
     ------------------------------------------------------------------------ */
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (commandPaletteModal && !commandPaletteModal.hidden) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
      return;
    }

    if (event.key === "Escape" && cardActionsPopover && !cardActionsPopover.hidden) {
      closeCardActionsPopover();
      return;
    }

    if (event.key === "Escape" && vaultSecurityModal && !vaultSecurityModal.hidden) {
      closeVaultSecurityModal();
      return;
    }

    if (event.key === "Escape" && commandPaletteModal && !commandPaletteModal.hidden) {
      closeCommandPalette();
      return;
    }

    if (event.key === "Escape" && fileSyncModal && !fileSyncModal.hidden) {
      closeFileSyncModal();
      return;
    }

    if (event.key === "Escape" && weatherModal && !weatherModal.hidden) {
      closeWeatherModal();
      return;
    }

    if (event.key === "Escape" && visualSettingsModal && !visualSettingsModal.hidden) {
      closeVisualSettingsModal();
      return;
    }

    if (event.key === "Escape" && noteViewModal && !noteViewModal.hidden) {
      closeNoteViewModal();
      return;
    }

    if (event.key === "Escape" && shareModal && !shareModal.hidden) {
      closeShareModal();
      return;
    }

    if (event.key === "Escape" && qrModal && !qrModal.hidden) {
      closeQrModal();
      return;
    }

    if (event.key === "Escape" && addSectionPanel && !addSectionPanel.hidden) {
      closeAddSectionPanel();
      return;
    }

    if (event.key === "Escape" && addItemModal && !addItemModal.hidden) {
      closeAddItemModal();
      return;
    }

    if (event.key === "Escape" && editModal && !editModal.hidden) {
      closeEditModal();
      return;
    }

    const target = event.target;
    const isTyping =
      target instanceof HTMLElement &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable);

    if (event.key === "/" && !isTyping) {
      event.preventDefault();
      searchInput?.focus();
      return;
    }

    if (event.key === "Escape" && document.activeElement === searchInput) {
      if (searchInput.value) {
        searchInput.value = "";
        applyFilters();
      } else {
        searchInput.blur();
      }
      return;
    }

    if (isTyping || event.metaKey || event.ctrlKey || event.altKey) return;

    if (event.key === "Escape" && activeSectionView !== null) {
      goHome();
      return;
    }

    if (event.key.toLowerCase() === "m") {
      cycleCyberMode();
      return;
    }
  });

  /* ------------------------------------------------------------------------
     Layout Mode (Locked to Compact)
     ------------------------------------------------------------------------ */
  const VIEW_MODE_KEY = "personal-links-view-mode-v1";
  let activeViewMode = "compact";

  function applyViewMode() {
    activeViewMode = "compact";
    root.setAttribute("data-view-mode", "compact");
    try {
      localStorage.setItem(VIEW_MODE_KEY, "compact");
    } catch {
      // Ignore storage quota errors
    }
  }

  applyViewMode();

  /* ------------------------------------------------------------------------
     Custom Wallpaper & Matrix Rain Settings
     ------------------------------------------------------------------------ */
  const VISUAL_PREFS_KEY = "personal-links-visual-prefs-v1";
  const MATRIX_SPEED_MS = {
    slow: 110,
    normal: 52,
    fast: 24,
    ultra: 14,
  };
  const DEFAULT_VISUAL_PREFS = {
    matrixEnabled: true,
    matrixSpeed: "normal",
    matrixOpacity: 52,
    wpPreset: "default",
    wpUrl: "",
    wpDataUrl: "",
    wpBlur: 0,
    wpDim: 45,
  };

  function loadVisualPrefs() {
    try {
      const raw = localStorage.getItem(VISUAL_PREFS_KEY);
      if (!raw) return { ...DEFAULT_VISUAL_PREFS };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return { ...DEFAULT_VISUAL_PREFS };
      return {
        matrixEnabled: typeof parsed.matrixEnabled === "boolean" ? parsed.matrixEnabled : true,
        matrixSpeed: MATRIX_SPEED_MS[parsed.matrixSpeed] ? parsed.matrixSpeed : "normal",
        matrixOpacity: Math.min(100, Math.max(10, Number(parsed.matrixOpacity) || 52)),
        wpPreset: typeof parsed.wpPreset === "string" ? parsed.wpPreset : "default",
        wpUrl: sanitizeWallpaperUrl(parsed.wpUrl),
        wpDataUrl: sanitizeWallpaperDataUrl(parsed.wpDataUrl),
        wpBlur: Math.min(24, Math.max(0, Number(parsed.wpBlur) || 0)),
        wpDim: Math.min(85, Math.max(0, Number(parsed.wpDim) || 45)),
      };
    } catch {
      return { ...DEFAULT_VISUAL_PREFS };
    }
  }

  let visualPrefs = loadVisualPrefs();

  function saveVisualPrefs() {
    try {
      localStorage.setItem(VISUAL_PREFS_KEY, JSON.stringify(visualPrefs));
      notifyLocalStateChanged();
      return true;
    } catch {
      showToast("Storage full — try a smaller wallpaper image or URL");
      return false;
    }
  }

  const customWallpaperLayer = document.getElementById("customWallpaperLayer");
  const customWallpaperDim = document.getElementById("customWallpaperDim");
  const openVisualSettingsBtn = document.getElementById("openVisualSettingsBtn");
  const visualSettingsModal = document.getElementById("visualSettingsModal");
  const closeVisualSettingsBtn = document.getElementById("closeVisualSettingsBtn");
  const doneVisualSettingsBtn = document.getElementById("doneVisualSettingsBtn");
  const resetVisualSettingsBtn = document.getElementById("resetVisualSettingsBtn");
  const matrixToggleInput = document.getElementById("matrixToggleInput");
  const matrixSpeedBtns = Array.from(document.querySelectorAll("#matrixSpeedGroup [data-matrix-speed]"));
  const matrixOpacityInput = document.getElementById("matrixOpacityInput");
  const matrixOpacityVal = document.getElementById("matrixOpacityVal");
  const wpPresetBtns = Array.from(document.querySelectorAll("#wallpaperPresetsGrid [data-wp-preset]"));
  const wallpaperUrlInput = document.getElementById("wallpaperUrlInput");
  const applyWallpaperUrlBtn = document.getElementById("applyWallpaperUrlBtn");
  const wallpaperFileInput = document.getElementById("wallpaperFileInput");
  const clearWallpaperBtn = document.getElementById("clearWallpaperBtn");
  const wallpaperBlurInput = document.getElementById("wallpaperBlurInput");
  const wallpaperBlurVal = document.getElementById("wallpaperBlurVal");
  const wallpaperDimInput = document.getElementById("wallpaperDimInput");
  const wallpaperDimVal = document.getElementById("wallpaperDimVal");

  let matrixController = null;

  function applyVisualPrefs({ syncControls = true } = {}) {
    // Matrix CSS attributes & variables
    root.setAttribute("data-matrix-enabled", String(Boolean(visualPrefs.matrixEnabled)));
    root.style.setProperty("--matrix-opacity", String((visualPrefs.matrixOpacity / 100).toFixed(2)));
    root.style.setProperty("--wp-blur", `${visualPrefs.wpBlur}px`);
    root.style.setProperty("--wp-dim", String((visualPrefs.wpDim / 100).toFixed(2)));

    const customSrc = visualPrefs.wpDataUrl || visualPrefs.wpUrl;
    const hasCustomImage = Boolean(customSrc);

    if (hasCustomImage) {
      const safeCssUrl = toSafeCssUrl(customSrc);
      if (safeCssUrl) {
        root.setAttribute("data-wp-preset", "custom");
        if (customWallpaperLayer) {
          customWallpaperLayer.style.backgroundImage = `url("${safeCssUrl}")`;
          customWallpaperLayer.classList.add("is-active");
        }
        if (customWallpaperDim) {
          customWallpaperDim.classList.add("is-active");
        }
      } else {
        root.setAttribute("data-wp-preset", visualPrefs.wpPreset || "default");
        if (customWallpaperLayer) {
          customWallpaperLayer.style.backgroundImage = "";
          customWallpaperLayer.classList.remove("is-active");
        }
        if (customWallpaperDim) {
          customWallpaperDim.classList.remove("is-active");
        }
      }
    } else {
      root.setAttribute("data-wp-preset", visualPrefs.wpPreset || "default");
      if (customWallpaperLayer) {
        customWallpaperLayer.style.backgroundImage = "";
        customWallpaperLayer.classList.toggle(
          "is-active",
          Boolean(visualPrefs.wpPreset && visualPrefs.wpPreset !== "default")
        );
      }
      if (customWallpaperDim) {
        customWallpaperDim.classList.toggle(
          "is-active",
          Boolean(visualPrefs.wpPreset && visualPrefs.wpPreset !== "default" && visualPrefs.wpPreset !== "minimal")
        );
      }
    }

    if (matrixController) {
      matrixController.configure({
        enabled: visualPrefs.matrixEnabled,
        stepMs: MATRIX_SPEED_MS[visualPrefs.matrixSpeed] || 52,
      });
    }

    if (syncControls) {
      if (matrixToggleInput) matrixToggleInput.checked = Boolean(visualPrefs.matrixEnabled);
      matrixSpeedBtns.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.matrixSpeed === visualPrefs.matrixSpeed);
      });
      if (matrixOpacityInput) matrixOpacityInput.value = String(visualPrefs.matrixOpacity);
      if (matrixOpacityVal) matrixOpacityVal.textContent = `${visualPrefs.matrixOpacity}%`;
      wpPresetBtns.forEach((btn) => {
        btn.classList.toggle(
          "is-active",
          !hasCustomImage && btn.dataset.wpPreset === (visualPrefs.wpPreset || "default")
        );
      });
      if (wallpaperUrlInput) wallpaperUrlInput.value = visualPrefs.wpUrl || "";
      if (wallpaperBlurInput) wallpaperBlurInput.value = String(visualPrefs.wpBlur);
      if (wallpaperBlurVal) wallpaperBlurVal.textContent = `${visualPrefs.wpBlur}px`;
      if (wallpaperDimInput) wallpaperDimInput.value = String(visualPrefs.wpDim);
      if (wallpaperDimVal) wallpaperDimVal.textContent = `${visualPrefs.wpDim}%`;
    }
  }

  function openVisualSettingsModal() {
    if (!visualSettingsModal) return;
    applyVisualPrefs({ syncControls: true });
    visualSettingsModal.hidden = false;
  }

  function closeVisualSettingsModal() {
    if (!visualSettingsModal) return;
    visualSettingsModal.hidden = true;
  }

  openVisualSettingsBtn?.addEventListener("click", openVisualSettingsModal);
  closeVisualSettingsBtn?.addEventListener("click", closeVisualSettingsModal);
  doneVisualSettingsBtn?.addEventListener("click", closeVisualSettingsModal);
  visualSettingsModal?.addEventListener("click", (event) => {
    if (event.target === visualSettingsModal) closeVisualSettingsModal();
  });

  matrixToggleInput?.addEventListener("change", () => {
    visualPrefs.matrixEnabled = Boolean(matrixToggleInput.checked);
    applyVisualPrefs();
    saveVisualPrefs();
    showToast(visualPrefs.matrixEnabled ? "Matrix rain enabled" : "Matrix rain disabled (Battery Saver)");
  });

  matrixSpeedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const speed = btn.dataset.matrixSpeed || "normal";
      if (!MATRIX_SPEED_MS[speed]) return;
      visualPrefs.matrixSpeed = speed;
      applyVisualPrefs();
      saveVisualPrefs();
    });
  });

  matrixOpacityInput?.addEventListener("input", () => {
    visualPrefs.matrixOpacity = Number(matrixOpacityInput.value) || 52;
    applyVisualPrefs();
  });
  matrixOpacityInput?.addEventListener("change", () => {
    saveVisualPrefs();
  });

  wpPresetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      visualPrefs.wpPreset = btn.dataset.wpPreset || "default";
      visualPrefs.wpUrl = "";
      visualPrefs.wpDataUrl = "";
      applyVisualPrefs();
      saveVisualPrefs();
    });
  });

  applyWallpaperUrlBtn?.addEventListener("click", () => {
    const raw = wallpaperUrlInput?.value.trim() || "";
    if (!raw) {
      visualPrefs.wpUrl = "";
      visualPrefs.wpDataUrl = "";
      applyVisualPrefs();
      saveVisualPrefs();
      return;
    }
    const normalized = normalizeUrl(raw);
    if (!/^https?:\/\//i.test(normalized)) {
      showToast("Enter a valid http(s) image URL");
      return;
    }
    visualPrefs.wpUrl = normalized;
    visualPrefs.wpDataUrl = "";
    applyVisualPrefs();
    saveVisualPrefs();
    showToast("Custom wallpaper applied");
  });

  wallpaperUrlInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      applyWallpaperUrlBtn?.click();
    }
  });

  wallpaperFileInput?.addEventListener("change", () => {
    const file = wallpaperFileInput.files?.[0];
    if (!file) return;
    if (!/^image\/(?:png|jpeg|webp|gif)$/i.test(file.type)) {
      showToast("Please select a PNG, JPG, WebP, or GIF image");
      wallpaperFileInput.value = "";
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      showToast("Image too large (max 2.5 MB for local save)");
      wallpaperFileInput.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) return;
      const prevData = visualPrefs.wpDataUrl;
      const prevUrl = visualPrefs.wpUrl;
      visualPrefs.wpDataUrl = dataUrl;
      visualPrefs.wpUrl = "";
      if (saveVisualPrefs()) {
        applyVisualPrefs();
        showToast("Wallpaper uploaded & saved");
      } else {
        visualPrefs.wpDataUrl = prevData;
        visualPrefs.wpUrl = prevUrl;
      }
      wallpaperFileInput.value = "";
    };
    reader.readAsDataURL(file);
  });

  clearWallpaperBtn?.addEventListener("click", () => {
    visualPrefs.wpUrl = "";
    visualPrefs.wpDataUrl = "";
    visualPrefs.wpPreset = "default";
    applyVisualPrefs();
    saveVisualPrefs();
    showToast("Custom wallpaper cleared");
  });

  wallpaperBlurInput?.addEventListener("input", () => {
    visualPrefs.wpBlur = Number(wallpaperBlurInput.value) || 0;
    applyVisualPrefs();
  });
  wallpaperBlurInput?.addEventListener("change", () => {
    saveVisualPrefs();
  });

  wallpaperDimInput?.addEventListener("input", () => {
    visualPrefs.wpDim = Number(wallpaperDimInput.value) || 0;
    applyVisualPrefs();
  });
  wallpaperDimInput?.addEventListener("change", () => {
    saveVisualPrefs();
  });

  resetVisualSettingsBtn?.addEventListener("click", () => {
    visualPrefs = { ...DEFAULT_VISUAL_PREFS };
    applyVisualPrefs();
    saveVisualPrefs();
    showToast("Visual settings reset to default");
  });

  /* ------------------------------------------------------------------------
     Matrix Number Rain Background (Controllable & Battery-Friendly)
     ------------------------------------------------------------------------ */
  function initMatrixRain() {
    if (!(matrixCanvas instanceof HTMLCanvasElement)) return null;
    const ctx = matrixCanvas.getContext("2d");
    if (!ctx) return null;

    const DIGITS = "0123456789";
    const FONT_SIZE = 15;
    const COL_WIDTH = 28;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let stepMs = MATRIX_SPEED_MS[visualPrefs.matrixSpeed] || 52;
    let enabled = Boolean(visualPrefs.matrixEnabled);
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops = [];
    let prevChars = [];
    let rafId = 0;
    let lastTick = 0;

    function randomDigit() {
      return DIGITS[Math.floor(Math.random() * DIGITS.length)];
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function clearCanvas() {
      ctx.clearRect(0, 0, width, height);
    }

    function resizeCanvas() {
      const dpr = 1;
      width = window.innerWidth;
      height = window.innerHeight;
      matrixCanvas.width = Math.floor(width * dpr);
      matrixCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextCols = Math.max(1, Math.ceil(width / COL_WIDTH));
      const maxRows = Math.ceil(height / FONT_SIZE);
      const nextDrops = new Array(nextCols);
      const nextChars = new Array(nextCols);

      for (let i = 0; i < nextCols; i += 1) {
        nextDrops[i] =
          i < drops.length
            ? drops[i]
            : Math.floor(Math.random() * (maxRows + 24)) - 24;
        nextChars[i] = i < prevChars.length ? prevChars[i] : randomDigit();
      }

      columns = nextCols;
      drops = nextDrops;
      prevChars = nextChars;
      ctx.font = `600 ${FONT_SIZE}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textBaseline = "top";
    }

    function drawStaticFrame() {
      clearCanvas();
      if (!enabled) return;
      const isLight = root.getAttribute("data-theme") === "light";
      const palette = CYBER_MODES[activeCyberMode] || CYBER_MODES[DEFAULT_CYBER_MODE];
      ctx.fillStyle = isLight ? palette.lightTrail : palette.trail;
      const maxRows = Math.ceil(height / FONT_SIZE);
      for (let i = 0; i < columns; i += 1) {
        for (let r = 0; r < maxRows; r += 3) {
          if (Math.random() > 0.65) {
            ctx.fillText(randomDigit(), i * COL_WIDTH, r * FONT_SIZE);
          }
        }
      }
    }

    function stepRain() {
      const isLight = root.getAttribute("data-theme") === "light";
      const palette = CYBER_MODES[activeCyberMode] || CYBER_MODES[DEFAULT_CYBER_MODE];
      const trailColor = isLight ? palette.lightTrail : palette.trail;
      const emberColor = isLight ? palette.lightEmber : palette.ember;
      const headColor = isLight ? palette.lightHead : palette.head;

      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.085)";
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "source-over";

      for (let i = 0; i < columns; i += 1) {
        const x = i * COL_WIDTH;
        const row = drops[i];

        if (row > 0 && (row - 1) * FONT_SIZE < height) {
          ctx.fillStyle = i % 7 === 0 ? emberColor : trailColor;
          ctx.fillText(prevChars[i], x, (row - 1) * FONT_SIZE);
        }

        const digit = randomDigit();
        if (row >= 0 && row * FONT_SIZE < height) {
          ctx.fillStyle = headColor;
          ctx.fillText(digit, x, row * FONT_SIZE);
        }

        prevChars[i] = digit;
        drops[i] = row + 1;

        if (row * FONT_SIZE > height && Math.random() > 0.965) {
          drops[i] = Math.floor(Math.random() * -14);
        }
      }
    }

    function loop(timestamp) {
      if (!enabled || document.hidden || prefersReducedMotion.matches) {
        rafId = 0;
        return;
      }
      if (timestamp - lastTick >= stepMs) {
        stepRain();
        lastTick = timestamp;
      }
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (!enabled) {
        stopLoop();
        clearCanvas();
        return;
      }
      if (rafId) return;
      if (prefersReducedMotion.matches) {
        drawStaticFrame();
        return;
      }
      lastTick = 0;
      rafId = window.requestAnimationFrame(loop);
    }

    resizeCanvas();
    start();

    window.addEventListener("resize", debounce(resizeCanvas, 150));
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && enabled) start();
    });
    prefersReducedMotion.addEventListener?.("change", () => {
      if (prefersReducedMotion.matches) {
        stopLoop();
        drawStaticFrame();
      } else {
        clearCanvas();
        start();
      }
    });

    return {
      configure({ enabled: nextEnabled, stepMs: nextStepMs }) {
        if (typeof nextStepMs === "number" && nextStepMs > 0) {
          stepMs = nextStepMs;
        }
        if (typeof nextEnabled === "boolean" && nextEnabled !== enabled) {
          enabled = nextEnabled;
          if (!enabled) {
            stopLoop();
            clearCanvas();
          } else {
            start();
          }
        }
      },
    };
  }

  /* ------------------------------------------------------------------------
     Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  const commandPaletteModal = document.getElementById("commandPaletteModal");
  const cmdPaletteInput = document.getElementById("cmdPaletteInput");
  const cmdPaletteResults = document.getElementById("cmdPaletteResults");
  const cmdPaletteCount = document.getElementById("cmdPaletteCount");
  const closeCmdPaletteBtn = document.getElementById("closeCmdPaletteBtn");

  let cmdFilteredItems = [];
  let cmdSelectedIndex = 0;

  function buildCommandPaletteCatalog(queryRaw) {
    const query = queryRaw.trim().toLowerCase();
    const groups = [];

    const matchText = (...parts) => {
      if (!query) return true;
      return parts.join(" ").toLowerCase().includes(query);
    };

    // 1. Quick Actions
    const actions = [
      {
        id: "act-add-link",
        title: "Add New Link",
        sub: "Add a bookmark to any section",
        badge: "Action",
        icon: "plus",
        run: () => openAddItemModal(activeSectionView && activeSectionView !== "password" && activeSectionView !== "notes" ? activeSectionView : "university"),
      },
      {
        id: "act-add-note",
        title: "Add Quick Note",
        sub: "Jump to notes & create a new checklist item",
        badge: "Action",
        icon: "edit",
        run: () => {
          openSectionPage("notes", { filterCategory: "notes" });
          setTimeout(() => noteTextInput?.focus(), 120);
        },
      },
      {
        id: "act-add-section",
        title: "Create New Section",
        sub: "Add a custom directory section",
        badge: "Action",
        icon: "plus",
        run: () => {
          goHome();
          setTimeout(() => openAddSectionPanel(), 120);
        },
      },
      {
        id: "act-add-password",
        title: "Add Password Card",
        sub: "Create a new entry inside Saved Passwords",
        badge: "Action",
        icon: "plus",
        run: () => {
          openSectionPage("password", { filterCategory: "password" });
          setTimeout(() => openNewPasswordModal(), 100);
        },
      },
      {
        id: "act-visual-settings",
        title: "Wallpaper & Matrix Rain Settings",
        sub: "Change background, speed, opacity, or battery saver",
        badge: "Visual",
        icon: "sliders",
        run: () => openVisualSettingsModal(),
      },
      {
        id: "act-random-movie",
        title: "Pick Random Movie",
        sub: "Suggest an unwatched movie from Movies section",
        badge: "Movie",
        icon: "eye",
        run: () => pickRandomMovie(),
      },
      {
        id: "act-random-series",
        title: "Pick Random Web Series",
        sub: "Suggest an unwatched episode from Web Series section",
        badge: "Series",
        icon: "eye",
        run: () => pickRandomSeries(),
      },
      {
        id: "act-file-sync",
        title: "Auto-Save to File Settings",
        sub: "Connect index.html or data.json for direct disk saving",
        badge: "File",
        icon: "folder",
        run: () => openFileSyncModal(),
      },
      {
        id: "act-file-save-now",
        title: "Save All Data to File Now",
        sub: "Write links, notes, passwords & settings straight to file",
        badge: "Save",
        icon: "plus",
        run: () => saveAllToConnectedFile({ announce: true }),
      },
      {
        id: "act-notes-dl-txt",
        title: "Download Notes (.txt)",
        sub: "Export all quick notes as a plain text file",
        badge: "Export",
        icon: "list",
        run: () =>
          exportNotes(notesData, "txt", {
            title: "Personal Links — Quick Notes & Checklist",
            filenameBase: "personal-notes",
          }),
      },
      {
        id: "act-notes-dl-docx",
        title: "Download Notes (.docx)",
        sub: "Export all quick notes as a Microsoft Word document",
        badge: "Export",
        icon: "list",
        run: () =>
          exportNotes(notesData, "docx", {
            title: "Personal Links — Quick Notes & Checklist",
            filenameBase: "personal-notes",
          }),
      },
      {
        id: "act-file-download-html",
        title: "Download Updated index.html",
        sub: "Export index.html with all current data embedded",
        badge: "Export",
        icon: "folder",
        run: () => downloadUpdatedHtmlBackup(),
      },
      {
        id: "act-toggle-matrix",
        title: visualPrefs.matrixEnabled ? "Turn Off Matrix Rain" : "Turn On Matrix Rain",
        sub: visualPrefs.matrixEnabled ? "Switch to focus / battery saver mode" : "Enable animated falling digits background",
        badge: "Toggle",
        icon: "spark",
        run: () => {
          visualPrefs.matrixEnabled = !visualPrefs.matrixEnabled;
          applyVisualPrefs();
          saveVisualPrefs();
          showToast(visualPrefs.matrixEnabled ? "Matrix rain enabled" : "Matrix rain disabled");
        },
      },
      {
        id: "act-go-home",
        title: "Go to Home Directory",
        sub: "Show pinned links & directory index",
        badge: "Nav",
        icon: "home",
        run: () => goHome(),
      },
      {
        id: "act-cycle-theme",
        title: "Cycle Cyber Theme",
        sub: "Keyboard shortcut: M",
        badge: "Theme",
        icon: "spark",
        run: () => cycleCyberMode(),
      },
    ].filter((item) => matchText(item.title, item.sub, item.badge));

    if (actions.length) {
      groups.push({ label: "Quick Actions", items: actions });
    }

    // 2. Sections
    const sectionItems = [
      ...getAllLinkSections().map((sec) => ({
        id: `sec-${sec.key}`,
        title: sec.title,
        sub: `Section ${sec.num || ""}`.trim(),
        badge: "Section",
        icon: "folder",
        run: () => openSectionPage(sec.key, { filterCategory: sec.key }),
      })),
      {
        id: "sec-password",
        title: "Saved Passwords",
        sub: "Vault cards",
        badge: "Section",
        icon: "lock",
        run: () => openSectionPage("password", { filterCategory: "password" }),
      },
      {
        id: "sec-notes",
        title: "Quick Notes & Checklist",
        sub: "Synced scratchpad",
        badge: "Section",
        icon: "list",
        run: () => openSectionPage("notes", { filterCategory: "notes" }),
      },
    ].filter((item) => matchText(item.title, item.sub, item.badge));

    if (sectionItems.length) {
      groups.push({ label: "Jump to Section", items: sectionItems });
    }

    // 3. Themes
    const themeColors = {
      "midnight-cyan": "#38bdf8",
      "carbon-gold": "#f5b041",
    };
    const themeItems = CYBER_MODE_ORDER.map((modeKey) => ({
      id: `theme-${modeKey}`,
      title: CYBER_MODES[modeKey].toastLabel,
      sub: modeKey,
      badge: activeCyberMode === modeKey ? "Active" : "Theme",
      dotColor: themeColors[modeKey] || "#38bdf8",
      run: () => applyCyberMode(modeKey, { announce: true }),
    })).filter((item) => matchText(item.title, item.sub, "theme color mode"));

    if (themeItems.length) {
      groups.push({ label: "Cyber Themes", items: themeItems });
    }

    // 4. Links (shown when searching or quick peek)
    if (query) {
      const seenUrls = new Set();
      const linkItems = [];
      getAllLinkSections().forEach((sec) => {
        const grid = document.getElementById(sec.gridId);
        if (!grid) return;
        grid.querySelectorAll(":scope > .link-card").forEach((card) => {
          if (isSeriesCollectionCard(card)) {
            card.querySelectorAll(".series-ep-row").forEach((row) => {
              const anchor = row.querySelector("a.series-ep-open");
              const href = sanitizeHttpUrl(anchor?.getAttribute("href") || "");
              const title = `${row.dataset.epShow || ""} · ${row.dataset.epLabel || ""}`.trim();
              const searchBlob = `${row.dataset.epSearch || ""} ${card.dataset.search || ""}`;
              if (!title || !href) return;
              const dedupeKey = `${title.toLowerCase()}|${href}`;
              if (seenUrls.has(dedupeKey)) return;
              if (!matchText(title, "series", "web series", href, searchBlob, sec.title)) return;
              seenUrls.add(dedupeKey);
              linkItems.push({
                id: `link-${dedupeKey}`,
                title,
                sub: href.replace(/^https?:\/\//i, "").slice(0, 68),
                badge: "Series",
                icon: "link",
                run: () => window.open(href, "_blank", "noopener,noreferrer"),
              });
            });
            return;
          }
          const anchor = card.querySelector("a.primary-action");
          const href = sanitizeHttpUrl(anchor?.getAttribute("href") || "");
          const title = card.querySelector(".card-title")?.textContent?.trim() || "";
          const desc = card.querySelector(".card-desc")?.textContent?.trim() || "";
          const badge = card.querySelector(".badge:not([data-size-badge]):not([data-series-meta])")?.textContent?.trim() || sec.title;
          const searchBlob = card.dataset.search || "";
          if (!title || !href) return;
          const dedupeKey = `${title.toLowerCase()}|${href}`;
          if (seenUrls.has(dedupeKey)) return;
          if (!matchText(title, desc, badge, href, searchBlob, sec.title)) return;
          seenUrls.add(dedupeKey);
          linkItems.push({
            id: `link-${dedupeKey}`,
            title,
            sub: href.replace(/^https?:\/\//i, "").slice(0, 68),
            badge: sec.title,
            icon: "link",
            run: () => window.open(href, "_blank", "noopener,noreferrer"),
          });
        });
      });

      if (linkItems.length) {
        groups.push({ label: "Links", items: linkItems.slice(0, 18) });
      }

      // 5. Notes
      const noteItems = notesData
        .filter((note) => matchText(note.text || "", note.done ? "done completed" : "pending"))
        .slice(0, 8)
        .map((note) => ({
          id: `note-${note.id}`,
          title: (note.text || "").slice(0, 64),
          sub: note.done ? "Completed note" : "Pending note",
          badge: "Note",
          icon: "list",
          run: () => openNoteViewModal(note.id),
        }));

      if (noteItems.length) {
        groups.push({ label: "Notes", items: noteItems });
      }

      // 6. Password Cards
      const pwItems = passwordCardsData
        .filter((card) =>
          matchText(
            card.title || "",
            ...(card.entries || []).map((e) => e.label || "")
          )
        )
        .map((card) => ({
          id: `pw-${card.id}`,
          title: card.title || "Password Card",
          sub: `${(card.entries || []).length} accounts`,
          badge: "Vault",
          icon: "lock",
          run: () => openSectionPage("password", { filterCategory: "password" }),
        }));

      if (pwItems.length) {
        groups.push({ label: "Saved Passwords", items: pwItems });
      }
    }

    return groups;
  }

  function createCmdIconEl(item) {
    const wrap = document.createElement("span");
    wrap.className = "cmd-item-icon";
    if (item.dotColor) {
      const dot = document.createElement("span");
      dot.className = "cmd-theme-dot";
      dot.style.background = item.dotColor;
      dot.style.boxShadow = `0 0 10px ${item.dotColor}`;
      wrap.append(dot);
      return wrap;
    }
    const svgMap = {
      plus: '<path d="M12 5v14M5 12h14"></path>',
      edit: '<path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"></path>',
      sliders: '<line x1="4" y1="21" x2="4" y2="14"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line>',
      spark: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"></path>',
      grid: '<rect width="7" height="7" x="3" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="14" rx="1"></rect><rect width="7" height="7" x="3" y="14" rx="1"></rect>',
      list: '<line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line>',
      home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',
      folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>',
      lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
      link: '<path d="M7 17 17 7M7 7h10v10"></path>',
    };
    const body = svgMap[item.icon] || svgMap.link;
    wrap.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
    return wrap;
  }

  function renderCommandPalette(queryRaw = "") {
    if (!cmdPaletteResults) return;
    const groups = buildCommandPaletteCatalog(queryRaw);
    cmdPaletteResults.innerHTML = "";
    cmdFilteredItems = [];

    groups.forEach((group) => {
      const label = document.createElement("div");
      label.className = "cmd-group-label";
      label.textContent = group.label;
      cmdPaletteResults.append(label);

      group.items.forEach((item) => {
        const idx = cmdFilteredItems.length;
        cmdFilteredItems.push(item);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cmd-item";
        btn.setAttribute("role", "option");
        btn.dataset.cmdIndex = String(idx);

        const left = document.createElement("div");
        left.className = "cmd-item-left";
        left.append(createCmdIconEl(item));

        const textWrap = document.createElement("div");
        textWrap.className = "cmd-item-text";
        const titleEl = document.createElement("span");
        titleEl.className = "cmd-item-title";
        titleEl.textContent = item.title;
        textWrap.append(titleEl);
        if (item.sub) {
          const subEl = document.createElement("span");
          subEl.className = "cmd-item-sub";
          subEl.textContent = item.sub;
          textWrap.append(subEl);
        }
        left.append(textWrap);

        const badgeEl = document.createElement("span");
        badgeEl.className = "cmd-item-badge";
        badgeEl.textContent = item.badge;

        btn.append(left, badgeEl);
        btn.addEventListener("mouseenter", () => {
          cmdSelectedIndex = idx;
          syncCommandSelection();
        });
        btn.addEventListener("click", () => {
          executeCommandItem(idx);
        });
        cmdPaletteResults.append(btn);
      });
    });

    if (cmdFilteredItems.length === 0) {
      const empty = document.createElement("div");
      empty.className = "cmd-empty";
      empty.textContent = `No matches for "${queryRaw.trim()}"`;
      cmdPaletteResults.append(empty);
      cmdSelectedIndex = -1;
    } else {
      cmdSelectedIndex = Math.min(Math.max(0, cmdSelectedIndex), cmdFilteredItems.length - 1);
      syncCommandSelection();
    }

    if (cmdPaletteCount) {
      cmdPaletteCount.textContent = `${cmdFilteredItems.length} item${cmdFilteredItems.length === 1 ? "" : "s"}`;
    }
  }

  function syncCommandSelection() {
    if (!cmdPaletteResults) return;
    cmdPaletteResults.querySelectorAll(".cmd-item").forEach((el) => {
      const isSelected = Number(el.dataset.cmdIndex) === cmdSelectedIndex;
      el.classList.toggle("is-selected", isSelected);
      el.setAttribute("aria-selected", String(isSelected));
      if (isSelected) {
        el.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function executeCommandItem(index) {
    const item = cmdFilteredItems[index];
    if (!item || typeof item.run !== "function") return;
    closeCommandPalette();
    item.run();
  }

  function openCommandPalette() {
    if (!commandPaletteModal) return;
    commandPaletteModal.hidden = false;
    cmdSelectedIndex = 0;
    if (cmdPaletteInput) {
      cmdPaletteInput.value = "";
    }
    renderCommandPalette("");
    setTimeout(() => cmdPaletteInput?.focus(), 20);
  }

  function closeCommandPalette() {
    if (!commandPaletteModal) return;
    commandPaletteModal.hidden = true;
  }

  closeCmdPaletteBtn?.addEventListener("click", closeCommandPalette);
  commandPaletteModal?.addEventListener("click", (event) => {
    if (event.target === commandPaletteModal) closeCommandPalette();
  });

  cmdPaletteInput?.addEventListener("input", () => {
    cmdSelectedIndex = 0;
    renderCommandPalette(cmdPaletteInput.value);
  });

  cmdPaletteInput?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (cmdFilteredItems.length === 0) return;
      cmdSelectedIndex = (cmdSelectedIndex + 1) % cmdFilteredItems.length;
      syncCommandSelection();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (cmdFilteredItems.length === 0) return;
      cmdSelectedIndex = (cmdSelectedIndex - 1 + cmdFilteredItems.length) % cmdFilteredItems.length;
      syncCommandSelection();
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (cmdSelectedIndex >= 0 && cmdFilteredItems[cmdSelectedIndex]) {
        executeCommandItem(cmdSelectedIndex);
      }
    }
  });

  matrixController = initMatrixRain();
  applyVisualPrefs({ syncControls: true });
  initStaticCards();
  syncCustomFilterPills();
  syncSectionSelectOptions();
  renderCustomSections();
  renderCustomItems();
  renderPasswords();
  renderNotes();
  renderPinnedCards();
  syncPinButtonsUi();
  refreshAll();
  goHome();
  /* ------------------------------------------------------------------------
     Direct Local File Auto-Save (index.html / data.json via File System Access)
     ------------------------------------------------------------------------ */
  const FS_IDB_NAME = "personal-links-file-sync-db";
  const FS_IDB_STORE = "handles";
  const FS_IDB_KEY = "active-handle";
  const FS_AUTOSAVE_KEY = "personal-links-file-autosave-v1";
  const FS_LAST_SYNC_KEY = "personal-links-file-last-sync-v1";
  const EMBEDDED_SCRIPT_ID = "personalLinksEmbeddedData";

  const fileSyncModal = document.getElementById("fileSyncModal");
  const closeFileSyncModalBtn = document.getElementById("closeFileSyncModalBtn");
  const doneFileSyncModalBtn = document.getElementById("doneFileSyncModalBtn");
  const fsStatusDot = document.getElementById("fsStatusDot");
  const fsStatusTitle = document.getElementById("fsStatusTitle");
  const fsStatusSub = document.getElementById("fsStatusSub");
  const fsSupportNote = document.getElementById("fsSupportNote");
  const fsAutoSaveToggle = document.getElementById("fsAutoSaveToggle");
  const fsConnectHtmlBtn = document.getElementById("fsConnectHtmlBtn");
  const fsCreateJsonBtn = document.getElementById("fsCreateJsonBtn");
  const fsOpenJsonBtn = document.getElementById("fsOpenJsonBtn");
  const fsReconnectBtn = document.getElementById("fsReconnectBtn");
  const fsConnectedActions = document.getElementById("fsConnectedActions");
  const fsSaveNowBtn = document.getElementById("fsSaveNowBtn");
  const fsLoadFromFileBtn = document.getElementById("fsLoadFromFileBtn");
  const fsDisconnectBtn = document.getElementById("fsDisconnectBtn");
  const fsDownloadHtmlBtn = document.getElementById("fsDownloadHtmlBtn");
  const fsDownloadJsonBtn = document.getElementById("fsDownloadJsonBtn");
  const fsImportJsonInput = document.getElementById("fsImportJsonInput");
  const fsLastSavedText = document.getElementById("fsLastSavedText");

  const supportsFileSystemAccess =
    typeof window.showSaveFilePicker === "function" &&
    typeof window.showOpenFilePicker === "function";

  let activeFileHandle = null;
  let activeFileMode = "json"; // "json" | "html"
  let fileAutoSaveEnabled = localStorage.getItem(FS_AUTOSAVE_KEY) !== "false";
  let fileSyncState = "idle"; // "idle" | "connected" | "saving" | "reconnect" | "error"
  let fileSaveTimer = null;
  let isWritingFile = false;
  let pendingWriteAgain = false;

  if (fsSupportNote) {
    fsSupportNote.hidden = supportsFileSystemAccess;
  }
  if (fsAutoSaveToggle) {
    fsAutoSaveToggle.checked = fileAutoSaveEnabled;
  }

  function detectFileModeFromName(name) {
    return /\.html?$/i.test(String(name || "")) ? "html" : "json";
  }

  function buildPortableSnapshot() {
    const base = buildFullStatePayload();
    return {
      ...base,
      uiPrefs: {
        viewMode: activeViewMode,
        visualPrefs: { ...visualPrefs },
      },
      meta: {
        ...(base.meta || {}),
        updatedAt: Date.now(),
        app: "Personal Links",
        version: 1,
      },
    };
  }

  function applyPortableSnapshot(data, { announce = false, pushCloud = false } = {}) {
    if (!data || typeof data !== "object") {
      showToast("Invalid data file format");
      return false;
    }

    const prevSuppress = suppressFileAutoSave;
    const prevSuppressNotePush = suppressNoteCloudRePush;
    suppressFileAutoSave = true;
    if (!pushCloud) suppressNoteCloudRePush = true;
    try {
      applyRemoteSnapshot(data);
      if (data.uiPrefs && typeof data.uiPrefs === "object") {
        if (typeof data.uiPrefs.viewMode === "string") {
          applyViewMode();
        }
        if (data.uiPrefs.visualPrefs && typeof data.uiPrefs.visualPrefs === "object") {
          const vp = data.uiPrefs.visualPrefs;
          visualPrefs = {
            matrixEnabled: typeof vp.matrixEnabled === "boolean" ? vp.matrixEnabled : visualPrefs.matrixEnabled,
            matrixSpeed: MATRIX_SPEED_MS[vp.matrixSpeed] ? vp.matrixSpeed : visualPrefs.matrixSpeed,
            matrixOpacity: Math.min(100, Math.max(10, Number(vp.matrixOpacity) || visualPrefs.matrixOpacity)),
            wpPreset: typeof vp.wpPreset === "string" ? vp.wpPreset : visualPrefs.wpPreset,
            wpUrl: sanitizeWallpaperUrl(vp.wpUrl),
            wpDataUrl: sanitizeWallpaperDataUrl(vp.wpDataUrl),
            wpBlur: Math.min(24, Math.max(0, Number(vp.wpBlur) || 0)),
            wpDim: Math.min(85, Math.max(0, Number(vp.wpDim) || 45)),
          };
          saveVisualPrefs();
          applyVisualPrefs({ syncControls: true });
        }
      }
      if (data.meta && typeof data.meta.updatedAt === "number") {
        safeSetItem(FS_LAST_SYNC_KEY, String(data.meta.updatedAt));
      }
    } finally {
      suppressFileAutoSave = prevSuppress;
      suppressNoteCloudRePush = prevSuppressNotePush;
    }

    if (pushCloud && getSyncConfig().dbUrl) {
      pushLocalToCloud({ announce: false });
    }
    if (announce) {
      showToast("All data loaded from file");
    }
    return true;
  }

  function escapeJsonForScriptTag(jsonStr) {
    return jsonStr.replace(/<\/script/gi, "<\\/script");
  }

  function extractEmbeddedDataFromHtml(htmlText) {
    const match = htmlText.match(
      /<script\b[^>]*id=["']personalLinksEmbeddedData["'][^>]*>([\s\S]*?)<\/script>/i
    );
    if (!match) return null;
    const raw = (match[1] || "").trim().replace(/<\\\/script/gi, "</script");
    if (!raw || raw === "{}") return null;
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && Object.keys(parsed).length > 0
        ? parsed
        : null;
    } catch {
      return null;
    }
  }

  function injectEmbeddedDataIntoHtml(htmlText, snapshotObj) {
    const safeJson = escapeJsonForScriptTag(JSON.stringify(snapshotObj, null, 2));
    const replacementTag = `<script type="application/json" id="${EMBEDDED_SCRIPT_ID}">${safeJson}</script>`;
    const pattern = /<script\b[^>]*id=["']personalLinksEmbeddedData["'][^>]*>[\s\S]*?<\/script>/i;
    if (pattern.test(htmlText)) {
      return htmlText.replace(pattern, () => replacementTag);
    }
    if (/<\/body>/i.test(htmlText)) {
      return htmlText.replace(/<\/body>/i, () => `  ${replacementTag}\n</body>`);
    }
    return `${htmlText}\n${replacementTag}\n`;
  }

  function formatTimeShort(ts) {
    try {
      return new Date(ts).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    } catch {
      return "just now";
    }
  }

  function updateFileSyncUi(state, detail = "") {
    fileSyncState = state;
    if (fsStatusDot) {
      fsStatusDot.dataset.syncState = state;
    }
    const fileName = activeFileHandle?.name || "";

    if (fsStatusTitle && fsStatusSub) {
      if (state === "connected") {
        fsStatusTitle.textContent = `Connected: ${fileName}`;
        fsStatusSub.textContent =
          activeFileMode === "html"
            ? "Auto-saving all changes directly into index.html."
            : "Auto-saving all changes directly into your JSON file.";
      } else if (state === "saving") {
        fsStatusTitle.textContent = `Saving to ${fileName}...`;
        fsStatusSub.textContent = "Writing latest changes straight to disk.";
      } else if (state === "reconnect") {
        fsStatusTitle.textContent = `Reconnect: ${fileName || "Saved file"}`;
        fsStatusSub.textContent = "Click 'Reconnect Saved File' once to resume direct auto-save.";
      } else if (state === "error") {
        fsStatusTitle.textContent = "File write error";
        fsStatusSub.textContent = detail || "Permission lost or file moved. Please reconnect.";
      } else {
        fsStatusTitle.textContent = "Not connected to a local file";
        fsStatusSub.textContent = "Connect index.html or a .json file so every add, edit & delete saves automatically.";
      }
    }

    if (fsReconnectBtn) {
      fsReconnectBtn.hidden = state !== "reconnect";
    }
    if (fsConnectedActions) {
      fsConnectedActions.hidden = !activeFileHandle || state === "reconnect";
    }
  }

  function openHandleDb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(FS_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(FS_IDB_STORE)) {
          db.createObjectStore(FS_IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function persistFileHandle(handle) {
    try {
      const db = await openHandleDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(FS_IDB_STORE, "readwrite");
        tx.objectStore(FS_IDB_STORE).put(handle, FS_IDB_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // Non-fatal
    }
  }

  async function loadPersistedFileHandle() {
    try {
      const db = await openHandleDb();
      const handle = await new Promise((resolve, reject) => {
        const tx = db.transaction(FS_IDB_STORE, "readonly");
        const req = tx.objectStore(FS_IDB_STORE).get(FS_IDB_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      db.close();
      return handle;
    } catch {
      return null;
    }
  }

  async function clearPersistedFileHandle() {
    try {
      const db = await openHandleDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(FS_IDB_STORE, "readwrite");
        tx.objectStore(FS_IDB_STORE).delete(FS_IDB_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // Non-fatal
    }
  }

  async function verifyHandlePermission(handle, { request = false } = {}) {
    if (!handle) return false;
    const opts = { mode: "readwrite" };
    if ((await handle.queryPermission(opts)) === "granted") return true;
    if (request && (await handle.requestPermission(opts)) === "granted") return true;
    return false;
  }

  async function writeSnapshotToHandle(handle, snapshot) {
    const mode = detectFileModeFromName(handle.name);
    let outputText = "";

    if (mode === "html") {
      const existingFile = await handle.getFile();
      const existingHtml = await existingFile.text();
      outputText = injectEmbeddedDataIntoHtml(existingHtml, snapshot);
    } else {
      outputText = JSON.stringify(snapshot, null, 2);
    }

    const writable = await handle.createWritable();
    await writable.write(outputText);
    await writable.close();
  }

  async function saveAllToConnectedFile({ announce = false } = {}) {
    if (!activeFileHandle) {
      if (announce) {
        openFileSyncModal();
        showToast("Connect index.html or a .json file first");
      }
      return false;
    }

    const hasPerm = await verifyHandlePermission(activeFileHandle, { request: announce });
    if (!hasPerm) {
      updateFileSyncUi("reconnect");
      if (announce) showToast("Click Reconnect Saved File to allow saving");
      return false;
    }

    if (isWritingFile) {
      pendingWriteAgain = true;
      return false;
    }

    isWritingFile = true;
    updateFileSyncUi("saving");
    try {
      const snapshot = buildPortableSnapshot();
      await writeSnapshotToHandle(activeFileHandle, snapshot);
      const ts = snapshot.meta?.updatedAt || Date.now();
      safeSetItem(FS_LAST_SYNC_KEY, String(ts));
      if (fsLastSavedText) {
        fsLastSavedText.textContent = `Saved to ${activeFileHandle.name} at ${formatTimeShort(ts)}`;
      }
      updateFileSyncUi("connected");
      if (announce) {
        showToast(`Saved directly to ${activeFileHandle.name}`);
      }
      return true;
    } catch (err) {
      updateFileSyncUi("error", err?.message || "Could not write to file");
      if (announce) showToast("File save failed — please reconnect");
      return false;
    } finally {
      isWritingFile = false;
      if (pendingWriteAgain) {
        pendingWriteAgain = false;
        saveAllToConnectedFile({ announce: false });
      }
    }
  }

  function scheduleFileAutoSave() {
    if (!fileAutoSaveEnabled || !activeFileHandle || fileSyncState === "reconnect") return;
    clearTimeout(fileSaveTimer);
    fileSaveTimer = setTimeout(() => {
      saveAllToConnectedFile({ announce: false });
    }, 280);
  }

  scheduleFileAutoSaveFn = scheduleFileAutoSave;

  async function loadFromConnectedFile({ announce = true } = {}) {
    if (!activeFileHandle) return false;
    const hasPerm = await verifyHandlePermission(activeFileHandle, { request: true });
    if (!hasPerm) {
      updateFileSyncUi("reconnect");
      return false;
    }
    try {
      const file = await activeFileHandle.getFile();
      const text = await file.text();
      const parsed =
        activeFileMode === "html"
          ? extractEmbeddedDataFromHtml(text)
          : JSON.parse(text);
      if (!parsed) {
        if (announce) showToast("No saved data found inside this file yet");
        return false;
      }
      return applyPortableSnapshot(parsed, { announce, pushCloud: true });
    } catch {
      if (announce) showToast("Could not read saved data from file");
      return false;
    }
  }

  async function connectHtmlFile() {
    if (!supportsFileSystemAccess) {
      showToast("Use Chrome or Edge for direct file auto-save");
      return;
    }
    try {
      const [handle] = await window.showOpenFilePicker({
        types: [{ description: "HTML Files", accept: { "text/html": [".html", ".htm"] } }],
        multiple: false,
      });
      if (!handle) return;
      const ok = await verifyHandlePermission(handle, { request: true });
      if (!ok) {
        showToast("Write permission required");
        return;
      }
      activeFileHandle = handle;
      activeFileMode = "html";
      await persistFileHandle(handle);

      // If index.html already has embedded data AND user has no custom items, offer immediate sync cleanly
      await saveAllToConnectedFile({ announce: true });
      updateFileSyncUi("connected");
    } catch (err) {
      if (err?.name !== "AbortError") {
        showToast("Could not connect index.html");
      }
    }
  }

  async function createJsonFile() {
    if (!supportsFileSystemAccess) {
      downloadJsonBackup();
      return;
    }
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: "personal-links-data.json",
        types: [{ description: "JSON Data File", accept: { "application/json": [".json"] } }],
      });
      if (!handle) return;
      activeFileHandle = handle;
      activeFileMode = "json";
      await persistFileHandle(handle);
      await saveAllToConnectedFile({ announce: true });
      updateFileSyncUi("connected");
    } catch (err) {
      if (err?.name !== "AbortError") {
        showToast("Could not create data.json");
      }
    }
  }

  async function openJsonFile() {
    if (!supportsFileSystemAccess) {
      fsImportJsonInput?.click();
      return;
    }
    try {
      const [handle] = await window.showOpenFilePicker({
        types: [{ description: "JSON Data File", accept: { "application/json": [".json"] } }],
        multiple: false,
      });
      if (!handle) return;
      const ok = await verifyHandlePermission(handle, { request: true });
      if (!ok) {
        showToast("Write permission required");
        return;
      }
      activeFileHandle = handle;
      activeFileMode = "json";
      await persistFileHandle(handle);
      updateFileSyncUi("connected");
      await loadFromConnectedFile({ announce: true });
    } catch (err) {
      if (err?.name !== "AbortError") {
        showToast("Could not open JSON file");
      }
    }
  }

  async function reconnectSavedFile() {
    if (!activeFileHandle) return;
    const ok = await verifyHandlePermission(activeFileHandle, { request: true });
    if (ok) {
      updateFileSyncUi("connected");
      await saveAllToConnectedFile({ announce: true });
    } else {
      showToast("Permission denied — file remains disconnected");
    }
  }

  async function disconnectFile() {
    clearTimeout(fileSaveTimer);
    activeFileHandle = null;
    await clearPersistedFileHandle();
    updateFileSyncUi("idle");
    if (fsLastSavedText) fsLastSavedText.textContent = "Disconnected from file";
    showToast("File auto-save disconnected");
  }

  function triggerBlobDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadJsonBackup() {
    const snapshot = buildPortableSnapshot();
    triggerBlobDownload(
      "personal-links-data.json",
      JSON.stringify(snapshot, null, 2),
      "application/json"
    );
    showToast("Downloaded personal-links-data.json");
  }

  async function downloadUpdatedHtmlBackup() {
    try {
      const res = await fetch(window.location.href, { cache: "no-store" });
      if (!res.ok) throw new Error("fetch failed");
      const rawHtml = await res.text();
      const updated = injectEmbeddedDataIntoHtml(rawHtml, buildPortableSnapshot());
      triggerBlobDownload("index.html", updated, "text/html;charset=utf-8");
      showToast("Downloaded updated index.html with all data");
    } catch {
      downloadJsonBackup();
      showToast("Could not fetch clean index.html — downloaded JSON backup instead");
    }
  }

  function openFileSyncModal() {
    if (!fileSyncModal) return;
    fileSyncModal.hidden = false;
  }

  function closeFileSyncModal() {
    if (!fileSyncModal) return;
    fileSyncModal.hidden = true;
  }

  closeFileSyncModalBtn?.addEventListener("click", closeFileSyncModal);
  doneFileSyncModalBtn?.addEventListener("click", closeFileSyncModal);
  fileSyncModal?.addEventListener("click", (event) => {
    if (event.target === fileSyncModal) closeFileSyncModal();
  });

  fsAutoSaveToggle?.addEventListener("change", () => {
    fileAutoSaveEnabled = Boolean(fsAutoSaveToggle.checked);
    safeSetItem(FS_AUTOSAVE_KEY, String(fileAutoSaveEnabled));
    showToast(fileAutoSaveEnabled ? "Auto-save enabled" : "Auto-save paused");
  });

  fsConnectHtmlBtn?.addEventListener("click", connectHtmlFile);
  fsCreateJsonBtn?.addEventListener("click", createJsonFile);
  fsOpenJsonBtn?.addEventListener("click", openJsonFile);
  fsReconnectBtn?.addEventListener("click", reconnectSavedFile);
  fsSaveNowBtn?.addEventListener("click", () => saveAllToConnectedFile({ announce: true }));
  fsLoadFromFileBtn?.addEventListener("click", () => loadFromConnectedFile({ announce: true }));
  fsDisconnectBtn?.addEventListener("click", disconnectFile);
  fsDownloadHtmlBtn?.addEventListener("click", downloadUpdatedHtmlBackup);
  fsDownloadJsonBtn?.addEventListener("click", downloadJsonBackup);

  fsImportJsonInput?.addEventListener("change", () => {
    const file = fsImportJsonInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        applyPortableSnapshot(parsed, { announce: true, pushCloud: true });
      } catch {
        showToast("Invalid JSON file");
      } finally {
        fsImportJsonInput.value = "";
      }
    };
    reader.readAsText(file);
  });

  // Boot from embedded index.html snapshot if newer than local sync timestamp
  function hydrateFromEmbeddedHtmlData() {
    const el = document.getElementById(EMBEDDED_SCRIPT_ID);
    if (!el) return;
    const raw = (el.textContent || "").trim().replace(/<\\\/script/gi, "</script");
    if (!raw || raw === "{}") return;
    try {
      const embedded = JSON.parse(raw);
      if (!embedded || typeof embedded !== "object" || Object.keys(embedded).length === 0) return;
      const embeddedAt = Number(embedded.meta?.updatedAt) || 0;
      const localSyncAt = Number(localStorage.getItem(FS_LAST_SYNC_KEY)) || 0;
      const hasAnyLocalData =
        localStorage.getItem(CUSTOM_ITEMS_KEY) !== null ||
        localStorage.getItem(NOTES_KEY) !== null ||
        localStorage.getItem(CUSTOM_SECTIONS_KEY) !== null ||
        localStorage.getItem(STORAGE_KEY) !== null ||
        localStorage.getItem(VAULT_ENC_KEY) !== null ||
        localStorage.getItem(STATIC_OVERRIDES_KEY) !== null ||
        localStorage.getItem(DELETED_STATIC_KEY) !== null ||
        localStorage.getItem(PINNED_KEY) !== null ||
        localStorage.getItem(WATCHED_MOVIES_KEY) !== null ||
        localStorage.getItem(CONNECTED_LINKEDIN_KEY) !== null;
      if (!hasAnyLocalData || embeddedAt > localSyncAt) {
        applyPortableSnapshot(embedded, { announce: false, pushCloud: false });
      }
    } catch {
      // Ignore malformed embedded JSON
    }
  }

  async function initFileSync() {
    hydrateFromEmbeddedHtmlData();
    const lastTs = Number(localStorage.getItem(FS_LAST_SYNC_KEY)) || 0;
    if (lastTs && fsLastSavedText) {
      fsLastSavedText.textContent = `Last file sync: ${formatTimeShort(lastTs)}`;
    }
    if (!supportsFileSystemAccess) {
      updateFileSyncUi("idle");
      return;
    }
    const savedHandle = await loadPersistedFileHandle();
    if (!savedHandle) {
      updateFileSyncUi("idle");
      return;
    }
    activeFileHandle = savedHandle;
    activeFileMode = detectFileModeFromName(savedHandle.name);
    try {
      const granted = await verifyHandlePermission(savedHandle, { request: false });
      updateFileSyncUi(granted ? "connected" : "reconnect");
    } catch {
      updateFileSyncUi("reconnect");
    }
  }

  initFileSync();

  hydrateCloudLogos();
  startCloudSync();

  document.addEventListener("visibilitychange", () => {
    if (
      !document.hidden &&
      editingNoteId === null &&
      pendingCloudWrites === 0 &&
      navigator.onLine &&
      getSyncConfig().dbUrl &&
      Date.now() - lastCloudPullAt > 5000
    ) {
      pullFromCloud();
    }
  });

  /* ------------------------------------------------------------------------
     Offline Mode & PWA Service Worker
     ------------------------------------------------------------------------ */
  const offlineStatusPill = document.getElementById("offlineStatusPill");

  function syncOnlineStatusUi({ announce = false } = {}) {
    const isOffline = !navigator.onLine;
    if (offlineStatusPill) {
      offlineStatusPill.hidden = !isOffline;
    }
    if (announce) {
      if (isOffline) {
        showToast("Offline mode active — local data works normally");
      } else {
        showToast("Back online — syncing...");
        if (getSyncConfig().dbUrl) {
          pullFromCloud();
          hydrateCloudLogos({ forceCheck: true });
        }
      }
    }
  }

  syncOnlineStatusUi();
  window.addEventListener("offline", () => syncOnlineStatusUi({ announce: true }));
  window.addEventListener("online", () => syncOnlineStatusUi({ announce: true }));

  function registerOfflineServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    const isSecureLocal =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "[::1]";
    if (window.location.protocol !== "https:" && !isSecureLocal) return;

    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js", { scope: "./" })
        .catch(() => {
          // Silently ignore SW registration errors in unsupported contexts
        });
    });
  }

  /* ------------------------------------------------------------------------
     Recently Opened Links Strip
     ------------------------------------------------------------------------ */
  const recentStripEl = document.getElementById("recentStrip");
  const recentHintEl = document.getElementById("recentHint");

  function renderRecentLinks() {
    if (!recentStripEl) return;
    recentStripEl.innerHTML = "";
    recentLinksData.forEach((item) => {
      const a = document.createElement("a");
      a.className = "recent-chip";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.title = `${item.title} — ${item.url}`;

      const dot = document.createElement("span");
      dot.className = "recent-chip-dot";
      dot.setAttribute("aria-hidden", "true");

      const label = document.createElement("span");
      label.className = "recent-chip-title";
      label.textContent = item.title;

      a.append(dot, label);
      recentStripEl.append(a);
    });
    if (recentHintEl) {
      recentHintEl.textContent = `${recentLinksData.length} recent`;
    }
    const recentSec = document.getElementById("recentSection");
    if (recentSec) {
      const query = (searchInput?.value || "").trim();
      const isHomeView = activeSectionView === null && activeCategory === "all" && !query;
      recentSec.hidden = !isHomeView || recentLinksData.length === 0;
    }
  }

  function recordRecentLink(title, url) {
    if (!title || !url || !/^https?:/i.test(url)) return;
    const norm = normalizeUrlForCompare(url) || url.toLowerCase();
    recentLinksData = [
      { title, url, ts: Date.now() },
      ...recentLinksData.filter((item) => (normalizeUrlForCompare(item.url) || item.url.toLowerCase()) !== norm),
    ].slice(0, 6);
    saveRecentLinks();
    renderRecentLinks();
  }

  document.addEventListener("click", (event) => {
    const contLink = event.target.closest("a.series-continue-btn");
    if (contLink) {
      const title = `${contLink.dataset.continueShow || ""} · ${contLink.dataset.continueLabel || ""}`.trim();
      const url = contLink.getAttribute("href") || "";
      if (title && url) recordRecentLink(title, url);
      return;
    }
    const epLink = event.target.closest("a.series-ep-open");
    if (epLink) {
      const row = epLink.closest(".series-ep-row");
      const title = `${row?.dataset?.epShow || ""} · ${row?.dataset?.epLabel || ""}`.trim();
      const url = epLink.getAttribute("href") || "";
      if (title && url) recordRecentLink(title, url);
      return;
    }
    const link = event.target.closest("a.primary-action");
    if (!link) return;
    const card = link.closest(".link-card");
    const title = card?.querySelector(".card-title")?.textContent?.trim() || "";
    const url = link.getAttribute("href") || "";
    if (title && url) recordRecentLink(title, url);
  });

  document.getElementById("clearRecentBtn")?.addEventListener("click", () => {
    recentLinksData = [];
    saveRecentLinks();
    renderRecentLinks();
    showToast("Recently opened cleared");
  });

  addItemTagsInput?.addEventListener("input", () => {
    syncModalTagPresets(addItemSectionSelect?.value || "movies");
  });

  addItemPosterInput?.addEventListener("input", () => {
    updatePosterMiniPreview(addItemPosterInput.value);
  });

  /* ------------------------------------------------------------------------
     Live Weather Widget (Open-Meteo — Free, No API Key Required)
     ------------------------------------------------------------------------ */
  const WEATHER_PREFS_KEY = "personalLinksWeatherPrefsV1";
  const WEATHER_CACHE_KEY = "personalLinksWeatherCacheV1";
  const WEATHER_REFRESH_MS = 15 * 60 * 1000;
  const DEFAULT_WEATHER_LOCATION = {
    name: "Local Weather",
    region: "Detecting local location...",
    lat: null,
    lon: null,
    mode: "auto",
  };
  const RAIN_WMO_CODES = new Set([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99]);
  const STORM_WMO_CODES = new Set([95, 96, 99]);

  const weatherPillBtn = document.getElementById("weatherPillBtn");
  const weatherPillIcon = document.getElementById("weatherPillIcon");
  const weatherPillTemp = document.getElementById("weatherPillTemp");
  const weatherPillHumidity = document.getElementById("weatherPillHumidity");
  const weatherPillAlert = document.getElementById("weatherPillAlert");
  const weatherModal = document.getElementById("weatherModal");
  const weatherModalTitle = document.getElementById("weatherModalTitle");
  const closeWeatherModalBtn = document.getElementById("closeWeatherModalBtn");
  const weatherHeroIcon = document.getElementById("weatherHeroIcon");
  const weatherHeroTemp = document.getElementById("weatherHeroTemp");
  const weatherHeroCond = document.getElementById("weatherHeroCond");
  const weatherHeroMeta = document.getElementById("weatherHeroMeta");
  const weatherUnitToggleBtn = document.getElementById("weatherUnitToggleBtn");
  const weatherRefreshBtn = document.getElementById("weatherRefreshBtn");
  const weatherRainBanner = document.getElementById("weatherRainBanner");
  const weatherRainText = document.getElementById("weatherRainText");
  const weatherStatFeels = document.getElementById("weatherStatFeels");
  const weatherStatHumidity = document.getElementById("weatherStatHumidity");
  const weatherStatWind = document.getElementById("weatherStatWind");
  const weatherStatRain = document.getElementById("weatherStatRain");
  const weatherUpdatedText = document.getElementById("weatherUpdatedText");
  const weatherHourlyStrip = document.getElementById("weatherHourlyStrip");
  const weatherUseGeoBtn = document.getElementById("weatherUseGeoBtn");
  const weatherCitySearchForm = document.getElementById("weatherCitySearchForm");
  const weatherCityInput = document.getElementById("weatherCityInput");
  const weatherCitySearchBtn = document.getElementById("weatherCitySearchBtn");
  const weatherCityStatus = document.getElementById("weatherCityStatus");
  const weatherCityResults = document.getElementById("weatherCityResults");

  let weatherPrefs = loadWeatherPrefs();
  let weatherCache = loadWeatherCache();
  let weatherIsFetching = false;
  let weatherIsLocating = false;
  let weatherLastFetchAt = weatherCache?.fetchedAt || 0;

  function hasValidWeatherCoords(prefs = weatherPrefs) {
    return Boolean(prefs && Number.isFinite(prefs.lat) && Number.isFinite(prefs.lon));
  }

  function loadWeatherPrefs() {
    try {
      const raw = localStorage.getItem(WEATHER_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.lat !== null && parsed.lon !== null) {
          const lat = Number(parsed.lat);
          const lon = Number(parsed.lon);
          if (Number.isFinite(lat) && Number.isFinite(lon)) {
            const isLegacyRajkot =
              !parsed.mode &&
              parsed.name === "Rajkot" &&
              Math.abs(lat - 22.3039) < 0.01 &&
              Math.abs(lon - 70.8022) < 0.01;
            if (isLegacyRajkot) {
              return { ...DEFAULT_WEATHER_LOCATION, unit: parsed.unit === "F" ? "F" : "C" };
            }
            const isLegacyAuto = !parsed.mode && parsed.name === "Current Location";
            return {
              name: String(parsed.name || DEFAULT_WEATHER_LOCATION.name),
              region: String(parsed.region || ""),
              lat,
              lon,
              mode: parsed.mode === "manual" ? "manual" : parsed.mode === "auto" || isLegacyAuto ? "auto" : "manual",
              unit: parsed.unit === "F" ? "F" : "C",
            };
          }
        }
        if (parsed && parsed.unit === "F") {
          return { ...DEFAULT_WEATHER_LOCATION, unit: "F" };
        }
      }
    } catch {
      // Ignore storage errors
    }
    return { ...DEFAULT_WEATHER_LOCATION, unit: "C" };
  }

  function saveWeatherPrefs() {
    try {
      localStorage.setItem(WEATHER_PREFS_KEY, JSON.stringify(weatherPrefs));
    } catch {
      // Ignore storage errors
    }
  }

  function loadWeatherCache() {
    try {
      const raw = localStorage.getItem(WEATHER_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.current && Array.isArray(parsed.hourly)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return null;
  }

  function saveWeatherCache(data) {
    try {
      localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage errors
    }
  }

  function formatWeatherTemp(tempC, includeUnit = true) {
    if (!Number.isFinite(tempC)) return includeUnit ? `--°${weatherPrefs.unit}` : "--°";
    const value = weatherPrefs.unit === "F" ? (tempC * 9) / 5 + 32 : tempC;
    const rounded = Math.round(value);
    return includeUnit ? `${rounded}°${weatherPrefs.unit}` : `${rounded}°`;
  }

  function describeWmoCode(code) {
    const c = Number(code);
    if (c === 0) return "Clear sky";
    if (c === 1) return "Mainly clear";
    if (c === 2) return "Partly cloudy";
    if (c === 3) return "Overcast";
    if (c === 45 || c === 48) return "Foggy";
    if (c >= 51 && c <= 55) return "Drizzle";
    if (c === 56 || c === 57) return "Freezing drizzle";
    if (c === 61) return "Light rain";
    if (c === 63) return "Moderate rain";
    if (c === 65) return "Heavy rain";
    if (c === 66 || c === 67) return "Freezing rain";
    if (c >= 71 && c <= 77) return "Snow";
    if (c === 80) return "Light showers";
    if (c === 81) return "Moderate showers";
    if (c === 82) return "Heavy showers";
    if (c === 85 || c === 86) return "Snow showers";
    if (c === 95) return "Thunderstorm";
    if (c === 96 || c === 99) return "Thunderstorm & hail";
    return "Variable";
  }

  function getWeatherIconSvg(code, isDay = 1) {
    const c = Number(code);
    if (STORM_WMO_CODES.has(c)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path><path d="m13 11-3 5h4l-2 5"></path></svg>';
    }
    if (RAIN_WMO_CODES.has(c)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M16 14v6M8 14v6M12 16v6"></path></svg>';
    }
    if (c >= 71 && c <= 86) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M8 18h.01M12 20h.01M16 18h.01"></path></svg>';
    }
    if (c === 45 || c === 48) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M7 18h10M9 21h6"></path></svg>';
    }
    if (c === 0 || c === 1) {
      if (!isDay) {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>';
      }
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>';
    }
    if (c === 2) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41M15.947 12.65a4 4 0 0 0-5.925-4.128"></path><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"></path></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>';
  }

  function evaluateRainAlert(data) {
    const cur = data?.current || {};
    const hourly = Array.isArray(data?.hourly) ? data.hourly : [];
    const next6 = hourly.slice(0, 6);
    const maxProb6h = next6.reduce((max, h) => Math.max(max, Number(h.prob) || 0), 0);

    const curCode = Number(cur.weatherCode);
    const curPrecip = Number(cur.precipitation) || 0;
    const isStormNow = STORM_WMO_CODES.has(curCode);
    const isRainNow = curPrecip > 0 || RAIN_WMO_CODES.has(curCode);

    if (isStormNow) {
      return {
        level: "storm",
        pillLabel: "Storm",
        message: curPrecip > 0
          ? `Thunderstorm Alert: Active storm now (${curPrecip.toFixed(1)} mm)`
          : "Thunderstorm Alert: Storm conditions reported now",
        maxProb6h,
      };
    }

    if (isRainNow) {
      return {
        level: "rain",
        pillLabel: "Rain",
        message: curPrecip > 0
          ? `Rain Alert: Active rain now (${curPrecip.toFixed(1)} mm)`
          : `Rain Alert: ${describeWmoCode(curCode)} right now`,
        maxProb6h,
      };
    }

    const soonStorm = next6.find((h) => STORM_WMO_CODES.has(Number(h.code)));
    if (soonStorm) {
      return {
        level: "storm",
        pillLabel: "Storm",
        message: `Storm Alert: Thunderstorm likely around ${soonStorm.label} (${Math.round(soonStorm.prob || 0)}%)`,
        maxProb6h,
      };
    }

    const soonRain = next6.find(
      (h) => (Number(h.prob) || 0) >= 40 || (Number(h.precip) || 0) >= 0.2 || RAIN_WMO_CODES.has(Number(h.code))
    );
    if (soonRain) {
      const probText = Number.isFinite(soonRain.prob) ? `${Math.round(soonRain.prob)}% chance` : "rain expected";
      return {
        level: "rain",
        pillLabel: `${Math.round(maxProb6h || 40)}%`,
        message: `Rain Alert: ${probText} around ${soonRain.label}`,
        maxProb6h,
      };
    }

    return {
      level: "none",
      pillLabel: "",
      message: "No rain expected in the next 6 hours",
      maxProb6h,
    };
  }

  function renderWeatherUi(data, { errorText = "" } = {}) {
    const validCoords = hasValidWeatherCoords(weatherPrefs);
    if (weatherModalTitle) {
      weatherModalTitle.textContent =
        weatherPrefs.name === "Local Weather" ? "Local Weather" : `${weatherPrefs.name} Weather`;
    }
    if (weatherHeroMeta) {
      weatherHeroMeta.textContent = weatherPrefs.region
        ? weatherPrefs.region
        : validCoords
          ? `${weatherPrefs.lat.toFixed(2)}, ${weatherPrefs.lon.toFixed(2)}`
          : "Detecting local location...";
    }
    if (weatherUnitToggleBtn) {
      weatherUnitToggleBtn.textContent = `°${weatherPrefs.unit}`;
    }

    if (!data || !data.current) {
      if (weatherPillTemp) weatherPillTemp.textContent = "--°";
      if (weatherPillHumidity) weatherPillHumidity.textContent = "--%";
      if (weatherPillAlert) weatherPillAlert.hidden = true;
      weatherPillBtn?.classList.remove("is-rain-alert");
      if (weatherHeroTemp) weatherHeroTemp.textContent = `--°${weatherPrefs.unit}`;
      if (weatherHeroCond) weatherHeroCond.textContent = errorText || (validCoords ? "Weather unavailable" : "Detecting local location...");
      if (weatherRainText) weatherRainText.textContent = errorText || "Connect to the internet to fetch live weather.";
      if (weatherUpdatedText) weatherUpdatedText.textContent = navigator.onLine ? "Not loaded yet" : "Offline";
      return;
    }

    const cur = data.current;
    const condText = describeWmoCode(cur.weatherCode);
    const iconSvg = getWeatherIconSvg(cur.weatherCode, cur.isDay);
    const alertInfo = evaluateRainAlert(data);

    if (weatherPillIcon) weatherPillIcon.innerHTML = iconSvg;
    if (weatherPillTemp) weatherPillTemp.textContent = formatWeatherTemp(cur.tempC, true);
    if (weatherPillHumidity) {
      weatherPillHumidity.textContent = Number.isFinite(cur.humidity) ? `${Math.round(cur.humidity)}%` : "--%";
    }
    if (weatherPillAlert) {
      weatherPillAlert.hidden = alertInfo.level === "none";
      weatherPillAlert.textContent = alertInfo.pillLabel;
    }
    weatherPillBtn?.classList.toggle("is-rain-alert", alertInfo.level !== "none");
    if (weatherPillBtn) {
      const humStr = Number.isFinite(cur.humidity) ? `${Math.round(cur.humidity)}%` : "--";
      weatherPillBtn.title = `${weatherPrefs.name}: ${formatWeatherTemp(cur.tempC, true)} • ${condText} • Humidity ${humStr}${alertInfo.level !== "none" ? ` • ${alertInfo.message}` : ""}`;
    }

    if (weatherHeroIcon) weatherHeroIcon.innerHTML = iconSvg;
    if (weatherHeroTemp) weatherHeroTemp.textContent = formatWeatherTemp(cur.tempC, true);
    if (weatherHeroCond) weatherHeroCond.textContent = condText;
    if (weatherStatFeels) weatherStatFeels.textContent = formatWeatherTemp(cur.feelsC, false);
    if (weatherStatHumidity) {
      weatherStatHumidity.textContent = Number.isFinite(cur.humidity) ? `${Math.round(cur.humidity)}%` : "--%";
    }
    if (weatherStatWind) {
      weatherStatWind.textContent = Number.isFinite(cur.windKmh) ? `${Math.round(cur.windKmh)} km/h` : "-- km/h";
    }
    if (weatherStatRain) {
      weatherStatRain.textContent = `${Math.round(alertInfo.maxProb6h)}%`;
    }

    if (weatherRainBanner) {
      weatherRainBanner.classList.toggle("is-alert", alertInfo.level === "rain");
      weatherRainBanner.classList.toggle("is-storm", alertInfo.level === "storm");
    }
    if (weatherRainText) {
      weatherRainText.textContent = alertInfo.message;
    }

    if (weatherUpdatedText) {
      const timeStr = data.fetchedAt
        ? new Date(data.fetchedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        : "";
      weatherUpdatedText.textContent = errorText
        ? `${errorText} (cached ${timeStr})`
        : !navigator.onLine
          ? `Offline cache (${timeStr})`
          : `Updated ${timeStr}`;
    }

    if (weatherHourlyStrip) {
      weatherHourlyStrip.textContent = "";
      (data.hourly || []).slice(0, 12).forEach((entry) => {
        const chip = document.createElement("div");
        const isRainy =
          (Number(entry.prob) || 0) >= 40 ||
          (Number(entry.precip) || 0) >= 0.2 ||
          RAIN_WMO_CODES.has(Number(entry.code));
        chip.className = `weather-hour-chip${isRainy ? " is-rainy" : ""}`;

        const timeEl = document.createElement("span");
        timeEl.className = "weather-hour-time";
        timeEl.textContent = entry.label;

        const iconEl = document.createElement("span");
        iconEl.className = "weather-hour-icon";
        iconEl.innerHTML = getWeatherIconSvg(entry.code, entry.isDay);

        const tempEl = document.createElement("span");
        tempEl.className = "weather-hour-temp";
        tempEl.textContent = formatWeatherTemp(entry.tempC, false);

        const probEl = document.createElement("span");
        probEl.className = "weather-hour-prob";
        probEl.textContent = `${Math.round(Number(entry.prob) || 0)}%`;

        chip.append(timeEl, iconEl, tempEl, probEl);
        weatherHourlyStrip.append(chip);
      });
    }
  }

  function formatHourLabel(isoTime, isFirst) {
    if (isFirst) return "Now";
    const match = /T(\d{2}):(\d{2})/.exec(String(isoTime || ""));
    if (!match) return "--:--";
    const hour = Number(match[1]);
    const suffix = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}${suffix}`;
  }

  async function reverseGeocodeCoords(lat, lon) {
    try {
      const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat.toFixed(4))}&longitude=${encodeURIComponent(lon.toFixed(4))}&localityLanguage=en`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return null;
      const json = await res.json();
      const name = String(json?.city || json?.locality || json?.principalSubdivision || "").trim();
      const regionParts = [json?.principalSubdivision, json?.countryName]
        .map((p) => String(p || "").trim())
        .filter((p) => p && p !== name);
      if (!name && !regionParts.length) return null;
      return {
        name: name || "Local Weather",
        region: regionParts.join(", "),
      };
    } catch {
      return null;
    }
  }

  async function fetchIpLocation() {
    try {
      const res = await fetch("https://get.geojs.io/v1/ip/geo.json", { cache: "no-store" });
      if (!res.ok) return null;
      const json = await res.json();
      const lat = Number(json?.latitude);
      const lon = Number(json?.longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      const name = String(json?.city || json?.region || "Local Weather").trim();
      const regionParts = [json?.region, json?.country]
        .map((p) => String(p || "").trim())
        .filter((p) => p && p !== name);
      return {
        name: name || "Local Weather",
        region: regionParts.join(", "),
        lat,
        lon,
      };
    } catch {
      return null;
    }
  }

  function applyDetectedLocation({ lat, lon, name, region }, { forceFetch = false, silent = true, toastText = "" } = {}) {
    const moved =
      !hasValidWeatherCoords(weatherPrefs) ||
      Math.abs(weatherPrefs.lat - lat) > 0.02 ||
      Math.abs(weatherPrefs.lon - lon) > 0.02;
    weatherPrefs = {
      ...weatherPrefs,
      name: name || weatherPrefs.name || "Local Weather",
      region: region !== undefined ? region : weatherPrefs.region,
      lat,
      lon,
      mode: "auto",
    };
    saveWeatherPrefs();
    if (weatherCityResults) weatherCityResults.hidden = true;
    if (weatherCityStatus) weatherCityStatus.hidden = true;
    fetchLiveWeather({ force: forceFetch || moved });
    if (!silent && toastText) {
      showToast(toastText);
    }
  }

  async function detectLocalWeatherLocation({ silent = true, forceFetch = false } = {}) {
    if (weatherIsLocating) return;
    if (!navigator.onLine) {
      const validCache =
        weatherCache &&
        hasValidWeatherCoords(weatherPrefs) &&
        Math.abs((weatherCache.lat ?? 999) - weatherPrefs.lat) < 0.02 &&
        Math.abs((weatherCache.lon ?? 999) - weatherPrefs.lon) < 0.02;
      renderWeatherUi(validCache ? weatherCache : null, { errorText: "Offline" });
      return;
    }

    weatherIsLocating = true;
    if (!silent && weatherCityStatus) {
      weatherCityStatus.hidden = false;
      weatherCityStatus.textContent = "Detecting your local location...";
    }

    const tryIpFallback = async () => {
      const ipLoc = await fetchIpLocation();
      if (ipLoc) {
        applyDetectedLocation(ipLoc, {
          forceFetch,
          silent,
          toastText: `Weather updated to ${ipLoc.name}`,
        });
        return;
      }
      if (hasValidWeatherCoords(weatherPrefs)) {
        fetchLiveWeather({ force: forceFetch });
      } else {
        weatherPrefs = { ...weatherPrefs, name: "Local Weather", region: "Location unavailable" };
        renderWeatherUi(null, { errorText: "Enable location or search your city" });
      }
      if (!silent && weatherCityStatus) {
        weatherCityStatus.hidden = false;
        weatherCityStatus.textContent = "Could not detect your location. Search your city below instead.";
      }
    };

    try {
      if (!("geolocation" in navigator)) {
        await tryIpFallback();
        return;
      }

      const pos = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: false,
          timeout: 8000,
          maximumAge: 300000,
        });
      });

      const lat = Number(pos.coords.latitude);
      const lon = Number(pos.coords.longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
        await tryIpFallback();
        return;
      }

      const sameSpot =
        hasValidWeatherCoords(weatherPrefs) &&
        Math.abs(weatherPrefs.lat - lat) <= 0.02 &&
        Math.abs(weatherPrefs.lon - lon) <= 0.02;
      const keepExistingName =
        sameSpot &&
        weatherPrefs.name &&
        weatherPrefs.name !== "Local Weather" &&
        weatherPrefs.name !== "Current Location";

      applyDetectedLocation(
        {
          lat,
          lon,
          name: keepExistingName ? weatherPrefs.name : "Current Location",
          region: keepExistingName ? weatherPrefs.region : `${lat.toFixed(2)}, ${lon.toFixed(2)}`,
        },
        {
          forceFetch,
          silent,
          toastText: "Weather updated to your local location",
        }
      );

      if (!keepExistingName) {
        const place = await reverseGeocodeCoords(lat, lon);
        if (place && weatherPrefs.mode === "auto" && Math.abs((weatherPrefs.lat ?? 999) - lat) <= 0.02 && Math.abs((weatherPrefs.lon ?? 999) - lon) <= 0.02) {
          weatherPrefs = {
            ...weatherPrefs,
            name: place.name,
            region: place.region,
          };
          saveWeatherPrefs();
          renderWeatherUi(weatherCache);
        }
      }
    } catch {
      await tryIpFallback();
    } finally {
      weatherIsLocating = false;
    }
  }

  async function fetchLiveWeather({ force = false } = {}) {
    if (weatherIsFetching) return;
    if (!hasValidWeatherCoords(weatherPrefs)) {
      renderWeatherUi(null, { errorText: navigator.onLine ? "Detecting local location..." : "Offline" });
      return;
    }
    if (!navigator.onLine) {
      renderWeatherUi(weatherCache, { errorText: "Offline" });
      return;
    }
    const cacheMatchesLoc =
      weatherCache &&
      Math.abs((weatherCache.lat ?? 999) - weatherPrefs.lat) < 0.02 &&
      Math.abs((weatherCache.lon ?? 999) - weatherPrefs.lon) < 0.02;
    if (!force && cacheMatchesLoc && Date.now() - weatherLastFetchAt < WEATHER_REFRESH_MS) {
      renderWeatherUi(weatherCache);
      return;
    }

    weatherIsFetching = true;
    weatherRefreshBtn?.classList.add("is-loading");

    try {
      const params = new URLSearchParams({
        latitude: weatherPrefs.lat.toFixed(4),
        longitude: weatherPrefs.lon.toFixed(4),
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,wind_speed_10m,is_day",
        hourly: "temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,weather_code,is_day",
        forecast_hours: "12",
        timezone: "auto",
      });
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, {
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const json = await response.json();
      const cur = json?.current;
      const hr = json?.hourly;
      if (!cur || !hr || !Array.isArray(hr.time)) {
        throw new Error("Invalid weather payload");
      }

      const hourly = hr.time.slice(0, 12).map((timeStr, idx) => ({
        time: timeStr,
        label: formatHourLabel(timeStr, idx === 0),
        tempC: Number(hr.temperature_2m?.[idx]),
        humidity: Number(hr.relative_humidity_2m?.[idx]),
        prob: Number(hr.precipitation_probability?.[idx]) || 0,
        precip: Number(hr.precipitation?.[idx]) || 0,
        code: Number(hr.weather_code?.[idx]),
        isDay: Number(hr.is_day?.[idx] ?? 1),
      }));

      weatherCache = {
        lat: weatherPrefs.lat,
        lon: weatherPrefs.lon,
        fetchedAt: Date.now(),
        current: {
          tempC: Number(cur.temperature_2m),
          feelsC: Number(cur.apparent_temperature),
          humidity: Number(cur.relative_humidity_2m),
          precipitation: Number(cur.precipitation) || Number(cur.rain) || 0,
          weatherCode: Number(cur.weather_code),
          windKmh: Number(cur.wind_speed_10m),
          isDay: Number(cur.is_day ?? 1),
        },
        hourly,
      };
      weatherLastFetchAt = weatherCache.fetchedAt;
      saveWeatherCache(weatherCache);
      renderWeatherUi(weatherCache);
    } catch {
      renderWeatherUi(cacheMatchesLoc ? weatherCache : null, { errorText: "Fetch failed" });
    } finally {
      weatherIsFetching = false;
      weatherRefreshBtn?.classList.remove("is-loading");
    }
  }

  function openWeatherModal() {
    if (!weatherModal) return;
    weatherModal.hidden = false;
    const validCache =
      weatherCache &&
      hasValidWeatherCoords(weatherPrefs) &&
      Math.abs((weatherCache.lat ?? 999) - weatherPrefs.lat) < 0.02 &&
      Math.abs((weatherCache.lon ?? 999) - weatherPrefs.lon) < 0.02;
    renderWeatherUi(validCache ? weatherCache : null);
    if (!hasValidWeatherCoords(weatherPrefs) && weatherPrefs.mode === "auto") {
      detectLocalWeatherLocation({ silent: true, forceFetch: false });
    } else {
      fetchLiveWeather({ force: false });
    }
  }

  function closeWeatherModal() {
    if (!weatherModal) return;
    weatherModal.hidden = true;
  }

  weatherPillBtn?.addEventListener("click", openWeatherModal);
  closeWeatherModalBtn?.addEventListener("click", closeWeatherModal);
  weatherModal?.addEventListener("click", (event) => {
    if (event.target === weatherModal) closeWeatherModal();
  });

  weatherRefreshBtn?.addEventListener("click", () => {
    if (weatherPrefs.mode === "auto" && !hasValidWeatherCoords(weatherPrefs)) {
      detectLocalWeatherLocation({ silent: false, forceFetch: true });
    } else {
      fetchLiveWeather({ force: true });
    }
  });

  weatherUnitToggleBtn?.addEventListener("click", () => {
    weatherPrefs.unit = weatherPrefs.unit === "C" ? "F" : "C";
    saveWeatherPrefs();
    renderWeatherUi(weatherCache);
  });

  weatherUseGeoBtn?.addEventListener("click", () => {
    detectLocalWeatherLocation({ silent: false, forceFetch: true });
  });

  weatherCitySearchForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const query = (weatherCityInput?.value || "").trim();
    if (!query) return;
    if (!navigator.onLine) {
      if (weatherCityStatus) {
        weatherCityStatus.hidden = false;
        weatherCityStatus.textContent = "You are offline — city search needs internet.";
      }
      return;
    }
    if (weatherCitySearchBtn) weatherCitySearchBtn.disabled = true;
    if (weatherCityStatus) {
      weatherCityStatus.hidden = false;
      weatherCityStatus.textContent = `Searching "${query}"...`;
    }
    if (weatherCityResults) {
      weatherCityResults.hidden = true;
      weatherCityResults.textContent = "";
    }

    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en&format=json`;
      const res = await fetch(geoUrl, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const results = Array.isArray(json?.results) ? json.results : [];
      if (!results.length) {
        if (weatherCityStatus) {
          weatherCityStatus.textContent = `No cities found for "${query}".`;
        }
        return;
      }

      if (weatherCityStatus) weatherCityStatus.hidden = true;
      if (weatherCityResults) {
        results.forEach((place) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "weather-city-option";

          const nameSpan = document.createElement("span");
          nameSpan.className = "weather-city-option-name";
          nameSpan.textContent = String(place.name || query);

          const metaSpan = document.createElement("span");
          metaSpan.className = "weather-city-option-meta";
          const parts = [place.admin1, place.country].filter(Boolean);
          metaSpan.textContent = parts.join(", ");

          btn.append(nameSpan, metaSpan);
          btn.addEventListener("click", () => {
            weatherPrefs = {
              ...weatherPrefs,
              name: String(place.name || query),
              region: parts.join(", "),
              lat: Number(place.latitude),
              lon: Number(place.longitude),
              mode: "manual",
            };
            saveWeatherPrefs();
            weatherCityResults.hidden = true;
            if (weatherCityInput) weatherCityInput.value = "";
            fetchLiveWeather({ force: true });
            showToast(`Weather city set to ${weatherPrefs.name}`);
          });
          weatherCityResults.append(btn);
        });
        weatherCityResults.hidden = false;
      }
    } catch {
      if (weatherCityStatus) {
        weatherCityStatus.textContent = "Could not search cities right now. Try again.";
      }
    } finally {
      if (weatherCitySearchBtn) weatherCitySearchBtn.disabled = false;
    }
  });

  const initialCacheMatches =
    weatherCache &&
    hasValidWeatherCoords(weatherPrefs) &&
    Math.abs((weatherCache.lat ?? 999) - weatherPrefs.lat) < 0.02 &&
    Math.abs((weatherCache.lon ?? 999) - weatherPrefs.lon) < 0.02;
  if (initialCacheMatches) {
    renderWeatherUi(weatherCache);
  }
  if (weatherPrefs.mode === "manual" && hasValidWeatherCoords(weatherPrefs)) {
    fetchLiveWeather({ force: false });
  } else {
    detectLocalWeatherLocation({ silent: true, forceFetch: false });
  }
  setInterval(() => {
    if (!document.hidden && navigator.onLine) {
      if (weatherPrefs.mode === "auto" && !hasValidWeatherCoords(weatherPrefs)) {
        detectLocalWeatherLocation({ silent: true, forceFetch: false });
      } else {
        fetchLiveWeather({ force: false });
      }
    }
  }, WEATHER_REFRESH_MS);
  window.addEventListener("online", () => {
    if (weatherPrefs.mode === "auto" && !hasValidWeatherCoords(weatherPrefs)) {
      detectLocalWeatherLocation({ silent: true, forceFetch: false });
    } else {
      fetchLiveWeather({ force: false });
    }
  });

  renderRecentLinks();

  registerOfflineServiceWorker();
})();
