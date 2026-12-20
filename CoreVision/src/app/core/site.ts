import site from '../../site.json';

export const SITE = site;

export interface Service { name: string; text: string; covers: string }
export interface Step { title: string; text: string }
export interface Faq { q: string; a: string }
export interface StackGroup { group: string; items: string }

export const SERVICES: Service[] = [
  {
    name: 'Business websites',
    text: 'Fast, mobile-first sites that show your services, menu or products, photos and reviews, with a clear way to call, book or message you.',
    covers: 'Design, content layout, Google Maps, search basics'
  },
  {
    name: 'Web apps',
    text: 'Booking tools, dashboards and customer portals that replace spreadsheets and phone calls.',
    covers: 'Angular, ASP.NET Core, role-based access'
  },
  {
    name: 'Backends and APIs',
    text: 'Secure APIs and databases behind your website or mobile app, with sign-in through email, Google, Facebook or Apple.',
    covers: 'C#, ASP.NET Core, SQL Server, MySQL, JWT, OAuth'
  },
  {
    name: 'Payments and integrations',
    text: 'Take card payments, send notifications, and connect WhatsApp and Instagram so customers can order or book in one tap.',
    covers: 'Stripe, Razorpay, AWS SNS and SQS, Redis'
  },
  {
    name: 'AI features',
    text: 'Chat assistants and smart explanations inside your product, like the question-and-answer bot in our learning platform.',
    covers: 'Azure AI, Cohere, Hugging Face'
  },
  {
    name: 'Launch and upkeep',
    text: 'We put your site online on a fast host, connect your own domain and keep it updated after launch.',
    covers: 'Render, Netlify, AWS, custom domains'
  }
];

export const STEPS: Step[] = [
  { title: 'Talk', text: 'You tell us what the business does and what customers keep asking. We agree on pages, features and what you need to send us.' },
  { title: 'Plan and design', text: 'We lay out the pages and the look, using your logo, colours and photos, and show you before building.' },
  { title: 'Build and test', text: 'We build it, then check it on real phones and laptops so it works for the people who will use it.' },
  { title: 'Launch and support', text: 'We take it live on your domain, fix what needs fixing and update it as your business changes.' }
];

export const STACK: StackGroup[] = [
  { group: 'Front end', items: 'Angular, TypeScript, HTML, CSS' },
  { group: 'Back end', items: 'C#, ASP.NET Core Web API on .NET 6, 8 and 10' },
  { group: 'Data', items: 'SQL Server, MySQL' },
  { group: 'Sign-in and payments', items: 'JWT, OAuth (Google, Facebook, Apple), Stripe, Razorpay' },
  { group: 'Cloud and AI', items: 'AWS (S3, Athena, SNS, SQS), Redis, Azure AI, Hugging Face, Cohere' }
];

export const FAQS: Faq[] = [
  {
    q: 'What do you need from me to start?',
    a: 'Your business name, what you offer, photos, your address and phone number, and the questions customers ask most. If you do not have all of it yet, we can start with what you have.'
  },
  {
    q: 'Will my website show up on Google?',
    a: 'We set up page titles, descriptions, a sitemap and fast loading so Google can read your site. Where you rank also depends on competition and time, so nobody can honestly promise a position.'
  },
  {
    q: 'Can I use my own domain name?',
    a: 'Yes. Your site can run on an address like yourbusiness.com, and we help you connect it.'
  },
  {
    q: 'Can you add booking, payments or customer accounts?',
    a: 'Yes. We build sign-in, online payments with Stripe or Razorpay, and booking flows, and we can link them to WhatsApp or Instagram.'
  },
  {
    q: 'Can I change things after the site is live?',
    a: 'Yes. Send us what you want changed. Small updates are simple, and bigger changes we scope with you first.'
  }
];