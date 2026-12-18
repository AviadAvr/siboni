import { defineConfig } from 'tinacms';

// Collection names, field names and labels are in English (the Tina UI doesn't handle Hebrew well).
// The content values themselves are Hebrew.

const imageFields = [
  { type: 'image', name: 'image', label: 'Image' },
  { type: 'string', name: 'imageAlt', label: 'Image description (accessibility)' },
];

const textarea = { component: 'textarea' };

const servicePageFields = [
  { type: 'string', name: 'title', label: 'Page title', required: true },
  { type: 'string', name: 'description', label: 'Description (search engines / sharing)', ui: textarea },
  { type: 'string', name: 'intro', label: 'Intro', ui: textarea },
  ...imageFields,
  {
    type: 'object', name: 'sections', label: 'Sections', list: true,
    ui: { itemProps: (item) => ({ label: item?.heading }) },
    fields: [
      { type: 'string', name: 'heading', label: 'Heading' },
      { type: 'string', name: 'body', label: 'Text', ui: textarea },
      ...imageFields,
    ],
  },
  { type: 'string', name: 'ctaText', label: 'Contact band text' },
  { type: 'string', name: 'ctaLabel', label: 'Contact button label' },
];

const serviceCard = (name, label) => ({
  type: 'object', name, label,
  fields: [
    { type: 'string', name: 'title', label: 'Title' },
    { type: 'string', name: 'description', label: 'Description', ui: textarea },
    { type: 'string', name: 'linkLabel', label: 'Link label' },
    ...imageFields,
  ],
});

// A page backed by one fixed JSON file: editable, but it can't be created or deleted.
const singleFile = (slug, route) => ({
  match: { include: slug },
  ui: {
    allowedActions: { create: false, delete: false },
    router: () => route,
  },
});

export default defineConfig({
  branch: process.env.GITHUB_BRANCH || process.env.HEAD || 'main',
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
    basePath: (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/^\//, ''),
  },
  // Repo-based media: uploads are committed to public/images.
  media: {
    tina: { mediaRoot: 'images', publicFolder: 'public' },
  },
  schema: {
    collections: [
      {
        name: 'site', label: 'Site settings & contact details', path: 'content/settings', format: 'json',
        ...singleFile('site', '/'),
        fields: [
          { type: 'string', name: 'title', label: 'Site name', required: true },
          { type: 'string', name: 'tagline', label: 'Tagline (header / footer)' },
          { type: 'string', name: 'description', label: 'Default description (search engines / sharing)', ui: textarea },
          {
            type: 'object', name: 'contact', label: 'Contact details',
            fields: [
              { type: 'string', name: 'phone', label: 'Phone' },
              { type: 'string', name: 'email', label: 'Email' },
              { type: 'string', name: 'whatsapp', label: 'WhatsApp number (international format, digits only, e.g. 972501234567)' },
              { type: 'string', name: 'instagram', label: 'Instagram URL' },
              { type: 'string', name: 'facebook', label: 'Facebook URL' },
              { type: 'string', name: 'area', label: 'Area / location' },
            ],
          },
        ],
      },
      {
        name: 'home', label: 'Home page', path: 'content/pages', format: 'json',
        ...singleFile('home', '/'),
        fields: [
          { type: 'string', name: 'description', label: 'Description (search engines / sharing)', ui: textarea },
          {
            type: 'object', name: 'hero', label: 'Hero',
            fields: [
              { type: 'string', name: 'eyebrow', label: 'Small text above the title' },
              { type: 'string', name: 'title', label: 'Title' },
              { type: 'string', name: 'text', label: 'Text', ui: textarea },
              { type: 'string', name: 'primaryLabel', label: 'Main button label (to gallery)' },
              { type: 'string', name: 'secondaryLabel', label: 'Second button label (to contact)' },
              ...imageFields,
            ],
          },
          {
            type: 'object', name: 'about', label: 'About',
            fields: [
              { type: 'string', name: 'title', label: 'Title' },
              { type: 'string', name: 'body', label: 'Text (blank line = new paragraph)', ui: textarea },
              ...imageFields,
            ],
          },
          {
            type: 'object', name: 'services', label: 'Services',
            fields: [
              { type: 'string', name: 'title', label: 'Title' },
              { type: 'string', name: 'intro', label: 'Intro', ui: textarea },
              serviceCard('courses', 'Card 1: Workshops (links to /courses)'),
              serviceCard('tattoos', 'Card 2: Tattoos (links to /tattoos)'),
              serviceCard('paintings', 'Card 3: Paintings (links to /gallery)'),
            ],
          },
          {
            type: 'object', name: 'galleryPreview', label: 'Gallery preview',
            fields: [
              { type: 'string', name: 'title', label: 'Title' },
              { type: 'string', name: 'intro', label: 'Intro', ui: textarea },
              { type: 'string', name: 'linkLabel', label: 'Link label' },
            ],
          },
          {
            type: 'object', name: 'contact', label: 'Contact section',
            fields: [
              { type: 'string', name: 'title', label: 'Title' },
              { type: 'string', name: 'intro', label: 'Intro', ui: textarea },
            ],
          },
        ],
      },
      {
        name: 'tattoos', label: 'Tattoos page', path: 'content/pages', format: 'json',
        ...singleFile('tattoos', '/tattoos'),
        fields: servicePageFields,
      },
      {
        name: 'courses', label: 'Workshops page', path: 'content/pages', format: 'json',
        ...singleFile('courses', '/courses'),
        fields: servicePageFields,
      },
      {
        name: 'gallery', label: 'Gallery page', path: 'content/pages', format: 'json',
        ...singleFile('gallery', '/gallery'),
        fields: [
          { type: 'string', name: 'title', label: 'Page title', required: true },
          { type: 'string', name: 'description', label: 'Description (search engines / sharing)', ui: textarea },
          { type: 'string', name: 'intro', label: 'Intro', ui: textarea },
          { type: 'string', name: 'note', label: 'Note under the gallery', ui: textarea },
          { type: 'string', name: 'ctaText', label: 'Contact band text' },
          { type: 'string', name: 'ctaLabel', label: 'Contact button label' },
        ],
      },
      {
        name: 'artwork', label: 'Gallery artworks', path: 'content/artworks', format: 'json',
        ui: {
          router: () => '/gallery',
          filename: { readonly: false, slugify: (v) => `artwork-${Date.now()}` },
        },
        defaultItem: () => ({ order: 100 }),
        fields: [
          { type: 'string', name: 'title', label: 'Title', required: true, isTitle: true },
          { type: 'string', name: 'description', label: 'Short description', ui: textarea },
          { type: 'string', name: 'details', label: 'Details (technique, size)' },
          { type: 'string', name: 'price', label: 'Indicative price (optional, e.g. 1,200 ₪)' },
          ...imageFields,
          { type: 'number', name: 'order', label: 'Order (lower = first)' },
          { type: 'boolean', name: 'featured', label: 'Show in the home page preview' },
        ],
      },
    ],
  },
});
