/* User-facing copy for both languages. One translation source per string. */

export const T = {
  en: {
    skip: "Skip to main content",
    topbarNote: "Public pharmacy record",
    topbarNoLogin: "No login required",
    orderShort: "Order: 01 Oct 2026",
    langLabel: "Language",
    langEn: "English",
    langHi: "हिंदी",
    menuToggle: "Sections",
    menuClose: "Close sections",
    navAria: "Primary",
    nav: {
      licence: "Licence",
      pharmacists: "Pharmacists",
      stock: "Weekly stock",
      prices: "Price list",
      poster: "Counter poster",
      corrections: "Corrections",
      order: "The order"
    },
    navCall: "Corrections",
    mastheadLeftA: "Lucknow edition",
    mastheadLeftB: "Gomti Nagar",
    mastheadRightA: "Demonstration record",
    mastheadRightB: "Sample data",
    brandSub: "Public record · Gomti Nagar, Lucknow",
    demoBadge: "Demonstration record · sample data",

    /* Record page — hero */
    heroKicker: "Public pharmacy record · Gomti Nagar, Lucknow",
    heroLede:
      "Licence, pharmacists, weekly stock and medicine prices — published in the public interest under the Uttar Pradesh FDA order dated 1 October 2026.",
    heroNote: "Fictional pharmacy. Sample data throughout.",
    licenceTitle: "Licence details",
    licenceTag: "As on the licence",
    holderLabel: "Licence holder",
    numbersLabel: "Licence numbers",
    premisesLabel: "Licensed premises",
    licenceFoot:
      "Published as on the licence. To report an error, call the corrections line.",

    statForms: "Licence forms",
    statFormsSub: "Forms 20, 21 and 20F",
    statPharmacists: "Appointed pharmacists",
    statPharmacistsSub: "Every pharmacist, listed below",
    statStock: "Weekly stock lines",
    statStockSub: "{in} in stock · {low} low · {out} out",
    statPrices: "Price-list rows",
    statPricesSub: "Effective {date}",

    /* Pharmacists */
    pharmKicker: "The dispensary team",
    pharmTitle: "Appointed pharmacists",
    pharmIntro:
      "Every pharmacist appointed by the pharmacy, with a State Pharmacy Council registration number and a photograph published with recorded consent.",
    roleLabel: "Role",
    regLabel: "State Pharmacy Council registration no.",
    consentLabel: "Photo consent recorded",
    photoNote: "Stock photograph · illustrative only, demo mode",

    /* Stock */
    stockKicker: "Updated every Monday",
    stockTitle: "Weekly stock",
    stockIntro:
      "What is on the shelves this week. Quantities move daily, so treat this list as a guide and call before you travel.",
    lastUpdated: "Last updated",
    nextRefresh: "Next refresh",
    cadence: "Refreshed every Monday.",
    stockSearchLabel: "Search stock",
    stockSearchPlaceholder: "Search medicine, pack or category…",
    filterAll: "All",
    statusIn: "In stock",
    statusLow: "Low stock",
    statusOut: "Out of stock",
    colMedicine: "Medicine",
    colCategory: "Category",
    colStatus: "Status",
    stockCountTpl: "{shown} of {total} items shown",
    stockEmpty: "No medicines match your search and filters.",
    clear: "Clear search and filters",
    indicativeLead: "Stock levels are",
    indicativeStrong: "indicative — please call to confirm",
    indicativeTail: "before travelling.",
    stockDemo: "Sample stock data for demonstration, dated {date}.",

    /* Price list */
    priceKicker: "Prescribed format · Direction 3",
    priceTitle: "Hospital price list",
    priceIntro:
      "Prices per pack in Indian Rupees. This pharmacy operates inside Awadh Multispeciality Hospital, so it publishes its price list in the format the order prescribes.",
    effectiveLabel: "Effective date",
    ptrTerm: "PTR — Price to Retail (Hospital)",
    ptrDef:
      "The rate at which the hospital pharmacy purchases medicines from the manufacturer or marketer.",
    ptcTerm: "PTC — Price to Consumer",
    ptcDef:
      "The price fixed by the hospital pharmacy for sale to the patient.",
    priceSearchLabel: "Search price list",
    priceSearchPlaceholder: "Search manufacturer, brand or generic name…",
    colManufacturer: "Manufacturer name",
    colBrand: "Brand name",
    colGeneric: "Generic drug name",
    colPtr: "PTR: Price to Retail (Hospital)",
    colPtc: "PTC: Price to Consumer",
    priceCountTpl: "{shown} of {total} rows shown",
    priceEmpty: "No price-list rows match your search.",
    priceCaption: "Hospital price list, effective {date}",
    priceNote: "Prices are per pack, in Indian Rupees (INR), with two decimals.",
    priceDemo:
      "Fictional sample data — not an offer. The effective date is illustrative.",
    priceScrollLabel: "Hospital price list table, scrollable on narrow screens",
    priceScrollHint: "Scroll sideways to see all five columns.",

    /* Poster section */
    posterKicker: "At the counter",
    posterTitle: "Counter poster & QR",
    posterIntro:
      "A printable A4 poster for the counter. It carries the website URL, a QR code for the live record, all licence numbers, the full address and the corrections line — in English and Hindi.",
    posterBullets: [
      "A4 portrait · prints on one page at 100%",
      "Bilingual — English and Hindi",
      "The QR code opens this public record"
    ],
    posterBtnPrint: "Print poster",
    posterBtnPdf: "Download PDF (A4)",
    posterQrPng: "QR code · PNG",
    posterQrSvg: "QR code · SVG",
    posterCaption: "Counter poster preview · bilingual · A4 portrait",
    posterAlt:
      "Preview of the bilingual A4 counter poster for Awadh Hospital Pharmacy, with the public record URL and QR code.",

    /* Corrections */
    corrKicker: "Accuracy & updates",
    corrTitle: "Corrections and stock confirmation",
    corrIntro:
      "Call to report a wrong licence number, pharmacist detail, stock status or price — or to confirm stock before travelling.",
    corrPhoneLabel: "Corrections & stock confirmation",
    corrHoursLabel: "Hours",
    corrCall: "Call",
    corrEmailLabel: "Written corrections",
    corrDemo:
      "Demo placeholder number — replace with the pharmacy's own corrections line before going live.",
    corrEmailNote: "Placeholder address for records requests.",

    /* Order promo */
    orderKicker: "Why this record exists",
    orderTitle: "The UP FDA order, explained",
    orderIntro:
      "On 1 October 2026, the Food Safety and Drug Administration, Uttar Pradesh directed every pharmacy to publish its licence, pharmacist and weekly stock details online, and hospital pharmacies to publish their price list. Read the full order transcript with a map of where each direction is answered on this site.",
    orderBtn: "Read the order transcript",
    orderNote: "Reference transcript · the signed original prevails.",
    orderQuote:
      "“Every retailer and dealer shall display the price list … at a conspicuous place on the premises where he carries on business.”",
    orderQuoteCite: "DPCO, 2013 · Paragraph 25",

    /* Footer */
    footerTagline:
      "Public record for Awadh Hospital Pharmacy, Gomti Nagar, Lucknow.",
    footerColRecord: "This record",
    footerColResources: "Resources",
    footerColContact: "Contact",
    footerTrust: "No login · No cookies · No tracking",
    footerDisclosure:
      "Fictional pharmacy and fictional data. Not affiliated with the Government of Uttar Pradesh; not an official publication.",
    footerCopyright:
      "Awadh Hospital Pharmacy · Demo site · Updated {date}",
    footerLangLink: "Read this record in Hindi",
    footerOrder: "Order transcript",
    footerCorrections: "Corrections & stock confirmation",

    /* Order page */
    orderPageTitle:
      "Order dated 1 October 2026 — Reference transcript | Awadh Hospital Pharmacy",
    orderPageDesc:
      "Reference transcript of the Uttar Pradesh Food Safety and Drug Administration order dated 1 October 2026, with a map of where each direction is answered on the public record.",
    orderPageKicker: "Reference document · UP FDA",
    orderPageH1: "Order dated 1 October 2026",
    orderPageSub:
      "Food Safety and Drug Administration, Uttar Pradesh · Letter No. F.S.D.A./A.K./2026-27/838",
    orderRefNote:
      "Reference transcript, not a facsimile. This page reproduces the order wording as supplied; formatting is adapted. Verify against the signed original — if anything differs, the signed original prevails. This is not an official Government of Uttar Pradesh publication and implies no government affiliation.",
    orderPrint: "Print this page",
    orderMapKicker: "From the order to this site",
    orderMapTitle: "Where each direction is answered",
    orderMapIntro:
      "Each direction in the order has an owner section on the public record. The order text itself is reproduced verbatim in English below.",
    orderMapColOrder: "Provision of the order",
    orderMapColWhere: "Where to find it on the public record",
    orderMapRows: [
      {
        provision: "DPCO, 2013, paragraph 25 — price list displayed at a conspicuous place",
        where: "Hospital price list",
        href: "pharmacy/#prices"
      },
      {
        provision: "Direction 1 — public website: licence details, appointed pharmacists, weekly stock",
        where: "Licence details · Appointed pharmacists · Weekly stock",
        href: "pharmacy/#licence"
      },
      {
        provision: "Direction 2 — information to be updated regularly",
        where: "Dated weekly stock and price list",
        href: "pharmacy/#stock"
      },
      {
        provision: "Direction 3 — hospital price list in the prescribed format, with PTR and PTC",
        where: "Hospital price list and definitions",
        href: "pharmacy/#prices"
      },
      {
        provision: "Direction 4 — website URL at the counter, app or QR code",
        where: "Counter poster & QR",
        href: "pharmacy/#poster"
      }
    ],
    orderTranscriptLabel: "The order, verbatim",
    orderTranscriptNote:
      "Official order wording, reproduced in English exactly as supplied. Formatting is adapted; this transcript is not a facsimile.",
    orderBack: "Back to the public record",
    orderFooterNote:
      "Reference transcript · Not an official Government of Uttar Pradesh publication.",
    orderPrintHeader: "Reference transcript · Order dated 1 October 2026 · UP FDA",

    /* Poster page chrome */
    posterPageTitle: "Counter poster (A4, bilingual) — Awadh Hospital Pharmacy",
    posterPageDesc:
      "Printable bilingual A4 counter poster for Awadh Hospital Pharmacy with the public record URL, QR code, licence numbers, address and corrections phone.",
    posterToolbarKicker: "Counter poster · A4 portrait",
    posterToolbarTitle: "Print and place at the counter",
    posterToolbarNote:
      "Print at 100% on A4. The poster is bilingual (English and Hindi) and carries the QR code and URL for the live public record. The language switch changes the surrounding page only.",
    posterBack: "Back to the public record",

    /* 404 */
    notFoundTitle: "Page not found",
    notFoundText: "This page does not exist on the public record.",
    notFoundBtn: "Go to the public record"
  },

  hi: {
    skip: "मुख्य सामग्री पर जाएँ",
    topbarNote: "सार्वजनिक फार्मेसी रिकॉर्ड",
    topbarNoLogin: "लॉगिन की आवश्यकता नहीं",
    orderShort: "आदेश: 01 अक्टूबर 2026",
    langLabel: "भाषा",
    langEn: "English",
    langHi: "हिंदी",
    menuToggle: "अनुभाग",
    menuClose: "अनुभाग बंद करें",
    navAria: "मुख्य मेनू",
    nav: {
      licence: "लाइसेंस",
      pharmacists: "फार्मासिस्ट",
      stock: "साप्ताहिक स्टॉक",
      prices: "मूल्य सूची",
      poster: "काउंटर पोस्टर",
      corrections: "सुधार",
      order: "आदेश"
    },
    navCall: "सुधार",
    mastheadLeftA: "लखनऊ संस्करण",
    mastheadLeftB: "गोमती नगर",
    mastheadRightA: "प्रदर्शन रिकॉर्ड",
    mastheadRightB: "नमूना डेटा",
    brandSub: "सार्वजनिक रिकॉर्ड · गोमती नगर, लखनऊ",
    demoBadge: "प्रदर्शन रिकॉर्ड · नमूना डेटा",

    heroKicker: "सार्वजनिक फार्मेसी रिकॉर्ड · गोमती नगर, लखनऊ",
    heroLede:
      "लाइसेंस, फार्मासिस्ट, साप्ताहिक स्टॉक और दवाओं की कीमतें — उत्तर प्रदेश खाद्य सुरक्षा एवं औषधि प्रशासन के 1 अक्टूबर 2026 के आदेश के अंतर्गत जनहित में प्रकाशित।",
    heroNote: "काल्पनिक फार्मेसी। सभी विवरण नमूना डेटा हैं।",
    licenceTitle: "लाइसेंस विवरण",
    licenceTag: "लाइसेंस के अनुसार",
    holderLabel: "लाइसेंस धारक",
    numbersLabel: "लाइसेंस नंबर",
    premisesLabel: "लाइसेंस प्राप्त परिसर",
    licenceFoot:
      "लाइसेंस के अनुसार प्रकाशित। किसी त्रुटि की सूचना के लिए सुधार नंबर पर कॉल करें।",

    statForms: "लाइसेंस फॉर्म",
    statFormsSub: "फॉर्म 20, 21 और 20F",
    statPharmacists: "नियुक्त फार्मासिस्ट",
    statPharmacistsSub: "प्रत्येक फार्मासिस्ट, नीचे सूचीबद्ध",
    statStock: "साप्ताहिक स्टॉक पंक्तियाँ",
    statStockSub: "{in} उपलब्ध · {low} सीमित · {out} अनुपलब्ध",
    statPrices: "मूल्य सूची पंक्तियाँ",
    statPricesSub: "प्रभावी {date}",

    pharmKicker: "फार्मेसी टीम",
    pharmTitle: "नियुक्त फार्मासिस्ट",
    pharmIntro:
      "फार्मेसी द्वारा नियुक्त प्रत्येक फार्मासिस्ट — राज्य फार्मेसी परिषद पंजीकरण संख्या और दर्ज सहमति के साथ प्रकाशित तस्वीर के साथ।",
    roleLabel: "पद",
    regLabel: "राज्य फार्मेसी परिषद पंजीकरण संख्या",
    consentLabel: "तस्वीर के लिए सहमति दर्ज",
    photoNote: "स्टॉक तस्वीर · केवल उदाहरण हेतु, डेमो मोड",

    stockKicker: "हर सोमवार अद्यतन",
    stockTitle: "साप्ताहिक स्टॉक",
    stockIntro:
      "इस सप्ताह उपलब्ध दवाइयाँ। मात्रा प्रतिदिन बदलती है, इसलिए इस सूची को केवल मार्गदर्शक मानें और यात्रा से पहले फोन करके पुष्टि करें।",
    lastUpdated: "अंतिम बार अपडेट",
    nextRefresh: "अगला अपडेट",
    cadence: "हर सोमवार को अद्यतन किया जाता है।",
    stockSearchLabel: "स्टॉक खोजें",
    stockSearchPlaceholder: "दवा, पैक या श्रेणी खोजें…",
    filterAll: "सभी",
    statusIn: "स्टॉक में उपलब्ध",
    statusLow: "सीमित स्टॉक",
    statusOut: "स्टॉक में नहीं",
    colMedicine: "दवा",
    colCategory: "श्रेणी",
    colStatus: "स्थिति",
    stockCountTpl: "{total} में से {shown} पंक्तियाँ दिखाई गईं",
    stockEmpty: "आपकी खोज और फ़िल्टर से मेल खाती कोई दवा नहीं मिली।",
    clear: "खोज और फ़िल्टर हटाएँ",
    indicativeLead: "स्टॉक की जानकारी",
    indicativeStrong: "सांकेतिक है — पुष्टि के लिए कृपया फोन करें",
    indicativeTail: "और यात्रा से पहले पुष्टि कर लें।",
    stockDemo: "प्रदर्शन के लिए नमूना स्टॉक डेटा, दिनांक {date}।",

    priceKicker: "निर्धारित प्रारूप · निदेश 3",
    priceTitle: "अस्पताल मूल्य सूची",
    priceIntro:
      "मूल्य प्रति पैक, भारतीय रुपयों में। यह फार्मेसी अवध मल्टीस्पेशलिटी हॉस्पिटल के परिसर में संचालित होती है, इसलिए आदेश में निर्धारित प्रारूप में अपनी मूल्य सूची प्रकाशित करती है।",
    effectiveLabel: "प्रभावी तिथि",
    ptrTerm: "PTR — खुदरा विक्रेता मूल्य (अस्पताल)",
    ptrDef:
      "वह दर जिस पर अस्पताल फार्मेसी निर्माता/विपणक से दवाइयाँ खरीदती है।",
    ptcTerm: "PTC — उपभोक्ता मूल्य",
    ptcDef:
      "वह मूल्य जो अस्पताल फार्मेसी रोगी को बिक्री के लिए तय करती है।",
    priceSearchLabel: "मूल्य सूची खोजें",
    priceSearchPlaceholder: "निर्माता, ब्रांड या जेनेरिक नाम खोजें…",
    colManufacturer: "निर्माता का नाम",
    colBrand: "ब्रांड का नाम",
    colGeneric: "जेनेरिक दवा का नाम",
    colPtr: "PTR: खुदरा विक्रेता मूल्य (अस्पताल)",
    colPtc: "PTC: उपभोक्ता मूल्य",
    priceCountTpl: "{total} में से {shown} पंक्तियाँ दिखाई गईं",
    priceEmpty: "आपकी खोज से मेल खाती कोई मूल्य पंक्ति नहीं मिली।",
    priceCaption: "अस्पताल मूल्य सूची, प्रभावी {date}",
    priceNote: "मूल्य प्रति पैक, भारतीय रुपयों (INR) में, दो दशमलव स्थानों के साथ।",
    priceDemo:
      "काल्पनिक नमूना डेटा — यह कोई प्रस्ताव नहीं है। प्रभावी तिथि केवल उदाहरण के लिए है।",
    priceScrollLabel: "अस्पताल मूल्य सूची तालिका, संकरी स्क्रीन पर स्क्रॉल करने योग्य",
    priceScrollHint: "सभी पाँच कॉलम देखने के लिए बगल में स्क्रॉल करें।",

    posterKicker: "काउंटर पर",
    posterTitle: "काउंटर पोस्टर और QR",
    posterIntro:
      "काउंटर के लिए मुद्रण योग्य A4 पोस्टर। इसमें वेबसाइट URL, लाइव रिकॉर्ड का QR कोड, सभी लाइसेंस नंबर, पूरा पता और सुधार नंबर अंग्रेज़ी और हिंदी दोनों में दिए गए हैं।",
    posterBullets: [
      "A4 पोर्ट्रेट · 100% पर एक ही पृष्ठ में प्रिंट",
      "द्विभाषी — अंग्रेज़ी और हिंदी",
      "QR कोड सीधे यह सार्वजनिक रिकॉर्ड खोलता है"
    ],
    posterBtnPrint: "पोस्टर प्रिंट करें",
    posterBtnPdf: "PDF डाउनलोड करें (A4)",
    posterQrPng: "QR कोड · PNG",
    posterQrSvg: "QR कोड · SVG",
    posterCaption: "काउंटर पोस्टर पूर्वावलोकन · द्विभाषी · A4 पोर्ट्रेट",
    posterAlt:
      "अवध हॉस्पिटल फार्मेसी के द्विभाषी A4 काउंटर पोस्टर का पूर्वावलोकन, जिसमें सार्वजनिक रिकॉर्ड का URL और QR कोड है।",

    corrKicker: "सटीकता और अद्यतन",
    corrTitle: "सुधार और स्टॉक की पुष्टि",
    corrIntro:
      "गलत लाइसेंस नंबर, फार्मासिस्ट विवरण, स्टॉक स्थिति या मूल्य की सूचना देने के लिए — या यात्रा से पहले स्टॉक की पुष्टि के लिए — कॉल करें।",
    corrPhoneLabel: "सुधार और स्टॉक की पुष्टि",
    corrHoursLabel: "समय",
    corrCall: "कॉल करें",
    corrEmailLabel: "लिखित सुधार",
    corrDemo:
      "डेमो के लिए प्लेसहोल्डर नंबर — लाइव करने से पहले फार्मेसी का अपना सुधार नंबर लगाएँ।",
    corrEmailNote: "रिकॉर्ड संबंधी अनुरोधों के लिए प्लेसहोल्डर पता।",

    orderKicker: "यह रिकॉर्ड क्यों मौजूद है",
    orderTitle: "यूपी एफडीए आदेश, सरल भाषा में",
    orderIntro:
      "1 अक्टूबर 2026 को उत्तर प्रदेश खाद्य सुरक्षा एवं औषधि प्रशासन ने सभी फार्मेसियों को लाइसेंस, फार्मासिस्ट और साप्ताहिक स्टॉक की जानकारी ऑनलाइन प्रकाशित करने तथा अस्पताल फार्मेसियों को मूल्य सूची प्रकाशित करने का निदेश दिया। पूरा आदेश पढ़ें और देखें कि इस साइट पर हर निदेश का उत्तर कहाँ है।",
    orderBtn: "आदेश का प्रतिलेख पढ़ें",
    orderNote: "संदर्भ प्रतिलेख · हस्ताक्षरित मूल प्रति ही अंतिम है।",
    orderQuote:
      "“Every retailer and dealer shall display the price list … at a conspicuous place on the premises where he carries on business.”",
    orderQuoteCite: "DPCO, 2013 · अनुच्छेद 25 · मूल पाठ अंग्रेज़ी में",

    footerTagline:
      "अवध हॉस्पिटल फार्मेसी, गोमती नगर, लखनऊ का सार्वजनिक रिकॉर्ड।",
    footerColRecord: "यह रिकॉर्ड",
    footerColResources: "संसाधन",
    footerColContact: "संपर्क",
    footerTrust: "लॉगिन नहीं · कुकीज़ नहीं · ट्रैकिंग नहीं",
    footerDisclosure:
      "काल्पनिक फार्मेसी और काल्पनिक डेटा। उत्तर प्रदेश सरकार से कोई संबंध नहीं; यह कोई आधिकारिक प्रकाशन नहीं है।",
    footerCopyright:
      "अवध हॉस्पिटल फार्मेसी · डेमो साइट · अद्यतन {date}",
    footerLangLink: "Read this record in English",
    footerOrder: "आदेश का प्रतिलेख",
    footerCorrections: "सुधार और स्टॉक की पुष्टि",

    orderPageTitle: "1 अक्टूबर 2026 का आदेश — संदर्भ प्रतिलेख | अवध हॉस्पिटल फार्मेसी",
    orderPageDesc:
      "उत्तर प्रदेश खाद्य सुरक्षा एवं औषधि प्रशासन के 1 अक्टूबर 2026 के आदेश का संदर्भ प्रतिलेख, और इस साइट पर हर निदेश का उत्तर कहाँ है, इसकी तालिका।",
    orderPageKicker: "संदर्भ दस्तावेज़ · यूपी एफडीए",
    orderPageH1: "आदेश दिनांक 1 अक्टूबर 2026",
    orderPageSub:
      "खाद्य सुरक्षा एवं औषधि प्रशासन, उत्तर प्रदेश · पत्र संख्या F.S.D.A./A.K./2026-27/838",
    orderRefNote:
      "संदर्भ प्रतिलेख, प्रतिलिपि नहीं। यह पृष्ठ आदेश के शब्दों को प्राप्त रूप में दोहराता है; स्वरूपण अनुकूलित है। हस्ताक्षरित मूल प्रति से मिलान करें — किसी भी अंतर की स्थिति में हस्ताक्षरित मूल प्रति ही अंतिम होगी। यह उत्तर प्रदेश सरकार का आधिकारिक प्रकाशन नहीं है और सरकार से किसी संबंध का दावा नहीं करता।",
    orderPrint: "यह पृष्ठ प्रिंट करें",
    orderMapKicker: "आदेश से इस साइट तक",
    orderMapTitle: "हर निदेश का उत्तर कहाँ है",
    orderMapIntro:
      "आदेश के प्रत्येक निदेश के लिए सार्वजनिक रिकॉर्ड पर एक समर्पित अनुभाग है। आदेश का मूल पाठ नीचे अंग्रेज़ी में जैसा प्राप्त हुआ वैसा ही दिया गया है।",
    orderMapColOrder: "आदेश का प्रावधान",
    orderMapColWhere: "सार्वजनिक रिकॉर्ड पर कहाँ देखें",
    orderMapRows: [
      {
        provision: "DPCO, 2013, अनुच्छेद 25 — मूल्य सूची व्यवसाय के परिसर में दृश्य स्थान पर प्रदर्शित",
        where: "अस्पताल मूल्य सूची",
        href: "pharmacy/#prices"
      },
      {
        provision: "निदेश 1 — सार्वजनिक वेबसाइट: लाइसेंस विवरण, नियुक्त फार्मासिस्ट, साप्ताहिक स्टॉक",
        where: "लाइसेंस विवरण · नियुक्त फार्मासिस्ट · साप्ताहिक स्टॉक",
        href: "pharmacy/#licence"
      },
      {
        provision: "निदेश 2 — जानकारी नियमित रूप से अद्यतन की जाए",
        where: "तिथि सहित साप्ताहिक स्टॉक और मूल्य सूची",
        href: "pharmacy/#stock"
      },
      {
        provision: "निदेश 3 — निर्धारित प्रारूप में अस्पताल मूल्य सूची, PTR और PTC के साथ",
        where: "अस्पताल मूल्य सूची और परिभाषाएँ",
        href: "pharmacy/#prices"
      },
      {
        provision: "निदेश 4 — काउंटर पर वेबसाइट URL, ऐप या QR कोड",
        where: "काउंटर पोस्टर और QR",
        href: "pharmacy/#poster"
      }
    ],
    orderTranscriptLabel: "मूल आदेश (अंग्रेज़ी में, जैसा प्राप्त हुआ)",
    orderTranscriptNote:
      "आदेश का आधिकारिक पाठ केवल अंग्रेज़ी में, जैसा प्राप्त हुआ वैसा ही दिया गया है। स्वरूपण अनुकूलित है; यह प्रतिलेख प्रतिलिपि नहीं है और किसी आधिकारिक हिंदी अनुवाद का दावा नहीं करता।",
    orderBack: "सार्वजनिक रिकॉर्ड पर लौटें",
    orderFooterNote:
      "संदर्भ प्रतिलेख · उत्तर प्रदेश सरकार का आधिकारिक प्रकाशन नहीं।",
    orderPrintHeader: "संदर्भ प्रतिलेख · आदेश दिनांक 1 अक्टूबर 2026 · यूपी एफडीए",

    posterPageTitle: "काउंटर पोस्टर (A4, द्विभाषी) — अवध हॉस्पिटल फार्मेसी",
    posterPageDesc:
      "अवध हॉस्पिटल फार्मेसी के लिए मुद्रण योग्य द्विभाषी A4 काउंटर पोस्टर, जिसमें सार्वजनिक रिकॉर्ड का URL, QR कोड, लाइसेंस नंबर, पता और सुधार फोन है।",
    posterToolbarKicker: "काउंटर पोस्टर · A4 पोर्ट्रेट",
    posterToolbarTitle: "प्रिंट करें और काउंटर पर लगाएँ",
    posterToolbarNote:
      "A4 पर 100% पर प्रिंट करें। पोस्टर द्विभाषी (अंग्रेज़ी और हिंदी) है और इसमें लाइव सार्वजनिक रिकॉर्ड का QR कोड और URL है। भाषा बदलने से केवल आसपास का पृष्ठ बदलता है।",
    posterBack: "सार्वजनिक रिकॉर्ड पर लौटें",

    notFoundTitle: "पृष्ठ नहीं मिला",
    notFoundText: "यह पृष्ठ सार्वजनिक रिकॉर्ड पर मौजूद नहीं है।",
    notFoundBtn: "सार्वजनिक रिकॉर्ड पर जाएँ"
  }
};
