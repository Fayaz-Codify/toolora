/** Offers a blob to the visitor as a file download. */
export function downloadBlob(blob: Blob, fileName: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = fileName;
    document.body.append(link);
    link.click();
    link.remove();

    // Safari cancels the download if the URL is revoked straight away.
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
