import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const OUTPUT_PATH = path.join(ROOT_DIR, "posts.json");

/**
 * 고금재(古今齋) 9개 블로그 피드 목록
 * - Blogspot은 Atom(/feeds/posts/default)과 RSS(/feeds/posts/default?alt=rss) 모두 지원합니다.
 * - 초기 누적 수집 및 본문/카테고리 보존을 위해 표준 Atom 피드를 사용합니다.
 */
export const BLOG_FEEDS = [
  {
    id: "hanjeom",
    name: "한 점의 시선",
    blogUrl: "https://hanjeom-siseon.blogspot.com/",
    feedUrl: "https://hanjeom-siseon.blogspot.com/feeds/posts/default?max-results=150",
    rssUrl: "https://hanjeom-siseon.blogspot.com/feeds/posts/default?alt=rss",
  },
  {
    id: "samhan",
    name: "삼한시귀감 선독",
    blogUrl: "https://samhansigwigam.blogspot.com/",
    feedUrl: "https://samhansigwigam.blogspot.com/feeds/posts/default?max-results=150",
    rssUrl: "https://samhansigwigam.blogspot.com/feeds/posts/default?alt=rss",
  },
  {
    id: "baengnyeon",
    name: "종이 위의 백년",
    blogUrl: "https://baengnyeon.blogspot.com/",
    feedUrl: "https://baengnyeon.blogspot.com/feeds/posts/default?max-results=150",
    rssUrl: "https://baengnyeon.blogspot.com/feeds/posts/default?alt=rss",
  },
  {
    id: "saryo",
    name: "사료의 뒤편",
    blogUrl: "https://saryo-dwipyeon.blogspot.com/",
    feedUrl: "https://saryo-dwipyeon.blogspot.com/feeds/posts/default?max-results=150",
    rssUrl: "https://saryo-dwipyeon.blogspot.com/feeds/posts/default?alt=rss",
  },
  {
    id: "jido",
    name: "지도 위의 이름",
    blogUrl: "https://jido-name.blogspot.com/",
    feedUrl: "https://jido-name.blogspot.com/feeds/posts/default?max-results=150",
    rssUrl: "https://jido-name.blogspot.com/feeds/posts/default?alt=rss",
  },
  {
    id: "butkkeut",
    name: "붓끝의 안부",
    blogUrl: "https://butkkeut-anbu.blogspot.com/",
    feedUrl: "https://butkkeut-anbu.blogspot.com/feeds/posts/default?max-results=150",
    rssUrl: "https://butkkeut-anbu.blogspot.com/feeds/posts/default?alt=rss",
  },
  {
    id: "yakbang",
    name: "약방의 오래된 기록",
    blogUrl: "https://yakbang-records.blogspot.com/",
    feedUrl: "https://yakbang-records.blogspot.com/feeds/posts/default?max-results=150",
    rssUrl: "https://yakbang-records.blogspot.com/feeds/posts/default?alt=rss",
  },
  {
    id: "stone",
    name: "돌에 새긴 문장",
    blogUrl: "https://stone-sentences.blogspot.com/",
    feedUrl: "https://stone-sentences.blogspot.com/feeds/posts/default?max-results=150",
    rssUrl: "https://stone-sentences.blogspot.com/feeds/posts/default?alt=rss",
  },
  {
    id: "bueok",
    name: "부엌의 오래된 기록",
    blogUrl: "https://bueok-records.blogspot.com/",
    feedUrl: "https://bueok-records.blogspot.com/feeds/posts/default?max-results=150",
    rssUrl: "https://bueok-records.blogspot.com/feeds/posts/default?alt=rss",
  },
];

function decodeXmlEntities(str) {
  if (!str) return "";
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&nbsp;/gi, " ")
    .replace(/&ndash;/gi, "–")
    .replace(/&mdash;/gi, "—")
    .replace(/&lsquo;/gi, "‘")
    .replace(/&rsquo;/gi, "’")
    .replace(/&ldquo;/gi, "“")
    .replace(/&rdquo;/gi, "”")
    .replace(/&hellip;/gi, "…")
    .replace(/&middot;/gi, "·")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&amp;/g, "&");
}

function stripHtmlToSummary(rawHtml, maxLen = 150) {
  const decoded = decodeXmlEntities(rawHtml || "");
  const withoutStyleScript = decoded
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ");
  const plain = decodeXmlEntities(withoutStyleScript.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();

  if (plain.length <= maxLen) return plain;
  return `${plain.slice(0, maxLen).trim()}…`;
}

function extractTagValue(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const m = block.match(re);
  return m ? decodeXmlEntities(m[1]).trim() : "";
}

function extractAtomAlternateLink(entryXml) {
  const linkTags = entryXml.match(/<link\b[^>]*\/?>/gi) || [];
  for (const tag of linkTags) {
    const relMatch = tag.match(/\brel=['"]([^'"]+)['"]/i);
    const hrefMatch = tag.match(/\bhref=['"]([^'"]+)['"]/i);
    if (hrefMatch && (!relMatch || relMatch[1] === "alternate")) {
      return decodeXmlEntities(hrefMatch[1]).trim();
    }
  }
  return "";
}

function extractCategories(blockXml) {
  const tags = [];
  // Atom: <category ... term="태그" />
  const atomMatches = blockXml.matchAll(/<category\b[^>]*\bterm=['"]([^'"]+)['"][^>]*>/gi);
  for (const m of atomMatches) {
    const val = decodeXmlEntities(m[1]).trim();
    if (val && !tags.includes(val)) tags.push(val);
  }
  // RSS 2.0: <category>태그</category>
  const rssMatches = blockXml.matchAll(/<category(?:\s[^>]*)?>([^<]+)<\/category>/gi);
  for (const m of rssMatches) {
    const val = decodeXmlEntities(m[1]).trim();
    if (val && !tags.includes(val)) tags.push(val);
  }
  return tags;
}

function extractThumbUrl(blockXml, contentRaw) {
  const decodedHtml = decodeXmlEntities(contentRaw || "");
  const imgMatch = decodedHtml.match(/<img\b[^>]*\bsrc=['"]([^'"]+)['"]/i);
  if (imgMatch) {
    return imgMatch[1].trim();
  }
  const mediaMatch = blockXml.match(/<media:thumbnail\b[^>]*\burl=['"]([^'"]+)['"]/i);
  if (mediaMatch) {
    return decodeXmlEntities(mediaMatch[1])
      .trim()
      .replace(/\/s72-c\//, "/s800/")
      .replace(/\/w72-h72[^/]*\//, "/s800/");
  }
  return "";
}

function parseAtomFeed(xml, blog) {
  const entries = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  return entries
    .map((entryXml) => {
      const title = extractTagValue(entryXml, "title") || "(제목 없음)";
      const link = extractAtomAlternateLink(entryXml);
      const publishedRaw =
        extractTagValue(entryXml, "published") || extractTagValue(entryXml, "updated");
      const contentRaw =
        extractTagValue(entryXml, "content") || extractTagValue(entryXml, "summary");
      const tags = extractCategories(entryXml);
      const thumb = extractThumbUrl(entryXml, contentRaw);

      if (!link) return null;
      return {
        blogId: blog.id,
        blogName: blog.name,
        title,
        link,
        published: publishedRaw ? new Date(publishedRaw).toISOString() : "",
        summary: stripHtmlToSummary(contentRaw, 150),
        tags,
        thumb,
      };
    })
    .filter(Boolean);
}

function parseRssFeed(xml, blog) {
  const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  return items
    .map((itemXml) => {
      const title = extractTagValue(itemXml, "title") || "(제목 없음)";
      const link = extractTagValue(itemXml, "link");
      const publishedRaw =
        extractTagValue(itemXml, "pubDate") || extractTagValue(itemXml, "dc:date");
      const contentRaw =
        extractTagValue(itemXml, "content:encoded") || extractTagValue(itemXml, "description");
      const tags = extractCategories(itemXml);
      const thumb = extractThumbUrl(itemXml, contentRaw);

      if (!link) return null;
      return {
        blogId: blog.id,
        blogName: blog.name,
        title,
        link,
        published: publishedRaw ? new Date(publishedRaw).toISOString() : "",
        summary: stripHtmlToSummary(contentRaw, 150),
        tags,
        thumb,
      };
    })
    .filter(Boolean);
}

function parseFeedXml(xml, blog) {
  if (/<entry\b/i.test(xml)) {
    return parseAtomFeed(xml, blog);
  }
  if (/<item\b/i.test(xml)) {
    return parseRssFeed(xml, blog);
  }
  return [];
}

async function fetchBlogPosts(blog) {
  const res = await fetch(blog.feedUrl, {
    headers: {
      "User-Agent": "GogeumjaeFeedCollector/1.0 (+https://gogeumjae.pages.dev/)",
      Accept: "application/atom+xml, application/rss+xml, application/xml, text/xml",
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }

  const xml = await res.text();
  return parseFeedXml(xml, blog);
}

async function loadExistingPosts() {
  try {
    const raw = await fs.readFile(OUTPUT_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (Array.isArray(parsed?.posts)) return parsed.posts;
    return [];
  } catch (err) {
    if (err.code === "ENOENT") return [];
    console.warn(`[WARN] 기존 posts.json 읽기 실패 (새로 생성): ${err.message}`);
    return [];
  }
}

async function main() {
  const existingPosts = await loadExistingPosts();
  const postByLink = new Map();

  for (const post of existingPosts) {
    if (post?.link) {
      postByLink.set(post.link, post);
    }
  }

  let newCount = 0;
  let updatedCount = 0;
  const failures = [];

  for (const blog of BLOG_FEEDS) {
    try {
      const fetched = await fetchBlogPosts(blog);
      console.log(`[OK] ${blog.name}: ${fetched.length}편 확인`);

      for (const post of fetched) {
        if (postByLink.has(post.link)) {
          const prev = postByLink.get(post.link);
          if (
            prev.title !== post.title ||
            prev.summary !== post.summary ||
            (prev.thumb || "") !== (post.thumb || "") ||
            JSON.stringify(prev.tags) !== JSON.stringify(post.tags)
          ) {
            postByLink.set(post.link, post);
            updatedCount += 1;
          }
        } else {
          postByLink.set(post.link, post);
          newCount += 1;
        }
      }
    } catch (err) {
      failures.push({ blog: blog.name, error: err.message });
      console.warn(`[WARN] ${blog.name} 수집 실패 (건너뜀): ${err.message}`);
    }
  }

  const mergedPosts = [...postByLink.values()].sort((a, b) => {
    const ta = a.published ? Date.parse(a.published) : 0;
    const tb = b.published ? Date.parse(b.published) : 0;
    return tb - ta;
  });

  const payload = {
    updatedAt: new Date().toISOString(),
    totalPosts: mergedPosts.length,
    blogs: BLOG_FEEDS.map((b) => ({
      id: b.id,
      name: b.name,
      blogUrl: b.blogUrl,
      feedUrl: b.feedUrl,
      rssUrl: b.rssUrl,
    })),
    posts: mergedPosts,
  };

  // 기존 파일과 실제 글 목록이 동일하면 updatedAt만 바뀌지 않도록 비교
  let shouldWrite = existingPosts.length === 0 || newCount > 0 || updatedCount > 0;
  if (!shouldWrite) {
    try {
      const prevRaw = await fs.readFile(OUTPUT_PATH, "utf8");
      const prevParsed = JSON.parse(prevRaw);
      if (prevParsed?.totalPosts !== mergedPosts.length) {
        shouldWrite = true;
      }
    } catch {
      shouldWrite = true;
    }
  }

  if (shouldWrite) {
    await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
    console.log(
      `\n저장 완료: ${OUTPUT_PATH} (총 ${mergedPosts.length}편, 신규 ${newCount}편, 갱신 ${updatedCount}편)`
    );
  } else {
    console.log(`\n변경 사항 없음 (기존 ${mergedPosts.length}편 유지)`);
  }

  if (failures.length > 0) {
    console.warn(`일부 실패 (${failures.length}곳):`, failures);
  }
}

main().catch((err) => {
  console.error("치명적 오류:", err);
  process.exit(1);
});

