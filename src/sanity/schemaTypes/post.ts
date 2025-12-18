// ./src/sanity/schemaTypes/post.ts
import { defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Post",
  type: "document",
  groups: [{
    title: 'Main',
    name: 'main',
    default: true
  },{
    title: 'SEO',
    name: 'seo'
  }
  ],
  fields: [
     defineField({
      title: "Seo",
      name: "seo",
      type: "seoMetaFields",
      group: "seo",
    }),
    defineField({
      name: "title",
      type: "string",
      group: "main",
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      group: "main",
    }),
    defineField({
      name: "author",
      type: "reference",
      to: { type: "author" },
      group: "main",
    }),
    defineField({
      name: "mainImage",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
        },
      ], 
      group: "main",
    }),
    defineField({
      name: "categories",
      type: "array",
      of: [{ type: "reference", to: { type: "category" } }], 
      group: "main",
    }),
    defineField({
      name: "publishedAt",
      type: "datetime", 
      group: "main",
    }),
    defineField({
      name: "body",
      type: "blockContent", 
      group: "main",
    }),
  ],

  preview: {
    select: {
      title: "title",
      author: "author.name",
      media: "mainImage",
    },
    prepare(selection) {
      const { author } = selection;
      return { ...selection, subtitle: author && `by ${author}` };
    },
  },
});