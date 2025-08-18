
let output_dir = "dist";
let input_dir  = "src";

export const config = {
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",

  dir: {
    output: output_dir,
    input: input_dir,
    includes: "_includes",
  },   
};

import markdownIt from "markdown-it";
import markdownItAttrs from "markdown-it-attrs";

export default function(eleventyConfig) {
  let MDoptions = {     // https://markdown-it.github.io/
		html: true,         // Allow <div>
		breaks: true,       // \n -> <br>
		linkify: true,      // add <a href=...
    typographer: false, // No longer needed
	};
  eleventyConfig.setLibrary("md", markdownIt(MDoptions).use(markdownItAttrs));
  eleventyConfig.amendLibrary("md", (mdLib) => mdLib.enable("code"));

  eleventyConfig.addPassthroughCopy(input_dir+"/**/*.jpg");
  eleventyConfig.addPassthroughCopy(input_dir+"/**/*.png");
  eleventyConfig.addPassthroughCopy(input_dir+"/**/*.ico");
  eleventyConfig.addPassthroughCopy(input_dir+"/**/*.txt");
  eleventyConfig.addPassthroughCopy(input_dir+"/**/*.json");
};
