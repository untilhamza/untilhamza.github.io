---
layout: page
title: Quest — Agentic OS for Tour Operators
description: Co-founder and CTO building an agentic operating system for East African tour and safari operators across AI quoting, managed websites, SEO blogs, and live pricing
img:
importance: 2
category: work
---

<div>
  <h3>Overview</h3>
  <p><a href="https://questbooking.ai">Quest</a> is a Kampala, Uganda-based end-to-end platform for tour and safari operators in East Africa that I build and lead remotely from Seoul as co-founder and CTO with a 3-person engineering/product team. Combining an AI website builder, managed cloud hosting, automated SEO blogging, live tour packages, CRM/enquiries, and an East Africa safari pricing engine, Quest lets non-technical tour operators import, update, and deploy their websites, attract clients organically, and turn requests into accurately priced itineraries and branded trip PDFs in one workspace.</p>

  <h3>Problem</h3>
  <p>Quest started as a safari quotation tool, where we learned that many operators weren’t converting because they lacked steady client leads: they had outdated or missing websites, weak search visibility, and had to depend on expensive outside agencies or developers for basic site updates while juggling spreadsheets and supplier tariff PDFs internally. Quest brings the entire stack together — website import, editing and edge hosting, automated SEO content, published tour packages, enquiry capture, live pricing, and an in-app AI agent (Questy / Ask Quest) that operates across all of them with human approval.</p>

  <h3>What I Built</h3>
  <ul>
    <li><strong>Questy (Ask Quest) agent architecture:</strong> 220+ typed tools across quoting, catalog, enquiries, websites, and blogs, with approval cards for external/destructive actions, persistent company memory and quoting rules, and an isolated QuickJS Code Mode sandbox for multi-step batch operations.</li>
    <li><strong>Context engineering &amp; multimodal ingestion:</strong> dynamic tool-area loading (cutting cold-turn prompts from ~51K to ~6.9K tokens with 91–95%+ prompt cache hit rates), automatic post-turn compaction with prompt-injection fencing, an ephemeral Cloudflare R2 spill store across serverless cold starts, Mistral PDF OCR for supplier tariff sheets, and Excel (<code>.xlsx</code>) workbook parsing.</li>
    <li><strong>Evaluation &amp; replay lab:</strong> automated multi-turn production transcript replay and compaction benchmarks across frontier models, driving harness hooks, batching, and FX alignment that cut build-turn latency by 65%, end-to-end replay time by 44%, and per-quote model cost by 29–48%.</li>
    <li><strong>Managed safari websites &amp; SEO blog:</strong> progressive page-by-page site import and chat-based AI editing with live click-to-pick preview and screenshot inspection, network-isolated Docker builds on Hetzner workers via a Postgres job queue, Cloudflare Workers/R2 edge hosting with 1-click rollback, native booking forms wired into Quest CRM, and automated SEO blog publishing.</li>
    <li><strong>East Africa pricing engine &amp; document pipeline:</strong> 12,600+ lodges/hotels, 12,800+ destinations, and 390+ activities, nationality-based conservation/park tariffs, road-distance routing with park-gate coordinates, multi-currency live/custom FX (USD, UGX, KES, RWF, TZS), a Puppeteer/Handlebars A4 PDF microservice on Hetzner, shareable quote links, Resend email delivery, multi-user team accounts, and Stripe billing.</li>
  </ul>

  <h3>Stack</h3>
  <p>Next.js 16, React 19, TypeScript, Tailwind CSS, Vercel AI SDK, QuickJS Code Mode, Mistral OCR, PostgreSQL (Neon), Drizzle ORM, NextAuth v5, Resend, Stripe, PostHog, Cloudflare Workers &amp; R2, Express, Handlebars, Puppeteer, Docker, Hetzner, and Vercel.</p>
</div>
