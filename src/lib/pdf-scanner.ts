import * as pdfjsLib from "pdfjs-dist";
import jsQR from "jsqr";

// Set worker source
if (typeof window !== "undefined") {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.mjs`;
}

/**
 * Scans a file (PDF or Image) for a QR code and returns the decoded string.
 */
export async function scanFileForQr(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file.type === "application/pdf") {
      const fileReader = new FileReader();
      fileReader.onload = async function () {
        const typedarray = new Uint8Array(this.result as ArrayBuffer);

        try {
          const pdf = await pdfjsLib.getDocument(typedarray).promise;
          // We assume the QR code is on the first page
          const page = await pdf.getPage(1);
          
          const scale = 2.0; // Scale up to improve QR detection
          const viewport = page.getViewport({ scale });

          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");
          
          if (!context) {
            reject(new Error("Could not create canvas context"));
            return;
          }

          canvas.height = viewport.height;
          canvas.width = viewport.width;

          const renderContext = {
            canvasContext: context,
            viewport: viewport,
          };

          await page.render(renderContext).promise;

          const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height);

          if (code) {
            resolve(code.data);
          } else {
            reject(new Error("QR code tidak ditemukan di halaman pertama PDF."));
          }
        } catch (error) {
          reject(new Error("Gagal membaca file PDF."));
        }
      };
      fileReader.readAsArrayBuffer(file);
    } else if (file.type.startsWith("image/")) {
      const fileReader = new FileReader();
      fileReader.onload = function () {
        const img = new Image();
        img.onload = function () {
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");
          
          if (!context) {
            reject(new Error("Could not create canvas context"));
            return;
          }

          canvas.width = img.width;
          canvas.height = img.height;
          context.drawImage(img, 0, 0, img.width, img.height);

          const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height);

          if (code) {
            resolve(code.data);
          } else {
            reject(new Error("QR code tidak ditemukan di gambar."));
          }
        };
        img.src = this.result as string;
      };
      fileReader.readAsDataURL(file);
    } else {
      reject(new Error("Format file tidak didukung. Harap upload PDF atau Gambar."));
    }
  });
}
