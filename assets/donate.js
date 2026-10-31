/* Donate page: renders each coin's QR code and wires its Copy button.
   Bump the ?v= on this file's <script> tag in donate.html whenever an
   address changes, so no browser keeps showing a stale one. */
const DONATIONS = {
  SOL: '2xkCvcaXH42U8Hf1cp5dbDUS8AdM1fPkN77T4Z7AjFxG',
  ETH: '0x2988B6F160cA5C0e90D3F99d09d630afEd4a70Eb',
};

document.querySelectorAll('.donate-box').forEach((box) => {
  const address = DONATIONS[box.dataset.coin];
  const addressEl = box.querySelector('.donate-address');
  const qrCanvas = box.querySelector('.donate-qr');
  const copyBtn = box.querySelector('.donate-copy');

  addressEl.textContent = address;
  if (window.GobliQR) {
    window.GobliQR.renderToCanvas(qrCanvas, address, { fg: '#0b0f0c', bg: '#e7f0e0', scale: 6 });
  }

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address);
    } catch (err) {
      const range = document.createRange();
      range.selectNodeContents(addressEl);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
    copyBtn.textContent = 'Copied';
    copyBtn.classList.add('is-copied');
    setTimeout(() => { copyBtn.textContent = 'Copy'; copyBtn.classList.remove('is-copied'); }, 1800);
  });
});
