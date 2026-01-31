const { test, expect } = require('@playwright/test');

// Configuration
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

// Test Data
const TEST_DATA = {
  positive: [
    // Positive Functional Tests
    {
      tcId: 'Pos_Fun_001',
      name: 'Compound sentence conversion',
      input: 'mama adha gedhara yanna kalin ammata call ekak ganna innee',
      expected: 'මම අද ගෙදර යන්න කලින් අම්මට call එකක් ගන්න ඉන්නේ',
      category: 'Mixed Singlish + English',
      grammar: 'Complex sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_002',
      name: 'convert simple health related question',
      input: 'oyaa asaniipendha?',
      expected: 'ඔයා අසනීපෙන්ද?',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_003',
      name: 'Simple imperative command',
      input: 'vahaama enna',
      expected: 'වහාම එන්න',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    
    {
      tcId: 'Pos_Fun_004',
      name: 'Two activities connected',
      input: 'mama kaeema kannam saha passe naaginnam',
      expected: 'මම කෑම කන්නම් සහ පස්සේ නාගින්නම්',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_005',
      name: 'Formal greeting sentence',
      input: 'aayuboovan, saadharayen piligannavaa',
      expected: 'ආයුබෝවන්, සාදරයෙන් පිලිගන්නවා',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    {
      tcId: 'Pos_Fun_006',
      name: 'Sequential compound sentence',
      input: 'api kaeema kanna gihin iitapasse movie eka balamu',
      expected: 'අපි කෑම කන්න ගිහින් ඊටපස්සෙ movie එක බලමු',
      category: 'Mixed Singlish + English',
      grammar: 'Compound sentence',
      length: 'M'
    },
   
    {
      tcId: 'Pos_Fun_007',
      name: 'Polite request interrogative',
      input: 'karuNaakaralaa ara potha aran dhenna puluvandha',
      expected: 'කරුණාකරලා අර පොත අරන් දෙන්න පුලුවන්ද',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'M'
    },

    {
      tcId: 'Pos_Fun_008',
      name: 'Mixed Singlish imperative',
      input: 'Documents tika attach karalaa email ekak evanna',
      expected: 'Documents ටික attach කරලා email එකක් එවන්න',
      category: 'Mixed Singlish + English',
      grammar: 'Imperative (command)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_009',
      name: 'Time and scheduling sentence',
      input: 'meeting eka 3.30 PM ta start venavaa',
      expected: 'meeting එක 3.30 PM ට start වෙනවා',
      category: 'Punctuation / numbers',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_010',
      name: 'Repeated word emphasis + Simple future tense sentence',
      input: 'hari hari mama ennam',
      expected: 'හරි හරි මම එන්නම්',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_011',
      name: 'Abbreviation handling',
      input: 'mata OTP eka thavama aave naehae',
      expected: 'මට OTP එක තවම ආවෙ නැහැ',
      category: 'Mixed Singlish + English',
      grammar: 'Negation (negative form)',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_012',
      name: 'Convert short daily sentence with mixed Singlish + English word',
      input: 'heta thiyena lecture eka cancel',
      expected: 'හෙට තියෙන lecture එක cancel',
      category: 'Daily language usage',
      grammar: 'Negation (negative form)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_013',
      name: 'Conditional sentence',
      input: 'oyaa enava nam mama balan innavaa',
      expected: 'ඔයා එනව නම් මම බලන් ඉන්නවා',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_014',
      name: 'Long compound + causal',
      input: 'mama udheema dhuvanna giyaa, eeth loku vaessak aapu nisaa ikmanata gedhara enna unaa ',
      expected: 'මම උදේම දුවන්න ගියා, ඒත් ලොකු වැස්සක් ආපු නිසා ඉක්මනට ගෙදර එන්න උනා',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M'
    },

    {
      tcId: 'Pos_Fun_015',
      name: 'Formal request + long structure',
      input: 'karuNaakaralaa mee document tika hodhata review karala mata feedback ekak dhenna puluvandha ?',
      expected: 'කරුණාකරලා මේ document ටික හොදට review කරල මට feedback එකක් දෙන්න පුලුවන්ද ?',
      category: 'Mixed Singlish + English',
      grammar: 'Complex sentence',
      length: 'M'
    },
    
    
    {
      tcId: 'Pos_Fun_016',
      name: 'Real-life scenario + causal',
      input: 'udhee loku traffic ekak thibba nisaa, mata udhee meeting eka miss unaa',
      expected: 'උදේ ලොකු traffic එකක් තිබ්බ නිසා, මට උදේ meeting එක miss උනා',
      category: 'Mixed Singlish + English',
      grammar: 'Complex sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_017',
      name: 'Mixed Singlish + English',
      input: 'mama adha account balance eka balanna bank ekata giyaa',
      expected: 'මම අද account balance එක බලන්න bank එකට ගියා',
      category: 'Mixed Singlish + English',
      grammar: 'Past tense',
      length: 'S'
    },
    
    
    {
      tcId: 'Pos_Fun_018',
      name: ' Long sentence + cause-effect',
      input: 'mama udhee library giyaa pothak ganna balaagena, eeth ee potha thibbe naehae',
      expected: 'මම උදේ library ගියා පොතක් ගන්න බලාගෙන, ඒත් ඒ පොත තිබ්බෙ නැහැ',
      category: 'Daily language usage',
      grammar: 'Negation (negative form)',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_019',
      name: 'Long compound work scenario',
      input: 'adha office ekee meeting ekeedhi projector eka hariyata vaeda karee naehae , iitapasse IT support ekata call karala thamaa issue eka solve karagaththee',
      expected: 'අද office එකේ meeting එකේදි projector එක හරියට වැඩ කරේ නැහැ , ඊටපස්සෙ IT support එකට call කරල තමා issue එක solve කරගත්තේ',
      category: 'Mixed Singlish + English',
      grammar: 'Complex sentence',
      length: 'L'
    },
    
    {
      tcId: 'Pos_Fun_020',
      name: 'Simple future tense sentence',
      input: 'adha api dinner eka pitin ganna inne',
      expected: 'අද අපි dinner එක පිටින් ගන්න ඉන්නේ',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_021',
      name: 'Convert complex daily work-related sentence with past tense actions',
      input: 'mama adha client va hamabavenna gihin project ekata adhaala requirements gather karagaththaa, passe eeka team leader ta handover karala gedhara aavaa',
      expected: 'මම අද client ව හමබවෙන්න ගිහින් project එකට අදාල requirements gather කරගත්තා, පස්සෙ ඒක team leader ට handover කරල ගෙදර ආවා',
      category: 'Daily language usage',
      grammar: 'Past tense',
      length: 'M'
    },
    
    {
      tcId: 'Pos_Fun_022',
      name: 'Convert long daily-life sentence describing weather impact and past actions',
      input: 'Adha udhee loku vaessak thibba nisaa mama dhaagaththa vaeda tika hetata kal dhaemmaa, ee hindhaa mama adha udhee ammata gee as karanna udhav karaa, passe dhavalta uyanna udhav karaa',
      expected: 'අද උදේ ලොකු වැස්සක් තිබ්බ නිසා මම දාගත්ත වැඩ ටික හෙටට කල් දැම්මා, ඒ හින්දා මම අද උදේ අම්මට ගේ අස් කරන්න උදව් කරා, පස්සෙ දවල්ට උයන්න උදව් කරා',
      category: 'Daily language usage',
      grammar: 'Past tense',
      length: 'L'
    },
    
    {
      tcId: 'Pos_Fun_023',
      name: 'Convert short daily-life present tense sentence',
      input: 'mama adha gedhara inne',
      expected: 'මම අද ගෙදර ඉන්නේ',
      category: 'Daily language usage',
      grammar: 'Present tense',
      length: 'S'
    },
    
    {
      tcId: 'Pos_Fun_024',
      name: 'Convert short past tense daily-life sentence',
      input: 'mama adha market ekata giyaa',
      expected: 'මම අද market එකට ගියා',
      category: 'Daily language usage',
      grammar: 'Past tense',
      length: 'M'
    }
  ],
  
  negative: [
    {
      tcId: 'Neg_Fun_001',
      name: 'Slang-based informal expression',
      input: 'ela machan supiri bn',
      expected: 'එල මචන් සුපිරි බන්',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_002',
      name: 'Joined word simple sentence without spaces',
      input: 'mamakadeeyanavaa',
      expected: 'මම කඩේ යනවා',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_003',
      name: 'Informal command with slang',
      input: 'ehema karapan bn',
      expected: 'එහෙම කරපන් බන්',
      category: 'Slang / informal language',
      grammar: 'Imperative (command)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_004',
      name: 'Informal greeting with spelling variation',
      input: 'kohomda machan',
      expected: 'කොහොමද මචන්',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_005',
      name: 'Mixed Sinhala script with Singlish',
      input: 'mama gedhara yanavaa සහ oyaa enna',
      expected: 'මම ගෙදර යනවා සහ ඔයා එන්න',
      category: 'Mixed Singlish + English',
      grammar: 'Compound sentence',
      length: 'M'
    },

    {
      tcId: 'Neg_Fun_006',
      name: 'HTML tag inside input',
      input: 'mama <br> dinner ekata  yanavaa',
      expected: 'මම dinner එකට  යනවා',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_007',
      name: 'Foreign language words inside sentence',
      input: 'mama gedhara yanavaa hola amigo',
      expected: 'මම ගෙදර යනවා hola amigo',
      category: 'Mixed Singlish + English',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_008',
      name: 'Reversed word order',
      input: 'yanavaa office ekata mama',
      expected: 'මම office එකට යනවා',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_009',
      name: 'Typo in verb',
      input: 'mama mee document eka dhenna office ekata yanavvaa',
      expected: 'මම මේ document එක දෙන්න office එකට යනවා',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_010',
      name: 'Slang with repeated letters',
      input: 'eeka supiriiii shot eka machan ',
      expected: 'ඒක සුපිරි shot එක මචන්',
      category: 'Slang / informal language',
      grammar: 'Imperative (command)',
      length: ''
    }
  ],
  
  ui: {
    tcId: 'Pos_UI_001',
    name: 'Real-time translation updates as typing',
    input: 'api heta enavaa',
    partialInput: 'api heta enavaa',
    expectedFull: 'අපි හෙට එනවා',
    category: 'Daily language usage',
    grammar: 'Future tense',
    length: 'S'
  }
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
        );
        const output = elements.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          return !isInputField && el.textContent && el.textContent.trim().length > 0;
        });
        return output !== undefined;
      },
      { timeout: 10000 }
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test
  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();
      
      // Type partial input
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });
      
      // Wait for partial output
      await page.waitForTimeout(1500);
      
      // Verify partial translation appears
      let outputText = await output.textContent();
      expect(outputText.trim().length).toBeGreaterThan(0);
      
      // Complete typing
      await input.pressSequentially(TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length), { delay: 150 });
      
      // Wait for full translation
      await translator.waitForOutput();
      
      // Verify full translation
      outputText = await translator.getOutputText();
      expect(outputText).toBe(TEST_DATA.ui.expectedFull);
      
      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});