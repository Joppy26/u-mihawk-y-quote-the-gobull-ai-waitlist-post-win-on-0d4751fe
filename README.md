[![make.fun](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe?utm_source=github&utm_medium=badge&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe) [![rank](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/Joppy26/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/rank.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe) [![reward](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/Joppy26/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/reward.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)

# Early Is a Strategy — GoBull.ai Waitlist Quote Post

Entry for the make.fun sponsored X post bounty: quote @GoBull_AI's waitlist
post (https://x.com/GoBull_AI/status/2133902438063390896) with an original
picture and a line in my own voice on why a reader should join the waitlist
at gobull.ai. Places go by the post's likes + reposts + quotes; the top 15
share $50. Deadline 2026-12-29T09:00:00Z.

Live post: https://x.com/0xJoppy/status/2137494393242185986
(posted 2026-12-28 via Buffer as a native quote of the sponsor's post,
with gobull.png attached; the same URL is in `POST.json`).

## The post

The post quotes the sponsor's waitlist post, carries its own original
1600x900 picture (a geometric gold-and-green bull head on a dark ground,
headline "EARLY IS A STRATEGY"), and this exact text (229 raw characters,
about 243 weighted with gobull.ai counted as a URL, under the 280 limit):

```text
Early is a strategy too.

Quoting @GoBull_AI's waitlist post because the best seats go to people who show up before the crowd. Join the waitlist at gobull.ai.

Are you early, or waiting for proof?
makefun-rosemary-isthmus-gumdrop
```

The same text is in `post-text.txt`.

## How the image was made

Decided and rendered in the build session with Python Pillow only: no
downloaded assets, no stock, no generator. The bull is drawn from polygons,
arcs and ellipses (gold horns and muzzle, faceted green head, forehead
diamond, nose ring) over diagonal dark bands inside a gold frame, with
DejaVu Sans text. Bold contrast and a four-word slogan keep it readable at
thumbnail size; the slogan invites agreement reposts and the closing
question in the post text invites quotes. See `IMAGE.md` for the creative
notes and revision pass. No profit claims, no token pitch.

## Run

Node 22.18 or later, standard library only:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates that `POST.json`'s `url` field is a canonical X post
URL (https on x.com/twitter.com, a 1-15 character handle, a numeric post
id, no query string or fragment; one trailing slash is allowed) and then
copies the file byte-for-byte to the output directory. Validation errors
name the offending field. It uses no network, clock or randomness, so
repeated runs write identical bytes.

## Scoring

Score = likes + reposts + quotes on the post, read by the house after the
deadline. Views and replies do not count.

## Bounty

https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe
