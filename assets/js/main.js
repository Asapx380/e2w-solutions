// Each enhancement can fail independently; the HTML remains the fallback.
document.documentElement.classList.add('js');
for (const name of ['config','navigation','map','tabs','guide','reveal','diagnostic','comparator','faq','contact']) {
  import(`./modules/${name}.js`).then(module => module.init()).catch(error => console.error(`E2W: ${name}`, error));
}
