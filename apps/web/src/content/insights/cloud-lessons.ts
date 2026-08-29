export const cloudLessonsMeta = {
  slug: "cloud-lessons-for-the-ai-era",
  category: "Strategy",
  title: "What cloud's lost decade teaches us about adopting AI",
  dek: "Cloud did what it promised. Plenty of companies still overpaid for a decade, because they bought the platform and treated the skill as optional. AI is lined up to repeat that, faster, unless the learning comes first.",
  author: "Marcus Lee",
  role: "Head of Applied AI",
  publishedAt: "2026-08-11",
  displayDate: "Aug 11, 2026",
} as const;

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "quote"; text: string }
  | { type: "ul"; items: string[] }
  | {
      type: "table";
      caption: string;
      headers: [string, string, string];
      rows: [string, string, string][];
    };

export const cloudLessonsBlocks: ArticleBlock[] = [
  {
    type: "p",
    text: "The meeting that still sits with me is not the one where we decided to migrate. It is the one, eighteen months later, where finance put the invoice on the screen and asked why the data center was closed and the bill had gone up.",
  },
  {
    type: "p",
    text: "Nobody in that room had been reckless. The program had a date, a system integrator, a steering committee, and a slide that said opex, not capex. The applications had moved. The old hardware was gone. What had not moved was the way the organization thought about capacity: size for the worst hour, leave it running, and treat the invoice as weather.",
  },
  {
    type: "p",
    text: "That is the lost decade in miniature. Not a story about the cloud being a bad bet — it was the right bet. It is a story about treating a new operating model as a procurement event, then spending years paying tuition in production. We are doing it again with AI.",
  },
  {
    type: "h2",
    text: "The promise, and the decade it actually took",
  },
  {
    type: "p",
    text: "When Amazon launched EC2 in 2006, the offer was almost embarrassingly simple: rent a server by the hour. No capital cycle, no twelve-week procurement, elasticity if you needed it, and — this is the line that closed the business case — pay for what you use. Two decades later the cloud is the substrate of the modern economy. Ask the CFO of almost any enterprise that migrated between 2010 and 2020 whether the journey went to plan, and you will hear a version of the same story: longer than promised, more expensive than budgeted, benefits booked years after the pitch.",
  },
  {
    type: "p",
    text: "Framed as a procurement decision, migration looked like a project with an end date. Lift the workloads, shut down the rooms of hardware, book the savings. Plenty of executives signed multi-year programs on exactly that premise. Plenty of those programs “completed” on time, in the narrow sense that the last virtual machine left the building.",
  },
  {
    type: "p",
    text: "The applications had been designed for owned, fixed capacity. Dropping them onto metered infrastructure does not make them elastic. It makes them a metered version of the same shape: always on, sized for peak, with a bill that now arrives monthly and has a lot more line items. The technology arrived on schedule. The understanding of how it behaves lagged by the better part of a decade.",
  },
  {
    type: "p",
    text: "Lift-and-shift is not always a mistake. For some systems it is the only sane first move — a hotel stay while you figure out which applications are worth rebuilding. The failure was treating the hotel as the house: declaring victory at go-live, then being surprised that a utility bill does not act like a depreciating asset.",
  },
  {
    type: "quote",
    text: "Companies did not fail to adopt the cloud. They adopted the technology and skipped the education, then spent years learning in production what a short, deliberate investment up front would have made obvious.",
  },
  {
    type: "h2",
    text: "How the costs actually spiraled",
  },
  {
    type: "p",
    text: "The overspend was not one dramatic error. It was a pile of locally rational decisions that nobody had been taught to see as a system. The pattern was remarkably consistent across industries, even when the slide decks were not.",
  },
  {
    type: "ul",
    items: [
      "The shape did not change. Monoliths built for a box were moved as-is. They could not scale down when idle, and they often could not scale out cleanly under load. You inherited the worst of both cost models: cloud prices for data-center behavior.",
      "Peak became the floor. Teams sized fleets for Black Friday, month-end, or the Monday morning batch, then left that footprint running at 2 a.m. on a Sunday. On owned hardware that is just how capital works. On a metered bill it is a decision, and for a long time nobody treated it as one.",
      "Non-production never slept. Dev, test, and staging for people who work office hours burned money overnight and all weekend. I have seen non-prod that was 40% of an account. Nobody had tagged it as such, so nobody had a number to argue with.",
      "The bill was a weather report. Without tags, accounts, and an owner for each service, spend arrived as a single opaque total. You cannot manage what you cannot assign. FinOps later gave this a name. The invoices were already teaching it.",
      "Discounts got poured on top of waste. When the bill hurt, finance bought reserved instances or a savings plan. That is a reasonable move after you have turned things off. Done first, it locks in the inefficiency: a better unit price on capacity you should not have been running.",
    ],
  },
  {
    type: "p",
    text: "Each of these has a name now — right-sizing, schedule-based shutdown, scale-to-zero, tagging, unit economics. The capabilities existed early. Autoscaling, reserved capacity, and basic cost reports were not invented in 2019. What diffused slowly was the knowledge of when to use them, and the organizational permission to treat waste as someone’s job.",
  },
  {
    type: "p",
    text: "A few of the expensive line items still surprise people who have not been shown a bill in anger. A NAT gateway’s data-processing charge can dwarf the compute it serves. Unattached volumes and old snapshots quietly accrue. An RDS instance left on “just in case” after a cutover is a full-price decision, not a rounding error. None of this required a new product. It required someone who had been taught to look.",
  },
  {
    type: "h2",
    text: "The root cause was not missing technology",
  },
  {
    type: "p",
    text: "It is comforting to say the tools were immature. Some of them were. That is not why a generation of programs overran.",
  },
  {
    type: "p",
    text: "Learning was never on the plan. The program funded licenses, landing zones, and the integrator’s migration factory. It did not fund a curriculum for the people who would live with the bill: how pricing actually works, what idle means in a VPC, why a NAT gateway can outrun the fleet, why an unattached volume is still a line item. Those two weeks were treated as delay. They were the cheapest weeks in the program.",
  },
  {
    type: "p",
    text: "So the learning happened anyway. It always does. It just happened in the worst classroom available: the surprise invoice, the 3 a.m. outage, the consultant brought in to explain last quarter, the engineer who figured it out and then left. Knowledge stayed stuck in individuals. When they walked out, the next team paid the tuition again.",
  },
  {
    type: "quote",
    text: "Unstructured learning is not free learning. It is the same education, paid for in overages and outages, delivered too late to prevent the damage it describes.",
  },
  {
    type: "p",
    text: "There is also a quieter reason than “nobody thought of training.” Migration was staffed and measured as a project. Projects have go-live dates. Capability-building does not show up as a milestone that unblocks a data-center lease. If your bonus depends on the last application moving, you will move it. You will not pause to teach people why an always-on staging box is a policy choice.",
  },
  {
    type: "p",
    text: "Multiply that across an economy adopting the same platform at once, and you get a lost decade — not because the cloud was a mirage, but because mastery was treated as something that would soak in.",
  },
  {
    type: "h2",
    text: "AI is the same curve, steeper, and the downside is not just money",
  },
  {
    type: "p",
    text: "Watch the pitch. Buy the seats. Plug in the API. Deploy the copilots. Book the productivity. Adoption is a dashboard of licenses and weekly active users. The structured learning — what these systems do well, where they fail, how you would know — is optional, something people will pick up.",
  },
  {
    type: "p",
    text: "The rhymes are precise enough to be uncomfortable, and they are not a clean one-to-one mapping, which is part of why they get missed.",
  },
  {
    type: "table",
    caption:
      "The cloud habits that burned money, and the AI versions already showing up in programs that still look like purchases.",
    headers: ["Cloud habit", "What it looked like", "AI version"],
    rows: [
      [
        "Lift-and-shift",
        "Same app, new bill; hotel treated as the house",
        "A chatbot bolted onto an unchanged workflow",
      ],
      [
        "Peak as the floor",
        "Always-on fleet sized for the worst hour",
        "The largest model for every task, including the trivial ones",
      ],
      [
        "Untagged invoice",
        "One number, no owner, no unit cost",
        "Seat count and demo glow; no evaluation harness",
      ],
      [
        "Discount on waste",
        "Reserved capacity before anything was turned off",
        "Enterprise-wide rollout before a single passing gold set",
      ],
    ],
  },
  {
    type: "p",
    text: "Bolting a chatbot onto the old process is the one I see most. The interface is new; the work is not; the value does not appear; then people conclude that AI does not work here. Using the frontier model for classification, extraction, routing, and a lot of first drafts is the other. Those jobs often need a small model, a tight prompt, and a test. The extra spend is real. The extra latency is also real. Both get ignored when the only metric is “we have the flagship.”",
  },
  {
    type: "p",
    text: "Having no evaluation harness is the untagged bill. If you cannot tell a good answer from a confident wrong one, you cannot tell whether the system improved last month. Seat count is not a quality metric. Neither is a demo that went well in a conference room. And rolling the tool out to the whole company before a single use case has a passing eval is the savings plan on top of waste: you have committed politically, and often contractually, before anyone has learned how to shape the work.",
  },
  {
    type: "p",
    text: "The curve is steeper. Cloud misuse mostly cost money. AI misuse costs money and trust: a hallucinated policy quoted to a customer, a quietly biased decision made ten thousand times, a confidential document pasted into a prompt that leaves the tenancy. The invoice is the easy problem. The hard problem arrives as a screenshot in a regulator’s inbox, or as a customer who will not come back.",
  },
  {
    type: "p",
    text: "I do not think most teams are being cynical. They are doing what the last generation of cloud programs did: they are executing a purchase. Purchases have vendors, kickoffs, and rollout plans. They do not automatically include a practice.",
  },
  {
    type: "h2",
    text: "Learn first, deploy narrowly, expand on evidence",
  },
  {
    type: "p",
    text: "The lesson from the cloud is not “go slower.” It is front-load the learning so you can go faster without lighting money and reputation on fire. The organizations that will get disproportionate value are the ones that treat capability-building as the first deliverable, not a webinar after the licenses land.",
  },
  {
    type: "h3",
    text: "Teach the shape of the system before you scale the seats",
  },
  {
    type: "p",
    text: "Not a lunchtime recording. A short, shared curriculum for the people who will build and the people who will live with the output: how context windows actually fail, what retrieval does and does not fix, how to read an evaluation, what data is allowed to enter a model, where a human has to stay in the loop. Two weeks of this is still cheaper than a quarter of silent wrong answers — the same way two weeks of FinOps literacy would have been cheaper than a year of unowned spend.",
  },
  {
    type: "h3",
    text: "Pick a problem where success is definable and failure is survivable",
  },
  {
    type: "p",
    text: "“AI for the enterprise” is not a use case. “Draft a first response to this class of tickets, with a human sending it, and measure deflection and reopen rate against a growing gold set” is a use case. A copilot that measurably takes 30% of a well-bounded queue off people’s plates teaches the organization more than a company-wide assistant nobody can score. Shadow mode before write-mode. A rollback someone has actually rehearsed.",
  },
  {
    type: "h3",
    text: "Change the work, don’t decorate it",
  },
  {
    type: "p",
    text: "The cloud paid off for teams that redesigned for elasticity — scale to zero, ephemeral environments, stateless where it counted. AI pays off when the workflow is redesigned around what the model is genuinely good at and what the human is genuinely good at. If the process is still “paste into a box, hope, paste back,” you have reproduced lift-and-shift with better marketing.",
  },
  {
    type: "h3",
    text: "Put attribution and brakes in on day one",
  },
  {
    type: "p",
    text: "Know where AI is used, what it costs per successful outcome (not per token in isolation), what it is allowed to touch, and how you turn it off. This is the boring layer: logging, evaluation, access, retention, a kill switch. It is also the difference between a system you can improve and a sprawl you can only apologize for. None of this is a reason to wait for the technology to “mature.” The tools are already good enough to create both value and damage. The scarce resource is the same one it was in 2014: people who have practiced.",
  },
  {
    type: "h2",
    text: "The point is not fewer people. It is better hours.",
  },
  {
    type: "p",
    text: "There is a version of this story that treats AI as a headcount lever — same work, fewer people, booked as a saving. That is the cloud-era mistake in a new costume: a transformative capability scored as a line item. You will get some of that. You will miss most of the value.",
  },
  {
    type: "p",
    text: "Used well, the useful part is subtraction. The boilerplate, the first draft, the grep through last year’s tickets, the assembly of the deck that everyone rewrites anyway. What remains is judgment, relationship, and taste — the work that does not survive a confident paragraph that is slightly wrong.",
  },
  {
    type: "p",
    text: "An engineer who is not writing the same adapter for the fifth time can spend the morning on the failure mode that actually matters. A support specialist who is not hunting for the policy paragraph can stay with the customer who is actually stuck. An analyst who is not assembling the table can argue about what the table means.",
  },
  {
    type: "p",
    text: "That is not becoming superhuman. It is the ordinary, rare thing that happens when skilled people are not drowning in the work that sits in front of the work.",
  },
  {
    type: "quote",
    text: "The cloud let a small team command the computing power of a data center. AI lets one person command more leverage than their calendar used to allow. The question is not whether to take the leverage. It is what you do with the hours it returns.",
  },
  {
    type: "h2",
    text: "What to do with the time you get back",
  },
  {
    type: "p",
    text: "Most organizations never ask this, and then they are surprised when the recovered hours turn into more meetings and more of the same output, slightly faster. Time recouped is a resource as real as the money the cloud was supposed to save. Spent carelessly it evaporates. Spent on purpose it compounds.",
  },
  {
    type: "ul",
    items: [
      "Put some of it back into learning. Skills in this space go stale in months, not years. The hours the tools return are the budget for staying ahead of the next failure mode, instead of discovering it in production.",
      "Put some of it on the work that was always deferred: the debt, the customer who needed a real conversation, the bet that never fit in a calendar of busywork.",
      "Put some of it on craft — review, mentorship, the design decision that quality actually sits on. Speed usually erodes those. That is not a law of nature. It is a choice about what the extra hour is for.",
      "Return some of it to people. Sustainable pace is not a wellness slogan. It is the condition under which the judgment you are trying to preserve still works.",
    ],
  },
  {
    type: "p",
    text: "The cloud taught a simple lesson the hard way. The technology is never the hard part. The hard part is the organizational learning that turns a capability into an advantage, and the discipline to decide what to do with the leverage. Companies that skipped that learning spent a decade and a fortune catching up. AI is offering the same lesson at a worse price and a faster clock. The ones who treat learning as the first line item, deploy on evidence, and put the recovered time into distinctly human work will not just adopt the tools. They will still know how to use them when the demo is over.",
  },
];

export function cloudLessonsPlainText(): string {
  return cloudLessonsBlocks
    .flatMap((block) => {
      switch (block.type) {
        case "p":
        case "h2":
        case "h3":
        case "quote":
          return [block.text];
        case "ul":
          return block.items;
        case "table":
          return [
            block.caption,
            ...block.headers,
            ...block.rows.flatMap((row) => row),
          ];
      }
    })
    .join("\n");
}
