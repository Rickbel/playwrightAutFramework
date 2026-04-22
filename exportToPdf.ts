const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

interface PdfOptions {
  inputPath?: string;
  outputPath?: string;
  format?: 'A4' | 'Letter' | 'Legal';
  margin?: {
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
  };
  printBackground?: boolean;
}

function parseArgs(): PdfOptions {
  const args = process.argv.slice(2);
  const options: PdfOptions = {
    inputPath: 'playwright-report/index.html',
    outputPath: 'PlaywrightTestReport.pdf',
    format: 'A4',
    margin: { top: '1cm', right: '1cm', bottom: '1cm', left: '1cm' },
    printBackground: true,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    switch (arg) {
      case '--input':
      case '-i':
        options.inputPath = args[++i];
        break;
      case '--output':
      case '-o':
        options.outputPath = args[++i];
        break;
      case '--format':
      case '-f':
        const format = args[++i] as 'A4' | 'Letter' | 'Legal';
        if (['A4', 'Letter', 'Legal'].includes(format)) {
          options.format = format;
        } else {
          console.error(`Invalid format: ${format}. Use A4, Letter, or Legal.`);
          process.exit(1);
        }
        break;
      case '--margin':
      case '-m':
        const marginValue = args[++i];
        // Assume format like "1cm" or "0.5in"
        options.margin = {
          top: marginValue,
          right: marginValue,
          bottom: marginValue,
          left: marginValue,
        };
        break;
      case '--no-background':
        options.printBackground = false;
        break;
      case '--help':
      case '-h':
        console.log(`
Usage: node exportToPdf.js [options]

Options:
  -i, --input <path>       Path to the HTML report file (default: playwright-report/index.html)
  -o, --output <path>      Output PDF file path (default: PlaywrightTestReport.pdf)
  -f, --format <format>    Paper format: A4, Letter, Legal (default: A4)
  -m, --margin <margin>    Margin for all sides (e.g., 1cm, 0.5in) (default: 1cm)
  --no-background          Do not print background colors and images
  -h, --help               Show this help message
        `);
        process.exit(0);
      default:
        console.error(`Unknown option: ${arg}`);
        console.error('Use --help for usage information.');
        process.exit(1);
    }
  }

  return options;
}

async function exportReportToPdf(options: PdfOptions): Promise<void> {
  const reportPath = path.resolve(process.cwd(), options.inputPath!);

  // Ensure the file exists
  if (!fs.existsSync(reportPath)) {
    throw new Error(`Report file not found at: ${reportPath}`);
  }

  console.log(`Generating PDF from: ${reportPath}`);

  // Launch a headless Chromium browser instance
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    // Navigate to the local HTML file URL
    await page.goto(`file://${reportPath}`, { waitUntil: 'networkidle' });

    // Optional: Emulate screen media to preserve on-screen styling
    await page.emulateMedia({ media: 'screen' });

    // Generate the PDF
    await page.pdf({
      path: options.outputPath!,
      format: options.format!,
      printBackground: options.printBackground!,
      margin: options.margin!,
    });

    console.log(`PDF generated successfully: ${options.outputPath}`);
  } finally {
    await browser.close();
  }
}

async function main() {
  try {
    const options = parseArgs();
    await exportReportToPdf(options);
  } catch (error) {
    console.error('Error generating PDF:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}