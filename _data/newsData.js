import dotenv from "dotenv";

dotenv.config();

const CATEGORY_QUERY = `query CategoryList($categoryFilter: CategoryFilter,$commonFilter: Filter){
  CategoryList(categoryFilter:$categoryFilter,commonFilter:$commonFilter){
    categorylist{ id categoryName categorySlug }
  }
}`;

const LIST_QUERY = `query ChannelEntriesList($commonFilter: Filter,$sort: Sort,$entryFilter: EntriesFilter,$AdditionalData: EntriesAdditionalData){
  ChannelEntriesList(commonFilter:$commonFilter,sort:$sort,entryFilter:$entryFilter,AdditionalData:$AdditionalData){
    count
    channelEntriesList{
      id
      title
      slug
      description
      createdOn
      coverImage
      featuredEntry
      viewCount
      excerpt
      tags
      categories{ id categoryName categorySlug }
      authorDetails{ firstName lastName roleName profileImagePath }
    }
  }
}`;

function stripHtml(html = "") {
  return String(html)
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function excerpt(text = "", words = 35) {
  return stripHtml(text).split(" ").slice(0, words).join(" ");
}

function normalizeCategories(categories) {
  if (!Array.isArray(categories)) return [];
  const flat = categories.flatMap((item) => (Array.isArray(item) ? item : [item])).filter(Boolean);
  const uniq = new Map();
  for (const item of flat) {
    if (!item?.categorySlug) continue;
    if (!uniq.has(item.categorySlug)) {
      uniq.set(item.categorySlug, {
        categorySlug: item.categorySlug,
        categoryName: item.categoryName || item.categorySlug
      });
    }
  }
  return [...uniq.values()];
}

function normalizeEntry(item, fallbackCategorySlug = "news") {
  const title = item?.title || "Untitled";
  const slug = item?.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const description = item?.description || `<p>${title}</p>`;
  const categories = normalizeCategories(item?.categories);

  if (!categories.length) {
    categories.push({
      categorySlug: fallbackCategorySlug,
      categoryName: fallbackCategorySlug.replace(/-/g, " ")
    });
  }

  return {
    id: item?.id || slug,
    title,
    slug,
    description,
    createdOn: item?.createdOn || new Date().toISOString(),
    coverImage: item?.coverImage || "/img/no-image.png",
    featuredEntry: Number(item?.featuredEntry || 0),
    viewCount: Number(item?.viewCount || 0),
    excerpt: item?.excerpt || excerpt(description, 35),
    tags: item?.tags || "news",
    categories,
    authorDetails: {
      firstName: item?.authorDetails?.firstName || "News",
      lastName: item?.authorDetails?.lastName || "Desk",
      roleName: item?.authorDetails?.roleName || "Reporter",
      profileImagePath: item?.authorDetails?.profileImagePath || "/img/profileImage1.svg"
    }
  };
}

function fallbackEntries() {
  return [
    normalizeEntry({
      id: 1,
      title: "City Council Approves New Public Transit Plan",
      slug: "city-council-approves-new-public-transit-plan",
      description: "<p>The city council voted to expand bus lanes and add new weekend service across multiple neighborhoods.</p>",
      createdOn: "2026-02-10T10:30:00Z",
      coverImage: "/img/sampleImage1.svg",
      featuredEntry: 1,
      viewCount: 1250,
      tags: "city,policy,transport",
      categories: [{ categorySlug: "news", categoryName: "News" }],
      authorDetails: { firstName: "Ava", lastName: "Morris", roleName: "City Reporter", profileImagePath: "/img/profileImage1.svg" }
    }),
    normalizeEntry({
      id: 2,
      title: "Local Startup Raises Funding for AI Health Tool",
      slug: "local-startup-raises-funding-for-ai-health-tool",
      description: "<p>A local health-tech startup closed a new round focused on preventive care analytics.</p>",
      createdOn: "2026-02-09T14:15:00Z",
      coverImage: "/img/sampleImage2.svg",
      viewCount: 980,
      tags: "business,startup,health",
      categories: [{ categorySlug: "business", categoryName: "Business" }],
      authorDetails: { firstName: "Noah", lastName: "Patel", roleName: "Business Correspondent", profileImagePath: "/img/profileImage2.svg" }
    }),
    normalizeEntry({
      id: 3,
      title: "Regional Team Wins Championship in Overtime",
      slug: "regional-team-wins-championship-in-overtime",
      description: "<p>An intense final ended with a decisive overtime goal and massive fan celebrations.</p>",
      createdOn: "2026-02-08T19:00:00Z",
      coverImage: "/img/sampleImage3.svg",
      viewCount: 1320,
      tags: "sports,championship",
      categories: [{ categorySlug: "sports", categoryName: "Sports" }],
      authorDetails: { firstName: "Leah", lastName: "Grant", roleName: "Sports Editor", profileImagePath: "/img/profileImage3.svg" }
    }),
    normalizeEntry({
      id: 4,
      title: "University Launches Open Research Archive",
      slug: "university-launches-open-research-archive",
      description: "<p>The archive will host interdisciplinary papers and datasets with public access.</p>",
      createdOn: "2026-02-07T08:45:00Z",
      coverImage: "/img/sampleImage4.svg",
      viewCount: 640,
      tags: "education,research",
      categories: [{ categorySlug: "education", categoryName: "Education" }],
      authorDetails: { firstName: "Iris", lastName: "Cole", roleName: "Education Reporter", profileImagePath: "/img/profileImage4.svg" }
    }),
    normalizeEntry({
      id: 5,
      title: "Editorial: Why Local Journalism Still Matters",
      slug: "editorial-why-local-journalism-still-matters",
      description: "<p>A weekly editorial on civic trust, accountability, and the role of neighborhood reporting.</p>",
      createdOn: "2026-02-06T11:20:00Z",
      coverImage: "/img/sampleImage5.svg",
      viewCount: 430,
      tags: "editorial,media",
      categories: [{ categorySlug: "letter-to-the-editor", categoryName: "Letter To The Editor" }],
      authorDetails: { firstName: "Mia", lastName: "Wells", roleName: "Opinion Editor", profileImagePath: "/img/profileImage5.svg" }
    }),
    normalizeEntry({
      id: 6,
      title: "Today’s Cartoon: The Meeting That Could Have Been an Email",
      slug: "todays-cartoon-meeting-that-could-have-been-email",
      description: "<p>A satirical look at workplace life through this week’s featured cartoon.</p>",
      createdOn: "2026-02-05T07:10:00Z",
      coverImage: "/img/sampleImage6.svg",
      viewCount: 520,
      tags: "cartoon,satire",
      categories: [{ categorySlug: "cartoon", categoryName: "Cartoon" }],
      authorDetails: { firstName: "Eli", lastName: "Khan", roleName: "Cartoonist", profileImagePath: "/img/profileImage6.svg" }
    }),
    normalizeEntry({
      id: 7,
      title: "Obituary: Community Organizer Remembered for Decades of Service",
      slug: "obituary-community-organizer-remembered",
      description: "<p>Family and friends gathered this week to celebrate a life of public service and mentorship.</p>",
      createdOn: "2026-02-04T15:30:00Z",
      coverImage: "/img/sampleImage7.svg",
      viewCount: 310,
      tags: "obituaries,community",
      categories: [{ categorySlug: "obituaries", categoryName: "Obituaries" }],
      authorDetails: { firstName: "Sam", lastName: "Lee", roleName: "Staff Writer", profileImagePath: "/img/profileImage7.svg" }
    }),
    normalizeEntry({
      id: 8,
      title: "Podcast: Weekly Analysis of Market and Policy Trends",
      slug: "podcast-weekly-analysis-market-policy-trends",
      description: "<p>This week’s audio briefing covers labor numbers, inflation, and policy signals.</p>",
      createdOn: "2026-02-03T12:00:00Z",
      coverImage: "/img/sampleImage8.svg",
      viewCount: 770,
      tags: "audio,podcast,economy",
      categories: [{ categorySlug: "audio-files", categoryName: "Audio Files" }],
      authorDetails: { firstName: "Rae", lastName: "Turner", roleName: "Podcast Host", profileImagePath: "/img/profileImage1.svg" }
    }),
    normalizeEntry({
      id: 9,
      title: "Public Health Dashboard Adds Neighborhood Metrics",
      slug: "public-health-dashboard-adds-neighborhood-metrics",
      description: "<p>The updated dashboard includes local air quality, heat risk, and care access indicators.</p>",
      createdOn: "2026-02-02T09:25:00Z",
      coverImage: "/img/sampleImage9.svg",
      viewCount: 560,
      tags: "health,data",
      categories: [{ categorySlug: "news", categoryName: "News" }],
      authorDetails: { firstName: "Ava", lastName: "Morris", roleName: "City Reporter", profileImagePath: "/img/profileImage1.svg" }
    }),
    normalizeEntry({
      id: 10,
      title: "Climate Forum Highlights Regional Adaptation Projects",
      slug: "climate-forum-highlights-regional-adaptation-projects",
      description: "<p>Municipal leaders shared plans for flood protection and energy resilience.</p>",
      createdOn: "2026-02-01T16:40:00Z",
      coverImage: "/img/sampleImage10.svg",
      viewCount: 690,
      tags: "climate,policy",
      categories: [{ categorySlug: "news", categoryName: "News" }],
      authorDetails: { firstName: "Noah", lastName: "Patel", roleName: "Business Correspondent", profileImagePath: "/img/profileImage2.svg" }
    })
  ];
}

function buildFromFallback() {
  const entries = fallbackEntries().sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn));
  const categories = [
    { id: 1, categoryName: "News", categorySlug: "news" },
    { id: 2, categoryName: "Business", categorySlug: "business" },
    { id: 3, categoryName: "Sports", categorySlug: "sports" },
    { id: 4, categoryName: "Education", categorySlug: "education" },
    { id: 5, categoryName: "Letter To The Editor", categorySlug: "letter-to-the-editor" },
    { id: 6, categoryName: "Obituaries", categorySlug: "obituaries" },
    { id: 7, categoryName: "Cartoon", categorySlug: "cartoon" },
    { id: 8, categoryName: "Audio Files", categorySlug: "audio-files" }
  ];

  const byCategory = Object.fromEntries(categories.map((cat) => [cat.categorySlug, entries.filter((entry) => entry.categories.some((c) => c.categorySlug === cat.categorySlug))]));

  return {
    source: "fallback",
    categories,
    homeEntries: byCategory.news || entries,
    cartoons: byCategory.cartoon || [],
    obituaries: byCategory.obituaries || [],
    letters: byCategory["letter-to-the-editor"] || [],
    audio: byCategory["audio-files"] || [],
    byCategory,
    allEntries: entries
  };
}

async function requestGraphQL(query, variables) {
  const baseUrl = process.env.NEXT_PUBLIC_SPURTCMS_NEXTJS_STARTER_THEME_BASEURL;
  const token = process.env.NEXT_PUBLIC_SPURTCMS_NEXTJS_STARTER_THEME_TOKEN;
  const apiKey = process.env.NEXT_PUBLIC_SPURTCMS_NEXTJS_STARTER_APIKEY || process.env.NEXT_PUBLIC_SPURTCMS_NEXTJS_STARTER_DEFAULT_APIKEY;

  if (!baseUrl || !token || !apiKey) {
    throw new Error("Missing required SpurtCMS environment variables.");
  }

  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
      ApiKey: apiKey
    },
    body: JSON.stringify({ query, variables })
  });

  if (!response.ok) {
    throw new Error(`GraphQL request failed: ${response.status}`);
  }

  const json = await response.json();
  if (json?.errors?.length) {
    throw new Error(json.errors[0]?.message || "Unknown GraphQL error");
  }

  return json?.data;
}

async function fetchCategoryEntries(categorySlug, sort = null) {
  const variables = {
    entryFilter: { categorySlug },
    AdditionalData: { categories: true, authorDetails: true }
  };

  if (sort) {
    variables.sort = sort;
  }

  const data = await requestGraphQL(LIST_QUERY, variables);
  const rawEntries = data?.ChannelEntriesList?.channelEntriesList || [];

  return rawEntries.map((entry) => normalizeEntry(entry, categorySlug));
}

function dedupeEntries(entries) {
  const map = new Map();
  for (const entry of entries) {
    if (!entry?.slug) continue;
    if (!map.has(entry.slug)) {
      map.set(entry.slug, entry);
    }
  }
  return [...map.values()].sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn));
}

export default async function () {
  try {
    const categoriesData = await requestGraphQL(CATEGORY_QUERY, {
      categoryFilter: {
        categoryGroupSlug: "news",
        excludeGroup: true,
        hierarchyLevel: 2
      }
    });

    const fetchedCategories = (categoriesData?.CategoryList?.categorylist || []).filter((item) => item?.categorySlug);
    const categories = [
      { id: "home", categoryName: "Home", categorySlug: "news" },
      ...fetchedCategories.filter((item) => item.categorySlug !== "news")
    ];

    const byCategory = {};
    for (const category of categories) {
      const slug = category.categorySlug;
      byCategory[slug] = await fetchCategoryEntries(slug);
    }

    const cartoons = byCategory.cartoon || [];
    const obituaries = byCategory.obituaries || [];
    const letters = byCategory["letter-to-the-editor"] || [];
    const audio = byCategory["audio-files"] || [];

    const popularNews = await fetchCategoryEntries("news", { sortBy: "view_count", order: 1 });
    if (popularNews.length) {
      byCategory.news = dedupeEntries([...(byCategory.news || []), ...popularNews]);
    }

    const allEntries = dedupeEntries([
      ...(byCategory.news || []),
      ...Object.values(byCategory).flat(),
      ...cartoons,
      ...obituaries,
      ...letters,
      ...audio
    ]);

    return {
      source: "spurtcms",
      categories,
      homeEntries: byCategory.news || allEntries,
      cartoons,
      obituaries,
      letters,
      audio,
      byCategory,
      allEntries
    };
  } catch (error) {
    console.warn("[newsData] Falling back to local sample data:", error?.message || error);
    return buildFromFallback();
  }
}
