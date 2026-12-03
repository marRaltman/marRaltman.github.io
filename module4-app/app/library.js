/* Artistic Intelligence starter library.
   tier 1 = default difficulty. tier 2 tasks unlock only after the user says yes to a level-up check-in.
   source: "starter" ships with the app; "shared" stands in for tasks other users chose to share (sample data). */
window.AI_LIBRARY = [
  // Sketch (~5 minutes)
  { id: "s1", title: "Draw your coffee mug with your other hand", level: "sketch", craft: "Drawing", mins: 5, tier: 1,
    supplies: ["pencil or pen", "paper"], steps: ["Set your mug in front of you.", "Switch to your non-dominant hand.", "Draw it in one go without erasing."] },
  { id: "s2", title: "Complete a 100-word writing prompt", level: "sketch", craft: "Writing", mins: 5, tier: 1,
    supplies: ["pen and paper, or a computer, tablet, or phone"], steps: ["Find a writing prompt or brainstorm one.", "Write."] },
  { id: "s3", title: "Sew a button you've been ignoring", level: "sketch", craft: "Sewing", mins: 5, tier: 1,
    supplies: ["needle", "thread", "button"], steps: ["Thread the needle and knot it.", "Sew through each hole 4–5 times.", "Wrap the shank and tie off."] },
  { id: "s4", title: "Paint a 2-inch color swatch of the sky right now", level: "sketch", craft: "Painting", mins: 5, tier: 1,
    supplies: ["paint", "brush", "scrap paper"], steps: ["Look out the window.", "Mix the closest color you can.", "Paint a small square and write the time next to it."] },
  { id: "s5", title: "Fold a paper crane from a receipt", level: "sketch", craft: "Paper", mins: 5, tier: 1,
    supplies: ["receipt or scrap paper", "scissors"], steps: ["Trim the paper into a square.", "Fold a crane (or any shape you remember)."] },
  { id: "s6", title: "Crochet one granny square round", level: "sketch", craft: "Crochet", mins: 5, tier: 1,
    supplies: ["yarn", "crochet hook"], steps: ["Make a magic ring.", "Work one round of three-double-crochet clusters.", "Pull tight and leave it on your desk as a reminder."] },
  { id: "s7", title: "Draw your phone case in 5 minutes, no erasing, shading only", level: "sketch", craft: "Drawing", mins: 5, tier: 2,
    supplies: ["pencil", "paper"], steps: ["Skip the outline.", "Build the shape only with light and dark shading."] },
  { id: "s8", title: "Embroider your initial in backstitch", level: "sketch", craft: "Sewing", mins: 5, tier: 2,
    supplies: ["embroidery floss", "needle", "fabric scrap"], steps: ["Lightly draw the letter.", "Backstitch along the line in small, even stitches."] },

  // Study (~30 minutes)
  { id: "t1", title: "Make a bookmark from a page of an old magazine", level: "study", craft: "Paper", mins: 30, tier: 1,
    supplies: ["old magazine", "scissors", "glue stick", "cardstock"], steps: ["Pick a page with a color you like.", "Cut a 2 x 7 inch strip of cardstock.", "Glue the page over it and trim the edges.", "Punch a hole and add a scrap of yarn."] },
  { id: "t2", title: "Paint three versions of the same apple", level: "study", craft: "Painting", mins: 30, tier: 1,
    supplies: ["paint", "brush", "paper", "an apple"], steps: ["Paint it in only two colors.", "Paint it in its real colors.", "Paint it in colors that are completely wrong."] },
  { id: "t3", title: "Turn a T-shirt into a tote bag", level: "study", craft: "Upcycling", mins: 30, tier: 1,
    supplies: ["old T-shirt", "scissors", "marker"], steps: ["Cut off the sleeves and widen the neck.", "Cut 3-inch fringe along the bottom.", "Tie the fringe pairs together, then tie them to their neighbors."] },
  { id: "t4", title: "Sand and oil a wooden spoon", level: "study", craft: "Woodworking", mins: 30, tier: 1,
    supplies: ["wooden spoon", "sandpaper", "mineral oil", "rag"], steps: ["Sand with the grain until smooth.", "Wipe off the dust.", "Rub in oil and let it soak in for 15 minutes (waiting time)."] },
  { id: "t5", title: "Write a positive headcanon about your least favorite fictional character", level: "study", craft: "Writing", mins: 30, tier: 1,
    supplies: ["pen and paper, or a computer, tablet, or phone"], steps: ["Imagine the character doing something you find funny or endearing.", "Write."] },
  { id: "t6", title: "Draw one room in two-point perspective", level: "study", craft: "Drawing", mins: 30, tier: 2,
    supplies: ["pencil", "ruler", "paper"], steps: ["Draw a horizon line and two vanishing points.", "Block in the walls and one piece of furniture.", "Add shading for one light source."] },
  { id: "t7", title: "Sew a lined drawstring pouch", level: "study", craft: "Sewing", mins: 30, tier: 2,
    supplies: ["two fabric scraps", "cord", "thread", "needle or sewing machine"], steps: ["Cut outer and lining pieces.", "Sew each into a pouch, leaving a gap.", "Join them, turn, and stitch a channel for the cord."] },

  // Masterpiece (a weekend or longer)
  { id: "m1", title: "Turn a thrifted frame into a mirror with a mosaic border", level: "masterpiece", craft: "Upcycling", mins: 600, tier: 1,
    supplies: ["thrifted frame", "mirror cut to size", "tile or broken dish pieces", "tile adhesive", "grout", "sponge"], steps: ["Clean and sand the frame.", "Glue the mirror in.", "Lay out and glue the mosaic pieces.", "Let the adhesive dry 24 hours (waiting time).", "Grout, wipe, and let it cure overnight (waiting time)."] },
  { id: "m2", title: "Repaint a thrifted chair", level: "masterpiece", craft: "Painting", mins: 480, tier: 1,
    supplies: ["thrifted chair", "sandpaper", "primer", "paint", "brush", "clear coat"], steps: ["Sand and wipe it down.", "Prime and let it dry 4 hours (waiting time).", "Two coats of paint, 4 hours between (waiting time).", "Clear coat and let it cure for 24 hours (waiting time)."] },
  { id: "m3", title: "Make a patchwork pillow cover from old shirts", level: "masterpiece", craft: "Sewing", mins: 360, tier: 1,
    supplies: ["3–4 old shirts", "pillow insert", "thread", "sewing machine", "rotary cutter or scissors"], steps: ["Cut 5-inch squares.", "Sew them into rows, then join the rows.", "Make an envelope back.", "Sew the front and back together and turn."] },
  { id: "m4", title: "Build a small birdhouse from scrap wood", level: "masterpiece", craft: "Woodworking", mins: 480, tier: 1,
    supplies: ["scrap boards", "saw", "nails or screws", "drill", "outdoor paint"], steps: ["Cut the front, back, sides, roof, and floor.", "Drill the entrance hole.", "Assemble with nails or screws.", "Paint and let it dry overnight (waiting time)."] },
  { id: "m5", title: "Draft and sew a skirt from your own measurements", level: "masterpiece", craft: "Sewing", mins: 900, tier: 2,
    supplies: ["fabric", "pattern paper", "zipper", "thread", "sewing machine"], steps: ["Measure and draft a basic pattern.", "Make a test version from scrap fabric.", "Adjust the fit.", "Cut and sew the real skirt with a zipper."] },

  // Shared by other users (sample entries to show the shared library)
  { id: "u1", title: "Paint a postcard of your street", level: "study", craft: "Painting", mins: 40, tier: 1, source: "shared",
    supplies: ["watercolor postcard", "watercolors", "brush"], steps: ["Sketch the street lightly in pencil.", "Paint the sky first.", "Add buildings, then the small details."] },
  { id: "u2", title: "Sew a necktie corset top", level: "masterpiece", craft: "Upcycling", mins: 600, tier: 1, source: "shared",
    supplies: ["thrifted neckties", "needle", "thread", "sewing machine", "corset sewing pattern"], steps: ["Arrange the ties in the pattern you want.", "Sew.", "Adjust for fit and accuracy several times."] },
  { id: "u3", title: "Doodle a tiny comic of your morning", level: "sketch", craft: "Drawing", mins: 5, tier: 1, source: "shared",
    supplies: ["pen", "sticky note"], steps: ["Draw three boxes.", "One moment from your morning in each."] }
];

window.AI_CRAFTS = ["Drawing", "Painting", "Sewing", "Crochet", "Writing", "Woodworking", "Paper", "Resin", "Upcycling"];

/* Sample social post the import screen can load to demo the feature.
   Based on RAD Builds' "Making a LIGHT UP Riptide a.k.a. Percy Jackson's Sword out of Cardboard (DIY)":
   https://www.youtube.com/watch?v=EgYWQwmSV0o  (materials from the video description; steps summarized from the video). */
window.AI_SAMPLE_POST = `Light-up cardboard Riptide, Percy Jackson's sword ⚡ glows like celestial bronze!!
Tutorial + pattern by @radbuilds3000
#percyjackson #percy #heroesofolympus

What you'll need:
- poster board
- 2mm and 10mm craft foam
- wire coat hanger
- thin cord
- 1in PVC pipe
- 7/8in PVC pipe
- 2 Lego pieces
- painters' tape
- Scotch tape
- liquid super glue
- flex spackling
- silver spray paint
- bronze spray paint
- thin flashlight
- scissors
- exacto knife
- pliers and wire cutters
- Dremel with sanding and cutting bits
- 120 grit sandpaper

Steps:
1. Print the pattern, tape the pages together, and cut each piece from its material
2. Cut the PVC pipes to length with the Dremel
3. Glue the flashlight into the pipes and layer the hilt pieces around them, with the Legos as the button
4. Score and fold the poster board blade pieces and glue them together
5. Smear super glue down the middle of the blade so light shows through, then spray the insides silver
6. Glue the blade halves together around a straightened coat hanger, tape them until the glue is dry, and sand the edges
7. Fill the gaps between the hilt and blade with flex spackling, let it dry, and sand smooth
8. Tape off the flashlight, spray a thin coat of bronze, and add a AAA battery`;
