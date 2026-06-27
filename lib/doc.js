import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postDirectory = path.join(process.cwd(), "docs");

export function getDocuments() {
  // console.log(postDirectory);
  const fileNames = fs.readdirSync(postDirectory);
  const allDocumentsData = fileNames.map((fileName) => {
    const id = fileName.replace(".md", "");
    // console.log(id);
    const fullPath = path.join(postDirectory, fileName);
    // console.log(fullPath);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const matterResult = matter(fileContents);
    // console.log(matterResult);
    return {
      id,
      ...matterResult.data,
    };
  });

  return allDocumentsData.sort((a, b) => {
    if (a.order < b.order) {
      return -1;
    }
    if (a.order > b.order) {
      return 1;
    }

    return 0;
  });

  // Ai getDocuments function tar bhitore ja ja ache shob gulor core concetp clear korte hobe pore.
}
