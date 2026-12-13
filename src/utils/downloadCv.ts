import { PROFILE } from '../data/portfolio';

export async function downloadCvPdf(): Promise<boolean> {
  try {
    const response = await fetch(PROFILE.cvPdfUrl, {
      credentials: 'include',
      cache: 'no-cache',
    });

    if (!response.ok) {
      return false;
    }

    const buffer = await response.arrayBuffer();
    const header = new Uint8Array(buffer.slice(0, 4));
    // Verify %PDF magic bytes so proxy HTML redirects are never saved as a broken .pdf
    const isPdf =
      header[0] === 0x25 &&
      header[1] === 0x50 &&
      header[2] === 0x44 &&
      header[3] === 0x46;

    if (!isPdf) {
      return false;
    }

    const blob = new Blob([buffer], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = 'Upendra_SE.pdf';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 4000);

    return true;
  } catch {
    return false;
  }
}
