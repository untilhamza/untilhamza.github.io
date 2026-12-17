---
layout: page
permalink: /media-kit/
title: "Hamza Kyamanywa: media kit"
description: "Press bios, background facts, coverage, and story pages with photos and video."
nav: false
---

## Stories and events

<div class="media-kit-stories">
{%- for story in site.data.media_kit.stories %}
  <div class="media-kit-story-card">
    {%- if story.image %}
    <div class="media-kit-story-thumb">
      <a href="{{ story.url | relative_url }}">
        <img src="{{ story.image | relative_url }}" alt="{{ story.image_alt }}" width="{{ story.image_width }}" height="{{ story.image_height }}">
      </a>
    </div>
    {%- endif %}
    <div class="media-kit-story-body">
      <h3><a href="{{ story.url | relative_url }}">{{ story.title }}</a></h3>
      <p class="media-kit-story-meta">{{ story.date }} &middot; {{ story.location }}</p>
      <p class="media-kit-story-summary">{{ story.summary }}</p>
      <p class="media-kit-story-contents">{{ story.contents_label }}.</p>
      <p class="mb-0"><a class="media-kit-story-link" href="{{ story.url | relative_url }}">Open story and media &rarr;</a></p>
    </div>
  </div>
{%- endfor %}
</div>

## Short bio

Hamza Kyamanywa is a Ugandan AI engineer and technical founder based in Seoul. He founded HoverNotes, an AI tool that turns online videos into study notes, and is co-founder and CTO of Quest, an all-in-one website, hosting, automated SEO and AI quoting platform that lets tour operators in East Africa run their businesses end-to-end without depending on engineers. He also created JonjaBird, a letter service that connects foreign inmates in Korea with their families abroad, and is president of the Ugandans in South Korea Association (USKA). In October 2026 he was named Business Leader of the Year at the Korea-Africa Excellence Awards.

## Longer bio

Hamza Kyamanywa is a Ugandan AI engineer and technical founder based in Seoul. He came to Korea in 2018 on the Global Korea Scholarship, learned Korean, and graduated cum laude in electrical engineering from Korea University. He taught himself to code.

He spent three years at the Seoul education technology company Bebridge, which runs Slid, moving from full-stack engineering to leading AI development. He then turned to HoverNotes full time. The idea came from replaying recorded university lectures in Korean during the COVID-19 pandemic.

As co-founder and CTO of Quest, Kyamanywa leads engineering on an end-to-end agentic platform for tour and safari operators in East Africa. Operators can import, edit and host their websites directly inside Quest, publish automated SEO blogs and tour packages, receive client enquiries, and generate accurately priced itineraries and branded quotes — replacing fragmented agencies and expensive custom engineering with one approachable workspace.

He became president of the Ugandans in South Korea Association in 2026, after serving as its vice-president. That community work led him to create JonjaBird, which prints and posts families’ letters to inmates in Korea and scans the handwritten replies.

In October 2026 he was named Business Leader of the Year at the third Korea-Africa Excellence Awards.

## Fact sheet

For KAFXA 2026 event details, nominees and award-title wording, see [Business Leader of the Year at KAFXA 2026]({{ '/media-kit/kafxa-2026/' | relative_url }}).

<div class="media-kit-table-wrap media-kit-table-card" markdown="1">

| Fact | Detail | Source |
| --- | --- | --- |
| Nationality and base | Ugandan, based in Seoul | KAFXA profile, untilhamza.com |
| Education | Electrical engineering, Korea University, cum laude. Global Korea Scholarship, 2018 | untilhamza.com |
| HoverNotes | Founder. Browser extension that writes notes from what is said and shown in a video. Beta launched November 2024. About 30,000 Chrome Web Store users | Yonhap; HoverNotes press page; store listing read 16 December 2026 |
| Quest | Co-founder and CTO. End-to-end platform for tour operators in East Africa: import, edit and host websites, automated SEO blogging, live tour packages, client enquiries and AI safari quoting/pricing | untilhamza.com, questbooking.ai |
| JonjaBird | Creator. Paid letter service for foreign inmates in Korea and their families. More than 100 letters in its first year | untilhamza.com (letter count); jonjabird.com (service) |
| USKA | President since 2026, previously vice-president | ugkorea.org |

</div>

## Story angles

- From a scholarship and studying in Korean to building software for other online learners.
- A one-person AI startup, built in Seoul without outside investment.
- How a failed gorilla-permit search in Uganda led to an all-in-one website, hosting, automated SEO and AI operations platform for East African tour operators — built between Kampala and Seoul.
- Keeping foreign inmates in Korea in touch with their families.

## Earlier coverage

- NextPost, 30 October 2026, on the awards: [https://nextpost.co.kr/view.php?ud=202610301449528891205868f676_72](https://nextpost.co.kr/view.php?ud=202610301449528891205868f676_72)
- Yonhap News Agency, 5 August 2026, interview in Korean and English: [https://www.yna.co.kr/view/AKR20260730159500898](https://www.yna.co.kr/view/AKR20260730159500898)
- Nile Post, 10 August 2026, via allAfrica: [https://allafrica.com/stories/202608120009.html](https://allafrica.com/stories/202608120009.html)
- UG Bulletin, 10 August 2026: [https://www.ugbulletin.co.ug/ugandan-entrepreneur-builds-ai-note-taking-startup-used-in-more-than-100-countries/](https://www.ugbulletin.co.ug/ugandan-entrepreneur-builds-ai-note-taking-startup-used-in-more-than-100-countries/)
{: .text-break}

## Links and contact

**Websites:** [untilhamza.com](https://untilhamza.com), [hovernotes.io](https://hovernotes.io), [questbooking.ai](https://questbooking.ai), [jonjabird.com](https://jonjabird.com), [ugkorea.org](https://ugkorea.org)

**Press contact:** [support@hovernotes.io](mailto:support@hovernotes.io) (the press address published by HoverNotes)

Updated 18 December 2026.
