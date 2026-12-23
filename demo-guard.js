document.addEventListener("click", function(event) {
  const link = event.target.closest("a[href]");
  if (!link) return;
  const href = link.getAttribute("href");
  if (/^(https?:|\/\/|tel:|mailto:|sms:)/i.test(href)) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);