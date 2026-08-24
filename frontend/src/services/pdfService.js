/**
 * pdfService.js
 * Extracts text from PDF files using pdf.js (Mozilla).
 * Runs entirely in the browser — no server round-trip needed.
 */

let pdfjsLib = null;

async function loadPdfJs() {
  if (pdfjsLib) return pdfjsLib;
  const mod = await import("pdfjs-dist");
  pdfjsLib = mod.default || mod;
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
  return pdfjsLib;
}

/**
 * Extract all text from a PDF File object.
 * @param {File} file - The PDF file from file input or drag-drop
 * @param {function} onProgress - optional callback(pct: number)
 * @returns {Promise<string>} - Extracted text content
 */
export async function extractTextFromPDF(file, onProgress = () => {}) {
  const lib = await loadPdfJs();
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await lib.getDocument({ data: arrayBuffer }).promise;

  const totalPages = pdf.numPages;
  let fullText = "";

  for (let i = 1; i <= totalPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items.map((item) => item.str).join(" ");
    fullText += pageText + "\n\n";
    onProgress(Math.round((i / totalPages) * 100));
  }

  return fullText.trim();
}
