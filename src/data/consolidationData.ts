export interface VocabItem {
  term: string;
  pos: string;
  meaningEn: string;
  meaningVi: string;
  quote: string;
}

export interface MatchingOption {
  letter: string;
  text: string;
}

export interface MatchingItem {
  id: string;
  num: number;
  term: string;
  answer: string;
  explainEn: string;
  explainVi: string;
}

export interface GapFillItem {
  id: string;
  num: number;
  before: string;
  after: string;
  answer: string;
  explainEn: string;
  explainVi: string;
}

export interface ContextMcqItem {
  id: string;
  num: number;
  prompt: string;
  options: { letter: string; text: string }[];
  answer: string;
  explainEn: string;
  explainVi: string;
}

export const VOCAB_ITEMS: VocabItem[] = [
  {
    term: 'self-sufficiency',
    pos: 'n',
    meaningEn: 'the ability to provide everything you need without help from outside',
    meaningVi: 'sự tự cung tự cấp',
    quote: '"encouraged a culture of self-sufficiency and careful use of resources"',
  },
  {
    term: 'convenience',
    pos: 'n',
    meaningEn: 'a useful device, service or feature that makes life easier',
    meaningVi: 'tiện nghi',
    quote: '"although the island now has most modern conveniences"',
  },
  {
    term: 'apparent',
    pos: 'adj',
    meaningEn: 'easy to see or understand; clear',
    meaningVi: 'rõ ràng, hiển nhiên',
    quote: '"it quickly became apparent that in order to keep the capital building costs down"',
  },
  {
    term: 'oversee',
    pos: 'v',
    meaningEn: 'to watch or organise an activity to make sure it is done properly',
    meaningVi: 'giám sát, điều hành',
    quote: '"This goal was overseen by the Eigg Heritage Trust (EHT)."',
  },
  {
    term: 'cap',
    pos: 'v',
    meaningEn: 'to set an upper limit on the amount of something',
    meaningVi: 'giới hạn mức trần',
    quote: '"capping the instantaneous power that can be used to five kilowatts"',
  },
  {
    term: 'instantaneous',
    pos: 'adj',
    meaningEn: 'happening immediately or at a single exact moment',
    meaningVi: 'tức thời, ngay lập tức',
    quote: '"capping the instantaneous power that can be used"',
  },
  {
    term: 'cut off',
    pos: 'phr v',
    meaningEn: 'to stop the supply of electricity, water, gas, etc.',
    meaningVi: 'ngắt, cắt (nguồn điện, nước)',
    quote: '"If usage goes over the limit, the electricity supply is cut off"',
  },
  {
    term: 'cumulative',
    pos: 'adj',
    meaningEn: 'increasing gradually by adding one amount after another over time',
    meaningVi: 'tích lũy, cộng dồn',
    quote: '"which display current and cumulative electricity usage"',
  },
  {
    term: 'appliance',
    pos: 'n',
    meaningEn: 'an electrical machine used in the home, such as a fridge or kettle',
    meaningVi: 'thiết bị gia dụng',
    quote: '"how much power different electrical appliances use"',
  },
  {
    term: 'minimise',
    pos: 'v',
    meaningEn: 'to reduce something to the smallest possible amount',
    meaningVi: 'giảm thiểu',
    quote: '"and are careful to minimise energy consumption"',
  },
  {
    term: 'back up',
    pos: 'phr v',
    meaningEn: 'to provide extra support or a reserve supply when needed',
    meaningVi: 'dự phòng, hỗ trợ bổ sung',
    quote: '"diesel generators are operating to back it up"',
  },
  {
    term: 'sufficient',
    pos: 'adj',
    meaningEn: 'as much as is needed; enough',
    meaningVi: 'đủ, đầy đủ',
    quote: '"when there is sufficient renewable energy"',
  },
  {
    term: 'postpone',
    pos: 'v',
    meaningEn: 'to delay an action or event until a later time',
    meaningVi: 'trì hoãn, dời lại',
    quote: '"or postpone demand until renewable energy generation has increased"',
  },
  {
    term: 'insulation',
    pos: 'n',
    meaningEn: 'material used to stop heat, sound or electricity from escaping or entering',
    meaningVi: 'vật liệu cách nhiệt',
    quote: '"through improved wall and loft insulation in homes"',
  },
  {
    term: 'sustainably',
    pos: 'adv',
    meaningEn: 'in a way that can continue long-term without harming the environment',
    meaningVi: 'một cách bền vững',
    quote: '"including sustainably harvested forests to supply wood for heating"',
  },
  {
    term: 'tenant',
    pos: 'n',
    meaningEn: 'a person who pays rent to live in a property owned by someone else',
    meaningVi: 'người thuê nhà',
    quote: '"installed insulation in all of its own properties at no cost to the tenants"',
  },
  {
    term: 'prior to',
    pos: 'phr',
    meaningEn: 'before a particular time or event',
    meaningVi: 'trước khi',
    quote: '"Prior to the installation of the new electricity grid"',
  },
  {
    term: 'elimination',
    pos: 'n',
    meaningEn: 'the complete removal or ending of something',
    meaningVi: 'sự loại bỏ hoàn toàn',
    quote: '"the elimination of the constant noise of diesel generators"',
  },
  {
    term: 'yield',
    pos: 'v',
    meaningEn: 'to produce or provide a useful result, benefit or crop',
    meaningVi: 'mang lại, đem lại (lợi ích/kết quả)',
    quote: '"Improved home insulation and heating has also yielded benefits"',
  },
  {
    term: 'incentive',
    pos: 'n',
    meaningEn: 'something that encourages a person or group to act in a certain way',
    meaningVi: 'động lực, sự khích lệ',
    quote: '"One of the incentives for capping electricity use"',
  },
  {
    term: 'equitable',
    pos: 'adj',
    meaningEn: 'fair and equal for everyone involved',
    meaningVi: 'công bằng, bình đẳng',
    quote: '"was to make access to energy equitable"',
  },
  {
    term: 'irrespective of',
    pos: 'phr',
    meaningEn: 'without considering or being affected by something',
    meaningVi: 'bất kể, không phân biệt',
    quote: '"Every household has the same five kW cap, irrespective of income"',
  },
];

export const MATCHING_OPTIONS: MatchingOption[] = [
  { letter: 'A', text: 'to produce or provide a result or benefit' },
  { letter: 'B', text: 'fair and equal for everyone' },
  { letter: 'C', text: 'to set an upper limit on the amount of something' },
  { letter: 'D', text: 'to delay an action or event until a later time' },
  { letter: 'E', text: 'a person who pays rent to live in someone else’s property' },
  { letter: 'F', text: 'increasing by adding one amount after another over time' },
  { letter: 'G', text: 'to reduce something to the smallest possible amount' },
  { letter: 'H', text: 'to watch or organise an activity to ensure it is done properly' },
];

export const MATCHING_ITEMS: MatchingItem[] = [
  {
    id: 'm1',
    num: 1,
    term: 'oversee',
    answer: 'H',
    explainEn: "'Oversee' = to watch or organise an activity to ensure it is done properly.",
    explainVi: "'Oversee' = giám sát, điều hành.",
  },
  {
    id: 'm2',
    num: 2,
    term: 'cap',
    answer: 'C',
    explainEn: "'Cap' = to set an upper limit on the amount of something.",
    explainVi: "'Cap' = giới hạn mức trần.",
  },
  {
    id: 'm3',
    num: 3,
    term: 'cumulative',
    answer: 'F',
    explainEn: "'Cumulative' = increasing by adding one amount after another over time.",
    explainVi: "'Cumulative' = tích lũy, cộng dồn.",
  },
  {
    id: 'm4',
    num: 4,
    term: 'minimise',
    answer: 'G',
    explainEn: "'Minimise' = to reduce something to the smallest possible amount.",
    explainVi: "'Minimise' = giảm thiểu.",
  },
  {
    id: 'm5',
    num: 5,
    term: 'postpone',
    answer: 'D',
    explainEn: "'Postpone' = to delay an action or event until a later time.",
    explainVi: "'Postpone' = trì hoãn, dời lại.",
  },
  {
    id: 'm6',
    num: 6,
    term: 'tenant',
    answer: 'E',
    explainEn: "'Tenant' = a person who pays rent to live in someone else’s property.",
    explainVi: "'Tenant' = người thuê nhà.",
  },
  {
    id: 'm7',
    num: 7,
    term: 'yield',
    answer: 'A',
    explainEn: "'Yield' = to produce or provide a result or benefit.",
    explainVi: "'Yield' = mang lại, đem lại lợi ích hoặc kết quả.",
  },
  {
    id: 'm8',
    num: 8,
    term: 'equitable',
    answer: 'B',
    explainEn: "'Equitable' = fair and equal for everyone.",
    explainVi: "'Equitable' = công bằng, bình đẳng.",
  },
];

export const GAP_FILL_OPTIONS: MatchingOption[] = [
  { letter: 'A', text: 'appliances' },
  { letter: 'B', text: 'elimination' },
  { letter: 'C', text: 'incentive' },
  { letter: 'D', text: 'insulation' },
  { letter: 'E', text: 'self-sufficiency' },
  { letter: 'F', text: 'sufficient' },
];

export const GAP_FILL_ITEMS: GapFillItem[] = [
  {
    id: 'g1',
    num: 1,
    before: 'Adding thick roof ',
    after: ' helps keep a house warm in winter and cuts heating bills.',
    answer: 'D',
    explainEn: "'Insulation' = material that stops heat from escaping.",
    explainVi: "'Insulation' = vật liệu cách nhiệt.",
  },
  {
    id: 'g2',
    num: 2,
    before: 'Make sure we have ',
    after: ' drinking water before setting off on the hike.',
    answer: 'F',
    explainEn: "'Sufficient' = enough for what is needed.",
    explainVi: "'Sufficient' = đủ, đầy đủ.",
  },
  {
    id: 'g3',
    num: 3,
    before: 'Lower bus fares gave commuters a strong ',
    after: ' to leave their cars at home.',
    answer: 'C',
    explainEn: "'Incentive' = something that encourages people to take action.",
    explainVi: "'Incentive' = động lực, sự khích lệ.",
  },
  {
    id: 'g4',
    num: 4,
    before: 'Modern kitchen ',
    after: ' such as dishwashers and ovens use far less electricity than older models.',
    answer: 'A',
    explainEn: "'Appliances' = electrical machines used in the home.",
    explainVi: "'Appliances' = các thiết bị gia dụng.",
  },
  {
    id: 'g5',
    num: 5,
    before: 'The ',
    after: ' of single-use plastic bags drastically reduced litter along the coast.',
    answer: 'B',
    explainEn: "'Elimination' = the complete removal of something.",
    explainVi: "'Elimination' = sự loại bỏ hoàn toàn.",
  },
  {
    id: 'g6',
    num: 6,
    before: 'Growing their own vegetables and collecting rainwater moved the remote farm closer to ',
    after: '.',
    answer: 'E',
    explainEn: "'Self-sufficiency' = providing what you need without depending on outside supplies.",
    explainVi: "'Self-sufficiency' = sự tự cung tự cấp.",
  },
];

export const CONTEXT_MCQ_ITEMS: ContextMcqItem[] = [
  {
    id: 's1',
    num: 1,
    prompt: '___ moving to Scotland, Maya had lived in London for ten years.',
    options: [
      { letter: 'A', text: 'Irrespective of' },
      { letter: 'B', text: 'Prior to' },
      { letter: 'C', text: 'As opposed to' },
      { letter: 'D', text: 'At no cost to' },
    ],
    answer: 'B',
    explainEn: "'Prior to' = before a particular time or event.",
    explainVi: "'Prior to' = trước khi.",
  },
  {
    id: 's2',
    num: 2,
    prompt: 'The library is free for all local residents, ___ their age or background.',
    options: [
      { letter: 'A', text: 'prior to' },
      { letter: 'B', text: 'in order to' },
      { letter: 'C', text: 'irrespective of' },
      { letter: 'D', text: 'according to' },
    ],
    answer: 'C',
    explainEn: "'Irrespective of' = without considering or being affected by something.",
    explainVi: "'Irrespective of' = bất kể, không phân biệt.",
  },
  {
    id: 's3',
    num: 3,
    prompt: 'During the severe storm, fallen trees caused the power to be ___ for six hours.',
    options: [
      { letter: 'A', text: 'cut off' },
      { letter: 'B', text: 'backed up' },
      { letter: 'C', text: 'switched on' },
      { letter: 'D', text: 'paid for' },
    ],
    answer: 'A',
    explainEn: "'Cut off' = stop the supply of electricity, water, etc.",
    explainVi: "'Cut off' = cắt, ngắt nguồn điện.",
  },
  {
    id: 's4',
    num: 4,
    prompt: 'Hospitals keep emergency batteries ready to ___ the main electricity supply during outages.',
    options: [
      { letter: 'A', text: 'cut off' },
      { letter: 'B', text: 'postpone' },
      { letter: 'C', text: 'back up' },
      { letter: 'D', text: 'oversee' },
    ],
    answer: 'C',
    explainEn: "'Back up' = provide a reserve supply or support when needed.",
    explainVi: "'Back up' = dự phòng, hỗ trợ bổ sung.",
  },
  {
    id: 's5',
    num: 5,
    prompt: "'The timber comes from sustainably managed forests.' What does this mean?",
    options: [
      { letter: 'A', text: 'The forests are cut down as fast as possible.' },
      { letter: 'B', text: 'The forests are harvested in a way that can continue without harming nature.' },
      { letter: 'C', text: 'No trees are ever allowed to be cut in those forests.' },
      { letter: 'D', text: 'The timber is imported from overseas.' },
    ],
    answer: 'B',
    explainEn: "'Sustainably' = in a way that can continue over the long term without damaging the environment.",
    explainVi: "'Sustainably' = một cách bền vững, không gây hại lâu dài cho môi trường.",
  },
  {
    id: 's6',
    num: 6,
    prompt: 'After checking the first test results, it quickly became ___ that the design needed improvement.',
    options: [
      { letter: 'A', text: 'instantaneous' },
      { letter: 'B', text: 'cumulative' },
      { letter: 'C', text: 'equitable' },
      { letter: 'D', text: 'apparent' },
    ],
    answer: 'D',
    explainEn: "'Apparent' = easy to see or understand; clear.",
    explainVi: "'Apparent' = rõ ràng, hiển nhiên.",
  },
];
