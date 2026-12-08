export interface ShortAnswerQuestion {
  id: number;
  text: string;
  canonicalAnswer: string;
  acceptedAnswers: string[];
}

export interface TfngQuestion {
  id: number;
  text: string;
  correctAnswer: 'TRUE' | 'FALSE' | 'NOT GIVEN';
}

export interface TipItem {
  en: string;
  vi: string;
}

export interface HintItem {
  en: string;
  vi: string;
}

export interface ExplainItem {
  loc: string;
  en: string;
  vi: string;
}

export const GROUP1_TIPS: TipItem[] = [
  {
    en: "Only choose words or numbers which appear in the reading passage. Don't use your own words.",
    vi: 'Chỉ chọn từ hoặc số xuất hiện trong bài đọc. Không dùng từ của riêng bạn.',
  },
  {
    en: "Don't make any changes to the words from the reading passage. For example, don't change a singular noun to a plural noun.",
    vi: 'Không thay đổi dạng từ trong bài đọc. Ví dụ, không đổi danh từ số ít thành danh từ số nhiều.',
  },
  {
    en: 'You can use fewer words than the maximum number in the instructions.',
    vi: 'Bạn có thể viết ít từ hơn số từ tối đa trong yêu cầu.',
  },
  {
    en: "Don't write more words than the instructions tell you.",
    vi: 'Không viết nhiều từ hơn giới hạn từ mà đề bài quy định.',
  },
];

export const GROUP2_TIPS: TipItem[] = [
  {
    en: 'The statements follow the order of the information in the reading passage.',
    vi: 'Các câu phát biểu đi theo đúng thứ tự thông tin trong bài đọc.',
  },
  {
    en: 'Some of the words in the statements might be the same or similar to words in the reading passage, whether the statement is true, false or not given.',
    vi: 'Một số từ trong câu hỏi có thể giống hoặc tương tự từ trong bài đọc, dù đáp án là TRUE, FALSE hay NOT GIVEN.',
  },
  {
    en: 'Read the whole statement carefully before you decide whether it matches information in the reading passage or not.',
    vi: 'Đọc kỹ toàn bộ câu phát biểu trước khi quyết định xem nó có khớp với thông tin trong bài đọc hay không.',
  },
];

export const SHORT_ANSWER_QUESTIONS: ShortAnswerQuestion[] = [
  {
    id: 1,
    text: 'Approximately how many people live on Eigg?',
    canonicalAnswer: '100 / a hundred / one hundred',
    acceptedAnswers: ['100', 'a hundred', 'one hundred'],
  },
  {
    id: 2,
    text: "What proportion of a UK household's electricity consumption does an Eigg household consume?",
    canonicalAnswer: '50 percent / fifty percent',
    acceptedAnswers: ['50 percent', 'fifty percent', '50%', '50 per cent', 'fifty per cent'],
  },
  {
    id: 3,
    text: "Apart from wind and sun, where does most of Eigg's electricity come from?",
    canonicalAnswer: 'water',
    acceptedAnswers: ['water', 'water power'],
  },
  {
    id: 4,
    text: "What device measures the amount of electricity Eigg's households are using?",
    canonicalAnswer: 'energy monitors',
    acceptedAnswers: ['energy monitors', 'energy monitor'],
  },
  {
    id: 5,
    text: 'When renewable energy supplies are insufficient, what backs them up?',
    canonicalAnswer: 'diesel generators',
    acceptedAnswers: ['diesel generators'],
  },
  {
    id: 6,
    text: 'What has EHT provided free of charge in all the houses it owns?',
    canonicalAnswer: 'insulation',
    acceptedAnswers: ['insulation'],
  },
  {
    id: 7,
    text: 'Which gardening aid did some Eigg inhabitants claim grants for?',
    canonicalAnswer: 'greenhouses',
    acceptedAnswers: ['greenhouses'],
  },
];

export const TFNG_QUESTIONS: TfngQuestion[] = [
  {
    id: 8,
    text: 'Electricity was available for the first time on Eigg when a new grid was switched on.',
    correctAnswer: 'FALSE',
  },
  {
    id: 9,
    text: "Eigg's carbon emissions are now much lower than before.",
    correctAnswer: 'TRUE',
  },
  {
    id: 10,
    text: 'Wood will soon be the main source of heating on Eigg.',
    correctAnswer: 'NOT GIVEN',
  },
  {
    id: 11,
    text: 'Eigg is quieter as a result of having a new electricity supply.',
    correctAnswer: 'TRUE',
  },
  {
    id: 12,
    text: 'Well-off households pay higher prices for the use of extra electricity.',
    correctAnswer: 'FALSE',
  },
  {
    id: 13,
    text: 'The new electricity grid has created additional employment opportunities on Eigg.',
    correctAnswer: 'TRUE',
  },
];

export const HINTS: Record<number, HintItem> = {
  1: {
    en: "Paragraph 1. When you're trying to find the answer, look for a word that has a similar meaning to 'approximately' ('about').",
    vi: "Paragraph 1. Khi tìm đáp án, hãy tìm từ đồng nghĩa với 'approximately' ('about').",
  },
  2: {
    en: "Paragraph 1. Don't mix up CO₂ emissions (20 percent lower) with electricity use. If electricity use is 50 percent lower than the UK average, what proportion does an Eigg household consume?",
    vi: 'Paragraph 1. Đừng nhầm giữa khí thải CO₂ (thấp hơn 20%) với lượng điện tiêu thụ. Nếu lượng điện thấp hơn 50% so với mức trung bình của Anh, thì tỷ lệ tiêu thụ là bao nhiêu?',
  },
  3: {
    en: "Paragraph 2. When you're trying to find the answer, look for a word that has a similar meaning to 'most of' ('mainly').",
    vi: "Paragraph 2. Khi tìm đáp án, hãy tìm từ có nghĩa tương tự 'most of' ('mainly').",
  },
  4: {
    en: "Paragraph 3. Look for a device that 'displays' current and cumulative electricity usage. Keep the exact form from the passage.",
    vi: "Paragraph 3. Tìm thiết bị 'hiển thị' lượng điện tiêu thụ hiện tại và tích lũy. Giữ nguyên dạng từ trong bài.",
  },
  5: {
    en: "Paragraph 4. Find the exact phrase 'to back it up' and check what is operating to do this.",
    vi: "Paragraph 4. Tìm cụm từ chính xác 'to back it up' và xem thiết bị nào đang hoạt động để hỗ trợ dự phòng.",
  },
  6: {
    en: "Paragraph 6. 'Free of charge' = 'at no cost to the tenants'. Be careful: solar water heating has NOT yet been installed in ALL Trust properties.",
    vi: "Paragraph 6. 'Free of charge' = 'at no cost to the tenants'. Cẩn thận: hệ thống đun nước nóng bằng năng lượng mặt trời CHƯA được lắp ở TẤT CẢ các nhà của Trust.",
  },
  7: {
    en: "Paragraph 6. Look at the list of Green Grants purchases at the end of the paragraph. The answer is a plural noun — don't leave the plural 's' off the end of the word.",
    vi: "Paragraph 6. Xem danh sách các vật dụng được mua bằng quỹ Green Grants ở cuối đoạn. Đáp án là danh từ số nhiều — đừng bỏ chữ 's' ở cuối từ.",
  },
  8: {
    en: "Paragraph 7. There are several references to 'electricity grid' in the reading passage. Look at each one in turn, especially under 'Environmental benefits', to see whether residents had electricity before the grid.",
    vi: "Paragraph 7. Cụm 'electricity grid' xuất hiện nhiều lần trong bài. Hãy xem lần lượt từng chỗ, đặc biệt ở mục 'Environmental benefits', để kiểm tra xem trước khi có lưới điện đảo đã có điện chưa.",
  },
  9: {
    en: "Paragraph 8. Check how much Eigg's carbon emissions have dropped ('significant reductions', 'fallen by 47 percent').",
    vi: "Paragraph 8. Kiểm tra mức giảm khí thải carbon trên đảo Eigg ('significant reductions', 'fallen by 47 percent').",
  },
  10: {
    en: "Paragraph 5 & Paragraph 8. Look carefully at the words in the reading passage to see whether there is a word or phrase with a similar meaning to 'main'.",
    vi: "Paragraph 5 & Paragraph 8. Đọc kỹ câu chữ trong bài để xem có từ hoặc cụm từ nào mang nghĩa 'chính' ('main') hay không.",
  },
  11: {
    en: "Paragraph 9. Look for a benefit connected to sound or noise ('elimination of the constant noise').",
    vi: "Paragraph 9. Tìm lợi ích liên quan đến âm thanh hoặc tiếng ồn ('elimination of the constant noise').",
  },
  12: {
    en: "Paragraph 9. When the reading passage mentions electricity prices, it uses the word 'equitable'. Even if you don't know this word, read the next sentence ('irrespective of income') to guess its meaning.",
    vi: "Paragraph 9. Khi bài đọc nhắc đến giá điện, nó dùng từ 'equitable'. Dù chưa biết từ này, bạn có thể đoán nghĩa nhờ câu tiếp theo ('irrespective of income').",
  },
  13: {
    en: "Paragraph 10 (Economic and employment benefits). Check what jobs and posts have been created by the grid.",
    vi: "Paragraph 10 (Economic and employment benefits). Kiểm tra những công việc và vị trí mới nào được tạo ra nhờ lưới điện.",
  },
};

export const EXPLAIN: Record<number, ExplainItem> = {
  1: {
    loc: 'Paragraph 1',
    en: "'For the island community of about a hundred residents...' — 'about' = approximately; 'residents' = people who live there.",
    vi: "'Đối với cộng đồng trên đảo gồm khoảng một trăm cư dân...' — 'about' = xấp xỉ (approximately); 'residents' = người sinh sống ở đó.",
  },
  2: {
    loc: 'Paragraph 1',
    en: "'CO₂ emissions per household are 20 percent lower than the UK average, and electricity use is 50 percent lower.' — 50% lower than 100% means an Eigg household consumes 50 percent of a UK household's usage.",
    vi: "'Khí thải CO₂ mỗi hộ thấp hơn 20% mức trung bình Anh, và mức dùng điện thấp hơn 50%.' — Thấp hơn 50% nghĩa là mỗi hộ trên đảo Eigg tiêu thụ 50 percent so với hộ gia đình ở Anh.",
  },
  3: {
    loc: 'Paragraph 2',
    en: "'...generate most of its electricity from renewable sources, mainly water, wind and solar power.' — 'solar' = sun, so the third source is 'water'.",
    vi: "'...tạo ra phần lớn điện từ các nguồn tái tạo, chủ yếu là nước, gió và năng lượng mặt trời.' — 'solar' = mặt trời, nên nguồn còn lại là 'water'.",
  },
  4: {
    loc: 'Paragraph 3',
    en: "'All households and businesses have energy monitors, which display current and cumulative electricity usage...' — 'energy monitors' is the measuring device.",
    vi: "'Tất cả các hộ gia đình và cơ sở kinh doanh đều có thiết bị theo dõi năng lượng (energy monitors), hiển thị lượng điện tiêu thụ hiện tại và tích lũy...'",
  },
  5: {
    loc: 'Paragraph 4',
    en: "'Demand is also managed by warning the entire island when renewable energy generation is lower than demand, and diesel generators are operating to back it up...' — 'lower than demand' = insufficient.",
    vi: "'Nhu cầu cũng được quản lý bằng cách cảnh báo toàn đảo khi sản lượng điện tái tạo thấp hơn nhu cầu và máy phát điện diesel (diesel generators) hoạt động để dự phòng...'",
  },
  6: {
    loc: 'Paragraph 6',
    en: "'Eigg Heritage Trust has installed insulation in all of its own properties at no cost to the tenants...' — 'at no cost' = free of charge. Note that not all Trust properties have received solar water heating yet.",
    vi: "'Eigg Heritage Trust đã lắp đặt vật liệu cách nhiệt (insulation) cho toàn bộ các căn nhà thuộc sở hữu của mình miễn phí cho người thuê...' Lưu ý: chưa phải mọi nhà của Trust đều có máy nước nóng mặt trời.",
  },
  7: {
    loc: 'Paragraph 6',
    en: "'The Trust also operates a Green Grants scheme... Purchases included bikes, solar water heating, secondary glazing, thicker curtains, and greenhouses to grow food locally...' — 'greenhouses' is the gardening aid (plural).",
    vi: "'Quỹ cũng điều hành chương trình Green Grants... Các khoản mua sắm gồm xe đạp, nước nóng mặt trời, kính hai lớp, rèm dày và nhà kính (greenhouses) để trồng thực phẩm tại chỗ...'",
  },
  8: {
    loc: 'Paragraph 7',
    en: "Paragraph 7 tells us that electricity WAS available prior to the installation of the grid: 'most households on Eigg used diesel generators to supply electricity'. This directly contradicts 'for the first time'.",
    vi: "Đoạn 7 cho biết điện ĐÃ có sẵn trước khi lắp lưới điện mới: 'hầu hết hộ gia đình trên Eigg dùng máy phát điện diesel để cung cấp điện'. Điều này mâu thuẫn trực tiếp với 'lần đầu tiên'.",
  },
  9: {
    loc: 'Paragraph 8',
    en: "'The work by the Eigg Heritage Trust to reduce energy use has resulted in significant reductions in carbon emissions...' (fallen by 47 percent, from 8.4 to 4.45 tonnes per year) — 'significant reductions' = much lower.",
    vi: "'Nỗ lực của Eigg Heritage Trust đã mang lại mức giảm đáng kể lượng khí thải carbon...' (giảm 47%, từ 8,4 xuống 4,45 tấn/năm) — 'significant reductions' = thấp hơn nhiều.",
  },
  10: {
    loc: 'Paragraph 5 & Paragraph 8',
    en: "Paragraph 5 says 'New energy supplies are being developed, including sustainably harvested forests to supply wood for heating', and Paragraph 8 says wood supply will increase, but the passage does not say wood will be the MAIN source of heating.",
    vi: "Đoạn 5 nói 'Các nguồn năng lượng mới đang được phát triển, gồm rừng khai thác bền vững để cung cấp củi sưởi ấm', và Đoạn 8 nói nguồn cung củi sẽ tăng, nhưng bài không nói củi sẽ trở thành nguồn sưởi CHÍNH.",
  },
  11: {
    loc: 'Paragraph 9',
    en: "'A reliable electricity supply has brought improvements in other areas, for example... the elimination of the constant noise of diesel generators.' — removing constant noise makes the island quieter.",
    vi: "'Nguồn điện ổn định đã mang lại nhiều cải thiện khác, ví dụ... loại bỏ hoàn toàn tiếng ồn liên tục của máy phát điện diesel.' — loại bỏ tiếng ồn khiến đảo yên tĩnh hơn.",
  },
  12: {
    loc: 'Paragraph 9',
    en: "'...rather than charging different amounts according to usage, was to make access to energy equitable. Every household has the same five kW cap, irrespective of income...' — wealthier households do NOT pay more for extra electricity.",
    vi: "'...thay vì tính giá khác nhau theo lượng dùng, mục tiêu là giúp tiếp cận năng lượng công bằng. Mọi hộ đều có chung mức giới hạn 5 kW, bất kể thu nhập...' — hộ khá giả KHÔNG trả giá cao hơn để dùng thêm điện.",
  },
  13: {
    loc: 'Paragraph 10',
    en: "'Eigg’s electricity grid supports four part-time maintenance jobs on the island... several forestry jobs... A part-time “green project manager” post has also been created' — plus new local businesses.",
    vi: "'Lưới điện của Eigg tạo ra bốn công việc bảo trì bán thời gian... nhiều việc làm lâm nghiệp... một vị trí “quản lý dự án xanh” bán thời gian cũng đã được tạo ra' — cùng nhiều cơ sở kinh doanh mới.",
  },
};

export function normalizeShortAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.,;]+$/, '');
}

export function isShortAnswerCorrect(question: ShortAnswerQuestion, rawValue: string): boolean {
  const norm = normalizeShortAnswer(rawValue);
  if (!norm) return false;
  return question.acceptedAnswers.includes(norm);
}
