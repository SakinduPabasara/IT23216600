const { test, expect } = require("@playwright/test");

// Configuration
const CONFIG = {
  url: "https://www.swifttranslator.com/",
  timeouts: {
    pageLoad: 2500,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 1500,
  },
  selectors: {
    inputField: "Input Your Singlish Text Here.",
    outputContainer:
      "div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap",
  },
};

const TEST_DATA = {
  positive: [
    {
      tcId: "Pos_Fun_0001",
      name: "Simple sentence conversion",
      input: "mama gannadha?",
      expected: "මම ගන්නද?",
    },
    {
      tcId: "Pos_Fun_0002",
      name: "Compound sentence conversion",
      input: "oyaa enavaanam mama balan innavaa, naethnam mama yanavaa.",
      expected: "ඔයා එනවානම් මම බලන් ඉන්නවා, නැත්නම් මම යනවා.",
    },
    {
      tcId: "Pos_Fun_0003",
      name: "Complex sentence with cause/effect",
      input: "mama pamaavune maarga thadhabadhaya nisaa.",
      expected: "මම පමාවුනේ මාර්ග තදබදය නිසා.",
    },
    {
      tcId: "Pos_Fun_0004",
      name: "Interrogative form",
      input: "oyaa kavadhdha enna hithan innee?",
      expected: "ඔයා කවද්ද එන්න හිතන් ඉන්නේ?",
    },
    {
      tcId: "Pos_Fun_0005",
      name: "Imperative command",
      input: "vahaama enna.",
      expected: "වහාම එන්න.",
    },
    {
      tcId: "Pos_Fun_0006",
      name: "Future tense variation",
      input: "api heta enavaa.",
      expected: "අපි හෙට එනවා.",
    },
    {
      tcId: "Pos_Fun_0007",
      name: "Past tense variation",
      input: "api naetum panthi giyaa.",
      expected: "අපි නැටුම් පන්ති ගියා.",
    },
    {
      tcId: "Pos_Fun_0008",
      name: "Negation pattern",
      input: "mama dhannee naee.",
      expected: "මම දන්නේ නෑ.",
    },
    {
      tcId: "Pos_Fun_0009",
      name: "Polite phrasing",
      input: "karuNaakaralaa mata podi udhavvak karanna puLuvandha?",
      expected: "කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුළුවන්ද?",
    },
    {
      tcId: "Pos_Fun_0010",
      name: "Informal slang",
      input: "ela kiri machan.",
      expected: "එල කිරි මචන්.",
    },
    {
      tcId: "Pos_Fun_0011",
      name: "Plural form usage",
      input: "eyaalaa enavaa.",
      expected: "එයාලා එනවා.",
    },
    {
      tcId: "Pos_Fun_0012",
      name: "Mixed English technical terms",
      input: "Zoom meeting ekak thiyennee.",
      expected: "Zoom meeting එකක් තියෙන්නේ.",
    },
    {
      tcId: "Pos_Fun_0013",
      name: "Sentence with Place names",
      input: "siiyaa Colombo yanna hadhannee.",
      expected: "සීයා Colombo යන්න හදන්නේ.",
    },
    {
      tcId: "Pos_Fun_0014",
      name: "Multiple Spaces handling",
      input: "mama gedhara yanavaa.",
      expected: "මම ගෙදර යනවා.",
    },
    {
      tcId: "Pos_Fun_0015",
      name: "Short input characters",
      input: "huree!",
      expected: "හුරේ!",
    },
    {
      tcId: "Pos_Fun_0016",
      name: "Currency and numbers",
      input: "Rs. 5000",
      expected: "Rs. 5000",
    },
    {
      tcId: "Pos_Fun_0017",
      name: "Date format conversion",
      input: "2026-05-21",
      expected: "2026-05-21",
    },
    {
      tcId: "Pos_Fun_0018",
      name: "Repeated word emphasis",
      input: "tika tika",
      expected: "ටික ටික",
    },
    {
      tcId: "Pos_Fun_0019",
      name: "Units of measurement",
      input: "10 kg",
      expected: "10 kg",
    },
    {
      tcId: "Pos_Fun_0020",
      name: "Polite Request",
      input: "karuNaakara eeka dhenavadha?",
      expected: "කරුණාකර ඒක දෙනවද?",
    },
    {
      tcId: "Pos_Fun_0021",
      name: "Singular pronoun variation",
      input: "eyaa gedhara giyaa.",
      expected: "එයා ගෙදර ගියා.",
    },
    {
      tcId: "Pos_Fun_0022",
      name: "Time format handling",
      input: "7.30 AM",
      expected: "7.30 AM",
    },
    {
      tcId: "Pos_Fun_0023",
      name: "English abbreviations",
      input: "NIC number eka",
      expected: "NIC number එක",
    },
    {
      tcId: "Pos_Fun_0024",
      name: "Multi-word collocation",
      input: "gihin enna",
      expected: "ගිහින් එන්න",
    },
  ],
  negative: [
    {
      tcId: "Neg_Fun_0001",
      name: "Joined word stress test",
      input: "mamagedharayanavaa",
      expected: "මමගෙදරයනවා",
    },
    {
      tcId: "Neg_Fun_0002",
      name: "Mixed language typo",
      input: "meeting ekee link eka dhaan",
      expected: "meeting එකේ link එක දාන්",
    },
    {
      tcId: "Neg_Fun_0003",
      name: "Heavy informal slang",
      input: "appatasiri!",
      expected: "අප්පටසිරි!",
    },
    {
      tcId: "Neg_Fun_0004",
      name: "Complex characters (stressed)",
      input: "sunaQQgu",
      expected: "පමාවු",
    }, // Note: Expected based on your CSV
    {
      tcId: "Neg_Fun_0005",
      name: "Very long paragraph input",
      input: "mama gedhara yanavaa. ".repeat(20),
      expected: "L_LENGTH_TEXT",
    },
    {
      tcId: "Neg_Fun_0006",
      name: "Mathematical symbols",
      input: "50% + 20%",
      expected: "50% + 20%",
    },
    {
      tcId: "Neg_Fun_0007",
      name: "Unknown English words",
      input: "quintessential",
      expected: "quintessential",
    },
    {
      tcId: "Neg_Fun_0008",
      name: "Combined punctuation stress",
      input: "hello???!!!",
      expected: "hello???!!!",
    },
    {
      tcId: "Neg_Fun_0009",
      name: "URL/Link conversion",
      input: "https://sliit.lk",
      expected: "https://sliit.lk",
    },
    {
      tcId: "Neg_Fun_0010",
      name: "Line break stress test",
      input: "mama\ngedhara\nyanavaa",
      expected: "මම\nගෙදර\nයනවා",
    },
  ],
  ui: [
    {
      tcId: "Pos_UI_0001",
      name: "Real-time conversion on keystroke",
      input: "api",
      expected: "අපි",
    },
  ],
};

class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState("networkidle");
  }

  async getInputField() {
    return this.page.getByPlaceholder(CONFIG.selectors.inputField);
  }

  async getOutputField() {
    return this.page.locator(CONFIG.selectors.outputContainer).first();
  }

  async performTranslation(inputText) {
    const input = await this.getInputField();
    await input.fill("");
    await this.page.waitForTimeout(500);

    // Using fill to simulate input; standard for Playwright functional tests
    await input.fill(inputText);

    // Wait for the debounce/API call on the site to finish
    await this.page.waitForTimeout(CONFIG.timeouts.translation);

    const output = await this.getOutputField();
    return (await output.innerText()).trim();
  }
}

test.describe("SwiftTranslator Automation - Full Test Suite", () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // 1. Positive Functional Tests
  for (const data of TEST_DATA.positive) {
    test(`${data.tcId}: ${data.name}`, async () => {
      const result = await translator.performTranslation(data.input);
      expect(result).toBe(data.expected);
    });
  }

  // 2. Negative Functional Tests
  for (const data of TEST_DATA.negative) {
    test(`${data.tcId}: ${data.name}`, async () => {
      const result = await translator.performTranslation(data.input);
      // Note: Some negative tests in your sheet are marked "Fail" for Actual vs Expected.
      // This test checks if the system produces your 'Expected' value.
      if (data.tcId === "Neg_Fun_0005") {
        expect(result.length).toBeGreaterThan(0);
      } else {
        expect(result).toBe(data.expected);
      }
    });
  }

  // 3. UI Real-time Test
  test(`${TEST_DATA.ui[0].tcId}: ${TEST_DATA.ui[0].name}`, async ({ page }) => {
    const input = await translator.getInputField();
    // Simulate real typing for UI test
    await input.pressSequentially(TEST_DATA.ui[0].input, { delay: 100 });
    await page.waitForTimeout(1000);

    const output = await translator.getOutputField();
    const result = await output.innerText();
    expect(result.trim()).toBe(TEST_DATA.ui[0].expected);
  });
});
