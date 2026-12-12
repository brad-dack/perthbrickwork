/* =============================================================================
   SITE CONFIG — the ONLY file you edit by hand.
   Every page on the site reads from this object at load time.

   CONTENT SOURCE: "Perth Brickwork — Page Copy v6", plus a 28 August 2026
   split of the original /brick-repairs-repointing-tuckpointing page into
   three keyword-focused pages (see legacyRedirects below for why the old
   URL is still on disk instead of being deleted):
     /                                homepage
     /tuckpointing-repointing         tuckpointing + repointing
     /brick-repairs-crack-stitching   brick repairs, crack diagnosis, crack stitching
     /federation-heritage-restoration federation/heritage restoration, tuckpointing reinstatement
     /brick-fences-boundary-walls     brick and rendered fences
     /about                           about + disclosure
   (plus /privacy, which v6 links to from the homepage and about page)

   MARKERS ARE DELIBERATE. [VERIFY: ...] and [NEEDS INPUT: ...] render on the
   page as loud unfinished-work boxes, and `node bake.js --check` fails while
   any of them remain. Nothing on this site may state a price, a council
   figure, a mortar spec, a suburb claim, a date or a credential that hasn't
   been sourced. Fill the marker or delete the claim — never guess it.

   Then run:  node bake.js          (regenerates pages + CNAME/robots/
                                     sitemap/404/favicon)
              node bake.js --check  (preflight — fails while markers remain)
============================================================================= */

window.SITE_CONFIG = {

  /* --- Core business identity ---------------------------------------- */
  business: {
    name: "Perth Brickwork",
    phone: "+61895161337",          // tel: link format, e.g. +61812345678
    phoneDisplay: "(08) 9516 1337", // human-readable
    email: "hello@perthbrickwork.com.au",
    city: "Perth",
    state: "WA",
    serviceArea: "The Perth metropolitan area",
    abn: "78 538 005 810",
    businessNumber: ""          // no separate registered business name; footer omits it while blank
  },

  /* The 30 LGAs the council fence table covers. Not yet wired into anything —
     held here for future areaServed schema, citation, and NAP work. */
  serviceAreaLGAs: [
    "City of Bayswater", "City of Belmont", "City of Canning", "City of Fremantle",
    "City of Melville", "City of Nedlands", "City of Perth", "City of South Perth",
    "City of Stirling", "City of Subiaco", "City of Vincent", "Shire of Peppermint Grove",
    "Town of Bassendean", "Town of Cambridge", "Town of Claremont", "Town of Cottesloe",
    "Town of East Fremantle", "Town of Mosman Park", "Town of Victoria Park",
    "City of Kalamunda", "City of Swan", "Shire of Mundaring",
    "City of Joondalup", "City of Wanneroo",
    "City of Armadale", "City of Gosnells", "Shire of Serpentine-Jarrahdale",
    "City of Cockburn", "City of Kwinana", "City of Rockingham"
  ],

  /* Used for canonical URLs, schema, and OG tags. No trailing slash.
     bake.js derives CNAME, robots.txt, and sitemap.xml from this. */
  domain: "https://perthbrickwork.com.au",

  /* --- Brand ----------------------------------------------------------- */
  brand: {
    color: "#8c4a2f",         // fired-clay brick
    colorDark: "#6d3823",
    colorContrast: "#ffffff",
    style: "classic",
    pattern: "none"
  },

  /* --- Tracking / integrations ----------------------------------------- */
  ga4Id: "G-GXQL7EY1YQ",
  // Form submits go straight to our own ingest endpoint now, not Formspree —
  // see rank-and-rent-backend's docs/DASHBOARD_PLAN.md Phase 2 Stage B.
  ingestUrl: "https://bnfgnglzswtrvzfqkgjh.functions.supabase.co/ingest-form",
  ingestSecret: "e5d9143183736562394e33aad46e43a3",
  turnstileSiteKey: "0x4AAAAAAEHD1tLftcrbDXIx",

  /* --- Structured data ---------------------------------------------------
     Organization ONLY, sitewide. NOT LocalBusiness: there is no premises, no
     opening hours and no service counter, and no reviews or ratings exist.
     Do not add LocalBusiness, AggregateRating or Review until a renter's real
     details are on the site and the reviews are genuinely theirs. */
  schema: {
    legalName: "Perth Brickwork",
    identifierName: "ABN",
    identifier: "78 538 005 810",
    areaServed: "Perth, Western Australia",
    founder: "Brad"
  },

  /* --- Page meta ---------------------------------------------------------- */
  pages: {
    home: {
      metaTitle: "Bricklayers Perth | Find the Right Bricklayer for Your Job",
      metaDescription: "Send your brickwork job to a Perth bricklayer who does that kind of work: repairs, fences, lintels, restoration and extensions. Free, no obligation.",
      headline: "Find a bricklayer in Perth",
      subheadline: "Repointing, tuckpointing and brick repairs. Brick and rendered fences and boundary walls. Extensions and additions.",
      ctaText: "Tell us about your job",
      /* IMAGERY NOTE — read before adding or swapping any image.
         The images on this site are ILLUSTRATIVE. They are not photographs of
         work done by Perth Brickwork or by any bricklayer it refers to, and
         nothing on the site says or implies they are. That is why they carry
         no captions and why `photos` (the "Recent Work" section) is still
         empty — that section is the one that would claim authorship, and it
         stays empty until a renter supplies real, verifiable job photos.
         Alt text describes what is depicted and nothing more. */
      image: {
        src: "images/brick-rendered-front-fence-perth.jpg",
        alt: "A rendered front fence with a face brick base and capped piers, in front of a tile-roofed character home",
        width: 1000,
        height: 609
      }
    },
    about: {
      metaTitle: "About Perth Brickwork",
      metaDescription: "Who runs Perth Brickwork, how enquiries are handled and how the business is paid. A plain description of what this site is and what it is not.",
      headline: "About Perth Brickwork"
    },
    privacy: {
      metaTitle: "Privacy Policy | Perth Brickwork",
      metaDescription: "What the enquiry form on this site collects, who it is passed to, and how to have your details removed.",
      headline: "Privacy Policy",
      lastUpdated: "14 November 2026"
    }
  },

  /* Short, honest value points shown under the hero. Every one of these is
     true from day one, before any renter is attached. */
  valueProps: [
    "Sending an enquiry costs you nothing",
    "No obligation, just get more info about what you need",
    "Perth metropolitan area"
  ],

  /* --- The enquiry form ---------------------------------------------------
     One form, used on every page that carries one. Pages override the
     preset, the size placeholder, and may add a field (see `form` blocks).
     It asks about size, access and building age rather than just name and
     number, because those are the details that decide what the job is. */
  form: {
    headline: "Tell us about your job",
    fields: [
      {
        name: "job",
        label: "What do you need?",
        type: "text",
        required: true,
        placeholder: "e.g. repointing, tuckpointing, brick fence, extension"
      },
      { name: "suburb", label: "Suburb", type: "text", required: true },
      {
        name: "size",
        label: "Roughly how big is the job?",
        type: "textarea",
        required: true,
        placeholder: "e.g. front facade of a 1920s home, mortar crumbling, about 20 square metres"
      },
      { name: "name", label: "Your name", type: "text", required: true, autocomplete: "name" },
      { name: "phone", label: "Best number to call", type: "tel", required: true, autocomplete: "tel" },
      { name: "notes", label: "Anything else we should know?", type: "textarea", required: false }
    ],
    submitText: "Send my job details",
    /* COLLECTION NOTICE - this is not just reassurance copy, so read before
       editing. The site relies on the Privacy Act small business exemption,
       and the "trading in personal information" carve-out (OAIC: disclosing
       personal information for a benefit, service or advantage) only bites
       where the individual has NOT consented. Consent can be implied, but
       OAIC requires it to be informed - the person has to understand what
       happens to their details. That means this line must say, at the point
       of collection, that the details go to a bricklayer and that the
       bricklayer pays. The previous wording named the disclosure but not the
       payment, which is the part that puts the site in the carve-out.
       This string is rendered in TWO places: inside the form (below the
       submit button, followed by the privacy link) and in the CTA band, so
       keep it readable in both. Backported from the Canberra Tiling build,
       2 September 2026. See the template's LAUNCH_PLAYBOOK.md, phase 2. */
    underButton: "Free to send, and there is no obligation. Your details go to a bricklayer who covers your part of Perth and does that type of work - the bricklayer pays for the enquiry, you do not. We never sell your details or add you to a marketing list.",
    /* Link text appended after underButton inside the form only, not in the
       CTA band. This build has no inline-markdown helper, so the anchor is
       assembled in formHtml rather than written as markdown here. */
    privacyLinkText: "How we handle your information",
    successMessage: "Thanks, your job details are through. If a bricklayer in your area can help, they will be in touch.",
    /* Two variants: the phone fallback is only offered once a real number is
       in `business.phone`. Telling someone to ring [PHONE] is worse than
       offering no fallback at all. */
    errorMessage: "That didn't send. Please try again in a moment.",
    errorMessageCall: "That didn't send. Try again, or call"
  },

  /* --- Content pages ------------------------------------------------------
     Each entry maps to one file via `page`. `blocks` is the page body — an
     ordered list of typed blocks rendered by js/main.js:

       { h2 } { h3 }            headings (a new h2 starts a new banded section)
       { p } { lead }           paragraph(s) — string or array of strings
       { ul } { ol }            lists
       { table: {columns,rows}} data table (scrolls horizontally on mobile)
       { note }                 quiet callout box
       { credit }               author / sourcing line under the H1
       { marker }               UNFINISHED-WORK box. Loud on purpose. --check
                                fails while any remain. Never quietly delete
                                one — fill it or remove the claim it guards.
       { faqs: [{q,a}] }        FAQ accordion (also feeds FAQPage schema)
       { form: {...} }          the enquiry form

     Inline markup inside any text: **bold**, *italic*, [label](url).
  -------------------------------------------------------------------------- */
  services: [
    {
      page: "tuckpointing-repointing.html",
      name: "Tuckpointing and repointing",
      shortName: "Tuckpointing",
      shortDescription: "Tuckpointing and repointing in Perth. What separates the decorative finish from ordinary mortar maintenance, and what each one costs.",
      serviceType: "Tuckpointing and mortar repointing",
      metaTitle: "Tuckpointing Perth | Brick Repointing & Cost Explained",
      metaDescription: "Tuckpointing and repointing in Perth: how each is done, when a wall needs it, how mortar mix matters, and how the cost is worked out.",
      headline: "Tuckpointing and repointing in Perth",
      subheadline: "The specialist decorative finish, and the mortar maintenance job it's often confused with. What each involves and what to check on a quote.",
      ctaText: "Tell us what your wall needs",
      image: {
        src: "images/tuckpointed-brickwork-detail.jpg",
        alt: "Close-up of tuckpointed brickwork: fine pale ribbons run along each joint of the upper courses, with untreated brickwork below",
        width: 1000,
        height: 650
      },

      blocks: [
        { credit: "Researched and written by Brad, Perth Brickwork. Sources cited inline. Last reviewed 3 October 2026." },

        {
          lead: [
            "If you have crumbling mortar, an older frontage with a fine raised ribbon of mortar along the joints, or you've just been quoted for \"repointing\" or \"brick pointing\" and want to know if that is actually what you need, this page is the place to start.",
            "Tuckpointing and repointing get used interchangeably and they are not the same job. One is decoration. The other is maintenance. They are priced differently, and knowing which one you actually have - or want - is worth sorting out before you get a quote."
          ]
        },

        { h2: "Tuckpointing and repointing are two different things" },

        { h3: "Tuckpointing" },
        {
          p: [
            "Also written tuck pointing, and the tradesperson who does it is a tuck pointer. A decorative finish, not a repair. The joint is filled with mortar coloured to match the brick, then a fine ribbon of contrasting lime putty is applied on top, creating the appearance of perfectly regular, very thin joints. It was used to make ordinary brickwork look like expensive, precisely laid brickwork.",
            "Common on Perth federation-era and inter-war housing. It is a specialist skill, closer to a trade of its own than a bricklaying task, and there are not many people in Perth who do it properly. Priced by the metre of joint rather than by wall area, and significantly more expensive than repointing.",
            "If a tuckpointed house has been repointed flat by a general bricklayer, the original finish is gone. It can be reinstated - see the [federation and heritage restoration page](federation-heritage-restoration.html) for what that involves, including which councils run heritage or character area rules that might affect the work.",
            "The single most useful thing you can do before hiring anyone for tuckpointing is ask to see a finished job and go and look at it. Done well it is almost invisible as work and the facade simply looks right. Done badly the ribbon wanders, the widths vary, and it is obvious from the footpath."
          ]
        },

        { h3: "Repointing" },
        {
          p: [
            "Raking out failed mortar from the joints and replacing it. Maintenance work. The brick is fine, the mortar between it has weathered, softened or fallen out. Priced by area.",
            "The critical detail is the mortar mix. Older Perth brickwork was laid with lime mortar, which is deliberately softer than the brick. It is the sacrificial part of the wall: it takes the movement and it weathers first, so the brick does not. Repointing it with a modern cement mortar makes the joint harder than the brick, so when the wall moves it moves against a joint that will not flex, and the brick faces spall off instead.",
            "That is the most common and most expensive mistake in this whole category, and it usually stays invisible for several years before it shows.",
            "Ask any quote what mortar mix they are using and why. On an older wall, \"standard mix\" is not an answer."
          ]
        },
        {
          image: {
            src: "images/weathered-brickwork-failed-mortar.jpg",
            alt: "Weathered brickwork where the mortar has softened and fallen back from the face of the joints",
            width: 1000,
            height: 650
          }
        },
        {
          note: "For lime mortar joints, the City of Fremantle's heritage conservation guidance gives a mix of about 1 part lime putty to 2.5 parts sand, richer (1:2 or even 1:1.5) if the sand is fine-grained - never cement. See [City of Fremantle, Technical Advice Sheet 6: Repointing lime mortar joints](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Technical-Advice-Sheet-6-Repointing-lime-mortar-joints.pdf)."
        },

        { h2: "What tuckpointing is, and where it came from" },
        {
          p: [
            "Worth a proper explanation, because it is the single most misunderstood term in this trade and it is routinely used to mean ordinary repointing.",
            "It emerged in England between the late seventeenth and early twentieth centuries, most commonly used to imitate **gauged** or **rubbed** work: expensive, precisely shaped bricks laid with joints only a few millimetres wide, which read as a crisp, almost seamless facade - and, on cheaper buildings, to disguise irregular or damaged brick. Tuckpointing reproduced that appearance using ordinary bricks and ordinary joints. The joint is filled flush with a mortar coloured to match the brick, so the joint visually disappears into the wall. A fine ribbon of contrasting material, traditionally white lime putty and fine sand or stone dust, is then pressed into a scored groove on top, cut to a precise, uniform width. The eye reads that ribbon as the joint. The result is a wall that appears to have been laid to a tolerance it was never laid to. Done well, most people never realise a wall has been tuckpointed at all - that is the point of it.",
            "The name comes from the ribbon being **tucked** into the finished surface. The tools are specific to the trade: a jointer for pressing the ribbon in, and a Frenchman for trimming it straight against a straightedge.",
            "It reached Perth with federation-era and inter-war housing and it is found across the older suburbs, most often on the street-facing facade alone, because it was decoration rather than protection and there was no reason to spend it on the sides and back."
          ]
        },
        /* TODO (Brad): no WA-specific source has been found for which decades
           tuckpointing was actually common in Perth or which suburbs it survives
           in today - don't claim more specificity than "federation-era and
           inter-war" above until one exists. */
        {
          note: "The origin, technique and tools above follow [The Society for the Protection of Ancient Buildings (SPAB), Tuck pointing](https://www.spab.org.uk/advice/tuck-pointing)."
        },

        { h3: "Why so few people do it" },
        {
          p: [
            "It is closer to a separate trade than to a bricklaying task. The colour matching is the hard part before any of the handwork starts - the stopping mortar has to disappear against the brick, and getting that right on weathered century-old brick is a mixing and testing exercise, not a product you buy. Then the ribbon has to be laid dead straight and dead consistent over a whole facade, by hand, for days.",
            "There is no volume in it, so the skill has not been widely passed on. That is why a general bricklayer quoting cheerfully on tuckpointing without ever having done it is a genuine risk rather than a theoretical one, and why the advice on this page is always the same: go and look at a finished job before you commit."
          ]
        },

        { h2: "How tuckpointing is done" },
        {
          p: "Knowing the steps is the quickest way to tell a tuckpointer from a bricklayer who has said yes to a tuckpointing job. The ribbon is the part everyone sees, but most of the skill is in the stages before it. Where the finish came from is covered in the section above."
        },
        {
          ol: [
            "**Raking out.** The old mortar comes out of every joint being treated, bed joints and perpends, the same as for repointing. On a tuckpointed facade the existing ribbon and the stopping under it come out together.",
            "**Colouring the brick.** On older work the brickwork was often given a colourwash first, so that the face reads as one even tone and the joints have something consistent to disappear into.",
            "**Stopping.** The joints are filled flush with a lime mortar coloured to match the brick, traditionally with the sand and with natural pigments such as Venetian red or vegetable black. This is the colour-matching stage, and on a weathered facade it takes testing on the wall, not a product off the shelf.",
            "**Cutting the groove.** While the stopping is still workable, a fine groove is run along the centre of each joint to receive the ribbon.",
            "**Laying the ribbon.** A ribbon of lime putty mixed with very fine sand or stone dust is pressed into the groove with a jointer. It is usually white or near-white, though black, red and brown ribbons were also used.",
            "**Trimming.** Each ribbon is cut to a dead-straight, even width with a Frenchman run against a straightedge. This is the stage that shows from the footpath if it is done badly.",
            "**Protecting the work.** The lime has to be kept from drying out and protected from the weather until it has hardened. On an exposed Perth frontage in summer that means shade and regular dampening, not just leaving it to set."
          ]
        },

        { h3: "Variations you may be quoted for" },
        {
          p: [
            "**Bastard tuckpointing.** The raised ribbon is formed from the same mortar as the joint rather than from a separate lime putty, so there is no contrasting colour and the ribbon is more fragile. It is a different finish. If your facade has a true contrasting ribbon, a quote for bastard tuckpointing is not like for like.",
            "**Raised ribbon pointing.** A related raised finish along the joints. The City of Fremantle records it surviving on local limestone walls, so on a limestone house it may be the original finish to match rather than tuckpointing."
          ]
        },

        { h3: "Patching tuckpointing that is only failing in places" },
        {
          p: [
            "If most of a tuckpointed facade is sound and only some joints have failed, conservation guidance is to repair the stopping in those joints and leave the ribbon off, so the repair does not stand out against the original ribbon around it.",
            "What should not happen is a new ribbon run over old stopping. The new putty will not bond properly to the old mortar and comes away. If a quote proposes re-ribboning a facade without renewing the stopping underneath, ask how the new ribbon will stay on."
          ]
        },
        {
          note: "The tuckpointing method, materials, tools and patching advice above follow [The Society for the Protection of Ancient Buildings (SPAB), Tuck pointing](https://www.spab.org.uk/advice/tuck-pointing), which is written for historic British brickwork. The same finish survives locally: [City of Fremantle, Technical Advice Sheet 6](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Technical-Advice-Sheet-6-Repointing-lime-mortar-joints.pdf) records 1890s tuckpointing and raised ribbon pointing on Fremantle walls."
        },

        { h2: "Does your wall actually need repointing?" },
        {
          p: [
            "Often less of it than you have been quoted for. Mortar is meant to weather, and some loss from the face of the joints is the wall working as designed rather than a fault.",
            "For older lime-mortar walls, the City of Fremantle's heritage guidance gives a clear threshold: repoint when the mortar has worn back further than the joint is wide, which is about 10mm in brickwork, or when a joint has cracked and is letting water in. Minor losses short of that are best left alone. Soft mortar on its own is not a reason to repoint either. Lime mortar is supposed to be soft.",
            "Mortar rarely fails evenly across a wall. The base of the wall, where rising damp and salt attack the joints, and the most weather-exposed elevation usually go first. Localised repointing of the joints that have actually failed is usually all that is needed, and repointing sound joints is not harmless: every rake-out risks chipping the brick edges, however carefully it is done.",
            "There is one case where a full repoint is the right call even if the joints look intact: an old lime-mortar wall that has been repointed in cement. That cement is trapping moisture and salt in the brick, and taking it out is the repair.",
            "If the damage is to the brick itself, such as cracked, spalled or crumbling faces, that is a [brick repairs](brick-repairs-crack-stitching.html) job rather than repointing, and a wall that needs both is covered under [brick restoration](brick-restoration-perth.html).",
            "One more thing to check before you agree to anything: tuckpointing and other decorative finishes were usually used on the street-facing front only, with plain joints on the sides and back. A repoint should follow the pattern the house was built with rather than \"upgrade\" the side walls."
          ]
        },
        {
          note: "The repointing threshold, the advice to leave minor losses alone, and the front-only pattern of decorative pointing are from [City of Fremantle, Technical Advice Sheet 6: Repointing lime mortar joints](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Technical-Advice-Sheet-6-Repointing-lime-mortar-joints.pdf). The points on soft mortar and on localised repointing are from [SPAB, Repointing](https://www.spab.org.uk/advice/repointing). Both are written for older lime-mortar walls. Modern cement-mortar brickwork is a different case."
        },

        { h2: "What mortar actually is, and why it is designed to fail first" },
        {
          p: [
            "Almost everything on this page follows from one idea, so it is worth understanding properly: **in a well built wall, the mortar is meant to be the weakest part.** It is the sacrificial component. It takes the movement, it takes the moisture, and it wears out first so that the brick does not. A mortar joint is cheap and replaceable. A brick face, once it has spalled off, is not.",
            "That is the whole logic of repointing. You are replacing a consumable. If you understand that, you can tell a good quote from a bad one without knowing anything else about bricklaying."
          ]
        },

        { h3: "What is in it" },
        {
          p: [
            "Mortar is a binder, sand, and water. The sand is the bulk of it and does most of the structural work by packing together; the binder glues it. Sand grading matters more than people expect - a well graded sand with a mix of particle sizes packs tighter and shrinks less than a uniform fine sand, which is why bricklayers are particular about where their sand comes from.",
            "The binder is where the eras differ. Older Perth brickwork used **lime** - usually slaked lime, sometimes as a putty, sometimes as a hydrated powder. Modern brickwork uses **Portland cement**, often with lime added to improve workability, giving the cement-lime-sand mixes you will hear quoted as ratios.",
            "Water is not an ingredient you can be casual about. It is there to trigger the chemistry and to make the mix placeable, and adding extra on site to make it easier to work reduces the final strength. That applies to mortar and it applies with more consequence to the concrete in a footing."
          ]
        },

        { h3: "How lime mortar works, and why it matters on an old wall" },
        {
          p: [
            "Lime mortar does not set the way cement does. It cures by **carbonation** - it slowly reabsorbs carbon dioxide from the air and converts back toward the calcium carbonate it was burnt from. In effect it is turning back into soft limestone, and it does this over months and years rather than hours.",
            "Two properties come out of that, and both are the reason old walls behave the way they do.",
            "**It is soft and it moves.** A lime joint flexes with the wall. Buildings move constantly - thermal expansion through a Perth summer, seasonal soil movement, vibration. A lime joint absorbs that movement in tiny distributed cracks across the whole wall rather than concentrating it into one big crack. Some of those micro-cracks even reseal themselves as free lime redeposits, which is why lime mortar is described as self-healing.",
            "**It is vapour permeable.** Moisture that gets into a solid masonry wall has to get back out, and in a lime-mortar wall it leaves through the joints. The joint is the wall's breathing route. Any salt carried in that moisture crystallises in the joint, where it does no harm, instead of in the brick.",
            "Now replace those joints with hard, dense, cement mortar. The wall still moves, but the joint will not, so the movement goes through the brick instead. The wall still needs to breathe, but the joint is now less permeable than the brick, so moisture and salt exit through the brick face instead. The face blows off. This is the single most common way good Perth brickwork gets permanently damaged, and it is almost always done with good intentions by someone who thought harder meant better.",
            "The failure is slow. It typically does not show for several years, which is long enough that nobody connects it back to the repointing job that caused it."
          ]
        },
        {
          note: "This mechanism (permeable lime mortar drawing moisture and salt out through the joint, versus impermeable cement mortar forcing it out through the brick or stone instead) is set out for local conditions in [City of Fremantle, Technical Advice Sheet 4: Limestone walls need lime mortars](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Heritage-Building-Conservation-Technical-Advice-Sheet-4-Limestone-walls-need-lime-mortars.pdf), which also notes that strength is rarely the limiting factor in repointing - permeability, elasticity and compatible thermal movement matter more."
        },

        { h3: "The hardness rule" },
        {
          p: [
            "One sentence to take to a quote: **the mortar should always be softer than the brick it sits between.** Not equal to it, and never harder than it.",
            "The corollary is that mortar specification is not a matter of taste or of what is in the ute. It follows from the brick, the age of the wall, and what the existing mortar is. A bricklayer who can explain why they have chosen a mix is a bricklayer who has thought about your wall. \"Standard mix\" on a hundred-year-old facade is not an answer, and it is a reasonable point at which to get another quote."
          ]
        },

        { h2: "Brick repointing in Perth: how it is done" },
        {
          p: [
            "Worth knowing in outline, because most repointing disputes are about how much of this was skipped. The figures below are conservation-trade specifications for older lime-mortar walls - the houses this page is mainly written for. Modern cement-mortar brickwork follows a different specification, governed by AS 3700 and the mortar manufacturer's technical data, so on a modern wall ask which of those your bricklayer is working to.",
            "**Raking out.** The failed mortar is cut out of the joint to a depth that lets the new mortar key in and behave as a joint rather than as a skim. For lime mortar joints, conservation guidance puts this at a minimum of 25mm, more where the mortar has eroded deeply. Doing this with an angle grinder is fast and is how a lot of joints get widened, chipped and irreversibly damaged, particularly on soft old brick where the grinder cuts the brick more readily than it cuts the joint. Hand raking, or careful mechanical raking followed by hand finishing, is slower and is what the job needs on anything old.",
            "**Cleaning and dampening.** Dust is removed and the joint is dampened so the surrounding brickwork does not suck the water straight out of the fresh mortar before it can cure. Skipping this is a common cause of a repoint that looks fine and crumbles inside two years.",
            "**Filling.** New mortar is pressed into the joint in layers on a deep rake-out rather than in one go, and compacted. For a deeply eroded lime mortar joint that means layers of roughly 15-20mm with about three days between each to let the previous layer stiffen - filling the whole depth in one go causes shrinkage cracking. Compaction is what makes the joint weather-resistant. A loosely filled joint fails from the outside in.",
            "**Finishing the profile.** The joint is tooled to a profile once it has firmed to the right point. Too early and it slumps; too late and it will not compact.",
            "**Curing.** On a hot dry Perth day fresh mortar wants to dry rather than cure, and drying is not curing. Lime mortar only hardens in the presence of liquid water, and conservation guidance for lime repointing specifies a 28-day curing regime of alternating weeks of wetting and protected drying, kept above 60% relative humidity throughout - not just a few days of light dampening. Cement mortar hardens faster and needs a shorter cure, but still wants protection from direct sun and wind while it does."
          ]
        },
        {
          note: "The rake-out depth and curing regime above are for lime mortar and follow [City of Fremantle, Technical Advice Sheet 6: Repointing lime mortar joints](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Technical-Advice-Sheet-6-Repointing-lime-mortar-joints.pdf) - written for Fremantle's older lime-mortar brick and limestone walls, not for modern cement-mortar brickwork."
        },
        /* TODO (Brad): rake-out depth and curing for modern cement-mortar
           brickwork are still unsourced (AS 3700 is paywalled; a mortar
           manufacturer's technical data sheet would do). The two sentences
           above used to say so in reader copy; moved here 3 Oct 2026. */

        { h3: "Joint profiles, and which ones suit Perth" },
        {
          p: [
            "The profile is the shape the finished joint is tooled to. It is partly a look and substantially a weathering decision, because the profile determines whether water runs off the joint or sits on it.",
            "**Bucket handle**, also called concave - pressed with a rounded tool. The most common modern profile. Compacts well, sheds water, and is forgiving of slightly irregular brick.",
            "**Weathered** or struck - angled so the top of the joint is recessed and the bottom is proud, throwing water clear of the joint below. The best performer in driving rain and a sensible choice on an exposed Perth frontage.",
            "**Flush** - finished level with the brick face. Common on older work and the usual starting point under a tuckpointed finish.",
            "**Raked** - deliberately recessed for a strong shadow line. Popular on contemporary work and the weakest weathering profile, because the recess forms a ledge that holds water. It belongs on sheltered elevations rather than on a weather-facing wall.",
            "Matching the existing profile matters on a repair. A patch tooled to a different profile reads as a patch from the footpath forever, even when the mortar colour is a good match."
          ]
        },

        { h2: "How much does tuckpointing cost in Perth?" },
        {
          p: [
            "Not a price list, and deliberately so. Tuckpointing is priced by metre of joint, repointing per square metre (the [brickwork cost guide](brickwork-cost-guide.html) explains how each unit is worked out), and neither number means anything without real Perth quotes behind them - logged by suburb, job type and date, not lifted from a competitor site or a national average. Until that exists, a made-up range would cost you more than it would save you: a false anchor is worse than no anchor.",
            "What follows instead is what actually moves the number, so you can read any quote you get and know whether it makes sense."
          ]
        },

        { h3: "What moves the price" },
        {
          p: [
            "**Access and scaffolding.** A single-storey front facade you can reach from a trestle is a different job to a two-storey return elevation. Scaffold is frequently quoted separately and is frequently the largest single line.",
            "**How hard the existing mortar is to remove.** A previous cement repoint is the worst case, because it has to come out without damaging brick that is softer than the mortar holding it.",
            "**Joint length versus wall area.** Tuckpointing is priced by joint metre. A wall with smaller bricks has more joint per square metre and therefore costs more to tuckpoint at the same area."
          ]
        },

        { h3: "What is usually excluded" },
        {
          ul: [
            "Scaffolding",
            "Painting or sealing afterwards",
            "Making good render or paint disturbed at the edges of the work"
          ]
        },

        { h3: "Comparing quotes" },
        { p: "Three quotes only compare if they describe the same job, and on repointing they usually do not." },
        {
          ol: [
            "**Rake-out depth.** Ask for it in millimetres. Skim repointing over the top looks fine for about two years.",
            "**Mortar mix, and the reasoning behind it.** On an older wall this is the difference between maintenance and damage.",
            "**Whether scaffold is in or out.**",
            "**Area or joint length measured, not estimated.** Two quotes based on different measurements are not comparable at all.",
            "**Whole wall or failed joints only.** One quote may cover every joint on the elevation and another only the ones that have actually failed. That is often the biggest difference between two totals.",
            "Only then, the totals."
          ]
        },

        { h2: "What to ask before you accept a quote" },
        {
          ol: [
            "**What mortar mix are you using, and why that one?** The answer should reference the existing mortar and the age of the building.",
            "**Have you done tuckpointing before, and can I go and look at it?** If the job is tuckpointing. Most bricklayers have not, and the ones who have will be glad to send you to a job.",
            "**Are you raking out to a proper depth or skimming over the top?** Ask for the depth in millimetres.",
            "**Which joints actually need doing?** Ask them to show you. Sound joints are better left alone.",
            "**If you are re-doing the ribbon, are you renewing the stopping underneath it too?** A new ribbon on old stopping does not bond.",
            "**Is scaffolding in the price?**"
          ]
        },

        { h2: "Frequently asked questions" },
        {
          faqs: [
            {
              q: "Is tuckpointing the same as repointing?",
              a: "No. Repointing replaces failed mortar and is maintenance. Tuckpointing is a decorative finish applied over the joint, priced by joint length rather than wall area, and it is a specialist skill that most bricklayers do not have."
            },
            {
              q: "How much does tuckpointing cost in Perth?",
              a: "Every job is different - the state of the existing mortar, access and any scaffold needed move the cost more than the size of the house does, so there is no single figure worth quoting here. Send through what you need done via [the enquiry form](#enquiry), by phone on (08) 9516 1337, or by emailing hello@perthbrickwork.com.au, and it goes to a bricklayer who does that work, who can give you a proper indication once they know the job."
            },
            {
              q: "How do I know if my house is tuckpointed or just repointed?",
              a: "Look closely at a joint on the front facade in good light. Tuckpointing has a fine raised ribbon of contrasting colour, usually white or near-white, sitting on top of a joint coloured to match the brick, and the ribbon is a consistent width. Ordinary pointing is a single mortar colour, tooled to a profile, with no ribbon. If the front has been repointed over, look in sheltered spots - under the eaves, behind downpipes and meter boxes - where original pointing often survives."
            },
            {
              q: "Does my whole wall need repointing?",
              a: "Usually not. On an older lime-mortar wall the guidance is to repoint joints where the mortar has worn back further than the joint is wide (about 10mm in brickwork) or has cracked and is letting water in, and to leave minor wear alone. Mortar rarely fails evenly, so localised repointing is normally enough. The exception is an old wall that has been repointed in cement, where taking the cement out is the repair."
            },
            {
              q: "Can damaged tuckpointing be patched?",
              a: "Yes. Where only some joints have failed, the usual conservation approach is to renew the brick-coloured stopping in those joints and leave the ribbon off, so the repair does not stand out. A new ribbon should not be laid over old stopping, because it will not bond to it and comes away."
            },
            {
              q: "Can I use cement mortar on an old brick wall?",
              a: "You should not. Cement mortar is harder and less permeable than old brick, so the wall's movement and moisture are both forced through the brick face rather than through the joint. The damage takes a few years to appear and is not reversible. The mortar should always be softer than the brick."
            },
            {
              q: "How long should repointing last?",
              a: "There is no fixed number, and heritage conservation guidance from [the SPAB](https://www.spab.org.uk/advice/repointing), the UK's Society for the Protection of Ancient Buildings, deliberately avoids giving one - good repointing is judged on condition, not a calendar. The trigger for redoing it is mortar that has weathered back to a depth equal to the joint width, or gone loose, not a fixed age. What actually decides how long a repoint lasts is exposure - a sheltered wall outlasts one facing driving rain or salt spray by a wide margin - and workmanship: correct mortar mix, a proper rake-out depth and real curing are what get you decades rather than a few years. Skimped work on any of those three is the usual reason a repoint fails early."
            },
            {
              q: "How often does a brick house need tuckpointing?",
              a: "Not on a schedule. As with repointing, the trigger is condition: tuckpointing is redone when the joints under it have failed or the ribbon has weathered away, not after a set number of years, and how fast that happens depends mostly on exposure and on how well the original work was done. The answer above sets out what to look for."
            },
            {
              q: "What time of year is best for repointing?",
              a: "With lime mortar, any time it can be kept from drying out too fast and protected from the weather until it has hardened. On an exposed Perth wall in summer that means shade and regular dampening, so if the work is booked for the hot months, ask how it will be protected while it sets."
            },
            {
              q: "Can I tuckpoint my own wall?",
              a: "It is not a beginner's job. The stopping mortar has to be colour-matched to weathered brick, and the ribbon laid dead straight and consistent by hand across a whole facade, which is why tuckpointing is closer to a separate trade than to everyday bricklaying - see [why so few people do it](federation-heritage-restoration.html). A mistake on a street-facing facade is there for everyone to see."
            }
          ]
        },
        {
          form: {
            headline: "Tell us what your wall needs",
            preset: "Tuckpointing or repointing",
            placeholders: {
              size: "e.g. front facade of a 1920s home, mortar crumbling, about 20 square metres"
            },
            extraFields: [
              {
                name: "buildingAge",
                label: "Roughly how old is the building?",
                type: "select",
                required: false,
                after: "size",
                options: ["Pre-1940", "1940-1980", "Post-1980", "Not sure"]
              }
            ]
          }
        },

        { h2: "Related" },
        {
          ul: [
            "[Brick repairs and crack stitching in Perth](brick-repairs-crack-stitching.html)",
            "[Federation and heritage brick restoration in Perth](federation-heritage-restoration.html)",
            "[Brick and rendered fences in Perth](brick-fences-boundary-walls.html)",
            "[Brick restoration in Perth](brick-restoration-perth.html)",
            "[About Perth Brickwork](about.html)"
          ]
        }
        /* TODO (Brad): staying with the illustrative images on this page for now
           rather than sourcing real photographs. They carry no captions and make
           no claim of authorship, consistent with the imagery policy. Real shots
           (tuckpointed facade, failed mortar joint) remain the cheapest available
           credibility upgrade if this is revisited. Decision recorded 28 July
           2026, carried over unchanged when this page was split out of
           brick-repairs-repointing-tuckpointing.html on 28 August 2026. */
      ]
    },

    {
      page: "brick-repairs-crack-stitching.html",
      name: "Brick repairs and crack stitching",
      shortName: "Repairs",
      shortDescription: "Brick repairs, crack stitching and crack diagnosis. What's maintenance, what's a repair, and what needs an engineer first.",
      serviceType: "Brick repair and crack stitching",
      metaTitle: "Brick Repairs & Crack Stitching Perth | Wall Crack Repairs",
      metaDescription: "Crack stitching and brick wall repairs in Perth. How to read a wall crack, when it needs an engineer, and what salt damage and fretting do to brick.",
      headline: "Brick repairs and crack stitching in Perth",
      subheadline: "Cracked, spalled or fretting brickwork. How to tell maintenance from a structural problem, and how a stitched repair actually works.",
      ctaText: "Tell us what your wall is doing",
      image: {
        src: "images/brick-wall-vertical-crack-through-bricks.jpg",
        alt: "A low brick garden wall in Perth's northern suburbs, photographed August 2026, with a near-vertical crack running through several courses of brick rather than along the mortar joints",
        width: 1000,
        height: 750
      },

      blocks: [
        { credit: "Researched and written by Brad, Perth Brickwork. Sources cited inline. Last reviewed 5 October 2026." },

        {
          lead: [
            "A cracked wall, a brick face that is crumbling rather than sound, or a section of brickwork that needs cutting out and replacing - this page is the place to start, and the first job is working out which of those you actually have.",
            "Some of what gets called a \"crack in the wall\" is cosmetic. Some of it is a structural problem wearing a cosmetic-looking crack. Telling the two apart before you pay for a repair is what stops you paying to fix the same wall twice."
          ]
        },

        { h2: "Brick wall repairs" },
        { p: "Brick repairs in Perth usually come down to three jobs: replacing damaged or spalled bricks, stitching a crack, or rebuilding a section of wall that has moved too far to save. Which one a damaged brick wall needs depends on why it was damaged, which is the next section. A repair that only fills the crack, without dealing with the cause, is one that may need doing twice." },
        {
          image: {
            src: "images/spalled-capping-brick-on-garden-wall.jpg",
            alt: "Close-up of the capping course of a low brick wall where the face of one brick has spalled away, leaving a rough crumbling hollow, with fragments of brick and mortar lying on the bricks alongside",
            width: 1000,
            height: 650
          }
        },

        { h3: "Can damaged bricks be repaired?" },
        { p: "Usually by replacing them. The mortar around a spalled or fretting brick is raked out, the brick is cut out without disturbing its neighbours, and a matching brick is bedded and pointed in its place. Whether a match is possible is covered in the questions further down. Replacing a brick without stopping the water or salt that damaged it means the new one goes the same way, which is why the next section comes first." },

        { h2: "How to tell maintenance from a structural problem" },
        { p: "Not a substitute for having someone look at it, but it tells you how worried to be." },
        { p: "**Probably maintenance:**" },
        {
          ul: [
            "Mortar you can scratch out with a key or screwdriver, evenly across a wall",
            "Sandy, crumbling joints, worst on the weather-facing side",
            "Fine hairline cracking that follows the mortar joints and does not continue across bricks",
            "White powdery deposit on the brick face. This is efflorescence, cosmetic in itself, though it points to a moisture source worth finding"
          ]
        },
        { p: "**Get it looked at properly:**" },
        {
          ul: [
            "A crack running through bricks rather than around them",
            "A crack wider at one end than the other, particularly wider at the top",
            "Stepped cracking following the joints diagonally across a wall",
            "Any crack wider than about 1mm at its widest point, which is past very slight on the scale below",
            "A wall bowing, leaning, or separating from the structure next to it",
            "Cracking that has visibly changed in the last few months"
          ]
        },
        {
          p: [
            "The second list is a movement problem. The cause is under the wall: footings, soil movement, drainage or tree roots. Repointing a moving wall achieves nothing. The crack comes back and you have paid twice.",
            "An engineer diagnoses movement. A bricklayer repairs what the engineer identifies. Doing it in the other order is the most expensive mistake available in this category."
          ]
        },
        { p: "One crack that looks structural often is not: a **horizontal** crack along the head of a window or door, running past both ends of the opening, often with rust staining bleeding from the joint. That is usually a rusting steel lintel lifting the brickwork rather than movement under the wall. See [lintel replacement in Perth](lintel-repair-replacement.html) for how to tell the two apart." },
        { h3: "How wide is too wide" },
        {
          p: [
            "Measure a crack at its widest point. WA's building regulator judges cracking in walls on the scale from Australian Standard AS 2870, which grades damage mainly by crack width:"
          ]
        },
        {
          table: {
            columns: ["Crack width", "Category", "What it typically means"],
            rows: [
              ["Under 0.1mm", "0 - Negligible", "Hairline cracks"],
              ["Under 1mm", "1 - Very slight", "Fine cracks that do not need repair"],
              ["Under 5mm", "2 - Slight", "Noticeable but easily filled. Doors and windows may stick slightly"],
              ["5mm to 15mm, or several cracks of 3mm or more in one area", "3 - Moderate", "Repairable, but some of the wall may need replacing. Doors and windows stick, weather tightness is often affected"],
              ["15mm to 25mm, depending on the number of cracks", "4 - Severe", "Breaking out and replacing sections of wall, especially over doors and windows. Walls lean or bulge noticeably"]
            ]
          }
        },
        {
          p: "Width isn't everything: the same guide says where the crack is and what the wall does count too, and a crack that is still growing matters more than its width today. For new building work, the guide treats Category 3 or worse as needing investigation and stabilisation, and Category 2 cracks as something to monitor for 12 months."
        },
        {
          note: "Damage categories are from Table 3.02 of the [Guide to Standards and Tolerances 2019 (WA)](https://wa.gov.au/system/files/2024-11/guide_to_standards_and_tolerances_2019_wa_17521.pdf), published by the WA building regulator, which reproduces AS 2870 Table C1. The guide is written for judging defects in new building work, so treat the categories as a way to describe a crack rather than a verdict on an old wall."
        },
        /* TODO (Brad): real photographs of these four Perth crack types would be
           a genuine upgrade over the drawn diagram below - but never swap in a
           stock or generated photo instead. The point of this section is telling
           one crack apart from another, and an image that only approximates a
           real failure would mislead someone deciding whether to call an engineer.
           Only replace with real, verified photos of actual Perth brickwork. */
        {
          image: {
            src: "images/crack-types-diagram.svg",
            alt: "Four labelled diagrams of brickwork, each showing a different crack pattern. One: a fine hairline crack running only along the mortar joints without crossing any brick, marked usually maintenance. Two: a crack stepping diagonally up the wall along the joints, marked get it looked at. Three: a near-vertical crack cutting straight through the brick faces, marked get it looked at. Four: a crack that is widest at the top and tapers to nothing at the bottom, marked get it looked at.",
            width: 1000,
            height: 780,
            mobile: { src: "images/crack-types-diagram-mobile.svg", width: 480, height: 1658 }
          }
        },

        { h2: "The other things that go wrong with Perth brickwork" },
        { p: "Cracking and failed mortar are the two that get called in. These are the ones people live with for years without knowing what they are looking at, and several of them are specific to this city." },

        { h3: "Salt attack: salt damage in Perth brickwork" },
        {
          p: [
            "A common Perth masonry problem, and a different one from what you will read in guides written for colder climates, which blame spalling on freeze-thaw. The City of Fremantle's heritage guidance names salt as the cause of the fretting, where the face of the brick crumbles and flakes away, commonly seen in old local walls.",
            "Soluble salts dissolve in moisture inside the wall and travel with it toward the drying face. At the surface the water evaporates and the salt crystallises. Crystal growth exerts real pressure inside the pores of the brick, and it repeats every wetting and drying cycle. Eventually the face fails and sheets off.",
            "Perth supplies the salt from several directions. Coastal and near-coastal suburbs get airborne salt off the ocean. Garden bore water is another source: WA Government monitoring of the Gnangara and Jandakot groundwater systems has recorded saltwater intrusion near the coast and the Swan River, making some bores more saline as groundwater levels fall. Reticulation that sprays a wall directly, rather than the garden, adds both the moisture and the salt a wall needs to fail - the practical tell is damage concentrated in a band at sprinkler height, worst on the side the reticulation runs.",
            "The fix is the moisture source and the salt path, not the brick. Replacing spalled bricks while leaving the reticulation spraying on them buys you a few years at most."
          ]
        },
        /* TODO (Brad): no source measures how often reticulation is the cause of
           Perth brick spalling versus coastal exposure or rising groundwater, so
           the page names sources without ranking them. Keep it that way. */
        {
          note: "The crystallisation mechanism, salt as the cause of fretting and crumbling, and the advice to keep garden beds at least 300mm from walls and limit reticulation to drippers so it doesn't wet them, follow [City of Fremantle, Technical Advice Sheet 5: Dealing with dampness in old walls](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Technical-Advice-Sheet-5-Dealing-with-dampness-in-old-walls.pdf). Bore water salinity near the coast and the Swan River is documented by the [WA Department of Water and Environmental Regulation](https://www.wa.gov.au/service/natural-resources/water-resources/rebalancing-our-groundwater), which states that \"lower groundwater recharge has caused saline water to move inland, making bores more saline.\""
        },

        { h3: "Brickwork fretting" },
        {
          p: [
            "Fretting is the gradual crumbling and granular loss of the brick face, rather than the face blowing off in one sheet the way spalling does. It comes from the same cause as spalling, repeated salt crystallisation, acting more slowly and less dramatically.",
            "A fretting brick face has a soft, sandy, eroded texture that rubs off under a thumb, sometimes leaving the mortar joints standing slightly proud of the brick around them because the brick has worn back faster than the joint. The fix is the same as for spalling: find and remove whatever moisture and salt source is feeding it, then replace the affected bricks rather than patching or sealing the surface over."
          ]
        },

        { h3: "Efflorescence" },
        {
          p: [
            "The white powdery bloom on a brick face. Cosmetic in itself and frequently confused with salt attack, though the two are related - same salts, same moisture, different outcome.",
            "**Primary efflorescence**, which the brick industry calls new building bloom, appears on brickwork less than a year old as the wall dries out after construction. It is normal, it comes mostly from salts in the mortar and materials, and it usually weathers off, or brushes off dry. Do not let anyone sell you a repair for it on a new wall.",
            "**Secondary efflorescence** appears on established brickwork and means water is getting in and moving through the wall. That is the one that matters. It is not the problem, it is the receipt - something is wetting the wall repeatedly. A failed damp course, a leaking gutter or downpipe, a garden bed built up against the wall, reticulation, or a paved area draining back toward the house.",
            "Do not seal it, and do not paint over it. A sealer traps the moisture behind the face and converts an efflorescence problem into a spalling problem. Find the water first."
          ]
        },
        {
          note: "New building bloom and its usual weathering off are from the Brick Industry Association's [Technical Note 23A: Efflorescence](https://www.gobrick.com/media/file/23a-tn23a.pdf), which also advises against coatings as the sole treatment. That efflorescence is non-structural but its cause must be investigated, including flashings and the damp proof course, is from section 3.20 of the [Guide to Standards and Tolerances 2019 (WA)](https://wa.gov.au/system/files/2024-11/guide_to_standards_and_tolerances_2019_wa_17521.pdf). The warning against sealing old walls follows the City of Fremantle's Technical Advice Sheet 5, cited above."
        },

        { h3: "Rising damp and salt damp" },
        { p: "Moisture drawn up from the ground through the base of a wall by capillary action, carrying dissolved salts with it. The signature is a tide-line of damp, staining or deterioration in the lower courses, roughly level, that does not go away in summer. Damp proof courses were not generally used until late in the nineteenth century, and many early ones, such as roofing slates laid in mortar or a tar and sand mix, have not proved fully effective. A working one can still be bridged by a raised garden bed or new paving: the City of Fremantle's guidance is to keep ground levels at least 200mm below the damp proof course. This is a specialist diagnosis rather than a bricklaying one, and repointing over it achieves nothing." },

        { h3: "Cement render over old brick" },
        { p: "The same mistake as cement repointing, applied to the whole wall at once. A hard impermeable render on a solid brick wall that needs to breathe traps moisture behind it. The render then lets go, and the brickwork underneath is usually worse than it was before. The City of Fremantle's guidance for old walls is to remove previous cement renders and pointing so the wall can dry out, expecting a rush of salt to the surface as it does. This is why the answer to \"can I just render over it\" is generally no." },
        {
          note: "Damp proof course history, the 200mm ground clearance and the advice to remove cement renders and pointing from old walls are from the City of Fremantle's [Technical Advice Sheet 5: Dealing with dampness in old walls](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Technical-Advice-Sheet-5-Dealing-with-dampness-in-old-walls.pdf), written for older brick and limestone walls."
        },

        { h3: "Previous bad repairs" },
        { p: "Very common on Perth character housing, because these houses have had eighty years of well-meaning owners. A hard cement repoint over lime, a patch in the wrong colour or profile, brick faces ground flat to tidy them up, silicone sealer applied to a damp wall, or a tuckpointed facade repointed flat by someone who did not recognise what it was. Undoing bad work is frequently more expensive than the original job would have been, and it is worth knowing that before you get a quote that seems high." },

        { h2: "Crack stitching in Perth: repairing a crack without rebuilding the wall" },
        {
          p: [
            "Crack stitching is a repair method for a wall where the cause of movement has already been dealt with, or was never structural to begin with. It strengthens the masonry across an existing crack without cutting out and rebuilding the affected section.",
            "A series of high-tensile stainless steel bars is bonded into slots cut along the mortar bed joints on both sides of the crack, tying the two halves of the wall back together in tension. The slots are repointed over once the bars are grouted in, so a stitched repair does not read as a repair from the footpath.",
            "It is not a substitute for diagnosis. Stitching a crack that is still actively opening just stitches a wall that is still moving - the cause has to be dealt with first, in the same order as any other movement crack: engineer diagnoses, bricklayer repairs what the engineer identifies. Once the movement has stopped, stitching is often a cheaper and less disruptive alternative to cutting out and rebuilding a whole section of brickwork."
          ]
        },
        {
          note: "Method summarised from [Helifix Australia, Crack Stitching](https://www.helifix.com.au/applications/crack-stitching/): stainless steel helical bars bonded into slots cut into the mortar bed joints with a cementitious grout, extending a minimum of 500mm either side of the crack, at a vertical spacing of roughly every 2-6 brick courses depending on the wall and the extent of the damage. One manufacturer's system, described here for how the method works in general - bar spacing, slot depth and product brand vary by supplier and by wall type, and are a job for whoever quotes the repair to specify."
        },

        { h2: "Why Perth is a double brick city" },
        {
          p: [
            "Worth understanding because it changes what a repair job is. In most of Australia the standard house is brick veneer: a timber or steel frame carrying the structure, with a single skin of brick hung on the outside as a weather shell. Perth is the outlier. The Perth standard is **double brick** - two full leaves of brickwork with a cavity between them, tied together, where the brickwork is the structure rather than a cladding. It is not a small majority: WA new-dwelling construction was 76% double brick in 2018 (down from 80% in 1997), against a small fraction in every other state.",
            "A 2021 industry cost-benefit study (UDIA WA, with EY) attributes the preference to several compounding factors: the high thermal mass of masonry suiting Perth's hot, dry climate with large day-night temperature swings; good fire resistance and sound insulation; bricks not harbouring vermin, which matters for termite pressure; and an established local supply chain and workforce built around double brick, which keeps it efficient here in a way it would not be in a market without that base. The same study notes real costs to the method too (reduced internal floor space, heavier footing requirements on soft sites, and longer build times), which is why some newer developments are shifting toward framed construction, even though double brick still dominates.",
            "The practical consequence for you is this. On a double brick wall, the brickwork is holding the house up. That is why movement cracking is taken more seriously here than it would be on a veneer wall, where a crack is a cladding problem. It is also why the cavity matters: it is a deliberate drainage and ventilation gap, and if it gets bridged (by mortar dropped during construction, by a later alteration, or by a garden bed built up over the weep holes), moisture crosses from the outer leaf to the inner one and you get damp on the inside of an external wall.",
            "The **weep holes** along the bottom course are not a defect and should not be filled, rendered over or sealed. They are the cavity's drainage. Blocking them is another common well-intentioned way to create a damp problem."
          ]
        },
        {
          note: "Figures and reasons above: [UDIA WA, Modern Methods of Housing Construction – Perth](https://www.udiawa.com.au/wp-content/uploads/2021/01/FINAL-UDIA-Report-Modern-Methods-of-Construction.pdf) (2021), commissioned from EY, citing Australian Construction Insights (2018) and ABS dwelling-completion data. The 76% share is the 2018 figure, and it has continued to move since." },
        /* TODO (Brad): no double brick share later than 2018 has been sourced.
           Checked 5 Oct 2026: ABS building activity releases don't split double
           brick from brick veneer, so desk research can't update it. A newer
           industry report (UDIA WA, MBA WA, Midland Brick) or a figure from a
           renter's builder contacts would. */

        { h2: "What brick repairs and crack stitching cost in Perth" },
        {
          p: [
            "Not a price list, and deliberately so. Individual brick replacement is priced per brick, crack stitching by the metre of crack treated, and rebuilding a section by area (the [brickwork cost guide](brickwork-cost-guide.html) explains how each unit is worked out) - none of those numbers mean anything without real Perth quotes behind them, logged by suburb, job type, extent of damage and date, not lifted from a competitor site or a national average. Until that exists, a made-up range would cost you more than it would save you: a false anchor is worse than no anchor.",
            "What follows instead is what actually moves the number."
          ]
        },

        { h3: "What moves the price" },
        {
          p: [
            "**Brick matching, for replacement work.** Some Perth brick types are no longer made, and matching means salvage. That is a sourcing problem before it is a bricklaying problem.",
            "**Access and scaffolding.** Anything above single storey changes the job.",
            "**Whether the crack is stitched or the section rebuilt.** Stitching is generally the cheaper option once the cause has stopped moving; a wall that is out of plane or unstable needs rebuilding regardless of cost.",
            "**Whether the cause has been identified, or only the damage.** A repair quoted without a diagnosis is a repair that might need doing twice."
          ]
        },
        {
          image: {
            src: "images/damaged-brick-pier.jpg",
            alt: "A brick pier with damaged and missing brick faces part way up, of the kind that needs individual brick replacement",
            width: 1000,
            height: 693
          }
        },

        { h3: "What is usually excluded" },
        {
          ul: [
            "Structural investigation where movement is suspected",
            "Scaffolding",
            "Painting or sealing afterwards",
            "Making good render or paint disturbed at the edges of the work",
            "Salvage sourcing for brick matching"
          ]
        },

        { h3: "Comparing quotes" },
        { p: "Three quotes only compare if they agree on what is actually wrong with the wall." },
        {
          ol: [
            "**Has the cause been diagnosed, or only the damage described?**",
            "**Is the crack being stitched or repointed solid?** Repointing a movement crack rigid just relocates the same crack.",
            "**Brick matching - new or salvaged**, and has it been checked against your wall in daylight?",
            "**Is scaffolding in or out?**",
            "Only then, the totals."
          ]
        },

        { h2: "What to ask before you accept a quote" },
        {
          ol: [
            "**Do you think this is movement?** Ask directly, and ask what they are basing it on.",
            "**Are you stitching the crack or rebuilding the section, and why?**",
            "**Can you match the brick?** New or salvaged.",
            "**Is the cause being investigated, or just the visible damage repaired?**",
            "**Is scaffolding in the price?**"
          ]
        },

        { h2: "Frequently asked questions" },
        {
          faqs: [
            {
              q: "My wall has a crack. Is it serious?",
              a: "Use the diagnosis section above as a first pass. Cracks running through bricks, widening toward the top, or changing recently are the ones to get looked at by an engineer rather than a bricklayer."
            },
            {
              q: "How do I get a wall crack repaired in Perth?",
              a: "Work out which kind of crack it is first, using the diagnosis section above. If it is still moving or running through the bricks, an engineer diagnoses it and a bricklayer repairs what the engineer identifies. Once the movement has stopped, crack stitching is often a cheaper and less disruptive repair than rebuilding the section. Describe the crack through [the enquiry form](#enquiry) and it goes to a bricklayer who can tell you which route it points to."
            },
            {
              q: "Can I just render over it?",
              a: "Rendering over failed mortar or a moving wall hides the problem rather than fixing it, and render shows movement cracking readily. Deal with the cause first."
            },
            {
              q: "What is the white powder on my bricks?",
              a: "Efflorescence - salts carried to the surface by moisture and left behind when the water evaporates. On new brickwork it is normal and weathers off. On established brickwork it means water is repeatedly getting into the wall, and the thing to find is the water source rather than to treat the powder. Do not seal or paint over it."
            },
            {
              q: "Why are the faces coming off my bricks?",
              a: "Usually salt attack, or its slower relation, fretting. Salts crystallise inside the brick just under the surface and the pressure eventually blows the face off, or gradually crumbles it. In Perth the salt can come from bore water reticulation spraying the wall, from coastal exposure, or from groundwater rising through the base. A hard cement repoint makes it worse by forcing moisture to leave through the brick instead of the joint."
            },
            {
              q: "What are weep holes and can I fill them in?",
              a: "The open gaps in the mortar along the bottom course of an external wall. They drain and ventilate the cavity in a double brick wall, which is most of Perth. Do not fill, render or seal them, and do not let a garden bed or paving cover them - blocking them is a common cause of internal damp on an external wall."
            },
            {
              q: "Can bricks be matched for a repair?",
              a: "Sometimes with new brick, often only with salvaged brick. Some older Perth brick is no longer manufactured, and older brick is frequently a different size to the current standard, so it will not course in. Matching then means sourcing genuine period brick in the right colour, size and condition, which takes time and is a legitimate reason for a small repair to be quoted higher than expected."
            },
            {
              q: "What is crack stitching?",
              a: "A repair method that ties the two sides of a crack back together using stainless steel bars bonded into the mortar joints either side of it, rather than cutting out and rebuilding the wall. See the crack stitching section above for how it works."
            },
            {
              q: "Does crack stitching work, and does it fix the cause?",
              a: "It works as a repair, not as a cure for the cause. It repairs the masonry once the cause has stopped moving, or once the crack was never structural to begin with. Stitching a wall that is still actively moving just stitches a wall that will keep cracking - get the cause diagnosed first."
            },
            {
              q: "How much does crack stitching cost?",
              a: "It is priced by the metre of crack treated, and the number of courses stitched and the access involved move it more than the length of the crack does. Send through what you need done via [the enquiry form](#enquiry), by phone on (08) 9516 1337, or by emailing hello@perthbrickwork.com.au, and it goes to a bricklayer who does that work, who can give you a proper indication once they know the job."
            }
          ]
        },
        {
          form: {
            headline: "Tell us what your wall is doing",
            preset: "Brick repairs or crack stitching",
            placeholders: {
              size: "e.g. stepped crack across the front wall, about 1.5m long, single storey"
            },
            extraFields: [
              {
                name: "buildingAge",
                label: "Roughly how old is the building?",
                type: "select",
                required: false,
                after: "size",
                options: ["Pre-1940", "1940-1980", "Post-1980", "Not sure"]
              }
            ]
          }
        },

        { h2: "Related" },
        {
          ul: [
            "[Tuckpointing and repointing in Perth](tuckpointing-repointing.html)",
            "[Lintel repair and replacement in Perth](lintel-repair-replacement.html)",
            "[Bricking up openings and new doorways in Perth](bricking-up-and-new-openings.html)",
            "[Federation and heritage brick restoration in Perth](federation-heritage-restoration.html)",
            "[Brick and rendered fences in Perth](brick-fences-boundary-walls.html)",
            "[About Perth Brickwork](about.html)"
          ]
        }
        /* TODO (Brad): staying with the illustrative images on this page for now,
           except the crack-through-bricks hero, which is a real photo taken
           August 2026. Decision recorded 28 July
           2026, carried over when this page was split out of
           brick-repairs-repointing-tuckpointing.html on 28 August 2026. */
      ]
    },

    {
      page: "lintel-repair-replacement.html",
      name: "Lintel repair and replacement",
      shortName: "Lintels",
      shortDescription: "Rusted and failing lintels over windows and doors. How to tell a lintel problem from a footing problem, and what replacing one involves.",
      serviceType: "Lintel repair and replacement",
      metaTitle: "Lintel Replacement Perth | Window & Door Lintel Repair",
      metaDescription: "Lintel replacement and repair in Perth: how to tell a lintel crack from footing movement, why steel lintels rust, and what replacing one involves.",
      headline: "Window and door lintel repair and replacement in Perth",
      subheadline: "The steel beam over a window or door rusts, expands, and lifts the brickwork above it. It looks like a structural crack, and it is usually a smaller job than the footing problem it gets mistaken for.",
      ctaText: "Tell us what you are seeing",

      blocks: [
        { credit: "Researched and written by Brad, Perth Brickwork. Sources cited inline. Last reviewed 5 October 2026." },

        {
          lead: [
            "A horizontal crack that appeared above a window. Brick faces lifting or stepping out of line at the head of a door. A rusty brown stain weeping out of one mortar joint. Windows that have started sticking in their frames for no obvious reason.",
            "These are lintel symptoms, and they are easy to misread as subsidence. The distinction matters because it changes who you call, what it costs, and how urgent it is."
          ]
        },

        { h2: "What a lintel is, and why Perth is full of them" },
        {
          p: [
            "A lintel is the beam over an opening. Brickwork cannot span a gap on its own, so every window and every door in a masonry wall needs something carrying the load across the top of it and down into the brickwork either side. In modern Perth brickwork that is commonly a hot-dip galvanised steel lintel, sold in stock lengths: Midland Brick, for example, sells a reinforced galvanised lintel for its Maxibrick in lengths from 940mm to 3140mm.",
            "Perth is a double brick city, which means the walls either side of your windows are the structure of the house rather than a skin hung on a frame. On a cavity wall an opening has to be carried across both leaves, and the lintel over the outer leaf sits in the cavity, in the one part of the wall that is designed to get wet. That is the whole problem in a sentence."
          ]
        },

        { h2: "Telling a lintel crack from a movement crack" },
        {
          p: [
            "This is the single most useful thing on this page, because the two get confused constantly and the wrong diagnosis is expensive in both directions. Underpinning a wall whose lintel has rusted is money set on fire. Replacing a lintel in a wall that is actually moving fixes the symptom and leaves the cause.",
            "A lintel crack is **horizontal** and it lives at the head of the opening. It follows one bed joint, it usually runs past both ends of the window rather than stopping at the frame, and the brickwork above it can be visibly lifted, tilted forward or stepped out of plane. Rust staining bleeding from that joint is close to conclusive.",
            "A movement crack is **diagonal**. It steps up through the mortar joints, it frequently radiates out of the corner of an opening rather than sitting along its head, and it tends to be wider at one end than the other. That is a cause under the wall - footings, soil, drainage, tree roots - and it is an engineer's diagnosis before it is a bricklayer's repair."
          ]
        },
        /* TODO (Brad): a real photograph of a rusted Perth lintel with the
           classic horizontal head crack and rust stain would be a strong
           upgrade on the diagram below, and would be the only one of its kind
           in this market. Same rule as the crack-types diagram on the repairs
           page: only a genuine verified photo, never a generated or stock
           approximation, because this image is teaching a diagnostic call.

           The diagram has a single-column phone version (-mobile.svg),
           served below 600px through the `mobile` image field. If you edit
           the diagram, regenerate it with `python tools/mobile_diagrams.py`
           and update the mobile width/height below if they change. */
        {
          image: {
            src: "images/lintel-vs-movement-crack-diagram.svg",
            alt: "Two labelled diagrams of a brick wall with a window opening. The first, marked lintel not footings, shows a horizontal crack running along a single mortar joint at the head of the opening and past both of its ends, with a corroding steel lintel below it and rust staining bleeding down the reveals. The second, marked engineer first, shows a crack stepping diagonally up through the mortar joints from low in the wall into the top corner of the opening.",
            width: 1000,
            height: 500,
            mobile: { src: "images/lintel-vs-movement-crack-diagram-mobile.svg", width: 480, height: 1022 }
          }
        },
        { p: "Neither diagram replaces having someone look at the wall. What they do is tell you which kind of tradesperson to ring first, and that is worth getting right." },

        { h2: "Why the steel rusts" },
        {
          p: [
            "Steel rusts when water reaches it, and the rust occupies more room than the steel it replaced. Trapped inside a wall, that expansion has nowhere to go except into the masonry around it, so the joint above the lintel opens, the courses above lift, and the brickwork is pushed out of line. The crack is not the steel breaking. It is the steel growing.",
            "The galvanising is what holds this off, and it is a coating with a service life rather than a permanent property. Once it is breached - by age, by site damage during construction, or by being asked to sit in water for decades - the bare steel underneath starts corroding. Australian durability requirements for built-in lintels and shelf angles are set out in AS/NZS 2699.3, which rates them from R0 for bare steel to R4 for stainless. A heavily hot-dip galvanised lintel is typically R3. One Australian maker's guide notes that lintels near the coast or in other severe environments may need extra protective coating, and that corrosion often starts at the ends, which is why a lintel cut to length on site should have its cut ends treated with zinc-rich paint.",
            "What actually delivers the water is usually mundane and usually fixable. A failed or missing flashing over the lintel, so cavity water drains onto the steel instead of over it. Blocked or rendered-over weep holes, so the cavity holds water rather than shedding it. A leaking gutter or downpipe above the opening. Reticulation spraying the wall. Perth adds salt to all of it, from coastal air and from bore water, and salt makes every one of those situations corrode faster."
          ]
        },
        {
          note: "Corrosion protection for lintels built into masonry is covered by AS 2699.3:2020, [Built-in components for masonry construction: Lintels and shelf angles (durability requirements)](https://store.standards.org.au/product/as-2699-3-2020), and masonry design generally by AS 3700. The R0 to R4 ratings, coastal coatings, cut-end treatment and 150mm T-bar bearing are from the [Galintel product guide](https://www.infrabuild.com/wp-content/uploads/sites/8/2022/02/Galintel20Product20Guide202019-1.pdf) (2019), one Australian lintel maker's literature. The Maxibrick lintel lengths are from [Midland Brick's lintel page](https://www.midlandbrick.com.au/product/lintels). The advice that continuous flashing belongs over the angle even where galvanised or stainless steel has been used, and that lintel deflection is itself a common cause of cracking over openings, is from the US Brick Industry Association's [Technical Note 31B, Structural Steel Lintels](https://www.gobrick.com/media/file/31b-structural-steel-lintels.pdf) - cited for the mechanics of how these members fail, not as an Australian compliance requirement. Moisture and salt behaviour in Perth walls follows [City of Fremantle, Technical Advice Sheet 5: Dealing with dampness in old walls](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Technical-Advice-Sheet-5-Dealing-with-dampness-in-old-walls.pdf)." },

        { h2: "The other reason brickwork cracks over an opening" },
        { p: "Not every crack at a window head is corrosion. A lintel that was undersized, or that was never designed at all because someone picked a section by eye, deflects under the load it is carrying. The masonry sitting on it cannot follow that sag, so it cracks. The Brick Industry Association names inadequate lintel design as a common cause of cracking over openings, and sets the serviceability limit at 1/600 of the clear span or 8mm, whichever is smaller - which is a tighter tolerance than most people expect, and the reason \"it only sags a little\" is not reassuring. Bearing matters for the same reason: the lintel has to sit far enough onto the brickwork at each end to spread its load. The Brick Industry Association's minimum is 75mm each end, and some Australian products ask for more: Galintel's T-bar lintels specify at least 150mm." },

        { h2: "Lintel replacement in Perth: what the job involves" },
        {
          p: [
            "The brickwork above the opening has to be supported before the old lintel comes out, because removing it removes what is holding that brickwork up. That is propping or needling, and it is most of what separates this job from a cosmetic repair. The corroded steel is then cut out, the rust-damaged brick and mortar around it removed, and a new lintel with appropriate corrosion protection installed and bedded in, with flashing over it so the next one lasts.",
            "The brickwork is then rebuilt and repointed to match. On a face brick or character home that matching is a real part of the job rather than an afterthought - a replaced lintel that leaves a patch of obviously new brick and bright grey mortar across the front of the house has solved the structural problem and created a visible one.",
            "Cutting a new opening in a wall needs the same support and a new lintel. The [bricking up and new openings page](bricking-up-and-new-openings.html) covers that work, including why a patch shows."
          ]
        },
        { p: "**Permits and engineers.** Don't assume a straight swap is permit-free. The Building Regulations exempt most repair work from needing a building permit, but not work that removes an element supporting another part of the building, and taking out a lintel removes what holds the brickwork above. So check with your council before work starts, even for like-for-like replacement. If the opening is being widened, or there is any question about what is actually carrying the load, it is engineering territory as well: structural certification in WA has to be endorsed by a professional engineer, and the City of Perth, for instance, requires a Certificate of Structural Sufficiency for exactly that assurance." },
        {
          note: "The repair exemption is item 2 of Schedule 4 of the [Building Regulations 2012](https://legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_49614.htm/%24FILE/Building%20Regulations%202012%20-%20%5B04-ad0-00%5D.html?OpenElement), which does not cover \"the removal or alteration of any element of the building or incidental structure that is contributing to the support of any other element\". The certification requirement and its wording are from the [City of Perth's Certificate of Structural Sufficiency](https://perth.wa.gov.au/en/forms-and-payments/building-planning-and-development/building-permits-licences-and-approvals/certificate-of-structural-sufficiency), which states its purpose is \"to provide the City of Perth with assurance that the structural design, materials and form of construction for the proposed building work(s) complies in all respects with the relevant deemed-to-satisfy provisions of the Building Code of Australia\" and requires endorsement by a professional engineer. Requirements are set by each local government as permit authority under the Building Act 2011, so check with the council your property sits in rather than assuming Perth's process applies." },

        { h2: "What lintel replacement costs in Perth" },
        {
          p: [
            "Not a price list, and deliberately so. Lintel replacement is usually priced per opening, and the [brickwork cost guide](brickwork-cost-guide.html) explains why. The number turns on things a page cannot see: how many openings, whether the wall above is face brick that has to be matched, whether the work is at ground level or needs scaffold, and how much brickwork the corrosion has already destroyed. Real Perth quotes logged by suburb, opening size, storey and building age would be worth publishing. A range lifted from a competitor site or a national average would not, and a false anchor costs you more than no anchor.",
            "What follows is what actually moves the number."
          ]
        },
        { h3: "What moves the price" },
        {
          p: [
            "**How the brickwork above gets supported.** Propping a single ground floor window is a different job to needling a wall under a second storey.",
            "**Brick matching.** Same problem as any other repair on older stock: some Perth brick is no longer made, older brick is often a different size and will not course in, and matching can mean salvage.",
            "**Access.** Ground floor with a clear approach, or upper storey over a paved courtyard.",
            "**How far the corrosion went.** A lintel caught at the staining stage is a smaller job than one that has been lifting brickwork for five years.",
            "**Whether the water source is dealt with.** Replacing the steel without fixing the flashing, the gutter or the blocked weep holes buys time rather than a repair."
          ]
        },
        { h3: "What is usually excluded" },
        {
          ul: [
            "Engineering design or certification where the opening is being altered",
            "Scaffolding",
            "Gutter, downpipe or roof plumbing work that is feeding the problem",
            "Painting or making good render disturbed at the edges of the work",
            "Salvage sourcing for brick matching"
          ]
        },

        { h2: "What to ask before you accept a quote" },
        {
          ol: [
            "**Is this the lintel, or is the wall moving?** Ask what they are basing that on. The answer should reference the direction of the crack, not just its presence.",
            "**Where is the water coming from, and is that in the quote?** A lintel that rusted once will rust again under the same conditions.",
            "**Is flashing being installed over the new lintel?**",
            "**What is the new lintel, and what is its corrosion protection?** Galvanised is standard; harsher exposure may warrant more.",
            "**How is the brickwork above being supported while the old one comes out?**",
            "**Can the brick and mortar be matched?**",
            "**Is scaffolding in or out?**"
          ]
        },

        { h2: "Frequently asked questions" },
        {
          faqs: [
            {
              q: "There is a horizontal crack above my window. Is that serious?",
              a: "It is worth acting on, but it is usually a lintel rather than the house subsiding, and that is the better of the two answers. A horizontal crack sitting in one mortar joint at the head of an opening, especially with rust staining or brickwork lifted above it, points at the steel over the opening rather than at the footings. Diagonal stepped cracking is the pattern that points at movement instead."
            },
            {
              q: "What is the rusty brown stain coming out of my brickwork?",
              a: "Over a window or door, it points at the lintel. Water inside the wall reaches the steel, corrodes it, and carries iron oxide out through the mortar joint. It is a symptom rather than a stain to clean off - the steel behind it is expanding while it does that, and cleaning the brick face does nothing about the cause."
            },
            {
              q: "Can a rusted window lintel be repaired, or does it need replacing?",
              a: "Sometimes, if it is caught early and the corrosion is superficial. Once the steel has expanded enough to lift the brickwork above it, the expansion is the problem, and treating the surface does not reverse it. What the situation always needs, in either case, is the water source found and stopped."
            },
            {
              q: "Do I need a building permit to replace a lintel?",
              a: "Possibly, even for a like-for-like swap. The Building Regulations exempt most repairs from needing a permit, but not work that removes an element supporting another part of the building, which is what taking out a lintel does. Widening the opening or changing what the wall carries also brings in structural certification by a professional engineer. Your local council is the permit authority, so ask it before work starts."
            },
            {
              q: "How long does a lintel last?",
              a: "There is no single answer, because it depends almost entirely on how much water the steel has been sitting in. A galvanised lintel that is properly flashed, with a cavity that drains and weep holes that are clear, can outlast the people living in the house. The same lintel under a leaking gutter, or in a wall whose weep holes were rendered over, can fail in a fraction of that."
            },
            {
              q: "Why did my windows start sticking?",
              a: "Worth checking the head of the opening if it happened without any other explanation. A lintel that is corroding and expanding, or deflecting under load, distorts the opening it is supposed to be holding square, and a door or window that has been fine for decades starts binding in its frame."
            },
            {
              q: "Can you fill the weep holes above my window? They look untidy.",
              a: "No, and filling them is one of the reliable ways to cause the problem this page is about. Weep holes drain the cavity. Blocked, the water stays in the wall and goes to work on the steel over your openings."
            },
            {
              q: "How much does lintel replacement cost?",
              a: "It is priced per opening, and support, access and how much brickwork the corrosion has already damaged move it more than the width of the window does. Send through what you are seeing via [the enquiry form](#enquiry), by phone on (08) 9516 1337, or by emailing hello@perthbrickwork.com.au, and it goes to a bricklayer who does that work, who can give you a proper indication once they know the job."
            }
          ]
        },
        {
          form: {
            headline: "Tell us what you are seeing",
            preset: "Lintel repair or replacement",
            placeholders: {
              size: "e.g. horizontal crack and rust staining above the front window, single storey, 1960s double brick"
            },
            extraFields: [
              {
                name: "buildingAge",
                label: "Roughly how old is the building?",
                type: "select",
                required: false,
                after: "size",
                options: ["Pre-1940", "1940-1980", "Post-1980", "Not sure"]
              }
            ]
          }
        },

        { h2: "Related" },
        {
          ul: [
            "[Brick repairs and crack stitching in Perth](brick-repairs-crack-stitching.html)",
            "[Bricking up openings and new doorways in Perth](bricking-up-and-new-openings.html)",
            "[Tuckpointing and repointing in Perth](tuckpointing-repointing.html)",
            "[Federation and heritage brick restoration in Perth](federation-heritage-restoration.html)",
            "[About Perth Brickwork](about.html)"
          ]
        }
      ]
    },

    {
      page: "bricking-up-and-new-openings.html",
      name: "Bricking up openings and new doorways",
      shortName: "Openings",
      serviceType: "Brick wall opening alterations",
      shortDescription: "Bricking up old doorways, windows and air conditioner holes, and cutting in new openings. Why the patch shows, and what needs an engineer first.",
      metaTitle: "Bricking Up Doorways & New Openings in Perth",
      metaDescription: "Bricking up a doorway, window or old AC hole in Perth, or cutting in a new door. Why the patch shows, what moves the cost, and when it needs an engineer.",
      headline: "Bricking up doorways and cutting in new openings in Perth",
      subheadline: "Closing an opening you no longer want, or opening up a wall you do. Two jobs that look opposite and turn on the same two questions: what is the wall carrying, and will the repair be visible afterwards.",
      ctaText: "Tell us about the opening",

      blocks: [
        { credit: "Researched and written by Brad, Perth Brickwork. Sources cited inline. Last reviewed 3 September 2026." },

        {
          lead: [
            "A doorway that got closed off in a renovation. The hole where a wall-mounted air conditioner used to sit. A window removed when the kitchen was redone. Or the reverse: a new door out to the alfresco, a window where there is currently only wall, an opening widened to take a bigger frame.",
            "These are ordinary jobs, they are quoted constantly, and almost nobody writes about what actually determines whether the result looks right. Two things do. Whether the wall was carrying load, and whether the new brickwork was tied into the old or just butted up against it."
          ]
        },

        { h2: "The first question is what the wall is holding up" },
        {
          p: [
            "In most of Australia the external walls of a house are brick veneer: a timber or steel frame carries the roof and floors, and the brickwork outside it is a weather skin. Cutting an opening in that skin is a different proposition to cutting one in a wall that is holding the house up.",
            "Perth is the exception. The Perth standard is double brick, two structural leaves with a cavity between them, and the brickwork is the structure rather than a cladding. That is covered in more detail on the [brick repairs page](brick-repairs-crack-stitching.html). The practical consequence here is that an external wall in a Perth house should be assumed to be structural until someone competent says otherwise, and plenty of internal walls are masonry and structural too.",
            "This is why \"it is only a small window\" is not a useful measure of the job. The size of the opening matters far less than what sits above it and what that load does once the opening changes."
          ]
        },

        { h2: "Bricking up an opening" },
        { p: "Filling in an opening is the more common of the two jobs and the one where expectations most often go wrong. Structurally it is usually straightforward, particularly if the existing lintel stays where it is and the infill simply sits beneath it. The difficulty is not holding the wall up. It is making the repair not announce itself." },

        { h3: "Why the patch shows, and what makes it show less" },
        {
          p: [
            "Start with the honest version: on a face brick wall, an infill can be made hard to notice, but someone who knows where to look will find it. The goal is that it does not catch the eye from the street, not that it becomes invisible. Anyone promising invisible is selling something.",
            "Four things decide how close you get."
          ]
        },
        {
          ol: [
            "**Whether the new work is toothed into the old.** This is the big one, and it is the difference in the diagram below. Butting new brickwork against a cut edge leaves one straight vertical joint running the full height of the opening, and a straight line in a wall is exactly what the eye picks up. Toothing in means cutting alternate bricks out of the existing wall so the new courses bond into it and the joint zigzags instead. More labour, considerably better result.",
            "**The brick.** Colour, size and texture. Older Perth brick is often a different size to the current standard, so it will not course in with modern brick even if the colour is close, and some of it is simply no longer made. Matching then means salvage - occasionally from elsewhere on the same building, which is the best match available and worth asking about if there is a spare bit of wall nobody sees.",
            "**The mortar.** Routinely underestimated. Joints are a larger share of what you actually look at than people expect, and fresh grey cement mortar against eighty-year-old weathered mortar is often more obvious than a slight mismatch in the brick. Colour matching the mortar, and matching the joint profile, does a lot of work.",
            "**Weathering.** New brick has not had decades of Perth sun and rain on it. Even a good match starts out reading as newer and settles in over time, and a wall that has been painted or bagged levels this out completely."
          ]
        },
        {
          image: {
            src: "images/toothing-in-vs-butt-joint-diagram.svg",
            alt: "Two labelled diagrams of brickwork where new work meets old. The first, marked the join stays visible, shows new brickwork butted against the old so that a single straight mortar joint runs unbroken from top to bottom of the wall. The second, marked the join is broken up, shows the new work toothed in, with alternate courses reaching further into the old wall so the boundary zigzags and no continuous vertical joint exists.",
            width: 1000,
            height: 500,
            mobile: { src: "images/toothing-in-vs-butt-joint-diagram-mobile.svg", width: 480, height: 1072 }
          }
        },

        { h3: "The parts that are not bricklaying" },
        {
          p: [
            "On an external double brick wall, an infill has to keep doing what the rest of the wall does. The cavity has to stay clear rather than being bridged with dropped mortar, because a bridged cavity carries moisture from the outer leaf to the inner one and produces damp on an internal wall. Any damp proof course has to be continued rather than stopped at the edge of the patch. Weep holes belong at the base of the new work for the same reason they belong everywhere else, and should not be left out because they look untidy.",
            "There is usually something in the wall as well. A doorway being closed up often has a light switch, a power point or a run of cable in it, and a window opening may have had a sill tray or flashing. That is an electrician's job before it is a bricklayer's, and it is a common reason a simple-sounding infill needs a second trade."
          ]
        },

        { h2: "Cutting in a new opening" },
        {
          p: [
            "Going the other way is the more involved job, because you are removing something that is currently carrying load and have to replace its function before you take it away.",
            "The sequence is propping or needling the brickwork above, installing a lintel sized for what it will actually carry, letting it take up the load, and only then cutting out the masonry below it. The lintel needs proper bearing onto sound brickwork at each end - that bearing is part of the design, not an afterthought - and it needs corrosion protection appropriate to where it is, which is covered on the [lintel page](lintel-repair-replacement.html). Widening an existing opening is the same job with the added wrinkle that the current lintel is almost certainly too short for the new span and cannot simply be left in place.",
            "The reveals then need finishing, the new jambs need to be plumb and square if a frame is going into them, and the same matching problem from the infill section applies to any brickwork that gets rebuilt around the edges."
          ]
        },

        { h2: "Permits and engineers in Western Australia" },
        {
          p: [
            "This is the part that gets skipped, and it is not optional. Forming a new opening in a wall, or removing a wall, is building work under the Building Act 2011, and building work needs a building permit unless it has been specifically exempted. Permits are issued by your local government as the permit authority, so the process and the paperwork vary between councils even though the underlying law does not.",
            "Structural work also needs engineering behind it. Councils require assurance that the structural design of the work complies with the building standards, and that assurance has to be endorsed by a professional engineer rather than by the builder doing the job. The City of Perth, for example, uses a Certificate of Structural Sufficiency for exactly that purpose.",
            "Bricking up an opening is often the simpler case, but it is still an alteration to a wall and still worth a call to your council before rather than after. The cost of asking is a phone call. The cost of not asking can be a building order on work that is already finished."
          ]
        },
        {
          note: "The permit requirement and the role of local governments as permit authority are set out in [Building and Energy's Building Act 2011 Overview](https://www.wa.gov.au/system/files/2024-10/building_act_2011_overview.pdf) (Department of Mines, Industry Regulation and Safety), which states that \"building or demolition work requires a building permit or demolition permit unless specifically exempted by the Minister or the Building Regulations\" and that \"local governments will remain the main permit authority responsible for building control\". The structural certification example is the [City of Perth's Certificate of Structural Sufficiency](https://perth.wa.gov.au/en/forms-and-payments/building-planning-and-development/building-permits-licences-and-approvals/certificate-of-structural-sufficiency), whose stated purpose is \"to provide the City of Perth with assurance that the structural design, materials and form of construction for the proposed building work(s) complies in all respects with the relevant deemed-to-satisfy provisions of the Building Code of Australia\", endorsed by a professional engineer. Each local government sets its own process, so confirm requirements with the council your property sits in rather than assuming another council's apply." },

        { h2: "What this work costs in Perth" },
        {
          p: [
            "Not a price list, and deliberately so. The [brickwork cost guide](brickwork-cost-guide.html) covers how a quote should be laid out and what to check before you pay anything. The spread on these jobs is wide for reasons a page cannot see: whether the wall is structural, whether the brick can be matched or has to be salvaged, whether the work is toothed in or butted, single or double leaf, and whether an engineer and a permit are in the scope. Real Perth quotes logged by suburb, opening size and building age would be worth publishing here. A number borrowed from a competitor or averaged across the country would not.",
            "What follows is what actually moves it."
          ]
        },
        { h3: "What moves the price" },
        {
          p: [
            "**Toothed in or butted.** Toothing is more labour and a better result. It is a legitimate reason one quote is higher than another, and worth asking about explicitly because it is rarely itemised.",
            "**Brick matching.** New brick off a pallet, or salvage sourcing that may take weeks.",
            "**One leaf or two.** A double brick external wall is two walls, and an opening goes through both.",
            "**Whether it is structural.** Propping, a lintel, engineering and a permit belong to the opening-up job and to some infills, and they are most of the difference in price.",
            "**Other trades.** Electrical in a wall being closed up, or making good render, paint or floor coverings at the edges."
          ]
        },
        { h3: "What is usually excluded" },
        {
          ul: [
            "Engineering design and certification",
            "Council building permit fees",
            "Electrical or plumbing work in the wall",
            "Painting, rendering or making good internal finishes",
            "Door or window frames and their installation",
            "Salvage sourcing for brick matching"
          ]
        },

        { h2: "What to ask before you accept a quote" },
        {
          ol: [
            "**Is this wall structural?** In a Perth double brick house the answer for an external wall is usually yes, and the quote should reflect that.",
            "**Are you toothing the new work in, or butting it?** If the quote does not say, ask, because it changes both the price and how the finished wall looks.",
            "**How are you matching the brick, and have you checked it against my wall in daylight?**",
            "**Are you matching the mortar colour and the joint profile?**",
            "**Who is arranging the engineering and the building permit, and is it in this price?**",
            "**On an external wall, how are the cavity, the damp proof course and the weep holes being handled?**",
            "**What is not included?** Electrical, plastering, painting and frames are the usual gaps."
          ]
        },

        { h2: "Frequently asked questions" },
        {
          faqs: [
            {
              q: "Can you brick up a doorway so you cannot tell it was there?",
              a: "On a painted or rendered wall, effectively yes. On a face brick wall, the honest answer is that it can be made hard to notice rather than invisible - the new brick has not weathered the way the old has, and the mortar is the giveaway more often than the brick. Toothing the new work into the old, matching the mortar colour and the joint profile, and matching or salvaging the brick is what gets you closest."
            },
            {
              q: "What is toothing in?",
              a: "Cutting alternate bricks out of the edge of the existing wall so the new brickwork interlocks with it, rather than stopping the new work dead against a straight cut edge. It avoids a continuous vertical joint running the full height of the patch, which is the thing the eye notices from a distance. It is more work and it is the single biggest factor in whether an infill reads as a patch."
            },
            {
              q: "I removed an old air conditioner and there is a hole in the wall. Is that a small job?",
              a: "It is one of the more common jobs of this type and usually a modest one, particularly if the hole is small and the wall around it is sound. The things that make it bigger are brick matching on a face brick wall, the hole passing through both leaves of a double brick wall, and any cabling or bracketry left behind in it."
            },
            {
              q: "Do I need council approval to brick up a window or cut in a door?",
              a: "Cutting a new opening is building work and needs a building permit, with structural certification by a professional engineer. Bricking up an opening is still an alteration to a wall and still worth confirming with your local council, which is the permit authority. Requirements and paperwork differ between councils, so ask the one your property is in rather than assuming."
            },
            {
              q: "Can you match my bricks?",
              a: "Sometimes with new brick, often only with salvage. Older Perth brick is frequently a different size to the current standard, so a colour match that will not course in is no match at all. If there is brickwork somewhere on the property that nobody sees, taking the match from there is usually the best result available."
            },
            {
              q: "Is a new opening in an external wall a bigger job in Perth than elsewhere?",
              a: "Generally yes, and it is worth knowing why. Most Australian housing is brick veneer, where the outer brickwork is a skin over a structural frame. Perth is predominantly double brick, where the wall itself is structural and there are two leaves to go through. Advice written for the eastern states often does not transfer."
            },
            {
              q: "Can the old lintel stay if I am bricking the opening up?",
              a: "Frequently yes - if it is sound, it can simply remain in the wall with the infill built beneath it, and that is the simplest version of this job. If it is corroding, closing the opening up in front of it buries a problem you will meet again later, so it is worth looking at the state of it while the opening is still open."
            },
            {
              q: "How much does it cost to brick up a doorway?",
              a: "It depends most on whether the brickwork has to be matched and toothed in on a face brick wall, or whether the wall is painted or rendered and the finish evens everything out. Send through what you need done via [the enquiry form](#enquiry), by phone on (08) 9516 1337, or by emailing hello@perthbrickwork.com.au, and it goes to a bricklayer who does that work, who can give you a proper indication once they know the wall."
            }
          ]
        },
        {
          form: {
            headline: "Tell us about the opening",
            preset: "Bricking up an opening or a new doorway",
            placeholders: {
              size: "e.g. bricking up an old doorway in a face brick external wall, about 900mm wide, 1960s double brick"
            },
            extraFields: [
              {
                name: "buildingAge",
                label: "Roughly how old is the building?",
                type: "select",
                required: false,
                after: "size",
                options: ["Pre-1940", "1940-1980", "Post-1980", "Not sure"]
              }
            ]
          }
        },

        { h2: "Related" },
        {
          ul: [
            "[Lintel repair and replacement in Perth](lintel-repair-replacement.html)",
            "[Brick repairs and crack stitching in Perth](brick-repairs-crack-stitching.html)",
            "[Tuckpointing and repointing in Perth](tuckpointing-repointing.html)",
            "[Federation and heritage brick restoration in Perth](federation-heritage-restoration.html)",
            "[Brick extensions and additions in Perth](brick-extensions-additions.html)",
            "[About Perth Brickwork](about.html)"
          ]
        }
      ]
    },

    {
      page: "brick-extensions-additions.html",
      name: "Brick extensions and additions",
      shortName: "Extensions",
      serviceType: "Brick extensions and additions",
      shortDescription: "The brickwork for extensions, additions and garage conversions. When you need a registered builder, what needs a permit, and how new brick is matched to old.",
      metaTitle: "Brick Extensions & Additions Perth | Builder or Bricklayer?",
      metaDescription: "Brick extensions in Perth: when WA law needs a registered builder, permits and planning approval, matching new brick to old, and garage conversions.",
      headline: "Brick extensions and additions in Perth",
      subheadline: "Who you contract with, what needs a permit, and how the new brickwork is made to sit with the old.",
      ctaText: "Tell us about the extension",

      blocks: [
        { credit: "Researched and written by Brad, Perth Brickwork. Sources cited inline. Last reviewed 8 October 2026." },

        {
          lead: [
            "A bricklayer builds the brickwork on a brick extension, but on most extensions in Western Australia they are not the person you sign the contract with. Once the work needs a building permit and is worth $20,000 or more, it has to be carried out by a registered building contractor or by an owner with owner-builder approval, and the bricklayer works under them.",
            "Smaller additions, and structures the law treats as incidental, such as fences and free-standing walls, can be engaged with a bricklayer directly. The rest of this page covers what decides which side of that line your job falls on, the approvals involved, and the details that decide whether an extension looks like it was always part of the house."
          ]
        },

        { h2: "Bricklayer or registered builder? The WA rules" },
        {
          p: [
            "Building work needs a registered building contractor once it requires a building permit and its value reaches $20,000, or $50,000 for a Class 10a building such as a private garage, shed or carport. The value is the whole job, not just the brickwork. If your extension is over that line, it is run by a registered builder who engages the bricklayer.",
            "The alternative is to be your own builder. An owner can apply for owner-builder approval to carry out additions and alterations to their own existing dwelling, but the role is a real one: an owner-builder takes on the responsibilities, risks and liabilities of a professional builder, and selling an owner-built home within seven years of the building permit is an offence unless home indemnity insurance is in place.",
            "Home indemnity insurance is the other reason the line matters. Where residential building work worth over $20,000 needs a permit, extending or renovating an existing home included, the builder must take out home indemnity insurance in your name before taking any payment or starting work. On an extension, ask to see the certificate before any money moves. The [cost guide](brickwork-cost-guide.html) covers deposits, contracts and the insurance in more detail."
          ]
        },
        {
          note: "Registration thresholds are from [Building and Energy's builders' registration guidance](https://www.wa.gov.au/government/multi-step-guides/builders-registration), which requires registration where building work needs a building permit and has a value of \"$50,000 or more if the work relates to a Class 10a building (such as a private garage, shed or carport); or $20,000 or more for other types of building work\". The incidental-structure exclusion is from [Do I need to be a registered building contractor?](https://www.wa.gov.au/government/publications/do-i-need-be-registered-building-contractor). Owner-builder scope and obligations are from the WA Government's [owner-builder approval](https://www.wa.gov.au/organisation/service-delivery/owner-builder-approval) page (last updated 16 September 2026), which states that \"an owner-builder assumes the responsibilities, risks and liabilities of a professional builder\" and that selling an owner-built dwelling within seven years of the building permit is an offence without home indemnity insurance. The insurance requirement is from Building and Energy's [home indemnity insurance](https://www.wa.gov.au/system/files/2025-11/2510324_home_indemnity_insurance.pdf) guidance. Thresholds change, so confirm current requirements before relying on them for a particular job."
        },

        { h2: "Permits, planning approval and engineers" },
        {
          p: [
            "An extension is building work under the Building Act 2011 and needs a building permit before it starts. The permit is issued through your local government, and in most cases, once the work is worth more than $20,000, only to a registered builder or an approved owner-builder.",
            "Planning approval is a separate question. The City of Vincent's guidance is a typical example: a planning application is generally needed where the council's town planning scheme requires one, or where the design varies from the Residential Design Codes (the R-Codes) on things like setbacks or height. An extension that fits within the R-Codes may need only the building permit. One that pushes a boundary setback may need both.",
            "If your house is heritage-listed, or sits in a heritage or character area, expect more scrutiny of anything visible from the street. The [heritage page](federation-heritage-restoration.html) has each Perth council's heritage lists and areas.",
            "Structural design comes with the permit. Councils need assurance that the structural design complies with the building standards, endorsed by a professional engineer. On an extension, that covers the new footings and any opening cut through the existing wall to join old and new."
          ]
        },
        {
          note: "The permit requirement is from Building and Energy's [Building Act 2011 Overview](https://www.wa.gov.au/system/files/2024-10/building_act_2011_overview.pdf), which states that \"building or demolition work requires a building permit or demolition permit unless specifically exempted\". The planning summary is the City of Vincent's [Renovate your property](https://www.vincent.wa.gov.au/your-home/property/my-property.aspx) guidance, which says building permits are required for \"additions or alterations to existing buildings\", that \"in most cases, when the estimated total value of work is more than $20,000 (except Class 10a), a building permit can only be issued to a registered builder or an owner-builder\", and that a planning application is generally required where a town planning scheme requires one or where there are \"one or more variations to the Residential Design Codes\". Each council applies its own scheme, so check with yours. The structural certification example is the [City of Perth's Certificate of Structural Sufficiency](https://perth.wa.gov.au/en/forms-and-payments/building-planning-and-development/building-permits-licences-and-approvals/certificate-of-structural-sufficiency)."
        },

        { h2: "Making the extension look like it belongs" },
        {
          p: [
            "Most of the visible success of a brick extension is matching, and Building and Energy's guide to standards and tolerances is realistic about it. Where matching masonry in alteration work is not reasonably possible, it expects a practical approach. It also accepts that a perfect mortar colour match may not be possible, and that differences may lessen over time.",
            "The guide's suggested fix is worth knowing at the design stage rather than after. Where the new brick will not match closely, put a physical break, such as a door, a window, a downpipe or a separating joint, where new meets old, so the eye reads two parts rather than one wall with a mismatched patch. Planned early, this costs nothing. Discovered once the walls are up, it is a compromise.",
            "The brick itself is the hard part on older Perth houses. Older brick is often a different size to current brick and may no longer be made, which is the same problem as an infilled doorway on a larger scale. The [bricking up page](bricking-up-and-new-openings.html) explains why patches show and what reduces it. The [heritage page](federation-heritage-restoration.html) covers who makes brick in Western Australia. For new work, the guide expects brick for the building to come from the same batch where practicable, so order enough at the start rather than topping up later."
          ]
        },

        { h2: "Where the new brickwork meets the old" },
        {
          p: [
            "The extension sits on new footings, designed to the site's soil classification and conditions. Building and Energy's guide accepts that a properly designed footing system still moves within acceptable limits, and that this movement can cause minor cracking. The joint between a new structure and an old one is where that movement shows first.",
            "So how the walls join is a design decision, not something settled on site on the day. Where the design calls for a control joint, a deliberate flexible break in the brickwork, it has to run through the full thickness of the masonry and be sealed to the masonry standard, AS 3700. A control joint that is left out, or only cut into the face, is a defect under the guide, and the straight crack it eventually becomes is the usual result.",
            "On a Perth double brick house there is a second consideration. The existing external wall is usually structural, so opening it up to join the extension is structural work with a lintel, propping and engineering behind it, not a matter of knocking a hole through. The [bricking up and new openings page](bricking-up-and-new-openings.html) covers how that is done.",
            "Floor levels are part of the same join. Unless the plans say otherwise, the guide treats new floor levels in an extension that do not match the existing floor as a defect. Check the levels are on the drawings."
          ]
        },
        {
          note: "Masonry matching, the advice to use a door, window, downpipe or joint to break the visual impact, same-batch brick for new work, footing movement, control joints and floor levels are from Building and Energy's [Western Australia Guide to Standards and Tolerances 2019](https://wa.gov.au/system/files/2024-11/guide_to_standards_and_tolerances_2019_wa_17521.pdf): sections 3.05 and 3.06 (blending and matching of masonry), Explanatory note 2A (footing systems and movement), 3.03 (control joints, which are defective \"if they do not extend through the full thickness of masonry skin\" or are not sealed in accordance with AS 3700) and 2.07 (finished floor levels)."
        },

        { h2: "Before work starts: the condition of the existing house" },
        {
          p: [
            "An extension joins onto a house that already has its own problems: cracks, a corroding lintel, failed pointing, damp. The guide recommends that before new work starts, the builder tells the owner about any existing conditions that could affect the standard of the new work. It also recommends that the builder and owner agree in the contract, or in a written variation, what repairs to the existing building are needed first.",
            "That is worth insisting on. A crack in the old wall that predates the extension otherwise becomes an argument about whether the extension caused it. Photograph the existing walls before work starts, and get any repairs priced and agreed in writing. If the existing walls need attention, the [brick repairs page](brick-repairs-crack-stitching.html) and the [lintel page](lintel-repair-replacement.html) cover the usual culprits."
          ]
        },
        {
          note: "From Item I, Renovations, alterations and extensions, in the [Western Australia Guide to Standards and Tolerances 2019](https://wa.gov.au/system/files/2024-11/guide_to_standards_and_tolerances_2019_wa_17521.pdf), which recommends that \"before starting new work, the builder informs the owner of any potential circumstances and conditions of the existing building that may have a detrimental effect on the standard of the new building work\"."
        },

        { h2: "Garage and carport conversions" },
        {
          p: [
            "Turning a garage or carport into a bedroom, study or living area changes it from a non-habitable space to a habitable room, and the rules change with it. The City of Vincent, for example, lists conversion to a habitable room among the works that usually need a building permit.",
            "The ceiling is often the first thing that rules a conversion in or out. Under the National Construction Code, a habitable room other than a kitchen needs a floor-to-ceiling height of at least 2.4 metres, while a garage only needs 2.1 metres. A garage built to the lower figure may need its roof or ceiling reworked before it can become a bedroom.",
            "Bricking in a carport adds new walls where there were none, which means footings and a structural design for those walls. It is closer to a small extension than to a bricking-up job, and it should be quoted that way."
          ]
        },
        {
          note: "Room heights are from clause 10.3.1 of the [NCC 2025 Housing Provisions, Part 10.3](https://ncc.abcb.gov.au/editions/ncc-2025/adopted/housing-provisions/10-health-and-amenity/part-103-room-heights), which sets a minimum of 2.4 m \"in a habitable room excluding a kitchen\" and 2.1 m for a garage. The same figures appear in the NCC 2022 edition, which WA permit applications may still use during the transition to NCC 2025. The permit example is the City of Vincent's [Renovate your property](https://www.vincent.wa.gov.au/your-home/property/my-property.aspx) guidance. Other habitable-room requirements apply as well, such as light, ventilation, damp-proofing and energy efficiency. Your council or building surveyor will set them out for your design."
        },

        { h2: "What moves the price" },
        {
          p: [
            "No figures here. An extension price depends on the design, the site and the builder's margin as much as on the brickwork, and a number borrowed from elsewhere would mislead more than it helped. What moves the brickwork part of it:",
          ]
        },
        {
          ul: [
            "**Double brick or a single leaf.** Two structural leaves is twice the brickwork of a veneer skin.",
            "**Matching the existing brick.** Off-the-shelf brick, a close current range, or salvage that takes time to find.",
            "**Joining old to new.** Opening up a structural external wall means a lintel, propping and engineering.",
            "**Access.** A narrow side path, or no room for a pallet drop, slows everything down.",
            "**The existing house.** Repairs that have to happen before the new work can tie in."
          ]
        },

        { h2: "Frequently asked questions" },
        {
          faqs: [
            {
              q: "Do I need a registered builder for a brick extension in Perth?",
              a: "If it needs a building permit and is worth $20,000 or more, yes. In Western Australia, that work has to be done by a registered building contractor unless you hold owner-builder approval, and the bricklayer works under the builder. Fences, free-standing walls and retaining walls are classed as incidental structures and are the exception."
            },
            {
              q: "Do I need council approval to build an extension?",
              a: "You need a building permit from your local government before work starts. You may also need planning approval, generally where your council's planning scheme requires it or where the design varies from the R-Codes, for example on a boundary setback. Heritage-listed homes and heritage areas face more scrutiny. Ask your council early, before the design is final."
            },
            {
              q: "Will the new bricks match my house?",
              a: "Sometimes closely, sometimes not. It depends on whether your brick is still made and in what size. Where a close match is not possible, WA's guide to standards and tolerances expects a practical approach: putting a door, window, downpipe or joint where new meets old, so the difference reads as intentional. Salvaged brick is often the best match for an older house."
            }
          ]
        },
        { p: "To talk through an extension, send the details through [the enquiry form](#enquiry) or call (08) 9516 1337. If the job needs a registered builder, we will say so and point it to the right fit." },
        {
          form: {
            headline: "Tell us about the extension",
            preset: "Brick extension or addition",
            placeholders: {
              size: "e.g. single-room extension off the back of a 1970s double brick house, face brick to match, plans not drawn yet"
            },
            extraFields: [
              {
                name: "buildingAge",
                label: "Roughly how old is the house?",
                type: "select",
                required: false,
                after: "size",
                options: ["Pre-1940", "1940-1980", "Post-1980", "Not sure"]
              }
            ]
          }
        },

        { h2: "Related" },
        {
          ul: [
            "[Bricking up openings and new doorways](bricking-up-and-new-openings.html)",
            "[Perth brickwork cost guide](brickwork-cost-guide.html)",
            "[Brick restoration in Perth](brick-restoration-perth.html)",
            "[Lintel repair and replacement in Perth](lintel-repair-replacement.html)",
            "[About Perth Brickwork](about.html)"
          ]
        }
      ]
    },

    {
      page: "brick-restoration-perth.html",
      name: "Brick restoration",
      shortName: "Restoration",
      serviceType: "Brick restoration",
      shortDescription: "Bringing tired brickwork back: cleaning, repointing, replacing damaged bricks and fixing what lets water in. What order to do it in, and what acid washing can damage.",
      metaTitle: "Brick Restoration Perth | Cleaning, Repointing & Repairs",
      metaDescription: "Brick restoration in Perth: what it covers, the order to do it in, how careless acid washing stains brick, and what to check on a quote.",
      headline: "Brick restoration in Perth",
      subheadline: "Cleaning, repointing and repairing tired brickwork, in the right order, without causing new damage on the way.",
      ctaText: "Tell us about the wall",

      blocks: [
        { credit: "Researched and written by Brad, Perth Brickwork. Sources cited inline. Last reviewed 8 October 2026." },

        {
          lead: [
            "Brick restoration means bringing tired brickwork back into good condition: fixing whatever is letting water in, replacing failed mortar, replacing damaged bricks and cleaning the face. On most Perth houses it is a combination of those jobs rather than one, and the order you do them in matters more than any single product.",
            "This page is about ordinary brick houses rather than period homes. If yours is a federation or inter-war house with tuckpointing, or is heritage-listed, the [federation and heritage restoration page](federation-heritage-restoration.html) is the one you want."
          ]
        },

        { h2: "What brick restoration actually covers" },
        {
          ul: [
            "**Fixing the water first.** Overflowing gutters, reticulation spraying the wall, garden beds built up against it, a bridged damp proof course. Salt attack, fretting and efflorescence all need water moving through the wall, and restoring a wall that stays wet only buys time.",
            "**Repointing.** Raking out failed mortar and replacing it with a mortar suited to the wall. See [brick repointing in Perth](tuckpointing-repointing.html).",
            "**Replacing damaged bricks.** Cutting out spalled, fretting or cracked bricks and replacing them with a matching brick. See [brick repairs in Perth](brick-repairs-crack-stitching.html).",
            "**Crack repair.** Diagnosing why a crack opened before deciding how to close it, sometimes with crack stitching. Also on the [brick repairs page](brick-repairs-crack-stitching.html).",
            "**Lintels.** Replacing the corroded steel over windows and doors that is lifting the brickwork above. See [lintel repair](lintel-repair-replacement.html).",
            "**Cleaning.** Removing staining, efflorescence and old mortar smears without creating new stains. Covered below, because it is where most restoration damage is done."
          ]
        },

        { h2: "Brick wall maintenance: start with what the wall is telling you" },
        {
          p: [
            "The City of Fremantle publishes an inspection checklist for owners of older buildings. Most of its masonry questions are worth asking of any brick house, whatever its age. Walk around the house, and if you can, do it again in heavy rain, when you can see where the water actually goes."
          ]
        },
        {
          ul: [
            "Is water running down the walls from gutters or downpipes that overflow?",
            "Does the reticulation spray the base of the walls?",
            "Are garden beds or paving built up against the walls, or above the damp proof course?",
            "Is there cracking, often stepping around the bricks?",
            "Is mortar missing from the lower parts of the walls, or patched with grey cement?",
            "Are there white salts on the surface, or a damp band with a tide line near the base?",
            "Is there steel in the brickwork, such as a lintel, that is rusting and expanding?"
          ]
        },
        {
          p: [
            "The checklist's advice on what to do next applies just as well: make a written plan, deal with the most urgent things first, and start with basic maintenance such as cleaning the gutters. A wrong diagnosis, the same sheets warn, can lead to unnecessary work and damage. That is the case for knowing what is wrong before anyone quotes a fix."
          ]
        },
        {
          note: "The questions are adapted from the City of Fremantle's [Technical Advice Sheet 2: Checklist for inspection](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Heritage-Building-Conservation-Technical-Advice-Sheet-2-Checklist-for-inspection.pdf). The advice to make a written plan, put urgent things first and start with basic maintenance, and the warning that \"a wrong diagnosis can lead to unnecessary work and damage to the building\", are from [Technical Advice Sheet 1: Introduction to good conservation practice](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Heritage-Building-Conservation-Technical-Advice-Sheet-1-Introduction-to-good-conservation-practice.pdf). Both sheets were written for heritage buildings; the questions used here are the ones about water and masonry that apply to brick walls generally."
        },

        { h2: "Restore or rebuild?" },
        {
          p: [
            "Most tired brickwork does not need rebuilding. Mortar is designed to be the sacrificial part of a wall, and a wall with failed pointing, some damaged bricks and staining is a maintenance job, not a structural one.",
            "Rebuilding a section becomes the answer when the wall itself is unsound: it is leaning, bulging, or moving along a crack that keeps opening. That is an engineer's diagnosis, not a bricklayer's guess. The [brick repairs page](brick-repairs-crack-stitching.html) explains how to read a crack and when to get an engineer first.",
            "On an older house, the conservation approach in the City of Fremantle's advice sheets is a sensible default whether or not the house is heritage-listed: keep as much of the original material as possible, and repair rather than replace when you are unsure. Original brick cannot be bought again, and a rebuilt section built from new brick is the most visible kind of repair."
          ]
        },
        {
          note: "The guidance to keep as much original material as possible and to repair cautiously is from the City of Fremantle's [Technical Advice Sheet 1](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Heritage-Building-Conservation-Technical-Advice-Sheet-1-Introduction-to-good-conservation-practice.pdf), written for heritage buildings. It is applied here as a general default, not as a rule for every wall."
        },

        { h2: "Cleaning brickwork: what acid washing can damage" },
        {
          p: [
            "Cleaning is the step most likely to make a wall look worse, and it is usually the last step, after any repointing and brick replacement. The traditional cleaner is hydrochloric acid, also known as muriatic acid or spirits of salts. Its job is to dissolve the cement in mortar, which is why it removes mortar smears. The brick industry's own cleaning manual warns that it has few other uses and should not be used on many stains at all.",
            "Used badly, it causes the stains people then pay to remove. The rules in that manual are specific:"
          ]
        },
        {
          ol: [
            "**Saturate the wall first.** The wall, and the brickwork below it, has to be thoroughly wet before any acid goes on, and kept wet ahead of it. The manual calls failure to saturate the wall a major cause of cleaning stains, and calls the idea that pre-wetting weakens the acid a myth.",
            "**Keep the acid weak.** The recommended maximum is 1 part acid to 20 parts water for light-coloured clay bricks, and 1 part to 10 for other clay bricks.",
            "**Keep it on the wall briefly.** The manual advises a shorter time on the wall for bricks made in Western Australia, or secondary staining can occur.",
            "**Test a small area first,** to check both that the method works and that it is not damaging the wall.",
            "**Go easy with the pressure cleaner.** Turbo or rotary heads damage brickwork and must not be used. A straight jet should never be used. Pressure that is too high, or a nozzle held too close, erodes bricks and mortar joints."
          ]
        },
        { h3: "Green, yellow and brown stains on cream brick" },
        {
          p: [
            "Light-coloured Perth brick has a particular problem. Midland Brick, a WA manufacturer, explains that vanadium salts occur naturally in light-coloured bricks, especially those from WA clay, and show up as green, yellow or reddish-brown staining. Using hydrochloric acid to remove mortar can trigger or worsen it. The cleaning manual adds that acid can turn vanadium black and make it harder to remove, so it should be dealt with before any acid goes on, using different chemicals altogether.",
            "A yellow to brown, rust-like stain that appears after cleaning is usually what the manual calls acid burn: iron oxide staining caused by incorrect acid use, such as skipping the pre-wetting or mixing the acid too strong. It is a known, avoidable result of bad cleaning, not a property of the brick.",
            "The white powder that brushes off is a different thing again. That is efflorescence, and it means water is moving through the wall. Brush it off dry, and look for the source of the water rather than reaching for acid. The [brick repairs page](brick-repairs-crack-stitching.html) covers it in more detail."
          ]
        },
        { h3: "Don't seal it, and don't paint it" },
        {
          p: [
            "On older walls, the last step people reach for after cleaning is a clear sealer, a coat of paint or a cement render, and the City of Fremantle's inspection advice says plainly that these should not be used on old walls. They stop the masonry drying out, and moisture trapped behind the face turns into fretting and spalling."
          ]
        },
        { h3: "Who should do the cleaning" },
        {
          p: [
            "Think Brick Australia, the clay brick industry body, runs a brick cleaning accreditation course, including in Perth at South Guildford. It covers identifying and treating stains, avoiding damage and handling chemicals safely. Asking whether the cleaner has done it, and how they plan to test, pre-wet and rinse, is a fair way to separate an experienced cleaner from someone with a pressure washer and a drum of acid."
          ]
        },
        {
          note: "The acid strengths, pre-wetting, dwell time for WA-made bricks, test areas, pressure-cleaning cautions and acid burn are from Think Brick Australia's Clay Masonry Cleaning Manual (Manual 13). The edition read was the December 2017 revision, [as hosted by Littlehampton Brick](https://littlehamptonbrick.com.au/wp-content/uploads/2024/09/manual-13-clay-masonry-cleaning-manual.pdf); the current edition is available to registered users from [Think Brick's technical manuals](https://thinkbrick.com.au/technical/manuals/technical-manuals). Vanadium staining in WA clay bricks and the warning that \"using hydrochloric acid to remove mortar or construction debris can trigger or worsen vanadium staining\" are from [Midland Brick's brick stains guide](https://www.midlandbrick.com.au/Brick-Cleaning-Stain-Removal) and its [vanadium fact sheet](https://www.midlandbrick.com.au/wp-content/uploads/2025/09/Product-Fact-Sheet-Vanadium.pdf). The advice against sealers, cement and modern paints on old walls is from the City of Fremantle's [Technical Advice Sheet 2](https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Heritage-Building-Conservation-Technical-Advice-Sheet-2-Checklist-for-inspection.pdf). The accreditation course and its Perth venue are from [Think Brick's brick cleaning FAQ](https://thinkbrick.com.au/brick-cleaning/faq/)."
        },
        /* TODO (Brad): Think Brick's accredited-cleaner directory said "coming soon"
           on 8 Oct 2026, so the page doesn't point to it. Link it once WA cleaners
           are listed. */

        { h2: "Matching brick and mortar" },
        {
          p: [
            "A restored wall with replaced bricks and new pointing will not look uniform on day one, and Building and Energy's guide to standards and tolerances says so. It accepts that a perfect mortar colour match may not be possible, and that differences may lessen over time. It also expects some variation in colour and texture between batches of brick.",
            "The brick is the harder part on an older house, because the original may no longer be made or may be a different size to current brick. Salvage from elsewhere on the same property is often the best match available. The [bricking up page](bricking-up-and-new-openings.html) explains why a patch shows and what reduces it. Mortar colour and joint profile matter as much as the brick, and the [tuckpointing and repointing page](tuckpointing-repointing.html) covers matching the mortar to the wall."
          ]
        },
        {
          note: "From section 3.05, Blending and matching of masonry: repair work, of Building and Energy's [Western Australia Guide to Standards and Tolerances 2019](https://wa.gov.au/system/files/2024-11/guide_to_standards_and_tolerances_2019_wa_17521.pdf): \"A perfect colour match may not be possible and differences may diminish over time.\""
        },

        { h2: "Heritage homes: check your council first" },
        { p: "If your house is on a council heritage list, or sits in a heritage or character area, work visible from the street may need your council's approval before it starts. The work itself is not necessarily different, but the approval pathway is. The [federation and heritage page](federation-heritage-restoration.html) lists each Perth council's heritage lists and areas, and covers lime mortar and reinstating tuckpointing." },

        { h2: "What moves the price" },
        {
          p: [
            "Not a price list. A restoration quote is the sum of several jobs, and its size depends on things a page cannot see. What moves it:"
          ]
        },
        {
          ul: [
            "**How much of the wall needs repointing,** and whether it is lime or cement mortar.",
            "**How many bricks need replacing,** and whether a match is available new or has to be salvaged.",
            "**Access.** Scaffolding on a two-storey wall, or a tight side path, adds cost before any brickwork happens.",
            "**Staining.** Vanadium, acid burn or old paint each need their own treatment, sometimes more than one pass.",
            "**What is causing the damage.** Gutters, drainage and reticulation are usually other trades, and fixing them is part of the job even if it is not part of the brickwork quote."
          ]
        },

        { h2: "What to ask before you accept a quote" },
        {
          ol: [
            "**What do you think is causing the damage,** and does your price fix the cause or only the symptom?",
            "**Which bricks are you replacing, and where is the matching brick coming from?**",
            "**What mortar are you repointing with,** and how are you matching its colour and joint profile?",
            "**How will you clean it?** Ask about the test area, pre-wetting, the acid strength and the pressure equipment.",
            "**What is not included?** Gutters, drainage, scaffolding and making good are the usual gaps."
          ]
        },

        { h2: "Frequently asked questions" },
        {
          faqs: [
            {
              q: "What does brick restoration involve?",
              a: "Usually several jobs together: fixing whatever is letting water into the wall, repointing failed mortar, replacing spalled or cracked bricks, and cleaning the face. On a house with structural cracking or rusted lintels, those come first. The order matters, because cleaning and repointing a wall that is still getting wet only buys time."
            },
            {
              q: "Is acid washing safe for my bricks?",
              a: "It can be, done properly. Done badly, it causes the staining it is meant to remove. The brick industry's cleaning manual requires the wall to be saturated first, the acid kept weak, and a shorter time on the wall for WA-made bricks. On light-coloured brick, Midland Brick warns that hydrochloric acid can trigger or worsen green and yellow vanadium staining. Ask any cleaner how they handle all of those."
            },
            {
              q: "Should I seal or paint my brickwork after it is restored?",
              a: "On an older wall, no. The City of Fremantle's advice is that clear sealers, cement renders and modern paints should not be used on old walls, because they stop the masonry drying out. Moisture trapped behind the face is what causes fretting and spalling in the first place."
            }
          ]
        },
        { p: "To get a restoration job looked at, send the details through [the enquiry form](#enquiry) or call (08) 9516 1337. Photos help: say in the form that you have them, so the bricklayer can ask for them." },
        {
          form: {
            headline: "Tell us about the wall",
            preset: "Brick restoration",
            placeholders: {
              size: "e.g. front and side walls of a 1960s double brick house, mortar crumbling at the base, some bricks spalling, old cleaning stains"
            },
            extraFields: [
              {
                name: "buildingAge",
                label: "Roughly how old is the building?",
                type: "select",
                required: false,
                after: "size",
                options: ["Pre-1940", "1940-1980", "Post-1980", "Not sure"]
              }
            ]
          }
        },

        { h2: "Related" },
        {
          ul: [
            "[Tuckpointing and repointing in Perth](tuckpointing-repointing.html)",
            "[Brick repairs and crack stitching in Perth](brick-repairs-crack-stitching.html)",
            "[Federation and heritage brick restoration in Perth](federation-heritage-restoration.html)",
            "[Lintel repair and replacement in Perth](lintel-repair-replacement.html)",
            "[About Perth Brickwork](about.html)"
          ]
        }
      ]
    },

    {
      page: "federation-heritage-restoration.html",
      name: "Federation and heritage brick restoration",
      shortName: "Heritage",
      shortDescription: "Heritage and federation-era brick restoration in Perth, including reinstating lost tuckpointing and matching salvaged period brick.",
      serviceType: "Heritage brick and mortar restoration",
      metaTitle: "Heritage Brickwork Perth | Reinstating Lost Tuckpointing",
      metaDescription: "Heritage brickwork in Perth: reinstating tuckpointing on federation-era homes, matching period brick, lime mortar, and council heritage rules.",
      headline: "Heritage brickwork and tuckpointing reinstatement in Perth",
      subheadline: "Reinstating tuckpointing that's been repointed over, matching salvaged period brick, and what your council's heritage rules mean for the work.",
      ctaText: "Tell us about your heritage home",
      image: {
        src: "images/tuckpointed-brickwork-detail.jpg",
        alt: "Close-up of tuckpointed brickwork: fine pale ribbons run along each joint of the upper courses, with untreated brickwork below",
        width: 1000,
        height: 650
      },

      blocks: [
        { credit: "Researched and written by Brad, Perth Brickwork. Sources cited inline. Last reviewed 28 July 2026." },

        {
          lead: [
            "Perth has a genuine stock of federation-era and inter-war brick housing, old enough now that its original lime mortar is at or past the end of its life, and old enough that plenty of it has already had at least one well-meaning repair done to it the wrong way.",
            "This page is about the things that come up specifically on a heritage or federation-era home: reinstating tuckpointing someone repointed over, matching brick that is no longer made, and working within whatever heritage or character area rules your council applies to your street."
          ]
        },

        { h2: "Tuckpointing on heritage homes" },
        {
          p: [
            "Tuckpointing is the decorative finish most often lost on Perth's federation-era and inter-war facades: a joint filled with mortar coloured to match the brick, with a fine contrasting ribbon on top. For what it is, where it came from and how it is done, see [what tuckpointing is and how it is done in Perth](tuckpointing-repointing.html).",
            "On a heritage home the job is usually getting back a finish that has been lost, and that is what this section covers."
          ]
        },

        { h3: "Reinstating a lost tuckpoint" },
        {
          p: "If a tuckpointed facade has been repointed flat by someone who did not recognise what it was, the original finish is gone, but it can be reinstated. That is restoration work rather than maintenance, priced by the metre of joint the same way tuckpointing itself is, and it is worth asking specifically to see a reinstatement job rather than any tuckpointing job - matching a new ribbon to a hundred-year-old facade's existing weathered colour and texture is a harder colour-matching exercise than tuckpointing a plain new wall."
        },

        { h2: "Perth brick: what it is made of and where it comes from" },
        {
          p: [
            "Useful background if you are matching brick for a restoration, because the answer to \"can you match it\" depends entirely on what you have.",
            "Most Perth brick is **fired clay**. Clay is dug, formed (extruded and wire-cut for most modern brick, pressed for others), dried, then fired in a kiln to well over a thousand degrees, which vitrifies it into a hard permanent ceramic. Firing temperature and clay chemistry set the colour, the density and the durability, which is why two bricks that look similar can weather very differently.",
            "Colour comes mostly from iron content and from kiln atmosphere rather than from anything added. Iron-rich clay fired in an oxygen-rich kiln gives the familiar reds and red-browns. Lower iron content gives the creams and buffs. Reduced-oxygen firing gives the manganese-dark and blue-grey ranges. Longer or hotter firing darkens and hardens the result, which is where the ambers, chocolates and near-blacks come from. The Perth palette that follows from this is heavy on red, terracotta, red-brown and brown, with cream, buff and sandy tones common in mid-century housing, and greys, charcoals and whites dominating contemporary work.",
            "There is also a **limestone** tradition in Perth that sits alongside the brick one, because the Swan Coastal Plain has abundant limestone close to the surface. That is a different trade with different contractors, which is why limestone retaining work is not covered here."
          ]
        },

        { h3: "Who makes brick in Western Australia" },
        {
          p: [
            "The WA market is concentrated among a small number of manufacturers, and ownership has shifted recently. **Midland Brick**, long associated with the Middle Swan area on Swan Valley clay reserves, was owned by Boral before being sold to a Perth property consortium and then acquired by the WA-based **Buckeridge Group of Companies (BGC)** in 2021 - a deal the ACCC reviewed and did not oppose. **Austral Bricks**, the brand of ASX-listed **Brickworks Limited**, also manufactures in WA through a separately registered WA entity, alongside its national distribution. **PGH Bricks & Pavers**, owned by **CSR Limited**, manufactures only on the east coast and is sold into WA rather than made here. None of the three has any commercial relationship with this site. Beyond the manufacturers there is a secondary trade in **salvaged and reclaimed brick**, which is where a heritage restoration usually has to go.",
            "That matters for one practical reason. Some brick types on older Perth homes are simply not made any more - the clay pit is closed, the kiln is gone, or the size is obsolete, since older brick is frequently a different dimension to the modern standard (metric bricks are specified to AS/NZS 4455.1, at a nominal 230 x 110 x 76mm) and will not course in with it. Matching then means salvage: finding genuine period brick of the right type, colour and size, in enough quantity, in reasonable condition. That is a sourcing problem before it is a bricklaying problem, it can add weeks, and it is a legitimate reason for a restoration quote to look expensive relative to the size of the patch.",
            "If you are getting a restoration quoted, ask directly whether they are matching new or matching salvaged, and ask to see the brick against your wall in daylight before it goes in. Colour matching under a shed light is how mismatches happen."
          ]
        },

        { h2: "Perth's federation and heritage suburbs" },
        {
          p: [
            "**Guildford.** One of the three original 1829 Swan River Colony settlements, alongside Perth and Fremantle, and it has the brick to show for it. The **Rose & Crown Hotel** on Swan Street, WA's oldest continuously operating hotel, is built of handmade brick laid in Flemish bond dating to 1841. The **Guildford Hotel**, a two-storey Federation Free Classical building from 1885-86, was largely destroyed by fire in 2008 and rebuilt behind its original facade - restoration work turned up handmade brick from the local convict depot under the plasterwork. James Street and Market Street carry the rest of the federation-era streetscape.",
            "**Mount Lawley.** Federation through to the inter-war building boom of the 1920s and 30s, when Mount Lawley, Inglewood and Maylands together added thousands of houses in Californian Bungalow and Spanish Mission styles. Beaufort Street is the clearest expression of the suburb's character now: heritage shopfronts and houses standing alongside a thoroughly modern cafe and bar strip, which is why the City of Vincent runs both heritage areas and a separate set of character areas rather than one blanket rule.",
            "**Fremantle.** Around 2,500 places on the City's own Heritage List, plus the West End separately on the state heritage register. It is the largest concentration of intact historic building stock this site speaks to - a whole port city's worth rather than a single heritage street or estate."
          ]
        },
        { p: "Two things worth knowing if your house is in a heritage or character area:" },
        {
          ul: [
            "Some Perth local governments have heritage listings or character area policies affecting what can be done to a street-facing facade, including repointing and rendering",
            "Heritage-appropriate work costs more and takes longer, and that is the point rather than a problem"
          ]
        },

        { h2: "Does your council have heritage or character area rules?" },
        {
          p: "The Heritage Act 2018 requires every local government in WA to record places of heritage significance in a Local Heritage Survey, and each council in the table below also keeps a Heritage List of individual places. Some designate heritage areas or character areas as well - whole streets or precincts with planning controls of their own. If your council is not in the table, its planning department can tell you whether your address is on its Heritage List or inside a heritage area."
        },

        { h3: "How this section was put together" },
        {
          p: [
            "Each card is drawn from that council's own published heritage page, Heritage List, Local Heritage Survey and heritage-area policies, and shows the date it was checked. Councils update these documents, so follow the link on the card for the current version.",
            "A listing tells you a place is protected. It does not tell you whether a particular repointing or restoration job needs approval: several councils say approval is needed for most works, or in most instances, rather than for all of them.",
            "This is not legal advice. Your council's answer is the authoritative one."
          ]
        },

        { h3: "Perth councils: heritage lists and heritage/character areas" },
        {
          /* `cards`, not `table`: same reasoning as the fence table on the fences
             page - long prose cells, first column becomes the card heading. */
          cards: {
            columns: ["Local Government", "Heritage list / Local Heritage Survey", "Named heritage or character areas", "Council heritage page", "Last checked"],
            rows: [
              ["City of Bayswater", "Places in the Local Heritage Survey graded Management Category 1 to 3 go on the City's Heritage List. Development approval is required for all demolition, alterations or other development affecting the heritage significance of a listed place or area.", "The Bayswater town centre and the Maylands town centre are designated heritage areas.", "https://www.bayswater.wa.gov.au/development/heritage/local-heritage-survey", "11/09/2026"],
              ["City of Fremantle", "The Heritage List carries around 2,500 places, and the Local Heritage Survey records more than 5,000. In most circumstances, development on a listed place or in a heritage area needs planning approval, so the City's heritage staff can assess the impact first.", "23 heritage areas, including Central Fremantle, North Fremantle, South Fremantle and Hilton.", "https://www.fremantle.wa.gov.au/planning-and-building/heritage/heritage-listings-and-areas/", "13/09/2026"],
              ["City of Nedlands", "The Heritage List forms part of Local Planning Scheme No. 3, gazetted April 2019.", "Four heritage areas are proposed - Clifton Street, Meriwa Street, Mountjoy Road and Tyrell Street - together with a draft Local Planning Policy 6.2: Heritage-Protected Places. In June 2024 Council removed part of Tyrell Street North, between Edward Street and Stirling Highway, from the proposal.", "https://yourvoice.nedlands.wa.gov.au/heritage-areas", "13/09/2026"],
              ["City of Perth", "A Heritage List of individual places of cultural heritage significance.", "Seven heritage areas are proposed, each with its own draft local planning policy: West End, William Street, Barrack Street, Hay Street Mall, East End, Pier Street, and Goderich Street in East Perth - a concentration of late 19th century houses between Bennett and Forrest Streets.", "https://yoursay.perth.wa.gov.au/lps3-heritage-areas", "13/09/2026"],
              ["City of South Perth", "Heritage List adopted by Council in October 2025, informed by the City's Local Heritage Survey 2025.", "The City's heritage page lists individual places rather than named heritage areas.", "https://southperth.wa.gov.au/development/planning/local-heritage", "13/09/2026"],
              ["City of Subiaco", "A Heritage List of individual places, with the Local Heritage Survey reviewed precinct by precinct - the West Subiaco Precinct was endorsed 28 June 2022 and the Daglish Precinct 27 August 2024.", "Ten heritage areas: Kershaw Street, Rokeby Road and Hay Street, Union and Redfern, Chesters' Subdivision, Duke Street, Kings Road, Hamersley Road Group, Sadlier and Redfern Street, Salisbury and Rupert Street, and Park Street, the most recent, adopted May 2024.", "https://www.subiaco.wa.gov.au/plan-build/build-renovate/heritage/heritage-listings", "13/09/2026"],
              ["City of Swan", "Heritage List under Local Planning Scheme No. 17, alongside a Local Heritage Survey - previously the Municipal Inventory of Heritage Places.", "Two heritage areas: Guildford-Mandoon, under a local planning policy adopted 5 October 2022, and Woodbridge, under the Woodbridge Conservation Precinct Local Planning Policy. Guildford is also on the State Register of Heritage Places.", "https://www.swan.wa.gov.au/plan-and-build/heritage", "13/09/2026"],
              ["City of Vincent", "Heritage List 2026, alongside the Local Heritage Survey 2026. Owners of a place on the Heritage List need development approval for most works.", "Three heritage areas - Harley Street, Janet Street, and Brookman and Moir Streets - and eleven character areas: St Albans Avenue, Carr Street, Boulevarde and Matlock Street, Florence Street, Prospect Place, Hammond Street, Strathcona Street, Wilberforce Street, Orange Avenue and Hope Street, Lacey Street, and Auckland Street. The City's Character Area Guidelines came into effect on 1 August 2026.", "https://www.vincent.wa.gov.au/plan-build/plan/design/heritage.aspx", "13/09/2026"],
              ["Shire of Peppermint Grove", "Heritage List and Local Planning Policy 3 - Heritage Places, alongside the Shire's Local Heritage Survey 2021. In most instances, building and demolition work on a Heritage List property needs development approval.", "The Shire's heritage page lists individual places rather than named heritage areas.", "https://www.peppermintgrove.wa.gov.au/development/important-information/heritage.aspx", "13/09/2026"],
              ["Town of Bassendean", "Development approval is required for all demolition, alterations or other development affecting the heritage significance of a place on the Heritage List. The Local Heritage Survey, previously the Municipal Heritage Inventory, was most recently amended 26 August 2025.", "Five heritage areas under Local Planning Policy No. 4 - Heritage and Character: Old Perth Road, Devon Road and Kenny Street, adopted 24 May 2022, and Earlsferry and Nurstead Avenue, adopted since.", "https://www.bassendean.wa.gov.au/develop-build/planning-development/heritage.aspx", "13/09/2026"],
              ["Town of Cambridge", "The Town's first Heritage List was adopted 27 November 2018 carrying 74 places, drawn from a Local Government Inventory of 118 places - now called a Local Heritage Survey. The List has been amended twice since, most recently 15 December 2020. Listing means planning approval is required for demolition and most development works.", "The Holyrood Street Conservation Area in West Leederville, covering Holyrood Street between Cambridge Street and Woolwich Street - the first heritage-listed street in the Town, with its own design guidelines dating to 2002. Applications for additions or new works within the precinct are referred to the Town's Heritage Architect.", "https://www.cambridge.wa.gov.au/Planning-Building/Planning/Planning-Rules/Heritage-Character", "11/09/2026"],
              ["Town of Claremont", "Local Heritage Survey and Heritage List, reviewed in 2014-15 and again in 2022, with Local Planning Policy 124 - Heritage and Local Planning Policy 123 - Retention of Residential Character. Demolition of any place on the Heritage List or the State Register needs development approval.", "Bay View Terrace Heritage Area (Local Planning Policy 208) and Claremont Crescent Heritage Area (Local Planning Policy 209).", "https://www.claremont.wa.gov.au/services/planning-and-building/heritage/heritage-places/", "13/09/2026"],
              ["Town of Cottesloe", "Heritage List under the Local Planning Scheme, alongside a Local Heritage Survey - previously called a Municipal Inventory - updated in 2025. Places on the Heritage List need development approval for most development works, and a Heritage Impact Statement may be required with the application.", "The Town's heritage page lists individual places rather than named heritage areas.", "https://www.cottesloe.wa.gov.au/develop-build/planning/heritage.aspx", "13/09/2026"],
              ["Town of East Fremantle", "Heritage List under Local Planning Scheme No. 3. The Local Heritage Survey grades places from Category A, Conservation Essential, to Category D, Recording Required.", "One heritage area: the George Street Designated Heritage Area, between East Street and Stirling Highway, under Local Planning Policy 3.1.6, adopted February 2020. It replaced the older George Street Precinct.", "https://www.eastfremantle.wa.gov.au/george-street-designated-heritage-area-policy.aspx", "13/09/2026"],
              ["Town of Mosman Park", "Local Heritage Survey, Heritage List and Local Planning Policy 34 - Management of Heritage Places, all adopted by Council on 27 August 2024. Places graded Category 1 or 2 go on the Heritage List, where any proposed modification, addition or demolition needs planning approval.", "The Town's heritage page lists individual places rather than named heritage areas.", "https://www.mosmanpark.wa.gov.au/build/planning-information/heritage/", "13/09/2026"],
              ["Town of Victoria Park", "Heritage List with Local Planning Policy No. 43 - Heritage List, alongside the Local Heritage Survey 2021 - previously the Municipal Heritage Inventory. In most instances, building and demolition work on a Heritage List property needs development approval, apart from some minor works, and may need a Heritage Assessment.", "The Town's heritage page lists individual places rather than named heritage areas.", "https://www.victoriapark.wa.gov.au/develop-and-build/planning/planning-policies-and-legislation/local-heritage.aspx", "13/09/2026"]
            ]
          }
        },
        /* TODO (Brad): this table is built from each council's published
           heritage documents, not from calling anyone. It deliberately has no
           "is repointing a street-facing facade approvable work" column - that
           answer needs phoning each council, and a guessed answer would be
           worse than none (same reasoning as the pricing tables). When you work
           through the sixteen councils, add it as a sixth column rather than a
           separate table. Only the federation/interwar-dense councils are
           covered - see notes/heritage-table-port-plan.md for the rest.

           Every row was traced to the council's own page or document on
           11-13 September 2026. Search-result summaries repeatedly stated
           Wikipedia's "N places heritage-listed, M on the State Register"
           figures as if they were council figures - don't reintroduce counts
           from anything but the council itself.

           Open discrepancy: City of Fremantle's heritage page says the Heritage
           List has "around 2,500" places, but its 2026 annual heritage update
           FAQ (mysay.fremantle.wa.gov.au) says "approximately 2,380". The row
           follows the page it links to. Worth a call to the City to settle.

           Vincent replaced its Character Retention Areas policy with separate
           Heritage Area Guidelines and Character Area Guidelines, the latter in
           effect 1 August 2026. Re-check Vincent first on any refresh. */

        {
          p: "If your address is on any of these lists, or inside a heritage or character area, check with that council's planning department before you commit to a repointing, rendering or restoration scope - the work itself is not necessarily different, but the approval pathway is."
        },
        { h2: "Working with lime mortar on an old wall" },
        { p: "The mortar science behind why an old wall needs lime rather than cement, and why a hard cement repoint damages a heritage facade instead of protecting it, is covered in full in the guide to [tuckpointing in Perth](tuckpointing-repointing.html) - the short version is that lime is the sacrificial, breathing part of the wall, and getting the mix wrong is the single most common way well-meaning restoration work does lasting damage to a heritage facade. For brick and mortar restoration on a house that is not heritage-listed, see the [brick restoration page](brick-restoration-perth.html)." },

        { h2: "What restoration costs in Perth" },
        {
          p: [
            "Not a price list, and deliberately so. Reinstating tuckpointing is priced by the metre of joint, like tuckpointing itself, and salvaged brick carries a sourcing cost on top of the bricklaying - neither number means anything without real Perth quotes behind them, logged by suburb, job type and date, not lifted from a competitor site or a national average. Until that exists, a made-up range would cost you more than it would save you.",
            "What actually moves the number on a heritage job: colour and texture matching for a tuckpointing reinstatement, how much genuine salvaged brick is available in the size and condition you need, and whatever your council's heritage approval pathway adds in time - rarely in bricklaying cost itself."
          ]
        },

        { h2: "What to ask before you accept a quote" },
        {
          ol: [
            "**Have you reinstated tuckpointing before, and can I see a finished job?**",
            "**What mortar mix are you using, and is it lime rather than cement?**",
            "**Are you matching new brick or salvaged brick, and have you checked it against my wall in daylight?**",
            "**Has my property's heritage or character area status been checked with the council?**"
          ]
        },

        { h2: "Frequently asked questions" },
        {
          faqs: [
            {
              q: "My house was tuckpointed and someone has repointed over it. Can it be fixed?",
              a: "It can be reinstated, but it is restoration work rather than maintenance and it is priced accordingly."
            },
            {
              q: "Do I need council approval to repoint or restore a heritage-listed home?",
              a: "Often, if the work is visible from the street and your property is on a council heritage list or in a character area - check with your council's planning department before you commit to a scope. The work itself is not necessarily different, but the approval pathway is."
            },
            {
              q: "Can salvaged brick always be matched for a heritage repair?",
              a: "Not always. Some older Perth brick types are no longer manufactured and are a different size to the modern standard, so matching means sourcing genuine period brick in the right colour, size and condition - which takes time and is a legitimate reason for a small heritage repair to cost more than it looks like it should."
            }
          ]
        },
        {
          form: {
            headline: "Tell us about your heritage home",
            preset: "Heritage or federation restoration",
            placeholders: {
              size: "e.g. federation-era home, tuckpointing repointed over flat on the front facade"
            },
            extraFields: [
              {
                name: "buildingAge",
                label: "Roughly how old is the building?",
                type: "select",
                required: false,
                after: "size",
                options: ["Pre-1940", "1940-1980", "Post-1980", "Not sure"]
              }
            ]
          }
        },

        { h2: "Related" },
        {
          ul: [
            "[Tuckpointing and repointing in Perth](tuckpointing-repointing.html)",
            "[Brick repairs and crack stitching in Perth](brick-repairs-crack-stitching.html)",
            "[Brick and rendered fences in Perth](brick-fences-boundary-walls.html)",
            "[Brick restoration in Perth](brick-restoration-perth.html)",
            "[About Perth Brickwork](about.html)"
          ]
        }
        /* TODO (Brad): staying with the illustrative tuckpointing hero image here
           too, rather than sourcing a real federation-streetscape photo. A real
           photo of a heritage-listed federation facade (with the owner's
           permission) would be a genuine upgrade for this page specifically if
           one is ever available. Decision recorded 28 July 2026, carried over
           when this page was split out of
           brick-repairs-repointing-tuckpointing.html on 28 August 2026. */
      ]
    },
    {
      page: "brick-fences-boundary-walls.html",
      name: "Brick and rendered fences",
      shortName: "Fences",
      shortDescription: "Front fences, boundary walls, piers, gate openings and letterboxes - plus the front fence height limit for your council.",
      serviceType: "Brick fence construction",
      metaTitle: "Brick Fence Perth | Cost, Repairs & Council Height Rules",
      metaDescription: "What a brick fence costs in Perth, why fences crack and when to repair one, the front fence height limit for your council, and what to check on a quote.",
      headline: "Brick and rendered fences in Perth",
      subheadline: "What they cost, what your council allows, and what to check on a quote.",
      ctaText: "Tell us about your fence",
      image: {
        src: "images/rendered-pier-on-brick-base.jpg",
        alt: "A rendered and capped fence pier sitting on a face brick base, with a low brick fence running back along the frontage",
        width: 1000,
        height: 610
      },

      blocks: [
        { credit: "Researched and written by Brad, Perth Brickwork, previously two years in the construction materials industry. Council fence provisions taken from each local government's own published policies, local laws and guidance. Last reviewed 3 October 2026." },

        {
          lead: [
            "A brick front fence is one of the few jobs where the quote should land close to the final price. The scope is visible, the length is measurable, and there is rarely anything hidden underground the way there is with retaining work.",
            "Most people are still surprised by the number, because a fence is not just the visible brickwork. There is a footing under it, piers at intervals through it, and if the ground falls away along your frontage, part of your fence is doing retaining work whether or not anyone called it a retaining wall."
          ]
        },

        { h2: "Is any of it retaining?" },
        {
          p: [
            "Settle this first, because it changes the build, the price and sometimes the approval position.",
            "**Level ground on both sides** and the wall holds up itself. It needs a footing sized for its own weight and for wind load, and no drainage behind it, because there is nothing behind it.",
            "**Higher ground on one side** and part of that wall is retaining soil. Heavier footing, drainage behind it, possibly engineering. Soil is a permanent load and it gets heavier when wet.",
            "Plenty of Perth blocks fall away toward the verge just enough for this to apply without the owner having thought of it that way. If you are not sure, take a photo from the side so the level difference is visible and mention it in the form.",
            "Where a fence is substantially retaining and built from limestone, which is the Perth default for retaining, that is a different trade with different contractors. This site covers brick and rendered fences only."
          ]
        },
        {
          image: {
            src: "images/fence-retaining-vs-freestanding-diagram.svg",
            alt: "Two labelled cross-section diagrams side by side. On the left, a brick fence on ground that is level on both sides, with a footing below ground and arrows showing wind pushing on the wall. On the right, a fence where the ground on the block side is higher than the verge, with arrows showing soil pressure increasing with depth against the buried part of the wall, a wider and deeper footing, gravel drainage behind the wall and a weep hole through it.",
            width: 1000,
            height: 580,
            mobile: { src: "images/fence-retaining-vs-freestanding-diagram-mobile.svg", width: 500, height: 1130 }
          }
        },

        { h2: "What a brick fence costs in Perth" },
        {
          p: [
            "Not a price list, and deliberately so. A low face brick fence, a rendered fence with piers, a higher boundary wall, a standalone letterbox and a pair of vehicle gate piers are all priced completely differently (the [brickwork cost guide](brickwork-cost-guide.html) explains the unit each is quoted in), and none of those figures mean anything without real Perth quotes behind them - logged by suburb, length, height, material and pier spacing, not lifted from a competitor site or a national average. Until that exists, a made-up range would cost you more than it would save you: a false anchor is worse than no anchor.",
            "What follows instead is what actually drives the number, so you can read any quote you get and know whether it makes sense."
          ]
        },

        { p: "Ready to get it looked at? [Send the length, height and suburb](#enquiry) and it goes to a bricklayer who covers your part of Perth, or call [(08) 9516 1337](tel:+61895161337)." },

        { h2: "What drives the price" },

        { h3: "1. Length and height" },
        { p: "They do not scale the same way. Length adds material and labour at a steady rate. Height adds disproportionately, because above a certain point the footing and pier spacing have to change, and above the local height limit you are into approval." },
        {
          image: {
            src: "images/brick-boundary-wall-with-gate-arch.jpg",
            alt: "A long masonry boundary wall along a street frontage: pale blockwork with red brick banding at one end, a red brick gabled gate arch part way along, and panels of vertically laid brick divided by piers beyond it",
            width: 1000,
            height: 650
          }
        },

        { h3: "2. Piers" },
        { p: "Piers are the thicker columns at intervals, and at gates and corners. They carry the lateral load, and spacing is a structural decision rather than a styling one. A quote noticeably cheaper than the others is sometimes a quote with fewer piers in it. Compare pier spacing before comparing totals." },
        {
          image: {
            src: "images/face-brick-fence-pier-capping.jpg",
            alt: "A face brick front fence meeting a rendered pier with a moulded cap on top",
            width: 1000,
            height: 607
          }
        },

        { h3: "3. The footing" },
        {
          p: [
            "Under every fence is a footing, and on anything above a low garden wall it is a meaningful share of the cost. It is also the part you cannot inspect once the job is done.",
            "Two things worth understanding about the concrete in it. Its strength comes from the mix design, and water added on site to make it easier to place reduces that strength. That is a normal question to ask and not a difficult one to answer. And a footing is sized to the wall, the wind load and the ground it sits on, governed by **AS 3700** (masonry structures, which covers freestanding fences and walls) and **AS 2870** (residential footings, which classifies the site's soil reactivity), not to a rule of thumb. That is why a quote given without anyone looking at the ground is a guess."
          ]
        },
        {
          image: {
            src: "images/brick-fence-under-construction.jpg",
            alt: "A brick front fence part way through construction, with the concrete footing visible along its base and a pallet of bricks alongside",
            width: 1000,
            height: 617
          }
        },
        { h3: "4. Materials and finish" },
        { p: "Face brick or rendered brick. Rendered is two trades rather than one, which is most of why it costs more up front." },
        {
          image: {
            src: "images/face-brick-wall-against-rendered-wall.jpg",
            alt: "A low face brick wall capped with a header course, returning at a corner where it butts against a painted rendered wall, with a steel palisade fence above and a concrete footpath alongside",
            width: 1000,
            height: 650
          }
        },

        { h3: "5. Gates and openings" },
        /* TODO (Brad): add a real photo of a vehicle gate opening with piers, for scale,
           once one exists. Deliberately shipped without one rather than an illustrative
           stock/generated image — see README "images currently on the site are illustrative". */
        { p: "Every opening needs piers either side, and a lintel or arch over it if covered. Vehicle gate openings are the expensive ones, because the piers carry gate loads and often the motor and hardware too. Those costs have nothing to do with brickwork and are frequently quoted by a different trade." },

        { h3: "6. Demolition and disposal" },
        { p: "Removing an existing fence is a separate line. So is getting the rubble and spoil off site. Ask whether both are in the quote, separately." },

        { h2: "What is under the fence: footings, concrete and Perth soil" },
        {
          p: [
            "The footing is the part of a fence you pay real money for and never see again. It is also the part that decides whether the wall is still straight in twenty years, so it is worth understanding what is actually being bought.",
            "A freestanding wall has a problem that a house wall does not. A house wall is braced - it is tied into floors, roof and return walls in both directions. A fence stands on its own and is loaded sideways by wind. Structurally it behaves as a **cantilever**: a vertical beam fixed at the bottom and free at the top, resisting a horizontal push. Everything about how a fence is built follows from that."
          ]
        },

        { h3: "Why the concrete mix matters" },
        {
          p: [
            "Concrete is cement, coarse aggregate, sand, and water. The cement and water react chemically (**hydration**), and that reaction is what produces strength. The aggregate is inert filler that gives the material its bulk and stiffness, and it is the cement paste binding it that does the work.",
            "The single most important number in concrete is the **water-to-cement ratio**. Enough water is needed for hydration, but any water beyond that leaves behind voids and capillary channels as it eventually evaporates, and those voids are where strength is lost and where moisture and salt later get in. Less water means stronger, denser, more durable concrete. More water means a weaker, more porous one.",
            "Here is why that is not academic. Wet concrete is easier to place and level, so there is a standing temptation to add water on site. A load delivered at a specified strength and then watered down in the chute can lose a meaningful share of that strength before it goes anywhere near the ground, and nothing about the finished job looks any different. Asking whether water is added on site is a normal, reasonable question and a competent contractor will answer it without taking offence.",
            "**Curing is not drying.** Hydration needs moisture to continue, and it continues for weeks. Concrete that dries out too fast in the sun stops gaining strength and cracks at the surface. On a hot, dry, windy Perth day the difference between concrete that is protected for the first few days and concrete that is not is a real difference in the finished product."
          ]
        },
        {
          p: [
            "Two other things belong in a footing conversation.",
            "**Reinforcement.** Concrete is strong in compression and weak in tension, so steel bar is placed where the tension is. In a fence footing that is usually a light cage or a run of bar, with **starter bars** projecting up into the piers to tie the wall to the footing. Without that connection you have a wall sitting on a footing rather than a wall fixed to one, and the cantilever does not work.",
            "**Cover.** Steel must sit with enough concrete around it, because concrete's alkalinity is what protects the steel from corroding. Bar laid too close to the surface, or dropped straight onto the ground, rusts. Rust occupies more volume than the steel it came from, and the expansion cracks the concrete off in sheets. On a coastal Perth site with salt in the air and salt in the groundwater, cover is not a detail."
          ]
        },

        { h3: "The ground you are building on" },
        {
          p: [
            "Perth is unusually varied for a single metropolitan area, and where your block sits changes the footing.",
            "Most of the metro area sits on the **Swan Coastal Plain**, which is broadly sand - the dune systems running roughly parallel to the coast, from the young coastal dunes through the limestone-based sands of the western suburbs to the older, leached grey sands further inland. Sand has a genuine advantage for building: it does not swell and shrink with moisture the way clay does, so it is dimensionally stable through the seasons. That is a large part of why Perth got comfortable building heavy double brick directly on the ground, and why footing movement is a smaller problem here than in cities founded on reactive clay.",
            "Sand has its own failure modes. Loose, uncompacted sand has low bearing capacity until it is compacted, it can be scoured or washed out where drainage concentrates, and a trench cut in dry sand does not hold its shape, which affects how a footing gets formed and how much concrete actually ends up in the ground.",
            "The eastern side of the plain and the **Swan Valley** carry more clay, and the **Darling Scarp and the foothills** (Kalamunda, Mundaring, parts of Swan and Armadale) bring in clay, gravel and laterite, plus slope. **Reactive clay** is the one that matters: it expands when wet and contracts when dry, so a footing sitting in it moves seasonally. That movement is the cause of a large share of the diagonal stepped cracking people go looking for answers about. A hills block and a coastal block are genuinely different engineering problems, and a fence contractor who quotes both the same way is not thinking about it.",
            "Slope brings the retaining question back. On a falling frontage, part of the wall is holding soil whether or not anyone called it a retaining wall, and soil is a permanent load that gets substantially heavier when saturated."
          ]
        },
        {
          note: "Geology: the Quindalup, Spearwood and Bassendean dune systems (coast to inland) and the clay-rich Guildford Formation to the east are described in [Geoscience Australia, Natural Hazard Risk in Perth, WA - Appendix D: Perth Basin Geology Review and Site Class Assessment](https://www.ga.gov.au/webtemp/image_cache/GA6548.pdf) (McPherson & Jones). Site classification: the stable-versus-reactive framework referenced above is AS 2870 (Residential slabs and footings), which classifies sites from Class A (most stable, typically sand) through to Class E and P (extremely reactive/problem sites). The regional pattern above is a general guide only: the class for any particular site is set by assessment, not by suburb." },

        { h2: "Wind load: why height costs more than length" },
        {
          p: [
            "This is the least intuitive thing about fence pricing and it explains most of the surprises.",
            "Doubling the length of a fence roughly doubles the material and the labour. It is close to a straight line. Doubling the **height** does not work like that at all, and the reason is the cantilever.",
            "Wind pushes on the face of the wall. A taller wall presents more area, so it catches more wind - that alone is proportional to height. But the force also acts further up, and what the footing has to resist is the **overturning moment**, which is the force multiplied by how high up it acts. Both terms grow with height at once, so the load at the base climbs much faster than the height does. On top of that, a taller wall is more slender, which brings in buckling and its own set of limits.",
            "The practical result: past a certain point the wall needs a bigger footing, more steel, closer piers, or thicker construction - sometimes all four, and sometimes an engineer. A 1.8 metre wall is not a 1.2 metre wall with a bit more brick on top. It is a different structure, and a quote that prices it as though it were is a quote that has not done the sums.",
            "This is also why **pier spacing is not decoration**. Piers are what carry the lateral load back down into the footing, and widening the spacing is the easiest invisible saving available to someone pricing keenly. Two quotes with different pier spacing are quotes for two different walls, and the cheaper one is the weaker one. Compare spacing before you compare totals - it is the most useful single question on the whole page.",
            "Perth's coastal exposure is a factor here too. A frontage a few streets from the ocean sees a wind environment that an inland sheltered lot does not, and it is a legitimate reason for two apparently identical fences to be engineered differently."
          ]
        },
        {
          note: "Wind loading on structures in Australia is governed by **AS/NZS 1170.2** (Structural design actions - Wind actions), and design of the masonry itself by **AS 3700**, already named above. Perth sits in the non-cyclonic wind region, well south of the cyclone-prone regions covering WA's northern and northwestern coast. There is no single wind speed, height threshold or pier-spacing figure that holds across the city: the wind region is broadly constant across the metro area, but **terrain category**, how sheltered or exposed a given frontage is, varies street to street. Pier spacing is a site-specific engineering calculation rather than a number you can look up." },

        { h2: "What is usually excluded from a fence quote" },
        {
          ul: [
            "Demolition of the existing fence",
            "Spoil and rubble removal",
            "Gates, motors and hardware",
            "Render and paint where a separate trade does it",
            "Engineering, if part of the wall is retaining",
            "Council approval fees and lodgement",
            "Reinstating lawn, verge and garden afterwards"
          ]
        },

        { h2: "The fixed costs: building permit fees and levies" },
        { p: "One part of a fence's cost is not a matter of opinion. Where a building permit is needed, the government fees are set by regulation, they are the same at every Perth council, and they are small next to the cost of the brickwork. They are worth knowing so that nobody can pad them." },

        { h3: "Does your fence need a building permit?" },
        {
          p: [
            "Under the Building Regulations 2012, a fence built in accordance with your council's fencing local law does not need a building permit. Where a council has no fencing local law, a masonry fence more than 0.75 metres high does need one. Many councils' local laws and guidance land in the same place for brick: the City of Joondalup, for example, says a building permit is needed for masonry fencing over 750mm.",
            "A building permit is a different thing from the planning rules in the council table further down this page. Those set how high and how solid a front fence can be. The building permit is about whether the wall is built to stand up. A fence can need either one, both or neither, so ask your council about both in the same phone call."
          ]
        },

        { h3: "What the permit costs" },
        {
          ul: [
            "**Application fee, uncertified** - where the council's own building surveyor checks the design: 0.32% of the estimated value of the work including GST, and never less than $121. The minimum applies to any fence valued up to about $37,800, which covers most domestic fences.",
            "**Application fee, certified** - where you have already paid a private building surveyor for a certificate of design compliance: 0.19% of the value, minimum $121. The private surveyor's own fee is on top of this and is not set by regulation.",
            "**Building Services Levy** - $61.65 for work valued at $45,000 or less, and 0.137% of the value above that.",
            "**Construction Training Fund levy** - 0.2% of the value, but only on work over $100,000. That threshold was $20,000 until projects starting on or after 1 July 2026, so a domestic fence now almost never pays it."
          ]
        },
        { p: "Worked through for an $18,000 fence on an uncertified application: 0.32% is $57.60, which is below the minimum, so the application fee is $121. Add the $61.65 levy and the statutory total is **$182.65**. Most domestic fences that need a permit land on exactly that figure. What it does not cover: engineering, if your council asks for a structural design; a planning application fee, if the fence also needs planning approval; and any charges a council adds of its own." },

        { h3: "If the fence also needs planning approval" },
        {
          p: [
            "A fence that goes beyond your council's height or see-through rules needs a development application, on top of any building permit. That fee is also set by regulation, but as a maximum: councils decide their own fee and can charge less, never more. For development costing up to $50,000, which covers almost any domestic fence, the maximum is **$147**. Between $50,000 and $500,000 it is 0.32% of the estimated cost.",
            "Building first and applying afterwards is expensive. If the fence has already been built, the maximum fee is the normal fee plus twice that again as a penalty, so $441 rather than $147 for a typical fence, and the council can still refuse it."
          ]
        },
        {
          note: "Permit fees are from Schedule 2 of the [Building Regulations 2012](https://legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_49614.htm/%24FILE/Building%20Regulations%202012%20-%20%5B04-ad0-00%5D.html?OpenElement), with the $121 minimum in force from 1 July 2026, and the fence exemption is Schedule 4, item 4. The same fees and the levy appear on the [City of Kalamunda's building fees page](https://www.kalamunda.wa.gov.au/building-development/building/building-fees), current as of 1 July 2026. The masonry example is from the [City of Joondalup's fencing guide](https://www.joondalup.wa.gov.au/kb/resident/street-fences-front-fences), and the training levy threshold is from the [Construction Training Fund](https://ctf.wa.gov.au/levy). Statutory fees usually change on 1 July, so confirm the current figure with your council when you apply. Development application fees are the maximums in items 1 and 2 of Schedule 2 of the [Planning and Development Regulations 2009](https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_49204.pdf/%24FILE/Planning%20and%20Development%20Regulations%202009%20-%20%5B01-m0-00%5D.pdf?OpenElement), and regulation 47 lets each council set its own fee up to them."
        },

        { h2: "How to compare three quotes properly" },
        { p: "Three quotes only compare if they describe the same wall, and most of the time they do not." },
        {
          ol: [
            "Line up the physical spec first: height, length, footing depth and width, pier spacing",
            "Check what each has excluded, using the list above",
            "Only then compare the totals",
            "Ask the cheapest quote what it has assumed about footings and pier spacing, because that is usually where the difference is"
          ]
        },
        { p: "A quote thirty per cent below the others is rarely a bargain. It is usually a different wall." },
        { p: "Send us the length, height and suburb of your fence through [the enquiry form](#enquiry) and it goes to a bricklayer who can tell you what their quote includes, so you can line it up against the others." },

        { h2: "Do you need approval for a front fence in Perth?" },
        { p: "Usually above a certain height. The starting point is a statewide standard in the R-Codes, but each council can vary it, and Perth metro's thirty or so local governments don't all set the same rules." },

        { h3: "How this section was put together" },
        {
          p: [
            "Each card below is drawn from that council's own current fence policy, fencing local law or fence guidance page, and shows the date it was checked. Councils update these documents, so follow the source link on the card for the current version.",
            "Planning approval and a building permit are separate. Planning approval is about how high and how solid the fence is. The building permit is about whether a masonry wall is built to stand up. Each card covers both where the council's own guidance does.",
            "This is not legal advice. Your council's answer is the authoritative one. Confirm before accepting a quote."
          ]
        },

        { h3: "The state standard most councils start from" },
        {
          p: [
            "Where a council has no fence policy of its own, the Residential Design Codes apply. For most houses, under Part B of the R-Codes, a front fence in the primary street setback has to be see-through above 1.2m, measured from natural ground level on the street side. Solid pillars can be up to 1.8m high and 400mm x 400mm. Within 1.5m of where a driveway meets the street, or where two streets meet, nothing can be higher than 0.75m unless it is truncated.",
            "Part B sets no overall height limit for a front fence. Part C, which covers single houses coded R50 and above, caps front fences at 1.8m and allows pillars up to 450mm x 450mm. Councils are allowed to vary these rules through their own policies, which is why the cards below differ.",
            "Some council fence policies are older than the current R-Codes, which took effect in 2024. For most houses they still apply: the state only lets the new R-Codes override older council policies for Part C housing, not for single houses coded R40 and below."
          ]
        },
        {
          note: "From [Residential Design Codes Volume 1, 10 April 2026](https://www.wa.gov.au/system/files/2026-08/r-codes-volume-1-10-april-2026.pdf), clauses 5.2.4 and 5.2.5 of Part B and clause 3.6 of Part C. How older council policies carry over is set out in section 6.1 of the Western Australian Planning Commission's [Planning Bulletin 114/2024](https://www.wa.gov.au/system/files/2024-03/planning_bulletin_114_mar20242.pdf)."
        },

        { h3: "What is generally consistent" },
        {
          ul: [
            "There is a height above which a front fence needs planning approval",
            "There are sightline or truncation requirements near driveways and at corner lots, so drivers can see pedestrians when exiting",
            "Solid fencing above a certain height on a street frontage is often restricted, with visually permeable sections required above that height",
            "A wall on a shared boundary brings in the Dividing Fences Act 1961 (WA), which is a separate matter from council approval"
          ]
        },

        { h3: "Perth councils: front fence provisions" },
        {
          /* `cards`, not `table`: the cells here are long prose, and six columns
             of paragraphs can only side-scroll. Same data shape as a table —
             first column becomes the card heading. */
          cards: {
            columns: ["Local Government", "Height and approval", "See-through requirement", "Near driveways and corners", "Building permit for a brick fence", "Source", "Last checked"],
            rows: [
              ["City of Armadale", "Under the City's Fencing Local Law, a fence in the street setback of a residential lot can be up to 1.8m high. On a commercial lot, no fence is allowed forward of the building line.", "Above 1.2m.", "Truncated, or no higher than 0.75m, within 1.5m of where a driveway meets a public street and where two streets meet. A see-through fence that doesn't block a driver's view is exempt.", "Not needed for a front fence that complies with the City's Fencing Local Law 2011. A fence that doesn't comply needs the City to approve a variation to the local law first.", "https://assets.ctfassets.net/p4i5hqtl4d48/7BqkwLdYPO3J0v7US6JIWi/a12b3526d3bac2851049f566f5113211/Fencing_Local_Law_2011.pdf (Fencing Local Law 2011, last amended 2020); [What Can I Build?, undated](https://my.armadale.wa.gov.au/service/planning-and-building/building-services/what-can-i-build/)", "13/12/2026"],
              ["Town of Bassendean", "No planning approval is needed if the fence, including pillars and any retaining, is no higher than 1.8m, measured from the base of any retaining wall. Pillars no larger than 400mm x 400mm. No fibre cement, and no sheet metal in the primary street setback. Gates must be see-through and must not swing out over the street.", "Above 1.2m in the primary street setback.", "No higher than 0.75m within 1.5m of a driveway meeting a street, right-of-way or communal street, a right-of-way meeting a street, or two streets meeting.", "Needed for a masonry fence over 0.75m. A non-masonry fence up to 1.8m doesn't need one.", "https://bassendean.wa.gov.au/documents/906/residential-development-and-fences-(lpp12) (Local Planning Policy 12, reviewed March 2024); [Building or Altering a Residential Fence information sheet, undated](https://www.bassendean.wa.gov.au/Profiles/bassendean/Assets/ClientData/Document-Centre/Building_Services/Information_Sheets/Building_or_Altering_a_Fence__Building_Permit_.pdf)", "13/12/2026"],
              ["City of Bayswater", "Solid up to 1.2m, then about 50% see-through up to 1.8m, measured from street level. Planning approval is needed to go beyond that, such as solid sections over 1.2m or brick piers over 1.8m, and for any fence under estate, character or heritage controls. Fibre cement and Colorbond are not allowed on the primary street boundary.", "Above 1.2m. The City's fences page says roughly 50% open; its 2026 Fence Information Sheet says see-through above 1.2m without giving a figure.", "Solid parts no higher than 0.75m within 1.5m of where a driveway meets the front boundary, including a neighbour's driveway.", "Needed for any brick, stone or concrete fence over 0.75m.", "https://www.bayswater.wa.gov.au/home-and-property/renovating-your-home-or-property/fences-and-retaining-walls (Fences and Retaining Walls, undated); [Fence Information Sheet, 2026](https://www.bayswater.wa.gov.au/online-services/forms-and-publications/information-sheets/2026/fence-information-sheet)", "13/12/2026"],
              ["City of Belmont", "Development approval is needed if the fence is over 1.8m, isn't see-through above 1.2m, has pillars wider than 400mm, is in a heritage area under Local Planning Scheme No. 15, or is on a lot in a Special Development Precinct. Heights are measured from natural ground level on the street side.", "Above 1.2m, as the R-Codes define it.", "Over 0.75m within 1.5m of where a driveway meets the street boundary needs development approval.", "Needed for every front fence except masonry up to 0.75m or other materials up to 1.8m. Masonry fences need a structural engineer's design.", "https://www.belmont.wa.gov.au/build/demolishing-and-building/approval-for-buildings-and-structures/i-want-to-build/front-fence (Front fence, undated)", "13/12/2026"],
              ["Town of Cambridge", "Fences in the primary street setback must be open style, up to 1.8m above natural ground level, with piers up to 2.0m high and 0.4m wide.", "Open style means solid only up to 0.75m. Above that, at least 50% of the area between pillars must be open or see-through.", "Must meet the Town's driveway truncation guidelines: a 1.5m x 1.5m area beside a normal driveway, kept clear above 0.75m.", "The council's fence guidance doesn't say. Under the Building Regulations 2012, a masonry fence over 0.75m needs a building permit unless it is built to a council fencing local law, so ask the council's building team.", "https://www.cambridge.wa.gov.au/files/assets/public/v/2/documents-and-files/development-amp-sustainability/planning/local-planning-policies/clause-changes-local-planning-policy-3-1-residential.pdf (Local Planning Policy 3.1 Residential Built Form, version 2)", "13/12/2026"],
              ["City of Canning", "The City's approval is needed for a front fence over 1.2m in a residential zone, or one that departs from its standard details. Development approval is also needed where a solid fence is over 1.2m, or a solid fence over 0.75m is within 1.5m of a driveway. A full-height solid fence of 1.8m is only approved on a road designated as a distributor or arterial. Solid pillars up to 1.8m and 450mm x 450mm. No concrete, cement, precast, fibre cement or solid metal sheeting in a front fence.", "Above 1.2m, as the R-Codes define it.", "Under the City's Residential Development policy (December 2024), within 1.5m of where a driveway meets the street a fence is either no higher than 0.75m, or up to 1.8m with no more than one pillar (450mm x 450mm at most) and no more than two see-through panels, gate included. On corner lots without a standard corner truncation, nothing over 0.75m within a 6m x 6m corner area.", "Needed for a front fence over 1.2m, through the City's building permit application. Brick piers to 1.8m need a galvanised rod through each pier, cranked into the footing, and a design that doesn't meet the City's standard details needs an engineer's certification.", "https://cdn.canning.wa.gov.au/media/ayshicge/bis-07-information-sheet-front-fences.pdf (Front Fences information sheet BIS-07, August 2024); [Local Planning Policy LP.01 Residential Development, December 2024](https://cdn.canning.wa.gov.au/media/ahwhu4ek/lp-01-residential-development.pdf)", "13/12/2026"],
              ["Town of Claremont", "Under the Town's Fencing Local Law 2024, a free-standing fence over 1.2m in the front setback needs the Town's approval. Under Local Planning Policy 117, front fences up to 1.2m don't need council approval, and the policy's other criteria are: no point higher than 1.8m above the footpath, more than 50% wrought iron or open picket, articulated vertically and horizontally, and piers no higher than 2.1m including capping. On busy roads the Town may approve solid fences averaging 1.8m (2.1m at most), set back 0.5m behind landscaping.", "More than 50% of the fence wrought iron or open picket.", "Truncated by at least 1.5m next to a driveway, or no higher than 0.75m. Where two streets meet, a fence over 0.75m needs a 6m truncation (3m on an access road). An open-style fence that doesn't block a driver's view is exempt.", "The council's fence guidance doesn't say. Under the Building Regulations 2012, a masonry fence over 0.75m needs a building permit unless it is built to a council fencing local law, so ask the council's building team.", "https://www.claremont.wa.gov.au/media/nrphlzxs/executed-fencing-local-law-2024-adopted-ocm-28052024.pdf (Fencing Local Law 2024, adopted May 2024); [Local Planning Policy 117 Front Fences, last dated review December 2018](https://www.claremont.wa.gov.au/media/paxn4lch/local-planning-policy-117-front-fences-v8-2.pdf)", "13/12/2026"],
              ["City of Cockburn", "Front fences that meet R-Codes clauses 5.2.4 and 5.2.5 don't need planning approval. Under the R-Codes and the City's Fencing Local Law 2026, brick, timber, wrought iron and tubular steel are allowed, and other materials need the City's written approval. The whole fence, footings included, must sit inside the lot.", "Above 1.2m, except on main arterial roads with high traffic volumes.", "A 1.5m x 1.5m truncation each side of a driveway if the fence is over 0.75m. On corner lots without a standard corner truncation, nothing over 0.75m within a 6m x 6m corner area.", "Needed for masonry (limestone, brick or similar) over 0.75m.", "https://www.cockburn.wa.gov.au/Building-Planning-and-Roads/Applications-and-Permits/fences-and-retaining-walls (Fences and retaining walls, undated)", "13/12/2026"],
              ["Town of Cottesloe", "Development approval is needed for any fence on a heritage-listed site, and where a solid section in the front setback is over 1.2m. Under the Town's Fencing Local Law, a freestanding fence over 0.9m in the front setback also needs the Building Surveyor's written consent, and can be no higher than 1.8m.", "Under the Fencing Local Law, solid up to 0.9m, then at least 50% open with gaps of 50mm or more. Solid sections above 1.2m need development approval.", "Over 0.75m within 1.5m of a driveway meeting a street or right-of-way, a right-of-way meeting a street, or two streets meeting, needs development approval. Under the Fencing Local Law, a fence over 0.9m must be splayed 1.5m x 1.5m each side of a driveway unless it is open style.", "Needed for any brick, concrete, masonry or block fence, whatever its height. A timber or metal fence in the front setback needs one too.", "https://www.cottesloe.wa.gov.au/develop-build/planning/planning-faq.aspx (Planning FAQ, undated); [Fencing Local Law, gazetted August 2001](https://cottesloe.wa.gov.au/documents/853/fencing-local-law-2001); [Common types of building work, undated](https://www.cottesloe.wa.gov.au/Profiles/cottesloe/Assets/ClientData/Do-I-need-a-Building-Permit.pdf)", "13/12/2026"],
              ["Town of East Fremantle", "Up to 1.8m overall, with the solid section no higher than 1.2m, under the Town's Residential Design Guidelines. Masonry pillars up to 1.8m and 400mm x 400mm. Development approval is needed for anything that doesn't comply, and for a heritage-protected place.", "Above 1.2m, at least 60% see-through, with continuous gaps of at least 50mm.", "A truncation of at least 1.5m next to driveways and where two streets meet, or the fence reduced to 0.75m.", "Needed for any masonry element over 0.75m, or retaining over 0.5m. The Town requires a structural engineer to design every masonry fence.", "https://www.eastfremantle.wa.gov.au/Profiles/eastfremantle/Assets/ClientData/Fact_Sheet_-_Front_Fence__.pdf (Front Fence fact sheet, effective October 2021)", "13/12/2026"],
              ["City of Fremantle", "Up to 1.8m in the primary street setback, with solid pillars up to 2.0m and no larger than 450mm x 450mm. Fences on Douglas Street are limited to 1.1m. Heritage-protected places follow Local Planning Policy 3.6 instead where the two conflict.", "Above 1.2m, measured from natural ground level on the street side.", "R-Codes sightlines: fences next to a driveway must keep a 1.5m truncation clear of anything over 0.75m.", "The City's fences page points to Schedule 4 of the Building Regulations 2012: where no council fencing local law applies, a masonry fence over 0.75m needs a building permit. The policy itself notes that a building permit may still be required, so ask the City's building team.", "https://www.fremantle.wa.gov.au/wp-content/uploads/2025/05/LPP-2.8-Fences.pdf (Local Planning Policy 2.8 Fences, amended 11 March 2026)", "13/12/2026"],
              ["City of Gosnells", "Solid up to 1.2m and see-through up to 1.8m, with piers up to 1.8m.", "Above 1.2m, measured from natural ground level on the street side.", "Next to a driveway, a 1.5m x 1.5m clear truncation, or the fence no higher than 0.75m.", "Needed for a masonry fence over 0.75m, which must be designed and certified by a structural engineer, and for any fence over 0.75m within 8m of a street corner. For other materials the City's web page and its 2022 information sheet give different heights, so check with the City.", "https://www.gosnells.wa.gov.au/Building-Development-and-Business/Building-Permits/Fences-and-retaining-walls/Front-and-secondary-street-fences-residential (Front and secondary street fences (residential), checked 13 December 2026)", "13/12/2026"],
              ["City of Joondalup", "Development approval usually isn't needed for a single house or grouped dwelling if solid walls meet the density limits. At R20, solid walls within 6m of the street boundary can be no higher than 1.2m, measured from the middle of the verge and including any retaining. At R20/25, R20/30 or R20/40 the same 1.2m limit applies within 4m, and at R20/60 within 2m, measured from natural ground level on the street side. Pillars up to 1.8m and no wider than 400mm. Structure plan areas may add requirements.", "Infill panels above 1.2m.", "Within 1.5m of the driveway's street boundary, solid sections no higher than 0.75m. Pillars can go to 1.8m there if no larger than 350mm x 350mm.", "Not needed if masonry is no higher than 0.75m, other materials no higher than 1.8m, and the fence is built to the City's Fencing Local Law. Otherwise a building permit is needed, and a masonry fence must meet the requirements of a practising structural engineer.", "https://www.joondalup.wa.gov.au/plan-and-build/residential-building-and-renovation-guides/fencing-and-street-walls (Fencing and street walls, checked 13 December 2026)", "13/12/2026"],
              ["City of Kalamunda", "A fence that fully complies with Local Planning Policy 13 needs no development approval. On lots coded R12.5 to R40: solid up to 1.2m, see-through up to 1.8m. A solid fence up to 1.8m may be allowed where the property faces a road listed in the policy and the house suffers headlight glare or noise from traffic-calming devices. Lots coded R2 to R10 follow the policy's rural fencing rules.", "Above 1.2m.", "No higher than 0.75m within 1.5m of where a driveway meets a public street or two streets meet, or truncated.", "The City's building information sheet lists a masonry fence over 750mm as needing a building permit. The policy adds that a fully compliant fence needs no planning approval but a building permit may still be required.", "https://www.kalamunda.wa.gov.au/docs/default-source/planningdocs/policies/lpp13.pdf?sfvrsn=9f41569a_14 (Local Planning Policy 13, adopted 26 June 2018); [Building Information sheet, updated 8 July 2026](https://www.kalamunda.wa.gov.au/docs/default-source/building/information-sheets/1bldinfosheet-faq.pdf)", "13/12/2026"],
              ["City of Kwinana", "Front fences under 1.2m in the primary street setback don't need council approval. Over 1.2m, the City's written approval is needed, and a stone, masonry or concrete fence over 1.2m must be designed by a structural engineer.", "From 1.2m to 1.8m.", "Within 1.5m of where the driveway meets the front boundary: no solid wall higher than 0.75m, and no more than one pier 350mm x 350mm or larger.", "The City says you must apply for a building permit if the fence is taller than 1.2m in a Residential Zone, or more than 750mm high within 1.5m of a driveway.", "https://www.kwinana.wa.gov.au/council/documents,-publications-and-forms/publications-and-forms-(all)/information-sheets-and-guides/2020/fence-information-sheet (Fence Information Sheet, 2020); [Fences, Dividing Fences and Retaining Walls, checked 13 December 2026](https://www.kwinana.wa.gov.au/property-and-pets/building-and-renovating-%28residential%29/fences-and-retaining-walls)", "13/12/2026"],
              ["City of Melville", "No planning approval is needed for a front or secondary street fence with solid sections up to 1.2m, infill panels up to 1.8m and piers up to 2.0m.", "Between 1.2m and 1.8m, as the R-Codes define it.", "No higher than 0.75m within 1.5m of a driveway meeting a public street or two streets meeting. Alternatively, within that area: one pier, wall no higher than 0.75m, and fencing 80% see-through.", "Generally not needed for masonry (limestone, brick or similar) up to 0.75m, or for other materials up to 1.8m. Above that, a permit is needed.", "https://www.melvillecity.com.au/planning-and-building/building-or-renovating/building-a-fence-or-retaining-wall (Building a Fence or Retaining Wall, checked 13 December 2026)", "13/12/2026"],
              ["Town of Mosman Park", "The Town has no front fence planning policy, but its fencing information sheet allows front fences up to 1.8m, solid to 1.2m, with piers no more than 1.8m high or 350mm in any other dimension. A brick, stone or concrete front fence over 750mm needs development approval. Corrugated fibre cement and mesh wire are not permitted in front fences, and the fencing local law rules out fibre cement forward of the front setback. Lots in Minim Cove or The Crest (Tuttlebee Terrace) have extra requirements.", "Above 1.2m, except piers.", "In a 1.5m triangle at a driveway (including a neighbour's driveway) or between two street frontages, fencing above 0.75m must be see-through, with no more than one pier 350mm x 350mm or larger.", "The Town's information sheet lists a building permit for a brick, stone or concrete front fence at any height, with development approval as well over 750mm.", "https://www.mosmanpark.wa.gov.au/wp-content/uploads/2020/12/TP-FS1-v1.0-Front-Fencing-Fact-Sheet.pdf (Understanding Residential Fencing information sheet, TP FS1 v1.0, December 2020)", "13/12/2026"],
              ["Shire of Mundaring", "Under the Shire's Fencing Local Law 2014, a freestanding fence over 1.2m in the front setback of a residential lot needs the Shire's written consent. On rural residential, rural small holdings and general agriculture lots, any fence over 1.5m needs consent.", "The local law sets no see-through standard.", "The Shire can approve a front fence over 1.2m only if it angles into the lot at least 1.5m along the frontage and 1.5m back, each side of the driveway. A fence of open construction that doesn't block drivers' view, or one that doesn't adjoin a footpath, is exempt. Gates must open inward or slide inside the fence.", "The Shire says masonry fences over 750mm above ground level need a building permit, and the application must include structural certification of the fence.", "https://www.mundaring.wa.gov.au/documents/34/fencing-local-law (Fencing Local Law 2014); [Fences and retaining walls, checked 13 December 2026](https://mundaring.wa.gov.au/plan-build/building-and-renovating/fences-retaining-walls.aspx)", "13/12/2026"],
              ["City of Nedlands", "Solid up to 1.2m, see-through above that to 1.8m, measured on the street side. Solid pillars up to 2.1m and 500mm x 500mm. Front fences must be brick, stone, concrete, timber, wrought iron, tubular steel or glass.", "Above 1.2m.", "R-Codes 1.5m truncation. Within it, the policy allows one pier up to 0.5m x 0.5m, and fencing solid to 0.75m with see-through infill up to 1.8m.", "Nedlands repealed its fencing local law in 2016, so the Building Regulations default applies: a masonry fence over 0.75m needs a building permit.", "https://www.nedlands.wa.gov.au/documents/805/11-residential-development (Local Planning Policy 1.1 Residential Development, amended 10 December 2024)", "13/12/2026"],
              ["Shire of Peppermint Grove", "The solid lower part of a front wall can be no higher than 900mm. Piers up to 2.1m, no more than 600mm wide or deep, and at least 1.8m apart. A fence that meets the policy needs no development approval, except on places on the Shire's Heritage List.", "Infill above the solid part at least 50% open, with gaps of at least 50mm, and no higher than the piers.", "R-Codes sightlines must be met.", "The policy says a building permit may still be required. Under the Building Regulations 2012, a masonry fence over 0.75m needs a building permit unless it is built to a council fencing local law, so ask the council's building team.", "https://www.peppermintgrove.wa.gov.au/documents/238/local-planning-policy-12-residential-fences (Local Planning Policy 12, October 2023)", "13/12/2026"],
              ["City of Perth", "Under the City's Fencing Local Law 2015, a free-standing fence over 1.2m in the front setback of a residential lot needs the written consent of the City's Building Surveyor. Where the local law and the City's planning scheme disagree, the planning scheme wins.", "The local law sets no see-through percentage, but an open fence that doesn't block a driver's view is exempt from the driveway truncation.", "A front fence next to a driveway or street must be truncated by at least 2m or kept to 0.75m, unless it is an open fence or sits 3.5m from the road or footpath. On a corner lot without a standard corner truncation, solid fencing over 0.75m isn't allowed in the 6m x 6m corner sightline area.", "The Fencing Local Law says a masonry, stone or concrete boundary fence over 0.75m only counts as a sufficient fence if a professional engineer designs it and it is built to that design. Ask the City's building team whether you also need a building permit.", "https://www.legislation.wa.gov.au/legislation/prod/gazettestore.nsf/FileURL/gg2016_026.pdf/$FILE/Gg2016_026.pdf (City of Perth Fencing Local Law 2015, Government Gazette 16 February 2016)", "13/12/2026"],
              ["City of Rockingham", "Under the City's Fencing Local Law 2021, a fence over 1.2m in the front setback of a residential lot needs a permit from the City, or over 0.9m on an RMD-zoned lot. The only exception is a side boundary fence that slopes down from 1.8m to 1.2m (0.9m on RMD lots) over the first 1.5m of the front setback.", "A see-through upper section doesn't avoid the permit: the 13 September 2022 amendment removed the local law's exemption for front fences between 1.2m and 1.8m that are open above 1.2m.", "Fences must be truncated or kept to 0.75m or lower within 1.5m of where a driveway meets a public street and where two streets meet.", "The council's fence guidance doesn't say. Under the Building Regulations 2012, a masonry fence over 0.75m needs a building permit unless it is built to a council fencing local law, so ask the council's building team.", "https://rockingham.wa.gov.au/getContentAsset/b90dd878-d49d-4ef5-851e-df2ecaa1357d/3ca954ad-3848-47c6-8f97-68cebe0b47a2/Fencing-Local-Law-2021-Administration-Version.pdf?language=en (Fencing Local Law 2021, administrative version as amended in the Government Gazette 13 September 2022)", "13/12/2026"],
              ["Shire of Serpentine-Jarrahdale", "Solid up to 1.2m, see-through above that, and no higher than 1.8m. Planning approval is needed in some cases, so check with the Shire's planners before lodging a building permit.", "Above 1.2m.", "A 1.5m clear truncation next to a driveway or corner, or the fence see-through above 0.75m.", "Needed for masonry (brick, limestone, concrete panels) over 0.75m, or other materials over 1m. Masonry needs engineering details signed by a structural engineer.", "https://www.sjshire.wa.gov.au/planning-and-development/building/building-advice/front-fences.aspx (Front Fences web page, undated)", "13/12/2026"],
              ["City of South Perth", "Front fences and gates can be up to 1.8m, see-through above 1.2m measured from the verge. Solid pillars up to 2.1m and 0.5m x 0.5m, at least 1.5m apart, or 1.0m apart either side of a pedestrian gate. Secondary street fences up to 1.8m. Fencing parallel to the primary street can't be Colorbond or similar.", "Above 1.2m, with infill no deeper than the gap between pieces.", "R-Codes 1.5m truncation. Within it, one pier up to 2.1m high and 0.3m across, and fencing 80% see-through above 0.75m up to 1.8m.", "The council's fence guidance doesn't say. Under the Building Regulations 2012, a masonry fence over 0.75m needs a building permit unless it is built to a council fencing local law, so ask the council's building team.", "https://southperth.wa.gov.au/docs/default-source/6-about-us/council/policies-delegations/environment-(built-and-natural)/local-planning-policy---residential-development.pdf (Local Planning Policy 1.1 Residential Development, adopted 28 May 2024, modified 26 August 2025)", "13/12/2026"],
              ["City of Stirling", "No development approval is needed if solid parts are no higher than 1.2m, the fence is no higher than 1.8m overall, and pillars are no larger than 400mm x 400mm. In the Heritage Protection Area (Mount Lawley, Menora and Inglewood) and on heritage-listed properties, every street wall or fence needs development approval.", "Above 1.2m.", "Truncated clear of the sightline area where the driveway meets the boundary, or no part of the fence, pillars included, higher than 0.75m inside it.", "Needed for any masonry street wall or fence over 0.75m.", "https://www.stirling.wa.gov.au/city-and-council/document-and-publications/street-walls-and-fences-information (Street Walls and Fences Information Sheet, last updated 13 March 2023)", "13/12/2026"],
              ["City of Subiaco", "Depends on the policy area, shown in Figure 3.1 of the policy. Policy areas 1 and 4: see-through above 0.9m, up to 1.8m, pillars up to 2.0m and 400mm x 400mm. Policy area 2: front fences no higher than 0.9m, pillars no higher than 1.0m. Policy area 3: see-through above 1.2m, up to 1.8m, pillars up to 2.0m. Frontages to Selby Street, Hay Street, Thomas Street, Railway Road and Aberdare Road can be solid to 1.8m.", "Above 0.9m in policy areas 1 and 4, above 1.2m in policy area 3.", "The policy doesn't change the R-Codes sightline rule, so the R-Codes apply: no higher than 0.75m within 1.5m of where a driveway meets the street or two streets meet.", "The council's fence guidance doesn't say. Under the Building Regulations 2012, a masonry fence over 0.75m needs a building permit unless it is built to a council fencing local law, so ask the council's building team.", "https://www.subiaco.wa.gov.au/media/j2rfqm2e/attachment-1-modified-local-planning-policy-11-residential-design-low-and-medium-density.pdf (Local Planning Policy 1.1 Residential Development (Low and Medium Density), version 2.0, 28 July 2026)", "13/12/2026"],
              ["City of Swan", "A front fence needs no development approval if it isn't in a heritage area or on a lot with a place on the Heritage List, and it meets the R-Codes. In a heritage area or on a Heritage List lot, a front fence isn't exempt, so it needs development approval. Secondary street fences up to 1.8m are exempt outside heritage areas.", "Above 1.2m.", "No higher than 0.75m within 1.5m of where a driveway meets a public street and where two streets meet.", "The council's fence guidance doesn't say. Under the Building Regulations 2012, a masonry fence over 0.75m needs a building permit unless it is built to a council fencing local law, so ask the council's building team.", "https://www.swan.wa.gov.au/awcontent/Web/Documents/Planning-Building/local-planning-scheme-17_schedule_5_exempted_development.pdf (Local Planning Scheme No. 17, Schedule 5 Exempted Development)", "13/12/2026"],
              ["Town of Victoria Park", "Under the Fencing Local Law 2021, a freestanding fence over 1.2m in the front setback of a residential lot needs the Town's approval, and masonry over 1.2m needs it even when planning approval has been granted. Local Planning Policy 25 Streetscape (April 2013) allows 1.2m to 1.8m where the solid part is no higher than 600mm, with piers up to 2.0m and 460mm x 460mm. Colorbond or similar sheet fencing forward of the building line is only allowed on side boundaries, up to 1.2m, and not at all in the Residential Character Study Area or a weatherboard precinct.", "Above the solid base, open pickets, rails or metal, with gaps at least half the width of each piece.", "A 1.5m x 1.5m truncation next to driveways, unless the fence is see-through or no higher than 0.75m there. Corner lots need a 6m x 6m truncation, or 3m x 3m on an access road.", "The Fencing Local Law 2021 says a masonry fence must be built to the Australian Standard for masonry, and a solid masonry fence over 1.2m, or one with open infill panels over 1.8m, must be certified by a structural engineer. Ask the Town's building team whether you also need a building permit.", "https://victoriapark.wa.gov.au/documents/59/fencing-local-law-2021 (Fencing Local Law 2021); [Local Planning Policy 25 Streetscape, April 2013, working version posted 4 February 2025](https://www.victoriapark.wa.gov.au/documents/603/local-planning-policy-no25-streetscape-working-version)", "13/12/2026"],
              ["City of Vincent", "No development approval is needed if the fence is no higher than 1.8m, solid only up to 1.2m above the footpath, with decorative-capped piers up to 2.0m. Posts and piers no wider than 400mm, and spaced at least as far apart as they are tall, except at a pedestrian gate. No sheet metal or fibre cement in the primary street setback. Heritage-listed properties and character retention areas need development approval for any front fence.", "Above 1.2m, piers excluded.", "Nothing over 0.75m within 1.5m of where a driveway meets the street boundary, except one pier up to 400mm x 400mm and 1.8m high, with clear sightlines through any infill.", "Always needed for a masonry fence over 0.75m, or where any part over 0.5m acts as a retaining wall.", "https://www.vincent.wa.gov.au/Profiles/vincent/Assets/ClientData/Planning_Information_Sheets/Planning_Information_Sheet_-_Front_Fence_-__August_2022_.pdf (Front Fences in Residential Areas information sheet, last reviewed August 2022)", "13/12/2026"],
              ["City of Wanneroo", "Up to 1.8m overall, solid no higher than 1.2m, with masonry pillars up to 1.8m and 400mm x 400mm, unless a local development plan for your lot says otherwise. Development approval is needed for a front fence that doesn't comply with the R-Codes.", "Above 1.2m, as the R-Codes define it.", "A truncation of at least 1.5m next to driveways and where two streets meet, or the fence reduced to 0.75m.", "Needed for any masonry fence over 0.75m, or where any part over 0.5m acts as a retaining wall. If the City certifies the application, you need structural engineering details.", "https://www.wanneroo.wa.gov.au/plan-and-build/residential-development-and-renovations/fences (Fences web page, undated)", "13/12/2026"]
            ]
          }
        },
        /* 13 Dec 2026: all 30 cards re-checked against each council's own current
           source, using the Perth Limestone council re-check of the same day.
           Main corrections: City of Perth now from its Fencing Local Law 2015
           (2m driveway truncation, 6m x 6m corners); Mosman Park from its own
           fencing sheet (350mm piers, permit for masonry at any height); Claremont
           sightlines from Fencing Local Law 2024; Cottesloe 900mm rule restored
           from Fencing Local Law 2001 cl. 8; Subiaco and Cambridge moved to their
           current policies; dead Stirling and Wanneroo links replaced. Building
           permit column now quotes the council where it publishes a rule
           (Armadale, Cottesloe, Kwinana, Mosman Park, Mundaring, Vincent, Perth,
           Victoria Park). Cambridge and Gosnells sites refused automated fetches,
           so claims only the 3 Oct pass had read (Cambridge letterbox sections,
           Gosnells corner-lot and column-in-truncation rules) were dropped. */
        /* TODO (Brad): table rechecked row by row on 3 Oct 2026 against each
           council's own document, after the 28 Jul 2026 version turned out to
           carry search-summary errors. Material corrections:
             - Nedlands cited its Fencing Local Law 2007, repealed by the Repeals
               Local Law 2016. Now LPP 1.1 (amended Dec 2024).
             - Fremantle cited an older LPP 2.8. The file at .../2025/05/... is
               version 4 (11 Mar 2026) despite the folder date.
             - City of Perth cited the ex-Subiaco Perimeter Fencing Policy 2.5,
               which only covers the parts of Crawley/Nedlands transferred in 2016.
             - Cambridge piers are 2.0m / 0.4m, not 1.8m / 350mm.
             - Kalamunda: compliant fences need no DA (old row said every fence
               over 1.2m did).
             - Removed the "[1, 2, 3]" citation residue, the unsourced Mosman Park
               local-law-review note, the Cottesloe 900mm claim, Swan's 2.1m piers,
               Subiaco's 3m-radius corner rule, and "1.8m state default" wording
               (Part B of the R-Codes sets no overall cap).
             - Added the building permit column from each council's own statement;
               where a council says nothing, the card gives the Building
               Regulations default and says to ask.
           Gaps closed the same day:
             - Canning: the City's own Front Fences sheet (BIS-07, Aug 2024) and
               LP.01 Residential Development (Dec 2024), which varies R-Codes
               5.2.4 pillars and 5.2.5 sightlines. Both linked from
               canning.wa.gov.au/plan-and-build/.
             - Rockingham: the Fencing Amendment Local Law 2022 (Gazette 13 Sep
               2022 No. 136) renamed the law "2021" and deleted Schedule 1
               item 1(b)(ii), the exemption for open front fences 1.2-1.8m. Its
               council doc links still redirect to an empty publications page,
               so the card cites the 2021 gazette.
             - Claremont LPP 117 (2018) and Victoria Park LPP 25 (2013): WAPC
               Planning Bulletin 114/2024 s 6.1 says the 2024 R-Codes only
               prevail over pre-2024 LPPs for non-Part B development, so both
               still apply to ordinary houses.
           Source access notes: Cambridge and Gosnells 403 to curl (read through
           WebFetch); Mundaring's local law is a scanned PDF, read by rendering
           pages with pymupdf. */

        { p: "Ready to get it looked at? [Send the length, height and suburb](#enquiry) and it goes to a bricklayer who covers your part of Perth, or call [(08) 9516 1337](tel:+61895161337)." },

        { h3: "Shared boundaries" },
        {
          p: [
            "A wall on a common boundary is a shared asset and a shared cost question. The **Dividing Fences Act 1961 (WA)** governs dividing fences and cost sharing between adjoining owners, and the standard it works from is a **\"sufficient fence\"** - a substantial fence capable of containing cattle and sheep, or one meeting your local council's specification, whichever applies. As a general rule neighbours split the cost of erecting or repairing a dividing fence equally, and an agreement between neighbours, if you reach one, overrides the Act.",
            "The part that actually matters for a brick or rendered boundary wall: masonry is almost always **better than sufficient**. If you want a wall nicer or more substantial than the baseline and your neighbour has not agreed to it, they only have to pay half the cost of a basic sufficient fence - you cover the rest. Get their written agreement before you build, or budget for the difference yourself."
          ]
        },
        {
          note: "Summarised from [Citizens Advice Bureau of WA, Issues with dividing fences](https://cabwa.com.au/help/issues-with-dividing-fences/) and the [WA Government's own guide, Dividing fences](https://www.wa.gov.au/government/multi-step-guides/dividing-fences). Both are plain-language guides to the Act rather than the Act itself - for a dispute already underway, get advice from Legal Aid WA or a property lawyer rather than relying on this page." },
        { p: "Practical position regardless: settle it in writing before construction. Who pays what share, whose land the wall sits on, who maintains it, and what the finished levels are on both sides." },

        { h3: "The practical version" },
        { p: "Ring your council's planning counter before accepting a quote. Tell them the height and whether it is solid, and ask whether it needs approval. One phone call, free. Anyone who tells you approval is never needed for a front fence is either working below the threshold or guessing." },

        { h2: "Face brick or rendered?" },
        { p: "The main aesthetic decision, and it has cost consequences that run for the life of the wall rather than just at build time." },

        { h3: "Face brick" },
        {
          p: [
            "Laid and left. The brick is the finished surface, so there is one trade, one process, and nothing to recoat. Cheapest over the life of the fence, and it matches most Perth housing stock, much of which is double brick already.",
            "The colour is fired into the material rather than applied on top, so it does not fade, peel or need redoing - a face brick fence essentially looks the same in twenty years, weathered slightly. The mortar joints will eventually need repointing, but that is decades away and it is a small job on a fence compared to a house. See [repointing](tuckpointing-repointing.html).",
            "The palette available is wide: reds, red-browns and terracottas through the browns and ambers, creams, buffs and sandy tones, and the greys, charcoals and near-blacks that dominate contemporary work. Texture ranges from smooth through wirecut and sandstock to heavily tumbled. Matching the house is the usual approach, though deliberately contrasting the fence against the house is common and looks intentional rather than mismatched when the contrast is decisive rather than nearly-the-same.",
            "The real constraint is on an older home: if the house brick is no longer manufactured, an exact match may not exist, and the honest options are a sympathetic contrast, a rendered fence, or salvage."
          ]
        },

        { h3: "Rendered" },
        {
          p: [
            "Brick or block underneath, render over the top, then a coating. The look most people want for a modern frontage, and it gives you any colour you like rather than the colours a kiln produces.",
            "It costs more up front because it is two trades and several more steps, and it carries an ongoing recoating cycle that face brick does not. The substrate underneath still has to be built properly - render is a finish, not a structure, and it hides workmanship rather than replacing it. A common false economy is a cheaper, rougher substrate on the basis that the render will cover it. It will, right up until it cracks along every line the blockwork moved on.",
            "**Cement render** is the traditional system: sand, cement and usually lime, trowelled on in coats. Hard, durable, and relatively rigid, which is exactly why it shows movement.",
            "**Acrylic or polymer-modified render** carries polymers that make it more flexible and more crack-tolerant, and it goes on thinner. It costs more and is the usual answer where some movement is expected.",
            "**Texture and roll-on coatings** sit over the top and provide the final finish and colour, in anything from a fine sand float to a coarse knockdown.",
            "**Bagging** is the cheap relation - a thin slurry rubbed over the brick that fills the joints and unifies the colour while still letting the brick shape read through. Much less material, much less money, and a distinctly different look that suits some houses very well.",
            "Two things to raise before choosing render. It shows movement cracking that face brick would hide, so if there is any question at all about ground movement, settle it first. And on a wall with any part of it retaining, or on a reactive clay site in the hills, the flexible systems are worth the difference.",
            "**Rendered walls need recoating.** One manufacturer's own technical guidance for its acrylic texture-coating system puts the weatherproofing topcoat's recoat cycle at 7-10 years to keep the whole system performing, with a wash-down every 12-18 months (more often on a coastal fence) to remove salt and grime and catch problems early. Budget for it - a face brick fence has no equivalent ongoing cost."
          ]
        },
        {
          note: "Recoat interval: [Dulux, Acratex Technotes & FAQs](https://www.dulux.com.au/specifier/products/acratex/technotes-faqs/) - one manufacturer's figure for one product system, not a blanket claim for every render brand or system named above (cement render, other acrylic brands, texture coatings, bagging). Treat 7-10 years as indicative rather than universal until a WA rendering trade source or a second manufacturer is checked." },

        { h3: "Capping, piers and the details that date a fence" },
        {
          p: [
            "The parts people decide last and notice most.",
            "**Capping** is the course along the top. It is not only a look - it is the wall's weathering, because the top is the horizontal surface that collects water and it is where a fence deteriorates first. Options run from a brick-on-edge or header course in the same brick, through purpose-made rounded or moulded cappings, to precast concrete, natural stone and rendered caps. A cap that throws water clear of the face rather than letting it run down is doing structural work as well as decorative.",
            "**Pier caps** are the equivalent at the top of each pier, and because piers punctuate the whole frontage they set the character more than the infill does.",
            "**Letterbox and house number** are usually built into a pier, and worth deciding before the piers go up rather than after, because retrofitting an opening into finished brickwork is disproportionately expensive.",
            "**Lighting and gate motors** need conduit run through the piers during construction. Chasing cable into a finished pier means cutting it open. This is the most common single regret on a completed fence and it costs almost nothing to allow for at the right moment. Decide about lights and an automatic gate before the brickwork starts, even if you are not installing them yet."
          ]
        },

        { h2: "Brick fence repair in Perth: when a fence or garden wall cracks" },
        {
          p: [
            "This section is about an existing wall rather than a new one. A cracked front fence or garden wall is one of the most common things people go looking for answers about in Perth, and the answer is usually less alarming than it looks - but only once you know which kind of crack you have.",
            "A freestanding wall has a harder life than a house wall, and it is worth understanding why before reading anything into a crack. A house wall is braced by floors, roof and return walls, and it carries load from above, which keeps the masonry in compression and helps hold it together. A fence has none of that. It is exposed on both faces to full sun and rain, it carries no load holding it down, and it is frequently built on the lightest footing anyone thought they could get away with. Fences and garden walls crack more readily than houses do, and a crack in one is not automatically the same signal it would be on a facade."
          ]
        },

        { h3: "Read the path of the crack, not the width" },
        {
          p: [
            "The single most useful thing you can do is look at where the crack goes.",
            "**Stepped and diagonal, following the mortar joints.** The crack tracks around the bricks in a staircase pattern, up and across, because mortar is the weaker material and the crack takes the easiest path. This is the classic signature of differential footing movement - one part of the wall has moved vertically relative to another. On the eastern side of the metro area and in the foothills, reactive clay is the usual cause, expanding when wet and contracting when dry through the seasons. Water concentrating at one point along a footing, from a downpipe or a paved area falling the wrong way, will do it on any soil.",
            "**Straight and vertical, often passing through the bricks themselves.** The crack ignores the joints and splits brick faces on its way. This is a different mechanism and usually means expansion with nowhere to go. Clay bricks take up moisture from the atmosphere after they are fired and grow permanently as they do, fastest in the early years and continuing slowly for a long time afterwards. Where the mortar is harder than the brick, which modern high-cement mixes often are, the brick becomes the weakest part of the wall, so the crack goes through it rather than around it. A long run of masonry with no deliberate gap in it will find its own gap eventually.",
            "**Widest at the top** suggests the wall is rotating or the ground beneath is lifting. **Widest at the bottom** points to something settling below. **Uniform top to bottom** is more consistent with expansion than with movement.",
            "None of this is a substitute for someone looking at it. It is enough to tell you whether you are looking at a maintenance job or a footing conversation, which is the part that changes the cost."
          ]
        },
        {
          image: {
            src: "images/brick-wall-vertical-crack-through-bricks.jpg",
            alt: "A low brick garden wall in Perth's northern suburbs, photographed August 2026, with a near-vertical crack running through several courses of brick rather than along the mortar joints",
            width: 1000,
            height: 750
          }
        },
        /* TODO (Brad): real photo, taken by you this week (northern suburbs,
           Aug 2026) - matches the "straight and vertical, through the bricks"
           paragraph above. A second angle of the same wall (corner return,
           crack visible near the pier) is sitting in the scratchpad if a
           second image is ever wanted here or in "Articulation joints" below.
           Left out of the repairs-page crack-diagnosis section deliberately:
           that section's diagram covers four crack types and this photo only
           documents one of them (the through-brick type), so swapping it in
           there would leave that section worse, not better, until matching
           photos exist for the other three. */

        { h3: "Articulation joints: the gap that should have been there" },
        {
          p: [
            "An articulation joint is a deliberate vertical break in the brickwork, filled with a flexible sealant rather than mortar, that lets a wall expand and contract without tearing itself. It is the standard answer to the expansion problem above, and on a long fence it is not optional detailing.",
            "Leave them out of a long run and the wall makes its own. That is what a straight vertical crack in an otherwise sound fence usually is: the joint the bricklayer did not put in. It is a build decision rather than bad luck, and it is invisible on a finished wall, which is exactly the sort of thing that gets left out of a keen price.",
            "On a new fence, ask where the articulation joints are going. It sits alongside pier spacing as a question that separates two quotes that look identical on paper. A contractor who has thought about it will tell you where they fall and why; the spacing depends on the masonry, the length and the restraint conditions, and it is set by the standards rather than by preference.",
            "On an existing cracked wall, a crack that has opened along a natural line can sometimes be cut out and converted into the articulation joint the wall wanted, sealed rather than repointed solid. Repointing an expansion crack with rigid mortar puts it straight back where it started, which is why the same crack reappears in the same place a year after it was patched."
          ]
        },
        {
          note: "Articulation joint requirements are set out in **AS 3700** (Masonry structures - the same standard governing footings and wind load) and in Think Brick Australia's technical guidance on articulated walling. No spacing figure is given here because it depends on masonry type, wall length and restraint conditions rather than a single rule of thumb - the same reason a fence price is not quoted on this page without seeing the job."
        },

        { h3: "Repair, rebuild, or leave it" },
        {
          p: [
            "Three honest outcomes, and the cheapest one is often the right one.",
            "**Leave it and watch it.** A hairline crack that has looked the same for years, in a wall that is straight and stable, is not costing you anything. Mark the ends of it with a pencil and a date. If it has not moved in a year, it is not moving. This is a legitimate answer and it is worth being suspicious of anyone who never gives it.",
            "**Repair.** Cutting out and replacing damaged brickwork, sealing a crack as a movement joint rather than filling it rigid, repointing joints that have gone soft, rebuilding a single pier. Most cracked garden walls in Perth are in this category. The work is local to the damage and the wall is otherwise sound.",
            "**Rebuild.** A wall that is leaning, bowing, or has moved out of plane is a different matter, because those are stability problems rather than appearance problems, and a freestanding wall that goes over is heavy. Recurring cracking in the same place after a proper repair usually means the cause is below ground and is still there, and repairing the visible part again will not change that.",
            "The distinction that matters is whether the cause has stopped. A crack from a footing that settled once, years ago, and has been stable since is a cosmetic job. A crack from clay that moves every summer will keep coming back until the footing is dealt with, and pricing the patch without saying so is not doing you a favour."
          ]
        },

        { h3: "What makes a fence repair quote hard to compare" },
        {
          ul: [
            "Whether the cause has been identified, or only the damage",
            "Whether cracks are being sealed as movement joints or repointed solid",
            "Brick matching, which on an older wall is the part most likely to disappoint - colour, size and texture all drift over the decades and a perfect match is not always available",
            "Whether any of the footing is being exposed or investigated, or assumed",
            "Whether a leaning section is being rebuilt or straightened, because those are very different jobs",
            "Access, spoil removal and reinstating whatever garden is in the way"
          ]
        },
        {
          p: [
            "If the crack is in the house rather than the fence, see [brick wall repairs and crack stitching](brick-repairs-crack-stitching.html).",
            "[Describe the crack](#enquiry): where it runs, how wide it is, and roughly how long the fence is. Or call [(08) 9516 1337](tel:+61895161337)."
          ]
        },

        { h2: "Looking after it" },
        {
          p: [
            "A brick fence is close to the lowest-maintenance boundary you can build, which is much of the point of one, but it is not zero.",
            "**Keep reticulation off it.** The single most useful thing on this page for the life of your wall. Bore water sprayed daily onto brickwork deposits salt into the face, and salt crystallisation is what blows brick faces off in Perth. Point the sprinklers away from the wall. Damage in a band at sprinkler height, worst on the reticulated side, is one of the most common failures in this city and it is entirely avoidable.",
            "**Keep soil and mulch off it.** Garden beds built up against a fence hold moisture against the brickwork and can bridge whatever damp protection exists at the base.",
            "**Watch the drainage.** Water concentrating along a footing, whether from a downpipe, a paved area falling the wrong way or a neighbour's run-off, is a slow way to undermine one.",
            "**Look at the joints every few years.** Mortar that can be scratched out with a key is telling you the pointing has reached the end of its life, and repointing a fence early is cheap. Leaving it until water has been running through open joints into the core of the wall is not.",
            "**Watch for cracks that change.** A hairline crack that has looked the same for a decade is not the same thing as one that has opened over a summer. See above for how to read one, and a freestanding wall that is leaning or bowing should be looked at rather than watched.",
            "**Rendered walls need recoating.** Budget for it. Touching up a crack early is a small job; leaving render to debond in sheets is not."
          ]
        },
        {
          image: {
            src: "images/low-brick-wall-with-raised-garden-bed.jpg",
            alt: "A low red brick wall running along a footpath kerb, capped with a header course, holding back a raised garden bed whose soil and planting sit level with the top of the wall",
            width: 1000,
            height: 650
          }
        },

        { h2: "What to ask before you accept a quote" },
        {
          ol: [
            "**Is any part of this wall retaining?** If yes, what is the footing and drainage detail?",
            "**What is the pier spacing?** Compare it across quotes. Different spacing is a different wall.",
            "**What is the footing depth and width, and what concrete strength?**",
            "**Are demolition and spoil removal included?** Both, separately.",
            "**Who lodges approval if it is needed, and is the fee included?**",
            "**If it is a shared boundary, has the neighbour agreed?** Far easier settled before the wall goes up.",
            "**Is render and paint in this price, or a separate trade?** A rendered fence quoted as brickwork only is not the finished number."
          ]
        },

        { h2: "Frequently asked questions" },
        {
          faqs: [
            {
              q: "What does a brick front fence cost per metre in Perth?",
              a: "Every fence is different. Height moves the cost far more than length does, and pier spacing, the footing, the finish and whether any part of the wall is retaining all change the figure, so there is no single per-metre rate worth quoting here. When you compare quotes, check that each per-metre rate covers the same height, footing and finish, and whether piers, gates and demolition are priced separately. Send through what you need via [the enquiry form](#enquiry), by phone on (08) 9516 1337, or by emailing hello@perthbrickwork.com.au, and it goes to a bricklayer who does that work, who can give you a proper indication once they know the job."
            },
            {
              q: "How much does a building permit for a brick fence cost?",
              a: "For most domestic fences, $182.65 in statutory fees: the minimum $121 application fee on an uncertified application, plus the $61.65 Building Services Levy for work valued at $45,000 or less. Above about $37,800 the application fee becomes 0.32% of the value instead. Engineering, a planning application if one is needed, and any council-specific charges are extra. Figures are as of 1 July 2026."
            },
            {
              q: "How high can a front fence be in Perth without approval?",
              a: "It depends on your council. There is no single metro-wide figure. See the table above, and ring your council to confirm."
            },
            {
              q: "Does a fence need a footing if it is only a metre high?",
              a: "Yes. A freestanding wall carries wind load and needs a footing sized for its height. What changes with height is how much footing and how the piers are spaced."
            },
            {
              q: "Can a fence be built on the boundary?",
              a: "Usually, subject to council provisions and the neighbour question. Get cost sharing and finished levels agreed in writing first."
            },
            {
              q: "Why is a rendered fence more expensive than face brick?",
              a: "It is two trades rather than one, and it carries a repainting cycle that face brick does not."
            },
            {
              q: "How long does a brick fence last?",
              a: "Built properly on a suitable footing, a brick fence is a multi-decade structure and generally outlasts the fashion for it. What shortens that is water and salt - bore water reticulation spraying the face, soil banked against the base, or drainage running along the footing. Keep water off it and the maintenance is repointing the joints once in a very long while."
            },
            {
              q: "How deep does a brick fence footing need to be?",
              a: "It depends on the height of the wall and on the ground it is going into, which is why a footing depth quoted over the phone without anyone looking at the site is a guess. A taller wall generates a much larger overturning force at the base, and a reactive clay site in the hills behaves differently to sand on the coastal plain. Ask for the depth and width in writing, and compare it across quotes."
            },
            {
              q: "Why is pier spacing important?",
              a: "Piers carry the sideways wind load back down into the footing. Widening the spacing is the easiest saving to make that a homeowner will never see, so a noticeably cheaper quote is sometimes a quote with fewer piers in it. Compare pier spacing before you compare totals."
            },
            {
              q: "Can I build a brick fence on a sloping block?",
              a: "Yes, but settle the retaining question first. Where ground is higher on one side, part of the wall is holding soil back, which means a heavier footing, drainage behind it and possibly engineering. Plenty of Perth frontages fall away toward the verge just enough for this to apply without the owner having thought of it that way."
            },
            {
              q: "Do I need engineering for a front fence?",
              a: "Often not for a low fence on stable ground, and often yes once it gets taller, once any part of it is retaining, or once the site is sloping or on reactive clay. Your council will tell you what it requires, and a contractor who says engineering is never needed for any front fence is guessing."
            },
            {
              q: "Should I run conduit for lights or a gate motor?",
              a: "Decide before the brickwork starts, even if you are not installing them yet. Conduit run through the piers during construction costs almost nothing. Chasing cable into a finished pier afterwards means cutting it open, and it is the most common regret on a completed fence."
            },
            {
              q: "Is bagging cheaper than rendering?",
              a: "Yes, noticeably. Bagging is a thin slurry rubbed over the brick that fills the joints and unifies the colour while letting the brick shape read through. Much less material and labour than a full render system, and a different look rather than a worse one - it suits some houses better than a flat rendered finish does."
            },
            {
              q: "Why is my brick fence cracked?",
              a: "Usually one of two things. A stepped crack that follows the mortar joints diagonally points to the footing moving, most often reactive clay on the eastern side of the metro area or water concentrating at one spot. A straight vertical crack that runs through the bricks themselves is more likely expansion in a wall with no articulation joint in it. The path of the crack tells you more than its width does."
            },
            {
              q: "Can a cracked brick fence be repaired, or does it need rebuilding?",
              a: "Most cracked garden walls in Perth can be repaired. Rebuilding is for walls that are leaning, bowing or out of plane, or where the same crack keeps returning after a proper repair, which means the cause is below ground and still active. A stable hairline crack that has not changed in years often needs nothing at all."
            },
            {
              q: "What is an articulation joint in a brick fence?",
              a: "A deliberate vertical break in the brickwork, filled with flexible sealant instead of mortar, that lets the wall expand and contract without cracking. Long runs of masonry need them. A wall built without them tends to crack vertically somewhere along its length, which is the wall making the joint that was left out."
            },
            {
              q: "Why does the same crack keep coming back after it is repaired?",
              a: "Because the repair addressed the crack rather than the cause. Filling an expansion crack with rigid mortar puts the wall back exactly as it was, so it cracks in the same place again. Where the cause is seasonal footing movement, the visible repair will keep failing until the footing is dealt with."
            }
          ]
        },

        {
          form: {
            headline: "Tell us about your fence",
            preset: "Brick or rendered fence",
            placeholders: {
              size: "e.g. 18m of front fence, about 1.2m high, one vehicle gate."
            }
          }
        },

        { h2: "Related" },
        {
          ul: [
            "[Tuckpointing and repointing in Perth](tuckpointing-repointing.html)",
            "[Brick repairs and crack stitching in Perth](brick-repairs-crack-stitching.html)",
            "[Federation and heritage brick restoration in Perth](federation-heritage-restoration.html)",
            "[About Perth Brickwork](about.html)"
          ]
        }
        /* TODO (Brad): staying with the illustrative photographs on this page for
           now. Two things remain genuinely uncovered by any image, illustrative or
           otherwise, and are tracked separately in-place: a labelled diagram of a
           level frontage versus one falling away (in the "Is any of it retaining?"
           section), and a vehicle gate opening with piers for scale (in the "Gates
           and openings" section). Decision recorded 28 July 2026. */
      ]
    }
  ],

  /* --- Legacy URL redirects ------------------------------------------------
     Pages that used to live at these URLs. bake.js writes each `from` as a
     minimal, self-contained static redirect page (canonical link + meta
     refresh, no JS) pointing at `to`, instead of deleting the file and
     leaving a 404 for anyone who still has the old URL bookmarked, linked,
     or indexed. Excluded from sitemap.xml (a redirect is never a canonical
     page) and from the stale-page warning in bake().

     This is NOT a substitute for a real 301 at the edge — GitHub Pages
     serves static files only, it can't issue an HTTP redirect itself. Add a
     Cloudflare Bulk Redirect (301, source = the `from` URL, target = the
     `to` URL) for the authoritative fix; this static page is the fallback
     for anyone who reaches the GitHub Pages file directly before that
     rule exists, or if it's ever removed. */
  /* Standalone reference pages. Not services - they describe how the trade
     works rather than something being sold, so they sit outside the services
     dropdown and carry no serviceSchema. */
  guides: [
    {
      page: "brickwork-cost-guide.html",
      name: "Perth brickwork cost guide",
      shortName: "Costs",
      metaTitle: "Perth Brickwork Cost Guide | How Bricklaying Is Priced",
      metaDescription: "How brickwork is priced in Perth: the unit each job is quoted in, what moves the number, permit fees, and WA rules on deposits, contracts and insurance.",
      headline: "What brickwork costs in Perth",
      subheadline: "Not a price list. How the pricing works, what actually drives the number, and the rules that govern what a tradesperson can ask you to pay before they start.",
      ctaText: "Get a price for your job",

      blocks: [
        { credit: "Researched and written by Brad, Perth Brickwork. Sources cited inline. Last reviewed 3 October 2026." },

        {
          lead: [
            "Everyone wants a number, and every brickwork site either refuses to give one or gives one so heavily caveated it is useless. This page takes a different approach: it explains how the pricing actually works, so that when you do get quotes you can tell whether they are good ones.",
            "There are real numbers on this page. They are not prices - they are the legal limits on what you can be asked to pay, when, and what protection you get for it. Those are fixed, they are Western Australian, and almost nobody tells homeowners about them."
          ]
        },

        { h2: "Why there is no price list here" },
        {
          p: [
            "A per-brick or per-square-metre figure published on a website is a guess dressed as information. On a domestic job the brick laying is frequently a minority of the total: footings, access, scaffolding, spoil removal, matching, and making good can add up to more than the brickwork. On repointing there is no new brick being laid at all.",
            "Publishing a range would mean lifting it from a competitor or averaging something national. Either would give you a number to anchor on that has nothing to do with your wall, and a false anchor costs you more than no anchor - it makes a fair quote look expensive and an underquote look like a bargain.",
            "A real range can only come from actual Perth quotes, logged by suburb, job type, extent, building age and access. What follows is the part that is genuinely knowable."
          ]
        },

        { h2: "Every job is priced in a different unit" },
        { p: "This is the single most useful thing to understand before you collect quotes, because two quotes written in different units are not comparable at all, and that is the most common reason a set of quotes looks wildly inconsistent." },
        {
          ul: [
            "**Repointing and tuckpointing** - by the square metre of wall face, or sometimes by the lineal metre of joint. Rake-out depth changes the number more than area does.",
            "**Individual brick replacement** - per brick, and the price per brick falls sharply with quantity. Ten scattered bricks across a facade costs more per brick than fifty in one panel.",
            "**Crack stitching** - by the lineal metre of crack treated, or per bar installed. The number of courses stitched matters more than the crack's length.",
            "**Lintel replacement** - per opening, because the propping is most of the work and it does not scale with the width of the window.",
            "**Rebuilding a section** - by the square metre of wall.",
            "**Fences and boundary walls** - by the lineal metre, priced against a height and a finish. Piers, gates and returns are usually separate.",
            "**New brickwork on a build site** - per thousand bricks laid. This is the trade rate bricklayers get subcontracting to builders, and it is the number people find online and then try to apply to a domestic repair. It does not transfer."
          ]
        },

        { h2: "What moves the number in Perth specifically" },
        {
          p: [
            "**There are two walls, not one.** Perth builds in double brick: a [2021 UDIA WA study](https://www.udiawa.com.au/wp-content/uploads/2021/01/FINAL-UDIA-Report-Modern-Methods-of-Construction.pdf) put it at 76% of new WA dwellings in 2018, where every other state builds mostly brick veneer. So an opening, a repair or an alteration to an external wall goes through two structural leaves, and advice and pricing written for the veneer states understates this. There is more on [why Perth is a double brick city](brick-repairs-crack-stitching.html) on the brick repairs page.",
            "**Whether the brick can be matched.** Some Perth brick is no longer manufactured, and older brick is often a different size to the modern metric brick (a nominal 230 x 110 x 76mm under AS/NZS 4455.1), so it will not course in even when the colour is right. Matching then means salvage, which is a sourcing problem with a lead time before it is a bricklaying one. The [federation and heritage page](federation-heritage-restoration.html) covers who makes brick in WA and what can still be matched.",
            "**Whether the cause has been diagnosed.** A repair quoted off the visible damage, with no view on why it happened, is a repair that may need doing twice. That is the most expensive outcome available in this trade and it usually starts with the cheapest quote.",
            "**Whether the job is an opening.** A bricked-up doorway and a new opening are priced on whether the wall is structural, whether it is one leaf or two, and whether the brick can be matched. The [bricking up and new openings page](bricking-up-and-new-openings.html) sets out what each involves.",
            "**Access.** Ground level with a clear approach, or an upper storey over a paved courtyard with no room for a scaffold.",
            "**Salt and moisture exposure.** Coastal air, bore water reticulation and rising groundwater all shorten the life of a repair that does not deal with the water source, which is why the water source is part of the job rather than an optional extra.",
            "**Heritage and appearance.** Matching a mortar colour and joint profile on a facade, or reinstating tuckpointing, is skilled work priced accordingly. The same repair on a wall nobody sees is not the same job."
          ]
        },

        { h2: "The parts of a quote that are not brickwork" },
        { p: "These are where quotes diverge, and where a cheap one is usually cheap because something below has been left out rather than because the labour rate is better." },
        {
          ul: [
            "Footings, and the excavation and spoil removal that go with them",
            "Scaffolding, and propping or needling where a wall is being opened up",
            "Engineering design and certification where anything structural changes",
            "Council building permit fees",
            "Salvage sourcing for brick matching",
            "Making good render, paint, paving or garden at the edges of the work",
            "Other trades in the wall - electrical in an opening being closed up, or roof plumbing feeding a damp problem"
          ]
        },
        {
          p: [
            "Of those, the permit fees are the only fixed numbers, because they are set by regulation rather than by the tradesperson. As of 1 July 2026, an uncertified building permit application costs 0.32% of the estimated value of the work, never less than $121, plus a Building Services Levy of $61.65 on work valued at $45,000 or less. That makes **$182.65** for most domestic jobs that need a permit, such as a brick front fence or a new opening cut into a wall. Whether your job needs a permit at all is a question for your council.",
            "The Construction Training Fund levy, 0.2% of the value, now applies only to work over $100,000. It used to start at $20,000, so older quotes and older advice online may still include it on a mid-sized job. For a project starting on or after 1 July 2026 under $100,000, it should not be there. The [fences page](brick-fences-boundary-walls.html) sets out the permit fees in full, with a worked example."
          ]
        },
        {
          note: "Fees are from Schedule 2 of the [Building Regulations 2012](https://legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_49614.htm/%24FILE/Building%20Regulations%202012%20-%20%5B04-ad0-00%5D.html?OpenElement) as in force from 1 July 2026, and match the [City of Kalamunda's building fees page](https://www.kalamunda.wa.gov.au/building-development/building/building-fees). The training levy threshold is from the [Construction Training Fund](https://ctf.wa.gov.au/levy). Statutory fees usually change on 1 July, so confirm with your council when you apply."
        },

        { h2: "What the law says about what you pay" },
        { p: "This is the part worth reading twice. These are Western Australian rules, they are specific, and they apply to a bricklayer working directly for you - not only to registered building companies. Under the Home Building Contracts Act a builder is anyone who carries on a business doing home building or associated work for others, whether or not they are registered." },

        { h3: "The contract has to be in writing" },
        { p: "For a fixed-price home building or associated work contract valued between $7,500 and $500,000, the agreement must be in writing, contain all the terms, be dated, and be signed by both parties. An oral agreement does not satisfy the Act. If someone wants to do a $20,000 job on a handshake, that is not informality, it is non-compliance." },

        { h3: "A deposit is capped at 6.5 per cent" },
        { p: "A home building work contract cannot require a deposit before work starts that exceeds 6.5 per cent of the total cost of the work. Below $7,500 or above $500,000 the Act does not apply and there is no statutory cap. So on a $30,000 job, a request for $10,000 up front is not a negotiating position - it is outside what the contract is allowed to provide for." },

        { h3: "Progress payments only cover work already done" },
        { p: "Once work has started, a progress payment can only be for work actually performed or materials already supplied. The example Building and Energy gives is exactly this trade: a builder cannot demand a progress payment for the purchase and delivery of bricks until the bricks have been delivered. Needing the money up front to buy materials is the oldest pattern in domestic building disputes, and the Act addresses it directly." },

        { h3: "Variations, price rises and defects" },
        {
          p: [
            "**Variations go in writing.** A change to the work normally has to be written down, dated and signed by both of you, with a copy given to you before the varied work starts. The exceptions are changes a building surveyor directs, or circumstances nobody could have foreseen when the contract was signed.",
            "**No rise-and-fall clauses.** A contract covered by the Act can't include a clause letting the price rise with costs during the job. The price should be as fixed and final as possible. Passing on an increase in taxes or duty is generally allowed.",
            "**Defects are the builder's to fix.** The builder must make good defects at no cost to you if you notify them in writing within four months of practical completion. Put it in writing, and keep a copy."
          ]
        },

        { h3: "On bigger building jobs, insurance before you pay anything" },
        {
          p: [
            "Where residential building work is valued over $20,000, the builder must take out home indemnity insurance in the name of the owner before accepting payment or commencing work. Not afterwards, and not on request.",
            "It covers completion or rectification up to $200,000, or the contract value if that is less, including claims for defective work, and loss of deposit up to $40,000, with a $500 excess. Cover runs through construction and for six years from practical completion. It pays out where the builder dies, disappears or becomes insolvent.",
            "It does not apply to every brickwork job. Residential building work means constructing a new dwelling, extending or renovating an existing one, placing a dwelling on land, or multi-unit grouped homes. Insurance is not required where the work is under $20,000, where no building permit is needed, or for associated work such as a fence done on its own under a separate contract. So a standalone fence or a repair that needs no permit falls outside it. Brickwork that is part of an extension or renovation worth more than $20,000, and needing a permit, falls inside it, and on that job you should see the certificate before any money moves."
          ]
        },

        { h3: "And registration, on larger jobs" },
        { p: "Building work needs a registered building contractor once it requires a building permit and reaches $20,000, or $50,000 for a Class 10a building such as a garage, shed or carport. Fences, free-standing walls and retaining walls are classed as incidental structures and sit outside that requirement whatever they cost. There is more on checking registration on [the homepage](index.html)." },

        { h3: "If the job was agreed at your door" },
        {
          p: [
            "The national consumer law has specific rules for work agreed at your door. If you agree at the door, or on an uninvited phone call, to work worth more than $100, you have a **10 business day cooling-off period** to cancel, starting the business day after you sign or receive the agreement. During that time the trader can't take any payment and can't start the work, except for emergency repairs, and can't ask you to waive the cooling-off period.",
            "Door-to-door traders can only call between 9am and 6pm on weekdays and 9am and 5pm on Saturdays, never on Sundays or public holidays, and must leave if you ask or if you have a 'do not knock' sign. If they break the rules, the cooling-off period stretches to three months, or to six months if they didn't tell you about it or give you a written agreement. A trader who wants cash today or to start straight away is asking you to give up rights the law gives you."
          ]
        },

        { h3: "If something goes wrong" },
        { p: "Building and Energy can deal with contract disputes on fixed-price home building contracts between $7,500 and $500,000, if the complaint is lodged within three years of the cause arising. Complaints about the standard of workmanship can be lodged whatever the contract value, within six years of the work being completed." },
        {
          note: "Contract, deposit, progress payment, variation, rise-and-fall, defect and dispute rules are from Building and Energy's [Home Building Contracts Act fact sheet](https://www.wa.gov.au/system/files/2024-10/home_building_contracts_act_factsheet.pdf), which says the Act applies \"where the value of the fixed price contract is between $7,500 and $500,000\" and that a contract cannot provide for a deposit \"that exceeds 6.5 per cent of the total cost of the work\". Insurance cover, limits and exemptions are from the [Home indemnity insurance fact sheet](https://www.wa.gov.au/system/files/2025-11/2510324_home_indemnity_insurance.pdf). Registration thresholds and the incidental structure exemption are from [Do I need to be a registered building contractor?](https://www.wa.gov.au/government/publications/do-i-need-be-registered-building-contractor). Door-to-door rules are from the ACCC's [Telemarketing and door-to-door sales](https://www.accc.gov.au/consumers/buying-products-and-services/telemarketing-and-door-to-door-sales) and Consumer Protection WA's [Ask us: Door-to-door sales](https://www.consumerprotection.wa.gov.au/publications/ask-us-door-door-sales). Figures and thresholds change, so confirm the current position before relying on them for a particular contract." },

        { h2: "Making three quotes comparable" },
        { p: "Three quotes only compare if they describe the same job. Before comparing totals, line them up on these." },
        {
          ol: [
            "**Are they in the same unit?** Per square metre, per lineal metre, per brick and per opening are not interchangeable.",
            "**Do they agree on what is wrong?** On repair work especially, two quotes that diagnose differently are quotes for two different jobs.",
            "**Is the cause being addressed, or only the damage?**",
            "**Rake-out depth on repointing, and the mortar mix.** A shallow scratch-and-fill and a proper rake-out are not the same work and will not last the same time.",
            "**Brick matching - new or salvaged, and checked against your wall in daylight?**",
            "**Scaffolding, propping, permits and engineering - in or out?**",
            "**Making good - who reinstates the paint, render, paving or garden?**",
            "Only then, the totals."
          ]
        },

        { h2: "Red flags on price" },
        {
          ul: [
            "A deposit above 6.5 per cent on a contract the Act covers, or a large cash deposit with no written contract",
            "A price given over the phone or from a photo, for repair work, without anyone looking at the wall",
            "A quote that does not say why the damage happened",
            "Pressure to decide today, or a discount that expires",
            "An offer made at your door, particularly for repointing or roof and wall work, where the tradesperson happened to be working nearby, and above all one that asks for payment or wants to start before the 10 business day cooling-off period is up",
            "A refusal to provide the home indemnity insurance certificate on a job that needs it: residential building work over $20,000 that requires a building permit",
            "A number well below the others with no explanation of what is being done differently"
          ]
        },

        { h2: "What to send when you ask for a price" },
        { p: "The more of this you provide, the closer a first indication will be to the final number, and the less likely you are to get a quote that changes once someone is on site." },
        {
          ul: [
            "Photographs: one from a distance showing the whole wall, one close up on the damage",
            "Rough dimensions - length and height, or the size of the affected area",
            "The approximate age of the building",
            "Single or double storey, and what the access is like",
            "Whether it is face brick, painted, rendered or bagged",
            "Anything you already know about the cause: a leaking gutter, reticulation on the wall, a garden bed against it, recent tree removal",
            "Whether anyone has repaired it before"
          ]
        },

        { h2: "Frequently asked questions" },
        {
          faqs: [
            {
              q: "What is the going rate for a bricklayer in Perth?",
              a: "There is a per-thousand-bricks trade rate that bricklayers get subcontracting to builders on new construction, and it is the figure most often quoted online. It does not transfer to a domestic repair, where the brick laying is often the smaller part of the job and the footings, access, matching and making good are the rest. For your job the useful question is what unit the work is priced in, which the section above sets out."
            },
            {
              q: "How much does a bricklayer charge to lay 1000 bricks?",
              a: "A per-thousand figure is the subcontract rate builders pay on new houses, covered in the answer above. A homeowner's job is rarely priced that way, and on repointing no new brick is laid at all, so it is not a number to measure a domestic quote against."
            },
            {
              q: "How much does tuckpointing or repointing cost in Perth?",
              a: "Every job is different. Repointing is priced per square metre of wall and tuckpointing by the metre of joint, and the state of the existing mortar, the rake-out depth, access and scaffold move the cost more than the size of the house does. A previous cement repoint that has to come out is the most expensive starting point. The page on [what tuckpointing costs in Perth](tuckpointing-repointing.html) sets out what moves the price and what to check on a quote. Send through what you need via [the enquiry form](#enquiry), by phone on (08) 9516 1337, or by emailing hello@perthbrickwork.com.au, and it goes to a bricklayer who does that work, who can give you a proper indication once they know the job."
            },
            {
              q: "How much does it cost to rebuild a brick wall?",
              a: "A rebuild is priced per square metre of wall, and the figure turns on things a photo cannot show: whether the brick can be reused or matched, what the footing is like, whether the wall is structural, and why it failed in the first place. A rebuild that does not deal with the cause tends to fail the same way. Send photographs and rough dimensions through via [the enquiry form](#enquiry), by phone on (08) 9516 1337, or by emailing hello@perthbrickwork.com.au, and it goes to a bricklayer who does that work, who can give you a proper indication once they know the job."
            },
            {
              q: "How much does a brick fence cost in Perth?",
              a: "Fences are priced by the lineal metre against a height and a finish, with piers, gates and demolition often priced separately. Height moves the cost far more than length does, because a taller wall needs a bigger footing and closer piers. If the fence needs a building permit, the statutory fees for most domestic fences are $182.65 as of 1 July 2026. The [fences page](brick-fences-boundary-walls.html) covers what drives the rest. Send through what you need via [the enquiry form](#enquiry), by phone on (08) 9516 1337, or by emailing hello@perthbrickwork.com.au, and it goes to a bricklayer who does that work, who can give you a proper indication once they know the job."
            },
            {
              q: "How much deposit can a bricklayer ask for?",
              a: "On a fixed-price contract between $7,500 and $500,000, no more than 6.5 per cent of the total cost of the work before work starts. Outside that range the Act does not apply and there is no statutory cap. After work starts, payments can only be for work already performed or materials already delivered."
            },
            {
              q: "Do I need a written contract for brickwork?",
              a: "For a fixed-price job between $7,500 and $500,000, yes - the Act requires it in writing, with all the terms, dated and signed by both parties, and an oral agreement does not comply. Below that threshold it is not a legal requirement, but a written scope is still the thing that prevents most disputes, because most disputes in this trade are about scope rather than quality."
            },
            {
              q: "Does home indemnity insurance apply to a brickwork job?",
              a: "Only to some. It applies to residential building work valued over $20,000 that needs a building permit, such as brickwork that is part of an extension or renovation, and the cover has to be taken out in your name before the builder accepts payment or starts work. It is not required for work under $20,000, for work that needs no building permit, or for associated work such as a fence done on its own under a separate contract."
            },
            {
              q: "Why is one quote so much cheaper than the others?",
              a: "Usually scope rather than rate. The common gaps are rake-out depth on repointing, whether the cause is being addressed or only the damage, whether scaffolding and making good are included, and whether brick matching is new or salvaged. Line the quotes up on those before comparing totals."
            },
            {
              q: "Can you give me a ballpark over the phone?",
              a: "For some jobs, once we know the unit it is priced in and the rough size, yes. For repair work the honest answer is that a number given without anyone looking at the wall is a guess, and a guess that later moves is worse for you than a short wait for a real figure. Send photographs and dimensions through and it will be as close as it can honestly be."
            },
            {
              q: "Someone knocked on my door and offered to repoint my wall. Is that normal?",
              a: "Be careful, and know your rights. If you agree at the door to work worth more than $100, the national consumer law gives you 10 business days to cancel, and the trader can't take any payment or start the work in that time, except for emergency repairs. A trader who wants a deposit on the spot or to start today is breaking that rule. Take the details, don't pay anything, check the business, and get an independent quote."
            }
          ]
        },
        {
          form: {
            headline: "Get a price for your job",
            preset: "Quote request",
            placeholders: {
              size: "e.g. repointing the front facade of a 1930s double brick home, roughly 20 square metres, single storey"
            },
            extraFields: [
              {
                name: "buildingAge",
                label: "Roughly how old is the building?",
                type: "select",
                required: false,
                after: "size",
                options: ["Pre-1940", "1940-1980", "Post-1980", "Not sure"]
              }
            ]
          }
        },

        { h2: "Related" },
        {
          ul: [
            "[Tuckpointing and repointing in Perth](tuckpointing-repointing.html)",
            "[Brick repairs and crack stitching in Perth](brick-repairs-crack-stitching.html)",
            "[Lintel repair and replacement in Perth](lintel-repair-replacement.html)",
            "[Bricking up openings and new doorways in Perth](bricking-up-and-new-openings.html)",
            "[Brick and rendered fences in Perth](brick-fences-boundary-walls.html)",
            "[About Perth Brickwork](about.html)"
          ]
        }
      ]
    }
  ],

  legacyRedirects: [
    {
      from: "brick-repairs-repointing-tuckpointing.html",
      to: "tuckpointing-repointing.html",
      also: ["brick-repairs-crack-stitching.html", "federation-heritage-restoration.html"]
    }
  ],

  /* Suburb pages. Deliberately empty: v6 rules them out until the core pages
     are live and each suburb page has genuinely differentiated content. An
     unsupported suburb list is the scaled-content pattern to avoid. */
  areas: [],

  /* --- Homepage body ------------------------------------------------------ */
  homeBlocks: [
    {
      form: {
        headline: "Tell us about your job",
        intro: [
          "Send through what you need done and it goes to a bricklayer who covers your part of Perth.",
          "The form asks about size, access and the age of the building rather than just name and number, because those are the details that determine what the job actually is. A price given without them is a guess."
        ],
        showPhone: true
      }
    },

    { h2: "The work we cover" },

    { h3: "Tuckpointing and repointing" },
    { p: "Mortar fails long before brick does. Repointing is maintenance. Tuckpointing is a decorative finish found on Perth's federation-era and inter-war housing, and it is a specialist skill, closer to a separate trade than to everyday bricklaying. [Tuckpointing and repointing in Perth](tuckpointing-repointing.html)" },

    { h3: "Brick repairs and crack stitching" },
    { p: "Cracked, spalled or fretting brickwork. Cracking is sometimes maintenance and sometimes a structural problem, and telling the difference is what stops you paying twice. [Brick repairs and crack stitching in Perth](brick-repairs-crack-stitching.html)" },

    { h3: "Lintel repair and replacement" },
    { p: "Rusted and failing lintels over windows and doors. The steel rusts, expands and lifts the brickwork above it, which looks like a structural crack and is usually a smaller job than the footing problem it gets mistaken for. [Lintel repair and replacement in Perth](lintel-repair-replacement.html)" },

    { h3: "Bricking up openings and new doorways" },
    { p: "Bricking up old doorways, windows and air conditioner holes, and cutting in new openings. Both turn on the same two questions: what is the wall carrying, and will the repair be visible afterwards. [Bricking up openings and new doorways](bricking-up-and-new-openings.html)" },

    { h3: "Federation and heritage brick restoration" },
    { p: "Reinstating tuckpointing someone repointed over, matching salvaged period brick, and working within a council heritage or character area. [Federation and heritage brick restoration in Perth](federation-heritage-restoration.html)" },

    { h3: "Brick restoration" },
    { p: "Cleaning, repointing and repairing a weathered wall as one job, in the right order. [Brick restoration in Perth](brick-restoration-perth.html)" },

    { h3: "Brick and rendered fences" },
    { p: "Front fences, boundary walls, piers, gate openings and letterboxes. Usually a fixed-scope job that can be quoted accurately once someone has stood on the frontage, unless part of it turns out to be retaining. [Brick and rendered fences in Perth](brick-fences-boundary-walls.html)" },

    { h3: "Extensions and additions" },
    { p: "Double brick extensions, garage conversions, additions. Some extensions and additions will need to be contracted through a registered builder rather than engaged with a bricklayer directly, depending on the value and nature of the work. Send the job through either way and it will be pointed at whoever is the right fit for it. [Brick extensions and additions in Perth](brick-extensions-additions.html)" },

    { h2: "What we don't cover" },
    { p: "Worth saying plainly, because it saves you a phone call." },
    {
      p: [
        "**Limestone retaining walls.** Limestone walling in Perth is a different trade to bricklaying. Different suppliers, different blocks, different handling, and largely different contractors.",
        "**Paving, concreting and landscaping.** Adjacent trades, not this one.",
        "**Structural engineering.** If a wall is moving, an engineer diagnoses it and a bricklayer repairs what the engineer identifies. Doing it in the other order is how people pay for the same wall twice. The [brick repairs and crack stitching page](brick-repairs-crack-stitching.html) covers how to tell which one you need."
      ]
    },

    { h2: "Why there is no single per-brick or hourly rate" },
    {
      p: [
        "People often arrive looking for a rate per thousand bricks, because that is how bricklayers are paid subcontracting to builders on large sites.",
        "It does not translate to a domestic job. On a homeowner's job the brick laying is frequently a minority of the total. Footings, access, scaffolding, spoil removal, piers and approval can add up to more than the brickwork itself, and on repointing there is no new brick being laid at all.",
        "What moves the cost is set out per job type on the [fences page](brick-fences-boundary-walls.html), the page on [what tuckpointing costs in Perth](tuckpointing-repointing.html) and the [brick repairs and crack stitching page](brick-repairs-crack-stitching.html), because a single rate means nothing across jobs this different.",
        "The [Perth brickwork cost guide](brickwork-cost-guide.html) sets out the unit each job type is quoted in, what moves the number, and the WA rules on deposits, contracts and insurance."
      ]
    },

    { h2: "How to check a bricklayer before you hire them" },
    { p: "Three things, about five minutes' work." },
    {
      p: [
        "**1. Check registration on larger jobs.** Building work in Western Australia has to be carried out by a registered building contractor, rather than engaged with a tradesperson directly, once it needs a building permit and the value reaches $20,000 - or $50,000 where the work is a Class 10a building such as a private garage, shed or carport. Fences, free-standing walls and retaining walls are the exception: they are classed as incidental structures and sit outside the registration requirement whatever they cost, which is why a substantial brick fence can still be engaged with a bricklayer directly. Building and Energy publishes a public register you can search by name or registration number, and it takes about a minute. If your job is over those thresholds, or anyone is quoting to build rather than to repair, check it.",
        "**2. Ask to see two jobs like yours.** Not a gallery. Two addresses done in the last year that you could drive past. On tuckpointing this matters more than on anything else, because few people do it and the difference between good and bad is visible from the footpath.",
        "**3. Get the scope in writing before any money changes hands.** For a fence: height, length, footing depth, pier spacing, whether any of it is retaining, and who removes the spoil. For repointing: mortar mix and rake-out depth. Most disputes in this trade are scope disputes rather than quality disputes."
      ]
    },
    {
      note: "Registration thresholds are from [Building and Energy's builders' registration guidance](https://www.wa.gov.au/government/multi-step-guides/builders-registration), which requires contractor registration where the building work requires a building permit, has a value of \"$50,000 or more if the work relates to a Class 10a building (such as a private garage, shed or carport); or $20,000 or more for other types of building work\", and is located within the area of the Building Services Board's jurisdiction. The incidental-structure exclusion, which covers a \"chimney; mast; swimming pool; fence; free standing wall; retaining wall\" among others, is from [Do I need to be a registered building contractor?](https://www.wa.gov.au/government/publications/do-i-need-be-registered-building-contractor). Being outside the registration requirement does not put a structure outside the need for a building permit, and both thresholds and exclusions are subject to change - confirm current requirements before relying on them for a particular job."
    },

    { h2: "Where we cover" },
    { p: "The whole Perth metropolitan area. North through Joondalup, Scarborough and Morley. Central across Perth and Victoria Park. East to Midland and Kalamunda. West to Fremantle and Cottesloe. South to Armadale and Rockingham. If your suburb sits anywhere between those, it is covered." },
    { p: "Jobs outside the metro area can still be sent through - there is just no guarantee anyone covers that far out." },

    { h2: "Frequently asked questions" },
    {
      faqs: [
        {
          q: "Does this cost me anything?",
          a: "No. Sending an enquiry costs you nothing and there is no obligation."
        },
        {
          q: "Can you give me a price over the phone?",
          a: "Not one worth having. On repointing, the state of the existing mortar and the access decide it. On a fence, pier spacing and whether any of it is retaining move the number more than length does. Neither can be assessed over the phone."
        },
        {
          q: "Do you do limestone retaining walls?",
          a: "No. Different trade. See the \"what we don't cover\" section above."
        },
        {
          q: "Do you cover my suburb?",
          a: "The whole Perth metropolitan area - Joondalup to Rockingham, Fremantle to Midland and Kalamunda. Send it through either way."
        },
        {
          q: "What happens to my details?",
          a: "They are used to get your job in front of a bricklayer who does that type of work. The full position is on the [About page](about.html) and in the [privacy policy](privacy.html)."
        }
      ]
    },

    { h2: "About Perth Brickwork" },
    {
      p: [
        "Perth Brickwork is run from Perth, operating under ABN 78 538 005 810.",
        "We are not a directory and not a quote comparison site. What we do is ask about a job properly, publish what we have researched about how these jobs are priced and regulated in Perth, and get the job to a bricklayer who does that kind of work.",
        "[More about how this works, and how we're paid](about.html)"
      ]
    }
    /* TODO (Brad): the hero image depicts a fence rather than the page's lead
       service (repointing/tuckpointing). A straight swap to a better-matching
       illustrative image is worth doing at some point - not urgent.
       Decision recorded 28 July 2026. */
  ],

  /* --- About page body ---------------------------------------------------- */
  aboutBlocks: [
    { h2: "Who runs this" },
    {
      p: [
        "Perth Brickwork is run by Brad - born and bred in country WA and now living in Perth. Perth Brickwork is a registered business, operating under ABN 78 538 005 810.",
        "Before this I spent two years in the construction materials industry. I have not laid brick and I do not claim to, but I can help connect you up with some great people who can. For how a specific job gets built, the bricklayer is the one to ask."
      ]
    },

    { h2: "What this business does" },
    {
      p: [
        "We take enquiries from Perth homeowners about bricklaying work and we get them to a bricklayer who does that type of job.",
        "We do not build, lay, point, repair, excavate, quote, attend site or certify anything. There is no crew and no equipment. Every physical part of a job is done by the bricklayer.",
        "The other half of what we do is research. The front fence provisions on the [fences page](brick-fences-boundary-walls.html) were put together from each local government's own published fence policy, local law or guidance page, so a homeowner can see the rule for their own council rather than one figure for the whole metro area. Every entry links to its source and records when it was checked."
      ]
    },
    {
      image: {
        src: "images/bricks-pallet-and-tools.jpg",
        alt: "A stack of red bricks on a pallet with a trowel, spirit level and line reel beside them",
        width: 1000,
        height: 614
      }
    },

    { h2: "What we don't cover, and why" },
    {
      p: [
        "We stick to bricklaying. That means repointing, tuckpointing and brick repairs, brick and rendered fences and boundary walls, and extensions and additions - some of which need to go through a registered builder rather than to a bricklayer directly.",
        "Limestone walling is a separate trade in Perth. Different suppliers, different blocks, different handling, and largely different contractors. Sending a limestone retaining wall enquiry to a bricklayer wastes the homeowner's time and the bricklayer's.",
        "Paving, concreting, landscaping and structural engineering are all adjacent trades we do not handle either."
      ]
    },

    { h2: "What happens after you enquire" },
    { p: "After you submit the form or leave a voicemail, you will be contacted by a local bricklayer if they can help." },
    { p: "Your job goes to one bricklayer rather than to everyone buying leads that day, so you get one conversation rather than five calls before you have put the kettle on. Your details are not sold, not added to a marketing list, and not shared with advertisers. The full position is in the [privacy policy](privacy.html)." },
    { p: "Perth Brickwork is paid by the bricklayer, not by you. Quotes are free and there is no obligation to proceed." },

    { h2: "Where we cover" },
    { p: "The whole Perth metropolitan area. North through Joondalup, Scarborough and Morley. Central across Perth and Victoria Park. East to Midland and Kalamunda. West to Fremantle and Cottesloe. South to Armadale and Rockingham." },

    { h2: "Contact" },
    {
      p: [
        "Brad  \nPerth Brickwork  \nABN 78 538 005 810  \nPhone: (08) 9516 1337  \nEmail: hello@perthbrickwork.com.au",
        "The fastest way to get a job looked at is [the form on the homepage](index.html#enquiry). The phone number is there for anything else."
      ]
    },
  ],

  /* --- Privacy page body --------------------------------------------------
     Must stay accurate to the actual form fields above and to the lead-passing
     disclosure on the about page. If you change the form, change this. */
  privacyBlocks: [
    { h2: "What this website collects" },
    { p: "When you use the enquiry form on this site, we collect what you type into it: **what you need, your suburb, a description of the job, your name, your phone number,** and anything you add in the optional notes field. On the tuckpointing, brick repairs and heritage restoration pages, the form also asks the rough age of the building, which is optional. There are no other fields, and the site does not ask for an address, an email address or any payment detail." },
    { p: "Alongside the details you enter, the page the enquiry was sent from, the first page you viewed on this site, and the referring website (if any, the site address only) are recorded with the enquiry. We use them to see which pages produce enquiries. They are not passed to the bricklayer as part of your enquiry." },

    { h2: "How it's used, and who it goes to" },
    { p: "Your details are used for one purpose: to get your job in front of a bricklayer in your part of Perth who does that type of work, so they can contact you about it." },

    { h2: "Who processes the form" },
    { p: "The form submits directly to our own system rather than to a third-party form service. That system is hosted on Supabase, so your details pass through their servers to reach us, and a Cloudflare Turnstile check runs in your browser first to filter out automated spam. Both companies publish their own privacy policies on their websites." },

    { h2: "Analytics" },
    { p: "This site may use Google Analytics to understand how visitors find and use it - for example, which pages are viewed. Google Analytics uses cookies and collects anonymous usage data such as your general location and device type. It does not see anything you type into the enquiry form." },

    { h2: "Phone calls" },
    { p: "If you call the number on this site, standard call records apply. We don't record calls." },

    { h2: "Your choices" },
    { p: "If you'd like the details you submitted to be deleted, call (08) 9516 1337 and ask - they'll be removed." },

    { h2: "Contact" },
    { p: "Questions about this policy can be directed to Perth Brickwork, ABN 78 538 005 810, on (08) 9516 1337 or hello@perthbrickwork.com.au." }
  ],

  /* --- Real-evidence placeholders (do not fake these) ----------------------
     These stay empty until a real, operating business supplies real content.
     No invented reviews, names, star ratings, or project photos. Ever. */
  testimonials: [],
  photos: []
};
