# 🏘️ Main Street 3D

**Walk your Main Street. Order from your neighbors.**

A small, humble project with a big dream: a walkable 3D main street where
small shops live side by side — glowing doors, aisles with glowing menus,
one cart for the whole street, pickup first, a street courier who is a
neighbor (not a giant platform), and an owner panel so easy that any
shopkeeper can run it from a phone.

▶️ **Try it:** https://ludwil-agent.github.io/main-street-3d/

This is a first step, made with care. It is open source from day one so
anyone can study it, test it, and tell us what feels wrong. Feedback is
the whole point right now — please walk the street and comment. 💚

## The street

Our demo street is inspired by **Bleecker Street, Greenwich Village,
New York** — a real, beloved, walkable shopping street of small
storefronts under brownstones, with fire escapes and string lights.
Facades here are stylized inspiration only: **every shop is a demo shop
with demo prices. No real business is a partner (yet).** Each demo door
carries a sign: *"✨ This shop could be yours."*

Honest note on the 3D: it is stylized and cheerful, roughly **70% of the
way to photorealistic** — not a video game, not a photograph. Photo
textures of real facades and interiors are the road ahead, one shop at
a time.

## What's inside

- 🚶 **Walk the street** with a little avatar (WASD/arrows or joystick),
  neighbors strolling, string lights, parked cars — or tap **Map** to
  float above the whole street.
- 🚪 **Glowing doors** with a bouncing arrow and a *"Come in"* pill, so
  nobody misses that shops can be entered.
- 🛍️ **Aisles inside every shop**, each with a **glowing clipboard menu**
  leaning on the counter: tap it and the full aisle list opens. Shelves
  carry product cards with picture, name and price. The catalog holds
  **700+ demo items** (the grocery alone carries hundreds) with search.
- 🛒 **One cart for the whole street** — bread from the bakery, flowers
  from the florist, one order, one checkout.
- 🏃 **Pickup first** (that's how America shops): order, walk over, tap
  **"I'm here!"** and the shop brings it out. Delivery by the **street
  courier** is the second choice, with a live simulated map, route and
  ETA.
- 🧾 **American demo checkout**: subtotal, demo NY sales tax, tip
  15/18/20% or custom, Apple Pay / card buttons — **demo only, nothing
  is ever charged**.
- 🔑 **Easy owner panel** (demo key: `demo`): live facade alert
  (*"Fresh bread just came out 🍞"*), today's summary, orders, customers
  who went quiet, close/open the shop with one tap (shutter drops,
  lights go out on the street), message your followers with an
  anti-spam promise (max 3 promos a week), edit prices.
- 💬 **Messages inside the platform** between customer and owner — your
  customers are yours, not rented from a giant app.
- 🚲 **Street courier signup** (bike, scooter or car) with three honest
  ways to earn: per delivery, monthly goal, or shared by the whole
  street — no 25–35% platform cut.
- 🎪 **Saturday fair** stalls, a featured shop, and exactly **two local
  ad billboards** — advertising here is little, pretty and local, on
  purpose.
- 📋 **Accessible list view**: every shop, product and the same cart
  without entering the 3D at all.
- 📄 **Plain page for every shop** (`shops/<id>.html`): its own URL,
  address, hours and full menu as real text — fast on any old phone,
  printable, and readable by search engines and AI assistants, with a
  big button into the 3D street in front of that shop. Generated from
  the same shop data as the street (`node tools/build-shop-pages.mjs`).
- 📱 **QR code for your door**, generated in the browser, plus a PWA
  manifest so the street can live on the home screen.
- 🇺🇸🇧🇷 **English by default, Portuguese by the flag.**

Everything runs locally in your browser (demo data in `localStorage`).
No accounts, no tracking, no cost.

## Run it / test it

Any static server works:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
node tests/headless.mjs       # 32 built-in tests, headless
# or open the page with ?test=1 to see the same suite in the browser
```

## Why

Small shops pay 15–30% commission to giant delivery platforms, and
nearly half of restaurants say third-party delivery doesn't profit.
Direct ordering already exists — but as lonely pages. Nobody had put
the **whole street** back together: neighbors visible to each other,
one cart, one courier, money circulating in the neighborhood. That is
the bet of this little project: the street is the product; the lower
cost is the argument.

## License & brand

Code: [PolyForm Noncommercial 1.0.0](LICENSE) — study, test and share
for noncommercial purposes. The **Main Street 3D** name and brand belong
to **Wilson de Jesus (Ludwil Unity)**, © 2026 — see [NOTICE.md](NOTICE.md).
Want to use it commercially or partner up? Open an issue; that
conversation is very welcome.

---

## 🇧🇷 Em português

**Main Street 3D** — *"Ande pela sua rua principal. Peça dos seus
vizinhos."* É a versão americana do CONECTA CITY 3D: uma rua comercial
3D andável (inspirada na Bleecker Street, Nova York), com lojas demo de
porta brilhante, corredores com menu brilhando em prancheta, carrinho
único para a rua toda, retirada em primeiro lugar com botão "Cheguei",
entregador da rua com mapinha, caixa de mensagens sem depender de
aplicativo gigante, painel fácil do comerciante, feira de sábado,
propaganda local pouca e bonita, lista acessível fora do 3D e QR Code
da porta. Projeto pequeno, primeiro passo, código aberto para estudo e
teste — comentários são muito bem-vindos. 💚
