import type { Lang } from './utils';
import type { Day } from '../data/clinic';
import type { categories } from '../content.config';

/** Interface strings shared across pages. Page-specific copy lives in each view. */
const el = {
  'nav.home': 'Αρχική',
  'nav.about': 'Το ιατρείο',
  'nav.treatments': 'Θεραπείες',
  'nav.cases': 'Περιστατικά',
  'nav.visit': 'Η επίσκεψή σας',
  'nav.contact': 'Επικοινωνία',
  'nav.privacy': 'Απόρρητο',
  'nav.main': 'Κύρια πλοήγηση',
  'nav.breadcrumb': 'Διαδρομή',

  'a11y.skip': 'Μετάβαση στο περιεχόμενο',
  'a11y.menu': 'Μενού',
  'a11y.close': 'Κλείσιμο',
  'a11y.newTab': '(ανοίγει σε νέα καρτέλα)',

  'lang.label': 'Γλώσσα',
  'lang.switchTo': 'English',
  'lang.switchToShort': 'EN',

  'cta.call': 'Κλήση',
  'cta.callUs': 'Καλέστε μας',
  'cta.callForAppointment': 'Για ραντεβού, καλέστε μας',
  'cta.directions': 'Οδηγίες',
  'cta.openMaps': 'Άνοιγμα στους Χάρτες Google',
  'cta.email': 'Email',
  'cta.hours': 'Ωράριο',

  'hours.title': 'Ωράριο λειτουργίας',
  'hours.closed': 'Κλειστά',
  'hours.byAppointment': 'Οι επισκέψεις γίνονται κατόπιν ραντεβού.',

  'placeholder.notice':
    'Δοκιμαστική έκδοση. Ορισμένες φωτογραφίες και τα κλινικά περιστατικά είναι ενδεικτικά και θα αντικατασταθούν.',
  'placeholder.badge': 'Ενδεικτικό',
  'placeholder.case':
    'Ενδεικτικό περιστατικό. Οι εικόνες είναι εικονογραφήσεις και τα στοιχεία είναι παραδείγματα, όχι πραγματικός ασθενής.',

  'cases.filterLabel': 'Φιλτράρισμα ανά κατηγορία',
  'cases.all': 'Όλα',
  'cases.count.one': '1 περιστατικό',
  'cases.count.many': '{n} περιστατικά',
  'cases.before': 'Πριν',
  'cases.after': 'Μετά',
  'cases.compare': 'Σύγκριση',
  'cases.sliderLabel': 'Σύγκριση πριν και μετά. Αριστερά το πριν, δεξιά το μετά.',
  'cases.sliderValue': '{n}% μετά',
  'cases.sliderHint': 'Σύρετε, πατήστε τα κουμπιά ή χρησιμοποιήστε τα βελάκια.',
  'cases.show': 'Εμφάνιση εικόνας',
  'cases.view': 'Δείτε το περιστατικό',
  'cases.facts': 'Στοιχεία θεραπείας',
  'cases.treatment': 'Θεραπεία',
  'cases.visits': 'Επισκέψεις',
  'cases.duration': 'Διάρκεια',
  'cases.shade': 'Χρώμα (VITA)',
  'cases.teeth': 'Δόντια',
  'cases.teethMap': 'Δόντια που αντιμετωπίστηκαν, σε αρίθμηση FDI: {list}',
  'cases.upper': 'Άνω γνάθος',
  'cases.lower': 'Κάτω γνάθος',
  'cases.concern': 'Το αίτημα',
  'cases.plan': 'Το σχέδιο',
  'cases.result': 'Το αποτέλεσμα',
  'cases.gallery': 'Περισσότερες λήψεις',
  'cases.enlarge': 'Μεγέθυνση εικόνας',
  'cases.prev': 'Προηγούμενο περιστατικό',
  'cases.next': 'Επόμενο περιστατικό',
  'cases.similar': 'Σας ενδιαφέρει κάτι παρόμοιο;',
  'cases.similarText':
    'Κάθε περίπτωση είναι διαφορετική. Καλέστε μας για να κλείσουμε μια εξέταση και να συζητήσουμε τις επιλογές σας.',
  'cases.disclaimer':
    'Τα αποτελέσματα διαφέρουν από άτομο σε άτομο. Οι φωτογραφίες δημοσιεύονται με τη γραπτή συγκατάθεση των ασθενών.',
  'cases.aboutTreatment': 'Σχετικά με τη θεραπεία',

  'tr.whatItIs': 'Τι είναι',
  'tr.whoFor': 'Για ποιον είναι',
  'tr.howItWorks': 'Πώς γίνεται',
  'tr.aftercare': 'Μετά τη θεραπεία',
  'tr.relatedCases': 'Σχετικά περιστατικά',
  'tr.noCases': 'Δεν υπάρχουν ακόμη δημοσιευμένα περιστατικά για αυτή τη θεραπεία.',
  'tr.disclaimer':
    'Γενικές πληροφορίες. Δεν αντικαθιστούν την εξέταση: το κατάλληλο σχέδιο θεραπείας ορίζεται μετά από διάγνωση.',
  'tr.more': 'Άλλες θεραπείες',
  'tr.learnMore': 'Περισσότερα',
  'tr.partner': 'Με συνεργάτη ειδικό',

  'footer.legal': 'Νομικά',
  'footer.contact': 'Επικοινωνία',
  'footer.explore': 'Πλοήγηση',
  'footer.rights': 'Με επιφύλαξη παντός δικαιώματος.',
} as const;

type Key = keyof typeof el;

const en: Record<Key, string> = {
  'nav.home': 'Home',
  'nav.about': 'About',
  'nav.treatments': 'Treatments',
  'nav.cases': 'Cases',
  'nav.visit': 'Your visit',
  'nav.contact': 'Contact',
  'nav.privacy': 'Privacy',
  'nav.main': 'Main navigation',
  'nav.breadcrumb': 'Breadcrumb',

  'a11y.skip': 'Skip to content',
  'a11y.menu': 'Menu',
  'a11y.close': 'Close',
  'a11y.newTab': '(opens in a new tab)',

  'lang.label': 'Language',
  'lang.switchTo': 'Ελληνικά',
  'lang.switchToShort': 'ΕΛ',

  'cta.call': 'Call',
  'cta.callUs': 'Call us',
  'cta.callForAppointment': 'For an appointment, call us',
  'cta.directions': 'Directions',
  'cta.openMaps': 'Open in Google Maps',
  'cta.email': 'Email',
  'cta.hours': 'Hours',

  'hours.title': 'Opening hours',
  'hours.closed': 'Closed',
  'hours.byAppointment': 'Visits are by appointment.',

  'placeholder.notice':
    'Preview version. Some photos and the clinical cases are placeholders and will be replaced.',
  'placeholder.badge': 'Placeholder',
  'placeholder.case':
    'Example case. The images are illustrations and the details are examples, not a real patient.',

  'cases.filterLabel': 'Filter by category',
  'cases.all': 'All',
  'cases.count.one': '1 case',
  'cases.count.many': '{n} cases',
  'cases.before': 'Before',
  'cases.after': 'After',
  'cases.compare': 'Compare',
  'cases.sliderLabel': 'Compare before and after. Left shows before, right shows after.',
  'cases.sliderValue': '{n}% after',
  'cases.sliderHint': 'Drag, use the buttons, or use the arrow keys.',
  'cases.show': 'Show image',
  'cases.view': 'View case',
  'cases.facts': 'Treatment details',
  'cases.treatment': 'Treatment',
  'cases.visits': 'Visits',
  'cases.duration': 'Duration',
  'cases.shade': 'Shade (VITA)',
  'cases.teeth': 'Teeth',
  'cases.teethMap': 'Teeth treated, in FDI numbering: {list}',
  'cases.upper': 'Upper jaw',
  'cases.lower': 'Lower jaw',
  'cases.concern': 'The concern',
  'cases.plan': 'The plan',
  'cases.result': 'The result',
  'cases.gallery': 'More views',
  'cases.enlarge': 'Enlarge image',
  'cases.prev': 'Previous case',
  'cases.next': 'Next case',
  'cases.similar': 'Interested in something similar?',
  'cases.similarText':
    'Every mouth is different. Call us to book an examination and talk through your options.',
  'cases.disclaimer':
    'Results vary from person to person. Photographs are published with the patients’ written consent.',
  'cases.aboutTreatment': 'About this treatment',

  'tr.whatItIs': 'What it is',
  'tr.whoFor': 'Who it is for',
  'tr.howItWorks': 'How it works',
  'tr.aftercare': 'Afterwards',
  'tr.relatedCases': 'Related cases',
  'tr.noCases': 'No cases have been published for this treatment yet.',
  'tr.disclaimer':
    'General information only. It does not replace an examination: the right treatment plan is set after a diagnosis.',
  'tr.more': 'Other treatments',
  'tr.learnMore': 'Learn more',
  'tr.partner': 'With a partner specialist',

  'footer.legal': 'Legal',
  'footer.contact': 'Contact',
  'footer.explore': 'Explore',
  'footer.rights': 'All rights reserved.',
};

const dict = { el, en } as Record<Lang, Record<Key, string>>;

export function useT(lang: Lang) {
  return (key: Key, vars: Record<string, string | number> = {}) =>
    dict[lang][key].replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}

export const dayNames: Record<Lang, Record<Day, string>> = {
  el: {
    Mo: 'Δευτέρα',
    Tu: 'Τρίτη',
    We: 'Τετάρτη',
    Th: 'Πέμπτη',
    Fr: 'Παρασκευή',
    Sa: 'Σάββατο',
    Su: 'Κυριακή',
  },
  en: {
    Mo: 'Monday',
    Tu: 'Tuesday',
    We: 'Wednesday',
    Th: 'Thursday',
    Fr: 'Friday',
    Sa: 'Saturday',
    Su: 'Sunday',
  },
};

export const categoryNames: Record<Lang, Record<(typeof categories)[number], string>> = {
  el: {
    prevention: 'Πρόληψη',
    aesthetic: 'Αισθητική',
    restorative: 'Αποκατάσταση',
    implants: 'Εμφυτεύματα',
    orthodontics: 'Ορθοδοντική',
  },
  en: {
    prevention: 'Prevention',
    aesthetic: 'Aesthetic',
    restorative: 'Restorative',
    implants: 'Implants',
    orthodontics: 'Orthodontics',
  },
};
