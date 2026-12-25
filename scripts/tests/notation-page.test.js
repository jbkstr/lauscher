// Gliederung der Notationsseite (js/categories-notation.js): Jede Übung steht in genau einer Gruppe, unter „Diktate“ führen
// Querverweise zu den Diktaten der anderen Kategorien.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("notation");

  /** Gruppen, wie sie auf der Seite stehen: { „Noten lesen“: [ids], … } */
  function readMenu(ctx) {
    const container = ctx.dom().el("notationMenu");
    sb.renderNotationTypeMenu(container, "notation", sb.buildNotationTypeMenuItems().NOTATION_TYPE_ITEMS);
    const sections = container.innerHTML.split('<section class="cat-group">').slice(1);
    const collect = (html, attr) => [...html.matchAll(new RegExp(`${attr}="([^"]+)"`, "g"))].map(match => match[1]);
    return sections.map(html => ({
      label: /<h3>([^<]+)<\/h3>/.exec(html)[1].replace("&amp;", "&"),
      items: collect(html, "data-open-cat-section"),
      links: collect(html, "data-notation-dictation-link")
    }));
  }

  t.test("Notationsseite: Lesen, Bilden, Diktate, Musiklehre und Tabulatur, jede Übung genau einmal", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const menu = readMenu(ctx);
    assert.deepEqual(menu.map(group => group.label), ["Noten lesen", "Selbst bilden", "Diktate", "Musiklehre", "Gitarre & Bass"]);
    const listed = menu.flatMap(group => group.items);
    const known = Array.from(sb.buildNotationTypeMenuItems().NOTATION_TYPE_ITEMS, item => item.id);
    assert.deepEqual([...listed].sort(), known.sort(), "neue Übungen auch in NOTATION_MENU_GROUPS eintragen");
    assert.equal(new Set(listed).size, listed.length);
  });

  t.test("Notationsseite: Querverweise führen zu echten Diktaten und stehen nur unter „Diktate“", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const menu = readMenu(ctx);
    const links = getLex("NOTATION_DICTATION_LINKS");
    assert.deepEqual(menu.filter(group => group.links.length).map(group => group.label), ["Diktate"]);
    assert.deepEqual(menu.find(group => group.links.length).links, Array.from(links, link => link.id));
    assert.deepEqual(Array.from(links, link => link.label()), ["Rhythmus-Diktat", "Kombi-Diktat", "Swing-Diktat", "Akkordfolgen-Diktat"]);

    // Das Ziel gibt es auf der Seite der anderen Kategorie wirklich
    for (const link of links) {
      const page = ctx.dom().el("categoryPageContent");
      sb.openCategoryPage(link.category, { skipHistoryPush: true });
      assert.ok(page.innerHTML.includes(`data-open-cat-section="${link.id}"`), `${link.category}/${link.id}`);
    }

    state.settings.explorerMode = true;
    const explorer = readMenu(ctx);
    assert.deepEqual(explorer.map(group => group.label), ["Noten lesen", "Musiklehre"], "Entdecker-Modus: keine leeren Gruppen");
    assert.ok(explorer.every(group => group.links.length === 0));
  });
};
