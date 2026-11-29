document.addEventListener("DOMContentLoaded", function () {
  if (typeof ARTICLES === "undefined" || !Array.isArray(ARTICLES) || ARTICLES.length === 0) {
    return;
  }

  // 1. Homepage: Featured Article (always index 0 in ARTICLES)
  var featuredEl = document.getElementById("featured-article");
  if (featuredEl) {
    var top = ARTICLES[0];
    var tagClass = top.tagColor === "green" ? "cat-green" : "cat-purple";
    var boxBg = top.tagColor === "green" ? "var(--green)" : "var(--purple)";
    featuredEl.innerHTML =
      '<div class="featured-card">' +
        '<a href="' + top.url + '" class="featured-img-wrap">' +
          '<img src="' + top.image + '" alt="' + (top.imageAlt || top.title) + '">' +
        '</a>' +
        '<div class="featured-body">' +
          '<p class="cat-tag ' + tagClass + '">' + top.tag + '</p>' +
          '<h2><a href="' + top.url + '">' + top.title + '</a></h2>' +
          '<p class="byline">By ' + top.author + '</p>' +
          '<p class="teaser">' + top.teaser + '</p>' +
          '<blockquote class="featured-quote" style="background:' + boxBg + ';">“' + top.quote + '”</blockquote>' +
          '<a class="read-more" href="' + top.url + '">Read essay →</a>' +
        '</div>' +
      '</div>';
  }

  // 2. Homepage: More Articles (next 3 entries)
  var moreEl = document.getElementById("more-articles");
  if (moreEl) {
    var rest = ARTICLES.slice(1, 4);
    moreEl.innerHTML = rest.map(renderCard).join("");
  }

  // 3. Articles Archive Page + Pillar Filter Tabs
  var archiveEl = document.getElementById("archive-grid");
  var tabsEl = document.getElementById("filter-tabs");
  if (archiveEl) {
    var pillars = ["All", "Work & Money", "Time & Milestones", "Mind & Self", "Being Taken Seriously"];
    if (tabsEl) {
      tabsEl.innerHTML = pillars.map(function (p, idx) {
        return '<button class="filter-tab' + (idx === 0 ? ' active' : '') + '" data-pillar="' + p + '">' + p + '</button>';
      }).join("");
      tabsEl.addEventListener("click", function (e) {
        if (!e.target.classList.contains("filter-tab")) return;
        tabsEl.querySelectorAll(".filter-tab").forEach(function (b) { b.classList.remove("active"); });
        e.target.classList.add("active");
        var chosen = e.target.getAttribute("data-pillar");
        var filtered = chosen === "All" ? ARTICLES : ARTICLES.filter(function (a) { return a.tag === chosen; });
        archiveEl.innerHTML = filtered.length
          ? filtered.map(renderCard).join("")
          : '<p class="coming-soon">New essays in this pillar coming soon.</p>';
      });
    }
    archiveEl.innerHTML = ARTICLES.map(renderCard).join("");
  }

  // 4. Individual Article Hero Image
  var heroEl = document.getElementById("article-hero");
  if (heroEl) {
    var slug = heroEl.getAttribute("data-slug");
    var current = ARTICLES.find(function (a) { return a.slug === slug; });
    if (current && current.image) {
      heroEl.innerHTML = '<img src="' + current.image + '" alt="' + (current.imageAlt || current.title) + '">';
    }
  }

  // 5. Individual Article Related Grid
  var relatedEl = document.getElementById("related-grid");
  if (relatedEl) {
    var curSlug = relatedEl.getAttribute("data-current");
    var others = ARTICLES.filter(function (a) { return a.slug !== curSlug; }).slice(0, 3);
    relatedEl.innerHTML = others.map(renderCard).join("");
  }

  function renderCard(a) {
    var tagClass = a.tagColor === "green" ? "cat-green" : "cat-purple";
    return (
      '<article class="article-card">' +
        '<a href="' + a.url + '" class="card-img-wrap">' +
          '<img src="' + a.image + '" alt="' + (a.imageAlt || a.title) + '">' +
        '</a>' +
        '<div class="card-body">' +
          '<p class="cat-tag ' + tagClass + '">' + a.tag + '</p>' +
          '<h3><a href="' + a.url + '">' + a.title + '</a></h3>' +
          '<p class="byline">By ' + a.author + '</p>' +
          '<p class="teaser">' + a.teaser + '</p>' +
          '<a class="read-more" href="' + a.url + '">Read essay →</a>' +
        '</div>' +
      '</article>'
    );
  }
});
