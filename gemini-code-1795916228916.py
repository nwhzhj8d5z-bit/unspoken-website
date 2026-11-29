articles_js = '''var ARTICLES = [
  {
    "slug": "the-waiting-room",
    "url": "article-the-waiting-room.html",
    "title": "The Waiting Room",
    "author": "Mariam Eltelemy",
    "tag": "Time & Milestones",
    "tagColor": "purple",
    "teaser": "We keep waiting for the perfect moment to start living. But who decided what perfect is? On the script of perfection, handed to us by culture, family and gender, and what happens when we stop waiting for it.",
    "quote": "Perfection is not an objective destination. It is a moving target.",
    "image": "cover-the-waiting-room.jpg",
    "imageAlt": "A woman sits alone on a row of chairs in a bare, quiet waiting room. Black and white photograph."
  },
  {
    "slug": "when-lights-are-on",
    "url": "article-when-lights-are-on.html",
    "title": "When Lights Are On, But Nobody's Home",
    "author": "Farida Younes",
    "tag": "Mind & Self",
    "tagColor": "green",
    "teaser": "On the dream that held you together, the adulthood nobody warned you about, and the question we're all too tired to ask: what does it actually mean to live?",
    "quote": "We're old enough to understand what we might lose, but young enough to still have so much to lose.",
    "image": "cover-lights-are-on.jpg",
    "imageAlt": "A lone figure standing on a skateboard in a pool of golden light on a crosswalk, while blurred silhouettes rush past in the dark."
  },
  {
    "slug": "entry-level-trap",
    "url": "article-entry-level-trap.html",
    "title": "The Entry-Level Trap",
    "author": "Mariam Eltelemy",
    "tag": "Work & Money",
    "tagColor": "purple",
    "teaser": "Why “entry-level” now means three years of experience nobody was willing to give you, and what that does to a generation waiting for its life to start.",
    "quote": "I didn't fail to knock. I knocked two hundred times.",
    "image": "cover-entry-level-trap.jpg",
    "imageAlt": "Overhead view of a sink full of mismatched coffee and tea cups in warm browns and ambers."
  }
];
'''

index_html = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Unspoken — You'll relate to this.</title>
<link rel="stylesheet" href="style.css">
</head>
<body>

<nav class="nav">
  <a class="logo" href="index.html" aria-label="Unspoken home">
    <p class="name">UNSPOKEN</p>
    <div class="div"></div>
    <p class="tag">ISSUE 01</p>
  </a>
  <div class="nav-links" id="navLinks">
    <a href="articles.html">Articles</a>
    <a href="about.html">About</a>
    <a href="submit.html">Submit</a>
  </div>
  <a class="subscribe-btn" href="subscribe.html">Subscribe</a>
  <button class="nav-mobile-toggle" onclick="document.getElementById('navLinks').classList.toggle('open')" aria-label="Menu">☰</button>
</nav>

<header class="hero">
  <p class="eyebrow">A magazine for what we don't say</p>
  <h1>You'll relate to this.</h1>
  <p class="sub">Articles on work &amp; money, time &amp; milestones, mind &amp; self, and the things our generation lives that no one names.</p>
</header>

<section class="featured-section" id="featured-article"></section>

<section class="more-section">
  <p class="section-label">More Articles</p>
  <div class="article-grid" id="more-articles"></div>
</section>

<section class="subscribe-block">
  <h2>Get the next article in your inbox.</h2>
  <p class="sub">Free. No spam. Just something you'll relate to.</p>
  <form class="sub-form" onsubmit="return subscribeUser(event, this)">
    <input type="email" name="email" placeholder="your email" required>
    <button type="submit">Subscribe</button>
  </form>
</section>

<footer class="site-footer">
  <div class="fl">
    <span class="mini-logo">UNSPOKEN</span>
    <span>© 2026 Unspoken Magazine</span>
  </div>
  <div class="social">
    <a href="#">Instagram</a>
    <a href="#">Twitter / X</a>
    <a href="contact.html">Contact Us</a>
  </div>
</footer>

<script src="articles.js"></script>
<script src="site.js"></script>
<script src="subscribe.js"></script>
</body>
</html>
'''

site_js = '''document.addEventListener("DOMContentLoaded", function () {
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
'''

articles_html = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Articles — Unspoken</title>
<link rel="stylesheet" href="style.css">
</head>
<body>

<nav class="nav">
  <a class="logo" href="index.html" aria-label="Unspoken home">
    <p class="name">UNSPOKEN</p>
    <div class="div"></div>
    <p class="tag">ISSUE 01</p>
  </a>
  <div class="nav-links" id="navLinks">
    <a href="articles.html" class="active">Articles</a>
    <a href="about.html">About</a>
    <a href="submit.html">Submit</a>
  </div>
  <a class="subscribe-btn" href="subscribe.html">Subscribe</a>
  <button class="nav-mobile-toggle" onclick="document.getElementById('navLinks').classList.toggle('open')" aria-label="Menu">☰</button>
</nav>

<section>
  <h1 class="article-page-title" style="margin-top:0;">Articles</h1>
  <div class="filter-tabs" id="filter-tabs"></div>
  <div class="article-grid" id="archive-grid"></div>
</section>

<section class="subscribe-block">
  <h2>Get the next article in your inbox.</h2>
  <p class="sub">Free. No spam. Just something you'll relate to.</p>
  <form class="sub-form" onsubmit="return subscribeUser(event, this)">
    <input type="email" name="email" placeholder="your email" required>
    <button type="submit">Subscribe</button>
  </form>
</section>

<footer class="site-footer">
  <div class="fl">
    <span class="mini-logo">UNSPOKEN</span>
    <span>© 2026 Unspoken Magazine</span>
  </div>
  <div class="social">
    <a href="#">Instagram</a>
    <a href="#">Twitter / X</a>
    <a href="contact.html">Contact Us</a>
  </div>
</footer>

<script src="articles.js"></script>
<script src="site.js"></script>
<script src="subscribe.js"></script>
</body>
</html>
'''

with open("articles.js", "w", encoding="utf-8") as f:
    f.write(articles_js)
with open("index.html", "w", encoding="utf-8") as f:
    f.write(index_html)
with open("site.js", "w", encoding="utf-8") as f:
    f.write(site_js)
with open("articles.html", "w", encoding="utf-8") as f:
    f.write(articles_html)

print("Ready")