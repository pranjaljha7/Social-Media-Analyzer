

export async function extractTextFromImage(file, onProgress = () => {}) {
  const mod = await import("tesseract.js");
  const createWorker = mod.createWorker || mod.default.createWorker;

  const worker = await createWorker("eng", 1, {
    logger: (m) => {
      if (m.status === "recognizing text") {
        onProgress({
          progress: Math.round(m.progress * 100),
          status: "Recognizing text...",
        });
      } else {
        onProgress({ progress: 0, status: m.status });
      }
    },
  });

  try {
    const url = URL.createObjectURL(file);
    const result = await worker.recognize(url);
    URL.revokeObjectURL(url);
    return result.data.text.trim();
  } finally {
    await worker.terminate();
  }
}
