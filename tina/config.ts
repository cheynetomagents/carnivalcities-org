import { defineConfig } from 'tinacms';

export default defineConfig({
  branch: process.env.GITHUB_BRANCH ?? process.env.HEAD ?? 'main',
  clientId: process.env.TINA_CLIENT_ID ?? '',
  token: process.env.TINA_TOKEN ?? '',

  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },

  media: {
    tina: {
      mediaRoot: 'images',
      publicFolder: 'public',
    },
  },

  schema: {
    collections: [
      // ── Cities ──────────────────────────────────────────────────────────
      {
        name: 'city',
        label: 'Cities',
        path: 'src/content/cities',
        format: 'mdx',
        ui: {
          filename: {
            slugify: (values) =>
              `${values.country ?? 'unknown'}-${values.title ?? ''}`.toLowerCase().replace(/\s+/g, '-'),
          },
        },
        fields: [
          { type: 'string', name: 'title', label: 'City Name', isTitle: true, required: true },
          { type: 'string', name: 'country', label: 'Country', required: true },
          {
            type: 'string',
            name: 'memberSince',
            label: 'Member Since (year)',
          },
          {
            type: 'image',
            name: 'heroImage',
            label: 'Hero Image',
          },
          {
            type: 'string',
            name: 'coordinates',
            label: 'Coordinates (lat, lng)',
            description: 'e.g. 51.7563, 14.3329',
          },
          {
            type: 'string',
            name: 'website',
            label: 'City Website URL',
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Description',
            isBody: true,
          },
        ],
      },

      // ── Summits ──────────────────────────────────────────────────────────
      {
        name: 'summit',
        label: 'Summits',
        path: 'src/content/summits',
        format: 'mdx',
        fields: [
          { type: 'string', name: 'title', label: 'Summit Title', isTitle: true, required: true },
          { type: 'string', name: 'year', label: 'Year', required: true },
          { type: 'string', name: 'location', label: 'Host City' },
          { type: 'string', name: 'country', label: 'Host Country' },
          { type: 'datetime', name: 'startDate', label: 'Start Date' },
          { type: 'datetime', name: 'endDate', label: 'End Date' },
          { type: 'image', name: 'heroImage', label: 'Hero Image' },
          { type: 'rich-text', name: 'body', label: 'Content', isBody: true },
        ],
      },

      // ── Newsletters ──────────────────────────────────────────────────────
      {
        name: 'newsletter',
        label: 'Newsletters',
        path: 'src/content/newsletters',
        format: 'mdx',
        fields: [
          { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
          { type: 'datetime', name: 'publishDate', label: 'Publish Date', required: true },
          { type: 'string', name: 'issue', label: 'Issue Number (e.g. 2024-3)' },
          { type: 'image', name: 'coverImage', label: 'Cover Image' },
          { type: 'rich-text', name: 'body', label: 'Content', isBody: true },
        ],
      },

      // ── News ─────────────────────────────────────────────────────────────
      {
        name: 'news',
        label: 'News',
        path: 'src/content/news',
        format: 'mdx',
        fields: [
          { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
          { type: 'datetime', name: 'publishDate', label: 'Publish Date', required: true },
          {
            type: 'string',
            name: 'country',
            label: 'Country (leave blank for general news)',
          },
          { type: 'image', name: 'heroImage', label: 'Hero Image' },
          {
            type: 'string',
            name: 'excerpt',
            label: 'Excerpt',
            ui: { component: 'textarea' },
          },
          { type: 'rich-text', name: 'body', label: 'Content', isBody: true },
        ],
      },

      // ── Pages (freeform static pages) ────────────────────────────────────
      {
        name: 'page',
        label: 'Pages',
        path: 'src/content/pages',
        format: 'mdx',
        fields: [
          { type: 'string', name: 'title', label: 'Title', isTitle: true, required: true },
          { type: 'string', name: 'slug', label: 'URL Slug', required: true },
          { type: 'rich-text', name: 'body', label: 'Content', isBody: true },
        ],
      },
    ],
  },
});
