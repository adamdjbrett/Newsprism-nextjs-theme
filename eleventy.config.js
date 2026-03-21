import { DateTime } from "luxon";

function toDate(value) {
  if (!value) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function stripHtml(html = "") {
  return String(html)
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ public: "." });
  eleventyConfig.addPassthroughCopy({ "content/assets": "assets" });

  eleventyConfig.addFilter("postDate", (value, format = "MMM dd, yyyy - hh:mm a") => {
    const date = toDate(value);
    if (!date) return "";
    return DateTime.fromJSDate(date).toFormat(format);
  });

  eleventyConfig.addFilter("isoDate", (value) => {
    const date = toDate(value);
    if (!date) return "";
    return DateTime.fromJSDate(date, { zone: "utc" }).toISO({ suppressMilliseconds: true });
  });

  eleventyConfig.addFilter("xmlDate", (value) => {
    const date = toDate(value);
    if (!date) return "";
    return DateTime.fromJSDate(date, { zone: "utc" }).toISO({ suppressMilliseconds: true });
  });

  eleventyConfig.addFilter("rfc822Date", (value) => {
    const date = toDate(value);
    if (!date) return "";
    return DateTime.fromJSDate(date, { zone: "utc" }).toRFC2822();
  });

  eleventyConfig.addFilter("excerpt", (value = "", words = 35) => {
    return stripHtml(value).split(" ").slice(0, words).join(" ");
  });

  eleventyConfig.addFilter("stripHtml", stripHtml);

  eleventyConfig.addFilter("splitTags", (value = "") => {
    if (!value) return [];
    return String(value)
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  });

  eleventyConfig.addFilter("top", (list = [], count = 5, offset = 0) => {
    return list.slice(offset, offset + count);
  });

  eleventyConfig.addFilter("featured", (list = []) => {
    if (!Array.isArray(list) || !list.length) return null;
    return list.find((item) => Number(item?.featuredEntry) === 1) || list[0];
  });

  eleventyConfig.addFilter("withoutFeatured", (list = []) => {
    if (!Array.isArray(list)) return [];
    return list.filter((item) => Number(item?.featuredEntry) !== 1);
  });

  eleventyConfig.addShortcode("year", () => DateTime.now().toFormat("yyyy"));

  eleventyConfig.addCollection("newsEntries", (collectionApi) => {
    return collectionApi.getFilteredByGlob("content/news/*.njk").filter((item) => item.data.entry);
  });

  return {
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk",
    dir: {
      input: "content",
      includes: "../_includes",
      data: "../_data",
      output: "_site"
    }
  };
}
