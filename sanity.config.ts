"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "@/sanity/schemas";

export default defineConfig({
  name: "trust-translate",
  title: "TRUST Translate CMS",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "abcdefgh",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Pengelolaan Website")
          .items([
            S.listItem()
              .title("Konten Website")
              .id("siteContent")
              .child(
                S.document()
                  .schemaType("siteContent")
                  .documentId("siteContent")
                  .title("Konten Website TRUST Translate")
              ),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});
