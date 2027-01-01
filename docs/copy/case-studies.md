# Case studies: copy

**Status:** approved

Every page has the same four parts: the problem, what I decided, what you can check, what isn't finished. Each must fit about one and a half screens before any figure.

---

## soloist-hub

**Status:** Released, v1.1.0. **Built with:** Go, Svelte, SQLite. **Code:** https://github.com/Morg3an/soloist-hub

> Spotify's Soloist player shipped with a local API and no login. I built the one program meant to talk to it. Everyone else has to ask.

**The problem.** Soloist plays Spotify on a computer with no screen. Other programs control it through a local connection that has no login, no encryption and no check on who is asking.

**What I decided**
- One program talks to Soloist, and everything else talks to that program.
- Devices get a key that can do only what it was given for, such as play and pause but not change settings.
- Managing it from another device needs a client certificate as well as a key.
- Every command, failed login and admin action goes into an audit log.
- Listening history stays on your own machine.

**What you can check**
- [The threat model](https://github.com/Morg3an/soloist-hub/blob/main/docs/security.md)
- [Two signed releases](https://github.com/Morg3an/soloist-hub/releases), with an installer and a container image
- 99 Go tests

**Not solved.** A web page open on the same computer can still reach Soloist directly. I can't fix that from outside, so the threat model says so.

**Figure (task 015).** Two requests arrive at a gate: "play, with a key" goes through, "play, no key" is turned away.
In the figure: `A phone I paired`, `Someone on my Wi-Fi`, `Soloist player`, `play, with a key`, `play, no key`, `Turned away`.

*Not affiliated with or endorsed by Spotify.*

---

## Kenya censorship monitor

**Status:** First findings published. **Built with:** TypeScript, Python, gRPC, PostgreSQL. **Code:** https://github.com/Morg3an/grpc-telemetry-monorepo

> On 29 October 2026, Tor use in Kenya jumped to about 19 times its usual level. It was my biggest alarm, and it wasn't censorship.

**The problem.** Volunteers measure which websites are blocked, network by network. The data is open, but a raw failure doesn't tell you whether someone is blocking a site or something just broke.

**What I decided**
- Compare each network with its own recent past, not with a fixed limit.
- Keep "unusual" and "confirmed" apart in every table and sentence.
- Treat each alarm as a lead to follow, not a result.
- Encrypt traffic between the services, and make both sides prove who they are.

**What I found.** The whole world jumped on the same day, by about 21 times. Outdated Tor clients were stuck retrying, and each retry was counted as a person. Now I check the world before I call anything a block.

**What you can check**
- [The article](https://medium.com/@mulweyemorgan12/i-built-a-censorship-monitor-for-kenya-its-biggest-alarm-wasnt-censorship-5b41586fe465), with the method and its limits
- 1,256,971 measurements from 51 networks, 12 August to 9 December 2026
- 118 tests

**Not finished.** The dashboard doesn't show worldwide Tor users yet, so that comparison is still done by hand. It also isn't hosted: you run it yourself.

**Figure (task 015).** Kenya's bar at 19 times. A button, "Compare with the world", adds the second bar at 21 times.
In the figure: the title `Tor users on 29 October 2026, compared with the level before`, and the bars `Kenya`, `19 times` and `Whole world`, `21 times`.

---

## Isles of N

**Status:** Being built. **Built with:** TypeScript, Next.js. **Code:** https://github.com/Morg3an/isles-of-n

> A browser game that teaches data structures by letting you move them.

**The problem.** Most courses show beginners a finished algorithm. I wanted people to see the idea move, say it in their own words, and only then write it.

**What I decided**
- Every island is shaped like the data structure it teaches.
- Your code runs on your own device, in a sandbox that can't reach the network or the rest of the page.
- No accounts, no tracking and no guilt about missed days. The game reminds you to rest.
- Genny, the guide, reads your code and has opinions about it.

**What you can check**
- [How learners' code is kept in its sandbox](https://github.com/Morg3an/isles-of-n/blob/main/docs/security.md)
- [The roadmap](https://github.com/Morg3an/isles-of-n/blob/main/docs/roadmap.md)
- [The map, online](https://isles-of-n.vercel.app/map)
- 400 tests

**Not finished.** You can look at the map online, but the first lessons are drafts, so there is nothing to play yet.

---

## localdoor

**Status:** Released, v0.2.0. **Built with:** Go. **Code:** https://github.com/Morg3an/localdoor

> One command that tells you which local apps a website could reach.

**The problem.** Developers run small servers on their own machines and assume nobody else can touch them. Some of those servers will answer any web page that asks. soloist-hub taught me to worry about this.

**What I decided**
- Settle the full spec before writing code: what it checks, what it sends and what it never does.
- Only look, never attack. It sends a few harmless requests and changes nothing.
- When it can't tell, it says "unclear". It never guesses "safe".
- Explain each gap in plain words, with one fix if you wrote the app and another if you only run it.

**What you can check**
- [The spec](https://github.com/Morg3an/localdoor/blob/main/docs/spec.md)
- [Signed releases](https://github.com/Morg3an/localdoor/releases), for Linux on x86_64 and arm64
- `localdoor guide` walks you through the results, one gap at a time
- 75 Go tests

**Not solved.** It is not proof of safety. It tests the front page and five common WebSocket paths, so it can miss a gap elsewhere. It's Linux only.

**Figure (task 020).** localdoor knocks on two doors and passes a third, and each door gets a verdict.
In the figure: `localdoor`, `A dev server`, `Only the browser's prompt protects this`, `An app that checks who asks`, `No gap found`, `A database`, `Not checked`.
For screen readers: `localdoor visits three doors. A dev server's door swings open: only the browser's prompt protects it. An app that checks who asks stays shut, with no gap found. A database is left alone, and not checked.`

---

## Ticket exchange

**Status:** Prototype. **Built with:** C#, .NET 8, Redis, PostgreSQL, React. **Code:** https://github.com/Morg3an/high-throughput-ticket-exchange

> Many buyers, one seat, and only one of them may win.

**The problem.** When a popular event opens, thousands of people reach for the same seats in the same second. Sell one twice and you have a very angry person at the door.

**What I decided**
- Accept requests fast and put them in a queue, so buyers never wait on the database.
- Use three layers against double booking: a lock across workers, a row lock in the database, and a rule in the database that refuses a second sale.
- Show what is happening live, so problems are visible while they happen.

**What you can check**
- [The code and the design](https://github.com/Morg3an/high-throughput-ticket-exchange)
- [The load-test scripts](https://github.com/Morg3an/high-throughput-ticket-exchange/tree/main/tests/load)

**Not finished.** I haven't published a load-test result, so I won't quote a number. That's the next step.
