// Google Analytics 4 측정 ID (예: "G-XXXXXXXXXX")를 입력하면 방문자 및 글별 열람 통계가 자동 기록됩니다.
const GA_MEASUREMENT_ID = "G-GRHSC6JWQC";

const BLOGS = [
  {
    id: "hanjeom",
    name: "한 점의 시선",
    shortLabel: "유물 · 회화",
    tagline: "옛 그림과 유물 한 점을 골라 소장처와 기록을 따라 읽는 시선",
    url: "https://hanjeom-siseon.blogspot.com/",
    feedBase: "https://hanjeom-siseon.blogspot.com/feeds/posts/default",
  },
{
  id: "samhan",
    name: "삼한시귀감 선독",
      shortLabel: "고려 한시",
        tagline: "『삼한시귀감』에 담긴 고려·신라 한시의 원문과 번역, 여운",
          url: "https://samhansigwigam.blogspot.com/",
            feedBase: "https://samhansigwigam.blogspot.com/feeds/posts/default",
  },
{
  id: "baengnyeon",
    name: "종이 위의 백년",
      shortLabel: "근현대 신문",
        tagline: "1900~1990년대 옛 신문과 잡지 속 사건과 생활사의 장면",
          url: "https://baengnyeon.blogspot.com/",
            feedBase: "https://baengnyeon.blogspot.com/feeds/posts/default",
  },
{
  id: "saryo",
    name: "사료의 뒤편",
      shortLabel: "실록 · 인물",
        tagline: "사료의 행간에 숨은 인물과 사건의 사람 냄새 나는 뒷이야기",
          url: "https://saryo-dwipyeon.blogspot.com/",
            feedBase: "https://saryo-dwipyeon.blogspot.com/feeds/posts/default",
  },
{
  id: "jido",
    name: "지도 위의 이름",
      shortLabel: "지명 · 물길",
        tagline: "도읍과 성곽, 나루와 고개에 새겨진 옛 지명의 유래",
          url: "https://jido-name.blogspot.com/",
            feedBase: "https://jido-name.blogspot.com/feeds/posts/default",
  },
{
  id: "butkkeut",
    name: "붓끝의 안부",
      shortLabel: "편지 · 서간",
        tagline: "옛사람이 붓끝에 담아 보낸 편지와 서간 속 마음의 기록",
          url: "https://butkkeut-anbu.blogspot.com/",
            feedBase: "https://butkkeut-anbu.blogspot.com/feeds/posts/default",
  },
{
  id: "yakbang",
    name: "약방의 오래된 기록",
      shortLabel: "의서 · 본초",
        tagline: "조선과 근대의 의서·문집 속에서 계절마다 몸을 돌보던 양생과 약방의 기록",
          url: "https://yakbang-records.blogspot.com/",
            feedBase: "https://yakbang-records.blogspot.com/feeds/posts/default",
  },
{
  id: "stone",
    name: "돌에 새긴 문장",
      shortLabel: "금석문 · 현판",
        tagline: "옛 비석과 금석문, 고택의 현판과 주련에 새겨진 한문과 사람의 이야기",
          url: "https://stone-sentences.blogspot.com/",
            feedBase: "https://stone-sentences.blogspot.com/feeds/posts/default",
  },
{
  id: "bueok",
    name: "부엌의 오래된 기록",
      shortLabel: "고조리서 · 식문화",
        tagline: "고조리서와 농서·문집 속에서 한 끼의 음식과 부엌 살림이 남긴 기록",
          url: "https://bueok-records.blogspot.com/",
            feedBase: "https://bueok-records.blogspot.com/feeds/posts/default",
  },
];

const state = {
  posts: [],
  curationPosts: [],
  blogMeta: {},
  filterBlog: "all", // 'all' | blog.id | 'latest'
  sortBy: "newest",
  searchQuery: "",
  activeTag: "",
  searchOpen: false,
  loading: false,
  errors: [],
  currentPostUid: null,
  readerFont: "md",
  readerDark: false,
};

const els = {
  todayDate: document.getElementById("todayDate"),
  totalIssueText: document.getElementById("totalIssueText"),
  seriesNav: document.getElementById("seriesNav"),
  seriesViewTabs: document.getElementById("seriesViewTabs"),
  seriesSelect: document.getElementById("seriesSelect"),
  searchResultsSection: document.getElementById("searchResultsSection"),
  curationSection: document.getElementById("curationSection"),
  searchDrawer: document.getElementById("searchDrawer"),
  toggleSearchBtn: document.getElementById("toggleSearchBtn"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  sortSelect: document.getElementById("sortSelect"),
  tagBar: document.getElementById("tagBar"),
  refreshBtn: document.getElementById("refreshBtn"),
  homeLogoBtn: document.getElementById("homeLogoBtn"),
  mainView: document.getElementById("mainView"),
  footerLinks: document.getElementById("footerLinks"),
  privacyInfoBtn: document.getElementById("privacyInfoBtn"),
  visitCounterWrap: document.getElementById("visitCounterWrap"),
  visitCountValue: document.getElementById("visitCountValue"),
  readerModal: document.getElementById("readerModal"),
  readerShell: document.getElementById("readerShell"),
  readerScroll: document.getElementById("readerScroll"),
  closeReaderBtn: document.getElementById("closeReaderBtn"),
  readerThemeBtn: document.getElementById("readerThemeBtn"),
  readerOriginalLink: document.getElementById("readerOriginalLink"),
  readerSeriesTag: document.getElementById("readerSeriesTag"),
  readerDate: document.getElementById("readerDate"),
  readerTitle: document.getElementById("readerTitle"),
  readerTags: document.getElementById("readerTags"),
  readerBody: document.getElementById("readerBody"),
  readerOriginCta: document.getElementById("readerOriginCta"),
  readerOriginBlogName: document.getElementById("readerOriginBlogName"),
  readerOriginCtaLink: document.getElementById("readerOriginCtaLink"),
  prevPostBtn: document.getElementById("prevPostBtn"),
  prevPostTitle: document.getElementById("prevPostTitle"),
  nextPostBtn: document.getElementById("nextPostBtn"),
  nextPostTitle: document.getElementById("nextPostTitle"),
  readerRelated: document.getElementById("readerRelated"),
};

function initAnalytics() {
  if (!GA_MEASUREMENT_ID) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);
}

function trackPostRead(post) {
  if (typeof window.gtag !== "function") return;
  window.gtag("event", "post_read", {
    blog_name: post.blogName,
    post_title: post.title,
    post_url: post.url,
  });
}

function initHeaderMeta() {
  const now = new Date();
  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
  els.todayDate.textContent = `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 (${weekdays[now.getDay()]})`;

  els.footerLinks.innerHTML = BLOGS.map(
    (b) => `<a href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.name)}</a>`
  ).join(`<span class="footer-sep" aria-hidden="true">·</span>`);
}

async function initVisitCounter() {
  try {
    const visitedKey = "gogeumjae_visited";
    const alreadyCounted = sessionStorage.getItem(visitedKey) === "1";
    const endpoint = alreadyCounted
      ? "https://abacus.jasoncameron.dev/get/iloveadi-gogeumjae/visits"
      : "https://abacus.jasoncameron.dev/hit/iloveadi-gogeumjae/visits";

    const res = await fetch(endpoint, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (typeof data?.value === "number" && data.value >= 0) {
      sessionStorage.setItem(visitedKey, "1");
      els.visitCountValue.textContent = data.value.toLocaleString("ko-KR");
      els.visitCounterWrap.hidden = false;
    }
  } catch {
    // Keep counter hidden if network/counter service is unavailable
  }
}

function fetchJsonp(url, timeoutMs = 15000) {
  return new Promise((resolve, reject) => {
    const cb = `__bs_cb_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const script = document.createElement("script");
    let settled = false;

    const cleanup = () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      delete window[cb];
    };

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error("요청 시간 초과"));
    }, timeoutMs);

    window[cb] = (data) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      cleanup();
      resolve(data);
    };

    script.onerror = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      cleanup();
      reject(new Error("피드 로드 실패"));
    };

    const sep = url.includes("?") ? "&" : "?";
    script.src = `${url}${sep}callback=${cb}`;
    document.head.appendChild(script);
  });
}

async function fetchAllBlogPosts(blog) {
  const pageSize = 150;
  const firstUrl = `${blog.feedBase}?alt=json-in-script&max-results=${pageSize}&start-index=1`;
  const firstData = await fetchJsonp(firstUrl);
  const feed = firstData.feed || {};
  const totalResults = Number(feed.openSearch$totalResults?.$t || 0);
  const entries = [...(feed.entry || [])];

  const pagePromises = [];
  for (let start = pageSize + 1; start <= totalResults; start += pageSize) {
    const nextUrl = `${blog.feedBase}?alt=json-in-script&max-results=${pageSize}&start-index=${start}`;
    pagePromises.push(fetchJsonp(nextUrl).then((d) => d.feed?.entry || []));
  }
  if (pagePromises.length > 0) {
    const rest = await Promise.all(pagePromises);
    rest.forEach((arr) => entries.push(...arr));
  }

  return {
    meta: {
      title: feed.title?.$t || blog.name,
      subtitle: feed.subtitle?.$t?.trim() || blog.tagline,
      total: totalResults || entries.length,
    },
    posts: entries.map((entry, idx) => normalizeEntry(entry, blog, idx)),
  };
}

function upgradeImageUrl(url, size = "w800") {
  if (!url) return "";
  return url
    .replace(/\/s72-c\//, `/${size}/`)
    .replace(/\/w72-h72[^/]*\//, `/${size}/`);
}

function stripHtmlToExcerpt(html, maxLen = 150) {
  if (!html) return "";
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("style, script, noscript").forEach((el) => el.remove());
  const text = (doc.body.textContent || "").replace(/\s+/g, " ").trim();
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen).trim()}…`;
}

function extractFirstImageFromHtml(html) {
  if (!html) return "";
  const doc = new DOMParser().parseFromString(html, "text/html");
  const img = doc.querySelector("img");
  return img?.getAttribute("src") || "";
}

function normalizeEntry(entry, blog, idx) {
  const title = entry.title?.$t?.trim() || "(제목 없음)";
  const published = entry.published?.$t || entry.updated?.$t || "";
  const dateObj = published ? new Date(published) : null;
  const altLink = entry.link?.find((l) => l.rel === "alternate")?.href || blog.url;
  const rawHtml = entry.content?.$t || entry.summary?.$t || "";
  const tags = (entry.category || []).map((c) => c.term).filter(Boolean);
  const firstImg = extractFirstImageFromHtml(rawHtml);
  const rawThumb = firstImg || entry.media$thumbnail?.url || "";

  return {
    uid: `${blog.id}-${entry.id?.$t || idx}`,
    blogId: blog.id,
    blogName: blog.name,
    blogShortLabel: blog.shortLabel,
    title,
    published,
    timestamp: dateObj ? dateObj.getTime() : 0,
    dateFormatted: dateObj ? formatDate(dateObj) : "",
    url: altLink,
    tags,
    heroImg: firstImg || upgradeImageUrl(rawThumb, "s1600"),
    thumb: firstImg || upgradeImageUrl(rawThumb, "s800"),
    excerpt: stripHtmlToExcerpt(rawHtml, 150),
    rawHtml,
  };
}

function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}.${m}.${d}`;
}

async function loadAllFeeds() {
  state.loading = true;
  state.errors = [];
  els.refreshBtn.disabled = true;
  els.mainView.innerHTML = `
    <div class="loading-curtain">
      <div class="loading-line" aria-hidden="true"></div>
      <p>고금재의 최신 원고를 펼치고 있습니다…</p>
    </div>
  `;

  const results = await Promise.allSettled(BLOGS.map(fetchAllBlogPosts));
  const mergedPosts = [];

  results.forEach((res, i) => {
    const blog = BLOGS[i];
    if (res.status === "fulfilled") {
      state.blogMeta[blog.id] = res.value.meta;
      mergedPosts.push(...res.value.posts);
    } else {
      state.errors.push(blog.name);
    }
  });

  // Sort globally newest-first by default
  mergedPosts.sort((a, b) => b.timestamp - a.timestamp);
  state.posts = mergedPosts;
  state.loading = false;
  els.refreshBtn.disabled = false;

  els.totalIssueText.textContent = `총 ${state.posts.length}편의 기록이 모여 있습니다`;
  renderSeriesNav();
  renderMain();
}

function renderSeriesNav() {
  els.seriesViewTabs.innerHTML = `
    <button class="series-nav-btn ${state.filterBlog === "all" ? "is-active" : ""}" data-filter="all" type="button">오늘의 호</button>
    <button class="series-nav-btn ${state.filterBlog === "latest" ? "is-active" : ""}" data-filter="latest" type="button">최신 전체 <span class="series-count">${state.posts.length}</span></button>
  `;

  const selectedBlog = BLOGS.find((b) => b.id === state.filterBlog);
  els.seriesSelect.className = selectedBlog
    ? `series-select theme-${selectedBlog.id}`
    : "series-select";

  els.seriesSelect.innerHTML = [
    `<option value="">서재별 보기 (${BLOGS.length})</option>`,
    ...BLOGS.map((blog) => {
      const count = state.posts.filter((p) => p.blogId === blog.id).length;
      const selected = state.filterBlog === blog.id ? "selected" : "";
      return `<option value="${blog.id}" ${selected}>${escapeHtml(blog.name)} (${count})</option>`;
    }),
  ].join("");
}

function renderTagBar() {
  const basePosts =
    state.filterBlog === "all" || state.filterBlog === "latest"
      ? state.posts
      : state.posts.filter((p) => p.blogId === state.filterBlog);

  const counts = new Map();
  basePosts.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));

  const sorted = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "ko"))
    .slice(0, 16);

  if (sorted.length === 0) {
    els.tagBar.innerHTML = "";
    return;
  }

  els.tagBar.innerHTML = [
    `<button class="tag-chip ${state.activeTag === "" ? "is-active" : ""}" data-tag="" type="button">전체 주제</button>`,
    ...sorted.map(
      ([tag, count]) =>
        `<button class="tag-chip ${state.activeTag === tag ? "is-active" : ""}" data-tag="${escapeHtml(
          tag
        )}" type="button">${escapeHtml(tag)} (${count})</button>`
    ),
  ].join("");
}

function getFilteredPosts() {
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = state.posts.filter((post) => {
    if (state.filterBlog !== "all" && state.filterBlog !== "latest" && post.blogId !== state.filterBlog) {
      return false;
    }
    if (state.activeTag && !post.tags.includes(state.activeTag)) {
      return false;
    }
    if (q) {
      const hay = `${post.title} ${post.excerpt} ${post.tags.join(" ")} ${post.blogName}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (state.sortBy === "oldest") return a.timestamp - b.timestamp;
    if (state.sortBy === "title") return a.title.localeCompare(b.title, "ko");
    return b.timestamp - a.timestamp;
  });

  return filtered;
}

function getKstDateInfo() {
  const now = new Date();
  const kstMs = now.getTime() + 9 * 60 * 60 * 1000;
  const kst = new Date(kstMs);
  const year = kst.getUTCFullYear();
  const month = kst.getUTCMonth() + 1;
  const day = kst.getUTCDate();
  const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const dateDisplay = `${year}.${String(month).padStart(2, "0")}.${String(day).padStart(2, "0")}`;
  return { year, month, day, dateKey, dateDisplay };
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function getSeasonProfile(month) {
  if (month >= 3 && month <= 5) {
    return {
      seasonName: "봄",
      note: "봄빛과 새싹, 춘흥의 시편을 모았습니다",
      keywords: ["봄", "춘", "꽃", "매화", "버들", "나비", "비", "보리", "새", "농사", "약초"],
    };
  }
  if (month >= 6 && month <= 8) {
    return {
      seasonName: "여름",
      note: "여름날 물길과 산천, 더위를 식히던 기록",
      keywords: ["여름", "하", "비", "강", "물", "나루", "매미", "소나기", "부채", "더위", "바다"],
    };
  }
  if (month >= 9 && month <= 11) {
    return {
      seasonName: "가을",
      note: "가을바람과 단풍, 추수·사색의 기록",
      keywords: ["가을", "추", "국화", "달", "기러기", "서리", "단풍", "산", "바람", "수확", "밤"],
    };
  }
  return {
    seasonName: "겨울",
    note: "겨울밤 촛불과 눈, 따스한 양생과 서간의 기록",
    keywords: ["겨울", "동", "눈", "설", "추위", "촛불", "밤", "안부", "편지", "약", "만두", "국", "불"],
  };
}

function cleanSummaryText(str) {
  return String(str || "")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getPostThumb(post) {
  if (post?.thumb) return post.thumb;
  const live = state.posts.find((p) => p.url === post?.link || p.link === post?.link);
  return live?.thumb || "";
}

function formatIsoToDotDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return formatDate(d);
}

async function loadCuration() {
  try {
    const res = await fetch("./posts.json", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    const posts = Array.isArray(data) ? data : data?.posts;
    if (!Array.isArray(posts) || posts.length === 0) return;

    state.curationPosts = posts.filter((p) => p && p.title && p.link);
    renderSearchResults();
    renderCuration();
  } catch {
    // posts.json 로드 실패 시 큐레이션 영역을 숨긴 채 기존 서재 목록만 정상 표시
    state.curationPosts = [];
    els.curationSection.hidden = true;
  }
}

function renderCuration() {
  const hasQuery = Boolean(state.searchQuery.trim() || state.activeTag);
  if (state.filterBlog !== "all" || hasQuery || state.curationPosts.length === 0) {
    els.curationSection.hidden = true;
    return;
  }

  const posts = state.curationPosts;
  const { dateKey, dateDisplay, month } = getKstDateInfo();
  const season = getSeasonProfile(month);

  // 1. [오늘의 고금 한 점]: KST 날짜 시드 기반 매일 다른 1편 선정
  const spotlightIdx = hashString(`spotlight-${dateKey}`) % posts.length;
  const spotlight = posts[spotlightIdx];

  // 2. [계절·시대의 추천 글]: 계절/인문 키워드 + 날짜 시드 기반으로 서로 다른 블로그 3편 선정
  const humanitiesHints = ["기록", "시", "그림", "도읍", "편지", "음식", "사료", "사람", "이름", "약"];
  const scored = posts
    .filter((p) => p.link !== spotlight.link)
    .map((p) => {
      const hay = `${p.title} ${p.summary || ""} ${(p.tags || []).join(" ")}`;
      let score = 0;
      season.keywords.forEach((kw) => {
        if (hay.includes(kw)) score += 4;
      });
      humanitiesHints.forEach((kw) => {
        if (hay.includes(kw)) score += 1;
      });
      // 매일 같은 동점 글이 고정되지 않도록 날짜 시드 가중치 추가
      const dailyJitter = (hashString(`${dateKey}-${p.link}`) % 100) / 100;
      return { post: p, score: score + dailyJitter };
    })
    .sort((a, b) => b.score - a.score);

  const seasonalPicks = [];
  const usedBlogs = new Set([spotlight.blogId]);

  for (const item of scored) {
    if (!usedBlogs.has(item.post.blogId)) {
      seasonalPicks.push(item.post);
      usedBlogs.add(item.post.blogId);
    }
    if (seasonalPicks.length === 3) break;
  }

  // 만약 3편 미만이면 같은 블로그 조건만 완화해 3편 채움
  if (seasonalPicks.length < 3) {
    const usedPickBlogs = new Set(seasonalPicks.map((p) => p.blogId));
    for (const item of scored) {
      if (seasonalPicks.length >= 3) break;
      if (!usedPickBlogs.has(item.post.blogId)) {
        seasonalPicks.push(item.post);
        usedPickBlogs.add(item.post.blogId);
      }
    }
  }

  els.curationSection.innerHTML = `
    <article class="curation-spotlight theme-${escapeHtml(spotlight.blogId || "hanjeom")}">
      ${
        getPostThumb(spotlight)
          ? `<div class="curation-spotlight__media"><img src="${escapeHtml(getPostThumb(spotlight))}" alt="" loading="lazy" /></div>`
          : ""
      }
      <div class="curation-spotlight__body">
        <div class="curation-label-row">
          <span class="curation-kicker">오늘의 고금 한 점</span>
          <span class="series-pill">${escapeHtml(spotlight.blogName || "")}</span>
          <time class="curation-date-chip">${escapeHtml(dateDisplay)} 선정</time>
        </div>
        <h2 class="curation-spotlight__title">${escapeHtml(spotlight.title)}</h2>
        <p class="curation-spotlight__excerpt">${escapeHtml(cleanSummaryText(spotlight.summary))}</p>
      </div>
      <div class="curation-spotlight__actions">
        <a
          class="curation-read-btn"
          href="${escapeHtml(spotlight.link)}"
          target="_blank"
          rel="noopener noreferrer"
          data-curation-link="${escapeHtml(spotlight.link)}"
        >
          읽어보기 →
        </a>
        <a
          class="curation-ext-link"
          href="${escapeHtml(spotlight.link)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          원문 ↗
        </a>
      </div>
    </article>

    <div class="curation-subhead">
      <h3>계절·시대의 추천 글 · ${escapeHtml(season.seasonName)}</h3>
      <span class="curation-season-note">${escapeHtml(season.note)}</span>
    </div>

    <div class="curation-seasonal-grid">
      ${seasonalPicks
        .map((p) => {
          const thumb = getPostThumb(p);
          return `
        <article class="curation-card theme-${escapeHtml(p.blogId || "hanjeom")}">
          ${
            thumb
              ? `<div class="curation-card__media"><img src="${escapeHtml(thumb)}" alt="" loading="lazy" /></div>`
              : ""
          }
          <div class="curation-card__meta">
            <span class="series-pill">${escapeHtml(p.blogName || "")}</span>
            <time class="curation-card__date">${escapeHtml(formatIsoToDotDate(p.published))}</time>
          </div>
          <h4 class="curation-card__title">${escapeHtml(p.title)}</h4>
          <p class="curation-card__excerpt">${escapeHtml(cleanSummaryText(p.summary))}</p>
          <div class="curation-card__foot">
            <a
              class="curation-card__link"
              href="${escapeHtml(p.link)}"
              target="_blank"
              rel="noopener noreferrer"
              data-curation-link="${escapeHtml(p.link)}"
            >
              읽어보기 →
            </a>
            <a
              class="curation-ext-link"
              href="${escapeHtml(p.link)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              원문 ↗
            </a>
          </div>
        </article>
      `;
        })
        .join("")}
    </div>
  `;

  els.curationSection.hidden = false;
}

function highlightTerms(text, terms) {
  let safe = escapeHtml(text);
  for (const term of terms) {
    if (!term) continue;
    const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(${escapedTerm})`, "gi");
    safe = safe.replace(re, '<mark class="search-hl">$1</mark>');
  }
  return safe;
}

function renderSearchResults() {
  const rawQuery = state.searchQuery.trim();
  if (!rawQuery) {
    els.searchResultsSection.hidden = true;
    els.searchResultsSection.innerHTML = "";
    return;
  }

  const terms = rawQuery
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  // posts.json 데이터 우선 사용 (미로드 시 실시간 피드 폴백)
  const sourcePosts =
    state.curationPosts.length > 0
      ? state.curationPosts
      : state.posts.map((p) => ({
          blogId: p.blogId,
          blogName: p.blogName,
          title: p.title,
          link: p.url,
          published: p.published,
          summary: p.excerpt,
          tags: p.tags,
        }));

  const matches = sourcePosts
    .map((post) => {
      const titleLc = (post.title || "").toLowerCase();
      const summaryLc = (post.summary || "").toLowerCase();
      const blogLc = (post.blogName || "").toLowerCase();
      const tagsLc = (post.tags || []).join(" ").toLowerCase();
      const combined = `${titleLc} ${summaryLc} ${blogLc} ${tagsLc}`;

      if (!terms.every((t) => combined.includes(t))) return null;

      let score = 0;
      for (const t of terms) {
        if (titleLc.includes(t)) score += 6;
        if (tagsLc.includes(t)) score += 4;
        if (blogLc.includes(t)) score += 3;
        if (summaryLc.includes(t)) score += 1;
      }
      return { post, score };
    })
    .filter(Boolean)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const ta = a.post.published ? Date.parse(a.post.published) : 0;
      const tb = b.post.published ? Date.parse(b.post.published) : 0;
      return tb - ta;
    });

  const visibleMatches = matches.slice(0, 12).map((m) => m.post);
  const countNote =
    matches.length > 12
      ? `총 ${matches.length}편 중 12편 표시`
      : `총 ${matches.length}편`;

  els.searchResultsSection.innerHTML = `
    <div class="search-results__head">
      <div class="search-results__title-wrap">
        <h2>통합 검색 결과</h2>
        <span class="search-results__meta">‘${escapeHtml(rawQuery)}’ · ${countNote}</span>
      </div>
      <button id="resetSearchBtn" class="search-reset-btn" type="button">검색 닫기</button>
    </div>
    ${
      visibleMatches.length > 0
        ? `<div class="search-results-grid">
            ${visibleMatches
              .map((p) => {
                const thumb = getPostThumb(p);
                return `
              <article class="curation-card theme-${escapeHtml(p.blogId || "hanjeom")}">
                ${
                  thumb
                    ? `<div class="curation-card__media"><img src="${escapeHtml(thumb)}" alt="" loading="lazy" /></div>`
                    : ""
                }
                <div class="curation-card__meta">
                  <span class="series-pill">${highlightTerms(p.blogName || "", terms)}</span>
                  <time class="curation-card__date">${escapeHtml(formatIsoToDotDate(p.published))}</time>
                </div>
                <h3 class="curation-card__title">${highlightTerms(p.title || "", terms)}</h3>
                <p class="curation-card__excerpt">${highlightTerms(cleanSummaryText(p.summary), terms)}</p>
                ${
                  p.tags?.length
                    ? `<div class="search-card__tags">${p.tags
                        .slice(0, 3)
                        .map((t) => `<span class="search-card__tag">${highlightTerms(t, terms)}</span>`)
                        .join("")}</div>`
                    : ""
                }
                <div class="curation-card__foot">
                  <a
                    class="curation-card__link"
                    href="${escapeHtml(p.link)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-curation-link="${escapeHtml(p.link)}"
                  >
                    읽어보기 →
                  </a>
                  <a
                    class="curation-ext-link"
                    href="${escapeHtml(p.link)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    원문 ↗
                  </a>
                </div>
              </article>
            `;
              })
              .join("")}
          </div>`
        : `<div class="search-empty">‘${escapeHtml(rawQuery)}’와 일치하는 글이 없습니다. 다른 키워드로 찾아보세요.</div>`
    }
  `;

  els.searchResultsSection.hidden = false;
}

function renderMain() {
  if (state.loading) return;
  renderTagBar();
  renderSearchResults();
  renderCuration();

  const hasTagFilter = Boolean(state.activeTag);
  if (state.filterBlog === "all" && !hasTagFilter) {
    renderMagazineHome();
  } else {
    renderFilteredGrid();
  }
}

/**
 * 매거진 홈: 권두 특집 + 3개 추천 + 6개 연재 섹션
 */
function renderMagazineHome() {
  if (state.posts.length === 0) {
    els.mainView.innerHTML = `<div class="loading-curtain"><p>불러온 글이 없습니다.</p></div>`;
    return;
  }

  // Pick a lead post that has a good cover image
  const leadPost = state.posts.find((p) => p.heroImg) || state.posts[0];

  // Pick 3 curated highlights from OTHER blogs so the top spread showcases diversity
  const picks = [];
  const usedBlogs = new Set([leadPost.blogId]);
  for (const post of state.posts) {
    if (post.uid === leadPost.uid) continue;
    if (!usedBlogs.has(post.blogId)) {
      picks.push(post);
      usedBlogs.add(post.blogId);
    }
    if (picks.length === 3) break;
  }
  // Fill remaining if fewer than 3
  for (const post of state.posts) {
    if (picks.length >= 3) break;
    if (post.uid !== leadPost.uid && !picks.includes(post)) picks.push(post);
  }

  const heroHtml = `
    <section class="hero-spread" aria-label="권두 특집">
      <article class="hero-lead theme-${leadPost.blogId}" data-open-post="${escapeHtml(leadPost.uid)}">
        ${leadPost.heroImg
      ? `<div class="hero-lead__media"><img src="${escapeHtml(leadPost.heroImg)}" alt="" /></div>`
      : ""
    }
        <div class="hero-lead__meta">
          <span class="series-pill">${escapeHtml(leadPost.blogName)}</span>
          <time class="hero-lead__date">${escapeHtml(leadPost.dateFormatted)}</time>
        </div>
        <h2 class="hero-lead__title">${escapeHtml(leadPost.title)}</h2>
        <p class="hero-lead__excerpt">${escapeHtml(leadPost.excerpt)}</p>
      </article>

      <aside class="hero-picks" aria-label="함께 읽을 글">
        <div class="picks-heading">고금재의 최신 시선</div>
        ${picks
      .map(
        (p) => `
          <article class="pick-item theme-${p.blogId}" data-open-post="${escapeHtml(p.uid)}">
            <div class="pick-item__body">
              <div class="pick-item__meta">
                <span class="series-pill">${escapeHtml(p.blogName)}</span>
                <time class="pick-item__date">${escapeHtml(p.dateFormatted)}</time>
              </div>
              <h3 class="pick-item__title">${escapeHtml(p.title)}</h3>
              <p class="pick-item__excerpt">${escapeHtml(p.excerpt)}</p>
            </div>
            ${p.thumb ? `<img class="pick-item__thumb" src="${escapeHtml(p.thumb)}" alt="" loading="lazy" />` : ""}
          </article>
        `
      )
      .join("")}
      </aside>
    </section>
  `;

  // Render 6 Curated Magazine Columns
  const sectionsHtml = BLOGS.map((blog) => {
    const blogPosts = state.posts.filter((p) => p.blogId === blog.id);
    if (blogPosts.length === 0) return "";
    const meta = state.blogMeta[blog.id];
    const lead = blogPosts[0];
    const rest = blogPosts.slice(1, 5);

    return `
      <section class="series-section theme-${blog.id}" aria-label="${escapeHtml(blog.name)}">
        <div class="series-section__head">
          <div class="series-section__title-wrap">
            <h2 class="series-section__title">${escapeHtml(meta?.title || blog.name)}</h2>
            <span class="series-section__sub">${escapeHtml(blog.tagline)}</span>
          </div>
          <button class="series-more-btn" type="button" data-filter-jump="${blog.id}">
            전체 ${blogPosts.length}편 보기 →
          </button>
        </div>

        <div class="series-layout">
          <article class="series-lead" data-open-post="${escapeHtml(lead.uid)}">
            ${lead.thumb
        ? `<img class="series-lead__img" src="${escapeHtml(lead.thumb)}" alt="" loading="lazy" />`
        : ""
      }
            <div>
              <h3 class="series-lead__title">${escapeHtml(lead.title)}</h3>
              <p class="series-lead__excerpt">${escapeHtml(lead.excerpt)}</p>
              <time class="series-lead__date">${escapeHtml(lead.dateFormatted)}</time>
            </div>
          </article>

          <ul class="series-headlines">
            ${rest.length
        ? rest
          .map(
            (p) => `
                  <li class="series-headline-row" data-open-post="${escapeHtml(p.uid)}">
                    <span class="headline-text">${escapeHtml(p.title)}</span>
                    <time class="headline-date">${escapeHtml(p.dateFormatted)}</time>
                  </li>
                `
          )
          .join("")
        : `<li class="series-headline-row" data-open-post="${escapeHtml(lead.uid)}"><span class="headline-text">이 서재의 첫 번째 기록입니다.</span><time class="headline-date">${escapeHtml(lead.dateFormatted)}</time></li>`
      }
          </ul>
        </div>
      </section>
    `;
  }).join("");

  els.mainView.innerHTML = `${heroHtml}<div class="series-showcase">${sectionsHtml}</div>`;
}

function renderFilteredGrid() {
  const posts = getFilteredPosts();
  const activeBlog = BLOGS.find((b) => b.id === state.filterBlog);
  const heading = activeBlog
    ? activeBlog.name
    : state.searchQuery
      ? `‘${state.searchQuery}’ 검색 결과`
      : state.activeTag
        ? `#${state.activeTag}`
        : "고금재 전체 글";
  const desc = activeBlog
    ? state.blogMeta[activeBlog.id]?.subtitle || activeBlog.tagline
    : "시간의 흐름에 따라 각 서재의 글을 나란히 읽어 봅니다.";

  const cardsHtml = posts.length
    ? `<div class="editorial-grid">
        ${posts
      .map(
        (p) => `
          <article class="ed-card theme-${p.blogId}" data-open-post="${escapeHtml(p.uid)}">
            ${p.thumb
            ? `<div class="ed-card__media"><img src="${escapeHtml(p.thumb)}" alt="" loading="lazy" /></div>`
            : ""
          }
            <div class="ed-card__meta">
              <span class="series-pill">${escapeHtml(p.blogName)}</span>
              <time class="ed-card__date">${escapeHtml(p.dateFormatted)}</time>
            </div>
            <h3 class="ed-card__title">${escapeHtml(p.title)}</h3>
            <p class="ed-card__excerpt">${escapeHtml(p.excerpt)}</p>
          </article>
        `
      )
      .join("")}
      </div>`
    : `<div class="loading-curtain"><p>조건에 맞는 글이 없습니다.</p></div>`;

  els.mainView.innerHTML = `
    <div class="filtered-header">
      <div>
        <h2>${escapeHtml(heading)}</h2>
        <p>${escapeHtml(desc)}</p>
      </div>
      <span class="filtered-count">총 ${posts.length}편</span>
    </div>
    ${cardsHtml}
  `;
}

/**
 * Clean Blogspot HTML for distraction-free magazine reading.
 */
function cleanArticleHtml(rawHtml) {
  const doc = new DOMParser().parseFromString(rawHtml || "", "text/html");
  doc.querySelectorAll("script, iframe, style").forEach((el) => el.remove());

  // Strip messy inline font/color/width styles from Blogger posts so typography stays harmonious
  doc.body.querySelectorAll("*").forEach((el) => {
    el.removeAttribute("style");
    el.removeAttribute("face");
    el.removeAttribute("size");
    el.removeAttribute("color");
    if (el.tagName === "IMG") {
      el.removeAttribute("width");
      el.removeAttribute("height");
      el.loading = "lazy";
    }
  });

  return doc.body.innerHTML;
}

function openReader(uid) {
  const post = state.posts.find((p) => p.uid === uid);
  if (!post) return;
  state.currentPostUid = uid;

  els.readerSeriesTag.className = `series-pill theme-${post.blogId}`;
  els.readerSeriesTag.textContent = post.blogName;
  els.readerDate.textContent = post.dateFormatted;
  els.readerTitle.textContent = post.title;
  els.readerTags.innerHTML = post.tags
    .map((t) => `<span class="reader-tag">${escapeHtml(t)}</span>`)
    .join("");

  els.readerBody.innerHTML = cleanArticleHtml(post.rawHtml) || `<p>${escapeHtml(post.excerpt)}</p>`;
  els.readerOriginalLink.hidden = false;
  els.readerOriginalLink.href = post.url;
  els.readerOriginCta.hidden = false;
  els.readerOriginBlogName.textContent = `「${post.blogName}」 원문`;
  els.readerOriginCtaLink.href = post.url;
  trackPostRead(post);

  // Prev / Next within the current list
  const list = getFilteredPosts();
  const idx = list.findIndex((p) => p.uid === uid);
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;

  if (prev) {
    els.prevPostBtn.hidden = false;
    els.prevPostBtn.dataset.jumpUid = prev.uid;
    els.prevPostTitle.textContent = prev.title;
  } else {
    els.prevPostBtn.hidden = true;
  }

  if (next) {
    els.nextPostBtn.hidden = false;
    els.nextPostBtn.dataset.jumpUid = next.uid;
    els.nextPostTitle.textContent = next.title;
  } else {
    els.nextPostBtn.hidden = true;
  }

  // Related posts from the same blog
  const related = state.posts
    .filter((p) => p.blogId === post.blogId && p.uid !== post.uid)
    .slice(0, 4);

  if (related.length > 0) {
    els.readerRelated.innerHTML = `
      <h3>「${escapeHtml(post.blogName)}」의 다른 글</h3>
      <ul class="related-list">
        ${related
        .map(
          (r) => `
          <li>
            <button type="button" data-jump-uid="${escapeHtml(r.uid)}">
              <span>${escapeHtml(r.title)}</span>
              <span class="related-date">${escapeHtml(r.dateFormatted)}</span>
            </button>
          </li>
        `
        )
        .join("")}
      </ul>
    `;
  } else {
    els.readerRelated.innerHTML = "";
  }

  els.readerModal.hidden = false;
  els.readerScroll.scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function closeReader() {
  els.readerModal.hidden = true;
  document.body.style.overflow = "";
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Event Listeners
els.homeLogoBtn.addEventListener("click", () => {
  state.filterBlog = "all";
  state.activeTag = "";
  state.searchQuery = "";
  els.searchInput.value = "";
  els.clearSearchBtn.hidden = true;
  renderSeriesNav();
  renderMain();
});

els.seriesViewTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-filter]");
  if (!btn) return;
  state.filterBlog = btn.dataset.filter;
  state.activeTag = "";
  renderSeriesNav();
  renderMain();
});

els.seriesSelect.addEventListener("change", (e) => {
  state.filterBlog = e.target.value || "all";
  state.activeTag = "";
  renderSeriesNav();
  renderMain();
});

els.toggleSearchBtn.addEventListener("click", () => {
  state.searchOpen = !state.searchOpen;
  els.searchDrawer.hidden = !state.searchOpen;
  els.toggleSearchBtn.setAttribute("aria-expanded", String(state.searchOpen));
  if (state.searchOpen) els.searchInput.focus();
});

els.searchInput.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  els.clearSearchBtn.hidden = !state.searchQuery;
  renderMain();
});

els.clearSearchBtn.addEventListener("click", () => {
  state.searchQuery = "";
  els.searchInput.value = "";
  els.clearSearchBtn.hidden = true;
  renderMain();
});

els.sortSelect.addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  renderMain();
});

els.tagBar.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-tag]");
  if (!btn) return;
  state.activeTag = btn.dataset.tag || "";
  renderMain();
});

els.searchResultsSection.addEventListener("click", (e) => {
  if (e.target.closest("#resetSearchBtn")) {
    state.searchQuery = "";
    els.searchInput.value = "";
    els.clearSearchBtn.hidden = true;
    renderMain();
    return;
  }

  const trigger = e.target.closest("[data-curation-link]");
  if (!trigger) return;
  const link = trigger.dataset.curationLink;
  const loadedPost = state.posts.find((p) => p.link === link || p.url === link);
  if (loadedPost) {
    e.preventDefault();
    openReader(loadedPost.uid);
  }
});

els.curationSection.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-curation-link]");
  if (!trigger) return;
  const link = trigger.dataset.curationLink;
  const loadedPost = state.posts.find((p) => p.link === link || p.url === link);
  if (loadedPost) {
    e.preventDefault();
    openReader(loadedPost.uid);
  }
});

els.mainView.addEventListener("click", (e) => {
  const jumpFilter = e.target.closest("[data-filter-jump]");
  if (jumpFilter) {
    state.filterBlog = jumpFilter.dataset.filterJump;
    state.activeTag = "";
    renderSeriesNav();
    renderMain();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const card = e.target.closest("[data-open-post]");
  if (card) {
    openReader(card.dataset.openPost);
  }
});

els.refreshBtn.addEventListener("click", loadAllFeeds);
els.closeReaderBtn.addEventListener("click", closeReader);

els.privacyInfoBtn.addEventListener("click", () => {
  els.readerSeriesTag.className = "series-pill";
  els.readerSeriesTag.textContent = "고금재 안내";
  els.readerDate.textContent = "";
  els.readerTitle.textContent = "개인정보처리방침";
  els.readerTags.innerHTML = "";
  els.readerBody.innerHTML = `
    <p><strong>고금재(古今齋)</strong>는 별도의 회원가입이나 개인정보를 직접 수집·저장하지 않습니다.</p>
    <p>다만 방문 통계 및 인기 글 파악을 위해 Google Analytics(GA4)를 사용하고 있으며, 이 과정에서 익명화된 접속 통계 쿠키가 사용될 수 있습니다. 브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제하실 수 있습니다.</p>
    <p>각 글의 원문과 댓글 관리는 연결된 개별 블로그스팟(Blogspot) 페이지의 정책을 따릅니다.</p>
  `;
  els.readerOriginalLink.hidden = true;
  els.readerOriginCta.hidden = true;
  els.prevPostBtn.hidden = true;
  els.nextPostBtn.hidden = true;
  els.readerRelated.innerHTML = "";
  els.readerModal.hidden = false;
  els.readerScroll.scrollTop = 0;
  document.body.style.overflow = "hidden";
});

els.readerModal.addEventListener("click", (e) => {
  const jump = e.target.closest("[data-jump-uid]");
  if (jump) {
    openReader(jump.dataset.jumpUid);
    return;
  }
  const fontBtn = e.target.closest("[data-font]");
  if (fontBtn) {
    state.readerFont = fontBtn.dataset.font;
    els.readerShell.dataset.font = state.readerFont;
    els.readerModal.querySelectorAll("[data-font]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.font === state.readerFont);
    });
  }
});

els.readerThemeBtn.addEventListener("click", () => {
  state.readerDark = !state.readerDark;
  els.readerShell.classList.toggle("is-dark", state.readerDark);
  els.readerThemeBtn.textContent = state.readerDark ? "주간 모드" : "야간 모드";
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !els.readerModal.hidden) closeReader();
});

const BGM_TRACKS = [
  {
    title: "한지에 번진 먹 (Ink on Hanji)",
    src: "./mp3/한지에 번진 먹(Ink on Hanji).mp3",
  },
  {
    title: "달빛 마당 (Moonlit Courtyard)",
    src: "./mp3/달빛 마당 (Moonlit Courtyard).mp3",
  },
  {
    title: "새벽 안개 (Morning Mist)",
    src: "./mp3/새벽 안개 (Morning Mist).mp3",
  },
];

function formatAudioTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function initDraggableBgm(bar) {
  const POS_KEY = "gogeumjae_bgm_pos";
  const MARGIN = 8;

  const clampPosition = (left, top) => {
    const rect = bar.getBoundingClientRect();
    const maxLeft = Math.max(MARGIN, window.innerWidth - rect.width - MARGIN);
    const maxTop = Math.max(MARGIN, window.innerHeight - rect.height - MARGIN);
    return {
      left: Math.min(Math.max(MARGIN, left), maxLeft),
      top: Math.min(Math.max(MARGIN, top), maxTop),
    };
  };

  const applyPosition = (left, top) => {
    const clamped = clampPosition(left, top);
    bar.style.left = `${Math.round(clamped.left)}px`;
    bar.style.top = `${Math.round(clamped.top)}px`;
    bar.style.right = "auto";
    bar.style.bottom = "auto";
    return clamped;
  };

  try {
    const saved = JSON.parse(localStorage.getItem(POS_KEY) || "null");
    if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) {
      applyPosition(saved.left, saved.top);
    }
  } catch {
    // ignore storage errors
  }

  let dragState = null;

  bar.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (e.target.closest("button, select, input, option, a")) return;

    const rect = bar.getBoundingClientRect();
    dragState = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originLeft: rect.left,
      originTop: rect.top,
      moved: false,
    };
    bar.setPointerCapture(e.pointerId);
  });

  bar.addEventListener("pointermove", (e) => {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    if (!dragState.moved && Math.hypot(dx, dy) < 4) return;
    dragState.moved = true;
    bar.classList.add("is-dragging");
    applyPosition(dragState.originLeft + dx, dragState.originTop + dy);
  });

  const endDrag = (e) => {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const wasMoved = dragState.moved;
    dragState = null;
    bar.classList.remove("is-dragging");
    if (wasMoved) {
      const rect = bar.getBoundingClientRect();
      try {
        localStorage.setItem(POS_KEY, JSON.stringify({ left: rect.left, top: rect.top }));
      } catch {
        // ignore storage errors
      }
    }
  };

  bar.addEventListener("pointerup", endDrag);
  bar.addEventListener("pointercancel", endDrag);

  window.addEventListener("resize", () => {
    if (bar.style.left && bar.style.top) {
      const rect = bar.getBoundingClientRect();
      applyPosition(rect.left, rect.top);
    }
  });

  return () => {
    if (bar.style.left && bar.style.top) {
      const rect = bar.getBoundingClientRect();
      applyPosition(rect.left, rect.top);
    }
  };
}

function initBgmPlayer() {
  const bar = document.getElementById("bgmBar");
  const audio = document.getElementById("bgmAudio");
  const playBtn = document.getElementById("bgmPlayBtn");
  const miniPlayBtn = document.getElementById("bgmPlayMiniBtn");
  const collapseBtn = document.getElementById("bgmCollapseBtn");
  const prevBtn = document.getElementById("bgmPrevBtn");
  const nextBtn = document.getElementById("bgmNextBtn");
  const selectEl = document.getElementById("bgmSelect");
  const seek = document.getElementById("bgmSeek");
  const timeEl = document.getElementById("bgmTime");
  const muteBtn = document.getElementById("bgmMuteBtn");
  if (!bar || !audio || !playBtn || !selectEl || !seek || !timeEl || !muteBtn) return;

  const playButtons = [playBtn, miniPlayBtn].filter(Boolean);
  const iconVol = muteBtn.querySelector(".bgm-icon-vol");
  const iconMuted = muteBtn.querySelector(".bgm-icon-muted");
  let isSeeking = false;
  let currentIndex = 0;

  const reclampPosition = initDraggableBgm(bar);

  const setCollapsed = (collapsed, persist = true) => {
    bar.classList.toggle("is-collapsed", collapsed);
    if (miniPlayBtn) miniPlayBtn.hidden = !collapsed;
    if (collapseBtn) {
      collapseBtn.setAttribute("aria-expanded", String(!collapsed));
      collapseBtn.setAttribute("aria-label", collapsed ? "플레이어 펼치기" : "플레이어 접기");
    }
    if (persist) {
      try {
        localStorage.setItem("gogeumjae_bgm_collapsed", collapsed ? "1" : "0");
      } catch {
        // ignore storage errors
      }
    }
    reclampPosition();
  };

  let savedCollapsed = null;
  try {
    savedCollapsed = localStorage.getItem("gogeumjae_bgm_collapsed");
  } catch {
    // ignore storage errors
  }

  if (savedCollapsed === "1") {
    setCollapsed(true, false);
  } else if (savedCollapsed === "0") {
    setCollapsed(false, false);
  } else if (window.matchMedia("(max-width: 640px)").matches) {
    setCollapsed(true, false);
  }

  if (collapseBtn) {
    collapseBtn.addEventListener("click", () => {
      setCollapsed(!bar.classList.contains("is-collapsed"));
    });
  }

  selectEl.innerHTML = BGM_TRACKS.map(
    (track, idx) => `<option value="${idx}">${track.title}</option>`
  ).join("");

  const playSafely = () => {
    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {});
    }
  };

  const loadTrack = (index, shouldPlay = false) => {
    currentIndex = (index + BGM_TRACKS.length) % BGM_TRACKS.length;
    const track = BGM_TRACKS[currentIndex];
    selectEl.value = String(currentIndex);
    audio.src = encodeURI(track.src);
    audio.load();
    seek.value = "0";
    seek.style.setProperty("--bgm-progress", "0%");
    timeEl.textContent = "0:00 / 0:00";
    if (shouldPlay) {
      playSafely();
    }
  };

  const syncPlayState = () => {
    const playing = !audio.paused && !audio.ended;
    bar.classList.toggle("is-playing", playing);
    playButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(playing));
      btn.setAttribute("aria-label", playing ? "배경음악 일시정지" : "배경음악 재생");
      const iconPlay = btn.querySelector(".bgm-icon-play");
      const iconPause = btn.querySelector(".bgm-icon-pause");
      if (iconPlay) iconPlay.hidden = playing;
      if (iconPause) iconPause.hidden = !playing;
    });
  };

  const syncMuteState = () => {
    const muted = audio.muted || audio.volume === 0;
    muteBtn.setAttribute("aria-pressed", String(muted));
    muteBtn.setAttribute("aria-label", muted ? "음소거 해제" : "음소거");
    muteBtn.title = muted ? "음소거 해제" : "음소거";
    if (iconVol) iconVol.hidden = muted;
    if (iconMuted) iconMuted.hidden = !muted;
  };

  const syncProgress = () => {
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    const current = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
    if (!isSeeking) {
      seek.value = pct.toFixed(1);
      seek.style.setProperty("--bgm-progress", `${pct.toFixed(1)}%`);
    }
    timeEl.textContent = `${formatAudioTime(current)} / ${formatAudioTime(duration)}`;
  };

  playButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (audio.paused) {
        playSafely();
      } else {
        audio.pause();
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => loadTrack(currentIndex - 1, true));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => loadTrack(currentIndex + 1, true));
  }

  selectEl.addEventListener("change", () => {
    loadTrack(Number(selectEl.value) || 0, true);
  });

  muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    syncMuteState();
  });

  seek.addEventListener("input", () => {
    isSeeking = true;
    const pct = Number(seek.value) || 0;
    seek.style.setProperty("--bgm-progress", `${pct}%`);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      const previewTime = (pct / 100) * audio.duration;
      timeEl.textContent = `${formatAudioTime(previewTime)} / ${formatAudioTime(audio.duration)}`;
    }
  });

  seek.addEventListener("change", () => {
    const pct = Number(seek.value) || 0;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (pct / 100) * audio.duration;
    }
    isSeeking = false;
    syncProgress();
  });

  audio.addEventListener("play", syncPlayState);
  audio.addEventListener("pause", syncPlayState);
  audio.addEventListener("ended", () => {
    loadTrack(currentIndex + 1, true);
  });
  audio.addEventListener("loadedmetadata", syncProgress);
  audio.addEventListener("timeupdate", syncProgress);

  loadTrack(0, false);
  syncPlayState();
  syncMuteState();
  syncProgress();

  const tryAutoPlay = () => {
    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        const unlockOnFirstInteraction = (e) => {
          if (playButtons.some((btn) => btn.contains(e.target))) return;
          cleanupUnlock();
          if (audio.paused) {
            playSafely();
          }
        };
        const cleanupUnlock = () => {
          document.removeEventListener("pointerdown", unlockOnFirstInteraction, true);
          document.removeEventListener("keydown", unlockOnFirstInteraction, true);
        };
        document.addEventListener("pointerdown", unlockOnFirstInteraction, true);
        document.addEventListener("keydown", unlockOnFirstInteraction, true);
      });
    }
  };

  tryAutoPlay();
}

initAnalytics();
initHeaderMeta();
initVisitCounter();
initBgmPlayer();
loadCuration();
loadAllFeeds();
