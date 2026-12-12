import type { LibrarySectionId } from '../types';
import type { LanguageCode } from './domainTranslations';

export interface AppTranslations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    library: string;
    birds: string;
    encyclopedia: string;
    lexicon: string;
    identify: string;
    registry: string;
    submit: string;
    submitShort: string;
    review: string;
    account: string;
    accountComplete: string;
    myAccount: string;
    menuAria: string;
    languageLabel: string;
    pendingBannerText: string;
    pendingBannerAction: string;
    footerTagline: string;
  };
  library: {
    eyebrow: string;
    h1: string;
    lead: string;
    ctaBrowse: string;
    ctaLexicon: string;
    ctaIdentify: string;
    heroCaptionBird: string;
    heroCaptionPlace: string;
    kpiApproved: string;
    kpiSections: string;
    kpiRegistry: string;
    kpiPending: string;
    quickSpeciesTitle: string;
    showAllSpecies: string;
    passerinesCountLabel: string;
    recordingUnit: string;
    reviewPendingBtn: string;
    searchPlaceholder: string;
    allSpeciesOpt: string;
    allRegionsOpt: string;
    countriesGroup: string;
    wilayasGroup: string;
    allQualitiesOpt: string;
    qualityA: string;
    qualityB: string;
    qualityC: string;
    downloadOnly: string;
    resultsCount: string;
    loading: string;
    emptyArchiveTitle: string;
    emptyArchiveDesc: string;
    emptyArchiveCta: string;
    noMatchTitle: string;
    resetFilters: string;
    sections: Record<LibrarySectionId, { label: string; description: string }>;
  };
  recording: {
    gradePrefix: string;
    ringPrefix: string;
    originLabel: string;
    vocalizationLabel: string;
    regionLabel: string;
    altitudeLabel: string;
    recordistLabel: string;
    peakFreqLabel: string;
    freqRangeLabel: string;
    licenseLabel: string;
    playAria: string;
    pauseAria: string;
    inspectBtn: string;
    downloadBtn: string;
    restrictedBtn: string;
    restrictedNotice: string;
    modalAria: string;
    closeAria: string;
    spectrogramHeading: string;
    durationLabel: string;
    dateLabel: string;
    coordinatesLabel: string;
    sourceLabel: string;
    notesLabel: string;
    downloadWavBtn: string;
  };
  birds: {
    navAria: string;
    viewBoth: string;
    viewPasserines: string;
    viewNonPasserines: string;
    addPhotoBtn: string;
    addVideoBtn: string;
    jumpNonPasserines: string;
    passerinesEyebrow: string;
    passerinesH2: string;
    passerinesLead: string;
    machineNoticeTitle: string;
    machineNoticeDesc: string;
    searchPlaceholder: string;
    allFamilies: string;
    allOccurrences: string;
    resultsSummary: string;
    speciesWord: string;
    familiesWord: string;
    ordersWord: string;
    resetFilters: string;
    noResults: string;
    showAll: string;
    orderPrefix: string;
    nonPassEyebrow: string;
    nonPassH2: string;
    nonPassScope: string;
    nonPassReuseTitle: string;
    nonPassReuseBody: string;
    nonPassReuseStrict: string;
    nonPassSourceTitle: string;
    nonPassSourceAccount: string;
    nonPassTotalLabel: string;
    filterByOrder: string;
    allOrders: string;
    orderHeadingPrefix: string;
    familyHeadingPrefix: string;
    noPhotoAttached: string;
  };
  gallery: {
    photoSingular: string;
    photoDual: string;
    photoPlural: string;
    zeroPhotos: string;
    videoUnit: string;
    detailsBtn: string;
    clickForDetails: string;
    videoLoadErr: string;
    imageLoadErr: string;
    noImageShort: string;
    noVideoPlayback: string;
    noImageDirect: string;
    noLicensedPhoto: string;
    prevMediaAria: string;
    nextMediaAria: string;
    enrichLabel: string;
    addPhoto: string;
    addVideo: string;
    photoStatusLabel: string;
    noPhotoAvail: string;
    authorLabel: string;
    licenseLabel: string;
    commonsPage: string;
    attributionLabel: string;
    photographerLabel: string;
    contributorLabel: string;
    originalImage: string;
    photoOwnerLabel: string;
    fbPost: string;
    fbOriginalUrl: string;
  };
  lightbox: {
    closeAria: string;
    orderLabel: string;
    familyLabel: string;
    genusLabel: string;
    speciesLabel: string;
    localDzLabel: string;
    iucnLabel: string;
    iucnUnspecified: string;
    descSource: string;
    checklistSource: string;
    recordingsCount: string;
    speciesRecordingsBtn: string;
    submitAudioBtn: string;
    seriesLabel: string;
    descHeading: string;
    habitatHeading: string;
    algeriaStatusHeading: string;
    evidenceLevelLabel: string;
    iucnHeading: string;
    sourcesHeading: string;
  };
  addMedia: {
    title: string;
    subtitle: string;
    closeAria: string;
    tabSingle: string;
    tabBulk: string;
    typeImage: string;
    typeVideo: string;
    targetSpeciesLabel: string;
    searchSpeciesPlaceholder: string;
    noMatchOpt: string;
    nonPassOptgroup: string;
    selectedSpeciesLabel: string;
    sourceFileBtn: string;
    sourceUrlImageBtn: string;
    sourceUrlVideoBtn: string;
    pickImagePrompt: string;
    pickVideoPrompt: string;
    changeFileBtn: string;
    chooseFileBtn: string;
    urlImageLabel: string;
    urlVideoLabel: string;
    urlVideoHint: string;
    authorLabel: string;
    authorPlaceholder: string;
    wilayaLabel: string;
    wilayaPlaceholder: string;
    noteLabel: string;
    notePlaceholderImage: string;
    notePlaceholderVideo: string;
    licenseLabel: string;
    closeBtn: string;
    savingBtn: string;
    saveImageBtn: string;
    saveVideoBtn: string;
    bulkTitle: string;
    bulkStartBtn: string;
    bulkRetryErrors: string;
    bulkRetryShortfall: string;
    bulkCancelBtn: string;
    bulkRunning: string;
    bulkDone: string;
    bulkCancelled: string;
    bulkError: string;
    bulkCurrentSpecies: string;
    bulkImageWord: string;
    bulkAddedCount: string;
    bulkFullCount: string;
    bulkShortfallCount: string;
    bulkErrorCount: string;
    bulkSkippedDup: string;
    bulkDetailsTitle: string;
    bulkFilterAll: string;
    bulkFilterFull: string;
    bulkFilterShortfall: string;
    bulkFilterError: string;
    bulkNoRows: string;
    bulkStatusFull: string;
    bulkStatusShortfall: string;
    bulkStatusError: string;
  };
  encyclopedia: {
    sectionTag: string;
    dossierNo: string;
    browseOthers: string;
    algeriaLocalNameLabel: string;
    subspeciesLabel: string;
    iucnLabel: string;
    mediaSummaryLabel: string;
    approvedRecs: string;
    registryEntries: string;
    visualMedia: string;
    addGoldfinchPhoto: string;
    addVideo: string;
    uploadAudio: string;
    chapters: Array<{ id: string; label: string }>;
    ch1Tag: string;
    ch1Title: string;
    ch2Tag: string;
    ch2Title: string;
    ch3Tag: string;
    ch3Title: string;
    ch4Tag: string;
    ch4Title: string;
    subFilterAll: string;
    subFilterCarduelis: string;
    subFilterCaniceps: string;
    ch5Tag: string;
    ch5Title: string;
    ch6Tag: string;
    ch6Title: string;
    ch7Tag: string;
    ch7Title: string;
    ch8Tag: string;
    ch8Title: string;
    ch8LiveTitle: string;
    ch8LiveHint: string;
    ch8EmptyRecs: string;
    ch9Tag: string;
    ch9Title: string;
    legalHeading: string;
    registryHeading: string;
    openFullRegistry: string;
    refsHeading: string;
    visitBtn: string;
    openLexiconLink: string;
  };
  map: {
    title: string;
    subtitle: string;
    extentNorth: string;
    extentFull: string;
    layerAll: string;
    layerGoldfinch: string;
    layerCompanion: string;
    sourceCombined: string;
    sourceRegistry: string;
    sourceRecordings: string;
    totalDocumented: string;
    goldfinchCount: string;
    companionCount: string;
    activeWilayas: string;
    legendTitle: string;
    legendGoldfinchDominant: string;
    legendBalanced: string;
    legendGpsPoint: string;
    selectedWilayaTitle: string;
    noWilayaData: string;
    elevationRange: string;
    speciesBreakdown: string;
    registryInWilaya: string;
    recordingsInWilaya: string;
    openRegistryBtn: string;
    wilayaRankingTitle: string;
  };
  lexicon: {
    h2: string;
    lead: string;
    addEntryBtn: string;
    cancelBtn: string;
    searchPlaceholder: string;
    allRegisters: string;
    allTechniques: string;
    allPositions: string;
    allStructures: string;
    resultsCount: string;
    seqBuilderTitle: string;
    seqBuilderHint: string;
    seqEmpty: string;
    seqPlayBtn: string;
    seqStopBtn: string;
    seqClearBtn: string;
    seqDownloadBtn: string;
    addToSeqBtn: string;
    formTitle: string;
    saveEntryBtn: string;
  };
  identify: {
    h2: string;
    lead: string;
    step1Title: string;
    step1Hint: string;
    uploadTitle: string;
    uploadHint: string;
    orTrySample: string;
    analyzeBtn: string;
    analyzingBtn: string;
    resultsTitle: string;
    emptyResultTitle: string;
    emptyResultDesc: string;
    confidenceLabel: string;
    candidatesTitle: string;
    goldfinchInsightsTitle: string;
    matchedRefsTitle: string;
  };
  registry: {
    h2: string;
    lead: string;
    addBtn: string;
    cancelBtn: string;
    searchPlaceholder: string;
    allWilayas: string;
    allOrigins: string;
    resultsCount: string;
    emptyMsg: string;
    formTitle: string;
    saveBtn: string;
    observationsTitle: string;
    addObsBtn: string;
    linkedCodesTitle: string;
  };
  submit: {
    h2: string;
    lead: string;
    speciesLabel: string;
    sectionLabel: string;
    vocalizationLabel: string;
    originLabel: string;
    countryLabel: string;
    wilayaLabel: string;
    titleLabel: string;
    recordistLabel: string;
    sourceLabel: string;
    licenseLabel: string;
    ringLabel: string;
    altitudeLabel: string;
    notesLabel: string;
    audioSectionTitle: string;
    uploadFileBtn: string;
    recordMicStart: string;
    recordMicStop: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
  };
  review: {
    h2: string;
    lead: string;
    emptyTitle: string;
    emptyDesc: string;
    approveBtn: string;
    rejectBtn: string;
    gradeLabel: string;
    notesPlaceholder: string;
  };
  account: {
    h2: string;
    lead: string;
    signInGoogle: string;
    signOut: string;
    editProfile: string;
    saveProfile: string;
    createProfile: string;
    displayNameLabel: string;
    wilayaLabel: string;
    specialtyLabel: string;
    associationLabel: string;
    ringCodeLabel: string;
    bioLabel: string;
    myRecordingsTitle: string;
    myRegistryTitle: string;
    myLexiconTitle: string;
    submitRecBtn: string;
    openRegistryBtn: string;
  };
  errorBoundary: {
    title: string;
    defaultMsg: string;
    permissionMsg: string;
    retryBtn: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, AppTranslations> = {
  ar: {
    meta: {
      title: 'chard-dz — الأرشيف الصوتي العلمي ومعجم تغاريد الحسون',
      description:
        'منصة chard-dz: مكتبة علمية وأرشيف صوتي مفتوح ومعجم شامل لنوطات ومقاطع تغريد الحسون والطيور المرافقة مع التحليل الطيفي والتعرف بالذكاء الاصطناعي وسجل التوثيق الجزائري.',
    },
    nav: {
      library: 'المكتبة الصوتية',
      birds: 'قائمة الطيور',
      encyclopedia: 'موسوعة الطيور',
      lexicon: 'معجم التغاريد',
      identify: 'التعرف الذكي',
      registry: 'السجل الجزائري',
      submit: 'رفع تسجيل جديد',
      submitShort: 'إضافة تسجيل',
      review: 'مراجعة المساهمات',
      account: 'إنشاء حساب',
      accountComplete: 'استكمال الحساب',
      myAccount: 'حسابي',
      menuAria: 'القائمة',
      languageLabel: 'اللغة',
      pendingBannerText:
        'تم التحقق من بريدك بنجاح. أتمم الآن تعبئة بطاقة العضو لإنشاء حسابك في chard-dz.',
      pendingBannerAction: 'استكمال إنشاء الحساب',
      footerTagline:
        'أرشيف علمي مفتوح لأصوات الحسون والطيور المغردة ومعجم النوطات والمقاطع',
    },
    library: {
      eyebrow: 'مكتبة علمية مفتوحة للصوتيات الحيوية · الجزائر وحوض المتوسط',
      h1: 'الأرشيف العلمي لتغريد الحسون والطيور المرافقة',
      lead: 'مكتبة صوتية علمية وأرشيف متخصص لتوثيق تغريد الحسون الأوراسي والمغاربي والطيور المرافقة له في بيئته الطبيعية والأسرية، يجمع بين التحليل الطيفي الدقيق ومعجم النوطات والمقاطع وسجل التحجيل والتوثيق الجزائري.',
      ctaBrowse: 'تصفح الأرشيف الصوتي',
      ctaLexicon: 'معجم النوطات والمقاطع',
      ctaIdentify: 'التعرف بالذكاء الاصطناعي',
      heroCaptionBird: 'الحسون الأوراسي المغاربي',
      heroCaptionPlace: 'الأطلس التلي، الجزائر',
      kpiApproved: 'التسجيلات المعتمدة',
      kpiSections: 'أقسام المكتبة المصنفة',
      kpiRegistry: 'سجلات التوثيق الجزائري',
      kpiPending: 'مساهمات بانتظار المراجعة',
      quickSpeciesTitle: 'التصفية السريعة حسب النوع البيولوجي',
      showAllSpecies: 'عرض جميع الأنواع',
      passerinesCountLabel: 'قائمة الطيور المغردة في الجزائر',
      recordingUnit: 'تسجيل',
      reviewPendingBtn: 'مراجعة المساهمات',
      searchPlaceholder: 'ابحث بالنوع، الرمز، أو المسجّل...',
      allSpeciesOpt: 'كل أنواع الطيور',
      allRegionsOpt: 'كل الولايات والبلدان',
      countriesGroup: 'البلدان',
      wilayasGroup: 'الولايات الجزائرية (69 ولاية)',
      allQualitiesOpt: 'كل الجودات',
      qualityA: 'جودة A (مرجعية)',
      qualityB: 'جودة B (واضحة)',
      qualityC: 'جودة C (ميدانية)',
      downloadOnly: 'للتنزيل فقط',
      resultsCount: 'نتيجة',
      loading: 'جاري تحميل التسجيلات الصوتية ومعايرة الأرشيف...',
      emptyArchiveTitle: 'المكتبة الصوتية فارغة حالياً وجاهزة لاستقبال التسجيلات الحقيقية.',
      emptyArchiveDesc:
        'يمكنك رفع ملف صوتي حقيقي جديد مع بيانات الموقع والسلالة ليظهر مباشرة في الأرشيف.',
      emptyArchiveCta: 'رفع تسجيل حقيقي جديد',
      noMatchTitle: 'لا توجد تسجيلات تطابق معايير البحث الحالية.',
      resetFilters: 'إعادة ضبط جميع المرشحات',
      sections: {
        all: {
          label: 'جميع التسجيلات',
          description: 'الأرشيف العلمي الكامل للطيور المغردة المصنفة',
        },
        goldfinch: {
          label: 'الحسون',
          description: 'جميع أنماط تغريد الحسون الأوراسي والمغاربي',
        },
        companion: {
          label: 'الطيور المرافقة',
          description: 'الخضري، التفاحي، النعار، الكناري البري',
        },
        wild: {
          label: 'التغريد الطبيعي',
          description: 'تسجيلات ميدانية مباشرة من الطبيعة والموائل البرية',
        },
        captive: {
          label: 'التغريد في الأسر',
          description: 'تسجيلات الطيور المرباة والموثقة بالتلقين والتربية',
        },
        calls: {
          label: 'النداءات',
          description: 'أصوات التنبيه والتواصل والنداء السربي',
        },
        rare: {
          label: 'التسجيلات النادرة',
          description: 'لهجات محلية ومقاطع نادرة غير شائعة',
        },
      },
    },
    recording: {
      gradePrefix: 'جودة',
      ringPrefix: 'حجل',
      originLabel: 'المنشأ',
      vocalizationLabel: 'التصنيف الصوتي',
      regionLabel: 'الموقع',
      altitudeLabel: 'الارتفاع',
      recordistLabel: 'المسجّل',
      peakFreqLabel: 'التردد السائد',
      freqRangeLabel: 'النطاق الترددي',
      licenseLabel: 'الرخصة',
      playAria: 'تشغيل',
      pauseAria: 'إيقاف مؤقت',
      inspectBtn: 'فحص الطيف',
      downloadBtn: 'تنزيل WAV',
      restrictedBtn: 'استماع فقط',
      restrictedNotice: 'التنزيل غير متاح لهذا التسجيل وفق رخصة المساهم.',
      modalAria: 'تحليل الطيف الترددي وتفاصيل التسجيل',
      closeAria: 'إغلاق',
      spectrogramHeading: 'التحليل الطيفي التفاعلي (Spectrogram)',
      durationLabel: 'المدة',
      dateLabel: 'تاريخ التسجيل',
      coordinatesLabel: 'الإحداثيات',
      sourceLabel: 'المصدر',
      notesLabel: 'ملاحظات صوتية',
      downloadWavBtn: 'تنزيل الملف الصوتي WAV',
    },
    birds: {
      navAria: 'أقسام قائمة الطيور في الجزائر',
      viewBoth: 'عرض القسمين معاً',
      viewPasserines: 'العصفوريات',
      viewNonPasserines: 'الطيور الأخرى في الجزائر',
      addPhotoBtn: 'إضافة صورة لأي نوع',
      addVideoBtn: 'إضافة فيديو',
      jumpNonPasserines: 'الانتقال إلى قسم الطيور الأخرى',
      passerinesEyebrow: 'السجل الكامل لرتبة العصفوريات (Passeriformes) في الجزائر — chard-dz',
      passerinesH2: 'قائمة الطيور المغردة في الجزائر',
      passerinesLead:
        'القائمة الكاملة للعصفوريات المسجّلة في الجزائر مرتبة وفق تسلسل الفصائل والجنس والنوع في السجل، مع معرّف DZ-PS والأسماء العلمية وحالة التسجيل ووسم الحفظ العالمي وإسناد الصور المرخصة.',
      machineNoticeTitle:
        'تنبيه تحريري: الاسم العربي المقترح والنبذة العربية ترجمة آلية مبدئية تحتاج مراجعة تحريرية.',
      machineNoticeDesc:
        'تُعرض جميع حقول التصنيف وحالة التسجيل والحفظ العالمي كما وردت في ملفات السجل دون استنتاج فئات إقامة أو هجرة أو وسم LC من الحقول الفارغة.',
      searchPlaceholder: 'ابحث بمعرّف DZ-PS، الاسم العربي، الإنجليزي، العلمي، الجنس، أو الفصيلة...',
      allFamilies: 'جميع الفصائل',
      allOccurrences: 'حالة التسجيل في الجزائر: الكل',
      resultsSummary: 'النتائج المعروضة:',
      speciesWord: 'نوعاً',
      familiesWord: 'فصيلة',
      ordersWord: 'رتب',
      resetFilters: 'إعادة ضبط المرشحات',
      noResults: 'لم يتم العثور على طيور مطابقة لعبارات البحث الحالية.',
      showAll: 'عرض جميع الفصائل والأنواع',
      orderPrefix: 'الرتبة:',
      nonPassEyebrow: 'ملحق مستقل خارج رتبة العصفوريات',
      nonPassH2: 'الطيور الأخرى في الجزائر',
      nonPassScope:
        'هذا ملحق مستقل خارج رتبة العصفوريات (Passeriformes)، مرتب حسب الرتبة ثم الفصيلة ثم النوع. لا تخلط هذه السجلات بقائمة الطيور المغردة الأساسية.',
      nonPassReuseTitle: 'بيان الصور وترخيص إعادة النشر (للمعاينة غير المنشورة فقط)',
      nonPassReuseBody:
        'التقطت الصور من المنشورات العامة عبر خيار التنزيل في فيسبوك، بناءً على إذن المستخدم لإدراجها في نسخة التطبيق غير المنشورة.',
      nonPassReuseStrict:
        'ترخيص إعادة النشر غير ظاهر في المصدر ولا يُنسب أي ترخيص مفتوح لهذه الصور.',
      nonPassSourceTitle: 'المصدر المرجعي للصور والمنشورات',
      nonPassSourceAccount: 'الحساب:',
      nonPassTotalLabel: 'الإجمالي:',
      filterByOrder: 'تصفية حسب الرتبة:',
      allOrders: 'كل الرتب',
      orderHeadingPrefix: 'رتبة',
      familyHeadingPrefix: 'فصيلة',
      noPhotoAttached: 'لا توجد صورة مرفقة في ملف البيانات',
    },
    gallery: {
      photoSingular: '1 صورة',
      photoDual: 'صورتان (2)',
      photoPlural: 'صور',
      zeroPhotos: '0 صور',
      videoUnit: 'فيديو',
      detailsBtn: 'التفاصيل',
      clickForDetails: 'اضغط للتفاصيل',
      videoLoadErr: 'تعذّر تشغيل الفيديو',
      imageLoadErr: 'تعذّر تحميل الصورة',
      noImageShort: 'لا تتوفر صورة',
      noVideoPlayback: 'تعذّر تشغيل ملف الفيديو من المصدر',
      noImageDirect: 'تعذّر تحميل ملف الصورة من المصدر',
      noLicensedPhoto: 'لا تتوفر صورة مرخصة متاحة للعرض المباشر',
      prevMediaAria: 'الوسيط السابق',
      nextMediaAria: 'الوسيط التالي',
      enrichLabel: 'إثراء معرض النوع:',
      addPhoto: 'إضافة صورة',
      addVideo: 'إضافة فيديو',
      photoStatusLabel: 'حالة الصورة:',
      noPhotoAvail: 'لا توجد صورة متاحة',
      authorLabel: 'المؤلف:',
      licenseLabel: 'الرخصة:',
      commonsPage: 'صفحة Commons',
      attributionLabel: 'الإسناد:',
      photographerLabel: 'المصوّر:',
      contributorLabel: 'المساهم:',
      originalImage: 'الصورة الأصلية',
      photoOwnerLabel: 'صاحب الصورة:',
      fbPost: 'منشور Facebook',
      fbOriginalUrl: 'رابط الصورة الأصلية',
    },
    lightbox: {
      closeAria: 'إغلاق نافذة تفاصيل الطائر',
      orderLabel: 'الرتبة',
      familyLabel: 'الفصيلة',
      genusLabel: 'الجنس',
      speciesLabel: 'الصفة النوعية',
      localDzLabel: 'الاسم المحلي الموثق:',
      iucnLabel: 'وسم الحفظ العالمي:',
      iucnUnspecified: 'غير مذكور في ملف البيانات',
      descSource: 'مصدر النبذة',
      checklistSource: 'سجل القائمة',
      recordingsCount: 'تسجيل بالأرشيف',
      speciesRecordingsBtn: 'تسجيلات النوع',
      submitAudioBtn: 'توثيق صوت',
      seriesLabel: 'السلسلة #',
      descHeading: 'الوصف',
      habitatHeading: 'البيئة والغذاء والتكاثر',
      algeriaStatusHeading: 'حالة النوع في الجزائر',
      evidenceLevelLabel: 'مستوى الإسناد:',
      iucnHeading: 'تقييم IUCN العالمي',
      sourcesHeading: 'مصادر المعلومات والروابط:',
    },
    addMedia: {
      title: 'إضافة صورة أو فيديو لنوع من الطيور',
      subtitle: 'متاح لجميع الأنواع (191 عصفورياً + 7 أنواع أخرى = 198 نوعاً)',
      closeAria: 'إغلاق نافذة الإضافة',
      tabSingle: 'إضافة مفردة (صورة / فيديو)',
      tabBulk: 'استيراد جماعي من Wikimedia Commons (198)',
      typeImage: 'إضافة صورة',
      typeVideo: 'إضافة فيديو',
      targetSpeciesLabel: 'النوع المستهدف',
      searchSpeciesPlaceholder: 'ابحث بالاسم العربي أو العلمي أو رمز DZ-PS / DZ-OTH...',
      noMatchOpt: 'لا توجد نتائج مطابقة',
      nonPassOptgroup: 'الطيور الأخرى في الجزائر (خارج العصفوريات — 7 أنواع)',
      selectedSpeciesLabel: 'النوع المختار:',
      sourceFileBtn: 'رفع ملف من الجهاز',
      sourceUrlImageBtn: 'رابط صورة مباشر (URL)',
      sourceUrlVideoBtn: 'رابط مباشر أو YouTube / Vimeo',
      pickImagePrompt: 'اختر ملف صورة (JPG, PNG, WebP, GIF — بحد أقصى 15 MB)',
      pickVideoPrompt: 'اختر ملف فيديو (MP4, WebM, MOV, OGG — بحد أقصى 45 MB)',
      changeFileBtn: 'تغيير الملف',
      chooseFileBtn: 'اختيار ملف من الجهاز',
      urlImageLabel: 'رابط الصورة المباشر (https://...) *',
      urlVideoLabel: 'رابط الفيديو المباشر (.mp4/.webm) أو رابط YouTube / Vimeo *',
      urlVideoHint:
        'يدعم روابط YouTube (watch, youtu.be, shorts, live) وVimeo وملفات الفيديو المباشرة (.mp4 / .webm / .mov).',
      authorLabel: 'اسم المصوّر أو المساهم *',
      authorPlaceholder: 'الاسم الكامل للمساهم',
      wilayaLabel: 'الولاية أو الموقع (اختياري)',
      wilayaPlaceholder: 'مثال: 15 — تيزي وزو، جرجرة',
      noteLabel: 'عنوان أو ملاحظة عن اللقطة (اختياري)',
      notePlaceholderImage: 'مثال: فرد بالغ في الموئل الطبيعي',
      notePlaceholderVideo: 'مثال: توثيق تغريد صباحي في أعالي الشريعة',
      licenseLabel: 'ترخيص العرض',
      closeBtn: 'إغلاق',
      savingBtn: 'جاري الحفظ...',
      saveImageBtn: 'حفظ وإضافة الصورة',
      saveVideoBtn: 'حفظ وإضافة الفيديو',
      bulkTitle: 'أداة الاستيراد الشامل من Wikimedia Commons (198 نوعاً)',
      bulkStartBtn: 'بدء الاستيراد الشامل (198 نوعاً)',
      bulkRetryErrors: 'إعادة محاولة الأخطاء',
      bulkRetryShortfall: 'إعادة فحص الأنواع الناقصة',
      bulkCancelBtn: 'إيقاف الاستيراد',
      bulkRunning: 'جاري الاستيراد من Wikimedia Commons (مع احترام حدود الطلبات)...',
      bulkDone: 'اكتمل الاستيراد الشامل',
      bulkCancelled: 'تم إيقاف الاستيراد الشامل مؤقتاً',
      bulkError: 'توقف الاستيراد بسبب خطأ',
      bulkCurrentSpecies: 'النوع الحالي:',
      bulkImageWord: 'الصورة',
      bulkAddedCount: 'الصور المضافة (نجاح)',
      bulkFullCount: 'أنواع مكتملة (5/5)',
      bulkShortfallCount: 'أنواع بنقص (< 5)',
      bulkErrorCount: 'أخطاء',
      bulkSkippedDup: 'التكرارات المستبعدة أثناء الفحص:',
      bulkDetailsTitle: 'تفاصيل نتائج الأنواع',
      bulkFilterAll: 'الكل',
      bulkFilterFull: 'مكتملة',
      bulkFilterShortfall: 'نقص',
      bulkFilterError: 'أخطاء',
      bulkNoRows: 'لا توجد نتائج في هذه الفئة.',
      bulkStatusFull: 'مكتمل',
      bulkStatusShortfall: 'نقص',
      bulkStatusError: 'خطأ',
    },
    encyclopedia: {
      sectionTag: 'موسوعة الطيور',
      dossierNo: 'الملف المرجعي الكامل رقم 01',
      browseOthers: 'تصفح بقية أنواع القائمة (198 نوعاً)',
      algeriaLocalNameLabel: 'في الجزائر:',
      subspeciesLabel: 'السلالة الجزائرية',
      iucnLabel: 'التقييم العالمي IUCN',
      mediaSummaryLabel: 'التسجيلات والسجل',
      approvedRecs: 'تسجيلاً صوتياً معتمداً',
      registryEntries: 'سجل توثيق جزائري',
      visualMedia: 'وسائط مرئية',
      addGoldfinchPhoto: 'إضافة صورة للحسون',
      addVideo: 'إضافة فيديو',
      uploadAudio: 'رفع تسجيل صوتي جديد',
      chapters: [
        { id: 'encyc-taxonomy', label: '01. الهوية والتصنيف' },
        { id: 'encyc-morphology', label: '02. الشكل والقياسات' },
        { id: 'encyc-sex-age', label: '03. الذكر والأنثى واليافع' },
        { id: 'encyc-subspecies', label: '04. السلالات الجغرافية' },
        { id: 'encyc-map', label: '05. خريطة التوزيع بالجزائر' },
        { id: 'encyc-ecology', label: '06. الموئل والغذاء' },
        { id: 'encyc-breeding', label: '07. التكاثر ودورة الحياة' },
        { id: 'encyc-bioacoustics', label: '08. التغريد والصوتيات' },
        { id: 'encyc-conservation', label: '09. الحماية والمراجع' },
      ],
      ch1Tag: '01. الهوية العلمية والتصنيف',
      ch1Title: 'الموقع التصنيفي والتسمية الموحدة',
      ch2Tag: '02. التشريح الخارجي والقياسات الحيوية',
      ch2Title: 'تشخيص الريش، المنقار، والأبعاد الجسمية',
      ch3Tag: '03. التمييز الجنسي والعمري',
      ch3Title: 'الفرق الدقيق بين الذكر والأنثى والطائر اليافع',
      ch4Tag: '04. الجغرافيا الحيوية والتنوع تحت النوعي',
      ch4Title: 'السلالات الجغرافية للحسون الأوراسي (Carduelis carduelis)',
      subFilterAll: 'جميع السلالات',
      subFilterCarduelis: 'مجموعة carduelis الغربية',
      subFilterCaniceps: 'مجموعة caniceps الشرقية',
      ch5Tag: '05. التوزيع الميداني في الجزائر (69 ولاية)',
      ch5Title: 'خريطة كثافة الحسون والطيور المرافقة من السجل الجزائري',
      ch6Tag: '06. البيئة والنظام الغذائي',
      ch6Title: 'الموائل الجزائرية والسلوك الغذائي',
      ch7Tag: '07. البيولوجيا التكاثرية',
      ch7Title: 'مراحل التكاثر، العش، والحضانة',
      ch8Tag: '08. الصوتيات الحيوية وبنية التغريد',
      ch8Title: 'تشريح الجملة التغريدية للحسون المغاربي',
      ch8LiveTitle: 'الاستماع والتحليل الطيفي لتسجيلات الحسون الأوروبي',
      ch8LiveHint: 'تشغيل مباشر وتحليل طيفي تفاعلي من مكتبة chard-dz',
      ch8EmptyRecs: 'لا توجد تسجيلات معتمدة للحسون حالياً.',
      ch9Tag: '09. الحماية القانونية والتوثيق والمراجع',
      ch9Title: 'الوضع القانوني في الجزائر، السجل الميداني، والمصادر العلمية',
      legalHeading: 'التوازن بين التقييم العالمي (LC) والضغط المحلي في الجزائر',
      registryHeading: 'سجلات التوثيق والتحجيل الميداني للحسون',
      openFullRegistry: 'عرض السجل الجزائري الكامل',
      refsHeading: 'المصادر وقواعد البيانات العلمية المرجعية',
      visitBtn: 'زيارة',
      openLexiconLink: 'فتح معجم النوطات والمقاطع التفاعلي',
    },
    map: {
      title: 'خريطة التوزيع الجغرافي في الولايات الجزائرية',
      subtitle: 'تُحسب الكثافة ديناميكياً من السجل الجزائري الموثق والتسجيلات الصوتية المعتمدة',
      extentNorth: 'شمال الجزائر والأطلس التلي',
      extentFull: 'الخريطة الوطنية الكاملة (69 ولاية)',
      layerAll: 'الكل (الحسون + المرافقة)',
      layerGoldfinch: 'الحسون فقط',
      layerCompanion: 'الطيور المرافقة',
      sourceCombined: 'السجل + المكتبة',
      sourceRegistry: 'السجل الجزائري',
      sourceRecordings: 'المكتبة الصوتية',
      totalDocumented: 'إجمالي التوثيق',
      goldfinchCount: 'سجلات الحسون',
      companionCount: 'الطيور المرافقة',
      activeWilayas: 'الولايات النشطة',
      legendTitle: 'دليل الرموز والكثافة',
      legendGoldfinchDominant: 'سيادة الحسون في الولاية',
      legendBalanced: 'تواجد مشترك / مرافقة',
      legendGpsPoint: 'نقطة رصد GPS دقيقة',
      selectedWilayaTitle: 'بطاقة الولاية المحددة',
      noWilayaData: 'لا توجد سجلات موثقة لهذه الولاية ضمن المرشحات الحالية.',
      elevationRange: 'نطاق الارتفاع:',
      speciesBreakdown: 'توزيع الأنواع:',
      registryInWilaya: 'سجلات التوثيق:',
      recordingsInWilaya: 'التسجيلات الصوتية:',
      openRegistryBtn: 'فتح السجل الجزائري',
      wilayaRankingTitle: 'ترتيب الولايات حسب كثافة التوثيق',
    },
    lexicon: {
      h2: 'معجم نوطات ومقاطع تغريد الحسون',
      lead: 'مرجع صوتي مصنّف لنوطات ومقاطع تغريد الحسون الأوراسي والمغاربي مع الاستماع الفوري والتحليل الطيفي وتركيب المقاطع المركّبة.',
      addEntryBtn: 'إضافة نوطة للمعجم',
      cancelBtn: 'إلغاء',
      searchPlaceholder: 'ابحث باسم النوطة، الرمز الصوتي، أو المنطقة...',
      allRegisters: 'كل طبقات الحلق',
      allTechniques: 'كل تقنيات الأداء',
      allPositions: 'كل المواضع في الجملة',
      allStructures: 'كل البُنى الصوتية',
      resultsCount: 'نوطة مطابقة',
      seqBuilderTitle: 'مؤلّف السلسلة التغريدية التفاعلي',
      seqBuilderHint: 'ركّب تتابعاً من النوطات واستمع إليه أو نزّله بصيغة WAV',
      seqEmpty: 'اضغط على «أضف للسلسلة» في أي بطاقة نوطة لبناء جملة تغريدية.',
      seqPlayBtn: 'تشغيل السلسلة',
      seqStopBtn: 'إيقاف',
      seqClearBtn: 'مسح السلسلة',
      seqDownloadBtn: 'تنزيل السلسلة WAV',
      addToSeqBtn: 'أضف للسلسلة',
      formTitle: 'توثيق نوطة أو مقطع جديد في المعجم',
      saveEntryBtn: 'حفظ النوطة في المعجم',
    },
    identify: {
      h2: 'التعرف على الطيور بالذكاء الاصطناعي',
      lead: 'ارفع تسجيلاً مجهولاً لاستخراج الطيف الترددي والخصائص الصوتية، ثم تحليل احتمالات النوع باستخدام نموذج صوتيات متخصص في الحسون الأوراسي (المقنين) والطيور المرافقة له.',
      step1Title: '1. إدخال التسجيل الصوتي المجهول',
      step1Hint: 'يدعم ملفات WAV و MP3 و OGG و M4A مع استخراج فوري للطيف الترددي',
      uploadTitle: 'اختر ملفاً صوتياً من جهازك',
      uploadHint: 'أو اسحب التسجيل الصوتي لبدء الفحص الطيفي',
      orTrySample: 'أو جرّب عينة اختبار صوتية:',
      analyzeBtn: 'تحليل والتعرّف بالذكاء الاصطناعي',
      analyzingBtn: 'جاري التحليل الطيفي والتعرف...',
      resultsTitle: '2. نتيجة التحليل والتصنيف الصوتي',
      emptyResultTitle: 'في انتظار تحليل تسجيل صوتي',
      emptyResultDesc: 'ارفع ملفاً صوتياً أو اختر عينة اختبار ثم اضغط على زر التحليل.',
      confidenceLabel: 'نسبة الثقة',
      candidatesTitle: 'الأنواع المرشحة',
      goldfinchInsightsTitle: 'تحليل خصائص الحسون المغاربي',
      matchedRefsTitle: 'تسجيلات مرجعية مقترحة في الأرشيف',
    },
    registry: {
      h2: 'السجل الجزائري للتوثيق والتحجيل الميداني',
      lead: 'قاعدة بيانات مرجعية لتوثيق سلالات الحسون والطيور المغردة في الولايات الجزائرية، أرقام الحجول، والملاحظات الميدانية المستمرة.',
      addBtn: 'إضافة سجل جديد',
      cancelBtn: 'إلغاء',
      searchPlaceholder: 'ابحث برقم السجل، الحجل، اسم السلالة، المربي، أو الولاية...',
      allWilayas: 'كل الولايات',
      allOrigins: 'كل فئات المنشأ',
      resultsCount: 'سجل',
      emptyMsg: 'لا توجد سجلات تطابق معايير البحث الحالية.',
      formTitle: 'تسجيل طائر أو سلالة جديدة في السجل الجزائري',
      saveBtn: 'حفظ السجل',
      observationsTitle: 'سجل المتابعة والملاحظات الميدانية',
      addObsBtn: 'إضافة ملاحظة',
      linkedCodesTitle: 'تسجيلات صوتية مرتبطة:',
    },
    submit: {
      h2: 'رفع وتوثيق تسجيل صوتي جديد',
      lead: 'أرسل تسجيلاً صوتياً ميدانياً أو أسرياً مع بيانات الموقع، النوع، والرخصة ليُفحص طيفياً ويُدرج في قائمة مراجعة الأرشيف.',
      speciesLabel: 'النوع البيولوجي *',
      sectionLabel: 'تصنيف القسم في المكتبة',
      vocalizationLabel: 'نوع التصويت الصوتي',
      originLabel: 'منشأ الطائر',
      countryLabel: 'البلد',
      wilayaLabel: 'الولاية / المنطقة *',
      titleLabel: 'عنوان التسجيل بالعربية *',
      recordistLabel: 'اسم المسجّل / المساهم *',
      sourceLabel: 'المصدر أو الجمعية',
      licenseLabel: 'رخصة النشر والاستخدام',
      ringLabel: 'رقم الحجل (اختياري)',
      altitudeLabel: 'الارتفاع عن سطح البحر (متر)',
      notesLabel: 'ملاحظات صوتية وبيئية',
      audioSectionTitle: 'الملف الصوتي أو التسجيل المباشر',
      uploadFileBtn: 'رفع ملف صوتي (WAV / MP3 / OGG)',
      recordMicStart: 'تسجيل مباشر من الميكروفون',
      recordMicStop: 'إيقاف التسجيل',
      submitBtn: 'إرسال التسجيل للمراجعة',
      submittingBtn: 'جاري الحفظ والإرسال...',
      successTitle: 'تم إرسال التسجيل بنجاح إلى قائمة المراجعة',
    },
    review: {
      h2: 'مراجعة المساهمات الصوتية',
      lead: 'فحص جودة التسجيلات المرسلة من الأعضاء، التحقق من الطيف الترددي والنوع المصنف، واعتمادها للنشر في الأرشيف العام.',
      emptyTitle: 'لا توجد تسجيلات معلّقة في قائمة المراجعة حالياً.',
      emptyDesc:
        'جميع مساهمات الأعضاء تمت مراجعتها أو يمكنك رفع تسجيل جديد لاختبار دورة الاعتماد.',
      approveBtn: 'اعتماد ونشر',
      rejectBtn: 'رفض المساهمة',
      gradeLabel: 'درجة الجودة المعتمدة',
      notesPlaceholder: 'ملاحظة المراجع الصوتي (اختياري)...',
    },
    account: {
      h2: 'حساب العضو والمساهمات',
      lead: 'إدارة بطاقة العضو في أرشيف chard-dz وتتبع تسجيلاتك وسجلاتك وإضافاتك في المعجم.',
      signInGoogle: 'تسجيل الدخول عبر Google',
      signOut: 'تسجيل الخروج',
      editProfile: 'تعديل بطاقة العضو',
      saveProfile: 'حفظ التعديلات',
      createProfile: 'إنشاء حساب العضو',
      displayNameLabel: 'الاسم الكامل أو اللقب العلمي *',
      wilayaLabel: 'الولاية *',
      specialtyLabel: 'التخصص *',
      associationLabel: 'الجمعية أو النادي (اختياري)',
      ringCodeLabel: 'رمز حلقة المربي (اختياري)',
      bioLabel: 'نبذة عن الاهتمامات الصوتية والميدانية',
      myRecordingsTitle: 'تسجيلاتي الصوتية',
      myRegistryTitle: 'سجلاتي في السجل الجزائري',
      myLexiconTitle: 'مساهماتي في معجم التغاريد',
      submitRecBtn: 'رفع تسجيل صوتي',
      openRegistryBtn: 'السجل الجزائري',
    },
    errorBoundary: {
      title: 'تنبيه في عرض الواجهة',
      defaultMsg: 'تعذر عرض هذه الصفحة مؤقتاً. يرجى إعادة المحاولة.',
      permissionMsg: 'صلاحيات الوصول غير كافية لإتمام هذه العملية.',
      retryBtn: 'إعادة المحاولة',
    },
  },

  fr: {
    meta: {
      title: 'chard-dz — Archive bioacoustique scientifique & lexique du chardonneret',
      description:
        'Plateforme chard-dz : médiathèque bioacoustique ouverte, lexique du chant du chardonneret et espèces compagnes, spectrogrammes, identification IA et registre algérien.',
    },
    nav: {
      library: 'Sonothèque',
      birds: 'Liste des oiseaux',
      encyclopedia: 'Encyclopédie',
      lexicon: 'Lexique des chants',
      identify: 'Identification IA',
      registry: 'Registre algérien',
      submit: 'Soumettre un son',
      submitShort: 'Ajouter un son',
      review: 'Modération',
      account: 'Créer un compte',
      accountComplete: 'Finaliser le profil',
      myAccount: 'Mon compte',
      menuAria: 'Menu',
      languageLabel: 'Langue',
      pendingBannerText:
        'Votre e-mail est vérifié. Complétez votre fiche membre pour activer votre compte chard-dz.',
      pendingBannerAction: 'Compléter le profil',
      footerTagline:
        'Archive bioacoustique scientifique dédiée au chardonneret et aux passereaux',
    },
    library: {
      eyebrow: 'Médiathèque scientifique ouverte de bioacoustique · Algérie & Méditerranée',
      h1: 'Archive scientifique des chants du Chardonneret et oiseaux compagnons',
      lead: 'Sonothèque scientifique et archive dédiée à la documentation du chant du Chardonneret élégant (C. c. parva) et des espèces compagnes en milieu naturel et en captivité, réunissant spectrogrammes, lexique des notes et registre algérien.',
      ctaBrowse: 'Parcourir la sonothèque',
      ctaLexicon: 'Lexique des notes',
      ctaIdentify: 'Identification par IA',
      heroCaptionBird: 'Chardonneret élégant maghrébin',
      heroCaptionPlace: 'Atlas tellien, Algérie',
      kpiApproved: 'Enregistrements validés',
      kpiSections: 'Sections classifiées',
      kpiRegistry: 'Entrées au registre DZ',
      kpiPending: 'En attente de revue',
      quickSpeciesTitle: 'Filtrage rapide par espèce biologique',
      showAllSpecies: 'Afficher toutes les espèces',
      passerinesCountLabel: 'Catalogue des passereaux d’Algérie',
      recordingUnit: 'enreg.',
      reviewPendingBtn: 'File de modération',
      searchPlaceholder: 'Rechercher par espèce, code, ou preneur de son...',
      allSpeciesOpt: 'Toutes les espèces',
      allRegionsOpt: 'Toutes les wilayas et pays',
      countriesGroup: 'Pays',
      wilayasGroup: 'Wilayas d’Algérie (69)',
      allQualitiesOpt: 'Toutes qualités',
      qualityA: 'Qualité A (Référence)',
      qualityB: 'Qualité B (Claire)',
      qualityC: 'Qualité C (Terrain)',
      downloadOnly: 'Téléchargeables uniquement',
      resultsCount: 'résultat(s)',
      loading: 'Chargement des enregistrements et étalonnage de l’archive...',
      emptyArchiveTitle:
        'La sonothèque est actuellement vide et prête à accueillir de véritables enregistrements.',
      emptyArchiveDesc:
        'Vous pouvez déposer un fichier audio réel avec le lieu et la lignée pour l’afficher dans l’archive.',
      emptyArchiveCta: 'Déposer un enregistrement',
      noMatchTitle: 'Aucun enregistrement ne correspond aux critères actuels.',
      resetFilters: 'Réinitialiser tous les filtres',
      sections: {
        all: {
          label: 'Tous les enregistrements',
          description: 'Archive scientifique complète des oiseaux chanteurs classés',
        },
        goldfinch: {
          label: 'Chardonneret',
          description: 'Tous les répertoires vocaux du Chardonneret eurasien et maghrébin',
        },
        companion: {
          label: 'Espèces compagnes',
          description: 'Verdier d’Europe, Linotte mélodieuse, Serin cini, Canari sauvage',
        },
        wild: {
          label: 'Chant sauvage',
          description: 'Enregistrements de terrain en milieu naturel et sauvage',
        },
        captive: {
          label: 'Chant en captivité',
          description: 'Oiseaux nés en élevage et documentés pour l’écolage',
        },
        calls: {
          label: 'Cris',
          description: 'Cris d’alarme, de contact et d’appel en volée',
        },
        rare: {
          label: 'Chants rares',
          description: 'Dialectes régionaux et séquences acoustiques rares',
        },
      },
    },
    recording: {
      gradePrefix: 'Qualité',
      ringPrefix: 'Bague',
      originLabel: 'Origine',
      vocalizationLabel: 'Type vocal',
      regionLabel: 'Lieu',
      altitudeLabel: 'Altitude',
      recordistLabel: 'Preneur de son',
      peakFreqLabel: 'Fréq. dominante',
      freqRangeLabel: 'Bande passante',
      licenseLabel: 'Licence',
      playAria: 'Lire',
      pauseAria: 'Pause',
      inspectBtn: 'Spectrogramme',
      downloadBtn: 'Télécharger WAV',
      restrictedBtn: 'Écoute seule',
      restrictedNotice: 'Téléchargement désactivé selon la licence du contributeur.',
      modalAria: 'Analyse spectrale et détails de l’enregistrement',
      closeAria: 'Fermer',
      spectrogramHeading: 'Spectrogramme interactif',
      durationLabel: 'Durée',
      dateLabel: 'Date',
      coordinatesLabel: 'Coordonnées',
      sourceLabel: 'Source',
      notesLabel: 'Notes acoustiques',
      downloadWavBtn: 'Télécharger l’audio WAV',
    },
    birds: {
      navAria: 'Sections du catalogue des oiseaux d’Algérie',
      viewBoth: 'Afficher les deux sections',
      viewPasserines: 'Passereaux',
      viewNonPasserines: 'Autres oiseaux d’Algérie',
      addPhotoBtn: 'Ajouter une photo',
      addVideoBtn: 'Ajouter une vidéo',
      jumpNonPasserines: 'Aller aux autres oiseaux',
      passerinesEyebrow: 'Registre complet des Passériformes en Algérie — chard-dz',
      passerinesH2: 'Liste des oiseaux chanteurs d’Algérie',
      passerinesLead:
        'Catalogue complet des passereaux recensés en Algérie classés par famille, genre et espèce avec identifiant DZ-PS, statut d’occurrence, code UICN et crédits photo sous licence.',
      machineNoticeTitle:
        'Note éditoriale : les noms communs et descriptions arabes proviennent d’une traduction automatique préliminaire.',
      machineNoticeDesc:
        'Les champs taxonomiques, le statut en Algérie et l’évaluation UICN sont affichés tels que fournis dans les fichiers sources sans extrapolation.',
      searchPlaceholder: 'Rechercher par code DZ-PS, nom scientifique, anglais ou famille...',
      allFamilies: 'Toutes les familles',
      allOccurrences: 'Statut en Algérie : Tous',
      resultsSummary: 'Affichés :',
      speciesWord: 'espèces',
      familiesWord: 'familles',
      ordersWord: 'ordres',
      resetFilters: 'Réinitialiser les filtres',
      noResults: 'Aucun oiseau ne correspond à votre recherche.',
      showAll: 'Afficher toutes les familles',
      orderPrefix: 'Ordre :',
      nonPassEyebrow: 'Annexe indépendante hors Passériformes',
      nonPassH2: 'Autres oiseaux en Algérie',
      nonPassScope:
        'Annexe indépendante hors ordre des Passériformes, classée par ordre, famille et espèce. Ces fiches restent séparées de la liste principale des passereaux.',
      nonPassReuseTitle: 'Crédits photo & réutilisation (prévisualisation non publiée)',
      nonPassReuseBody:
        'Images issues de publications publiques Facebook avec autorisation d’intégration dans la version de prévisualisation.',
      nonPassReuseStrict:
        'Aucune licence libre explicite ne figure à la source ; aucune licence ouverte n’est attribuée.',
      nonPassSourceTitle: 'Source de référence des observations',
      nonPassSourceAccount: 'Page :',
      nonPassTotalLabel: 'Total :',
      filterByOrder: 'Filtrer par ordre :',
      allOrders: 'Tous les ordres',
      orderHeadingPrefix: 'Ordre',
      familyHeadingPrefix: 'Famille',
      noPhotoAttached: 'Aucune photo jointe dans le fichier source',
    },
    gallery: {
      photoSingular: '1 photo',
      photoDual: '2 photos',
      photoPlural: 'photos',
      zeroPhotos: '0 photo',
      videoUnit: 'vidéo',
      detailsBtn: 'Détails',
      clickForDetails: 'Voir les détails',
      videoLoadErr: 'Lecture vidéo impossible',
      imageLoadErr: 'Chargement image impossible',
      noImageShort: 'Aucune photo',
      noVideoPlayback: 'Impossible de lire la vidéo depuis la source',
      noImageDirect: 'Impossible de charger l’image depuis la source',
      noLicensedPhoto: 'Aucune image sous licence disponible pour affichage direct',
      prevMediaAria: 'Média précédent',
      nextMediaAria: 'Média suivant',
      enrichLabel: 'Enrichir la galerie :',
      addPhoto: 'Ajouter une photo',
      addVideo: 'Ajouter une vidéo',
      photoStatusLabel: 'Statut photo :',
      noPhotoAvail: 'Aucune image disponible',
      authorLabel: 'Auteur :',
      licenseLabel: 'Licence :',
      commonsPage: 'Page Commons',
      attributionLabel: 'Attribution :',
      photographerLabel: 'Photographe :',
      contributorLabel: 'Contributeur :',
      originalImage: 'Fichier original',
      photoOwnerLabel: 'Crédit photo :',
      fbPost: 'Publication Facebook',
      fbOriginalUrl: 'Lien photo original',
    },
    lightbox: {
      closeAria: 'Fermer la fiche de l’espèce',
      orderLabel: 'Ordre',
      familyLabel: 'Famille',
      genusLabel: 'Genre',
      speciesLabel: 'Épithète',
      localDzLabel: 'Nom vernaculaire DZ :',
      iucnLabel: 'Statut UICN :',
      iucnUnspecified: 'Non précisé dans les données',
      descSource: 'Source de la fiche',
      checklistSource: 'Liste de référence',
      recordingsCount: 'enreg. dans l’archive',
      speciesRecordingsBtn: 'Sons de l’espèce',
      submitAudioBtn: 'Ajouter un son',
      seriesLabel: 'Série #',
      descHeading: 'Description',
      habitatHeading: 'Habitat, alimentation et reproduction',
      algeriaStatusHeading: 'Statut en Algérie',
      evidenceLevelLabel: 'Niveau de preuve :',
      iucnHeading: 'Évaluation mondiale UICN',
      sourcesHeading: 'Sources et liens :',
    },
    addMedia: {
      title: 'Ajouter une photo ou vidéo d’oiseau',
      subtitle: 'Disponible pour les 198 espèces (191 passereaux + 7 autres)',
      closeAria: 'Fermer la fenêtre d’ajout',
      tabSingle: 'Ajout unitaire (Photo / Vidéo)',
      tabBulk: 'Import massif Wikimedia Commons (198)',
      typeImage: 'Ajouter une photo',
      typeVideo: 'Ajouter une vidéo',
      targetSpeciesLabel: 'Espèce ciblée',
      searchSpeciesPlaceholder: 'Rechercher par nom scientifique, code DZ-PS / DZ-OTH...',
      noMatchOpt: 'Aucun résultat',
      nonPassOptgroup: 'Autres oiseaux d’Algérie (hors Passériformes — 7)',
      selectedSpeciesLabel: 'Espèce sélectionnée :',
      sourceFileBtn: 'Téléverser depuis l’appareil',
      sourceUrlImageBtn: 'Lien image direct (URL)',
      sourceUrlVideoBtn: 'Lien direct ou YouTube / Vimeo',
      pickImagePrompt: 'Choisir une image (JPG, PNG, WebP, GIF — max 15 Mo)',
      pickVideoPrompt: 'Choisir une vidéo (MP4, WebM, MOV, OGG — max 45 Mo)',
      changeFileBtn: 'Changer de fichier',
      chooseFileBtn: 'Sélectionner un fichier',
      urlImageLabel: 'URL directe de l’image (https://...) *',
      urlVideoLabel: 'URL directe (.mp4/.webm) ou lien YouTube / Vimeo *',
      urlVideoHint:
        'Prend en charge YouTube (watch, youtu.be, shorts, live), Vimeo et les vidéos directes (.mp4 / .webm / .mov).',
      authorLabel: 'Auteur ou photographe *',
      authorPlaceholder: 'Nom complet du contributeur',
      wilayaLabel: 'Wilaya ou lieu (optionnel)',
      wilayaPlaceholder: 'Ex : 15 — Tizi Ouzou, Djurdjura',
      noteLabel: 'Titre ou note de terrain (optionnel)',
      notePlaceholderImage: 'Ex : Individu adulte en habitat naturel',
      notePlaceholderVideo: 'Ex : Chant matinal sur les hauteurs de Chréa',
      licenseLabel: 'Licence d’affichage',
      closeBtn: 'Fermer',
      savingBtn: 'Enregistrement...',
      saveImageBtn: 'Enregistrer et ajouter la photo',
      saveVideoBtn: 'Enregistrer et ajouter la vidéo',
      bulkTitle: 'Outil d’import massif depuis Wikimedia Commons (198 espèces)',
      bulkStartBtn: 'Démarrer l’import complet (198 espèces)',
      bulkRetryErrors: 'Réessayer les erreurs',
      bulkRetryShortfall: 'Vérifier les espèces incomplètes',
      bulkCancelBtn: 'Arrêter l’import',
      bulkRunning: 'Import depuis Wikimedia Commons en cours...',
      bulkDone: 'Import complet terminé',
      bulkCancelled: 'Import interrompu',
      bulkError: 'Import arrêté suite à une erreur',
      bulkCurrentSpecies: 'Espèce en cours :',
      bulkImageWord: 'Image',
      bulkAddedCount: 'Photos ajoutées',
      bulkFullCount: 'Espèces complètes (5/5)',
      bulkShortfallCount: 'Incomplètes (< 5)',
      bulkErrorCount: 'Erreurs',
      bulkSkippedDup: 'Doublons écartés :',
      bulkDetailsTitle: 'Détails par espèce',
      bulkFilterAll: 'Toutes',
      bulkFilterFull: 'Complètes',
      bulkFilterShortfall: 'Manque',
      bulkFilterError: 'Erreurs',
      bulkNoRows: 'Aucune entrée dans cette catégorie.',
      bulkStatusFull: 'Complet',
      bulkStatusShortfall: 'Manque',
      bulkStatusError: 'Erreur',
    },
    encyclopedia: {
      sectionTag: 'Encyclopédie aviaire',
      dossierNo: 'Monographie de référence N° 01',
      browseOthers: 'Parcourir les 198 espèces du catalogue',
      algeriaLocalNameLabel: 'En Algérie :',
      subspeciesLabel: 'Sous-espèce algérienne',
      iucnLabel: 'Statut UICN mondial',
      mediaSummaryLabel: 'Sons & registre',
      approvedRecs: 'enregistrements audio validés',
      registryEntries: 'fiches au registre algérien',
      visualMedia: 'médias visuels',
      addGoldfinchPhoto: 'Ajouter photo du Chardonneret',
      addVideo: 'Ajouter une vidéo',
      uploadAudio: 'Déposer un enregistrement audio',
      chapters: [
        { id: 'encyc-taxonomy', label: '01. Identité & Taxonomie' },
        { id: 'encyc-morphology', label: '02. Morphologie & Biométrie' },
        { id: 'encyc-sex-age', label: '03. Mâle, Femelle & Juvénile' },
        { id: 'encyc-subspecies', label: '04. Sous-espèces' },
        { id: 'encyc-map', label: '05. Carte de répartition DZ' },
        { id: 'encyc-ecology', label: '06. Habitat & Régime' },
        { id: 'encyc-breeding', label: '07. Reproduction & Cycle' },
        { id: 'encyc-bioacoustics', label: '08. Chant & Bioacoustique' },
        { id: 'encyc-conservation', label: '09. Protection & Références' },
      ],
      ch1Tag: '01. Identité scientifique & taxonomie',
      ch1Title: 'Position taxonomique et nomenclature unifiée',
      ch2Tag: '02. Anatomie externe & biométrie',
      ch2Title: 'Plumage diagnostique, bec et mensurations',
      ch3Tag: '03. Dimorphisme sexuel et âge',
      ch3Title: 'Distinction entre mâle adulte, femelle et juvénile',
      ch4Tag: '04. Biogéographie & diversité subspécifique',
      ch4Title: 'Sous-espèces du Chardonneret élégant (Carduelis carduelis)',
      subFilterAll: 'Toutes les sous-espèces',
      subFilterCarduelis: 'Groupe occidental carduelis',
      subFilterCaniceps: 'Groupe oriental caniceps',
      ch5Tag: '05. Répartition en Algérie (69 wilayas)',
      ch5Title: 'Carte de densité du Chardonneret et espèces compagnes',
      ch6Tag: '06. Écologie & alimentation',
      ch6Title: 'Habitats algériens et régime alimentaire',
      ch7Tag: '07. Biologie de la reproduction',
      ch7Title: 'Phases de nidification, ponte et élevage',
      ch8Tag: '08. Bioacoustique & structure du chant',
      ch8Title: 'Anatomie de la phrase chantée maghrébine',
      ch8LiveTitle: 'Écoute et spectrogrammes du Chardonneret',
      ch8LiveHint: 'Lecture directe et analyse spectrale depuis chard-dz',
      ch8EmptyRecs: 'Aucun enregistrement validé disponible pour le moment.',
      ch9Tag: '09. Protection légale, registre & bibliographie',
      ch9Title: 'Statut en Algérie, registre de terrain et sources scientifiques',
      legalHeading: 'Équilibre entre statut mondial (LC) et pression locale en Algérie',
      registryHeading: 'Fiches de baguage et suivi du Chardonneret',
      openFullRegistry: 'Voir le registre algérien complet',
      refsHeading: 'Bases de données et références scientifiques',
      visitBtn: 'Consulter',
      openLexiconLink: 'Ouvrir le lexique interactif des notes',
    },
    map: {
      title: 'Carte de répartition par wilaya d’Algérie',
      subtitle: 'Densité calculée dynamiquement depuis le registre algérien et la sonothèque',
      extentNorth: 'Nord & Atlas tellien',
      extentFull: 'Carte nationale (69 wilayas)',
      layerAll: 'Toutes espèces',
      layerGoldfinch: 'Chardonneret seul',
      layerCompanion: 'Espèces compagnes',
      sourceCombined: 'Registre + Sonothèque',
      sourceRegistry: 'Registre DZ',
      sourceRecordings: 'Sonothèque',
      totalDocumented: 'Total documenté',
      goldfinchCount: 'Chardonneret',
      companionCount: 'Compagnes',
      activeWilayas: 'Wilayas actives',
      legendTitle: 'Légende et densité',
      legendGoldfinchDominant: 'Dominance Chardonneret',
      legendBalanced: 'Présence mixte / compagnes',
      legendGpsPoint: 'Point GPS précis',
      selectedWilayaTitle: 'Fiche de la wilaya sélectionnée',
      noWilayaData: 'Aucune donnée documentée pour cette wilaya avec les filtres actifs.',
      elevationRange: 'Altitude :',
      speciesBreakdown: 'Répartition par espèce :',
      registryInWilaya: 'Fiches du registre :',
      recordingsInWilaya: 'Enregistrements audio :',
      openRegistryBtn: 'Ouvrir le registre',
      wilayaRankingTitle: 'Classement des wilayas par densité',
    },
    lexicon: {
      h2: 'Lexique des notes et tours du Chardonneret',
      lead: 'Répertoire acoustique classifié des notes et phrases du chardonneret avec écoute instantanée, spectrogramme et séquenceur interactif.',
      addEntryBtn: 'Ajouter une note',
      cancelBtn: 'Annuler',
      searchPlaceholder: 'Rechercher par nom, notation phonétique ou région...',
      allRegisters: 'Tous registres',
      allTechniques: 'Toutes techniques',
      allPositions: 'Toutes positions',
      allStructures: 'Toutes structures',
      resultsCount: 'notes correspondantes',
      seqBuilderTitle: 'Compositeur de séquence vocale',
      seqBuilderHint: 'Assemblez une suite de notes, écoutez-la ou exportez-la en WAV',
      seqEmpty: 'Cliquez sur « Ajouter à la séquence » sur une fiche pour composer.',
      seqPlayBtn: 'Lire la séquence',
      seqStopBtn: 'Arrêter',
      seqClearBtn: 'Vider',
      seqDownloadBtn: 'Télécharger WAV',
      addToSeqBtn: 'Ajouter à la séquence',
      formTitle: 'Documenter une nouvelle note au lexique',
      saveEntryBtn: 'Enregistrer dans le lexique',
    },
    identify: {
      h2: 'Identification aviaire par intelligence artificielle',
      lead: 'Importez un enregistrement inconnu pour extraire son spectrogramme et analyser les probabilités d’espèce avec un modèle spécialisé dans le Chardonneret et ses espèces compagnes.',
      step1Title: '1. Importation de l’audio inconnu',
      step1Hint: 'Prend en charge WAV, MP3, OGG et M4A avec spectrogramme instantané',
      uploadTitle: 'Sélectionner un fichier audio',
      uploadHint: 'Ou glisser un enregistrement pour lancer l’analyse spectrale',
      orTrySample: 'Ou tester avec un échantillon aveugle :',
      analyzeBtn: 'Analyser et identifier par IA',
      analyzingBtn: 'Analyse spectrale en cours...',
      resultsTitle: '2. Résultat de l’analyse acoustique',
      emptyResultTitle: 'En attente d’un enregistrement à analyser',
      emptyResultDesc: 'Importez un fichier ou choisissez un échantillon puis lancez l’analyse.',
      confidenceLabel: 'Indice de confiance',
      candidatesTitle: 'Espèces candidates',
      goldfinchInsightsTitle: 'Analyse spécifique Chardonneret maghrébin',
      matchedRefsTitle: 'Références suggérées dans l’archive',
    },
    registry: {
      h2: 'Registre algérien de documentation et baguage',
      lead: 'Base de référence des lignées de chardonnerets et passereaux en Algérie, numéros de bague et observations de terrain.',
      addBtn: 'Nouvelle entrée',
      cancelBtn: 'Annuler',
      searchPlaceholder: 'Rechercher par ID, bague, lignée, éleveur ou wilaya...',
      allWilayas: 'Toutes les wilayas',
      allOrigins: 'Toutes origines',
      resultsCount: 'entrées',
      emptyMsg: 'Aucune fiche ne correspond aux critères de recherche.',
      formTitle: 'Créer une nouvelle fiche au registre algérien',
      saveBtn: 'Enregistrer la fiche',
      observationsTitle: 'Journal d’observations de suivi',
      addObsBtn: 'Ajouter une observation',
      linkedCodesTitle: 'Enregistrements liés :',
    },
    submit: {
      h2: 'Soumettre un nouvel enregistrement audio',
      lead: 'Envoyez un enregistrement de terrain ou d’élevage avec lieu, espèce et licence pour inspection spectrale et publication.',
      speciesLabel: 'Espèce biologique *',
      sectionLabel: 'Section dans la sonothèque',
      vocalizationLabel: 'Type de vocalisation',
      originLabel: 'Origine de l’oiseau',
      countryLabel: 'Pays',
      wilayaLabel: 'Wilaya / Région *',
      titleLabel: 'Titre descriptif *',
      recordistLabel: 'Preneur de son / Contributeur *',
      sourceLabel: 'Source ou association',
      licenseLabel: 'Licence de diffusion',
      ringLabel: 'Numéro de bague (optionnel)',
      altitudeLabel: 'Altitude (mètres)',
      notesLabel: 'Notes acoustiques et écologiques',
      audioSectionTitle: 'Fichier audio ou capture directe',
      uploadFileBtn: 'Choisir un fichier (WAV / MP3 / OGG)',
      recordMicStart: 'Enregistrer via microphone',
      recordMicStop: 'Arrêter l’enregistrement',
      submitBtn: 'Envoyer pour modération',
      submittingBtn: 'Envoi en cours...',
      successTitle: 'Enregistrement envoyé avec succès dans la file de modération',
    },
    review: {
      h2: 'Modération des contributions audio',
      lead: 'Contrôle qualité des enregistrements soumis, vérification spectrale et validation pour publication dans l’archive.',
      emptyTitle: 'Aucun enregistrement en attente de modération.',
      emptyDesc: 'Toutes les contributions ont été traitées ou soumettez un nouveau son pour tester le cycle.',
      approveBtn: 'Approuver et publier',
      rejectBtn: 'Rejeter',
      gradeLabel: 'Note de qualité',
      notesPlaceholder: 'Note du modérateur (optionnel)...',
    },
    account: {
      h2: 'Compte membre et contributions',
      lead: 'Gérez votre profil chard-dz et suivez vos enregistrements, fiches du registre et notes du lexique.',
      signInGoogle: 'Se connecter avec Google',
      signOut: 'Se déconnecter',
      editProfile: 'Modifier le profil',
      saveProfile: 'Enregistrer les modifications',
      createProfile: 'Créer mon profil membre',
      displayNameLabel: 'Nom complet ou pseudo scientifique *',
      wilayaLabel: 'Wilaya *',
      specialtyLabel: 'Spécialité *',
      associationLabel: 'Club ou association (optionnel)',
      ringCodeLabel: 'Code bague éleveur (optionnel)',
      bioLabel: 'Présentation & centres d’intérêt bioacoustiques',
      myRecordingsTitle: 'Mes enregistrements audio',
      myRegistryTitle: 'Mes fiches au registre algérien',
      myLexiconTitle: 'Mes notes au lexique',
      submitRecBtn: 'Déposer un son',
      openRegistryBtn: 'Registre algérien',
    },
    errorBoundary: {
      title: 'Incident d’affichage',
      defaultMsg: 'Impossible d’afficher cette vue temporairement. Veuillez réessayer.',
      permissionMsg: 'Permissions insuffisantes pour effectuer cette action.',
      retryBtn: 'Réessayer',
    },
  },

  en: {
    meta: {
      title: 'chard-dz — Scientific Bioacoustics Archive & Goldfinch Song Lexicon',
      description:
        'chard-dz platform: open scientific bioacoustics library, European Goldfinch & companion songbirds lexicon, interactive spectrograms, AI identification, and Algerian registry.',
    },
    nav: {
      library: 'Sound Library',
      birds: 'Birds Directory',
      encyclopedia: 'Encyclopedia',
      lexicon: 'Song Lexicon',
      identify: 'AI Identifier',
      registry: 'Algerian Registry',
      submit: 'Submit Recording',
      submitShort: 'Add Recording',
      review: 'Review Queue',
      account: 'Create Account',
      accountComplete: 'Complete Profile',
      myAccount: 'My Account',
      menuAria: 'Menu',
      languageLabel: 'Language',
      pendingBannerText:
        'Your email is verified. Complete your member card to activate your chard-dz account.',
      pendingBannerAction: 'Complete Profile',
      footerTagline:
        'Open scientific archive for Goldfinch & songbird bioacoustics and song-note lexicon',
    },
    library: {
      eyebrow: 'Open Scientific Bioacoustics Library · Algeria & Mediterranean',
      h1: 'Scientific Archive of Goldfinch & Companion Songbirds',
      lead: 'An open scientific sound library and specialized archive documenting the Eurasian/Maghrebian Goldfinch and companion songbirds in wild and captive contexts, uniting spectrograms, a structured song-note lexicon, and the Algerian registry.',
      ctaBrowse: 'Browse Sound Archive',
      ctaLexicon: 'Song-Note Lexicon',
      ctaIdentify: 'AI Identification',
      heroCaptionBird: 'Maghrebian Eurasian Goldfinch',
      heroCaptionPlace: 'Tell Atlas, Algeria',
      kpiApproved: 'Approved Recordings',
      kpiSections: 'Archive Sections',
      kpiRegistry: 'Algerian Registry Entries',
      kpiPending: 'Pending Review',
      quickSpeciesTitle: 'Quick Filter by Species',
      showAllSpecies: 'Show All Species',
      passerinesCountLabel: 'Algerian Songbirds Directory',
      recordingUnit: 'rec.',
      reviewPendingBtn: 'Review Queue',
      searchPlaceholder: 'Search by species, catalog code, or recordist...',
      allSpeciesOpt: 'All Bird Species',
      allRegionsOpt: 'All Wilayas & Countries',
      countriesGroup: 'Countries',
      wilayasGroup: 'Algerian Wilayas (69)',
      allQualitiesOpt: 'All Quality Grades',
      qualityA: 'Grade A (Reference)',
      qualityB: 'Grade B (Clear)',
      qualityC: 'Grade C (Field)',
      downloadOnly: 'Downloadable Only',
      resultsCount: 'result(s)',
      loading: 'Loading recordings and calibrating archive...',
      emptyArchiveTitle: 'The sound library is currently empty and ready for real recordings.',
      emptyArchiveDesc:
        'Upload an authentic field or captive audio recording with location and lineage details.',
      emptyArchiveCta: 'Submit Real Recording',
      noMatchTitle: 'No recordings match your current search filters.',
      resetFilters: 'Reset All Filters',
      sections: {
        all: {
          label: 'All Recordings',
          description: 'Complete scientific archive of classified songbirds',
        },
        goldfinch: {
          label: 'Goldfinch',
          description: 'All vocalization styles of Eurasian and Maghrebian Goldfinch',
        },
        companion: {
          label: 'Companion Birds',
          description: 'Greenfinch, Common Linnet, European Serin, Wild Canary',
        },
        wild: {
          label: 'Wild Song',
          description: 'Direct field recordings from natural wild habitats',
        },
        captive: {
          label: 'Captive Song',
          description: 'Documented captive-bred birds and song-tutoring recordings',
        },
        calls: {
          label: 'Calls',
          description: 'Alarm, contact, and flock flight vocalizations',
        },
        rare: {
          label: 'Rare Dialects',
          description: 'Rare regional dialects and uncommon acoustic sequences',
        },
      },
    },
    recording: {
      gradePrefix: 'Grade',
      ringPrefix: 'Ring',
      originLabel: 'Origin',
      vocalizationLabel: 'Vocalization',
      regionLabel: 'Location',
      altitudeLabel: 'Altitude',
      recordistLabel: 'Recordist',
      peakFreqLabel: 'Peak Freq.',
      freqRangeLabel: 'Freq. Range',
      licenseLabel: 'License',
      playAria: 'Play',
      pauseAria: 'Pause',
      inspectBtn: 'Spectrogram',
      downloadBtn: 'Download WAV',
      restrictedBtn: 'Stream Only',
      restrictedNotice: 'Download disabled per contributor license.',
      modalAria: 'Spectrogram analysis & recording details',
      closeAria: 'Close',
      spectrogramHeading: 'Interactive Frequency Spectrogram',
      durationLabel: 'Duration',
      dateLabel: 'Recorded Date',
      coordinatesLabel: 'Coordinates',
      sourceLabel: 'Source',
      notesLabel: 'Acoustic Notes',
      downloadWavBtn: 'Download WAV Audio File',
    },
    birds: {
      navAria: 'Algerian Birds Directory Sections',
      viewBoth: 'Show Both Sections',
      viewPasserines: 'Passerines',
      viewNonPasserines: 'Other Birds of Algeria',
      addPhotoBtn: 'Add Photo for Any Species',
      addVideoBtn: 'Add Video',
      jumpNonPasserines: 'Jump to Other Birds Section',
      passerinesEyebrow: 'Complete Passeriformes Checklist in Algeria — chard-dz',
      passerinesH2: 'Algerian Songbirds Directory',
      passerinesLead:
        'Full checklist of Passeriformes recorded in Algeria ordered by family, genus, and species with DZ-PS accession codes, occurrence status, IUCN badges, and licensed image attribution.',
      machineNoticeTitle:
        'Editorial notice: Arabic common names and summaries are preliminary machine translations.',
      machineNoticeDesc:
        'All taxonomy fields, Algerian checklist status, and global IUCN codes are presented strictly from source records without inferring missing data.',
      searchPlaceholder: 'Search by DZ-PS ID, English/scientific name, genus, or family...',
      allFamilies: 'All Families',
      allOccurrences: 'Occurrence in Algeria: All',
      resultsSummary: 'Showing:',
      speciesWord: 'species',
      familiesWord: 'families',
      ordersWord: 'orders',
      resetFilters: 'Reset Filters',
      noResults: 'No birds match your current search.',
      showAll: 'Show All Families & Species',
      orderPrefix: 'Order:',
      nonPassEyebrow: 'Independent Non-Passeriformes Appendix',
      nonPassH2: 'Other Birds in Algeria',
      nonPassScope:
        'Independent appendix outside Passeriformes, grouped by Order, Family, and Species. Kept distinct from the core songbird catalog.',
      nonPassReuseTitle: 'Image Attribution & Reuse Notice (Preview Only)',
      nonPassReuseBody:
        'Images retrieved from public Facebook posts with user permission for non-published preview display.',
      nonPassReuseStrict:
        'No explicit open reuse license appears at the source; no open license is asserted.',
      nonPassSourceTitle: 'Reference Source & Credits',
      nonPassSourceAccount: 'Page:',
      nonPassTotalLabel: 'Total:',
      filterByOrder: 'Filter by Order:',
      allOrders: 'All Orders',
      orderHeadingPrefix: 'Order',
      familyHeadingPrefix: 'Family',
      noPhotoAttached: 'No photo attached in dataset',
    },
    gallery: {
      photoSingular: '1 photo',
      photoDual: '2 photos',
      photoPlural: 'photos',
      zeroPhotos: '0 photos',
      videoUnit: 'video',
      detailsBtn: 'Details',
      clickForDetails: 'Click for details',
      videoLoadErr: 'Video playback failed',
      imageLoadErr: 'Image failed to load',
      noImageShort: 'No photo available',
      noVideoPlayback: 'Unable to play video from source',
      noImageDirect: 'Unable to load image from source',
      noLicensedPhoto: 'No licensed image available for direct display',
      prevMediaAria: 'Previous media',
      nextMediaAria: 'Next media',
      enrichLabel: 'Enrich species gallery:',
      addPhoto: 'Add Photo',
      addVideo: 'Add Video',
      photoStatusLabel: 'Photo status:',
      noPhotoAvail: 'No image available',
      authorLabel: 'Author:',
      licenseLabel: 'License:',
      commonsPage: 'Commons Page',
      attributionLabel: 'Attribution:',
      photographerLabel: 'Photographer:',
      contributorLabel: 'Contributor:',
      originalImage: 'Original File',
      photoOwnerLabel: 'Photo credit:',
      fbPost: 'Facebook Post',
      fbOriginalUrl: 'Original Image URL',
    },
    lightbox: {
      closeAria: 'Close species detail modal',
      orderLabel: 'Order',
      familyLabel: 'Family',
      genusLabel: 'Genus',
      speciesLabel: 'Species Epithet',
      localDzLabel: 'Documented local DZ name:',
      iucnLabel: 'Global IUCN Tag:',
      iucnUnspecified: 'Not specified in source record',
      descSource: 'Description Source',
      checklistSource: 'Checklist Record',
      recordingsCount: 'archive recordings',
      speciesRecordingsBtn: 'Species Recordings',
      submitAudioBtn: 'Submit Audio',
      seriesLabel: 'Series #',
      descHeading: 'Description',
      habitatHeading: 'Habitat, Diet & Breeding',
      algeriaStatusHeading: 'Status in Algeria',
      evidenceLevelLabel: 'Evidence level:',
      iucnHeading: 'Global IUCN Assessment',
      sourcesHeading: 'Information Sources & Links:',
    },
    addMedia: {
      title: 'Add Photo or Video for a Bird Species',
      subtitle: 'Available for all 198 species (191 passerines + 7 non-passerines)',
      closeAria: 'Close media modal',
      tabSingle: 'Single Upload (Photo / Video)',
      tabBulk: 'Bulk Wikimedia Commons Import (198)',
      typeImage: 'Add Photo',
      typeVideo: 'Add Video',
      targetSpeciesLabel: 'Target Species',
      searchSpeciesPlaceholder: 'Quick search by name, scientific name, or DZ-PS / DZ-OTH...',
      noMatchOpt: 'No matching species',
      nonPassOptgroup: 'Other Birds in Algeria (Non-Passeriformes — 7)',
      selectedSpeciesLabel: 'Selected species:',
      sourceFileBtn: 'Upload from device',
      sourceUrlImageBtn: 'Direct Image URL',
      sourceUrlVideoBtn: 'Direct Video / YouTube / Vimeo URL',
      pickImagePrompt: 'Select an image file (JPG, PNG, WebP, GIF — max 15 MB)',
      pickVideoPrompt: 'Select a video file (MP4, WebM, MOV, OGG — max 45 MB)',
      changeFileBtn: 'Change File',
      chooseFileBtn: 'Choose File from Device',
      urlImageLabel: 'Direct Image URL (https://...) *',
      urlVideoLabel: 'Direct Video (.mp4/.webm) or YouTube / Vimeo URL *',
      urlVideoHint:
        'Supports YouTube (watch, youtu.be, shorts, live), Vimeo, and direct video files (.mp4 / .webm / .mov).',
      authorLabel: 'Photographer or Contributor *',
      authorPlaceholder: 'Full contributor name',
      wilayaLabel: 'Wilaya or Location (optional)',
      wilayaPlaceholder: 'e.g., 15 — Tizi Ouzou, Djurdjura',
      noteLabel: 'Title or Caption (optional)',
      notePlaceholderImage: 'e.g., Adult bird in natural habitat',
      notePlaceholderVideo: 'e.g., Morning song recording in Chréa',
      licenseLabel: 'Display License',
      closeBtn: 'Close',
      savingBtn: 'Saving...',
      saveImageBtn: 'Save & Add Photo',
      saveVideoBtn: 'Save & Add Video',
      bulkTitle: 'Bulk Wikimedia Commons Importer (198 Species)',
      bulkStartBtn: 'Start Full Import (198 Species)',
      bulkRetryErrors: 'Retry Errors',
      bulkRetryShortfall: 'Recheck Shortfalls',
      bulkCancelBtn: 'Stop Import',
      bulkRunning: 'Importing from Wikimedia Commons (rate-limit safe)...',
      bulkDone: 'Bulk import completed',
      bulkCancelled: 'Bulk import paused/cancelled',
      bulkError: 'Bulk import stopped with error',
      bulkCurrentSpecies: 'Current species:',
      bulkImageWord: 'Image',
      bulkAddedCount: 'Photos Added',
      bulkFullCount: 'Complete (5/5)',
      bulkShortfallCount: 'Shortfall (< 5)',
      bulkErrorCount: 'Errors',
      bulkSkippedDup: 'Skipped duplicates:',
      bulkDetailsTitle: 'Per-Species Import Outcomes',
      bulkFilterAll: 'All',
      bulkFilterFull: 'Complete',
      bulkFilterShortfall: 'Shortfall',
      bulkFilterError: 'Errors',
      bulkNoRows: 'No entries in this filter.',
      bulkStatusFull: 'Complete',
      bulkStatusShortfall: 'Shortfall',
      bulkStatusError: 'Error',
    },
    encyclopedia: {
      sectionTag: 'Bird Encyclopedia',
      dossierNo: 'Reference Monograph No. 01',
      browseOthers: 'Browse All 198 Directory Species',
      algeriaLocalNameLabel: 'In Algeria:',
      subspeciesLabel: 'Algerian Subspecies',
      iucnLabel: 'Global IUCN Status',
      mediaSummaryLabel: 'Sounds & Registry',
      approvedRecs: 'approved audio recordings',
      registryEntries: 'Algerian registry records',
      visualMedia: 'visual media items',
      addGoldfinchPhoto: 'Add Goldfinch Photo',
      addVideo: 'Add Video',
      uploadAudio: 'Upload Audio Recording',
      chapters: [
        { id: 'encyc-taxonomy', label: '01. Identity & Taxonomy' },
        { id: 'encyc-morphology', label: '02. Morphology & Biometrics' },
        { id: 'encyc-sex-age', label: '03. Male, Female & Juvenile' },
        { id: 'encyc-subspecies', label: '04. Subspecies' },
        { id: 'encyc-map', label: '05. Algeria Distribution Map' },
        { id: 'encyc-ecology', label: '06. Habitat & Diet' },
        { id: 'encyc-breeding', label: '07. Breeding & Life Cycle' },
        { id: 'encyc-bioacoustics', label: '08. Song & Bioacoustics' },
        { id: 'encyc-conservation', label: '09. Conservation & Sources' },
      ],
      ch1Tag: '01. Scientific Identity & Taxonomy',
      ch1Title: 'Taxonomic Position & Unified Nomenclature',
      ch2Tag: '02. External Anatomy & Biometrics',
      ch2Title: 'Diagnostic Plumage, Bill & Body Measurements',
      ch3Tag: '03. Sex & Age Differentiation',
      ch3Title: 'Distinguishing Adult Male, Female & Juvenile',
      ch4Tag: '04. Biogeography & Subspecific Diversity',
      ch4Title: 'Geographic Subspecies of Carduelis carduelis',
      subFilterAll: 'All Subspecies',
      subFilterCarduelis: 'Western carduelis group',
      subFilterCaniceps: 'Eastern caniceps group',
      ch5Tag: '05. Field Distribution in Algeria (69 Wilayas)',
      ch5Title: 'Density Map of Goldfinch & Companion Birds from Algerian Registry',
      ch6Tag: '06. Ecology & Diet',
      ch6Title: 'Algerian Habitats & Foraging Behavior',
      ch7Tag: '07. Breeding Biology',
      ch7Title: 'Nesting Stages, Clutch & Fledging',
      ch8Tag: '08. Bioacoustics & Song Architecture',
      ch8Title: 'Structure of the Maghrebian Goldfinch Song Phrase',
      ch8LiveTitle: 'Listen & Inspect Goldfinch Recordings',
      ch8LiveHint: 'Direct playback & interactive spectrogram from chard-dz',
      ch8EmptyRecs: 'No approved Goldfinch recordings yet.',
      ch9Tag: '09. Legal Protection, Registry & References',
      ch9Title: 'Algerian Legal Status, Field Registry & Scientific Literature',
      legalHeading: 'Global Least Concern (LC) vs. Local Pressure in Algeria',
      registryHeading: 'Goldfinch Ringing & Field Registry Records',
      openFullRegistry: 'View Full Algerian Registry',
      refsHeading: 'Scientific References & Databases',
      visitBtn: 'Visit',
      openLexiconLink: 'Open Interactive Song-Note Lexicon',
    },
    map: {
      title: 'Geographic Distribution Across Algerian Wilayas',
      subtitle: 'Density computed dynamically from verified Algerian Registry records and approved audio',
      extentNorth: 'Northern Algeria & Tell Atlas',
      extentFull: 'Full National Map (69 Wilayas)',
      layerAll: 'All Species',
      layerGoldfinch: 'Goldfinch Only',
      layerCompanion: 'Companion Birds',
      sourceCombined: 'Registry + Audio',
      sourceRegistry: 'Algerian Registry',
      sourceRecordings: 'Sound Library',
      totalDocumented: 'Total Documented',
      goldfinchCount: 'Goldfinch Records',
      companionCount: 'Companion Birds',
      activeWilayas: 'Active Wilayas',
      legendTitle: 'Symbols & Density Legend',
      legendGoldfinchDominant: 'Goldfinch-dominant wilaya',
      legendBalanced: 'Mixed / Companion presence',
      legendGpsPoint: 'Exact GPS coordinate pin',
      selectedWilayaTitle: 'Selected Wilaya Profile',
      noWilayaData: 'No documented records for this wilaya under active filters.',
      elevationRange: 'Elevation range:',
      speciesBreakdown: 'Species breakdown:',
      registryInWilaya: 'Registry entries:',
      recordingsInWilaya: 'Audio recordings:',
      openRegistryBtn: 'Open Algerian Registry',
      wilayaRankingTitle: 'Wilayas Ranked by Record Density',
    },
    lexicon: {
      h2: 'Goldfinch Song-Notes & Syllables Lexicon',
      lead: 'Structured bioacoustic reference of Eurasian and Maghrebian Goldfinch vocal phrases with instant playback, spectrogram inspection, and sequence builder.',
      addEntryBtn: 'Add Note to Lexicon',
      cancelBtn: 'Cancel',
      searchPlaceholder: 'Search by note name, phonetic notation, or region...',
      allRegisters: 'All Throat Registers',
      allTechniques: 'All Delivery Techniques',
      allPositions: 'All Song Positions',
      allStructures: 'All Note Structures',
      resultsCount: 'matching notes',
      seqBuilderTitle: 'Interactive Song Sequence Composer',
      seqBuilderHint: 'Chain notes together, audition playback, or export as WAV',
      seqEmpty: 'Click "Add to Sequence" on any note card to compose a phrase.',
      seqPlayBtn: 'Play Sequence',
      seqStopBtn: 'Stop',
      seqClearBtn: 'Clear',
      seqDownloadBtn: 'Download Sequence WAV',
      addToSeqBtn: 'Add to Sequence',
      formTitle: 'Document a New Lexicon Note',
      saveEntryBtn: 'Save Note to Lexicon',
    },
    identify: {
      h2: 'AI Bird Sound Identification',
      lead: 'Upload an unknown recording to extract its spectrogram and acoustic metrics, then analyze species probabilities with a bioacoustics model tuned for Goldfinch and companion species.',
      step1Title: '1. Input Unknown Audio Recording',
      step1Hint: 'Supports WAV, MP3, OGG, and M4A with instant spectrogram extraction',
      uploadTitle: 'Choose an audio file from your device',
      uploadHint: 'Or drag an audio recording to start spectral inspection',
      orTrySample: 'Or test with a blind field sample:',
      analyzeBtn: 'Analyze & Identify with AI',
      analyzingBtn: 'Analyzing spectrum & identifying...',
      resultsTitle: '2. Acoustic Analysis & Classification',
      emptyResultTitle: 'Waiting for an audio recording',
      emptyResultDesc: 'Upload an audio file or load a test sample, then click Analyze.',
      confidenceLabel: 'Confidence',
      candidatesTitle: 'Candidate Species',
      goldfinchInsightsTitle: 'Maghrebian Goldfinch Acoustic Breakdown',
      matchedRefsTitle: 'Suggested Archive Reference Recordings',
    },
    registry: {
      h2: 'Algerian Field & Ringing Registry',
      lead: 'Reference database documenting Goldfinch and songbird lineages across Algerian wilayas, breeder ring numbers, and longitudinal observations.',
      addBtn: 'Add New Entry',
      cancelBtn: 'Cancel',
      searchPlaceholder: 'Search by registry ID, ring, lineage, breeder, or wilaya...',
      allWilayas: 'All Wilayas',
      allOrigins: 'All Origin Categories',
      resultsCount: 'entries',
      emptyMsg: 'No registry records match your current filters.',
      formTitle: 'Register a New Bird or Lineage in Algeria',
      saveBtn: 'Save Registry Entry',
      observationsTitle: 'Longitudinal Field Observations',
      addObsBtn: 'Add Observation',
      linkedCodesTitle: 'Linked Recordings:',
    },
    submit: {
      h2: 'Submit a New Audio Recording',
      lead: 'Contribute a wild or captive audio recording with location, species, and license metadata for spectral inspection and archive moderation.',
      speciesLabel: 'Biological Species *',
      sectionLabel: 'Library Section',
      vocalizationLabel: 'Vocalization Type',
      originLabel: 'Bird Origin',
      countryLabel: 'Country',
      wilayaLabel: 'Wilaya / Region *',
      titleLabel: 'Recording Title *',
      recordistLabel: 'Recordist / Contributor *',
      sourceLabel: 'Source or Association',
      licenseLabel: 'Publication License',
      ringLabel: 'Ring Number (optional)',
      altitudeLabel: 'Altitude (meters)',
      notesLabel: 'Acoustic & Ecological Notes',
      audioSectionTitle: 'Audio File or Microphone Capture',
      uploadFileBtn: 'Upload Audio File (WAV / MP3 / OGG)',
      recordMicStart: 'Record via Microphone',
      recordMicStop: 'Stop Recording',
      submitBtn: 'Submit for Review',
      submittingBtn: 'Submitting...',
      successTitle: 'Recording successfully submitted to the review queue',
    },
    review: {
      h2: 'Moderation & Review Queue',
      lead: 'Inspect submitted member audio quality, verify spectrogram & species taxonomy, and approve entries for public publication.',
      emptyTitle: 'No pending recordings in the review queue.',
      emptyDesc: 'All member submissions have been reviewed, or submit a new recording to test the workflow.',
      approveBtn: 'Approve & Publish',
      rejectBtn: 'Reject',
      gradeLabel: 'Assigned Quality Grade',
      notesPlaceholder: 'Reviewer notes (optional)...',
    },
    account: {
      h2: 'Member Account & Contributions',
      lead: 'Manage your chard-dz member profile and track your submitted recordings, registry entries, and lexicon notes.',
      signInGoogle: 'Sign in with Google',
      signOut: 'Sign Out',
      editProfile: 'Edit Profile',
      saveProfile: 'Save Changes',
      createProfile: 'Create Member Account',
      displayNameLabel: 'Full Name or Scientific Handle *',
      wilayaLabel: 'Wilaya *',
      specialtyLabel: 'Specialty *',
      associationLabel: 'Association / Club (optional)',
      ringCodeLabel: 'Breeder Ring Code (optional)',
      bioLabel: 'Bio & Bioacoustic Interests',
      myRecordingsTitle: 'My Audio Recordings',
      myRegistryTitle: 'My Algerian Registry Entries',
      myLexiconTitle: 'My Lexicon Contributions',
      submitRecBtn: 'Submit Recording',
      openRegistryBtn: 'Algerian Registry',
    },
    errorBoundary: {
      title: 'Display Notice',
      defaultMsg: 'Unable to display this view temporarily. Please try again.',
      permissionMsg: 'Insufficient permissions to complete this operation.',
      retryBtn: 'Try Again',
    },
  },

  es: {
    meta: {
      title: 'chard-dz — Archivo Bioacústico Científico y Léxico del Jilguero',
      description:
        'Plataforma chard-dz: fonoteca científica abierta, léxico del canto del jilguero y aves afines, espectrogramas interactivos, identificación por IA y registro argelino.',
    },
    nav: {
      library: 'Fonoteca',
      birds: 'Lista de aves',
      encyclopedia: 'Enciclopedia',
      lexicon: 'Léxico de cantos',
      identify: 'Identificación IA',
      registry: 'Registro argelino',
      submit: 'Subir grabación',
      submitShort: 'Añadir audio',
      review: 'Moderación',
      account: 'Crear cuenta',
      accountComplete: 'Completar perfil',
      myAccount: 'Mi cuenta',
      menuAria: 'Menú',
      languageLabel: 'Idioma',
      pendingBannerText:
        'Su correo está verificado. Complete su ficha de miembro para activar su cuenta chard-dz.',
      pendingBannerAction: 'Completar perfil',
      footerTagline:
        'Archivo científico abierto para bioacústica del jilguero y aves canoras',
    },
    library: {
      eyebrow: 'Fonoteca científica abierta de bioacústica · Argelia y Mediterráneo',
      h1: 'Archivo científico del canto del Jilguero y aves afines',
      lead: 'Fonoteca científica y archivo especializado en el canto del jilguero europeo y magrebí (C. c. parva) y aves acompañantes en libertad y cautividad, con espectrogramas, léxico de notas y registro argelino.',
      ctaBrowse: 'Explorar fonoteca',
      ctaLexicon: 'Léxico de notas',
      ctaIdentify: 'Identificación IA',
      heroCaptionBird: 'Jilguero europeo magrebí',
      heroCaptionPlace: 'Atlas Teliano, Argelia',
      kpiApproved: 'Grabaciones aprobadas',
      kpiSections: 'Secciones del archivo',
      kpiRegistry: 'Registros en Argelia',
      kpiPending: 'Pendientes de revisión',
      quickSpeciesTitle: 'Filtro rápido por especie biológica',
      showAllSpecies: 'Mostrar todas las especies',
      passerinesCountLabel: 'Catálogo de paseriformes de Argelia',
      recordingUnit: 'grab.',
      reviewPendingBtn: 'Cola de revisión',
      searchPlaceholder: 'Buscar por especie, código o autor...',
      allSpeciesOpt: 'Todas las especies',
      allRegionsOpt: 'Todas las wilayas y países',
      countriesGroup: 'Países',
      wilayasGroup: 'Wilayas de Argelia (69)',
      allQualitiesOpt: 'Todas las calidades',
      qualityA: 'Calidad A (Referencia)',
      qualityB: 'Calidad B (Clara)',
      qualityC: 'Calidad C (Campo)',
      downloadOnly: 'Solo descargables',
      resultsCount: 'resultado(s)',
      loading: 'Cargando grabaciones y calibrando el archivo...',
      emptyArchiveTitle: 'La fonoteca está vacía por ahora y lista para recibir grabaciones reales.',
      emptyArchiveDesc:
        'Puede subir una grabación real con datos de ubicación y linaje para mostrarla en el archivo.',
      emptyArchiveCta: 'Subir grabación real',
      noMatchTitle: 'No hay grabaciones que coincidan con los filtros actuales.',
      resetFilters: 'Restablecer todos los filtros',
      sections: {
        all: {
          label: 'Todas las grabaciones',
          description: 'Archivo científico completo de aves canoras clasificadas',
        },
        goldfinch: {
          label: 'Jilguero',
          description: 'Todos los estilos de canto del jilguero euroasiático y magrebí',
        },
        companion: {
          label: 'Aves acompañantes',
          description: 'Verderón común, Pardillo común, Verdecillo, Canario silvestre',
        },
        wild: {
          label: 'Canto silvestre',
          description: 'Grabaciones directas de campo en hábitats naturales',
        },
        captive: {
          label: 'Canto en cautividad',
          description: 'Aves nacidas en cría y grabaciones de educación vocal',
        },
        calls: {
          label: 'Reclamos',
          description: 'Voces de alarma, contacto y vuelo en bandada',
        },
        rare: {
          label: 'Cantos raros',
          description: 'Dialectos locales y secuencias acústicas poco frecuentes',
        },
      },
    },
    recording: {
      gradePrefix: 'Calidad',
      ringPrefix: 'Anilla',
      originLabel: 'Origen',
      vocalizationLabel: 'Vocalización',
      regionLabel: 'Ubicación',
      altitudeLabel: 'Altitud',
      recordistLabel: 'Autor',
      peakFreqLabel: 'Frec. dominante',
      freqRangeLabel: 'Rango frec.',
      licenseLabel: 'Licencia',
      playAria: 'Reproducir',
      pauseAria: 'Pausar',
      inspectBtn: 'Espectrograma',
      downloadBtn: 'Descargar WAV',
      restrictedBtn: 'Solo escucha',
      restrictedNotice: 'Descarga deshabilitada según la licencia del autor.',
      modalAria: 'Análisis espectral y detalles de la grabación',
      closeAria: 'Cerrar',
      spectrogramHeading: 'Espectrograma interactivo de frecuencias',
      durationLabel: 'Duración',
      dateLabel: 'Fecha',
      coordinatesLabel: 'Coordenadas',
      sourceLabel: 'Fuente',
      notesLabel: 'Notas acústicas',
      downloadWavBtn: 'Descargar audio WAV',
    },
    birds: {
      navAria: 'Secciones del catálogo de aves de Argelia',
      viewBoth: 'Mostrar ambas secciones',
      viewPasserines: 'Paseriformes',
      viewNonPasserines: 'Otras aves de Argelia',
      addPhotoBtn: 'Añadir foto a una especie',
      addVideoBtn: 'Añadir vídeo',
      jumpNonPasserines: 'Ir a Otras aves',
      passerinesEyebrow: 'Registro completo de Paseriformes en Argelia — chard-dz',
      passerinesH2: 'Lista de aves canoras de Argelia',
      passerinesLead:
        'Lista completa de paseriformes registrados en Argelia ordenados por familia, género y especie con código DZ-PS, estado en el país, etiqueta UICN y atribución de imágenes.',
      machineNoticeTitle:
        'Nota editorial: los nombres comunes y resúmenes árabes son traducciones automáticas preliminares.',
      machineNoticeDesc:
        'Todos los campos taxonómicos, el estado en Argelia y el código UICN se muestran tal como constan en los datos fuente sin inferencias.',
      searchPlaceholder: 'Buscar por código DZ-PS, nombre científico, inglés o familia...',
      allFamilies: 'Todas las familias',
      allOccurrences: 'Estado en Argelia: Todos',
      resultsSummary: 'Mostrando:',
      speciesWord: 'especies',
      familiesWord: 'familias',
      ordersWord: 'órdenes',
      resetFilters: 'Restablecer filtros',
      noResults: 'No se encontraron aves para los criterios actuales.',
      showAll: 'Mostrar todas las familias',
      orderPrefix: 'Orden:',
      nonPassEyebrow: 'Apéndice independiente fuera de Paseriformes',
      nonPassH2: 'Otras aves en Argelia',
      nonPassScope:
        'Apéndice independiente fuera de Paseriformes, ordenado por Orden, Familia y Especie. Separado del catálogo principal de paseriformes.',
      nonPassReuseTitle: 'Atribución de imágenes y uso (solo vista previa)',
      nonPassReuseBody:
        'Imágenes obtenidas de publicaciones públicas en Facebook con permiso del usuario para vista previa.',
      nonPassReuseStrict:
        'No consta licencia abierta en la fuente original; no se atribuye ninguna licencia libre.',
      nonPassSourceTitle: 'Fuente de referencia y créditos',
      nonPassSourceAccount: 'Página:',
      nonPassTotalLabel: 'Total:',
      filterByOrder: 'Filtrar por orden:',
      allOrders: 'Todos los órdenes',
      orderHeadingPrefix: 'Orden',
      familyHeadingPrefix: 'Familia',
      noPhotoAttached: 'Sin foto adjunta en el archivo de datos',
    },
    gallery: {
      photoSingular: '1 foto',
      photoDual: '2 fotos',
      photoPlural: 'fotos',
      zeroPhotos: '0 fotos',
      videoUnit: 'vídeo',
      detailsBtn: 'Detalles',
      clickForDetails: 'Ver detalles',
      videoLoadErr: 'Error al reproducir vídeo',
      imageLoadErr: 'Error al cargar imagen',
      noImageShort: 'Sin foto disponible',
      noVideoPlayback: 'No se pudo reproducir el vídeo desde la fuente',
      noImageDirect: 'No se pudo cargar la imagen desde la fuente',
      noLicensedPhoto: 'Sin imagen con licencia disponible para vista directa',
      prevMediaAria: 'Elemento anterior',
      nextMediaAria: 'Elemento siguiente',
      enrichLabel: 'Ampliar galería:',
      addPhoto: 'Añadir foto',
      addVideo: 'Añadir vídeo',
      photoStatusLabel: 'Estado de imagen:',
      noPhotoAvail: 'Sin imagen disponible',
      authorLabel: 'Autor:',
      licenseLabel: 'Licencia:',
      commonsPage: 'Página Commons',
      attributionLabel: 'Atribución:',
      photographerLabel: 'Fotógrafo:',
      contributorLabel: 'Colaborador:',
      originalImage: 'Imagen original',
      photoOwnerLabel: 'Crédito:',
      fbPost: 'Publicación Facebook',
      fbOriginalUrl: 'Enlace original',
    },
    lightbox: {
      closeAria: 'Cerrar ficha de especie',
      orderLabel: 'Orden',
      familyLabel: 'Familia',
      genusLabel: 'Género',
      speciesLabel: 'Epíteto',
      localDzLabel: 'Nombre local en Argelia:',
      iucnLabel: 'Categoría UICN:',
      iucnUnspecified: 'No especificado en el archivo',
      descSource: 'Fuente de ficha',
      checklistSource: 'Registro de lista',
      recordingsCount: 'grabaciones en archivo',
      speciesRecordingsBtn: 'Audios de la especie',
      submitAudioBtn: 'Añadir audio',
      seriesLabel: 'Serie #',
      descHeading: 'Descripción',
      habitatHeading: 'Hábitat, dieta y cría',
      algeriaStatusHeading: 'Estado en Argelia',
      evidenceLevelLabel: 'Nivel de evidencia:',
      iucnHeading: 'Evaluación mundial UICN',
      sourcesHeading: 'Fuentes y enlaces:',
    },
    addMedia: {
      title: 'Añadir foto o vídeo de un ave',
      subtitle: 'Disponible para las 198 especies (191 paseriformes + 7 otras)',
      closeAria: 'Cerrar ventana',
      tabSingle: 'Subida individual (Foto / Vídeo)',
      tabBulk: 'Importación masiva Wikimedia Commons (198)',
      typeImage: 'Añadir foto',
      typeVideo: 'Añadir vídeo',
      targetSpeciesLabel: 'Especie objetivo',
      searchSpeciesPlaceholder: 'Buscar por nombre, nombre científico o código DZ-PS / DZ-OTH...',
      noMatchOpt: 'Sin coincidencias',
      nonPassOptgroup: 'Otras aves en Argelia (no paseriformes — 7)',
      selectedSpeciesLabel: 'Especie elegida:',
      sourceFileBtn: 'Subir desde el dispositivo',
      sourceUrlImageBtn: 'Enlace directo de imagen (URL)',
      sourceUrlVideoBtn: 'Enlace directo o YouTube / Vimeo',
      pickImagePrompt: 'Seleccionar imagen (JPG, PNG, WebP, GIF — máx. 15 MB)',
      pickVideoPrompt: 'Seleccionar vídeo (MP4, WebM, MOV, OGG — máx. 45 MB)',
      changeFileBtn: 'Cambiar archivo',
      chooseFileBtn: 'Elegir archivo',
      urlImageLabel: 'URL directa de la imagen (https://...) *',
      urlVideoLabel: 'URL directa (.mp4/.webm) o YouTube / Vimeo *',
      urlVideoHint:
        'Admite enlaces de YouTube (watch, youtu.be, shorts, live), Vimeo y archivos directos (.mp4 / .webm / .mov).',
      authorLabel: 'Autor o fotógrafo *',
      authorPlaceholder: 'Nombre completo del colaborador',
      wilayaLabel: 'Wilaya o localidad (opcional)',
      wilayaPlaceholder: 'Ej.: 15 — Tizi Ouzou, Djurdjura',
      noteLabel: 'Título o nota (opcional)',
      notePlaceholderImage: 'Ej.: Ejemplar adulto en hábitat natural',
      notePlaceholderVideo: 'Ej.: Canto matinal en las alturas de Chréa',
      licenseLabel: 'Licencia de visualización',
      closeBtn: 'Cerrar',
      savingBtn: 'Guardando...',
      saveImageBtn: 'Guardar y añadir foto',
      saveVideoBtn: 'Guardar y añadir vídeo',
      bulkTitle: 'Importador masivo desde Wikimedia Commons (198 especies)',
      bulkStartBtn: 'Iniciar importación completa (198 especies)',
      bulkRetryErrors: 'Reintentar errores',
      bulkRetryShortfall: 'Revisar especies incompletas',
      bulkCancelBtn: 'Detener importación',
      bulkRunning: 'Importando desde Wikimedia Commons...',
      bulkDone: 'Importación completa finalizada',
      bulkCancelled: 'Importación pausada/cancelada',
      bulkError: 'Importación detenida por error',
      bulkCurrentSpecies: 'Especie actual:',
      bulkImageWord: 'Imagen',
      bulkAddedCount: 'Fotos añadidas',
      bulkFullCount: 'Completas (5/5)',
      bulkShortfallCount: 'Incompletas (< 5)',
      bulkErrorCount: 'Errores',
      bulkSkippedDup: 'Duplicados omitidos:',
      bulkDetailsTitle: 'Resultados por especie',
      bulkFilterAll: 'Todas',
      bulkFilterFull: 'Completas',
      bulkFilterShortfall: 'Incompletas',
      bulkFilterError: 'Errores',
      bulkNoRows: 'Sin entradas en esta categoría.',
      bulkStatusFull: 'Completo',
      bulkStatusShortfall: 'Falta',
      bulkStatusError: 'Error',
    },
    encyclopedia: {
      sectionTag: 'Enciclopedia ornitológica',
      dossierNo: 'Monografía de referencia N.º 01',
      browseOthers: 'Explorar las 198 especies del catálogo',
      algeriaLocalNameLabel: 'En Argelia:',
      subspeciesLabel: 'Subespecie argelina',
      iucnLabel: 'Estado UICN mundial',
      mediaSummaryLabel: 'Sonidos y registro',
      approvedRecs: 'grabaciones aprobadas',
      registryEntries: 'registros argelinos',
      visualMedia: 'elementos visuales',
      addGoldfinchPhoto: 'Añadir foto del Jilguero',
      addVideo: 'Añadir vídeo',
      uploadAudio: 'Subir grabación de audio',
      chapters: [
        { id: 'encyc-taxonomy', label: '01. Identidad y Taxonomía' },
        { id: 'encyc-morphology', label: '02. Morfología y Biometría' },
        { id: 'encyc-sex-age', label: '03. Macho, Hembra y Juvenil' },
        { id: 'encyc-subspecies', label: '04. Subespecies' },
        { id: 'encyc-map', label: '05. Mapa de Argelia' },
        { id: 'encyc-ecology', label: '06. Hábitat y Dieta' },
        { id: 'encyc-breeding', label: '07. Cría y Ciclo Vital' },
        { id: 'encyc-bioacoustics', label: '08. Canto y Bioacústica' },
        { id: 'encyc-conservation', label: '09. Protección y Fuentes' },
      ],
      ch1Tag: '01. Identidad científica y taxonomía',
      ch1Title: 'Posición taxonómica y nomenclatura unificada',
      ch2Tag: '02. Anatomía externa y biometría',
      ch2Title: 'Plumaje diagnóstico, pico y medidas corporales',
      ch3Tag: '03. Diferenciación por sexo y edad',
      ch3Title: 'Distinción entre macho adulto, hembra y juvenil',
      ch4Tag: '04. Biogeografía y diversidad subespecífica',
      ch4Title: 'Subespecies de Carduelis carduelis',
      subFilterAll: 'Todas las subespecies',
      subFilterCarduelis: 'Grupo occidental carduelis',
      subFilterCaniceps: 'Grupo oriental caniceps',
      ch5Tag: '05. Distribución de campo en Argelia (69 wilayas)',
      ch5Title: 'Mapa de densidad del Jilguero y aves afines desde el Registro Argelino',
      ch6Tag: '06. Ecología y alimentación',
      ch6Title: 'Hábitats argelinos y dieta',
      ch7Tag: '07. Biología reproductiva',
      ch7Title: 'Fases de nidificación, puesta e incubación',
      ch8Tag: '08. Bioacústica y estructura del canto',
      ch8Title: 'Anatomía de la frase de canto del jilguero magrebí',
      ch8LiveTitle: 'Escucha y espectrogramas del Jilguero',
      ch8LiveHint: 'Reproducción directa y espectrograma interactivo en chard-dz',
      ch8EmptyRecs: 'No hay grabaciones aprobadas de jilguero actualmente.',
      ch9Tag: '09. Protección legal, registro y referencias',
      ch9Title: 'Situación legal en Argelia, registro de campo y bibliografía',
      legalHeading: 'Equilibrio entre estado mundial (LC) y presión local en Argelia',
      registryHeading: 'Registros de anillamiento y campo del Jilguero',
      openFullRegistry: 'Ver Registro Argelino completo',
      refsHeading: 'Referencias científicas y bases de datos',
      visitBtn: 'Visitar',
      openLexiconLink: 'Abrir léxico interactivo de notas',
    },
    map: {
      title: 'Mapa de distribución por wilayas de Argelia',
      subtitle: 'Densidad calculada dinámicamente desde el Registro Argelino y la fonoteca',
      extentNorth: 'Norte de Argelia y Atlas Teliano',
      extentFull: 'Mapa nacional completo (69 wilayas)',
      layerAll: 'Todas las especies',
      layerGoldfinch: 'Solo Jilguero',
      layerCompanion: 'Aves acompañantes',
      sourceCombined: 'Registro + Fonoteca',
      sourceRegistry: 'Registro argelino',
      sourceRecordings: 'Fonoteca',
      totalDocumented: 'Total documentado',
      goldfinchCount: 'Registros Jilguero',
      companionCount: 'Acompañantes',
      activeWilayas: 'Wilayas activas',
      legendTitle: 'Leyenda y símbolos',
      legendGoldfinchDominant: 'Predominio del Jilguero',
      legendBalanced: 'Presencia mixta / acompañantes',
      legendGpsPoint: 'Punto GPS exacto',
      selectedWilayaTitle: 'Ficha de la wilaya seleccionada',
      noWilayaData: 'No hay datos documentados para esta wilaya con los filtros activos.',
      elevationRange: 'Altitud:',
      speciesBreakdown: 'Desglose por especies:',
      registryInWilaya: 'Registros:',
      recordingsInWilaya: 'Grabaciones:',
      openRegistryBtn: 'Abrir Registro Argelino',
      wilayaRankingTitle: 'Clasificación de wilayas por densidad',
    },
    lexicon: {
      h2: 'Léxico de notas y remates del Jilguero',
      lead: 'Referencia bioacústica clasificada de las notas y frases del jilguero con escucha inmediata, espectrograma y compositor de secuencias.',
      addEntryBtn: 'Añadir nota al léxico',
      cancelBtn: 'Cancelar',
      searchPlaceholder: 'Buscar por nombre, notación fonética o región...',
      allRegisters: 'Todos los registros',
      allTechniques: 'Todas las técnicas',
      allPositions: 'Todas las posiciones',
      allStructures: 'Todas las estructuras',
      resultsCount: 'notas coincidentes',
      seqBuilderTitle: 'Compositor interactivo de secuencias',
      seqBuilderHint: 'Encadene notas, reprodúzcalas o descárguelas en formato WAV',
      seqEmpty: 'Pulse «Añadir a secuencia» en cualquier nota para componer una frase.',
      seqPlayBtn: 'Reproducir secuencia',
      seqStopBtn: 'Detener',
      seqClearBtn: 'Limpiar',
      seqDownloadBtn: 'Descargar WAV',
      addToSeqBtn: 'Añadir a secuencia',
      formTitle: 'Documentar una nueva nota en el léxico',
      saveEntryBtn: 'Guardar nota en el léxico',
    },
    identify: {
      h2: 'Identificación de aves por IA',
      lead: 'Suba una grabación desconocida para extraer su espectrograma y métricas acústicas, y analizar especies probables con un modelo especializado en el jilguero y aves afines.',
      step1Title: '1. Entrada del audio desconocido',
      step1Hint: 'Admite archivos WAV, MP3, OGG y M4A con espectrograma instantáneo',
      uploadTitle: 'Elegir un archivo de audio',
      uploadHint: 'O arrastre una grabación para iniciar el análisis espectral',
      orTrySample: 'O pruebe con una muestra de campo:',
      analyzeBtn: 'Analizar e identificar con IA',
      analyzingBtn: 'Analizando espectro...',
      resultsTitle: '2. Resultado del análisis acústico',
      emptyResultTitle: 'En espera de una grabación de audio',
      emptyResultDesc: 'Suba un archivo o cargue una muestra de prueba y pulse Analizar.',
      confidenceLabel: 'Confianza',
      candidatesTitle: 'Especies candidatas',
      goldfinchInsightsTitle: 'Análisis específico del Jilguero magrebí',
      matchedRefsTitle: 'Grabaciones de referencia sugeridas',
    },
    registry: {
      h2: 'Registro argelino de campo y anillamiento',
      lead: 'Base de datos de referencia para linajes de jilguero y paseriformes en Argelia, números de anilla y observaciones continuas.',
      addBtn: 'Añadir registro',
      cancelBtn: 'Cancelar',
      searchPlaceholder: 'Buscar por ID, anilla, linaje, criador o wilaya...',
      allWilayas: 'Todas las wilayas',
      allOrigins: 'Todos los orígenes',
      resultsCount: 'registros',
      emptyMsg: 'No hay registros que coincidan con la búsqueda actual.',
      formTitle: 'Registrar nueva ave o linaje en Argelia',
      saveBtn: 'Guardar registro',
      observationsTitle: 'Bitácora de observaciones',
      addObsBtn: 'Añadir observación',
      linkedCodesTitle: 'Grabaciones vinculadas:',
    },
    submit: {
      h2: 'Subir nueva grabación de audio',
      lead: 'Envíe una grabación de campo o cría con datos de ubicación, especie y licencia para inspección espectral y moderación.',
      speciesLabel: 'Especie biológica *',
      sectionLabel: 'Sección en la fonoteca',
      vocalizationLabel: 'Tipo de vocalización',
      originLabel: 'Origen del ave',
      countryLabel: 'País',
      wilayaLabel: 'Wilaya / Región *',
      titleLabel: 'Título descriptivo *',
      recordistLabel: 'Grabador / Colaborador *',
      sourceLabel: 'Fuente o asociación',
      licenseLabel: 'Licencia de publicación',
      ringLabel: 'Número de anilla (opcional)',
      altitudeLabel: 'Altitud (metros)',
      notesLabel: 'Notas acústicas y ecológicas',
      audioSectionTitle: 'Archivo de audio o grabación directa',
      uploadFileBtn: 'Subir archivo (WAV / MP3 / OGG)',
      recordMicStart: 'Grabar con micrófono',
      recordMicStop: 'Detener grabación',
      submitBtn: 'Enviar a revisión',
      submittingBtn: 'Enviando...',
      successTitle: 'Grabación enviada con éxito a la cola de revisión',
    },
    review: {
      h2: 'Moderación de contribuciones de audio',
      lead: 'Revise la calidad del audio, verifique el espectrograma y la taxonomía, y apruebe grabaciones para su publicación.',
      emptyTitle: 'No hay grabaciones pendientes en la cola de revisión.',
      emptyDesc: 'Todas las contribuciones han sido revisadas, o puede subir una nueva para probar.',
      approveBtn: 'Aprobar y publicar',
      rejectBtn: 'Rechazar',
      gradeLabel: 'Calidad asignada',
      notesPlaceholder: 'Notas del revisor (opcional)...',
    },
    account: {
      h2: 'Cuenta de miembro y contribuciones',
      lead: 'Gestione su ficha de miembro en chard-dz y consulte sus grabaciones, registros y notas del léxico.',
      signInGoogle: 'Iniciar sesión con Google',
      signOut: 'Cerrar sesión',
      editProfile: 'Editar perfil',
      saveProfile: 'Guardar cambios',
      createProfile: 'Crear cuenta de miembro',
      displayNameLabel: 'Nombre completo o alias científico *',
      wilayaLabel: 'Wilaya *',
      specialtyLabel: 'Especialidad *',
      associationLabel: 'Asociación o club (opcional)',
      ringCodeLabel: 'Código de anilla de criador (opcional)',
      bioLabel: 'Biografía e intereses bioacústicos',
      myRecordingsTitle: 'Mis grabaciones de audio',
      myRegistryTitle: 'Mis entradas en el registro argelino',
      myLexiconTitle: 'Mis notas en el léxico',
      submitRecBtn: 'Subir grabación',
      openRegistryBtn: 'Registro argelino',
    },
    errorBoundary: {
      title: 'Aviso de visualización',
      defaultMsg: 'No se pudo mostrar esta vista temporalmente. Inténtelo de nuevo.',
      permissionMsg: 'Permisos insuficientes para completar esta operación.',
      retryBtn: 'Reintentar',
    },
  },
};
