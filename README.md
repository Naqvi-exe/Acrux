# Acrux

**Tell us. We build. You enjoy.**

Acrux is a mobile-first requirements and quoting assistant for web and app development studios. A client opens the link, answers a few guided questions, receives an instant estimate, negotiates within set limits, and confirms a clean project summary. The summary is then delivered to the studio owner by email and stored in a database.

It runs entirely on pre-written logic. There is no AI API, no model, and no running cost. The whole product is a single static HTML file.

## Features

- **Guided requirements flow.** Project type, features, delivery time, name and contact, in a natural chat.
- **Instant estimate.** Price is calculated from a base rate per project type, add-ons for features, and a priority charge for urgent delivery.
- **Controlled negotiation.** The assistant can step down in fixed stages and never goes below a floor. Clients can also propose a number (for example "50k", "1 lakh" or "I can afford 2k") and the assistant responds within the same limits.
- **Three languages.** The interface is English. Replies follow the language the client writes in: English, Roman Urdu, or Urdu.
- **Strict contact capture.** The client first chooses WhatsApp or email. WhatsApp uses a country-code selector with automatic number formatting; email is validated. Random or malformed input is rejected.
- **Confirm before sending.** A summary card with Confirm and Edit. Nothing is sent until the client confirms.
- **Delivery to the owner.** On confirmation, the requirement is saved to Supabase and an email is sent to the owner.
- **Templates and past work.** Clients can browse template styles and projects, then start a request from any of them.
- **Scope guard.** The assistant stays on topic and politely declines code, math, or image requests.
- **Smooth and responsive.** Transform and opacity animations only, keyboard-safe viewport height, Android back button support, reduced-motion support, and safe layouts for short screens.

## How it works

```
Client opens link
  -> project type -> features -> delivery time
  -> estimate -> optional negotiation (floor enforced)
  -> name -> contact
  -> summary card -> Confirm
       -> saved to Supabase (requirements table)
       -> emailed to the owner
```

The assistant combines a step-by-step flow with keyword matching, so clients can answer by tapping a button or by typing naturally. Questions about timelines, revisions, hosting, payment terms, and support are answered at any point and the flow then continues.

## Tech

| Area | Choice |
| --- | --- |
| Frontend | Vanilla HTML, CSS, JavaScript in one file |
| Fonts | Sora and Unbounded (Google Fonts) |
| Storage | Supabase (Postgres, REST) |
| Email | FormSubmit (no API key) |
| Hosting | Any static host, for example GitHub Pages |

## Setup

1. Put `Acrux.html` in your repository (rename to `index.html` for GitHub Pages).
2. Enable GitHub Pages for the repository.
3. Open the page and submit one test requirement. FormSubmit sends a one-time activation email to the owner address. Click the link in it once. After that, every requirement arrives in the inbox.

## Configuration

Everything you are likely to edit is at the top of the script.

- `CFG.types` base prices per project type.
- `CFG.addons` add-on features and their prices.
- `CFG.dl` delivery options and the rush multiplier.
- `CFG.tiers` negotiation stages. The last value is the floor (default 85% of the quote).
- `D` all assistant messages in English, Roman Urdu, and Urdu. Business terms such as timelines, revisions, and advance payment live here.
- `MAIL_TO` the address that receives requirements.
- `PROJECTS` the entries shown under Our Work.

### Optional WhatsApp notification

Set `CALLMEBOT_KEY` to enable a free WhatsApp message to the owner through CallMeBot. The key is issued after a one-time activation from the owner number. Leave it empty to disable.

## Supabase

Requirements are inserted into `public.requirements` by the browser using the public anon key. Row Level Security is on, and anonymous users may only insert:

```sql
grant insert on public.requirements to anon;

create policy "anon can insert requirements"
on public.requirements for insert to anon
with check (
  is_read = false
  and char_length(summary) between 1 and 8000
  and jsonb_typeof(messages) = 'array'
  and jsonb_array_length(messages) <= 100
);
```

Reading, updating, and deleting rows remain restricted to authenticated owners.

## Notes

- Pricing and policy text in the file are defaults. Review `CFG` and `D` before going live.
- The assistant gives estimates, not binding quotes. The owner confirms the final price.

## Contact

Email: Whos.vibe.coder@gmail.com
