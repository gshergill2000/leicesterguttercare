/* Leicester Gutter Care. Two small jobs, both optional: the site works without this file. */
(function () {
  // 1. On phones, show the bottom Call/WhatsApp bar only once the top buttons have scrolled away.
  var bar = document.getElementById('bar'), cta = document.getElementById('top-cta');
  if (bar) {
    if (cta && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        bar.classList.toggle('is-hidden', e[0].isIntersecting);
      }).observe(cta);
    } else {
      bar.classList.remove('is-hidden');
    }
  }

  // 2. The "get a price" form opens WhatsApp with the details already written.
  var form = document.getElementById('price-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim(), pc = form.elements.postcode.value.trim();
      if (!name) { form.elements.name.focus(); return; }
      if (!pc) { form.elements.postcode.focus(); return; }
      var lines = [
        "Hi, I'd like a price please.",
        'Name: ' + name,
        'Postcode: ' + pc,
        'House: ' + form.elements.house.value,
        'Need: ' + form.elements.need.value
      ];
      var more = form.elements.text.value.trim();
      if (more) lines.push('Details: ' + more);
      window.location.href = 'https://wa.me/447706412784?text=' + encodeURIComponent(lines.join('\n'));
    });
  }
})();
