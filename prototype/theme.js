// Material 3 color tokens — 4 palettes × {light, dark}.
// Tokens hand-derived from M3 Theme Builder for the 4 seed colors.

const PALETTES = {
  baseline: { label: 'Baseline', seed: '#6750A4',
    light: {
      primary:'#6750A4', onPrimary:'#FFFFFF', primaryContainer:'#EADDFF', onPrimaryContainer:'#21005D',
      secondary:'#625B71', secondaryContainer:'#E8DEF8', onSecondaryContainer:'#1D192B',
      tertiary:'#7D5260', tertiaryContainer:'#FFD8E4', onTertiaryContainer:'#31111D',
      error:'#B3261E', errorContainer:'#F9DEDC', onErrorContainer:'#410E0B',
      surface:'#FEF7FF', surfaceDim:'#DED8E1', surfaceBright:'#FEF7FF',
      surfaceContainerLowest:'#FFFFFF', surfaceContainerLow:'#F7F2FA',
      surfaceContainer:'#F3EDF7', surfaceContainerHigh:'#ECE6F0', surfaceContainerHighest:'#E6E0E9',
      surfaceVariant:'#E7E0EC', inverseSurface:'#322F35', inverseOnSurface:'#F5EFF7', inversePrimary:'#D0BCFF',
      onSurface:'#1D1B20', onSurfaceVariant:'#49454F',
      outline:'#79747E', outlineVariant:'#CAC4D0',
      scrim:'rgba(0,0,0,.4)',
    },
    dark: {
      primary:'#D0BCFF', onPrimary:'#381E72', primaryContainer:'#4F378B', onPrimaryContainer:'#EADDFF',
      secondary:'#CCC2DC', secondaryContainer:'#4A4458', onSecondaryContainer:'#E8DEF8',
      tertiary:'#EFB8C8', tertiaryContainer:'#633B48', onTertiaryContainer:'#FFD8E4',
      error:'#F2B8B5', errorContainer:'#8C1D18', onErrorContainer:'#F9DEDC',
      surface:'#141218', surfaceDim:'#141218', surfaceBright:'#3B383E',
      surfaceContainerLowest:'#0F0D13', surfaceContainerLow:'#1D1B20',
      surfaceContainer:'#211F26', surfaceContainerHigh:'#2B2930', surfaceContainerHighest:'#36343B',
      surfaceVariant:'#49454F', inverseSurface:'#E6E0E9', inverseOnSurface:'#322F35', inversePrimary:'#6750A4',
      onSurface:'#E6E0E9', onSurfaceVariant:'#CAC4D0',
      outline:'#938F99', outlineVariant:'#49454F',
      scrim:'rgba(0,0,0,.5)',
    }
  },
  indigo: { label: 'Indigo', seed: '#0061A4',
    light: {
      primary:'#0061A4', onPrimary:'#FFFFFF', primaryContainer:'#D1E4FF', onPrimaryContainer:'#001D36',
      secondary:'#535F70', secondaryContainer:'#D7E3F7', onSecondaryContainer:'#101C2B',
      tertiary:'#6B5778', tertiaryContainer:'#F2DAFF', onTertiaryContainer:'#251431',
      error:'#B3261E', errorContainer:'#F9DEDC', onErrorContainer:'#410E0B',
      surface:'#FDFCFF', surfaceDim:'#DBDCE0', surfaceBright:'#FDFCFF',
      surfaceContainerLowest:'#FFFFFF', surfaceContainerLow:'#F2F3F8',
      surfaceContainer:'#ECEFF4', surfaceContainerHigh:'#E6E9EF', surfaceContainerHighest:'#E0E3E9',
      surfaceVariant:'#DFE2EB', inverseSurface:'#2F3033', inverseOnSurface:'#F1F0F4', inversePrimary:'#9ECAFF',
      onSurface:'#1A1C1E', onSurfaceVariant:'#43474E',
      outline:'#73777F', outlineVariant:'#C3C6CF',
      scrim:'rgba(0,0,0,.4)',
    },
    dark: {
      primary:'#9ECAFF', onPrimary:'#003258', primaryContainer:'#00497D', onPrimaryContainer:'#D1E4FF',
      secondary:'#BBC7DB', secondaryContainer:'#3B4858', onSecondaryContainer:'#D7E3F7',
      tertiary:'#D6BEE4', tertiaryContainer:'#523F5F', onTertiaryContainer:'#F2DAFF',
      error:'#F2B8B5', errorContainer:'#8C1D18', onErrorContainer:'#F9DEDC',
      surface:'#101418', surfaceDim:'#101418', surfaceBright:'#36383C',
      surfaceContainerLowest:'#0B0F12', surfaceContainerLow:'#181C20',
      surfaceContainer:'#1D2024', surfaceContainerHigh:'#272A2F', surfaceContainerHighest:'#32353A',
      surfaceVariant:'#43474E', inverseSurface:'#E2E2E5', inverseOnSurface:'#2F3033', inversePrimary:'#0061A4',
      onSurface:'#E2E2E5', onSurfaceVariant:'#C3C6CF',
      outline:'#8D9199', outlineVariant:'#43474E',
      scrim:'rgba(0,0,0,.5)',
    }
  },
  forest: { label: 'Forest', seed: '#386A20',
    light: {
      primary:'#386A20', onPrimary:'#FFFFFF', primaryContainer:'#B7F397', onPrimaryContainer:'#042100',
      secondary:'#55624C', secondaryContainer:'#D9E7CB', onSecondaryContainer:'#121F0E',
      tertiary:'#19686A', tertiaryContainer:'#BDECEE', onTertiaryContainer:'#002021',
      error:'#B3261E', errorContainer:'#F9DEDC', onErrorContainer:'#410E0B',
      surface:'#F9FAF3', surfaceDim:'#D9DBD3', surfaceBright:'#F9FAF3',
      surfaceContainerLowest:'#FFFFFF', surfaceContainerLow:'#F3F4ED',
      surfaceContainer:'#EDEEE6', surfaceContainerHigh:'#E7E8E1', surfaceContainerHighest:'#E1E2DB',
      surfaceVariant:'#DFE4D7', inverseSurface:'#2D322C', inverseOnSurface:'#EFF1E9', inversePrimary:'#9CD67D',
      onSurface:'#1A1C18', onSurfaceVariant:'#43483F',
      outline:'#73796E', outlineVariant:'#C3C8BC',
      scrim:'rgba(0,0,0,.4)',
    },
    dark: {
      primary:'#9CD67D', onPrimary:'#0E3900', primaryContainer:'#205107', onPrimaryContainer:'#B7F397',
      secondary:'#BDCBB0', secondaryContainer:'#3D4A36', onSecondaryContainer:'#D9E7CB',
      tertiary:'#A1CFD2', tertiaryContainer:'#004F51', onTertiaryContainer:'#BDECEE',
      error:'#F2B8B5', errorContainer:'#8C1D18', onErrorContainer:'#F9DEDC',
      surface:'#10130E', surfaceDim:'#10130E', surfaceBright:'#363A33',
      surfaceContainerLowest:'#0B0E09', surfaceContainerLow:'#181B16',
      surfaceContainer:'#1D201B', surfaceContainerHigh:'#272B25', surfaceContainerHighest:'#32362F',
      surfaceVariant:'#43483F', inverseSurface:'#E2E3DB', inverseOnSurface:'#2D322C', inversePrimary:'#386A20',
      onSurface:'#E2E3DB', onSurfaceVariant:'#C3C8BC',
      outline:'#8D9388', outlineVariant:'#43483F',
      scrim:'rgba(0,0,0,.5)',
    }
  },
  coral: { label: 'Material You', seed: '#984716',
    light: {
      primary:'#984716', onPrimary:'#FFFFFF', primaryContainer:'#FFDBC9', onPrimaryContainer:'#341000',
      secondary:'#765849', secondaryContainer:'#FFDBC9', onSecondaryContainer:'#2B160A',
      tertiary:'#666032', tertiaryContainer:'#EEE5AB', onTertiaryContainer:'#1F1C00',
      error:'#B3261E', errorContainer:'#F9DEDC', onErrorContainer:'#410E0B',
      surface:'#FFF8F6', surfaceDim:'#E5D9D3', surfaceBright:'#FFF8F6',
      surfaceContainerLowest:'#FFFFFF', surfaceContainerLow:'#FBF1EC',
      surfaceContainer:'#F5EDE9', surfaceContainerHigh:'#EFE7E3', surfaceContainerHighest:'#E9E1DD',
      surfaceVariant:'#F4DED2', inverseSurface:'#372F2A', inverseOnSurface:'#FEEEE6', inversePrimary:'#FFB68F',
      onSurface:'#201A18', onSurfaceVariant:'#52443C',
      outline:'#84746B', outlineVariant:'#D7C2B5',
      scrim:'rgba(0,0,0,.4)',
    },
    dark: {
      primary:'#FFB68F', onPrimary:'#552000', primaryContainer:'#7A2F00', onPrimaryContainer:'#FFDBC9',
      secondary:'#E6BFAB', secondaryContainer:'#5C4032', onSecondaryContainer:'#FFDBC9',
      tertiary:'#D2CA92', tertiaryContainer:'#4D481D', onTertiaryContainer:'#EEE5AB',
      error:'#F2B8B5', errorContainer:'#8C1D18', onErrorContainer:'#F9DEDC',
      surface:'#1A1110', surfaceDim:'#1A1110', surfaceBright:'#423733',
      surfaceContainerLowest:'#140B0A', surfaceContainerLow:'#231916',
      surfaceContainer:'#271E1B', surfaceContainerHigh:'#322825', surfaceContainerHighest:'#3D332F',
      surfaceVariant:'#52443C', inverseSurface:'#EDE0DA', inverseOnSurface:'#372F2A', inversePrimary:'#984716',
      onSurface:'#EDE0DA', onSurfaceVariant:'#D7C2B5',
      outline:'#9F8D81', outlineVariant:'#52443C',
      scrim:'rgba(0,0,0,.5)',
    }
  },
};

function resolveMode(mode) {
  if (mode === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return mode;
}

function applyTheme(paletteKey, mode) {
  const resolved = resolveMode(mode);
  const tokens = PALETTES[paletteKey][resolved];
  const root = document.documentElement;
  Object.keys(tokens).forEach(k => {
    const cssVar = '--md-' + k.replace(/([A-Z])/g, '-$1').toLowerCase();
    root.style.setProperty(cssVar, tokens[k]);
  });
  root.style.setProperty('--md-mode', resolved);
  root.dataset.mode = resolved;
  return { ...tokens, mode: resolved, palette: paletteKey };
}

// ─── seed data ────────────────────────────────────────────────
const STORAGE_KEY = 'sylfilicell.v1';

const today = Date.now();
const D = (d) => today - d * 24 * 3600 * 1000;
const H = (h) => today - h * 3600 * 1000;

const SEED = {
  projects: [
    {
      id: 'p1', name: 'Pottery studio launch', emoji: '🪴', tone: 'tertiary',
      createdAt: D(28),
      tasks: [
        {
          id: 't1', title: 'Kiln site inspection & permits',
          status: 'doing', percent: 65, createdAt: D(20), due: D(-4),
          notes: 'County inspector confirmed venting & gas line are within code. Awaiting written sign-off; need a copy for the lease addendum.',
          attachments: [
            { id:'a1', kind:'image',  name:'kiln-room.jpg', size:'2.4 MB' },
            { id:'a2', kind:'pdf',    name:'permit-draft.pdf', size:'410 KB' },
            { id:'a3', kind:'link',   name:'County permit portal', url:'https://permits.local' },
          ],
          timeline: [
            { id:'e1', ts:D(18), percent:10,  status:'doing',   mood:'focused', note:'Submitted Form-B & paid filing fee. Inspector slot booked for the 22nd.' },
            { id:'e2', ts:D(11), percent:35,  status:'blocked', mood:'stuck',   note:'Inspector flagged venting calc — need updated CFM from kiln vendor.', image:true },
            { id:'e3', ts:D(6),  percent:55,  status:'doing',   mood:'good',    note:'Vendor sent CFM sheet. Re-uploaded to portal, waiting on re-review.' },
            { id:'e4', ts:D(1),  percent:65,  status:'doing',   mood:'good',    note:'Verbal sign-off from inspector. Written copy in mail.' },
          ],
        },
        {
          id: 't2', title: 'Soft-open guest list (Aug 14)',
          status: 'doing', percent: 40, createdAt: D(12), due: D(-12),
          notes: 'Aim for ~45 people. Mix of press, regulars, and ceramics community.',
          attachments: [
            { id:'a4', kind:'file', name:'guest-list-v2.numbers', size:'88 KB' },
          ],
          timeline: [
            { id:'e5', ts:D(10), percent:15, status:'doing', mood:'focused', note:'Drafted shortlist of 60. Need to cut to 45.' },
            { id:'e6', ts:D(3),  percent:40, status:'doing', mood:'good',    note:'Press picks confirmed. Cutting non-respondents on Friday.' },
          ],
        },
        {
          id: 't3', title: 'Order shelving + display cases', status: 'todo', percent: 0,
          createdAt: D(2), due: D(-21), notes: '', attachments: [], timeline: [],
        },
        {
          id: 't4', title: 'Photograph the inaugural piece set', status: 'done', percent: 100,
          createdAt: D(25), due: D(7),
          notes: 'Final selects in shared drive. Print order placed with the print shop.',
          attachments: [
            { id:'a5', kind:'image', name:'set-A-hero.jpg', size:'5.1 MB' },
            { id:'a6', kind:'image', name:'set-B-detail.jpg', size:'4.8 MB' },
          ],
          timeline: [
            { id:'e7', ts:D(20), percent:30, status:'doing', mood:'focused', note:'Studio rented, lights set up.' },
            { id:'e8', ts:D(18), percent:80, status:'doing', mood:'good',    note:'Shoot day went smoothly. 12 selects.' },
            { id:'e9', ts:D(15), percent:100,status:'done',  mood:'great',   note:'Final retouch done, files archived.' },
          ],
        },
      ]
    },
    {
      id: 'p2', name: 'Master\'s thesis', emoji: '📚', tone: 'primary',
      createdAt: D(60),
      tasks: [
        {
          id: 't5', title: 'Chapter 3 — methods write-up', status: 'doing', percent: 78,
          createdAt: D(35), due: D(-7),
          notes: 'Advisor wants explicit treatment of the calibration step. Section 3.2 needs a diagram.',
          attachments: [
            { id:'a7', kind:'pdf', name:'ch03-draft-v4.pdf', size:'1.2 MB' },
            { id:'a8', kind:'audio', name:'advisor-feedback.m4a', size:'4:32' },
          ],
          timeline: [
            { id:'e10', ts:D(30), percent:20, status:'doing',   mood:'focused', note:'Outline approved.' },
            { id:'e11', ts:D(20), percent:55, status:'doing',   mood:'tired',   note:'Half through draft. Calibration section harder than expected.' },
            { id:'e12', ts:D(8),  percent:70, status:'blocked', mood:'stuck',   note:'Need raw data from Lab 2 to redo Fig. 3.4.' },
            { id:'e13', ts:H(36), percent:78, status:'doing',   mood:'good',    note:'Got the data. Redid the figure. Onto 3.5.' },
          ],
        },
        {
          id: 't6', title: 'Run ablation experiments (×4)', status: 'doing', percent: 50,
          createdAt: D(40), due: D(-14), notes: '',
          attachments: [],
          timeline: [
            { id:'e14', ts:D(25), percent:25, status:'doing', mood:'focused', note:'2 of 4 done.' },
            { id:'e15', ts:D(9),  percent:50, status:'doing', mood:'good',    note:'3rd one running overnight.' },
          ],
        },
        {
          id: 't7', title: 'Defense slide deck', status: 'todo', percent: 0,
          createdAt: D(5), due: D(-30), notes:'', attachments:[], timeline:[],
        },
      ]
    },
    {
      id: 'p3', name: 'Apartment move', emoji: '📦', tone: 'secondary',
      createdAt: D(15),
      tasks: [
        {
          id: 't8', title: 'Book movers', status: 'done', percent: 100,
          createdAt: D(14), due: D(8),
          notes: 'Reserved 2-person crew for the 24th, 9am.',
          attachments: [{id:'a9', kind:'pdf', name:'mover-quote.pdf', size:'220 KB'}],
          timeline: [
            { id:'e16', ts:D(13), percent:50, status:'doing', mood:'focused', note:'Got 3 quotes.' },
            { id:'e17', ts:D(10), percent:100,status:'done',  mood:'good',    note:'Booked. Deposit paid.' },
          ],
        },
        {
          id: 't9', title: 'Forward mail & change address', status: 'doing', percent: 30,
          createdAt: D(8), due: D(-2), notes: 'USPS, bank, DMV, two subscriptions.',
          attachments: [],
          timeline: [
            { id:'e18', ts:D(6), percent:30, status:'doing', mood:'meh', note:'USPS done. Bank still pending.' },
          ],
        },
      ]
    },
  ]
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch(e) {}
  return structuredClone(SEED);
}

function saveState(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch(e) {}
}

function resetState() { localStorage.removeItem(STORAGE_KEY); return structuredClone(SEED); }

Object.assign(window, { PALETTES, applyTheme, resolveMode, loadState, saveState, resetState });
