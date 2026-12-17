// Zet bij elke design rule het rule-ID als link voor de titel en vult de
// overzichtslijsten (#technicalList en #functionalList) in de samenvatting.
// Draait als ReSpec postProcess-stap, zodat het resultaat in snapshot.html staat.
function buildRuleLists(_config, document) {
  for (const rule of document.querySelectorAll(".rule")) {
    const label = rule.querySelector(".rulelab");
    const link = document.createElement("a");
    link.href = `#${rule.id}`;
    link.textContent = rule.id;
    label.prepend(link, ": ");

    const list = document.getElementById(`${rule.dataset.type}List`);
    if (list) {
      const item = document.createElement("li");
      item.innerHTML = label.innerHTML;
      list.append(item);
    }
  }
}
