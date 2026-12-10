// Blog post data + body content. Hand-written by the BH Drywall Metro Detroit team for SEO + customer value.
// Bodies use a very small markdown-ish dialect: lines starting with `## ` are H2, `### ` are H3,
// lines starting with `- ` are list items, blank lines split paragraphs.

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle?: string;
  excerpt: string;
  category: "Residential" | "Commercial" | "Safety" | "Security";
  readMinutes: number;
  date: string; // ISO
  heroImage: string;      // /blog/<slug>-hero.png
  heroAlt: string;
  secondaryImage: string; // /blog/<slug>-secondary.png
  secondaryAlt: string;
  body: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "smoke-damaged-drywall-clean-or-replace-detroit",
    title: "Does Smoke-Damaged Drywall Need to Be Replaced? A Metro Detroit Guide After a House Fire",
    metaTitle: "Smoke-Damaged Drywall: Clean or Replace? | Metro Detroit",
    excerpt:
      "Drywall that only has a light film of smoke on the paint can usually be cleaned, sealed and repainted. Board that is charred, soaked by the fire hose, stained through, or still smells after cleaning has to be cut out and replaced. Here is how to tell which you have after a fire in a Metro Detroit home.",
    category: "Residential",
    readMinutes: 6,
    // Local noon on purpose, same as the other posts: a bare date prints a day early.
    date: "2026-12-07T12:00:00-04:00",
    heroImage: "/blog/drywall-hole-repair-vs-large-patch-hero.png",
    heroAlt: "A section of wall cut out and replaced with new drywall, taped and mudded, in a Metro Detroit home",
    secondaryImage: "/blog/new-construction-drywall-phases-secondary.png",
    secondaryAlt: "Stacked new drywall sheets and finishing tools ready for a rebuild",
    body: `
Not always. Drywall that only has a light film of smoke on the paint, and is dry and firm, can usually be cleaned, sealed with a stain-blocking primer and repainted. Drywall that is charred, blistered, soaked by the fire hose, stained through to the back, or that still smells of smoke after it has been cleaned has to be cut out and replaced. The room where the fire started almost always needs new board. The rooms around it often do not.

This is the time of year it comes up. Furnaces, space heaters and holiday cooking are all running, and in the first two days of December alone Detroit firefighters answered early-morning house fires on the west side and the northwest side. The Detroit Fire Department has been urging home heating safety since a deadly space heater fire in October. When the smoke clears, the question every family asks next is what can be saved.

## First, three things that come before the drywall

- **Wait until the house is released.** Do not go back in until the fire department says it is safe, and have the electrical and the furnace checked before power and heat go back on.
- **Air it out and protect yourself.** Soot is fine, oily and irritating. Open windows, wear gloves and a proper mask while you look around, and keep children and pets out of the affected rooms.
- **Take photos of everything before anything is cleaned or removed,** every wall and ceiling, close up and from across the room. You will want them later.

## How to tell if a wall can be cleaned

Look at the board, then press on it.

- **Light gray film that wipes off on a dry sponge.** This is surface smoke. The board is usually fine.
- **Yellow or brown staining that is the same all over the wall.** Typical of a kitchen fire or a smoldering fire. It can often be cleaned and sealed if the board is firm.
- **Firm, dry board when you press with your thumb.** A good sign. Paper that is intact and gypsum that is hard can take a cleaning and a primer.
- **Smoke only on the surface, not around outlets and switch plates.** Pull a cover plate. If the inside edge of the box hole is clean, smoke probably did not travel through the wall cavity.

## When the drywall has to be replaced

- **Charring, blistering or bubbled paper.** Heat has damaged the paper face, and the board has lost its strength.
- **It got wet putting the fire out.** Drywall soaked by hose water goes soft and can grow mold within days, the same as any [water-damaged drywall](/services/water-damage-drywall-repair/).
- **Stains that bleed back through primer,** or heavy black soot that does not come off with a dry sponge.
- **Smoke inside the wall.** Soot around outlet boxes, at the top of the wall or along the ceiling line means smoke got into the cavity. Cleaning the face will not reach it, and the insulation behind it holds the odor.
- **A smell that comes back.** If a room still smells of smoke a few weeks after cleaning, especially on warm or humid days, the odor is in the board or the cavity, not on the paint.

Ceilings take more smoke than walls because smoke rises, so the ceiling in the fire room is very often a replace even when the lower walls clean up.

## Older Metro Detroit houses: plaster and smoke

Many pre-war homes in Detroit, Dearborn, Hamtramck, Ferndale and Royal Oak still have plaster walls, often patched with drywall over the years. Plaster is harder than drywall and often cleans better, but it cracks in the heat and the lath behind it can char. Cracks that open after a fire, or plaster that sounds hollow when you tap it, usually mean that section comes down and is replaced with drywall. Our [plaster repair vs drywall guide](/blog/plaster-repair-vs-drywall-metro-detroit/) explains how the two are matched so the new wall does not stand out.

## The order the work is done in

- **Soot and odor cleanup comes first,** usually by a fire restoration company, because sanding or cutting drywall in a house full of loose soot spreads it everywhere.
- **Damaged board is cut out** back to clean, firm material, and the cavity is checked, cleaned and allowed to dry.
- **Insulation that smells of smoke is replaced** while the wall is open.
- **New drywall is hung, taped and finished,** and the texture is matched to the walls that stayed.
- **Every surface that stays gets a stain- and odor-blocking primer** before paint, so old smoke staining does not bleed through the new color.

## What drives the cost

We do not price smoke damage from a description, because the job depends on a few things:

- **How many rooms and ceilings** are affected, and how much board has to come out.
- **Whether the walls are drywall or plaster,** and what is behind them.
- **Whether the walls got wet** when the fire was put out.
- **The texture and finish** to match, and how much priming and paint follows.

Call (313) 236-4558 for a price on your job.

## Drywall repair after a fire in Metro Detroit

BH Drywall Metro Detroit handles [drywall repair](/services/drywall-repair/), from a single smoke-stained ceiling to whole rooms rebuilt and finished, across Wayne, Oakland and Macomb counties, from Detroit and Dearborn to Livonia, Southfield, Royal Oak, Troy and Warren.

If your home has smoke damage, call us at (313) 236-4558 or send the [contact form](/quote/) with photos of the walls and ceilings. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "condensation-on-walls-in-winter-drywall-michigan",
    title: "Why Are My Walls Wet in Winter? Condensation and Drywall in Metro Detroit Homes",
    metaTitle: "Why Are My Walls Wet in Winter? | Metro Detroit",
    excerpt:
      "Walls that feel damp or show water beads on cold days are usually condensation: warm, humid indoor air meeting a cold outside wall. Here is how to tell it from a leak, what it does to drywall over a Michigan winter, and when the board has to be cut out and replaced.",
    category: "Residential",
    readMinutes: 6,
    // Local noon on purpose, same as the other posts: a bare date prints a day early.
    date: "2026-11-23T12:00:00-04:00",
    heroImage: "/blog/water-damage-flood-cut-michigan-secondary.png",
    heroAlt: "New drywall installed after water damage restoration in Metro Detroit",
    secondaryImage: "/blog/basement-drywall-finishing-metro-detroit-secondary.png",
    secondaryAlt: "Freshly mudded and sanded basement drywall ready for primer in Michigan",
    body: `
If a wall feels damp, shows beads of water, or grows dark spots only when it is cold outside, it is almost always condensation. Warm indoor air holds moisture from showers, cooking, laundry and breathing. When that air touches a wall surface that is colder than the air's dew point, the moisture turns to water on the paint. It happens on outside walls, in corners and behind furniture, because those are the coldest surfaces in the house. A little of it wiped dry does no harm. Weeks of it, every winter, will ruin the paint and then the drywall.

This is when it starts in Metro Detroit. The cold arrived in the first week of November, the first lake effect snowflakes were in the forecast by November 12, and furnaces across Wayne, Oakland and Macomb counties are now running every day with the windows shut. The house is closed up, the humidifier is back on, and the outside walls are cold for the first time since spring.

## Condensation or a leak? How to tell

The repair is different, so sort this out first.

- **It comes and goes with the temperature.** Condensation shows up on the coldest mornings and fades when it warms up. A leak follows rain, a thaw, or someone using the plumbing.
- **It is on an outside wall.** Condensation favors exterior walls, outside corners, the strip where the wall meets the ceiling, and the wall around windows. Dampness in the middle of an interior wall points to a pipe.
- **It is spread out and on the surface.** Condensation is a wide film, a row of drips, or a patch of gray or black speckles. A leak makes a stain with a brown ring, a bulge, or a line running down from one point.
- **It is behind something.** A dresser, a bed or a full closet against an outside wall blocks warm air from reaching the wall, so the surface behind it gets colder and stays wet longer.
- **A brown stain on the ceiling near the outside wall after snow** is a different problem, usually an ice dam or a roof leak. See [water-damaged ceiling drywall after a roof leak](/blog/water-damaged-ceiling-drywall-after-roof-leak/).

## Why it happens in Metro Detroit houses

- **Older homes with little in the walls.** Many pre-war houses in Detroit, Dearborn, Hamtramck and Ferndale have plaster or drywall over wall cavities with thin insulation or none. The inside face of those walls gets very cold in a hard freeze.
- **Post-war ranches and colonials.** In Warren, Livonia, Royal Oak and Southfield, the usual cold spots are outside corners, closets on exterior walls, and the top of the wall where the attic insulation thins out at the eaves.
- **Newer, tighter houses.** A house that leaks little air holds its humidity. A furnace humidifier left at its fall setting when the temperature drops is one of the most common causes we see.
- **Bathrooms and kitchens.** A bath fan that is weak, not used, or that vents into the attic leaves the shower's moisture in the house. It lands on the coldest wall or ceiling nearby.
- **Finished basements.** Drywall on framing set close to a concrete foundation wall sits next to a cold, sometimes damp surface all winter. Our [basement drywall finishing guide](/blog/basement-drywall-finishing-metro-detroit/) covers how that wall should be built.

## What condensation does to drywall

Drywall is gypsum between two sheets of paper, and the paper is the weak point.

- **First the paint.** It dulls, then bubbles or peels, often in a strip along the ceiling line or in a corner.
- **Then the joints.** Tape lifts and joint compound softens, so seams and corners that were invisible begin to show.
- **Then the paper face.** Paper that stays damp is food for mold. Speckles that wipe off the paint are a surface problem. Staining that comes back from under the paint, or a musty smell from the wall, means it is in the board.
- **Then the gypsum.** Board that has been wet over and over turns soft and crumbly and will no longer hold a screw or a patch.

Press on the area with your thumb. Firm board with marks only on the paint can usually be cleaned, dried, sealed with a stain-blocking primer and repainted. Board that is soft, swollen, crumbling, or stained through from the back needs to be cut out.

## What to do about it

Stop the water first. A repair made over a wall that still gets wet every cold night will fail the same way.

- **Lower the indoor humidity.** Turn the humidifier down as the temperature outside drops. If the windows are fogging or dripping, the air is too humid for the weather.
- **Run the fans.** Use the bath fan during a shower and for a while after, and the range hood when cooking, and make sure both vent outdoors.
- **Let air reach the wall.** Pull furniture a few inches off outside walls and do not pack exterior-wall closets tight to the wall.
- **Keep the heat even.** A closed-off, unheated room has the coldest walls in the house.
- **Deal with the cold spot.** If one corner or one strip of wall is wet every winter, the insulation or air sealing behind it is the real fix, and it is easiest to do while the damaged drywall is already open.

Then the drywall. Damaged sections are cut back to firm, clean board, the cavity is checked and allowed to dry, new board is hung, taped and finished, and the texture is matched so the patch does not show. If you find a large area of mold, or anyone in the house is sensitive to it, have a mold remediation company look at it before the wall is opened.

## What drives the cost

We do not price this from a description, because a few things change the job:

- **How much board is soft or stained,** and whether it is a wall, a corner or a ceiling.
- **What is behind it,** and whether the cavity needs time to dry or insulation work before it is closed.
- **The texture and finish** to be matched, and whether the room needs paint afterward.
- **Whether mold remediation** has to happen before the drywall work.

Call (313) 236-4558 for a price on your job.

## Drywall repair for damp and stained walls in Metro Detroit

BH Drywall Metro Detroit handles [drywall repair](/services/drywall-repair/) and [water damage drywall repair](/services/water-damage-drywall-repair/), from a peeling corner to a full wall replaced and finished, across Wayne, Oakland and Macomb counties, from Detroit and Dearborn to Livonia, Southfield, Royal Oak, Troy and Warren.

If a wall in your home is damp, stained or soft this winter, call us at (313) 236-4558 or send the [contact form](/quote/) with a photo of the wall. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "cracked-drywall-corner-bead-repair-metro-detroit",
    title: "Why Is My Drywall Corner Cracking? Corner Bead Repair in Metro Detroit Homes",
    metaTitle: "Cracked Drywall Corner Bead Repair | Metro Detroit",
    excerpt:
      "A crack running down an outside wall corner usually means the metal or paper-faced corner bead under the compound has come loose, been dented, or is moving with the house as the heat comes on. Here is how to tell which, when a skim of compound is enough, and when the bead has to be replaced.",
    category: "Residential",
    readMinutes: 6,
    // Local noon on purpose, same as the other posts: a bare date prints a day early.
    date: "2026-11-16T12:00:00-04:00",
    heroImage: "/blog/level-5-smooth-walls-michigan-homes-hero.png",
    heroAlt: "Smooth finished drywall walls in a Metro Detroit home after a repair",
    secondaryImage: "/blog/level-5-smooth-walls-michigan-homes-secondary.png",
    secondaryAlt: "Drywall finisher applying joint compound with a wide knife in a Metro Detroit house",
    body: `
A crack that runs straight down an outside corner of a wall is almost always about the corner bead, the metal or paper-faced strip that forms the sharp edge under the joint compound. Either the bead has come loose from the framing, it was dented and the compound over it broke, or the house is moving and the corner is where it shows. If the bead is still tight and straight, the crack can be scraped out and refinished. If the bead flexes, is bent or is rusting, that section has to be cut out and replaced, or the crack comes back.

This is the time of year it shows up. After an unusually mild fall, real cold reached Metro Detroit in the first week of November, and furnaces across Wayne, Oakland and Macomb counties are running for the season. Dry heated air shrinks wood framing a little, and the weak spots in a wall open up first. Thanksgiving is also close, which means tables carried around corners, furniture moved for guests, and the dents that come with it.

## How to tell what is wrong with the corner

Look closely and press on the corner with your thumb before deciding anything.

- **A hairline crack along one edge, bead feels solid.** The compound has separated from the bead or the board beside it. This is usually seasonal movement over a bead that was fastened a little light, and it is the easiest repair.
- **The corner moves or clicks when you press it.** The bead is loose from the framing. More compound on top will crack again within weeks. It needs to be fastened back down, or replaced.
- **A dent, a flattened edge or a chipped corner.** Impact damage from furniture, a vacuum, a stroller or a dog. A shallow dent in a metal bead can be filled; a bent or kinked bead cannot.
- **Rust stains or bubbling at the bottom of the corner.** Moisture has reached a metal bead, often in a basement, a bathroom or next to an exterior door. The water source has to be found before any repair will last.
- **Cracks on several corners in the same room.** Look above them. A pattern like that can point to framing movement or a settling issue, not just one damaged corner.

## Why corners crack in Metro Detroit houses

- **Heating season.** Indoor humidity drops hard once the furnace runs every day. Wood studs dry and shrink slightly, and a corner bead that is held by a few nails rather than screws is often the first thing to let go.
- **Older homes.** Many pre-war homes in Detroit, Dearborn, Ferndale and Grosse Pointe have plaster corners with an original metal bead that has been painted for decades. When that bead rusts or pulls away, the plaster around it cracks in long lines. See our guide to [plaster repair vs drywall](/blog/plaster-repair-vs-drywall-metro-detroit/) if you are not sure which you have.
- **Busy corners.** Hallway corners, stair openings and the corner beside a kitchen doorway take most of the bumps in a house. In post-war ranches and colonials in Warren, Livonia, Royal Oak and Southfield, those are usually the corners we are called to.
- **Finished basements.** Basement walls built in front of concrete see more temperature and moisture swing than the rest of the house, so their corners crack and rust more often.

## How a cracked corner bead is repaired

The right repair depends on what you found above.

- **Bead tight, crack only in the compound.** Scrape out the loose material, fasten the edge of the bead with a few drywall screws if it is anywhere near loose, then fill, feather and sand in two or three thin coats.
- **Bead loose or bent along a short stretch.** Cut out the damaged section, fit a new piece of bead, and fasten it with screws into the framing, kept straight and plumb so it lines up with the rest of the corner.
- **Long or repeated failures.** Replace the bead on the whole corner, often with a paper-faced bead set in compound, which tends to hold up better to bumps and seasonal movement than a nailed metal bead.
- **Finish and texture.** The new corner is feathered out onto both walls and the wall texture is matched, so the repair does not show as a stripe beside the corner. Then it is primed and ready for paint.

If rust or bubbling was the problem, the leak or moisture source is fixed first, and any soft drywall behind the bead is cut out and replaced.

## What drives the cost

We do not price corner repairs from a description, because a few things change the job:

- **How long the damaged section is,** and whether the bead can be refastened or has to be replaced.
- **Drywall or plaster,** and whether the board behind the bead is damaged.
- **The texture and finish** on the walls beside the corner, and whether the room needs paint afterward.
- **How many corners** are cracking, and whether a moisture source has to be dealt with first.

Call (313) 236-4558 for a price on your job.

## Drywall corner repair in Metro Detroit

BH Drywall Metro Detroit handles [drywall repair](/services/drywall-repair/), from cracked and dented corner bead to the [texture matching](/services/texture-matching/) that makes the repair disappear, across Wayne, Oakland and Macomb counties, from Detroit and Dearborn to Livonia, Southfield, Royal Oak, Troy and Warren.

If a corner in your home is cracking or dented, call us at (313) 236-4558 or send the [contact form](/quote/) with a photo of the corner. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "can-drywall-hold-a-tv-without-a-stud",
    title: "Can Drywall Hold a TV Without a Stud? What Metro Detroit Walls Can Take",
    metaTitle: "Can Drywall Hold a TV Without a Stud? | Detroit",
    excerpt:
      "Plain drywall is a poor place to hang a TV on anchors alone. Here is why, how the walls in Metro Detroit homes differ, from plaster in Detroit and Dearborn to steel studs in newer condos, and what to do if a mount has already pulled out.",
    category: "Residential",
    readMinutes: 6,
    // Local noon on purpose, same as the other posts: a bare date prints a day early.
    date: "2026-11-12T12:00:00-04:00",
    heroImage: "/blog/drywall-hole-repair-vs-large-patch-hero.png",
    heroAlt: "Drywall patch being finished with compound on a Metro Detroit living room wall",
    secondaryImage: "/blog/drywall-hole-repair-vs-large-patch-secondary.png",
    secondaryAlt: "Drywall repair taped off and skimmed with compound, with a putty knife and a bucket of compound on a drop cloth",
    body: `
Not safely, for most TVs. Drywall is pressed gypsum between two sheets of paper, and on its own it crumbles around a screw long before it gives up the full weight a mount puts on it. A small, light screen on a flat mount, held by the heavy-duty anchors the mount maker names, can hang between studs. A large TV, and any mount with an arm that swings out, belongs on the framing behind the drywall: a stud, or wood blocking added between two studs.

This is the week the question comes up. Black Friday is November 27, one of the biggest TV-buying weekends of the year, and in the last two weeks Google started suggesting searches like "how to drywall anchor" that were not there in late October. Most of the walls those new TVs go on in Metro Detroit were not built with a TV in mind.

## Why drywall alone is a weak anchor

A wall mount does not just hang straight down. The weight of the screen sits a few inches out from the wall, so the top screws are being pulled outward the whole time. That pull is what drywall handles worst.

- **Plastic expansion anchors** grip only the thin gypsum around them. They are made for pictures and small shelves, not a TV.
- **Toggle and strap anchors** spread the load over a wider area behind the board and do much better, but they still rely on 1/2 inch of gypsum. Treat the number on the package as a best case on new, dry board, not a promise for every wall.
- **Arms make it worse.** A full-motion mount pulled out to the side puts far more leverage on the top fasteners than a flat mount does. That is the setup that most often tears out of a wall.
- **Old or damp board is weaker.** Drywall that has ever been wet, near a bathroom or under a window that leaks, loses strength and can let go suddenly.

The safe rule: follow the mount maker's instructions and weight limits, and if the instructions say studs, use studs.

## What is behind your wall depends on when the house was built

Metro Detroit has a wide mix of housing, and the wall you are drilling into changes the answer.

- **Pre-war homes in Detroit, Dearborn, Grosse Pointe and Highland Park** often have plaster on wood lath, not drywall. Plaster is harder and heavier, a stud finder reads it poorly, and it can crack or let go of the lath when a large anchor expands behind it. Find the stud, or have blocking added. Our guide to [plaster repair vs drywall](/blog/plaster-repair-vs-drywall-metro-detroit/) explains how to tell which one you have.
- **Post-war ranches and colonials in Warren, Livonia, Royal Oak and Southfield** usually have drywall on wood studs, typically 16 inches apart. A stud finder or a small test hole finds them, and a mount screwed into two studs is the setup most mounts are designed for.
- **Newer condos, lofts and apartments, especially in Downtown, Midtown and Corktown,** often have light-gauge steel studs. Wood lag screws do not hold in steel. The mount needs fasteners made for metal studs, or wood blocking installed inside the wall.
- **Finished basements** are often drywall on furring strips or a thin stud wall in front of concrete. There may be very little behind the board to hold anything heavy.

## The fix when the studs are in the wrong place

The TV almost never lines up with the studs where you want it. Above a fireplace, centered on a wall, or in a corner, there may be no stud at all. The lasting answer is to build support into the wall:

- **Open the wall** at the mounting height, between the studs on either side.
- **Add wood blocking** fastened to the studs, or to the framing made for steel studs, across the area where the mount will go. While the wall is open, this is also the time to run a power and cable box behind the screen if an electrician is wiring one.
- **Close it with new drywall**, tape and finish, and match the wall's texture so the patch does not show around the edge of the TV.

Done this way, the mount screws go into solid wood wherever you want the screen, and the wall looks untouched when the TV comes down later.

## If a mount has already pulled out

A TV mount that tore out of drywall leaves a ragged hole, a cracked area around it, and often broken anchors stuck inside. Before you hang anything again:

- **Take the weight off.** Do not try to re-hang the TV on the same spot with bigger anchors. The board around the hole is already broken.
- **Check how far the damage goes.** Press around the hole. If the board feels soft or crumbly a few inches out, the patch has to be larger than the hole.
- **Cut back to solid board** and patch with a new piece of drywall, set on backing, then tape, finish and texture to match. Our guide to [hole repair vs a large patch](/blog/drywall-hole-repair-vs-large-patch/) shows the difference.
- **Add blocking while it is open** if you still want the TV there, so the second attempt goes into wood.

## What drives the cost

We do not price this work from a description, because a few things change the job a lot:

- **Drywall or plaster,** and wood or steel studs.
- **How large the opening is,** whether it is a pulled-out anchor hole or a wider section for blocking.
- **The finish and texture** that has to be matched, and whether the wall needs paint afterward.
- **Location,** such as above a fireplace or on a stairwell wall that needs extra access.

Call (313) 236-4558 for a price on your job.

## Drywall repair in Metro Detroit

BH Drywall Metro Detroit handles [drywall repair](/services/drywall-repair/), from pulled-out mounts and anchor holes to opening a wall for blocking and closing it with a matched finish, across Wayne, Oakland and Macomb counties, from Detroit and Dearborn to Livonia, Southfield, Royal Oak, Troy and Warren. We do the wall itself; the TV and any wiring stay with you or your installer and electrician.

If a new TV is going up this season, call us at (313) 236-4558 or send the [contact form](/quote/) with a photo of the wall and where you want the screen. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "basement-drywall-finishing-metro-detroit",
    title: "Basement Drywall Finishing in Metro Detroit: Moisture, Code, and a Clean Finish",
    metaTitle: "Basement Drywall Finishing Metro Detroit Guide",
    excerpt:
      "Finished basements add living space across Wayne, Oakland, and Macomb counties — but Michigan humidity and concrete walls demand the right board, insulation, and finishing sequence.",
    category: "Residential",
    readMinutes: 7,
    date: "2026-01-14",
    heroImage: "/blog/basement-drywall-finishing-metro-detroit-hero.png",
    heroAlt: "Crew hanging moisture-resistant drywall on framed basement walls in a Metro Detroit home",
    secondaryImage: "/blog/basement-drywall-finishing-metro-detroit-secondary.png",
    secondaryAlt: "Freshly mudded and sanded basement drywall ready for primer in Michigan",
    body: `
A finished basement is one of the smartest square-footage upgrades you can make in Metro Detroit. Whether you are building a family room in Sterling Heights, a home office in Royal Oak, or extra bedrooms in Livonia, drywall is what turns raw framing into a space that feels like the rest of the house. At BH Drywall Metro Detroit, we finish basements every week — and the difference between a project that stays flat for years and one that develops mold lines or cracked corners almost always comes down to prep, product choice, and sequencing.

Basements are not just another floor. Concrete foundations breathe, seasonal groundwater shifts, and Michigan winters drive humidity swings that upstairs walls never see. Before the first sheet goes up, we walk the job with homeowners and discuss how the space will be used, where heat runs, and whether a bathroom or wet bar is part of the plan. Those answers dictate fire taping, moisture-resistant board zones, and how aggressively we need to control vapor at the foundation.

## Start with framing and insulation — not drywall

Drywall only performs as well as what is behind it. In most Metro Detroit basements we see either steel stud or wood framing on standoffs from the foundation wall, with rigid or batt insulation in the cavity. Gaps at the sill plate, rim joist, and any plumbing chases must be sealed before board. Cold spots that are not addressed will show up later as ghosting or condensation stains on the finished surface. How [framing and drywall](/blog/framing-and-drywall-metro-detroit) fit together, including backing layout and soffit planning, is covered in its own guide.

We also verify ceiling height against local code and egress requirements if bedrooms are involved. Low soffits around ducts are common; we plan drywall breaks so joints land on backing and future cracks are minimized. Homeowners in Warren, Troy, and Dearborn often underestimate how much layout work happens before mud touches the wall.

### Moisture-resistant board where it matters

Not every basement wall needs green board, but any surface near a shower, laundry, or bar sink should be moisture-resistant gypsum. We still insist on proper waterproofing behind tile in wet areas — board alone is not a tank. For general living walls, standard drywall paired with a continuous vapor strategy and dehumidification is usually appropriate when the exterior drainage and foundation are in reasonable shape.

If you have had seepage or active leaks, drywall is the last step, not the first. We will tell you plainly to fix water entry before we hang a single panel. Covering a problem only delays bigger repair bills.

## Hanging strategy for below-grade walls

Basement ceilings are often a mix of main beams, soffits, and recessed can lights. We stagger joints, use the right screw spacing, and keep edge distances consistent so tape has a fair chance to hide movement. Long walls without control joints can telegraph cracks when the house settles; we discuss where reasonable breaks belong so you are not surprised a year later.

Around windows and bulkheads, we build out square and true even when the concrete is not. That extra time at hang is what makes trim and paint look intentional instead of wavy.

## Finishing levels and paint readiness

Most living-space basements in Michigan homes call for a Level 4 finish at minimum — embedded tape, two coats of compound, sanding ready for flat or eggshell paint. If you are planning glossy paint, strong raking light, or a media wall with side lighting, ask about Level 5 skim options. We explain the tradeoff in cost versus how perfect the wall reads under LED strips or large-screen glare.

Corners receive metal or paper-faced bead depending on traffic and abuse tolerance. Kids, hockey bags, and furniture moves punish outside corners; we beef those up where it makes sense.

## Mechanical, electrical, and inspections

Basement projects frequently trigger permit and inspection paths depending on municipality — Detroit, Ferndale, Clinton Township, and others each have their own timelines. We coordinate hang and finish around rough inspections so you are not tearing off completed work. Fireblocking at soffits and around stair enclosures must be correct before close-in.

## Working with BH Drywall Metro Detroit

Our crews serve homeowners across Metro Detroit MI with hang, tape, texture match, and repair. We give clear scopes: hang only, hang and finish, or full turn-key ready for primer. You get straight answers about timeline, dust control, and what you should handle before we arrive — insulation, framing inspection, HVAC final placement.

Ready to turn unused basement footage into usable rooms? Call BH Drywall Metro Detroit at (313) 236-4558. We will schedule a walkthrough, confirm board types and finish level, and build a schedule that respects Michigan weather and your move-in goals.
`,
  },

  {
    slug: "level-5-smooth-walls-michigan-homes",
    title: "Level 5 Smooth Walls for Michigan Homes: When Skim Coats Are Worth It",
    metaTitle: "Level 5 Drywall Finish Michigan Homes",
    excerpt:
      "Raking light and bold paint colors expose every joint. Here is how a Level 5 skim coat changes the look of great rooms, stair halls, and open floor plans in Metro Detroit.",
    category: "Residential",
    readMinutes: 8,
    date: "2026-02-03",
    heroImage: "/blog/level-5-smooth-walls-michigan-homes-hero.png",
    heroAlt: "Sunlight across a perfectly smooth Level 5 drywall wall in a Michigan great room",
    secondaryImage: "/blog/level-5-smooth-walls-michigan-homes-secondary.png",
    secondaryAlt: "Drywall finisher applying a skim coat with a wide knife in Metro Detroit",
    body: `
Walk into a newly built or remodeled home in Birmingham, Canton, or Grosse Pointe with floor-to-ceiling windows and the first thing your eye catches is the quality of the walls. Under natural light, standard Level 4 drywall can show faint joint bands and tool marks — not defects, just physics. Homeowners who choose deep grays, pure whites, or high-gloss trim often want better. That is where Level 5 comes in: a thin skim coat over the entire surface so paint sees one uniform texture.

BH Drywall Metro Detroit finishes hundreds of walls each year. We are honest when Level 4 is enough and when skipping Level 5 will haunt you after the first coat of paint.

## What Level 4 versus Level 5 actually means

Drywall finishing levels are industry definitions, not marketing labels. Level 4 means embedded tape, multiple coats on joints and fasteners, and sanding suitable for flat, eggshell, or light texture under normal lighting. Level 4 is the default for most bedrooms, closets, and secondary halls in Michigan production and custom work alike.

Level 5 adds a full-surface skim — typically roller-applied compound or troweled skim — then sanded smooth. The goal is to eliminate the slight porosity difference between joint compound and paper face so paint does not flash. In rooms with large windows, low-angle sun, or open sightlines across long walls, Level 5 is the difference between “nice” and “magazine.”

### Rooms that benefit most

- Two-story great rooms and stair walls with east or west exposure.
- Open kitchen and living areas with no breaks to hide imperfections.
- Home offices on video calls where ring lights rake the wall behind you.
- Any space getting dark paint, metallics, or high sheen on the gypsum itself.

Bedrooms with one small window and matte paint? Level 4 is usually fine and saves budget for other upgrades.

## How we execute Level 5 in Metro Detroit homes

Skim work is unforgiving. We start with Level 4 joints done right — if corners are wavy or fasteners are proud, a skim will not save you. Surfaces get a uniform primer or sealer coat compatible with our skim compound so absorption is even. We apply skim in manageable sections, keep wet edges organized, and sand with dust control because fine compound dust travels through HVAC returns fast.

Ceilings deserve the same conversation. Coffered and tray ceilings with LED coves show every bump. Matching ceiling Level 5 to wall Level 5 avoids a perfect wall meeting a “good enough” ceiling that still reads under light.

## Cost, schedule, and paint coordination

Level 5 adds labor and drying time. Michigan humidity in summer can extend skim cure windows; we plan coats so you are not trapping moisture under vinyl paint. We coordinate with your painter on primer spec — some painters prefer specific sealers over fresh skim. BH Drywall Metro Detroit documents finish level on the scope so everyone on the job speaks the same language.

Texture is the alternative when you want to hide variation without full skim. Knockdown, light orange peel, or hand texture can be beautiful in basements and secondary spaces. We match existing texture on repairs so patches disappear.

## Common mistakes we see on other jobs

Skipping primer before skim leads to pinholes and drag marks. Sanding through paper face creates fuzzy spots that telegraph forever. Mixing compound brands between coats causes bond issues. Hiring hang-only crews then asking a painter to “skim it” rarely yields true Level 5 — taping and skim are different trades with different touch.

## Repairs and partial Level 5

Remodels sometimes need Level 5 on one accent wall while the rest stays Level 4. We feather transitions at outside corners and casework so you do not see a “better wall” rectangle after paint. Insurance repairs after water damage often reset finish level in affected rooms only; we blend to undamaged areas when possible.

## Talk to our finish team

If you are building new in Macomb County, renovating in Midtown Detroit, or fixing a botched skim from a prior contractor, we can assess under your actual lighting — not just flashlight at noon. Bring paint samples and fixture plans if you have them.

Call BH Drywall Metro Detroit at (313) 236-4558 for Level 4 and Level 5 scopes, written timelines, and crews who treat smooth walls as craft work, not an upsell checkbox. Metro Detroit MI homeowners deserve walls that look as good at 6 p.m. in January as they do at noon in June.
`,
  },

  {
    slug: "drywall-hole-repair-vs-large-patch",
    title: "Drywall Hole Repair vs. Large Patch: Size, Structure, and When to Replace a Section",
    metaTitle: "Drywall Hole Repair vs Large Patch Michigan",
    excerpt:
      "Doorknob dents, plumbing access, and accident damage each need a different fix. Learn how BH Drywall Metro Detroit sizes repairs so patches never telegraph through paint.",
    category: "Residential",
    readMinutes: 6,
    date: "2026-02-21",
    heroImage: "/blog/drywall-hole-repair-vs-large-patch-hero.png",
    heroAlt: "Before and after drywall patch repair in a Metro Detroit hallway",
    secondaryImage: "/blog/drywall-hole-repair-vs-large-patch-secondary.png",
    secondaryAlt: "Drywall contractor installing a California patch with backing board",
    body: `
Every Metro Detroit home accumulates wall damage: door swings without stops, furniture moves in Taylor, kids practicing sports in the garage corridor, or a plumber cutting access in Southfield. The question is never “can this be fixed?” — it is whether a small repair, a structured patch, or a partial sheet replacement gives you a wall that disappears after paint. BH Drywall Metro Detroit handles everything from nail pops to entire wall resets; sizing the fix correctly up front saves money and callbacks.

## Small holes and surface dents

Holes roughly the size of a quarter or smaller — picture hangers, anchor pulls, minor impacts — often qualify for lightweight spackle or setting compound fills after confirming nothing behind the board is damaged. We remove loose paper, feather a few inches, sand, and prime. These repairs are quick and inexpensive when the surrounding wall is sound and finish level is standard.

Nail pops are not really holes but they behave like them in paint. We reset fasteners, add screws into framing if the original missed, spot compound, and sand. In older Detroit and Redford homes with plaster-over-board or multiple paint layers, we check for movement before cosmetically hiding chronic pops.

### When “small” still needs backing

If a hole is ping-pong-ball sized or larger, compound alone will sag or crack. We install backing — wood cleats or repair plates — so new gypsum has support. California patches (backer board with a fitted plug) work well for fist-sized damage without replacing a full sheet. Edges must be tight and tapered for tape to hide the seam.

## Medium patches and access cuts

Plumbers and electricians often leave rectangular cuts 8 to 16 inches wide. Those are patch jobs, not fill jobs. We square the opening, add backing at studs or cross blocking, insert a matching thickness board, tape with paper or mesh depending on stress, and feather compound wider than you think — often 12 to 16 inches each side under raking light.

Texture match matters as much as flatness. Metro Detroit homes from the 1970s through 2000s carry orange peel, knockdown, and skip trowel patterns. We duplicate pattern and density so the patch does not read as a smooth island in a textured field.

## Large damage: partial sheet replacement

When damage spans multiple studs, sat wet, or crumbled from impact, partial replacement is the right call. We cut back to the nearest stud centers, install full-height pieces where possible to minimize horizontal joints at eye level, and re-tape entire seams rather than spot-wadding compound on a bowed panel.

Water-stained but structurally dry board may still need replacement if the paper face is compromised — paint will not hold and mold risk rises in humid summers. We document moisture readings when staining is present so you know we are not sealing in a problem.

## Finish level and paint flashing

Repairs on Level 4 walls need feathering that matches porosity or primer will flash. On previously skimmed Level 5 walls, we skim the patch field or the whole wall section to uniform texture — partial Level 5 touch-up is an art. Homeowners planning bold colors should budget for primer sealer and sometimes full-wall repaint after major patches.

## Rental and resale scenarios

Landlords in Hamtramck and Dearborn Heights need durable fixes between tenants. We prioritize speed with correct technique: backing, tape, texture match, primer-ready surface. Sellers preparing listings in Rochester Hills or Plymouth benefit from repairs done before photography — phone cameras pick up bumps worse than the human eye.

## DIY limits

Store patch kits work for tiny holes. Beyond that, frustration rises: compound shrinks, tape bubbles, corners crack. Michigan seasons change indoor humidity; bad patches expand in summer. Calling a pro early often costs less than repainting twice.

## Get a clear scope from BH Drywall Metro Detroit

Send photos if you like — we still verify in person for texture and moisture. We scope by repair class: spot, backed patch, or sheet replacement, with texture and primer notes spelled out.

Dial (313) 236-4558 to schedule repair visits anywhere in Metro Detroit MI. We arrive with backing stock, compound, and the patience to feather until the wall is truly gone under your lights.
`,
  },

  {
    slug: "water-damage-flood-cut-michigan",
    title: "Water Damage and Flood Cuts: Drywall Steps After Michigan Basements and Burst Pipes",
    metaTitle: "Drywall Flood Cut Water Damage Michigan",
    excerpt:
      "After leaks and floods, how high do you cut drywall? BH Drywall Metro Detroit explains drying, mold prevention, and rebuild sequencing for Metro Detroit properties.",
    category: "Safety",
    readMinutes: 7,
    date: "2026-03-08",
    heroImage: "/blog/water-damage-flood-cut-michigan-hero.png",
    heroAlt: "Flood cut drywall removed along a basement wall showing clean studs in Michigan",
    secondaryImage: "/blog/water-damage-flood-cut-michigan-secondary.png",
    secondaryAlt: "New drywall installed after water damage restoration in Metro Detroit",
    body: `
Water in your walls is an emergency for both structure and health. Burst pipes in January, sump failures in Roseville, ice dam seepage in Ann Arbor suburbs, and appliance leaks in upstairs baths — each scenario leaves drywall soaked to different heights. BH Drywall Metro Detroit works alongside restoration contractors and homeowners daily to remove compromised board, confirm dry framing, and rebuild to a paint-ready finish across Metro Detroit MI.

The first priority is stopping the source and documenting for insurance if you are filing a claim. Our role begins when it is time to remove wet gypsum safely and replace it so mold does not get a foothold behind new paint.

## Why flood cuts exist

Gypsum core acts like a sponge. Once water wicks above the visible stain line, the paper face and core stay elevated in moisture long after floors look dry. Industry practice and restoration protocols often call for a **flood cut** — removing drywall 12 to 24 inches above the highest moisture reading or the documented water line — to expose the cavity for drying equipment and inspection.

In basements, cuts may run full height if saturation was total or if contamination (sewage or gray water) requires discard. Clean water on an upper floor might need only lower sections of wall removed if moisture meters on studs read dry within days.

### Who measures moisture?

Restoration companies typically log readings; we respect their cut lines when sequencing rebuild. If you are owner-managed, we still meter before hang. Installing new board against damp framing traps liability and odor. Michigan basements need dehumidification and airflow until wood moisture is in acceptable range — rushing hang is false economy.

## Safety and containment

Disturbed wet drywall can release spores if mold already started. Containment, HEPA filtration, and PPE belong on heavy jobs. We follow site safety plans when lead or asbestos surveys apply — older Detroit housing stock may require testing before aggressive demolition.

Electrical outlets in wet zones stay off until cleared. We coordinate with electricians to reset boxes and verify GFCI paths in kitchens, baths, and unfinished basement areas before close-in.

## Rebuild sequencing after dry-out

Once framing is dry and treated per restoration spec ( antimicrobial where required ), we hang replacement sheets, tape, and finish to match undamaged areas. Partial height replacements in living rooms need horizontal seams placed thoughtfully — sometimes we replace full sheets floor to ceiling on affected walls to avoid a visible “belt line” at 24 inches.

Insulation that sat wet must be replaced before drywall returns. Vapor barriers and sill areas in Metro Detroit basements are common failure points; we flag them even when scope is “drywall only.”

## Texture, color, and insurance scopes

Insurance adjusters often authorize “like kind and quality” repair. We document finish level and texture type so supplements are accurate. Orange peel match on a flood-cut wall in Warren should include primer sealer on new work to prevent flashing against older painted surfaces.

If only one wall in an open plan was damaged, full-wall repaint on adjacent walls may still be necessary for color uniformity — we tell you that before final coat so you are not surprised at touch-up day.

## Whole-home versus localized events

Whole-home pipe freezes can damage multiple levels. We phase work: main living areas first for occupancy, bedrooms next, garage and utility last. Commercial-style drying timelines still apply in houses — families need clear move-back dates.

## Prevention conversations

After rebuild, we talk about door sweeps, hose bib shutoffs, water alarms, and maintaining sump pumps — not as alarmism, but because repeat events destroy twice the drywall. Proper board type in wet zones and keeping paint sealed at baseboards reduces wicking.

## Call for damage assessment and rebuild

If you see swelling baseboards, soft drywall near tubs, or staining after a storm, do not wait for the smell to confirm mold risk. BH Drywall Metro Detroit responds to emergency cut-out and scheduled rebuild scopes with clear lines: demo, dry verification, hang, finish, texture.

Reach us at (313) 236-4558. We serve homeowners and property managers throughout Metro Detroit MI with water damage drywall removal and professional replacement that respects drying science, not just cosmetic cover-up.
`,
  },

  {
    slug: "commercial-tenant-drywall-detroit",
    title: "Commercial Tenant Drywall in Detroit: Build-Outs, Repairs, and Minimal Downtime",
    metaTitle: "Commercial Tenant Drywall Detroit Build-Outs",
    excerpt:
      "Retail, office, and medical tenant improvements need code-aware drywall, after-hours hang, and finishes that match your brand — across Metro Detroit corridors.",
    category: "Commercial",
    readMinutes: 7,
    date: "2026-04-02",
    heroImage: "/blog/commercial-tenant-drywall-detroit-hero.png",
    heroAlt: "Commercial drywall partition framing in a Detroit tenant build-out",
    secondaryImage: "/blog/commercial-tenant-drywall-detroit-secondary.png",
    secondaryAlt: "Finished commercial drywall with paint-ready walls in Metro Detroit office space",
    body: `
Detroit and the surrounding Metro Detroit MI market continue to see tenant churn — new restaurants in Midtown, clinics in Southfield, professional offices in Troy, and flex space along major corridors. Every lease turnover brings partition changes, soffit updates, and damage repair from prior tenants. BH Drywall Metro Detroit supports general contractors, property managers, and business owners with commercial hang, finish, and patch work sized for tight schedules and inspection requirements.

Commercial drywall is not “residential, but bigger.” Fire ratings, shaft walls, acoustic assemblies, and ADA path clearances drive board type and joint treatment. We read life-safety sheets and follow spec — Type X where required, proper stagger, and labeled photos for close-out packages when owners ask.

## Typical tenant improvement scopes

- Demising walls between suites with rated assemblies when drawings call for them.
- New conference rooms, manager offices, and reception features with glass-ready openings.
- Soffits for HVAC, lighting, and exposed structure concealment in loft-style spaces.
- Damage repair after fixture removal — anchor holes, cart impacts, prior tenant shortcuts.

We coordinate with electricians and sprinkler fitters so ceiling grid and drywall close-in order avoids rework. The lid itself — drop ceiling, ACT tile, or a gypsum soffit — is [commercial ceiling installation](/services/commercial-ceilings/). Night and weekend shifts are available when storefronts cannot shut down weekdays.

### Retail and hospitality pressures

Restaurants and bars in Detroit need grease-rated considerations near kitchens — drywall selection pairs with hood and MEP work we do not perform, but we respect clearance zones and fire wrap locations. Fast-turn paint-ready walls get primed scope notes so your painter hits opening week.

For retail, clean sightlines matter. Level 4 is standard; feature walls may get Level 5 or accent texture. We protect floors and fixtures when only a portion of the suite changes.

## Office and medical build-outs

Medical and dental tenants often need lead-lined partitions or enhanced acoustic privacy — those are engineered systems beyond standard gypsum. When plans specify multi-layer board or resilient channel, we install per detail and leave inspection access until sign-off.

Open offices with demountable partitions still need permanent drywall at cores, restrooms, and stair enclosures. We tie into existing slabs and decks with fire caulk at penetrations per code officials in different municipalities — Detroit, Highland Park, and suburban townships each have inspection habits we plan for.

## Property manager maintenance programs

Multi-tenant centers in Madison Heights, Oak Park, and along Eight Mile see recurring damage: loading dock hits, wayfinding anchor scars, water heater closet leaks. BH Drywall Metro Detroit offers response lists for managers who need consistent vendor paperwork, with a W-9 and photo closeouts for asset files.

Matching decade-old orange peel in a hallway wing is slower than new hang but cheaper than repainting entire corridors. We sample texture and confirm under corridor LED before promising invisible patches.

## Budgeting TI allowances

Landlord work letters often cap TI dollars. We help prioritize: life-safety and wet-area board first, then public-facing walls, then back-of-house. Value engineering should not mean deleting fire tape or using improper fasteners on rated walls — failed inspection delays certificate of occupancy and costs more than doing it right once.

## Communication and phasing

Commercial clients get daily progress notes when requested, clear demarcation of areas still open to other trades, and dust control for occupied adjacent suites. We label rooms on invoices the way your drawings do — Suite 210 east wall — so billing matches GC pay apps.

## Partner with BH Drywall Metro Detroit

Whether you are a GC bidding a full build-out or an owner refreshing one bay, we bring crews experienced with metal stud, high ceilings, and inspection loops common in Metro Detroit commercial work.

Call (313) 236-4558 to discuss drawings, schedule windows, and fire-rated scopes. We translate architect language into hang dates and finish levels your painter and inspector can live with — without the downtime of learning on the job.
`,
  },

  {
    slug: "popcorn-ceiling-removal-metro-detroit",
    title: "Popcorn Ceiling Removal in Metro Detroit: Asbestos Era Homes and Modern Finishes",
    metaTitle: "Popcorn Ceiling Removal Metro Detroit",
    excerpt:
      "Textured ceilings date many Michigan ranches and split-levels. Learn testing, containment, skim options, and what BH Drywall Metro Detroit recommends before you scrape.",
    category: "Residential",
    readMinutes: 8,
    date: "2026-04-19",
    heroImage: "/blog/popcorn-ceiling-removal-metro-detroit-hero.png",
    heroAlt: "Worker removing popcorn ceiling texture in a Metro Detroit ranch home",
    secondaryImage: "/blog/popcorn-ceiling-removal-metro-detroit-secondary.png",
    secondaryAlt: "Smooth ceiling after skim coat following popcorn removal in Michigan",
    body: `
Popcorn ceilings — acoustic spray texture — cover thousands of Metro Detroit MI homes built from the 1950s through 1980s. They hid imperfect taping, added minor sound dampening, and were fashionable until they were not. Today’s buyers and owners want flat or lightly textured ceilings that read clean with recessed lights and open floor plans. BH Drywall Metro Detroit removes and resurfaces popcorn ceilings weekly in Livonia, Westland, St. Clair Shores, and inside the city limits — always with the right conversation about age, testing, and mess control first.

## Test before you scrape

In homes built before roughly 1980, popcorn may contain asbestos. Disturbing it without proper testing and abatement is illegal and unsafe. We stop projects until lab results or licensed abatement clearance says proceed. Negative tests still deserve plastic containment and HEPA vacuuming because fine dust travels through returns.

If abatement is required, a licensed abatement contractor removes material; we follow with skim, sand, and prime to paint-ready smooth or new texture. Do not let an handyman scrape first and ask questions later — disposal and air quality penalties are serious.

### Lead paint at ceiling/wall joints

Older homes may have lead painted trim and ceiling edges. EPA RRP rules apply to disturbed painted surfaces in pre-1978 housing. We work within certified practices when joint areas are affected, protecting occupants and workers.

## Removal methods that work

Wet scrape softens texture when asbestos is not present and material tests safe. We mist in sections, scrape to board or skim-coat base, bag debris, and keep floors protected. Dry scraping creates airborne dust — we avoid it on occupied homes.

After scrape, the ceiling rarely looks paint-ready. Paper may tear, joints expose, and fasteners pop. Skim coat — sometimes two passes — levels the field. Wide sanding follows with dust extraction. Primer sealer locks surface before your painter applies flat ceiling paint.

## Lighting and structural updates during removal

Popcorn removal is the perfect time to add recessed cans, move fixtures, or patch old hook scars. Electricians cut and mount; we patch and skim around each opening so rings sit flush. Beams and coffered details can be added in larger remodels — scope creep is manageable when trades sequence correctly.

Vaulted ceilings in two-story foyers need scaffold or lift access. We price access honestly so bids are not surprise change orders mid-job.

## Alternatives to full removal

Encapsulation with specialized coatings exists for some textured ceilings when removal is not feasible — not our primary service, but we tell owners when skim-over-texture after bonding primer works for low ceilings that cannot tolerate abatement cost. Results vary; sampling and adhesion tests matter.

Knockdown re-texture after skim can unify a home that still wants some pattern without popcorn’s dated look. We match sample boards on site before full application.

## Mess, move-out, and timing

Popcorn jobs are messy even when done right. Furniture covers, floor protection, and sealing doorways keep dust out of bedrooms. Many families leave for a long weekend while scrape and skim cure. Michigan humidity affects skim dry time — we schedule sand and primer when compound is actually ready, not when the calendar is impatient.

HVAC should be off or returns sealed during heavy work; we remind you before start day.

## Value and resale

Flat ceilings brighten rooms and help listings photograph better in Ferndale, Royal Oak, and suburban ranches. Disclosure rules apply to known asbestos history — keep test paperwork. Done properly, removal is a one-time upgrade with decades of payoff.

## Schedule with BH Drywall Metro Detroit

We walk ceilings, ask build year, recommend testing path, and scope scrape, skim, sand, and prime as one integrated job — not a low scrape number that hides skim reality. Full scope, containment detail, and example jobs live on our [popcorn ceiling removal](/services/popcorn-ceiling-removal/) service page. Popcorn in a house is not a commercial grid. Offices and retail use [commercial ceiling installation](/services/commercial-ceilings/) — suspended tile and gypsum lids, not a scrape-and-skim.

Phone (313) 236-4558 for popcorn ceiling removal and resurfacing across Metro Detroit MI. You get straight talk on asbestos era homes, containment, and a ceiling that finally matches the walls you already upgraded.
`,
  },

  {
    slug: "hire-drywall-contractor-michigan-checklist",
    title: "How to Hire a Drywall Contractor in Michigan: Checklist Before You Sign",
    metaTitle: "Hire a Drywall Contractor Michigan Checklist",
    excerpt:
      "Licenses, insurance, scope clarity, and finish levels — use this BH Drywall Metro Detroit checklist so your next hang and finish job does not stall at inspection or paint.",
    category: "Safety",
    readMinutes: 6,
    date: "2026-05-06",
    heroImage: "/blog/hire-drywall-contractor-michigan-checklist-hero.png",
    heroAlt: "Homeowner reviewing drywall contract scope with contractor in Metro Detroit",
    secondaryImage: "/blog/hire-drywall-contractor-michigan-checklist-secondary.png",
    secondaryAlt: "Drywall crew with tools and protection at a Michigan job site",
    body: `
Drywall looks straightforward until joints telegraph, corners crack, or an inspector red-tags a commercial suite. Hiring the lowest hourly bid without a written scope is how Metro Detroit MI homeowners and business owners lose weeks and repainting budgets. BH Drywall Metro Detroit built this checklist so you can compare contractors fairly — and so you know what we will put in writing when you call (313) 236-4558.

## Verify business legitimacy

- Michigan business registration and a verifiable local address or established service area in Metro Detroit.
- General liability insurance and workers compensation — ask for current certificates; your project should not become your homeowner policy’s problem if someone is hurt.
- References or recent photos of similar work — repairs, new construction, commercial TI, not unrelated trades.

If a bidder refuses to show proof of insurance, stop there.

### Written scope beats verbal promises

Your contract or proposal should state:

- Hang only versus hang and finish versus repair classification.
- Finish level — Level 4 or Level 5 — and rooms included.
- Texture type and match requirements for repairs.
- Who supplies board, compound, bead, and primer.
- Cleanup, disposal, and protection of floors and fixtures.
- Schedule milestones and weather or drying disclaimers where relevant.

Vague “tape and mud” language causes disputes when paint goes on and joints flash. Insist on room lists and square footage or linear foot notes for commercial work.

## Understand pricing models

Some contractors bid per sheet hung; others per square foot finished; repairs often per patch class. Each model is fine if assumptions are explicit — ceiling height, access, fire board upcharges, after-hours commercial premiums. Compare total number, not just unit rate.

Change orders happen when framing is out of plane or plans shift. Good contractors document extras before work, not at invoice surprise.

## Site readiness expectations

You save money when the job is ready:

- Framing straight, inspected if required, with backing at corners and openings.
- Electrical and plumbing rough complete before close-in where applicable.
- HVAC boots and cans placed; soffit lines marked.
- Heat or dehumidification running so compound cures in Michigan seasons.

We pre-walk jobs to flag unreadiness — better a one-week delay than cracked mud from freezing garages.

## Safety and occupied homes

Lead, asbestos, silica dust, and ladder work are real. Contractors should use dust control, proper PPE, and containment on demolition. Kids and pets need clear work zones. Night work in commercial spaces needs lighting and fire exit paths maintained.

BH Drywall Metro Detroit treats occupied residences with floor protection and daily vacuuming on repair jobs — ask any bidder how they control dust.

## Red flags

- Large upfront deposits with no schedule tied to progress.
- No mention of finish level or texture on repair bids.
- Willingness to skim over wet water damage without metering.
- Cannot explain fire taping on commercial rated walls.
- Only accepts cash and provides no written warranty on workmanship.

Michigan law evolves; when permits are required, the contractor should facilitate inspection timing, not tell you to skip city contact.

## Warranty and punch list

Clarify workmanship warranty length — typically one year on labor for residential finish defects not caused by structural movement or exterior water. Punch walk before final payment: corners, screw pops visible in raking light, texture uniformity, ready for primer.

## Why homeowners choose BH Drywall Metro Detroit

We are specialists — not a side service from a handyman or unrelated trade. Our crews hang metal and wood stud, match textures across Oakland and Wayne county housing stock, and speak plainly when Level 5 is worth your money.

Use this checklist on every bid you collect. When you are ready, call (313) 236-4558 for a walkthrough and written scope aligned with how you will actually paint and use the space. Metro Detroit deserves drywall done once, done right.
`,
  },

  {
    slug: "new-construction-drywall-phases",
    title: "New Construction Drywall Phases: From First Board to Paint-Ready in Metro Detroit",
    metaTitle: "New Construction Drywall Phases Michigan",
    excerpt:
      "Hang, tape, sand, texture — sequencing matters on new builds and major additions. BH Drywall Metro Detroit breaks down phases so trades and inspections stay on track.",
    category: "Residential",
    readMinutes: 7,
    date: "2026-05-24",
    heroImage: "/blog/new-construction-drywall-phases-hero.png",
    heroAlt: "New construction home with drywall hung awaiting tape in Metro Detroit",
    secondaryImage: "/blog/new-construction-drywall-phases-secondary.png",
    secondaryAlt: "Finished taped and sanded drywall in a new Michigan home build",
    body: `
New construction and large additions across Metro Detroit MI — custom homes in Northville, subdivisions in Macomb Township, infill in Detroit neighborhoods — all share the same drywall rhythm. Miss a phase and painters stall, trim carpenters chip fresh corners, or inspectors hold certificates. BH Drywall Metro Detroit coordinates with builders and homeowners so hang, finish, and texture land in the right order with clear handoffs.

## Phase 1: Pre-hang verification

Before trucks arrive, we confirm:

- Framing inspection passed where required.
- Ceiling joists and studs aligned; backing at tub surrounds, corners, and heavy cabinetry walls.
- Moisture-sensitive areas identified — tubs, laundry, basement wet walls.
- Board delivery path and stock storage dry and flat.

We lay out sheet orientation to minimize butt joints on long walls visible from entries. Stagger vertical seams on high walls in two-story foyers. Fire tape locations on garage-to-house separations and rated walls get marked from plans — not guessed at hang day.

### Board hang and screw pattern

Hang crews install ceiling first, then walls, maintaining screw spacing per code and manufacturer spec. Excessive or missing fasteners cause future pops and failed inspections. Openings for windows and doors stay square for trim subs; we communicate with supers when rough openings need adjustment before board locks them in.

## Phase 2: Taping and embedding

Tapers embed tape on flats, inside corners, and outside bead. Quick-set compound may be used on first coats where drying speed helps; all-purpose on finish coats. Butt joints and angles get wider feathering than nail spots because they move more with seasonal humidity in Michigan.

Mold-resistant compound in wet zones pairs with board type from phase one. We keep mud out of tub pans and shower pans — waterproofing trades own those planes.

## Phase 3: Coat progression and sanding

Second and third coats build feather width. Sanding between coats finds highs and ridges before they become paint problems. Dust control matters in occupied adjacent areas; on new builds we sand before trim when possible to reduce damage to finished wood, or we protect trim if sequence demands mud after casing.

Window returns and sills get attention so painters do not chase gaps later. Garage fire separation joints receive listed systems when spec requires — not generic mud alone.

## Phase 4: Texture or Level 5 skim

Production builders often choose uniform orange peel or machine texture for speed. Custom homes may specify hand skip, knockdown, or Level 5 smooth in main living areas. Texture hides minor variation; Level 5 demands earlier commitment in budget and schedule.

We texture before trim when builder sequence allows — less masking. When trim installs first, we back-mask carefully and touch texture lines at base and casing.

## Phase 5: Primer readiness and painter handoff

Drywall is not done when it “looks good” at noon. We define done as: specified finish level achieved, sanded, vacuumed, primer-sealer compatible surface, punch items from superintendent walk closed. Painters should not have to skim-fix our work — if they do, scope was wrong or execution failed.

Touch-up after other trades is normal: plumbers cut access, electricians add cans. We return for labeled repair tickets rather than open-ended “come fix everything.”

## Additions and remodel tie-ins

Matching old and new drywall planes in Wyandotte or Grosse Pointe Park remodels requires blending thickness at transitions — furring or shaving so wallpaper or paint does not reveal a step. Texture match on existing wings is slower than new construction uniform spray.

## Weather and seasonal builds

Winter builds need heat for compound cure. Spring humidity extends dry times. We align coat schedules with HVAC startup so you are not sanding soft mud because the furnace was not running.

## Builder and homeowner communication

Weekly percent-complete updates help supers schedule trim, cabinet, and floor vendors. Homeowners on owner-builder projects get the same clarity — what rooms release to paint each Friday matters for move-in dreams.

## Work with BH Drywall Metro Detroit on new builds

From first sheet on a slab ranch to a 4,000-square-foot custom in Oakland County, we staff hang and finish crews who understand inspection loops and painter expectations.

Call (313) 236-4558 to bid your plans or walk your framing. Metro Detroit new construction deserves phased drywall executed in order — so the last thing you worry about at certificate of occupancy is the wall behind your family photos.
`,
  },

  {
    slug: "plaster-repair-vs-drywall-metro-detroit",
    title: "Drywall and Plaster Repair in Metro Detroit: What Older Walls Actually Need",
    metaTitle: "Drywall & Plaster Repair Metro Detroit Older Homes",
    excerpt:
      "Homes across Farmington Hills, Livonia, and Detroit were built before drywall existed. How to tell whether your plaster wall needs a patch, a skim coat, or new board.",
    category: "Residential",
    readMinutes: 8,
    date: "2026-08-16",
    heroImage: "/blog/plaster-repair-vs-drywall-metro-detroit-hero.jpg",
    heroAlt: "Contractor skim coating a cracked plaster wall beside exposed wood lath in an older Metro Detroit home",
    secondaryImage: "/blog/plaster-repair-vs-drywall-metro-detroit-secondary.jpg",
    secondaryAlt: "Wood lath exposed behind a removed section of failed plaster with a sheet of drywall ready alongside",
    body: `
If your house in Farmington Hills, Livonia, Redford, or the older neighborhoods of Detroit was built before roughly 1955, the walls behind your paint are probably not drywall. They are lath and plaster — thin wood strips nailed across the studs, with two or three coats of plaster troweled over them. It is a completely different material with completely different failure modes, and treating it like drywall is how homeowners end up paying twice.

We get called for this constantly, usually described as "cracks that keep coming back" or "a soft spot in the wall." The question underneath it is always the same: patch it, or tear it out and hang board? There is a real answer, and it depends on things you can check yourself in about ten minutes.

## Why so many Metro Detroit walls are plaster, not drywall

Drywall did not take over residential construction until the postwar building boom. Everything before that — the brick bungalows in Hamtramck and Highland Park, the colonials in Grosse Pointe and Royal Oak, the pre-war stock across Dearborn and Ferndale — went up as wood lath with a scratch coat, a brown coat, and a thin white finish coat on top.

That plaster is harder and denser than drywall, which is why it has lasted eighty or ninety years. It is also brittle, and it depends entirely on the "keys" — the ribbons of plaster that squeezed through the gaps between lath strips and hardened behind them. As long as the keys are intact, the wall is solid. When they snap, the plaster is being held up by paint and friction, and no amount of surface patching changes that.

Michigan's freeze-thaw swings work against those keys every single year. So does a century of doors slamming, floors settling, and radiators being replaced with forced air.

## What plaster failure actually looks like

Three patterns cover almost everything we see in Metro Detroit homes.

- **Hairline map cracking.** Fine cracks in a spiderweb pattern across a whole wall or ceiling. Almost always cosmetic — the finish coat shrinking and aging. The plaster underneath is fine.
- **Straight, recurring cracks.** Usually running from a door or window corner, or in a line across a ceiling. These follow framing movement. Patching without addressing what moves is why the crack returns every year.
- **Bulging, soft, or drummy areas.** Press gently with your palm. If the wall flexes, moves, or sounds hollow, the keys are broken and the plaster has separated from the lath. This is the one that matters.

That last test is the one to do before calling anybody. A wall that sounds hollow over a two-foot area is a completely different job than a wall with a crack in it, and guessing wrong sends the scope in the wrong direction before anyone picks up a knife.

## Repair the plaster or replace the wall with drywall?

Here is the honest breakdown we give homeowners on site.

**Repair the plaster when** the failure is under about a third of the wall, the rest is tight to the lath, and the room has original trim, plaster crown, or curved corners worth keeping. Re-anchoring loose plaster with washers, filling with setting-type compound, and skimming the surface preserves detail that drywall cannot reproduce. In houses in Grosse Pointe and the historic pockets of Detroit, that detail is a real part of the property's value.

**Replace with drywall when** the plaster is failing across most of the wall, when there has been sustained water damage from a roof or a burst pipe, or when the wall is coming apart anyway for wiring, insulation, or new plumbing. At that point plaster repair is more expensive than board and finishes no better. We hang, tape, and finish to match the surrounding rooms.

**The hybrid, which is what we actually do most often:** remove the failed section only, hang drywall inside that opening, and shim it out so the new board sits flush with the surrounding plaster. Old plaster runs thicker than half-inch board, so this only looks right if somebody accounts for the depth difference before hanging. Done properly the seam disappears. Done carelessly you get a visible ledge that shows up the first time afternoon light rakes across the wall.

## Blending new work into an old wall

This is where most plaster jobs are won or lost, and it is the part homeowners never think to ask about.

New drywall inside an old plaster wall creates a joint between two materials that expand at different rates. We bed that joint with mesh and setting-type compound rather than standard all-purpose mud, because setting compound is harder and shrinks less — it holds up where the two surfaces meet.

Then there is the surface itself. Ninety-year-old plaster is rarely flat and almost never smooth in the modern sense. It has a gentle roll to it and often a light hand-troweled texture. Dropping a dead-flat drywall patch into that wall reads as a patch forever, no matter how good the taping is. Getting it to disappear takes deliberate [texture matching](/services/texture-matching) across the transition, and on a feature wall it sometimes means skimming the whole surface to a [Level 5 smooth finish](/services/level-5-smooth-finish) so the eye has nothing to catch on.

If you are only dealing with a small opening — an old thermostat, a removed sconce, a doorknob strike — the sizing logic is the same as on any wall, and we walked through it in [drywall hole repair vs. large patch](/blog/drywall-hole-repair-vs-large-patch).

## Dust, lead paint, and living in the house while we work

Plaster demolition produces far more dust than drywall work, and it is a heavier, grittier dust that travels. We seal the room, mask returns, and run negative air rather than relying on a sheet taped over the doorway.

Two things need testing before anyone opens a wall in a pre-1978 house:

- **Lead paint.** Almost universal in Metro Detroit homes of this age. Disturbing painted plaster releases it, so the surface gets tested first and the containment plan matches what the test says. We will tell you what we find before work starts, not after.
- **Asbestos.** Less common in wall plaster than in ceiling texture, but some pre-1980 finish coats and joint compounds contain it. Testing settles it quickly. If you have textured ceilings in the same house, the same caution applies — see our guide to [popcorn ceiling removal in Metro Detroit](/blog/popcorn-ceiling-removal-metro-detroit).

Neither of these is a reason to panic or to leave a failing wall alone. They are a reason to test before demolition instead of finding out halfway through.

## Getting a straight answer on your walls

Do the palm test on the areas that worry you. Note whether the cracks are fine and spidery or straight and recurring. Take a photo in raking light — hold a phone flashlight flat against the wall and shoot along the surface, which shows bulges that head-on photos hide completely.

Then call BH Drywall Metro Detroit at (313) 236-4558. We handle [drywall and plaster repair](/services/drywall-repair) across Wayne, Oakland, and Macomb counties, and we will walk the wall with you and say plainly which of the three approaches your room needs. Sometimes that answer is a two-hour patch. Sometimes it is a full room. You should know which one you are buying before anyone starts.
`,
  },
  {
    slug: "framing-and-drywall-metro-detroit",
    title: "Framing and Drywall in Metro Detroit: What the Studs Decide Before the Board Goes Up",
    metaTitle: "Framing & Drywall Metro Detroit: Metal Stud Guide",
    excerpt:
      "Most drywall problems are framing problems nobody caught in time. Steel studs or wood, spacing, backing, and the checks worth doing before a single sheet gets hung in Wayne, Oakland, or Macomb county.",
    category: "Residential",
    readMinutes: 8,
    date: "2026-08-24",
    heroImage: "/blog/framing-and-drywall-metro-detroit-hero.jpg",
    heroAlt: "Crew standing metal studs for interior partition walls in a Metro Detroit basement before drywall goes up",
    secondaryImage: "/blog/framing-and-drywall-metro-detroit-secondary.jpg",
    secondaryAlt: "Plywood backing screwed between metal studs at TV mount height with wiring run through the stud knockouts",
    body: `
People search for "framing and drywall" as one phrase, and they are right to. On a real job the two are one continuous operation, and the first one sets the ceiling on how good the second can look. We can hang and finish carefully over bad framing and the wall will still read as wavy the first time afternoon light comes across it. There is no finish level that fixes a stud sitting out of plane.

So before you scope a basement in Sterling Heights, a partition in a Southfield office, or a bedroom split in Livonia, it is worth understanding what happens in the framing stage and which parts of it you can check yourself. Most of the callbacks we see on somebody else's drywall trace back to a decision made before the board ever arrived.

## Steel studs or wood: what really decides it here

Both work. The choice is usually made by the conditions, not by preference.

**Steel wins below grade and in commercial space.** Galvanized studs do not warp, cup, twist, rot, or feed mold, and they do not care about the humidity swings a Metro Detroit basement goes through between February and July. Wood studs sitting against a cool foundation wall are the ones that move a year later and telegraph a seam. For interior partitions carrying nothing but drywall, light gauge steel is dimensionally stable, non combustible, and lands straighter out of the bundle. It also arrives with knockouts already punched, so electrical and low voltage run without anyone drilling the framing.

**Wood still makes sense** on small residential jobs, where trim carpenters have to attach to it later, and where you need to hang real weight directly off the wall without planning ahead. Every trade that follows is comfortable with it, and for a single closet or one short wall it is often faster.

**Where people get it wrong** is treating gauge as an afterthought. Light 25 gauge steel is fine for a standard non load bearing partition. It is not fine for a wall that will carry cabinets, a heavy mirror wall, or a commercial door in constant use. Heavier gauge in those bays costs very little at framing time and is expensive to add once the wall is closed.

## The framing faults that show up in the finish

These are the ones that cost money later, in rough order of how often we find them.

- **Studs out of plane.** One stud sitting proud or shy of its neighbors by even a quarter inch produces a shadow line across the finished wall that no amount of mud hides. A straightedge held across the face of the framing finds it in seconds.
- **Bowed or twisted stock.** Common in wood, rare in steel. Crowning the lumber and running every crown the same direction is basic, and it gets skipped constantly.
- **Walls out of plumb.** Trim and doors are what expose this, usually after the drywall is painted.
- **Spacing too wide on the ceiling.** Framing at 24 inches on center under half inch board sags between the joists, especially with texture or a heavy paint build. Ceilings want tighter spacing or thicker board, and this is not the place to save money.
- **Nothing behind the joints.** Butt joints need backing. A seam floating between two studs is a seam that cracks.

You can check the first three yourself with a six foot level and ten minutes, before anyone hangs anything. If the framing is not right, that is the moment to fix it. Every hour after that is more expensive.

## Backing and blocking: the step nobody asks about

This is the part homeowners never think to raise and regret most.

Backing is solid material set between the studs so something can be screwed to the wall later. Once drywall is up the studs are invisible, and anything heavy that does not land on one is hanging off gypsum. Gypsum is not a structural material.

Plan backing before the wall closes for:

- Wall mounted televisions, especially full motion arms, which multiply the load as they extend
- Kitchen and laundry cabinets, floating shelves, and closet systems
- Grab bars and any bathroom accessory meant to take real weight, which have to hit solid material to be worth anything
- Handrails at basement stairs
- Headboards, heavy mirrors, and anything else going up at a fixed height

It takes minutes at framing, and it is the difference between a clean mount and cutting a finished wall open. When we frame, we ask where the television and the cabinets are going before we close a bay, because that conversation is free now and costly later.

## Soffits, bulkheads, and the Metro Detroit basement ceiling

Basements are where framing gets interesting, because nothing down there is straight. Ducts, beams, waste lines, and gas piping all run below the joists, and boxing them in is most of the framing labor on a typical finish.

Two things matter. First, keep soffits as tight to the obstruction as the trades allow, because every inch you give away is headroom you cannot get back, and headroom is the whole point of finishing a basement. Second, decide where the drywall joints will land on those soffits before framing them, so seams sit on solid backing instead of in mid air at an outside corner. Soffit corners crack when they are not backed properly, and they are awkward to repair once the room is painted.

Bottom track on a concrete slab needs the right fastener and a capillary break, so the framing is not wicking moisture off the floor. Wood going down against concrete needs to be pressure treated. Small detail, large problem avoided.

We also check ceiling height and egress against local requirements when bedrooms are part of the plan, and we sequence hang and finish around rough inspections so nothing finished gets opened back up. Detroit, Royal Oak, Warren, and Clinton Township each run their own timelines, and building around them is part of scheduling.

## What we frame, and what we do not

Worth being plain about this. We build non load bearing work: interior partitions, soffits and bulkheads, shaft and chase walls, backing and blocking layout, and sound rated assemblies. That covers the large majority of interior remodeling.

We do not remove or modify structure. If your plan involves taking out a wall that is carrying load, opening a bearing wall for a kitchen, or anything holding up the floor above, that needs a structural engineer and the appropriate trade, and we will say so on the walkthrough rather than afterward. Framing a partition and altering the frame of a house are different jobs, and only one of them is ours.

## Sound, and why steel helps

If the wall sits between a bedroom and a living room, or a basement theater and the stairs, framing is where sound performance gets decided. Once the board is on, the remaining options are expensive.

Steel studs outperform wood here, which surprises people. A light gauge steel stud flexes rather than passing vibration straight through, so a steel framed partition with insulation in the cavity is quieter than the same wall built in wood. Size the batt insulation to the cavity, seal the perimeter, and watch anything that penetrates the wall, because outlets set back to back in the same bay undo the rest of it. For a media room, a heavier assembly is worth discussing at framing and pointless to raise afterward.

## Getting the sequence right before fall

Basement projects across Wayne, Oakland, and Macomb counties cluster in fall and winter, which means the framing conversations are happening now for work landing between September and the holidays. The order matters more than people expect.

Framing goes first. Then electrical, plumbing, and HVAC rough in through the framed walls. Then insulation, then inspection where it applies, and only then does drywall arrive. Jobs that pull board in before the rough trades are finished end up cutting open finished walls, and the finish never quite recovers.

If you are planning a basement, the [basement drywall finishing guide](/blog/basement-drywall-finishing-metro-detroit) covers what happens after the framing stage, including moisture strategy and board selection. On a new build or a full gut, the whole sequence is laid out in [new construction drywall phases](/blog/new-construction-drywall-phases). For office and retail space, the build out version of this conversation is in [commercial tenant drywall in Detroit](/blog/commercial-tenant-drywall-detroit).

## Have somebody look at the framing first

If your walls are already framed and drywall is about to arrive, run a straightedge across the studs and a level on the corners before the board shows up. Photograph anything that looks off. It is a twenty minute check that heads off the single most common finish complaint we get called about.

If the framing has not happened yet, call BH Drywall Metro Detroit at (313) 236-4558. We handle [metal stud framing](/services/metal-stud-framing) and the hang and finish that follows across Wayne, Oakland, and Macomb counties, and running both with one crew removes the argument about whose stage caused the wavy wall. We will walk the space, mark where backing needs to go, and give you a sequence that fits the inspections and the other trades. If a wall you want gone is carrying load, we will tell you that on the first visit.
`,
  },
  {
    slug: "happy-rosh-hashanah-2026",
    title: "Happy Rosh Hashanah: Holiday Hours and a Wall Checklist",
    metaTitle: "Happy Rosh Hashanah 2026: Holiday Hours | BH Drywall",
    excerpt:
      "Shana Tova! We are closed Saturday, Sept 12 and Sunday, Sept 13 for Rosh Hashanah and reopen Monday, Sept 14 at 9:00 AM. Plus a new-year wall checklist.",
    category: "Residential",
    readMinutes: 4,
    date: "2026-09-11T12:00:00",
    heroImage: "/blog/happy-rosh-hashanah-2026-hero.jpg",
    heroAlt: "Round braided challah, a jar of honey with a wooden dipper and sliced apples on a white quartz kitchen island, with oak hardwood floors and painted walls behind",
    secondaryImage: "/blog/happy-rosh-hashanah-2026-secondary.jpg",
    secondaryAlt: "Sunlit kitchen with painted white walls, a bright window and oak floors, with challah, honey and apple slices set out on the island for Rosh Hashanah",
    body: `
Rosh Hashanah, the Jewish New Year, begins at sundown on Friday, September 11, 2026. Our team is taking the holiday off, and we want everyone who works with us to know exactly when we are closed and when we are back. Below you will find our holiday hours, a little about the holiday itself, and a short wall checklist for starting the new year with a tidy house.

## Rosh Hashanah holiday hours

- **Friday, September 11:** open our regular Friday hours, 9:00 AM to 12:00 PM.
- **Saturday, September 12:** closed. This is the first day of Rosh Hashanah, and it is also Shabbat.
- **Sunday, September 13:** closed for the second day of Rosh Hashanah. On a normal week we are open on Sunday from 9:00 AM to 5:00 PM, so please note the change.
- **Monday, September 14:** back to our regular hours, starting at 9:00 AM.

Our regular schedule is Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM. We are closed every Saturday. If a repair is on your list for after the holiday, give us a call once we reopen on Monday.

## What is Rosh Hashanah?

Rosh Hashanah means "head of the year." It is the Jewish New Year, observed on the first and second days of the Hebrew month of Tishrei, and this year it welcomes the year 5787.

The holiday begins at sundown. Here in Metro Detroit, candles are lit at 7:31 PM on Friday, September 11, and the holiday ends at 8:28 PM on Sunday, September 13, according to Hebcal's times for Oak Park, Michigan. The first day, Saturday, September 12, is also Shabbat, so the shofar is sounded on the second day, Sunday.

A few of the traditions you may see on holiday tables this weekend:

- **Apples dipped in honey,** a wish for a sweet year.
- **A round challah,** which stands for the cycle of the year.
- **The greeting.** "Shana Tova" means "a good year," and "Shana Tova u'Metukah" means "a good and sweet year."

Yom Kippur follows soon after, beginning at sundown on Sunday, September 20.

## A new-year wall checklist

A new year is a good moment to look around the house, especially with family coming over for holiday meals. None of this takes long, and you can do all of it yourself.

- **Patch small nail holes and dings before guests arrive.** A little lightweight spackle, a putty knife, a light sanding once it is dry, and a dab of paint take care of most of them. Work in good light so you can see when the spot sits flush with the wall.
- **Look for cracks at the corners of doors and windows.** Hairline cracks often show up first where a wall meets the corner of an opening. Take a photo and note the date, so later you can tell whether a crack is getting longer or coming back after a patch.
- **Check the ceiling under bathrooms for water stains.** A yellow or brown mark on the ceiling below a tub, shower or toilet can be a sign of a slow leak above it. Find the source before you paint over a stain, or it may simply come back.
- **Keep a little matching paint for touch-ups.** A small jar of each room's wall color, labeled with the room name, lets you cover a patch with the same color instead of guessing at the store.

## See you Monday

From all of us at BH Drywall Metro Detroit, Shana Tova u'Metukah: a good and sweet year to everyone celebrating, and a good season to all of our neighbors in Metro Detroit.

We are back on Monday, September 14 at 9:00 AM. If something on the checklist turns into a bigger question, like a crack that keeps coming back or a ceiling stain you cannot trace, call us at (313) 236-4558 or use the buttons below. For more on patching, see our [drywall repair](/services/drywall-repair) page and our guide to [small hole repair versus a large patch](/blog/drywall-hole-repair-vs-large-patch).
`,
  },
  {
    slug: "yom-kippur-2026",
    title: "Yom Kippur 2026: Holiday Hours and a Fall Wall Checklist",
    metaTitle: "Yom Kippur 2026 Holiday Hours | BH Drywall",
    excerpt:
      "We are closed Sunday, Sept 20 and Monday, Sept 21 for Yom Kippur and reopen Tuesday, Sept 22 at 9:00 AM. Plus a fall checklist for your walls.",
    category: "Residential",
    readMinutes: 4,
    // Local noon on purpose, same as the Rosh Hashanah post: formatDate reads a bare
    // "2026-09-20" as UTC midnight, which a Detroit-time build prints as September 19.
    date: "2026-09-20T12:00:00-04:00",
    heroImage: "/blog/plaster-repair-vs-drywall-metro-detroit-secondary.jpg",
    heroAlt:
      "Quiet empty room with the tools set down for the day, a trowel, taping knives and a dust mask on a canvas drop cloth and a sheet of drywall leaning against the wall",
    secondaryImage: "/blog/plaster-repair-vs-drywall-metro-detroit-hero.jpg",
    secondaryAlt:
      "Worker in dusty coveralls skimming compound over a cracked wall with a wide trowel, drop cloths over the hardwood floor and a bucket at his feet",
    body: `
Yom Kippur, the Day of Atonement, begins at sundown on Sunday, September 20, 2026 and ends at nightfall on Monday, September 21. BH Drywall Metro Detroit is closed for both days and back on Tuesday morning. Below are our holiday hours, a short note on the day itself, and a checklist you can walk yourself before the Michigan indoor season starts.

## Yom Kippur holiday hours

- **Sunday, September 20:** closed. On a normal week we are open Sunday from 9:00 AM to 5:00 PM, so please note the change.
- **Monday, September 21:** closed. On a normal week we are open from 9:00 AM to 5:00 PM.
- **Tuesday, September 22:** back to our regular hours, starting at 9:00 AM.

Our regular schedule is Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and we are closed on Saturdays. They are always listed on our [hours page](/hours).

You are welcome to leave a message or send the [contact form](/quote) while we are closed. We work through them in the order they arrive once we are back on Tuesday.

## What is Yom Kippur?

Yom Kippur is the Day of Atonement, the most solemn day of the Jewish year. It falls on the tenth day of the Hebrew month of Tishrei, ten days after Rosh Hashanah, and it closes the season that opened with the new year 5787.

Like every Jewish holiday, it begins at sundown. Here in Metro Detroit, candles are lit at 7:15 PM on Sunday, September 20, and the day ends at 8:13 PM on Monday, September 21. It is kept with a fast of about twenty five hours and a day spent largely in synagogue, which is why our phones and our crews are quiet straight through.

The customary wish before the fast begins is an easy and meaningful fast. After it ends, people greet each other with g'mar chatima tova, roughly a wish to be sealed for good in the year ahead.

## A fall checklist for your walls

None of this needs a contractor. It is a ten minute walk around the house, and it catches the things that get expensive when they wait for spring.

- **Look at the ceiling under every bathroom.** A yellow or brown ring below a tub, shower or toilet usually means a slow leak above it. Find the source before you paint over it, or the stain comes back.
- **Check the corners of doors and windows.** Hairline cracks show up first where a wall meets the corner of an opening. Photograph them and note the date, so next year you can tell whether a crack grew or held still.
- **Feel the outside walls after the first cold night.** A cold spot or a damp patch on a wall that faces the weather points at insulation or air sealing behind the board, not at the drywall itself.
- **Patch the small stuff now.** Nail holes, door knob dings and old picture hangers take lightweight compound, a putty knife, a light sanding once it is dry and a dab of paint. Work in good light so you can see when the patch sits flush with the wall.
- **Keep a labeled jar of each room's paint.** A touch up with the same can beats a guess at the paint counter six months later.

## When it is worth a call instead

Four of the things on that list are better looked at than patched over.

- A crack that comes back after two patches is usually movement, not a bad patch.
- A ceiling stain that spreads, or one you cannot trace to a fixture above it.
- Any wall that stayed wet. [Water damage](/blog/water-damage-flood-cut-michigan) has to be cut out and dried before new board goes up, or the problem simply moves behind the patch.
- A wall or ceiling that sounds hollow when you tap it, which in older Metro Detroit houses is often [plaster letting go of its lath](/blog/plaster-repair-vs-drywall-metro-detroit).

## See you Tuesday

To everyone observing the day, we wish you an easy and meaningful fast, and a good year to all of our neighbors across Wayne, Oakland and Macomb counties.

We are back on Tuesday, September 22 at 9:00 AM, and we work through messages in the order they came in. Call us at (313) 236-4558 or use the buttons below. For the patching questions above, our [drywall repair](/services/drywall-repair) page and our guide to [small hole repair versus a large patch](/blog/drywall-hole-repair-vs-large-patch) cover most of what comes up.
`,
  },
  {
    slug: "sukkot-2026",
    title: "Happy Sukkot 2026: Holiday Hours and a Wall Checklist for Busy Doorways",
    metaTitle: "Sukkot 2026 Holiday Hours | BH Drywall",
    excerpt:
      "Chag Sameach! We are closed Saturday, Sept 26 and Sunday, Sept 27 for Sukkot and reopen Monday, Sept 28 at 9:00 AM. Plus a checklist for busy doorways.",
    category: "Residential",
    readMinutes: 4,
    // Local noon on purpose, same as the Rosh Hashanah and Yom Kippur posts: formatDate reads a
    // bare "2026-09-25" as UTC midnight, which a Detroit-time build prints as September 24.
    date: "2026-09-25T12:00:00-04:00",
    heroImage: "/blog/sukkot-2026-hero.jpg",
    heroAlt:
      "A simple backyard sukkah with linen walls and a roof of leafy branches and bamboo poles, a table inside set with a white cloth, pears, pomegranates and small pumpkins, and fallen maple leaves on the lawn",
    secondaryImage: "/blog/sukkot-2026-secondary.jpg",
    secondaryAlt:
      "Painted living room wall beside a glass patio door with three small dings freshly filled with compound, and a putty knife, a sanding sponge and a tub of compound on a drop cloth below",
    body: `
Sukkot, the Jewish harvest festival, begins at sundown on Friday, September 25, 2026. BH Drywall Metro Detroit is closed for the first two days of the holiday and back on Monday morning. Below are our holiday hours, a few words about the holiday itself, and a short checklist for the walls that take the most knocks when the house fills up with guests.

## Sukkot holiday hours

- **Friday, September 25:** open our regular Friday hours, 9:00 AM to 12:00 PM.
- **Saturday, September 26:** closed. This is the first day of Sukkot, and it is also Shabbat.
- **Sunday, September 27:** closed for the second day of Sukkot. On a normal week we are open on Sunday from 9:00 AM to 5:00 PM, so please note the change.
- **Monday, September 28:** back to our regular hours, starting at 9:00 AM.

Our regular schedule is Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and we are closed on Saturdays. They are always listed on our [hours page](/hours).

You are welcome to leave a message or send the [contact form](/quote) while we are closed. We work through them in the order they arrive once we are back on Monday.

## What is Sukkot?

Sukkot is the harvest festival of the Jewish year. It begins on the fifteenth day of the Hebrew month of Tishrei, five days after Yom Kippur, and it lasts a week.

For that week, families build a sukkah, a small temporary hut in the yard or on a balcony, with a roof of branches or leaves laid loosely enough to see the sky through it. Meals are eaten outside in the sukkah, often with friends and neighbors, in memory of the huts the Israelites lived in during their years in the desert and the shelters farmers slept in at harvest time.

Here in Metro Detroit, candles are lit at 7:06 PM on Friday, September 25, and the first two days end at 8:03 PM on Sunday, September 27, according to Hebcal's times for Oak Park, Michigan. Monday, September 28 is one of the intermediate days of the festival, and it is a regular working day for us. The customary greeting is Chag Sameach, a happy holiday.

## A checklist for busy doorways

A week of meals outside means a lot of trips through the back door with plates, folding chairs and a table or two, and the walls along that path take the knocks. None of this needs a contractor, and it takes about ten minutes.

- **Look at the wall behind every door that swings open.** A handle that hits the wall leaves a dent first and a round hole later. A small door stop on the baseboard or on the hinge costs a few dollars and ends it.
- **Run a hand along the outside corners.** Carrying a table around a corner is the classic way to dent the metal corner bead. A shallow dent takes a coat of compound. A corner that is cracked, loose or bulging needs the bead replaced.
- **Watch for nail pops once the heat comes on.** When the furnace starts and the air dries out, the framing shrinks a little and nail heads push out of the board as small round bumps, often in a neat line. Drive a drywall screw about an inch and a half from the nail, tap the nail back in, and cover both with compound.
- **Check the wall under windows and beside the patio door after a rain.** Board that is stained, soft or crumbling at the bottom often means water is getting past a seal on the outside. Fix the leak before you fix the wall.
- **Patch the small stuff while the light is good.** Nail holes and chair dings take lightweight compound, a putty knife, a light sanding once it is dry and a dab of paint.

## When it is worth a call instead

- A hole bigger than your fist, which needs a patch with backing behind it rather than filler.
- A corner bead that is cracked or loose along its length.
- Nail pops that keep coming back in the same area, or that show up along a ceiling seam.
- Any board that stayed wet. [Water damage](/blog/water-damage-flood-cut-michigan) has to be cut out and dried before new board goes up, or the problem simply moves behind the patch.

## See you Monday

From all of us at BH Drywall Metro Detroit, Chag Sameach: a happy Sukkot to everyone celebrating, and a good fall to all of our neighbors across Wayne, Oakland and Macomb counties.

We are back on Monday, September 28 at 9:00 AM, and we work through messages in the order they came in. Call us at (313) 236-4558 or use the buttons below. For the patching questions above, our [drywall repair](/services/drywall-repair) page and our guide to [small hole repair versus a large patch](/blog/drywall-hole-repair-vs-large-patch) cover most of what comes up.
`,
  },
  {
    slug: "ceiling-cracks-drywall-seams-heating-season",
    title: "Why Is My Ceiling Cracking Along the Drywall Seams? A Metro Detroit Heating Season Guide",
    metaTitle: "Ceiling Cracks Along Drywall Seams | Metro Detroit",
    excerpt:
      "Straight hairline cracks along ceiling seams usually show up when the furnace comes on. Here is what causes them in Metro Detroit homes, which ones to watch, and how a lasting repair is done.",
    category: "Residential",
    readMinutes: 6,
    // Local noon on purpose, same as the holiday posts: formatDate reads a bare date as UTC
    // midnight, which a Detroit-time build prints a day early.
    date: "2026-10-01T12:00:00-04:00",
    heroImage: "/blog/popcorn-ceiling-removal-metro-detroit-secondary.png",
    heroAlt:
      "Freshly finished smooth ceiling and walls in an empty Metro Detroit living room, with a ladder, a bucket of compound and drop cloths on the floor",
    secondaryImage: "/blog/drywall-hole-repair-vs-large-patch-hero.png",
    secondaryAlt:
      "Drywall repair taped off with blue painter's tape and skimmed with compound, with a bucket of compound and a putty knife on a drop cloth below",
    body: `
A straight hairline crack that runs along a ceiling seam is almost always movement, not a failing house. In Metro Detroit it shows up most in October and November: the furnace comes on, the indoor air dries out, the wood framing above the ceiling shrinks a little, and the weakest line in the ceiling, the taped joint between two sheets of drywall, gives first. Most of these cracks are cosmetic, a few are worth a closer look, and the lasting fix is to re-tape the joint, not to smear more compound over it.

With the first cool fronts of the fall moving through Southeast Michigan and furnaces starting up from Royal Oak to Livonia, this is the time of year these calls begin. Here is how to read the crack in your ceiling.

## Why seams crack when the heat comes on

A drywall ceiling is a set of 4 foot wide sheets screwed to joists or roof trusses, with paper or mesh tape and joint compound bridging every seam. The sheets themselves barely move. The wood they hang from does.

- **Dry winter air shrinks the framing.** Lumber takes on moisture through a humid Michigan summer and gives it back once the heat runs. A joist or truss that shrinks even slightly pulls on the screws along a seam, and the tape line is where that shows.
- **Butt joints are the weak spot.** Where two short ends of drywall meet, there is no tapered edge to bury the tape in, so the joint is thinner and more likely to crack. Those are the cracks that run across a room rather than along its length.
- **Tape that never bonded.** If the tape was laid on too little compound, it can let go along its length. You see a crack with a slightly raised edge, or a strip of tape you can lift with a fingernail.
- **New construction settling.** A house in its first year or two in Macomb or Oakland County is still drying out. Seam cracks in the first heating season are common and usually stop after the second.

## The crack at the wall and ceiling corner: truss uplift

If the crack runs along the top of an interior wall, where it meets the ceiling, and it opens in winter and closes again in summer, the likely cause is truss uplift. It is common in homes built with roof trusses, which describes a lot of the ranches, colonials and newer subdivisions across Troy, Warren, Sterling Heights and Southfield.

In winter the top of each truss sits in a cold, dry attic while the bottom sits against the warm ceiling and buried in insulation. The two parts dry out at different rates, and the bottom of the truss can bow upward slightly. Where the ceiling drywall is fastened to the truss near an interior wall, it lifts with it and tears the corner open.

Patching that corner with more compound does not hold, because it moves again next winter. The repair that lasts takes the movement out of the joint: the ceiling edge is detached from the truss near the wall and held with drywall clips to the wall plate instead, so the ceiling can flex without cracking, or the corner is finished with a trim detail that hides the seasonal gap.

## When a ceiling crack needs a closer look

Most seam cracks are cosmetic. These signs point to something more than seasonal movement:

- **A brown or yellow stain along the crack.** That is water, usually from a bathroom above, a roof leak or an ice dam later in the winter. Find and fix the leak first. Wet board has to be cut out and dried, as covered in our guide to [water damage and flood cuts](/blog/water-damage-flood-cut-michigan).
- **A ceiling that sags or bellies** between joists, or tape that hangs loose in a strip.
- **A crack that is wider at one end** than the other, or that continues down a wall, especially with doors that suddenly stick.
- **Cracks in a spider web or random pattern** on an older ceiling. In pre-war Detroit, Grosse Pointe and Dearborn homes, that is often [plaster pulling away from its lath](/blog/plaster-repair-vs-drywall-metro-detroit), which is a different repair.

A crack that keeps widening is worth a call. A thin, straight line that stays the same width is not an emergency.

## What to do this week

- **Mark it.** Put a light pencil tick at each end of the crack and write the date next to it. In a month you will know whether it grew.
- **Keep the humidity steady.** Indoor air in a Michigan winter can drop well below what wood framing likes. A furnace humidifier or a room unit set to a moderate level slows the shrinking that opens seams. Keep it moderate, because too much humidity causes condensation on cold windows and walls.
- **Do not caulk it yet.** Caulk and a fresh coat of paint hide the line for a few weeks, then it reappears with a messier edge. If the crack is seasonal, the best time to fix it is after the heating season has settled in, so the repair is made at the framing's driest point.

## How a lasting seam repair is done

A seam that has cracked once will crack again if it is only filled. The approach that holds:

- **Open it up.** Cut away any loose or bubbled tape and scrape out the cracked compound along the full length of the seam, not just the visible crack.
- **Fix the fasteners.** Add drywall screws on both sides of the joint into the framing, and reset any popped nails or screws nearby.
- **Re-tape with setting compound.** A setting type compound bonds harder than premixed mud and holds up better on a ceiling. Fresh tape is embedded in it, then covered with two finish coats that are feathered wide so the seam does not show.
- **Match the ceiling.** A smooth ceiling is sanded and primed. A textured or popcorn ceiling needs the texture rebuilt over the repair, which is where most do-it-yourself patches stand out. Our [texture matching](/services/texture-matching) work is about making that line disappear.
- **Prime and paint the whole ceiling plane**, or at least to the nearest break, so the sheen matches.

## What drives the cost of the repair

We do not price ceiling repairs from a photo, because a few things change the job a lot:

- **How many seams and how long they are**, and whether the tape has let go or only the top coat cracked.
- **Ceiling height and access**, for example a two story foyer or a stairwell.
- **The finish.** A smooth ceiling is simpler than knockdown, orange peel or popcorn texture that has to be matched.
- **Whether the cause has to be fixed first**: a leak, loose fasteners, or truss uplift that needs clips at the wall.
- **Painting.** Whether we prime only the repair or repaint the full ceiling.

Call (313) 236-4558 for a price on your job.

## Ceiling crack repair in Metro Detroit

BH Drywall Metro Detroit repairs cracked seams, popped fasteners and corner cracks in homes across Wayne, Oakland and Macomb counties, and we tell you plainly when a crack is cosmetic and can wait. See our [drywall repair in Metro Detroit](/services/drywall-repair) page for the kind of work we take on. A cracked gypsum seam in a house is not a commercial grid problem. Offices and retail with stained tile or a wavy suspended ceiling are [commercial ceiling installation](/services/commercial-ceilings/).

To have a cracked ceiling looked at, call us at (313) 236-4558 or send the [contact form](/quote) with a photo of the crack. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "water-damaged-ceiling-drywall-after-roof-leak",
    title: "Water-Damaged Ceiling After a Roof Leak: Can the Drywall Be Repaired, or Does It Need Replacing?",
    metaTitle: "Water Damaged Ceiling Drywall After a Roof Leak",
    excerpt:
      "A stain, a bubble or a sag in the ceiling after the September storms? Here is how to tell whether water damaged ceiling drywall can be patched or has to come down, and what to do first in a Metro Detroit home.",
    category: "Residential",
    readMinutes: 6,
    // Local noon on purpose, same as the other posts: a bare date prints a day early.
    date: "2026-10-05T12:00:00-04:00",
    heroImage: "/blog/water-damage-flood-cut-michigan-secondary.png",
    heroAlt: "New drywall installed after water damage restoration in Metro Detroit",
    secondaryImage: "/blog/popcorn-ceiling-removal-metro-detroit-hero.png",
    secondaryAlt: "Worker removing popcorn ceiling texture in a Metro Detroit ranch home",
    body: `
If the ceiling drywall only has a dry stain and is still flat and firm, it can usually be repaired: seal the stain with a stain blocking primer and repaint. If the board is soft, bubbled, sagging, or was wet for more than a day or two, that section has to be cut out and replaced. Wet gypsum loses its strength and does not regain it when it dries. Either way, the roof or pipe leak has to be fixed first, or the new ceiling gets ruined the same way.

The question is coming up across Metro Detroit right now for a reason. On September 2 and 3 the National Weather Service confirmed an EF-2 tornado on Detroit's east side, the first in the city since 1997, plus smaller tornadoes in Lincoln Park and Marysville. Areas south of M-59 took 2 to 4 inches of rain, and wind damage reached Livonia, Plymouth, Allen Park and Inkster. Some roof damage from a storm like that shows up a month later, as a brown ring on a bedroom ceiling or a soft spot near an exterior wall.

## Step one: stop the water and make it safe

- **Find the source before anything else.** Lifted or missing shingles, flashing around a chimney or vent, a damaged gutter that backs up under the roof edge, or a branch that punctured the decking. If the leak is not from the roof, look at the bathroom or the plumbing above the stain.
- **A ceiling that is bulging with water can come down.** Keep people out from under it and move what you can. If a light fixture sits in the wet area, turn that circuit off at the panel.
- **Take photos** of the ceiling, the attic and the roof damage before anything is removed. If you are filing an insurance claim, ask your insurer what they need before the damaged board is thrown away.

## Repair or replace: how to read your ceiling

### Usually repairable

- **A dry stain on a flat, firm ceiling.** Press gently near the stain. If it feels as hard as the rest of the ceiling, the board is sound.
- **Small cracked or peeling paint** around the stain, with no softness underneath.
- **A seam whose tape lifted a little** after getting damp, if the board on both sides is still solid.

The repair is a coat of stain blocking primer (plain latex paint lets the brown ring bleed back through), any loose tape re-set, and a repaint of the whole ceiling plane so the sheen matches.

### Needs to come out

- **Soft, crumbly or swollen board.** Gypsum that has soaked up water turns chalky and will not hold screws.
- **Sagging or bellying between the joists.** A ceiling that has dropped will not lift back flat, and a saturated sheet can fall later even after it dries.
- **Bubbled or blistered paper,** or drywall tape hanging in strips.
- **A musty smell or dark spotting.** Drywall that stays wet for more than 24 to 48 hours can start growing mold, often on the back side where you cannot see it.
- **Wet insulation above it.** If the attic insulation over the stain is soaked, it holds water against the new board. It needs to be pulled and replaced too.

Replacement does not mean the whole room. The damaged section is cut back to the nearest joists, a few inches past the wet area, the cavity is dried and checked, and new board is screwed in, taped and finished so it blends with the rest of the ceiling.

## Things specific to Metro Detroit homes

- **Popcorn ceilings.** Many 1950s to 1970s ranches and colonials in Warren, Southfield, Royal Oak and Livonia still have acoustic popcorn texture. Wet popcorn often sags and peels in sheets. Ceiling texture applied before the 1980s can contain asbestos, so have a sample tested before anyone scrapes or cuts it. Once the area is replaced, the texture is either rebuilt to match or the ceiling is taken smooth; our [popcorn ceiling removal](/services/popcorn-ceiling-removal) page covers that choice.
- **Plaster ceilings.** Pre-war homes in Detroit, Dearborn and the Grosse Pointes often have plaster on wood lath, not drywall. Water can loosen the plaster from the lath even when the surface looks fine. That is a different repair, explained in our guide to [plaster repair versus drywall](/blog/plaster-repair-vs-drywall-metro-detroit).
- **Ice dams are next.** A roof that leaked in a September storm is the roof most likely to leak again when ice dams form in January. Fix the roof and check the attic insulation and ventilation now, before you finish the ceiling, so you only do it once.

## Drying before the new drywall goes up

New board over a wet cavity traps the moisture and invites mold behind fresh paint. Before the ceiling is closed up, the joists and the cavity should be dry to the touch and, ideally, checked with a moisture meter. With the furnace running in October, a small ceiling opening often dries in a few days with a fan and the area left open. Larger losses may need a restoration company with dehumidifiers first, and we can work after them. Our guide to [water damage and flood cuts](/blog/water-damage-flood-cut-michigan) covers the drying side in more detail.

## What drives the cost of the repair

We do not price water damaged ceilings from a photo, because a few things change the job a lot:

- **How big the wet area is,** and whether the board can be sealed and painted or has to be replaced.
- **What is above the ceiling:** wet insulation, a bathroom, or an attic with limited access.
- **The finish to match:** smooth, knockdown, orange peel or popcorn texture.
- **Ceiling height** and what has to be moved or protected in the room.
- **Painting:** spot priming only, or repainting the full ceiling so it matches.

Call (313) 236-4558 for a price on your job.

## Water damaged ceiling repair in Metro Detroit

BH Drywall Metro Detroit cuts out and replaces water damaged ceiling drywall, re-tapes seams and matches texture in homes across Wayne, Oakland and Macomb counties. We will tell you plainly when a stain only needs primer and paint. See our page on [water damaged drywall repair in Metro Detroit](/services/water-damage-drywall-repair) for the work we take on. A brown ring in commercial acoustical tile is a different repair — often a panel swap if the grid is still straight — covered under [commercial ceiling installation](/services/commercial-ceilings/).

To have a stained or sagging ceiling looked at, call us at (313) 236-4558 or send the [contact form](/quote) with a photo of the ceiling. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "basement-ceiling-drywall-or-drop-ceiling-pipes-ducts",
    title: "Drywall or Drop Ceiling in a Basement With Pipes and Ducts? A Metro Detroit Guide",
    metaTitle: "Basement Ceiling: Drywall or Drop Ceiling With Pipes",
    excerpt:
      "Finishing a basement this fall and the ceiling is full of pipes and ductwork? Here is when drywall works, when a drop ceiling is the better call, and what has to stay reachable in a Metro Detroit home.",
    category: "Residential",
    readMinutes: 6,
    // Local noon on purpose, same as the other posts: a bare date prints a day early.
    date: "2026-10-12T12:00:00-04:00",
    heroImage: "/blog/basement-drywall-finishing-metro-detroit-hero.png",
    heroAlt: "Crew hanging moisture-resistant drywall on framed basement walls in a Metro Detroit home",
    secondaryImage: "/blog/basement-drywall-finishing-metro-detroit-secondary.png",
    secondaryAlt: "Freshly mudded and sanded basement drywall ready for primer in Michigan",
    body: `
You can drywall a basement ceiling that has pipes and ducts in it, and in most Metro Detroit basements it is the better looking choice, because it keeps every inch of headroom. The rule is that anything you may need to reach later cannot be buried: shutoff valves, drain cleanouts, electrical junction boxes and duct dampers each need an access panel, or that part of the ceiling should be a drop ceiling. Many basements end up with both: drywall over the open joist bays, a boxed soffit around the main duct, and a small section of removable tile where the plumbing is busiest.

Basement finishing season starts in Southeast Michigan about now, once the yard work ends and the furnace comes on, so this is the question we hear most in October. Here is how to decide for your own ceiling.

## What has to stay reachable

Before any ceiling goes up, walk the basement with a flashlight and a roll of painter's tape and mark each of these:

- **Water shutoff valves**, including the ones for outdoor spigots that get closed every fall.
- **Drain cleanouts** on the main stack and on horizontal drain lines.
- **Electrical junction boxes.** A box with wire splices in it has to remain accessible. It cannot be covered with drywall.
- **Gas shutoffs and unions** on the lines to the furnace, water heater, dryer and range.
- **Duct dampers**, the small levers on round ducts that balance the heat between rooms.
- **Anything that has leaked before**, such as the drain under an upstairs bathroom.

If the marks are few and spread out, drywall with access panels works well. If one area of the ceiling is covered in tape, that area is a good candidate for a drop ceiling.

## When drywall is the right ceiling

- **Low headroom.** Drywall sits tight to the joists and costs you well under an inch. A drop ceiling grid needs a few inches of clearance below the lowest obstruction to get the tiles in and out. In a 1920s Detroit bungalow or a 1950s ranch in Warren, Livonia or Royal Oak, those inches often decide whether the room feels like part of the house.
- **You want it to look like the upstairs.** A flat painted ceiling with recessed lights reads as a finished room. That matters if you plan to sell.
- **The mechanicals are tidy.** In a newer home in Troy or Sterling Heights, where the plumbing runs inside the joist bays and the ductwork follows one line, there is little to work around.
- **Sound.** Drywall with insulation above it does more to quiet footsteps and voices than a light ceiling tile.

## When a drop ceiling is the better call

- **A lot of plumbing overhead.** Older Metro Detroit homes often have cast iron drain stacks, galvanized supply lines and decades of added valves. If a plumber will be back, a tile you can lift beats a ceiling you have to cut.
- **A bathroom or kitchen directly above.** After a leak, a stained tile is swapped in a minute. Wet drywall has to be cut out, dried and refinished, as covered in our guide to a [water damaged ceiling after a leak](/blog/water-damaged-ceiling-drywall-after-roof-leak).
- **Wiring you expect to change**, such as a future bar, a home theater or a bedroom.
- **Enough height to spare**, usually in newer homes with taller basement walls.

A house basement is not a commercial ceiling. Offices, clinics, and stores are a different grid, tile, and schedule, covered under [commercial ceiling installation](/services/commercial-ceilings/). We install and repair suspended ceilings in houses as well as drywall.

## The hybrid most basements end up with

- **Drywall on the main field** of the ceiling, screwed to the joists.
- **A framed and drywalled soffit** around the trunk duct and the steel beam, kept as tight as the ductwork allows so you do not lose more headroom than you have to.
- **Paintable access panels** under each shutoff, cleanout and damper. A flush panel painted with the ceiling is hard to spot.
- **A drop ceiling in the utility corner** or under the bathroom group, where access matters more than looks.

Planned before the framing starts, the soffits line up with the room layout and look intentional. Decided at the end, they look like boxes.

## Headroom, code and permits

Residential building codes set a minimum finished ceiling height for habitable basement rooms, generally around 7 feet, with a lower allowance under beams, ducts and soffits. Many older basements in Detroit, Dearborn and Ferndale are close to that line before any ceiling goes on, which is one more reason drywall wins there.

Most cities in Wayne, Oakland and Macomb counties require a building permit to finish a basement, and a bedroom needs an egress window. The rules and the code edition in force vary by city, so confirm the ceiling height, permit and inspection requirements with your local building department before the ceiling is closed. The electrical, plumbing and mechanical rough work has to pass inspection first.

## Before the ceiling goes up

- **Fix what is easy to fix now.** A slow drip, a corroded valve, uninsulated ducts or old wiring will never be cheaper to deal with than while the joists are open. In a pre-war home, have an electrician look at any old cloth covered wiring before it is covered.
- **Insulate the cold water lines** so they do not sweat on the back of the new ceiling in a humid Michigan summer.
- **Photograph every joist bay** with a tape measure in the frame. In ten years that photo tells a plumber exactly where to cut.
- **Choose the board.** Basement ceilings are usually 1/2 inch or 5/8 inch drywall. Sag resistant ceiling board is worth it on wider joist spacing, and your building department may call for a specific type or thickness.
- **Plan the lighting** before the board is hung, not after.

Our guide to [basement drywall finishing in Metro Detroit](/blog/basement-drywall-finishing-metro-detroit) covers the walls, moisture and the finishing sequence.

## What drives the cost

We do not price a basement ceiling from a photo, because a few things change the job a lot:

- **The size of the ceiling** and how much of it is drywall, soffit or grid.
- **How many soffits and access panels** have to be framed and finished.
- **Ceiling height and obstructions,** which set how the sheets are hung and how many joints there are.
- **The level of finish** and whether we prime and paint.
- **Whether the walls are part of the same job.**

Call (313) 236-4558 for a price on your job.

## Basement ceilings in Metro Detroit

BH Drywall Metro Detroit hangs and finishes basement ceilings, frames and wraps soffits around ductwork, sets access panels and installs drop ceilings in homes across Wayne, Oakland and Macomb counties. See our page on [residential drywall in Metro Detroit](/services/residential-drywall) for the work we take on.

To have your basement ceiling looked at, call us at (313) 236-4558 or send the [contact form](/quote) with a few photos of the joists and ductwork. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "repair-popcorn-ceiling-without-removing-it",
    title: "Can You Repair a Popcorn Ceiling Without Removing It? A Metro Detroit Guide",
    metaTitle: "Repair a Popcorn Ceiling Without Removing It",
    excerpt:
      "A hole, a crack or a water stain in a popcorn ceiling does not always mean the whole ceiling has to come down. Here is when a patch works, when it will never blend, and the test to do first in an older Metro Detroit home.",
    category: "Residential",
    readMinutes: 6,
    // Local noon on purpose, same as the other posts: a bare date prints a day early.
    date: "2026-10-15T12:00:00-04:00",
    heroImage: "/blog/popcorn-ceiling-removal-metro-detroit-hero.png",
    heroAlt: "Popcorn ceiling texture being worked on in a Metro Detroit ranch home",
    secondaryImage: "/blog/popcorn-ceiling-removal-metro-detroit-secondary.png",
    secondaryAlt: "Smooth ceiling finish in a Michigan home after textured ceiling work",
    body: `
Yes. A popcorn ceiling can usually be repaired without removing it, as long as the damage is small and the texture is still bonded to the drywall. A hole from an old light fixture, a crack along a seam or a dried water stain can be patched and re-textured in place. A patch will not blend if the damaged area is large, if the texture is loose or sagging, or if the ceiling has been painted several times. In a home built before about 1980, have the texture tested for asbestos before anyone cuts, scrapes or sands it.

With the furnace on and more time spent indoors, this is the season people notice the old fixture scar or the stain over the bathroom. Here is how to tell which kind of ceiling you have.

## When a patch works

- **Small holes and fixture scars.** A moved light, a removed ceiling fan or a smoke detector that was relocated leaves a hole that can be filled with drywall and re-textured.
- **Hairline cracks along a seam.** If the drywall is not sagging, the joint can be re-taped and the texture rebuilt over it.
- **A dry, old water stain.** Once the leak is fixed and the drywall is dry and solid, the stain is sealed with a stain-blocking primer. If the texture came loose with the water, that spot is scraped back and re-sprayed.
- **The texture is still firmly attached.** Press gently with a fingertip in an out-of-the-way spot. If it holds, the ceiling can take a patch.

## When it will never blend

- **The damaged area is large.** Popcorn texture yellows and collects dust over decades. New texture is bright white, so a large patch shows even after painting.
- **The ceiling has been painted.** Paint fills the texture and changes how it catches light. A repaired spot in a painted ceiling usually means repainting the whole room.
- **The texture is sagging or falling off.** That usually means moisture or poor bonding behind it. A patch will not hold, and the drywall under it may need work too.
- **Raking light.** A room with a big window or a light fixture shining across the ceiling shows every edge. In that kind of room, a section of the ceiling or the whole room may need to be done to look right.

## Test before anyone cuts into it

Popcorn ceilings were sprayed in Metro Detroit homes from the 1950s into the early 1980s, which covers thousands of ranches and split-levels in Livonia, Warren, Southfield, Royal Oak and Troy. Texture from that era can contain asbestos, and you cannot tell by looking. Before a patch, a lab test on a small sample says whether the ceiling can be worked on as normal drywall or needs an abatement contractor first. A cracked or damaged area is exactly the spot not to disturb until you have the result.

Leave a damaged spot alone in the meantime: do not scrape, sand or vacuum loose texture with a household vacuum.

## How we repair a popcorn ceiling in place

- **Find and fix the cause first.** A stain comes back if the roof, the plumbing or the bathroom above is still leaking. A crack comes back if the framing is still moving.
- **Repair the drywall.** Holes get a drywall patch, cracks get re-taped, and soft or stained board is cut out and replaced.
- **Seal it.** A stain-blocking primer keeps old water marks from bleeding through.
- **Rebuild the texture.** Popcorn texture is sprayed or rolled in light coats and feathered past the edges of the repair so there is no ridge.
- **Paint if needed.** If the rest of the ceiling is painted, the repaired area is painted to match, which often means the whole ceiling plane.

Our guide to [popcorn ceiling removal in Metro Detroit](/blog/popcorn-ceiling-removal-metro-detroit/) covers what happens when removal is the better choice.

## Repair or remove: a quick way to decide

- **Repair** when the damage is one or two small spots, the texture is bonded, and you are happy with the popcorn look.
- **Remove** when the damage is spread across the ceiling, the texture is loose, or you were already thinking about a smooth ceiling and recessed lights. Once a ceiling needs a large repair, removing the texture and skim coating it is often the better use of the work.

Our page on [popcorn ceiling removal](/services/popcorn-ceiling-removal/) explains removal, skim coating and finishing, and our [texture matching](/services/texture-matching/) page covers repairs that have to blend with an existing finish.

## What drives the cost

We do not price a popcorn ceiling repair from a photo, because a few things change the job a lot:

- **The size and number of damaged spots.**
- **The asbestos test result**, which decides how the ceiling can be worked on.
- **Whether the drywall underneath needs repair or replacement.**
- **Whether the ceiling is painted**, which decides how much of it has to be repainted.
- **Ceiling height and access**, such as a vaulted living room or a stairwell.

Call (313) 236-4558 for a price on your job.

## Popcorn ceiling repairs in Metro Detroit

BH Drywall Metro Detroit patches, re-textures and removes popcorn ceilings in homes across Wayne, Oakland and Macomb counties, from Detroit and Dearborn to Livonia, Royal Oak, Troy and Warren.

To have a damaged popcorn ceiling looked at, call us at (313) 236-4558 or send the [contact form](/quote/) with a photo of the damage and the year your home was built. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "drywall-in-cold-weather-michigan",
    title: "Can You Drywall in Cold Weather? Hanging and Finishing in a Michigan Winter",
    metaTitle: "Can You Drywall in Cold Weather? Michigan Guide",
    excerpt:
      "Drywall can go up in a Michigan winter, but joint compound cannot cure in a cold room. Here is what temperature the space needs, what goes wrong in an unheated garage or addition, and what to do with mud that froze.",
    category: "Residential",
    readMinutes: 6,
    // Local noon on purpose, same as the other posts: a bare date prints a day early.
    date: "2026-10-19T12:00:00-04:00",
    heroImage: "/blog/new-construction-drywall-phases-hero.png",
    heroAlt: "New construction home with drywall hung awaiting tape in Metro Detroit",
    secondaryImage: "/blog/new-construction-drywall-phases-secondary.png",
    secondaryAlt: "Finished taped and sanded drywall in a new Michigan home build",
    body: `
Yes, you can drywall in cold weather, but only the hanging can be done cold. Taping and finishing need a heated room. The drywall manufacturers ask for the space to be held at 50°F or warmer for about 48 hours before joint compound goes on, and kept there until the last coat is dry. In a colder room the compound dries slowly or not at all, the tape can lose its bond, and the joints are more likely to crack later.

The question comes up every year once the first frost reaches Metro Detroit. This year that was the weekend of October 16 to 18, when the National Weather Service in Detroit put Wayne, Oakland and Macomb counties under frost advisories two nights in a row. Garages, additions, cottages and new builds that were going to be finished "before winter" are now being finished in it.

## Hanging the board in the cold

Drywall sheets can be hung in an unheated space. The board does not mind cold, and screws hold the same at 35°F as at 70°F. A few things still matter:

- **Bring the board inside first.** Board stored in a freezing garage or on a trailer should sit in the room it is going into before it is hung, so it is not cold and damp when the heat comes on.
- **Keep it dry.** Snow tracked in, a leaking roof on an unfinished addition, or condensation on cold sheets will soften the paper face.
- **Insulate and close up before you hang.** On an exterior wall or a garage ceiling, the insulation and any vapor control go in first. Once the board is up, that wall is closed.

## Taping and finishing need heat

Joint compound is mostly water. It has to dry, and in the case of setting-type compound, it has to set, before the next coat. In a cold room:

- **Drying takes days instead of hours,** so coats get stacked on wet coats and shrink later.
- **Tape can bubble or lift** when the compound under it stays wet too long.
- **Compound that freezes on the wall** before it dries loses its strength and has to be scraped off and redone.
- **Temperature swings crack joints.** A room that is heated during the day and left to go cold at night moves the framing and the board, and the new joints are the weak spot.

The fix is temporary heat, set up before the first coat and left running until the last coat is dry and sanded.

## Temporary heat without new problems

- **Do not blow heat straight at the wall.** Compound that dries too fast on the surface cracks.
- **Do not overheat the room.** Warm and steady is the goal, not hot.
- **Watch the moisture from fuel-burning heaters.** Propane and kerosene heaters put a lot of water vapor into the air. Without some ventilation, that moisture slows drying and can condense on the cold side of exterior walls. An electric heater or the home's own furnace, once it is connected, is the cleaner choice.
- **Keep the heat on after the last coat.** Primer and paint go on a dry, warm wall, not one that was heated for an hour that morning.

## What to do if your joint compound froze

Premixed compound left in a garage or a truck overnight can freeze. Let the bucket thaw slowly at room temperature and do not heat it. Once it has thawed, stir it. If it mixes back to a smooth, even paste, it can usually still be used. If it stays lumpy, grainy or watery, throw it out. Powdered setting compound is not harmed by cold while it is dry, but it still has to be mixed with warm water and applied in a warm room.

## Unheated garages and seasonal spaces

A garage, a three-season room or a cottage that is not heated all winter can be drywalled, but plan for it:

- **Finish it while it is heated.** Even if the space will sit cold later, the taping and finishing need the 48 hours of steady heat.
- **Expect more seam movement.** A space that goes from below freezing to warm and back moves more than a house does, so a hairline at a joint is more likely over time.
- **Think about moisture.** A garage with cars bringing in snow and road salt is a damp space in winter. Moisture-resistant board is worth considering on the lower walls.
- **Ask your city about an attached garage.** The wall and ceiling between an attached garage and the house usually have their own drywall requirements. Your city's building department can tell you what applies before you hang anything.

Hairline cracks that show up in a heated house once the furnace runs are a different problem, covered in our article on [why ceilings crack along drywall seams in heating season](/blog/ceiling-cracks-drywall-seams-heating-season/).

## New construction and additions in winter

Builders across Metro Detroit, from Macomb Township and Shelby Township to Novi and Canton, keep drywall moving through the winter by getting the building closed in and the heat running before the finishers arrive. Windows and doors in, the roof dry, the furnace connected or temporary heat in place: that is the point where finishing can start. Our page on [new construction drywall](/services/new-construction-drywall/) covers how we sequence hanging, taping and finishing on new homes and additions, and our [residential drywall](/services/residential-drywall/) page covers smaller projects in occupied homes.

## What drives the cost

We do not price winter drywall work from a photo, because a few things change the job a lot:

- **The size of the space** and how many ceilings are involved.
- **Whether the space is heated,** or temporary heat has to be set up and kept running.
- **The finish level** you want before paint.
- **Access,** such as a detached garage, a second floor addition or an unfinished site.

Call (313) 236-4558 for a price on your job.

## Winter drywall in Metro Detroit

BH Drywall Metro Detroit hangs and finishes drywall through the winter in homes, garages and additions across Wayne, Oakland and Macomb counties, from Detroit and Dearborn to Livonia, Royal Oak, Troy and Warren.

To talk about a winter drywall project, call us at (313) 236-4558 or send the [contact form](/quote/) with a few photos of the space and whether it is heated. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "drywall-holes-detroit-rental-inspection",
    title: "Will Holes in Drywall Fail a Detroit Rental Inspection? What the 15-Point Checklist Says About Walls and Ceilings",
    metaTitle: "Will Drywall Holes Fail a Detroit Rental Inspection?",
    excerpt:
      "Detroit's 15-point rental inspection checks walls, floors and ceilings. Here is which drywall and plaster damage can hold up a Certificate of Compliance, what usually does not, and how to get walls ready before the inspector comes.",
    category: "Residential",
    readMinutes: 6,
    // Local noon on purpose, same as the other posts: a bare date prints a day early.
    date: "2026-10-22T12:00:00-04:00",
    heroImage: "/blog/drywall-hole-repair-vs-large-patch-hero.png",
    heroAlt: "Patched and repainted drywall in a Detroit rental hallway before inspection",
    secondaryImage: "/blog/drywall-hole-repair-vs-large-patch-secondary.png",
    secondaryAlt: "Drywall patch with backing board going into a damaged wall in a Metro Detroit rental",
    body: `
A small nail hole or a scuff will not fail a Detroit rental inspection. Real holes can. The city's checklist says walls and floors must be "free of major structural defects", and its own examples are holes, rotten materials, leaning or collapsing. A fist-size hole, a doorknob punched through the wall, a section of crumbling plaster or a ceiling that sags can all be written up. So can ceilings and walls with mold growth, and peeling paint.

The question is coming up now because the City of Detroit is pushing hard on rental compliance. On August 25, 2026 the city announced a plan to raise the share of rentals with a Certificate of Compliance from about 14% to 25% within a year, with a target of bringing about 9,000 one- and two-family rentals up to code by September 2027. Landlords who have not held a certificate in the past three years are being contacted and given 90 days to bring their properties up to code, and the city has opened an online tenant complaint page. The city's Landlord Academy and Resource Fair is set for November 17, 2026.

## What the 15-point checklist says about walls and ceilings

Detroit replaced its older, longer inspection list with a 15-point checklist. Four of the 15 points touch the walls and ceilings a drywall crew works on:

- **Point 1: walls and floors free of major structural defects,** such as holes, rotten materials, leaning or collapsing.
- **Point 3: no rain or snow getting in** through the roof, exterior walls, gutters or downspouts. An active leak usually shows up inside first, as a stain or soft spot on a ceiling.
- **Point 14: floors, walls and ceilings in sanitary condition,** with no evidence of a fungus-like substance (mold) or sewage.
- **Point 15: no deteriorated paint** or bare soil.

The full checklist and the steps to register a rental are on the city's rental page at detroitmi.gov/rental. Your inspector makes the call on your property, so treat this article as a guide to what to fix first, not as a ruling.

## Damage that is likely to be written up

- **Holes you can put a hand through,** from doorknobs, furniture, a move-out or a past repair that was never closed.
- **Crumbling or loose plaster,** common in older Detroit homes, where the plaster has let go of the lath and bulges or falls.
- **A sagging ceiling,** often drywall that took on water and pulled away from its fasteners.
- **Water-stained or soft drywall with mold on it,** especially in bathrooms, under windows and on basement walls.
- **Wide areas of peeling or flaking paint,** whatever is under it.

## Damage that usually is not a problem

- **Nail and anchor holes** from pictures and shelves.
- **Hairline cracks** at seams or corners with no movement or sag.
- **Scuffs, dings and small dents** that do not open the wall.

They are still worth fixing before a new tenant moves in, because walls that look cared for help the whole unit read as well kept.

## Fix the cause before the wall

A patch over an active problem fails twice: once at inspection, when the leak or mold comes back through, and again with the tenant. Before any drywall goes up:

- **Stop the water.** A roof, gutter or plumbing leak (points 3 and 9 on the checklist) has to be repaired first, then the wet drywall comes out and the framing dries.
- **Remove moldy drywall, do not paint over it.** Point 14 is about what is there, and paint does not change that. Cut out the affected board, let the cavity dry and replace it. Our [water damage drywall repair](/services/water-damage-drywall-repair/) page covers how that work is done.
- **Check the paint before anyone sands.** In a home built before 1978, peeling paint may contain lead. The city's own guidance for a property that fails on deteriorated paint points owners to a lead-safe certified professional for the paint work. Sort that out before walls are sanded or cut.

## How the repairs are usually done

- **Small and medium holes** are cut square and closed with a patch and backing, then taped, finished and primed. Our article on [drywall hole repair vs a large patch](/blog/drywall-hole-repair-vs-large-patch/) explains where a patch stops working and a section has to be replaced.
- **Failed plaster** is either secured and patched or cut back and replaced with drywall, depending on how much has let go.
- **Sagging or water-damaged ceilings** are cut out to sound framing and replaced with new board.
- **Texture is matched** so a repaired wall or ceiling does not stand out as a patch.

For holes, cracks and damaged sections in occupied homes and rentals, see our page on [drywall repair](/services/drywall-repair/).

## Timing before the inspection

Allow time for the work to dry. Joint compound and primer need a warm room to cure, and an empty rental with the heat turned down in November dries slowly. Turn the heat on in a vacant unit a couple of days before the repair, and keep it on until the paint is done. The heating system has to be working for the inspection anyway: point 5 asks that it can hold at least 68°F.

## What drives the cost

We do not price rental repairs from a description, because a few things change the job a lot:

- **How many rooms and openings** need work, and whether ceilings are involved.
- **The wall type,** drywall or old plaster on lath.
- **Whether water or mold is involved,** which adds removal and drying time.
- **Texture and finish** that have to match the rest of the unit.
- **Access,** such as an occupied unit or a multi-unit building.

Call (313) 236-4558 for a price on your job.

## Rental drywall repair in Detroit and Metro Detroit

BH Drywall Metro Detroit repairs drywall and plaster in rentals and owner-occupied homes across Wayne, Oakland and Macomb counties, from Detroit, Dearborn and Hamtramck to Livonia, Southfield, Royal Oak, Troy and Warren.

If an inspection is coming up or you received a list of repairs, call us at (313) 236-4558 or send the [contact form](/quote/) with photos of the damage and the year the building was built. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "is-drywall-dust-dangerous-older-detroit-homes",
    title: "Is Drywall Dust Dangerous? What Changes in an Older Detroit Home",
    metaTitle: "Is Drywall Dust Dangerous? Older Detroit Homes",
    excerpt:
      "Plain drywall dust is mostly an irritant, but sanding joint compound can put silica in the air, and in a Detroit home built before 1978 the paint and old compound on the wall can add lead or asbestos. Here is what to check before anyone sands or cuts.",
    category: "Safety",
    readMinutes: 6,
    // Local noon on purpose, same as the other posts: a bare date prints a day early.
    date: "2026-10-26T12:00:00-04:00",
    heroImage: "/blog/level-5-smooth-walls-michigan-homes-hero.png",
    heroAlt: "Clean living room with smooth finished walls after a drywall job in a Metro Detroit home",
    secondaryImage: "/blog/level-5-smooth-walls-michigan-homes-secondary.png",
    secondaryAlt: "Drywall finisher applying joint compound to new board in a Metro Detroit house",
    body: `
For most people, short exposure to dust from new drywall and modern joint compound is an irritant, not a poison. It makes your eyes sting, your throat scratchy and your nose run, and it settles on everything in the house. The real risks come from two other places: sanding joint compound for hours in a closed room, which can put fine silica dust in the air, and sanding or cutting walls in an older home, where the paint or the old compound on the wall can contain lead or asbestos. In Detroit, where most homes were built before 1978, that second risk is the one to check first.

The question comes up every fall. Windows close, the furnace comes on, and indoor projects start: a basement, a patched wall, a ceiling repair before the holidays. This week is also Lead Poisoning Prevention Week in Michigan. Governor Whitmer's proclamation of October 25, 2026 names lead dust and paint in homes among the hazards the state is working on, and reports that 4,933 of the 151,569 Michigan children under 6 tested between October 2024 and September 2025 had elevated blood lead levels.

## What is in drywall dust

- **Gypsum,** the core of the board. It is a mild irritant to the eyes, nose, throat and skin.
- **Joint compound,** the mud used on seams and patches. Depending on the product, it can contain limestone, mica, talc and, in some products, crystalline silica. NIOSH measured dust from sanding joint compound and found that some samples exceeded workplace limits and some contained respirable silica, which is linked to lung disease with long, repeated exposure.
- **Whatever is on the wall.** Paint, old texture and old compound come off with the sanding dust. In a new house that is just paint. In an older house it can be lead paint, or compound and texture made before asbestos was taken out of them.

## When drywall dust is a bigger problem

- **Long sanding sessions in a closed room,** with no dust control and no mask. This is the scenario the NIOSH work was about.
- **People with asthma or other lung conditions,** who can react to levels other people barely notice.
- **Young children, pregnant women and pets** in the house while walls are being sanded or cut, especially in a pre-1978 home where lead may be in the dust.
- **Heating season.** A forced-air furnace pulls dust into the return vents and spreads it to every room. Shut the system off or seal the returns in the work area while sanding.

## The Detroit factor: lead paint and old compound

Most of Detroit's housing, and a large share of the older neighborhoods in Dearborn, Hamtramck, Royal Oak, Ferndale and Highland Park, was built before 1978, the year lead paint was banned for homes. Many of these homes also have older plaster, patch compound and ceiling texture.

- **Lead.** Sanding, scraping or cutting through lead paint turns it into fine dust that settles on floors and window sills, where small children pick it up on their hands. Federal rules require contractors who disturb more than six square feet of painted surface inside a pre-1978 home to follow lead-safe work practices. If you are not sure, test the paint before anyone sands it. Lead test kits are sold at hardware stores, and a lead inspector can test it properly.
- **Asbestos.** Asbestos was banned from patching compounds in 1977, and older joint compound and textured or popcorn ceilings from before about 1980 can contain it. It looks no different from modern material. The only way to know is to have a sample tested by a lab before the material is sanded, scraped or torn out. This matters most for [popcorn ceiling removal](/services/popcorn-ceiling-removal/) in older homes, because scraping a ceiling puts a lot of material in the air at once.

If a test comes back positive, stop and use a contractor qualified for that material. Do not dry sand or scrape it yourself.

## How to keep drywall dust down

- **Close off the room.** Plastic sheeting over doorways, and tape over vents and returns in the work area.
- **Turn off the furnace or seal the returns** while sanding, so the dust does not travel through the ductwork.
- **Sand less.** Careful taping and thin coats leave less to sand. Wet sanding with a damp sponge makes far less airborne dust than sandpaper.
- **Use a sander connected to a HEPA vacuum** instead of sanding by hand into the open air.
- **Wear a real respirator,** an N95 or better, not a paper dust mask, plus eye protection.
- **Clean up with a HEPA vacuum and damp cloths.** Sweeping and a regular shop vacuum put the finest dust back into the air.
- **Keep kids and pets out** until the room is cleaned.

## When to call a pro

A small nail-hole patch with a damp sponge in a newer home is a reasonable DIY job. Bigger work in an older home is where it pays to have a crew that controls dust as part of the job: sanding whole rooms, cutting out water-damaged or failed sections, removing a textured ceiling, or any work in a home with small children. Whoever you hire, ask how they will close off the room, control dust while sanding and clean up at the end. For holes, cracks and damaged sections in lived-in homes, see our page on [drywall repair](/services/drywall-repair/).

## What drives the cost

We do not price dust-controlled work from a description, because a few things change the job a lot:

- **How much wall or ceiling** is being sanded, cut or replaced.
- **The age of the home,** and whether paint, compound or texture has to be tested first.
- **Whether the home is occupied,** which means more containment and daily clean-up.
- **Texture and finish** that have to match the rest of the room.

Call (313) 236-4558 for a price on your job.

## Drywall work with dust control in Metro Detroit

BH Drywall Metro Detroit repairs and finishes drywall and plaster across Wayne, Oakland and Macomb counties, from Detroit, Dearborn and Hamtramck to Livonia, Southfield, Royal Oak, Troy and Warren.

If you are planning a repair in an older home, call us at (313) 236-4558 or send the [contact form](/quote/) with photos of the wall or ceiling and the year the house was built. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "attached-garage-drywall-fire-separation-michigan",
    title: "What Drywall Do You Need Between an Attached Garage and the House in Michigan?",
    metaTitle: "Garage-to-House Drywall Rules in Michigan",
    excerpt:
      "The wall and ceiling between an attached garage and the house are a fire separation, not just a finish. Here is what the code Michigan builds on asks for, where garage jobs usually go wrong, and what to check before you finish a garage this winter.",
    category: "Safety",
    readMinutes: 6,
    // Local noon on purpose, same as the other posts: a bare date prints a day early.
    date: "2026-11-09T12:00:00-04:00",
    heroImage: "/blog/hire-drywall-contractor-michigan-checklist-hero.png",
    heroAlt: "Homeowner reviewing a drywall job scope with a contractor in a Metro Detroit home",
    secondaryImage: "/blog/hire-drywall-contractor-michigan-checklist-secondary.png",
    secondaryAlt: "Drywall crew with tools and floor protection at a Michigan job site",
    body: `
The wall between an attached garage and the house needs at least 1/2-inch gypsum board on the garage side. If there is a bedroom or any other living space above the garage, the garage ceiling needs 5/8-inch Type X board, the fire-resistant kind. Those are the minimums in the model residential code that Michigan's residential code is based on, and the point is simple: if a car, a gas can or a space heater catches fire in the garage, the drywall buys the family time to get out before the fire reaches the house.

Two things put this question in front of Metro Detroit homeowners right now. Winter is when people insulate and finish their garages, and search suggestions for how to drywall a garage started showing up in the last two weeks. And on October 7 a garage fire on Joy Road in Westland spread into the home, according to ClickOnDetroit. A garage separation that is complete and sealed is exactly what is meant to slow that down.

## What the code asks for

The details depend on how the garage is built. Under the model code Michigan builds on:

- **Wall between the garage and the house:** at least 1/2-inch gypsum board on the garage side, from the floor to the underside of the roof deck or the ceiling above.
- **Garage ceiling with no living space above:** at least 1/2-inch gypsum board on the garage side where the attic connects to the house.
- **Garage ceiling with a bedroom, bonus room or any living space above:** at least 5/8-inch Type X gypsum board.
- **Walls and beams holding up that floor above:** at least 1/2-inch gypsum board, so the floor does not fall into the garage before the ceiling has done its job.
- **Detached garage within 3 feet of the house:** at least 1/2-inch gypsum board on the inside of the walls that face the house.

Your city's building department has the final word on what applies to your house and whether the work needs a permit. In Detroit that is BSEED; in the suburbs it is the building department at city hall. Ask before the board goes up, not after an inspector asks you to open a wall.

## Where garage jobs usually go wrong

The board itself is rarely the problem. The holes in it are.

- **Attic access in the garage ceiling.** A plain plywood hatch or an unrated pull-down ladder leaves an open path into the attic over the house. The hatch has to give the same protection as the ceiling around it.
- **New outlets, lights and openers.** Every box cut into the separation wall or ceiling is a gap. Use boxes that fit tightly and seal around them.
- **Pipes, wires and vents passing through.** Gaps around anything that passes through the wall or ceiling need to be filled with an approved fire-stopping material, not spray foam from the hardware store.
- **Ducts.** Ductwork in the garage that passes into the house needs to be steel, and there should be no supply or return opening into the garage itself. Carbon monoxide from a running car has to stay in the garage.
- **The door into the house.** It should be a solid wood or solid-core door, a steel door, or a door rated for fire. A hollow-core interior door does not belong there, even if the drywall around it is perfect.
- **Seams and fasteners.** Most inspectors expect the joints taped and the board fastened the way the manufacturer says. Untaped joints on a separation wall are an easy failure.
- **Old garages.** In many older Detroit, Dearborn and Royal Oak homes, the attached garage was added later, and the house-side wall may be old paneling, plaster or bare studs. That is worth checking before you insulate and close it up.

## Finishing a garage in winter

Most garage drywall work in Metro Detroit happens in the cold months, when people want a usable space. Plan for the conditions:

- **Heat the garage before taping.** Joint compound needs the room above about 50 degrees before, during and after it is applied. Our guide to [drywall in cold weather](/blog/drywall-in-cold-weather-michigan/) covers the temperatures and what to do with mud that froze.
- **Think about moisture.** Snow and road salt come in on the cars all winter. Moisture-resistant board on the lower part of the walls is worth considering.
- **Insulation goes in first.** Once the separation wall or ceiling is closed, it is closed. Check the insulation and any wiring before the board goes up.

## What drives the cost

We do not price garage drywall from a description, because a few things change the job a lot:

- **Wall only, or wall and ceiling,** and whether there is living space above that calls for 5/8-inch Type X board.
- **Ceiling height and access,** and how much of the old surface has to come off first.
- **Penetrations,** such as attic hatches, ducts, pipes and new electrical boxes that have to be sealed.
- **The finish,** from fire-taped only to a smooth, painted wall.

Call (313) 236-4558 for a price on your job.

## Garage drywall in Metro Detroit

BH Drywall Metro Detroit hangs and finishes [residential drywall](/services/residential-drywall/), including garage-to-house separation walls and ceilings, across Wayne, Oakland and Macomb counties, from Detroit and Dearborn to Westland, Livonia, Southfield, Royal Oak, Troy and Warren.

If you are planning to finish a garage this winter, call us at (313) 236-4558 or send the [contact form](/quote/) with photos of the garage and whether there is a room above it. We are open Sunday through Thursday from 9:00 AM to 5:00 PM and Friday from 9:00 AM to 12:00 PM, and closed on Saturdays.
`,
  },
  {
    slug: "drop-ceiling-vs-drywall-ceiling-offices",
    title: "Drop Ceiling vs Drywall Ceiling for Offices in Metro Detroit",
    metaTitle: "Drop Ceiling vs Drywall Ceiling for Offices",
    excerpt:
      "Offices in Metro Detroit use both lids. Here is when a drop ceiling belongs over the workstations and when a gypsum ceiling belongs in the lobby.",
    category: "Commercial",
    readMinutes: 8,
    date: "2026-12-09T12:00:00-05:00",
    heroImage: "/photos/gen--ceiling-grid.png",
    heroAlt: "Suspended acoustical ceiling grid in a commercial office",
    secondaryImage: "/photos/gen-v2--drywall-lift-hang.png",
    secondaryAlt: "Drywall lift raising a gypsum sheet for a hard-lid ceiling",
    body: `
An office in Metro Detroit almost never wants one ceiling for the whole suite. The lobby wants a painted plane. The workstation floor wants a lid you can open when the network vendor shows up. The conference room wants to be quiet. Those are three different assemblies, and calling all of them "the ceiling" is how a tenant improvement gets priced as grid and then fails the lobby walkthrough.

BH Drywall Metro Detroit installs both. This note is the comparison. The install sequence is [drop ceiling installation](/services/drop-ceiling-installation/). The hard lid, the soffit, and the bulkhead are [commercial drywall ceilings](/services/commercial-drywall-ceilings/). The full commercial scope, including tile, ratings, and phasing, is [commercial ceiling installation](/services/commercial-ceilings/).

## What you are actually choosing

A drop ceiling is a metal grid hung below the deck, closed with acoustical ceiling tile. Lift a tile and the plenum is there: VAV boxes, cable, junction boxes, sprinkler pipe. A drywall ceiling is gypsum hung and taped into a continuous surface. Getting into it later means an access panel or a cut.

Neither one is the upgraded version of the other. A grid is the right tool when access is the point. Gypsum is the right tool when the room should not show a module. Houses confuse this further because a basement drop ceiling is about pipes and headroom. An office drop ceiling is about a leased floor that will be re-cabled. Our note on [drywall or a drop ceiling in a basement](/blog/basement-ceiling-drywall-or-drop-ceiling-pipes-ducts/) is the residential version. Do not use it to spec a Troy or Southfield suite.

## Where the drop ceiling wins in an office

- **Open and private offices that will change.** Furniture plans move. Cable gets added. A tile comes out in a minute. A gypsum lid becomes a patch.
- **Floors with a real plenum.** If the mechanical drawings show devices serviced from below across the room, grid is the honest lid.
- **A match to the rest of the building.** Multi-tenant floors in Southfield, Troy, and Novi already have a module and a tee face. A new suite that invents a different grid has to meet the corridor somewhere. Matching the building is usually cheaper and cleaner than a custom module that dies at the door.
- **Sound you can specify with a panel.** NRC for an open office that echoes. CAC for a private office that should not leak speech into the next room through the plenum. You pick the tile. You do not get both for free from "the white one."

The grid loses when there is not enough depth to tip a tile out, when the design is a hard lobby, and when someone hopes a grid will act as a fire separation it was not listed for.

## Where the drywall ceiling wins

- **Lobbies, reception, and any room with a tall glass line.** Joints in a Level 4 lid show under raking light. That is an argument for Level 5, not an argument for hiding the room behind fissured tile if the architecture wants a plane.
- **Dining rooms and client-facing feature space** inside an office building, where a grid reads as back-of-house.
- **A fascia or a cloud against an exposed deck.** The center of the room stays open. The edge is a framed gypsum line. An acoustic cloud, the manufactured panel kind, is a third product and is not the same as a taped gypsum island.
- **A shallow deck** where a grid would sit on the duct and the first stained tile could not come down.

Drywall loses when the IT closet, the VAV, and the junction boxes all need to be reached from the room below and nobody drew access panels. We will say so before we hang a lid you have to cut open in six months.

## The line between them

The useful office is both, with the change of material at a bulkhead or a door, not in the middle of a corridor. The bulkhead is framed, finished to the lobby's level, and gives the grid a straight molding to land on. Cut tiles are planned so the border is a real tile width, not a sliver. Lights and diffusers are located in the module before the mains go up.

Doing the gypsum first or the grid first depends on the other trades. We do not close either ceiling over rough-in that still needs an inspection. On an occupied floor the noisy part — hanger drilling and any demolition — is scheduled outside public hours when the scope says so. Finish coats on a gypsum lid need drying time. July humidity in Michigan is not a suggestion. The schedule has to include it.

## How the cost compares, without a fake number

This site does not publish prices, and a comparison is not a quote. For the same square footage, a grid is usually the shorter calendar: hangers, tees, tile, and devices can close in fewer trips than board, tape, dry time, and sanding. A gypsum lid of that same area takes longer, and a Level 5 skim under glass takes longer than a Level 4 lid in a back room. The bulkhead that joins them is framing plus finish, and it is easy to leave out of a "just the ceiling" number.

What moves either number: height and whether a lift fits, after-hours access, the tile or the finish level, a rated assembly, and how much furniture has to be protected. One suite is often a few working days after material arrives. A full floor, phased while people are in it, is often measured in weeks. Call (313) 236-4558 and we will walk the lobby and the workstation floor as two ceilings. Office hours are Sunday through Thursday, 9am to 5pm, and Friday until noon.

The longer factor list is the [commercial ceiling installation cost guide](/blog/commercial-ceiling-installation-cost-guide-metro-detroit/). If the question is only "can we swap the stained tile," that is [ACT tile replacement versus a full re-grid](/blog/act-tile-replacement-vs-full-regrid/), not this comparison.
`,
  },
  {
    slug: "commercial-ceiling-installation-cost-guide-metro-detroit",
    title: "Commercial Ceiling Installation Cost Guide for Metro Detroit",
    metaTitle: "Commercial Ceiling Installation Cost Guide Metro Detroit",
    excerpt:
      "What changes the cost of a commercial ceiling in Metro Detroit: tile versus re-grid versus a gypsum lid, height, occupancy, and ratings. Ranges, not a quote.",
    category: "Commercial",
    readMinutes: 8,
    date: "2026-12-09T12:00:00-05:00",
    heroImage: "/photos/service-hero-safes.png",
    heroAlt: "Commercial suspended ceiling before the tile is closed in",
    secondaryImage: "/blog/commercial-tenant-drywall-detroit-hero.png",
    secondaryAlt: "Commercial interior framed during a Metro Detroit tenant build-out",
    body: `
People ask what commercial ceiling installation costs in Metro Detroit before they know whether they need six tiles or a new grid. Those are not the same job, and this site does not publish a price list or turn a photo into a bid. This guide is the list of things that move the number, and the way the scopes usually compare, so the walkthrough starts from the right scope. It is not a quote. Call (313) 236-4558 for a number on your rooms.

The service page is [commercial ceiling installation](/services/commercial-ceilings/). The office comparison between the two lids is [drop ceiling versus a drywall ceiling](/blog/drop-ceiling-vs-drywall-ceiling-offices/).

## The four scopes, from smaller to larger

**Tile replacement.** The grid is level, rust-free, and the right module. Panels are stained, sagging, or punctured. Once the edge, the tee face, and the pattern are identified, this is the small end of commercial ceiling work. It is often a short visit, scheduled around the people in the room. It gets larger if the pattern is discontinued, if the lid is a rated assembly that needs the right panel and hold-down clips, or if a high lobby needs a lift after hours. Details are on [acoustical ceiling tile replacement](/services/acoustical-ceiling-tile-replacement/).

**Partial grid repair.** A rusted corner, a few mains cut around a duct, a bay that sags. New tile will not flatten bad metal. The repair is local [suspended ceiling grid](/services/suspended-ceiling-grid/) work, and the new tees have to match the face and the duty of the ceiling that stays. A single suite is commonly measured in days after material is on site, because the new metal still has to be leveled to the old.

**Full re-grid.** The suspension comes down, hangers go back to structure, and every light and diffuser is coordinated into the module. This is several times the work of replacing tile. One office suite is often a few working days of crew time after the material arrives. A floor, a school wing, or a multi-tenant corridor is often measured in weeks. Doing it while the building stays open stretches the calendar even when the labor hours are similar, because the work is broken into rooms and nights. That install is [drop ceiling installation](/services/drop-ceiling-installation/).

**Commercial drywall ceiling.** Board, tape, drying, and sanding do not fit in one shift. For the same square footage this is the longer calendar, and a Level 5 skim under a glass wall is longer than a Level 4 lid in a back room. Soffits and bulkheads add framing before any board goes up. See [commercial drywall ceilings](/services/commercial-drywall-ceilings/).

A lobby in gypsum plus a workstation floor in grid is two of these scopes sharing one mobilization. Price them separately in your head even if they are one contract. The bulkhead between them is not free.

## What moves the number inside a scope

- **Height and the lift.** A one-story flex suite in Livonia is not a downtown Detroit tower. Freight elevators, docks, and whether the lift fits the corridor change both labor and the calendar.
- **Occupancy.** Empty suite versus a clinic that stays open. Protection, daily cleanup, and after-hours hanger work are real line items. They are not a surprise at the end if they are in the scope.
- **The spec, not the color.** Lay-in versus tegular, 15/16 versus 9/16, standard mineral fiber versus a high-CAC or washable panel, Level 4 versus Level 5. A look-alike carton is not the spec.
- **Ratings and bracing.** A fire-rated assembly means the grid, the tile, the clips, and the fixture protection that listing names. Southeast Michigan is low-seismic, but the drawing may still call for hanger spacing and posts at lights. We install the sheet. We do not invent a rating, and we do not skip a post the detail shows.
- **The plenum.** Duct hard against the elevation, hangers that were tied to pipe, cable tray in the way. A congested deck is slower than an empty one, and sometimes it means the elevation on the drawing does not work.
- **Whether the deck is already clear.** Demolition of an old grid, bagging tile, and testing a panel if its age raises an asbestos question all happen before the new ceiling starts.
- **Building rules.** Mall and outlet centers in Novi and Auburn Hills, and Class-A buildings in Troy, tell you when a lift is allowed. That window can matter more than the square footage.

## What we will not do with a cost question

We will not give you a per-foot number on the phone and let it become the bid. Square footage without height, occupancy, and the tile or gypsum spec is not a scope. We will not match a discontinued tile and call it the original. We will not price a re-grid as a tile swap because the photo only showed the stain.

Bring the drawing if you have one, or a photo of the ceiling looking down the corridor plus a photo of an open tile showing the tee and, if you can get it safely, the backstamp. We walk the rest. The scope that comes back names the rooms, the module or the finish level, what is being replaced, and the hours. That is the document to compare, not a unit rate with the access left out.

Armstrong, USG, and CertainTeed are the lines we are usually matching or installing. The brand is not the price. The edge, the duty, and whether the whole room has to change so a new carton does not polka-dot an old field — those are the price.

## Timeline alongside the cost

Material lead time sits in front of crew time. A stock lay-in panel is not the same wait as a tegular panel with a specific CAC. Say so in the schedule. After the material is in the building, use the ranges above: a short visit, a few days, or weeks, depending on the scope and whether the floor stays occupied. A gypsum lid adds drying between coats. Do not let a painter's start date erase that.

Office hours are Sunday through Thursday, 9am to 5pm, and Friday 9am to noon. Saturday the office is closed. After-hours crew time is something we schedule in the scope. It is not a standing overnight dispatch. City pages for the corridors we ceiling most often are linked from [commercial ceiling installation](/services/commercial-ceilings/), including Detroit, Troy, Southfield, Warren, and Novi.
`,
  },
  {
    slug: "act-tile-replacement-vs-full-regrid",
    title: "ACT Tile Replacement vs a Full Re-Grid",
    metaTitle: "ACT Tile Replacement vs Full Re-Grid",
    excerpt:
      "Stained acoustical tile does not always mean a new ceiling. Here is how to tell a tile replacement from a suspended-grid rebuild in a Metro Detroit suite.",
    category: "Commercial",
    readMinutes: 7,
    date: "2026-12-09T12:00:00-05:00",
    heroImage: "/blog/commercial-tenant-drywall-detroit-secondary.png",
    heroAlt: "Finished commercial interior with a closed ceiling ready for paint and fixtures",
    secondaryImage: "/photos/gen--ceiling-grid.png",
    secondaryAlt: "Acoustical ceiling tile set in a suspended grid",
    body: `
A property manager sees brown rings and asks for new ceiling tile. Sometimes that is the whole job. Sometimes the rings are the only thing that photographed, and the grid above them is rusted, cut apart, or hung from a duct. Replacing the acoustical ceiling tile, ACT, on a bad grid gives you new stains' neighbors sitting on a wave. This is how we separate the two scopes in Metro Detroit. It is not a price. The factor list is the [commercial ceiling installation cost guide](/blog/commercial-ceiling-installation-cost-guide-metro-detroit/).

## Replace the tile when the metal is still a ceiling

Tile replacement is the right scope when all of these are true:

- The mains are straight when you look down the corridor.
- Hangers are on the structure, not tied to duct or all-thread that belongs to a pipe.
- The wall angle is intact, not rusted through along a leak.
- Tees were not notched around a renovation and left without support.
- The module is staying. You are not changing 2×4 to 2×2, or 15/16 to 9/16, to take a new light.
- The panel can be matched, or you are willing to re-tile the whole view in one carton so a new white square is not a polka dot.

The match is the module, the edge, and the tee. Lay-in sits on the grid. Tegular steps past it, and the reveal has to fit that tee face. "2×2 white" is how the wrong carton gets ordered. Armstrong, USG, and CertainTeed make most of what is already up. If the pattern is discontinued we say so before install. The choices are a closest panel you accept in writing, or a full-room re-tile. We do not call a near-match the original.

A light mark on a washable face can sometimes be cleaned. A water ring, a sag, or a tile that has gone soft gets replaced, and the leak or the sweating pipe gets fixed first. Painting tile is not a repair. On a fire-rated lid, the replacement panel and the hold-down clips have to belong to that assembly. A standard office tile in a rated corridor is not a savings. The procedure is written up on [acoustical ceiling tile replacement](/services/acoustical-ceiling-tile-replacement/).

There is no magic count of bad tiles. Thirty matched panels in a sound grid are still a tile job. Four panels in a hinged main are not.

## Re-grid when the suspension is the problem

A full or partial re-grid is the scope when the metal cannot hold a flat tile:

- The ceiling waves or a bay sags next to a duct that was added later.
- Wires were removed to make room for that duct and never replaced.
- Mains are spliced with a lap that hinges.
- The perimeter angle is gone to rust.
- The module has to change.
- So many discontinued patterns already share the room that another near-miss makes it worse.

New hangers go to the deck. New mains are leveled to a datum, not to the memory of the old ceiling. Borders get re-centered. Devices go back into the module instead of overlapping a tee. If only part of the floor is bad, we stop the new grid at a bulkhead, a door, or a corridor line so two modules do not collide in open view. That metal work is [suspended ceiling grid](/services/suspended-ceiling-grid/). A ground-up version of the same assembly is [drop ceiling installation](/services/drop-ceiling-installation/).

Taking the old grid down is dusty. On an occupied floor we bag it, keep the corridor walkable, and put the loud part outside public hours when the scope says so. If the tile's age raises an asbestos question, it gets tested before it is broken up. We do not decide that by the color of the fissure.

## A gypsum lid is a third answer

Sometimes the right move is neither. A lobby or a dining room that should not show a grid wants a [commercial drywall ceiling](/services/commercial-drywall-ceilings/), with access panels where something still has to be reached. Re-tiling that room because tile is what the rest of the floor uses will not satisfy the drawing. Say which rooms are which before anyone orders a truck of ACT.

## What to send before the walkthrough

A photo down the corridor shows wave and rust better than a close-up of one stain. A photo up through an open tile shows the tee face and the hanger. The backstamp on a panel, if you can lift one safely, saves a wrong order. We still walk anything that might be a re-grid. We do not price a match from "the ceiling is white."

Call (313) 236-4558. Sunday through Thursday, 9am to 5pm. Friday until noon. The overview of both scopes, plus clouds, ratings, and the city pages, is [commercial ceiling installation](/services/commercial-ceilings/).
`,
  },
];

export function findPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
