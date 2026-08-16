/* ============================================================
   CASE 01 — THE LOCKED HOUR
   Difficulty: EASY · target 45–60 min
   Hidden solution (authored before the evidence):
     Priya Anand sedated Daniel Okafor with zolpidem in whisky,
     staged a hanging, and left through the freshly painted
     bathroom window onto the fire escape, leaving the door
     chained from inside. Her alibi is a scheduled file upload.
   ============================================================ */
(function (T) {
  'use strict';

  T.cases.case1 = {
    id: 'case1', number: 1, fileRef: 'HRG-4B-1103',
    title: 'The Locked Hour',
    difficulty: 'EASY', estTime: '45–60 min', parMinutes: 55,
    location: 'Harrowgate Court, Flat 4B',
    locationFull: 'HARROWGATE COURT · FLAT 4B · EASTBROOK',
    date: '3 November',
    teaser: 'The door was chained from the inside. So was the story.',
    blurb: 'A freelance audio engineer is found hanging in a flat locked from within. ' +
      'Everyone agrees it is a suicide, including the note. Four people had reason to be in that building; ' +
      'three of them are lying about something, and only one of those lies is about a killing.',

    victim: {
      name: 'Daniel Okafor', age: 34, portrait: 'daniel-okafor',
      occupation: 'Freelance audio engineer; co-owner, Fourth Wall Audio',
      found: '4 Nov, 08:05 — Flat 4B, suspended from a ceiling joist hook',
      cause: 'Ligature asphyxia (pending)',
      tod: 'Between 21:00 and 23:00 on 3 Nov',
      pronounced: '4 Nov, 08:31 by Dr. K. Marchetti',
      kin: 'Adaeze Okafor (sister), Bristol'
    },

    brief: 'Daniel Okafor lived and worked in a converted one-bedroom on the fourth floor of Harrowgate Court. ' +
      'At 08:05 on 4 November the building manager forced the door after Okafor missed a client call and would not answer. ' +
      'The security chain was engaged from the inside and had to be cut. Okafor was suspended from a steel joist hook ' +
      'above his mixing position by a length of speaker cable. A typed note lay on the desk. There were no signs of ' +
      'forced entry, no disorder, and no defensive injury. The coroner has provisionally allowed a finding of suicide. ' +
      'Division 9 has forty-eight hours to disagree.',

    initialFindings: [
      'Security chain engaged from within; door frame undamaged until entry was forced.',
      'One typed note on the desk, unsigned, printed on standard 80gsm paper.',
      'Two whisky tumblers in the sink area. One washed, one not.',
      'Deceased\'s laptop is absent from the flat. Its dock and cables remain.',
      'Bathroom window closed but not latched. The frame was repainted four days earlier.',
      'Building CCTV covering the stairwell has not recorded for eleven days.'
    ],

    deskNote: 'From the desk sergeant: *"Coroner wants it filed by Thursday. Landlord\'s already re-letting. ' +
      'If you\'re going to make a nuisance of yourself, make it quick and make it stick."*',

    intro: [
      { slug: 'CASE 01 · HARROWGATE COURT', h: 'The Locked Hour', p: 'Fourth floor. November. A flat that smells of solder, coffee and fresh paint from the corridor.' },
      {
        p: 'At 08:05 on the fourth of November, Victor Lund put his shoulder through his own door frame because a tenant would not answer a welfare call. ' +
          'The chain held until he cut it. Behind it, Daniel Okafor was hanging from a joist hook he had installed himself, two years ago, to carry a microphone boom.'
      },
      { quote: 'There is no such thing as a locked room. There is only a room you have not finished looking at.' },
      {
        slug: 'THE DECEASED', facts: [
          ['NAME', 'Daniel Okafor, 34'],
          ['OCCUPATION', 'Freelance audio engineer. Co-owner of Fourth Wall Audio with Priya Anand.'],
          ['FOUND', '4 November, 08:05, by the building manager'],
          ['APPARENT CAUSE', 'Ligature asphyxia — self-inflicted'],
          ['WINDOW OF DEATH', 'Between 21:00 and 23:00, 3 November'],
          ['SCENE', 'Flat 4B. Door chained from inside. No forced entry. No struggle.']
        ]
      },
      {
        slug: 'INITIAL FINDINGS', list: [
          'A typed note, unsigned, on the desk beside the mixing console.',
          'Two whisky tumblers. One of them has been washed.',
          'His laptop is gone. Everything it plugged into is still there.',
          'The bathroom window is shut but not latched. Its frame was painted on 30 October.',
          'Stairwell CCTV has been dead for eleven days. The manager says it is on order.'
        ]
      },
      { slug: 'PERSONS OF INTEREST', h: 'Four people with a reason to be in that building', people: true },
      {
        p: 'You have the flat, the common parts, and — if you can justify it — the studio he ran across town. ' +
          'Nobody has confessed to anything. Two of them have already lied to a uniformed officer, which is not the same as murder.',
        quote: 'Begin where the building disagrees with itself.'
      }
    ],

    /* ================= SUSPECTS ================= */
    suspects: [
      {
        id: 'priya', name: 'Priya Anand', age: 29, portrait: 'priya-anand-9',
        occupation: 'Co-owner & mixing engineer, Fourth Wall Audio',
        relation: 'Business partner of eleven years standing; they met at college.',
        background: 'Grew up in Leicester, moved for the course, never left. She does the client work and the invoicing; ' +
          'Daniel did the engineering and the arguing. Fourth Wall has one studio, one server and forty-one active clients. ' +
          'Colleagues describe her as the calm one.',
        personality: 'Composed, precise, answers the question you asked and nothing beyond it.',
        alibi: 'At Fourth Wall Audio from 19:30 running a remote mix session for the Hollis project; delivered the mix at 21:02.',
        alibiSupport: 'Studio delivery server log shows a file delivered to the client at 21:02.',
        motive: 'None declared. States the partnership was "unremarkable".',
        movements: 'Claims she did not leave the studio between 19:30 and 23:00.',
        printCode: 'AF-11', dna: 'Elimination sample provided voluntarily',
        baseMood: 'COOPERATIVE',
        interviewOpen: 'She sits without being asked, folds her hands, and waits. The recorder light turns red.',
        secrets: [
          { req: 'e25', k: 'FINANCIAL', t: 'For fourteen months she has been drawing from the Fourth Wall client-escrow account into a personal account. Total identified: **£38,400**.' },
          { req: 'e26', k: 'UNDER THREAT', t: 'Daniel had drafted a partnership dissolution notice and a letter to the studio accountant. Both were scheduled to send on the morning of 4 November.' },
          { req: 'e27', k: 'MEDICAL', t: 'Holds a current prescription for zolpidem 10mg, dispensed 21 October, quantity 28.' },
          { req: 'ded:d_alibi', k: 'ALIBI', t: 'The 21:02 delivery was performed by a scheduled synchronisation, not by a person. She did not need to be in the building.' }
        ],
        suspicionFlag: 'e20'
      },
      {
        id: 'marta', name: 'Marta Reyes', age: 31, portrait: 'marta-reyes-3',
        occupation: 'Veterinary nurse',
        relation: 'Former partner. Lives across the landing in 4C.',
        background: 'Together for two years, separated in June, still shares a landing, a bin store and a wall. ' +
          'She has been described by two other residents as "the one who still had a key".',
        personality: 'Volatile under pressure. Cries easily and lies badly.',
        alibi: 'At home in 4C all evening from 18:00. Heard nothing.',
        alibiSupport: 'None. Lives alone.',
        motive: 'Bitterness over the separation. Says there was none.',
        movements: 'Denies having entered 4B "in months".',
        printCode: 'AF-12', dna: 'Elimination sample provided',
        baseMood: 'GUARDED',
        interviewOpen: 'She keeps her coat on. She has been crying, and wants you to know it was not for you.',
        secrets: [
          { req: 'print:fp3>marta', k: 'ACCESS', t: 'She was inside 4B on the afternoon of 3 November. Her prints are on the kettle and on a mug left on the draining board.' },
          { req: 'e14', k: 'THEFT', t: 'She took Daniel\'s laptop and pawned it the same afternoon at Coyle & Sons for £180.' },
          { req: 'q:q_marta_photos', k: 'MOTIVE FOR THE THEFT', t: 'The laptop held intimate photographs of her that Daniel had refused to delete. She wanted the machine, not the money.' }
        ],
        clearedBy: 'ded:d_marta'
      },
      {
        id: 'victor', name: 'Victor Lund', age: 47, portrait: 'victor-lund-7',
        occupation: 'Building manager & part-owner, Harrowgate Court',
        relation: 'Landlord. Held a master key to every flat.',
        background: 'Inherited a half-share of the building from his father and has been quietly running it into the ground ' +
          'for nine years. Keeps a small office off the ground-floor lobby and a maintenance log he is very keen for you to read.',
        personality: 'Voluble, over-helpful, corrects himself mid-sentence.',
        alibi: 'In his ground-floor office until 23:05, then a walk of the stairwells, then home to Kelby Road.',
        alibiSupport: 'Partially — a takeaway delivery to the office at 20:50 is on record.',
        motive: 'Okafor had complained twice to the council about the electrical installation.',
        movements: 'Master key log shows an entry to 4B on 28 October which he did not mention.',
        printCode: 'AF-13', dna: 'Not requested',
        baseMood: 'COOPERATIVE',
        interviewOpen: 'He arrives with a folder he has clearly assembled overnight, and puts it on the table like a gift.',
        secrets: [
          { req: 'e16', k: 'UNDISCLOSED ENTRY', t: 'He entered 4B alone on 28 October and did not record it in the maintenance log.' },
          { req: 'ded:d_victor', k: 'UNLICENSED WORK', t: 'He replaced the consumer unit in 4B himself, without a certificate, after Okafor\'s complaint to the council. The maintenance log was rewritten to hide it.' },
          { req: 'q:q_victor_cctv', k: 'CCTV', t: 'The stairwell camera is not broken. He unplugged it — he sublets 2B and 3A without declaring the tenancies.' }
        ],
        clearedBy: 'ded:d_victor'
      },
      {
        id: 'callum', name: 'Callum Beckett', age: 38, portrait: 'callum-beckett-2',
        occupation: 'Session guitarist and bandleader, The Salt Verses',
        relation: 'Client. Owed masters by Okafor for eleven weeks.',
        background: 'A record that was supposed to be out in September is still sitting on Okafor\'s drives. ' +
          'Beckett has sent forty-one messages about it, several of them at four in the morning.',
        personality: 'Loud, aggrieved, entirely without discretion.',
        alibi: 'At The Vellum Bar on Cass Street from about eight until closing.',
        alibiSupport: 'Card transactions and a bar tab.',
        motive: 'Eleven weeks of undelivered masters and a cancelled tour.',
        movements: 'Cass Street is a twenty-minute walk from Harrowgate Court.',
        printCode: 'AF-14', dna: 'Not requested',
        baseMood: 'HOSTILE',
        interviewOpen: 'He talks for ninety seconds before you ask anything. Most of it is about a tour that did not happen.',
        secrets: [
          { req: 'e18', k: 'THREATS', t: 'Sent messages on 29 October and 1 November containing explicit threats of violence.' },
          { req: 'q:q_callum_debt', k: 'FINANCIAL', t: 'He had already been paid an advance by the label for a record he could not deliver, and had spent it.' }
        ],
        clearedBy: 'ded:d_callum'
      },
      {
        id: 'ines', name: 'Ines Duarte', age: 26, portrait: 'ines-duarte-5',
        occupation: 'Painter & decorator, contracted to Harrowgate Court',
        relation: 'No personal connection. Working in the building since 27 October.',
        background: 'Two-person firm. Contracted to repaint the fire-escape window frames on floors three to five ' +
          'before the winter damp inspection. Meticulous about her own work in a way that turns out to matter.',
        personality: 'Direct, faintly irritated at being here at all.',
        alibi: 'Off site from 16:40 on 3 November; at her mother\'s in Redhill until the following midday.',
        alibiSupport: 'Rail ticket and her mother.',
        motive: 'None identified.',
        movements: 'Painted the fourth-floor fire-escape frames, including 4B\'s bathroom window, on 30 October.',
        printCode: 'AF-15', dna: 'Not requested',
        baseMood: 'COOPERATIVE',
        interviewOpen: 'She has brought the tin with her, which is either helpful or a habit.',
        secrets: [
          { req: 'e29', k: 'OBSERVATION', t: 'On the morning of 4 November she reported to the manager that the fourth-floor sill paint had been "walked through" overnight. Nobody logged it.' }
        ]
      }
    ],

    /* ================= LOCATIONS ================= */
    locations: [
      {
        id: 'flat', name: 'Flat 4B — the scene',
        desc: 'One room doing four jobs. A mixing desk under the window, monitors on stands, acoustic panels screwed into the plaster, ' +
          'a joist hook in the ceiling with a steel eye. Kitchenette along the left wall. The bathroom is through a door that does not quite close.',
        spots: [
          { id: 's_door', name: 'Front door & security chain', hint: 'Cut on entry. Still hanging.', result: 'The chain is a standard slide type, screwed to the frame. It was cut by the manager. The screws are original and undisturbed; the plate has not been forced, twisted or refitted. Whoever last touched this chain slid it across from the inside.', yields: ['e02'] },
          { id: 's_hook', name: 'Ceiling hook & ligature', hint: 'Steel eye, speaker cable.', result: 'Four-core speaker cable, doubled and knotted at the eye. The cable is from a reel on the shelf. The knot is competent but not tied by anyone who ties knots for a living.', yields: ['e03'] },
          { id: 's_desk', name: 'Mixing desk & workspace', hint: 'A note, a dock, a gap.', result: 'The note sits square to the edge of the desk. Beside it a laptop dock with the cable still coiled, and a clean rectangle in the dust where a machine used to live.', yields: ['e07', 'e15'] },
          { id: 's_kitchen', name: 'Kitchenette & sink', hint: 'Two glasses. One washed.', result: 'A bottle of Nikka whisky, three fingers down, on the counter. Two tumblers: one on the draining board, upside down and dry; one beside the sink with residue in the base. A kettle, recently used. A mug with a ring of tea in the bottom.', yields: ['e06'] },
          { id: 's_bath', name: 'Bathroom & window', hint: 'Closed, not latched.', result: 'The window is shut. The latch is up. The frame and the sill were painted on 30 October in an alkyd gloss that skins in hours and cures in a fortnight — and the paint on the outer sill is disturbed in a way that paint does not disturb itself.', yields: ['e09'] },
          { id: 's_bin', name: 'Kitchen bin', hint: 'Nobody empties a bin before dying.', result: 'Coffee grounds, a takeaway carton from 2 November, a torn foil blister strip with two empty wells and no printing on the reverse. Bagged and sent up.', yields: ['e30'] },
          { id: 's_phone', name: "Daniel's mobile telephone", hint: 'On the desk, 4% battery.', result: 'Unlocked with the sister\'s help. Call log, messages, nothing deleted. The last outgoing call ends at 20:58.', yields: ['e18', 'e24'] },
          { id: 's_meter', name: 'Consumer unit & smart meter', hint: 'In the hall cupboard.', result: 'A consumer unit that is newer than the flat and has no installation certificate taped inside the lid, which is unusual and, in this building, apparently normal. The smart meter holds thirty days of half-hourly and event-level load data.', yields: ['e23'] },
          { id: 's_bed', name: 'Bedroom & wardrobe', hint: 'Nobody has slept here recently.', result: 'The bed is made in the way beds are made by people who do not sleep in them. Clothes hung, shoes paired. A framed photograph face-down in a drawer: Okafor and Marta Reyes on a pier.', yields: [] }
        ]
      },
      {
        id: 'common', name: 'Harrowgate Court — common parts',
        desc: 'A 1968 block with a lobby that smells of wet coats. The stairwell runs the full height; the fire escape is bolted to the rear elevation and reaches the fourth-floor windows.',
        spots: [
          { id: 's_escape', name: 'Rear fire escape, fourth floor', hint: 'Directly outside 4B\'s bathroom.', result: 'The gloss on the outer sill of 4B carries a smeared partial handprint, dragged towards the escape. Two steps down, a shoe-edge transfer of the same paint on the galvanised tread. Photographed, lifted, sampled.', yields: ['e11'] },
          { id: 's_cctv', name: 'Stairwell CCTV housing', hint: 'Nothing recorded for eleven days.', result: 'The camera is intact, clean and correctly aimed. The coaxial lead has been unplugged at the housing and tucked behind the bracket. It has not failed. It has been switched off by hand.', yields: ['e31'] },
          { id: 's_office', name: "Building manager's office", hint: 'He would like you to read the folder.', result: 'A maintenance log, a master-key register, a wall of hooks, and a takeaway receipt timed 20:50 for one korma delivered to this room.', yields: ['e16', 'e17'] },
          { id: 's_park', name: 'Harrowgate multi-storey car park', hint: 'Adjoining the block. Ticketed.', result: 'The barrier system holds plate reads and ticket times for ninety days. The operator prints the night of 3 November without complaint.', yields: ['e20'] },
          { id: 's_bins', name: 'Bin store & recycling', hint: 'Communal, unlocked.', result: 'Three weeks of the building\'s domestic waste, none of it relevant, and a strong argument for getting on with the rest of the investigation.', yields: [] }
        ]
      },
      {
        id: 'studio', name: 'Fourth Wall Audio — Bellamy Wharf',
        req: 'flag:studio_access',
        desc: 'Two rooms and a machine cupboard on the second floor of a converted grain store. A control room, a live room the size of a bathroom, and a rack that runs everything.',
        spots: [
          { id: 's_printer', name: 'Networked printer', hint: 'Every job is logged with a user and a timestamp.', result: 'A four-year-old workgroup laser that has never been serviced and has, in consequence, never had its job history cleared.', yields: ['e08'] },
          { id: 's_server', name: 'Delivery server & client sync', hint: 'How mixes reach clients.', result: 'A rack unit running a scheduled synchronisation to client folders. It watches a delivery directory and pushes anything new at fixed times. Nobody has to be present for a delivery to occur.', yields: ['e21'] },
          { id: 's_accounts', name: 'Accounts cabinet', hint: 'Client escrow, invoices, the boring drawer.', result: 'Fourteen months of statements for the client-escrow account, filed in order, with eleven withdrawals that do not correspond to any invoice, job number or supplier.', yields: ['e25'] },
          { id: 's_dmail', name: "Daniel's workstation & mail", hint: 'His account is still open on the studio machine.', result: 'Mail client open. Inbox unremarkable. The outbox holds two scheduled messages, neither of which was ever sent, because the person who would have sent them stopped being able to on the third of November.', yields: ['e26'] },
          { id: 's_locker', name: "Priya's locker", req: 'flag:warrant', lockedHint: 'Requires a search authority you do not yet have.', hint: 'Coat, boots, a spare key to the building.', result: 'A wool coat on a hook. The right cuff carries a hard, glossy smear that has dried into the weave, and a second transfer on the outer edge of the right boot sole.', yields: ['e28'] }
        ]
      }
    ],

    /* ================= EVIDENCE ================= */
    evidence: [
      { id: 'e01', name: 'Attending officer\'s report', category: 'document', where: 'Case file', source: { kind: 'start' }, docId: 'd01', summary: 'PC Aliyev\'s account of the entry, the scene and the initial disposition.', detail: 'The report that opened the file. It records the forced entry, the engaged chain, the position of the body, and a provisional view — recorded before anybody had looked at anything — that the death was self-inflicted.', implications: [{ k: 'context', t: 'Establishes that the chain was engaged and had to be cut, and that no other means of egress was considered at the time.' }] },
      { id: 'e02', name: 'Security chain, engaged and cut', category: 'physical', where: 'Flat 4B — front door', source: { kind: 'search' }, summary: 'The chain was slid across from inside the flat and was cut, not forced.', detail: 'A slide chain in a stamped plate, four original screws, no witness marks on the plate or frame. It is not possible to engage this pattern of chain from the landing side, and no attempt was made to do so with a tool.\n\nWhat this means is narrower than it appears. It establishes that whoever last handled the chain was inside the flat. It says nothing at all about how that person subsequently left.', implications: [{ k: 'proves', t: 'The chain was engaged from within flat 4B.' }, { k: 'context', t: 'It does not establish that the flat had only one exit.' }] },
      { id: 'e03', name: 'Ligature — four-core speaker cable', category: 'physical', where: 'Flat 4B — ceiling hook', source: { kind: 'search' }, summary: 'Doubled speaker cable from a reel in the flat, knotted at the joist eye.', detail: 'Length 2.4m, cut from a reel on the shelf with the studio\'s own snips. Doubled and secured to the eye with a knot that holds but is not a knot from any trade.\n\nThe cable was under load consistent with the deceased\'s weight. Load transfer is even, with no sawing, no secondary abrasion at the eye, and no swing marks on the ceiling.', implications: [{ k: 'implies', t: 'The body was raised, not dropped. There is no evidence of a fall from height.' }, { k: 'context', t: 'The cable came from within the flat; it was not brought in.' }], forensicId: 'f3' },
      { id: 'e06', name: 'Whisky bottle and two tumblers', category: 'physical', where: 'Flat 4B — kitchenette', source: { kind: 'search' }, summary: 'Two glasses. One washed and dried; one with residue. A bottle three fingers down.', detail: 'Nikka Coffey Grain, opened, three fingers gone. Tumbler A stands beside the sink with 4ml of residue in the base. Tumbler B is on the draining board, inverted, dry, and has been washed with detergent.\n\nA man drinking alone leaves one glass. A man who has washed a glass has decided something about who else was there.', implications: [{ k: 'implies', t: 'A second person drank in the flat and the trace of that person was deliberately removed.' }, { k: 'context', t: 'Residue submitted for toxicological screening.' }] },
      { id: 'e07', name: 'The typed note', category: 'document', where: 'Flat 4B — desk', source: { kind: 'search' }, docId: 'd03', summary: 'Unsigned, printed, seven lines. Uses the word "reconciliation".', detail: 'Seven lines on 80gsm A4, laser printed, unsigned and undated, squared to the edge of the desk.\n\nIt reads as a note of apology in general terms. It names nobody. And it contains one word — *reconciliation* — that belongs to book-keeping and not to grief.', implications: [{ k: 'implies', t: 'The note was printed, not handwritten. Printing leaves a record somewhere.' }, { k: 'context', t: 'There is no printer in flat 4B.' }] },
      { id: 'e15', name: 'Missing laptop', category: 'observation', where: 'Flat 4B — desk', source: { kind: 'search' }, summary: 'Dock, cable and dust rectangle present. Machine absent.', detail: 'A docking station with its cable still coiled and a clean rectangle in eight weeks of dust. The machine was removed after the dust settled and before the body was found.\n\nA missing computer in a suspicious death always looks like the crime. Usually it is a different crime.', implications: [{ k: 'implies', t: 'Someone removed property from the flat on or before the day of death.' }] },
      { id: 'e09', name: 'Bathroom window — disturbed paint', category: 'physical', where: 'Flat 4B — bathroom', source: { kind: 'search' }, summary: 'Closed, unlatched. The outer sill gloss is smeared and displaced.', detail: 'Alkyd gloss applied 30 October. This class of paint skins within hours and remains soft beneath for ten to fourteen days. It records contact for as long as it is soft, and then it keeps the record permanently.\n\nThe outer sill shows displacement in a single direction — outward, away from the flat — with fabric weave impressed at one edge.', implications: [{ k: 'proves', t: 'Something passed through this window outwards after 30 October.' }, { k: 'contradicts', t: 'The premise that the flat had no exit other than the chained door.' }] },
      { id: 'e11', name: 'Fire escape — handprint in wet gloss', category: 'physical', where: 'Rear fire escape, fourth floor', source: { kind: 'search' }, summary: 'A dragged partial handprint in the sill paint and a shoe-edge transfer two treads down.', detail: 'A partial palm and the heel of a hand, smeared in the direction of travel, with no usable ridge detail — the paint took the shape but not the pattern.\n\nTwo steps down, on the galvanised tread, a crescent of the same gloss transferred from the outer edge of a right sole. The transfer is on the tread, meaning it came off a shoe going down.', implications: [{ k: 'proves', t: 'A person left flat 4B by the bathroom window and descended the fire escape.' }, { k: 'implies', t: 'That person carried paint away on their clothing and footwear.' }], critical: true },
      { id: 'e30', name: 'Torn blister strip', category: 'physical', where: 'Flat 4B — kitchen bin', source: { kind: 'search' }, summary: 'Two empty wells, foil backing torn away, no print surviving.', detail: 'A fragment of pharmaceutical blister packaging, two wells discharged. The printed foil has been torn off, taking batch, product and dispensing detail with it. Whoever discarded this did not want it identified, and did not want to carry it away either.', implications: [{ k: 'implies', t: 'A medication was administered or taken in the flat and its identity was deliberately obscured.' }] },
      { id: 'e18', name: 'Threatening messages from Callum Beckett', category: 'digital', where: 'Deceased\'s handset', source: { kind: 'search' }, docId: 'd06', people: ['callum'], summary: 'Forty-one messages over eleven weeks; two containing explicit threats.', detail: 'A long, deteriorating thread about undelivered masters. The messages of 29 October and 1 November are threats by any reading. The last message in the thread was sent at 19:41 on 3 November and was not read.', implications: [{ k: 'implies', t: 'Beckett had an escalating grievance and expressed it violently.' }, { k: 'context', t: 'The final message was unread, which places a limit on Okafor\'s activity after 19:41.' }] },
      { id: 'e24', name: 'Call data record — 20:44 to 20:58', category: 'digital', where: 'Deceased\'s handset', source: { kind: 'search' }, docId: 'd10', summary: 'A fourteen-minute outgoing call to his sister, handset on the Harrowgate cell throughout.', detail: 'Outgoing to Adaeze Okafor, 20:44:11 to 20:58:32, fourteen minutes and twenty-one seconds. The handset held a single cell — the mast on Harrowgate Road — for the entire call, with no handover.\n\nAdaeze describes the conversation as ordinary. He was, she says, complaining about a client.', implications: [{ k: 'proves', t: 'Daniel Okafor was alive, lucid and at Harrowgate Court from 20:44 to 20:58.' }, { k: 'proves', t: 'He was not anywhere else during those fourteen minutes.' }], critical: true },
      { id: 'e23', name: 'Smart meter load record', category: 'digital', where: 'Flat 4B — hall cupboard', source: { kind: 'search' }, docId: 'd09', summary: 'A 910W drop at 21:26, consistent with the monitors being switched off at the wall.', detail: 'Event-level load data for 3 November. The studio monitors, the console and the rack draw a combined 910W and were on from 14:10.\n\nAt 21:26:44 the load drops by 910W in a single step — a wall switch, not a shutdown sequence. It does not come back on.\n\nOkafor left his monitors on. Two witnesses describe it as a running joke.', implications: [{ k: 'implies', t: 'Someone switched off the studio equipment at 21:26, tidying the scene.' }, { k: 'implies', t: 'By 21:26 the flat was being managed by someone who intended to leave it.' }] },
      { id: 'e16', name: 'Master-key access register', category: 'document', where: "Manager's office", source: { kind: 'search' }, docId: 'd05', people: ['victor'], summary: 'Records an entry to 4B on 28 October that Lund did not mention.', detail: 'A ruled register, filled in by hand, one line per entry. The line for 28 October records "4B — inspection — V.L." and then, in the maintenance log for the same date, nothing at all.\n\nA landlord who enters a flat and writes it in one book but not the other has made a choice about which book he expects to be read.', implications: [{ k: 'implies', t: 'Lund concealed an entry to the deceased\'s flat six days before the death.' }] },
      { id: 'e17', name: 'Maintenance log — Harrowgate Court', category: 'document', where: "Manager's office", source: { kind: 'search' }, docId: 'd05b', people: ['victor'], summary: 'Entries for late October are written in one sitting and out of sequence.', detail: 'The log for 20–31 October is continuous in a single pen, single pressure and single hand, with the ruled lines crossed at a constant angle — written at one sitting. Two entries reference job numbers issued after the dates they appear under.\n\nSomebody rewrote a fortnight of this building\'s history. That is a serious thing to do and a stupid way to do it.', implications: [{ k: 'proves', t: 'The maintenance log for late October is a reconstruction, not a contemporaneous record.' }, { k: 'context', t: 'It does not establish what was being concealed.' }] },
      { id: 'e20', name: 'Car park barrier record', category: 'digital', where: 'Harrowgate multi-storey', source: { kind: 'search' }, docId: 'd07', people: ['priya'], summary: 'Plate KX19 TRO — in 20:38:07, out 21:41:52 on 3 November.', detail: 'Automatic plate recognition and ticket times for the night of 3 November. Ninety-one movements. One of them is a silver Toyota, index KX19 TRO, entering at 20:38:07 and leaving at 21:41:52.\n\nThe vehicle is registered to Priya Anand at an address in Wellsmere. The multi-storey adjoins Harrowgate Court and shares a pedestrian door with its rear yard. It is eleven minutes from Bellamy Wharf.', implications: [{ k: 'contradicts', t: 'Priya Anand\'s statement that she did not leave Fourth Wall Audio between 19:30 and 23:00.' }, { k: 'proves', t: 'Her vehicle was adjacent to the scene for one hour and four minutes, spanning the death window.' }], critical: true },
      { id: 'e31', name: 'CCTV housing — disconnected by hand', category: 'observation', where: 'Stairwell, ground floor', source: { kind: 'search' }, people: ['victor'], summary: 'Not a fault. The lead was unplugged and tucked away.', detail: 'The camera is undamaged and correctly aimed. The coaxial lead is unplugged at the housing and folded behind the bracket in a way that suggests someone intended to plug it back in and then stopped intending it.\n\nThe blackout begins eleven days before the death and continues past it.', implications: [{ k: 'implies', t: 'The absence of footage is deliberate, and predates the death by eleven days.' }, { k: 'eliminates', t: 'It is unlikely to have been disabled for this killing, having been disabled before anyone had reason to plan one.' }] },
      { id: 'e08', name: 'Printer job history — Fourth Wall Audio', category: 'digital', where: 'Fourth Wall Audio', source: { kind: 'search' }, docId: 'd04', summary: 'A one-page job named "note.txt" submitted at 20:51 from Daniel\'s account.', detail: 'The workgroup laser has retained four years of job history. On 3 November it printed nine jobs. The eighth is a single page, submitted at 20:51:19 from the account DOKAFOR at workstation FW-02 — the studio machine, on the studio network, at Bellamy Wharf.\n\nThe document is 1,412 bytes and is named note.txt.', implications: [{ k: 'proves', t: 'The note was printed at Fourth Wall Audio at 20:51 on 3 November.' }, { k: 'implies', t: 'It was printed by someone with access to that workstation, using Okafor\'s logged-in session.' }], critical: true },
      { id: 'e21', name: 'Delivery server log — Hollis project', category: 'digital', where: 'Fourth Wall Audio', source: { kind: 'search' }, docId: 'd08', people: ['priya'], summary: 'Mix delivered to the client at 21:02:00 — by a scheduled task, not a person.', detail: 'The rack runs a synchronisation service that watches the delivery directory and pushes new content at fixed times: 09:02, 13:02, 17:02, 21:02, 01:02.\n\nOn 3 November it pushed HOLLIS_MIX_v7.wav at 21:02:00, exactly on schedule, to the client folder. The log records the initiating process as SYNCD, not a user session.', implications: [{ k: 'contradicts', t: 'Any suggestion that the 21:02 delivery required a human being to be present.' }, { k: 'implies', t: 'The file must have been placed in the directory at some earlier time.' }], critical: true },
      { id: 'e25', name: 'Client escrow account statements', category: 'financial', where: 'Fourth Wall Audio — accounts', source: { kind: 'search' }, docId: 'd11', people: ['priya'], summary: 'Eleven withdrawals over fourteen months totalling £38,400, none matched to a job.', detail: 'Fourth Wall holds client advances in a separate escrow account and draws against them on completion. Between September of last year and October of this, eleven transfers left that account for a personal account at a different bank.\n\nThe transfers are irregular in amount and regular in nature. None corresponds to an invoice, a job number, a supplier or a refund. The receiving account is in the name P. ANAND.', implications: [{ k: 'proves', t: 'Client money was being taken from Fourth Wall Audio by Priya Anand.' }, { k: 'implies', t: 'Discovery would end her career and probably her liberty.' }], critical: true },
      { id: 'e26', name: 'Scheduled dissolution notice (unsent)', category: 'digital', where: 'Fourth Wall Audio — Daniel\'s mail', source: { kind: 'search' }, docId: 'd12', people: ['priya'], summary: 'Two messages composed 2 November, scheduled to send 4 November at 09:00.', detail: 'Daniel Okafor wrote two messages on the evening of 2 November and set them to send at nine on the morning of the fourth.\n\nThe first is a notice of dissolution to his partner. The second is to the studio accountant and contains the phrase "a reconciliation of the escrow account going back eighteen months".\n\nNeither was sent. Scheduled mail does not send itself if the account is suspended, and the account was suspended when the studio was sealed.', implications: [{ k: 'proves', t: 'Okafor had discovered the escrow discrepancy and intended to act on it within thirty-six hours.' }, { k: 'proves', t: 'The word "reconciliation" in the typed note comes from this dispute, not from a farewell.' }], critical: true },
      { id: 'e14', name: 'Pawnbroker receipt — Coyle & Sons', category: 'document', where: 'Flat 4C', source: { kind: 'question' }, docId: 'd14', people: ['marta'], summary: 'A laptop pledged at 16:20 on 3 November for £180 by M. Reyes.', detail: 'Coyle & Sons of Farrow Street, pledge number 4471, 3 November, 16:20. One laptop computer, described by make, model and serial. £180 advanced. Signed M. REYES, photographic identity recorded as required.\n\nThe serial matches the machine registered to Daniel Okafor.', implications: [{ k: 'proves', t: 'Marta Reyes removed the laptop from 4B during the afternoon of 3 November — over four hours before the death.' }, { k: 'eliminates', t: 'The theft of the laptop as an act connected to the killing.' }] },
      { id: 'e19', name: 'The Vellum Bar — tab and card record', category: 'financial', where: 'Cass Street', source: { kind: 'question' }, docId: 'd15', people: ['callum'], summary: 'Continuous tab from 20:11 to 23:52, seven card transactions, staff identification.', detail: 'An open tab in the name Beckett from 20:11, seven contactless transactions at intervals of no more than thirty-one minutes, and a final settlement at 23:52. Two members of staff and the licensee identify him from a photograph and from memory.\n\nThe walk from Cass Street to Harrowgate Court is nineteen minutes. There is no gap in the transaction record long enough to make it there and back, let alone to do anything at the far end.', implications: [{ k: 'eliminates', t: 'Callum Beckett as the person present at the time of death.' }, { k: 'context', t: 'It does not make his messages any less threatening. It makes them irrelevant.' }] },
      { id: 'e27', name: 'Pharmacy dispensing record — zolpidem', category: 'medical', where: 'Wellsmere Pharmacy', source: { kind: 'question' }, docId: 'd13', people: ['priya'], summary: 'Zolpidem 10mg, 28 tablets, dispensed to P. Anand on 21 October.', detail: 'A repeat prescription for zolpidem tartrate 10mg, quantity 28, dispensed 21 October to Priya Anand and collected in person the same day.\n\nAt the recommended dose of one tablet nightly, twenty-two should remain on 3 November. Fourteen remain.', implications: [{ k: 'implies', t: 'Priya Anand had access to the class of drug identified in the deceased\'s blood.' }, { k: 'context', t: 'Possession of a lawful prescription proves access, not administration.' }] },
      { id: 'e28', name: 'Paint transfer on coat and boot', category: 'physical', where: 'Fourth Wall Audio — locker', source: { kind: 'search' }, people: ['priya'], summary: 'Hardened alkyd gloss in the cuff weave and on the outer edge of a right sole.', detail: 'A wool overcoat, right cuff, carrying a smear of hardened gloss driven into the weave rather than resting on it — contact under pressure with paint that was still soft.\n\nA right boot, outer edge of the sole, carrying a crescent of the same material.\n\nThe pattern is exactly what is produced by a person putting a hand on a sill, swinging a leg over, and going down a set of open treads sideways.', implications: [{ k: 'proves', t: 'Priya Anand was in physical contact with the freshly painted fire-escape window of flat 4B.' }], critical: true },
      { id: 'e29', name: 'Decorator\'s disturbance report', category: 'testimony', where: 'Harrowgate Court', source: { kind: 'question' }, people: ['ines'], summary: 'Ines Duarte reported the fourth-floor sill paint "walked through" on the morning of 4 November.', detail: 'At 07:40 on 4 November, twenty-five minutes before the body was found, Ines Duarte told Victor Lund that the fourth-floor fire-escape sill she had painted on 30 October had been "walked through" overnight and would need making good.\n\nHe told her he would look at it. He did not log it, and he did not mention it to the officers who arrived twenty-five minutes later.', implications: [{ k: 'proves', t: 'The paint disturbance existed before the body was discovered and cannot be attributed to attending officers.' }] },
      { id: 'e05', name: 'Toxicology — zolpidem and ethanol', category: 'forensic', where: 'Laboratory', source: { kind: 'lab' }, forensicId: 'f2', summary: 'Zolpidem at 0.31 mg/L with ethanol at 118 mg/100ml. Ingested 45–75 minutes before death.', detail: 'Femoral blood shows zolpidem at 0.31 mg/L — approximately four times a therapeutic peak — alongside ethanol at 118 mg/100ml.\n\nThe combination is strongly sedating. At this concentration a person of the deceased\'s mass would be unrousable within twenty to forty minutes of ingestion and would remain so for hours.\n\nBack-calculation places ingestion between forty-five and seventy-five minutes before death.\n\nThere is no zolpidem prescription in the deceased\'s medical record and none in the flat.', implications: [{ k: 'proves', t: 'Daniel Okafor was heavily sedated at the time of death.' }, { k: 'contradicts', t: 'A finding of suicide by hanging: a man in this state could not have stood, tied a knot, or raised himself.' }, { k: 'implies', t: 'A second person was present.' }], critical: true },
      { id: 'e04', name: 'Post-mortem report', category: 'forensic', where: 'Laboratory', source: { kind: 'auto', req: 'lab:f1' }, docId: 'd02', forensicId: 'f1', summary: 'Ligature mark inconsistent with a free hang. No defensive injury. Two hesitation marks absent.', detail: 'Dr. Marchetti records a single ligature furrow, rising to the left, with a suspension point consistent with the joist hook.\n\nBut the furrow is doubled at the nape — a second, shallower impression 11mm below the primary, at a lower angle, of the kind produced when a ligature is drawn horizontally before the body is raised.\n\nThere is no defensive injury, no fingernail damage, and no tissue under the nails. There is bruising at both elbows of a pattern consistent with being lifted under the arms.', implications: [{ k: 'proves', t: 'Force was applied horizontally before suspension.' }, { k: 'proves', t: 'The body was raised into position by another person.' }, { k: 'contradicts', t: 'The provisional finding of suicide.' }], critical: true },
      { id: 'e10', name: 'Paint comparison report', category: 'forensic', where: 'Laboratory', source: { kind: 'lab' }, forensicId: 'f4', summary: 'The sill gloss, the tread transfer and the coat transfer are the same batch.', detail: 'Pyrolysis GC-MS and layer-structure comparison across three samples: the 4B outer sill, the fire-escape tread, and the material recovered from the coat cuff and boot of Priya Anand.\n\nAll three are an alkyd gloss with identical resin, pigment and drier signatures and identical extender particle-size distribution — consistent with a single tin, and inconsistent with a general retail match.\n\nThe tin recovered from Ines Duarte matches the same batch.', implications: [{ k: 'proves', t: 'The material on Priya Anand\'s clothing came from the window of flat 4B.' }], critical: true },
      { id: 'e22', name: 'Audio file metadata — HOLLIS_MIX_v7', category: 'digital', where: 'Laboratory — digital forensics', source: { kind: 'lab' }, forensicId: 'f5', summary: 'Bounced to disk at 17:12. Written to the delivery folder at 17:14. Untouched thereafter.', detail: 'The delivered file carries a broadcast-wave origination stamp of 17:12:41 on 3 November, a filesystem creation time in the delivery directory of 17:14:06, and a last-modified time identical to creation.\n\nIt was rendered in the afternoon, placed in the delivery folder two minutes later, and never touched again. The 21:02 delivery moved a file that had been sitting there for nearly four hours.\n\nThere is no session activity of any kind on the studio machines between 17:22 and 20:49.', implications: [{ k: 'proves', t: 'The 21:02 delivery was automatic and required nobody to be present.' }, { k: 'contradicts', t: 'Priya Anand\'s account of running a mix session between 19:30 and 23:00.' }, { k: 'implies', t: 'The alibi was constructed in advance, in the afternoon.' }], critical: true },
      { id: 'e12', name: 'Front door key held by Marta Reyes', category: 'physical', where: 'Flat 4C', source: { kind: 'question' }, people: ['marta'], summary: 'A cut key to 4B, never returned after the separation.', detail: 'A brass key on a ring with a veterinary practice fob. It opens 4B\'s deadlock. Reyes gives it up when asked directly, and only when asked directly.', implications: [{ k: 'proves', t: 'Marta Reyes had unrestricted access to the flat.' }, { k: 'context', t: 'Access is not opportunity. It has to be placed in a window.' }] },
      { id: 'e13', name: 'Prints on kettle and mug', category: 'forensic', where: 'Flat 4B — kitchenette', source: { kind: 'auto', req: { any: ['print:fp3>marta', 'print:fp4>marta'] } }, people: ['marta'], summary: 'Marta Reyes\'s prints, in positions of ordinary use.', detail: 'Identification on the kettle handle and on a mug on the draining board. The positions are those of use, not of handling — someone made tea.\n\nThe mug residue is dry to the base and has begun to ring, which the laboratory places at six hours or more before recovery.', implications: [{ k: 'proves', t: 'Marta Reyes was inside 4B on 3 November.' }, { k: 'implies', t: 'She was there in the afternoon, not the evening.' }, { k: 'contradicts', t: 'Her statement that she had not entered the flat in months.' }] },
      { id: 'e32', name: 'Consumer unit — no certificate', category: 'observation', where: 'Flat 4B — hall cupboard', source: { kind: 'auto', req: 'e23' }, people: ['victor'], summary: 'A newer consumer unit with no installation certificate and no entry in any log.', detail: 'The unit is a current-pattern board of recent manufacture in a flat that has otherwise not been touched since 1994. There is no certificate, no notification to building control, and no contractor invoice anywhere in the building\'s records.\n\nOkafor complained to the council about the electrical installation on 12 October. The board is newer than the complaint.', implications: [{ k: 'implies', t: 'Unlicensed electrical work was done in 4B after the complaint and concealed.' }] }
    ],

    /* ================= DOCUMENTS ================= */
    documents: [
      {
        id: 'd01', type: 'police-report', title: 'ATTENDING OFFICER — INITIAL REPORT', ref: 'HRG/4B/0411/A', date: '4 November',
        org: 'METROPOLITAN POLICE — EASTBROOK DIVISION', stamp: 'PROVISIONAL',
        meta: [['REPORTING OFFICER', 'PC 4471 R. Aliyev'], ['ATTENDED', '4 Nov, 08:19'], ['LOCATION', 'Flat 4B, Harrowgate Court'], ['CLASSIFICATION', 'Sudden death — no suspicious circumstances (provisional)']],
        blocks: [
          { h: 'CIRCUMSTANCES OF ENTRY' },
          { p: 'At 08:05 the building manager, Mr Victor LUND, attended flat 4B following a request from a client of the occupant who had been unable to make contact. Mr LUND states he knocked, received no answer, and used his master key. The door opened approximately 90mm before being arrested by the security chain, which was engaged. Mr LUND cut the chain with bolt croppers from his office and entered at approximately 08:07.' },
          { h: 'SCENE ON ARRIVAL' },
          { p: 'The occupant, Daniel OKAFOR (34), was suspended by a length of black speaker cable from a steel eye fixed in a ceiling joist above the mixing position. Feet approximately 240mm clear of the floor. No chair, stool or other object was positioned beneath the body. A studio chair was at the desk, pushed in.' },
          { p: 'Lighting on. Studio monitors off. Heating on. Front door chain engaged (cut). Windows: living area closed and latched; bathroom closed, [[latch in the raised position]].' },
          { h: 'ITEMS NOTED' },
          {
            table: {
              cols: ['ITEM', 'LOCATION', 'NOTE'],
              rows: [
                ['Typed note, 1 page', 'Desk', 'Unsigned. Squared to desk edge.'],
                ['Whisky bottle (Nikka)', 'Kitchen counter', 'Approx. one third consumed.'],
                ['Tumbler A', 'Beside sink', 'Residue present.'],
                ['Tumbler B', 'Draining board', 'Inverted, dry, washed.'],
                ['Laptop dock + cable', 'Desk', 'Machine absent.'],
                ['Mug', 'Draining board', 'Dried tea residue.']
              ], flag: [3, 4]
            }
          },
          { h: 'PRELIMINARY VIEW' },
          { p: 'No forced entry other than that effected by Mr LUND. No disorder. No defensive injury visible. The security chain having been engaged from within, and a note being present, the death is provisionally recorded as self-inflicted pending post-mortem.' },
          { sign: 'PC 4471 R. ALIYEV — 4 Nov, 09:52.\nCountersigned SGT 2210 D. Whitlock.' }
        ]
      },
      {
        id: 'd02', type: 'autopsy', title: 'REPORT OF POST-MORTEM EXAMINATION', ref: 'PM-11-0417', date: '5 November',
        org: 'OFFICE OF THE CORONER — EASTBROOK', req: 'lab:f1', stamp: 'RESTRICTED',
        meta: [['DECEASED', 'OKAFOR, Daniel — 34 years'], ['PATHOLOGIST', 'Dr. K. Marchetti FRCPath'], ['EXAMINATION', '5 Nov, 09:10–12:40'], ['CAUSE OF DEATH', '1a. Ligature asphyxia']],
        blocks: [
          { h: 'EXTERNAL EXAMINATION' },
          { p: 'Well-nourished adult male, 1.79m, 81kg. No chronic disease. No injection sites. No self-harm scarring, historic or recent.' },
          { h: 'THE LIGATURE FURROW' },
          { p: 'A primary furrow encircles the neck, rising to the left and terminating at a suspension point behind the left mastoid. Width 11–13mm, consistent with the doubled speaker cable recovered.' },
          { p: 'Below the primary furrow, at the nape, there is a [[second and shallower impression, 11mm inferior to the primary, lying horizontally]]. The two do not share an angle and cannot have been produced by a single event of suspension.' },
          { p: 'A horizontal impression at the nape is produced by a ligature drawn from behind while the subject is upright or seated. The rising furrow is then produced subsequently, when the body is raised.' },
          { h: 'OTHER FINDINGS' },
          {
            table: {
              cols: ['SITE', 'FINDING', 'SIGNIFICANCE'],
              rows: [
                ['Both elbows, medial', 'Symmetrical bruising, 3–5cm', '[[Consistent with lifting under the arms]]'],
                ['Hands, nails', 'No damage, no tissue', 'No struggle at the ligature'],
                ['Forearms', 'No defensive injury', 'Subject did not resist'],
                ['Larynx', 'Hyoid intact', 'Consistent with soft ligature'],
                ['Petechiae', 'Present, conjunctival', 'Consistent with asphyxia']
              ], flag: [0, 2]
            }
          },
          { h: 'TIME OF DEATH' },
          { p: 'Rectal temperature, lividity and rigor at examination place death between 21:00 and 23:00 on 3 November, with the narrower part of that range favoured.' },
          { h: 'CONCLUSION' },
          { p: 'The absence of any resistance in a conscious adult, the symmetrical elbow bruising, and above all the doubled furrow are together **inconsistent with self-suspension**. I am unable to certify this death as self-inflicted. Toxicology is outstanding and is likely to be material.' },
          { sign: 'Dr. K. MARCHETTI FRCPath — 5 November.' }
        ]
      },
      {
        id: 'd03', type: 'note', title: 'DOCUMENT RECOVERED FROM DESK — EXHIBIT DO/1', ref: 'EX-DO-1', date: 'Recovered 4 November',
        org: 'EVIDENCE REPRODUCTION — FULL TEXT', stamp: 'EXHIBIT',
        meta: [['MEDIUM', 'Laser print, 80gsm A4'], ['SIGNATURE', 'None'], ['DATE ON DOCUMENT', 'None'], ['HANDLING', 'Two impressions only, both attributable to the deceased']],
        blocks: [
          { h: 'TRANSCRIPTION — VERBATIM' },
          {
            pre: 'I have been carrying this for a long time and I am tired\nof carrying it. None of you did anything wrong. It is not\nabout the work and it is not about anybody in particular.\n\nThere is a [[reconciliation]] due and I do not have it in me\nto sit through it.\n\nPlease do not make this into a story.\n\nTell Adaeze I am sorry.'
          },
          { h: 'EXAMINER\'S NOTE' },
          { p: 'The document is printed, not handwritten. It bears no signature and no date. There is no printer at the address of recovery.' },
          { p: 'Attention is drawn to the term "reconciliation" at line five. In the context of a farewell the ordinary sense would be personal. The word is, however, also the term of art for the audit process the deceased had initiated against his own business account eighteen hours earlier.' },
          { sign: 'Questioned Documents — J. Oyelaran.' }
        ]
      },
      {
        id: 'd04', type: 'log', title: 'PRINT SERVER JOB HISTORY — FW-LASER-01', ref: 'FW/PRN/0311', date: '3 November', dark: true,
        org: 'FOURTH WALL AUDIO — WORKGROUP DEVICE',
        meta: [['DEVICE', 'FW-LASER-01 (workgroup laser)'], ['RETENTION', '48 months, never cleared'], ['EXTRACTED BY', 'DC Farrow, 6 Nov']],
        blocks: [
          {
            table: {
              cols: ['#', 'TIME', 'USER', 'WORKSTATION', 'DOCUMENT', 'PP', 'BYTES'],
              rows: [
                ['1', '09:14:02', 'PANAND', 'FW-01', 'invoice_4417.pdf', '1', '84,220'],
                ['2', '09:14:40', 'PANAND', 'FW-01', 'invoice_4418.pdf', '1', '84,904'],
                ['3', '11:02:18', 'DOKAFOR', 'FW-02', 'hollis_cue_sheet.pdf', '3', '211,006'],
                ['4', '13:55:41', 'PANAND', 'FW-01', 'escrow_sept.pdf', '2', '96,110'],
                ['5', '14:20:09', 'DOKAFOR', 'FW-02', 'session_notes.txt', '1', '2,204'],
                ['6', '16:48:33', 'PANAND', 'FW-01', 'delivery_note.pdf', '1', '61,880'],
                ['7', '17:20:55', 'DOKAFOR', 'FW-02', 'hollis_v7_report.pdf', '1', '77,412'],
                ['8', '[[20:51:19]]', '[[DOKAFOR]]', '[[FW-02]]', '[[note.txt]]', '1', '1,412'],
                ['9', '22:09:02', 'PANAND', 'FW-01', 'invoice_4419.pdf', '1', '84,110']
              ], flag: [7]
            }
          },
          { h: 'TECHNICAL NOTE' },
          { p: 'Job 8 was submitted from workstation FW-02 at Bellamy Wharf under the account DOKAFOR. The account was logged in at that workstation continuously from 08:51 on 3 November — sessions at this studio are not locked, by long-standing practice.' },
          { p: 'Job 9 at 22:09 was submitted from FW-01 under the account PANAND, which requires physical presence at that workstation.' }
        ]
      },
      {
        id: 'd05', type: 'log', title: 'MASTER KEY ACCESS REGISTER — HARROWGATE COURT', ref: 'HC/KEY/OCT', date: 'October–November',
        org: 'HARROWGATE COURT — BUILDING MANAGEMENT',
        meta: [['KEEPER', 'V. Lund, building manager'], ['FORMAT', 'Bound register, handwritten']],
        blocks: [
          {
            table: {
              cols: ['DATE', 'FLAT', 'REASON', 'INITIALS'],
              rows: [
                ['12 Oct', '4B', 'Tenant complaint — electrical', 'V.L.'],
                ['15 Oct', '2B', 'Meter reading', 'V.L.'],
                ['19 Oct', '3A', 'Meter reading', 'V.L.'],
                ['22 Oct', '1C', 'Leak, kitchen', 'V.L.'],
                ['[[28 Oct]]', '[[4B]]', '[[Inspection]]', '[[V.L.]]'],
                ['30 Oct', 'Common', 'Decorator access', 'V.L.'],
                ['4 Nov', '4B', 'Welfare — forced entry', 'V.L.']
              ], flag: [4]
            }
          },
          { p: 'The entry of 28 October is the only entry in this register during October or November that has [[no corresponding entry in the maintenance log]] for the same date.' }
        ]
      },
      {
        id: 'd05b', type: 'log', title: 'MAINTENANCE LOG — EXTRACT, 20–31 OCTOBER', ref: 'HC/MNT/OCT', date: 'October',
        org: 'HARROWGATE COURT — BUILDING MANAGEMENT', stamp: 'QUESTIONED',
        blocks: [
          {
            table: {
              cols: ['DATE', 'WORK', 'JOB NO.', 'BY'],
              rows: [
                ['21 Oct', 'Lobby light, replace tube', 'HC-2214', 'V.L.'],
                ['23 Oct', 'Bin store lock', 'HC-2216', 'V.L.'],
                ['26 Oct', 'Gutter, rear elevation', '[[HC-2231]]', 'V.L.'],
                ['27 Oct', 'Decorator, first attendance', 'HC-2219', 'contractor'],
                ['29 Oct', 'Stair nosing, third floor', '[[HC-2236]]', 'V.L.'],
                ['30 Oct', 'Decorator, floors 3–5', 'HC-2220', 'contractor'],
                ['31 Oct', 'Handrail, second floor', 'HC-2222', 'V.L.']
              ], flag: [2, 4]
            }
          },
          { h: 'DOCUMENT EXAMINER\'S NOTE' },
          { p: 'The entries for 20–31 October are written in a single ink, at a single pressure, with the ruled lines crossed at a constant angle throughout. This is [[a single writing session]], not eleven days of contemporaneous entries.' },
          { p: 'Job numbers HC-2231 and HC-2236 fall in a block issued by the supplier on **2 November**. They cannot lawfully appear against work dated 26 and 29 October.' },
          { p: 'There is no entry of any kind for 28 October. There is no entry anywhere in this log for replacement of a consumer unit.' },
          { sign: 'Questioned Documents — J. Oyelaran, 7 Nov.' }
        ]
      },
      {
        id: 'd06', type: 'sms', title: 'MESSAGE THREAD — C. BECKETT', ref: 'DEV/OKAFOR/THR-11', date: '29 Oct – 3 Nov',
        org: 'HANDSET EXTRACTION — DECEASED', dark: true,
        blocks: [
          { p: 'Extract of thread with contact "Callum B". Forty-one messages, 12 Aug – 3 Nov. Reproduced below: final eight.' },
          {
            sms: [
              { who: 'them', name: 'CALLUM BECKETT', t: '29 Oct 02:14', text: 'eleven weeks dan. eleven. the label pulled the date' },
              { who: 'them', name: 'CALLUM BECKETT', t: '29 Oct 02:16', text: 'i will come to that flat and i will take the drives out of the wall myself. i am not joking any more' },
              { who: 'me', name: 'DANIEL OKAFOR', t: '29 Oct 09:31', text: 'Come to the studio Monday and we\'ll go through it. Don\'t send me messages at two in the morning.' },
              { who: 'them', name: 'CALLUM BECKETT', t: '1 Nov 23:48', text: 'you have ruined a year of my life. if i see you i will put you through a window' },
              { who: 'me', name: 'DANIEL OKAFOR', t: '2 Nov 08:02', text: 'That\'s the second one of those. Any more and I hand the thread to a solicitor.' },
              { who: 'them', name: 'CALLUM BECKETT', t: '2 Nov 08:40', text: 'do it. do something. anything.' },
              { who: 'them', name: 'CALLUM BECKETT', t: '3 Nov 19:41', text: 'monday then. bring the drives. im at the vellum if you want to be a human being about it' },
              { who: 'them', name: 'CALLUM BECKETT', t: '3 Nov 22:58', text: 'suit yourself' }
            ]
          },
          { p: 'The message of 19:41 was [[delivered and not read]]. The message of 22:58 was delivered and not read. Handset read receipts were enabled throughout.' }
        ]
      },
      {
        id: 'd07', type: 'log', title: 'CAR PARK BARRIER & PLATE RECORD', ref: 'HMS/0311', date: '3 November', dark: true,
        org: 'HARROWGATE MULTI-STOREY — OPERATOR EXTRACT',
        meta: [['SITE', 'Harrowgate multi-storey, 240 spaces'], ['NOTE', 'Shares a pedestrian door with the rear yard of Harrowgate Court']],
        blocks: [
          {
            table: {
              cols: ['TICKET', 'PLATE', 'IN', 'OUT', 'DURATION', 'PAID'],
              rows: [
                ['0071', 'LD68 KVM', '18:04:11', '19:20:03', '1h 15m', '£3.40'],
                ['0072', 'YR21 HZB', '18:40:55', '23:58:12', '5h 17m', '£9.80'],
                ['0079', 'BK17 OSA', '20:02:38', '21:10:44', '1h 08m', '£3.40'],
                ['[[0084]]', '[[KX19 TRO]]', '[[20:38:07]]', '[[21:41:52]]', '[[1h 03m]]', '£3.40'],
                ['0085', 'GV19 MMD', '20:55:02', '22:31:20', '1h 36m', '£4.90'],
                ['0091', 'RA70 FTE', '21:12:44', '21:49:09', '0h 36m', '£2.10']
              ], flag: [3]
            }
          },
          { p: 'Index [[KX19 TRO]]: silver Toyota Corolla, registered keeper **P. ANAND**, Wellsmere. Driving time between this site and Bellamy Wharf at that hour: eleven minutes.' }
        ]
      },
      {
        id: 'd08', type: 'log', title: 'DELIVERY SERVER — SYNCHRONISATION LOG', ref: 'FW/SYNC/0311', date: '3 November', dark: true,
        org: 'FOURTH WALL AUDIO — RACK UNIT 3',
        blocks: [
          { p: 'Service SYNCD watches /deliver and pushes new content to client folders on a fixed schedule: 09:02, 13:02, 17:02, 21:02, 01:02. Manual pushes are logged with the initiating user account.' },
          {
            pre: '2024-11-03 09:02:00  SYNCD  scan /deliver         0 new\n' +
              '2024-11-03 13:02:00  SYNCD  scan /deliver         0 new\n' +
              '2024-11-03 17:02:00  SYNCD  scan /deliver         0 new\n' +
              '2024-11-03 17:14:06  FS     create /deliver/HOLLIS_MIX_v7.wav  412,880,044 b\n' +
              '2024-11-03 [[21:02:00  SYNCD  push  -> client/hollis/  1 file  (HOLLIS_MIX_v7.wav)]]\n' +
              '2024-11-03 21:02:47  SYNCD  push complete  ok\n' +
              '2024-11-04 01:02:00  SYNCD  scan /deliver         0 new'
          },
          { h: 'ANALYSIS' },
          { p: 'The 21:02 event was initiated by the scheduler, not by a user session. [[No human interaction is recorded on any studio machine between 17:22 and 20:49.]]' },
          { p: 'The client received a delivery notification at 21:02:49 and replied at 21:19 thanking "Priya" for working late.' }
        ]
      },
      {
        id: 'd09', type: 'log', title: 'SMART METER — EVENT AND LOAD DATA, FLAT 4B', ref: 'UTL/4B/0311', date: '3 November', dark: true,
        org: 'EASTBROOK ENERGY — DATA RELEASE',
        blocks: [
          {
            table: {
              cols: ['TIME', 'EVENT', 'LOAD BEFORE', 'LOAD AFTER', 'DELTA'],
              rows: [
                ['14:10:22', 'step increase', '340 W', '1,250 W', '+910 W'],
                ['18:31:07', 'step increase', '1,250 W', '3,150 W', '+1,900 W (kettle)'],
                ['18:33:41', 'step decrease', '3,150 W', '1,250 W', '−1,900 W'],
                ['20:12:55', 'step increase', '1,250 W', '1,310 W', '+60 W'],
                ['[[21:26:44]]', '[[step decrease]]', '1,310 W', '[[400 W]]', '[[−910 W]]'],
                ['23:59:59', 'day boundary', '400 W', '400 W', '—']
              ], flag: [4]
            }
          },
          { h: 'INTERPRETATION' },
          { p: 'The 910W block corresponds to the studio monitors, console and outboard rack, all fed from a single switched spur at the desk. The load appears at 14:10 and disappears in a single step at [[21:26:44]].' },
          { p: 'A single-step decrease of the full block indicates the [[switched spur was operated by hand]]. A software shutdown produces a staged decay over 20–90 seconds. This was a switch on a wall.' },
          { p: 'Two witnesses state independently that the deceased habitually left this equipment powered continuously and considered switching it off "bad for the caps".' }
        ]
      },
      {
        id: 'd10', type: 'phone', title: 'CALL DATA RECORD — SUBSCRIBER OKAFOR', ref: 'CDR/0311/OK', date: '3 November', dark: true,
        org: 'NETWORK DISCLOSURE — SCHEDULE 2',
        blocks: [
          {
            table: {
              cols: ['TIME', 'TYPE', 'OTHER PARTY', 'DURATION', 'CELL'],
              rows: [
                ['16:02:11', 'SMS out', 'P. Anand', '—', 'HRG-RD-2'],
                ['18:20:40', 'Voice in', 'Unknown (withheld)', '00:22', 'HRG-RD-2'],
                ['19:41:08', 'SMS in', 'C. Beckett', '—', 'HRG-RD-2'],
                ['[[20:44:11]]', '[[Voice out]]', '[[A. Okafor (sister)]]', '[[00:14:21]]', '[[HRG-RD-2]]'],
                ['21:07:33', 'Data', '—', '—', 'HRG-RD-2'],
                ['22:58:02', 'SMS in', 'C. Beckett', '—', 'HRG-RD-2'],
                ['—', 'No further activity', '—', '—', '—']
              ], flag: [3]
            }
          },
          { p: 'The handset remained on cell HRG-RD-2 (Harrowgate Road) throughout the day with no handover. The 20:44 call is the last human use of the device.' },
          { p: 'Witness A. Okafor: *"He was completely normal. He was annoyed about a guitarist. He said he\'d ring me Sunday."*' }
        ]
      },
      {
        id: 'd11', type: 'bank', title: 'CLIENT ESCROW ACCOUNT — SELECTED MOVEMENTS', ref: 'FW/ESC/14M', date: 'Sept (prev.) – Oct',
        org: 'NORTHGATE COMMERCIAL — ACCOUNT 44-19-06 / 88214470', stamp: 'DISCLOSED',
        meta: [['ACCOUNT', 'FOURTH WALL AUDIO LTD — CLIENT ESCROW'], ['SIGNATORIES', 'D. Okafor; P. Anand'], ['DISCLOSURE', 'Production order, 6 Nov']],
        blocks: [
          {
            table: {
              cols: ['DATE', 'REFERENCE', 'OUT', 'BALANCE', 'MATCHED TO JOB?'],
              rows: [
                ['14 Sep (prev.)', 'TRF — 40-11-27 / 60119055', '£2,400', '£61,110', '[[NO]]'],
                ['02 Nov (prev.)', 'TRF — 40-11-27 / 60119055', '£1,900', '£58,320', '[[NO]]'],
                ['19 Dec (prev.)', 'TRF — 40-11-27 / 60119055', '£5,000', '£49,870', '[[NO]]'],
                ['28 Feb', 'TRF — 40-11-27 / 60119055', '£3,200', '£52,440', '[[NO]]'],
                ['11 Apr', 'TRF — 40-11-27 / 60119055', '£4,400', '£47,900', '[[NO]]'],
                ['30 Jun', 'TRF — 40-11-27 / 60119055', '£6,100', '£44,020', '[[NO]]'],
                ['22 Aug', 'TRF — 40-11-27 / 60119055', '£3,900', '£40,650', '[[NO]]'],
                ['18 Oct', 'TRF — 40-11-27 / 60119055', '£4,500', '£36,220', '[[NO]]']
              ], flag: [0, 1, 2, 3, 4, 5, 6, 7]
            }
          },
          { p: 'Eleven transfers in total (eight shown). Aggregate **£38,400**. All to sort code 40-11-27, account 60119055, held in the name **P. ANAND**, personal current account, Meridian Bank.' },
          { p: 'No transfer is referenced to a job number, an invoice, a supplier or a client refund. Fourth Wall\'s stated procedure requires escrow drawdowns to carry the job number in the reference field. Every legitimate drawdown in the fourteen-month period does so.' }
        ]
      },
      {
        id: 'd12', type: 'email', title: 'SCHEDULED MESSAGES — UNSENT, D. OKAFOR', ref: 'FW/MAIL/SCHED', date: 'Composed 2 November', dark: true,
        org: 'MAIL STORE RECOVERY — FW-02',
        blocks: [
          { h: 'MESSAGE 1 OF 2 — SCHEDULED 4 NOV, 09:00' },
          {
            pre: 'To:      priya@fourthwallaudio.co.uk\n' +
              'Subject: Dissolution\n\n' +
              'Priya,\n\n' +
              'I pulled the escrow statements on Friday because Hollis chased a\n' +
              'payment I know we received. I have now gone back eighteen months.\n\n' +
              'I am not going to write down what I think. I have asked Ravi to do\n' +
              'a [[reconciliation]] and I have given him everything.\n\n' +
              'This is notice under clause 14. I would rather you told me first,\n' +
              'on Monday, than have me find the rest of it myself.\n\n' +
              'Dan'
          },
          { h: 'MESSAGE 2 OF 2 — SCHEDULED 4 NOV, 09:00' },
          {
            pre: 'To:      r.mistry@mistryaccountancy.co.uk\n' +
              'Subject: Escrow — full reconciliation, urgent\n\n' +
              'Ravi,\n\n' +
              'Please carry out a full [[reconciliation of the escrow account going\n' +
              'back eighteen months]]. There are drawdowns with no job reference.\n' +
              'I have attached what I have.\n\n' +
              'If it is what I think it is I will need to know where I stand before\n' +
              'I speak to anybody else.\n\n' +
              'Daniel Okafor'
          },
          { h: 'RECOVERY NOTE' },
          { p: 'Both messages were composed 2 November between 22:40 and 23:11 and set to deliver at 09:00 on 4 November. Neither was transmitted: outbound delivery was suspended when the account was frozen on the morning of 4 November.' },
          { p: 'Draft state and scheduling metadata are intact. The messages were composed at workstation FW-02 by an authenticated session.' }
        ]
      },
      {
        id: 'd13', type: 'medical', title: 'PHARMACY DISPENSING RECORD', ref: 'WP/DISP/1021', date: '21 October',
        org: 'WELLSMERE PHARMACY — NHS DISPENSING RECORD',
        meta: [['PATIENT', 'ANAND, Priya — DOB 04/07'], ['PRESCRIBER', 'Dr. H. Salloway, Wellsmere Practice'], ['COLLECTED', 'In person, 21 Oct']],
        blocks: [
          { table: { cols: ['PRODUCT', 'STRENGTH', 'QTY', 'DIRECTIONS', 'REPEATS'], rows: [['Zolpidem tartrate', '10 mg', '28', 'ONE at night when required', '2 remaining']] } },
          { p: 'Counted on surrender 8 November: [[14 tablets remain]]. At the prescribed rate of one nightly from 21 October, twenty-two should remain on 3 November.' },
          { p: 'Zolpidem is not present in the deceased\'s medical record, was not dispensed to him by any pharmacy in the region, and no packaging was recovered from flat 4B other than a stripped blister fragment.' }
        ]
      },
      {
        id: 'd14', type: 'receipt', title: 'PAWNBROKER PLEDGE RECEIPT', ref: 'CS/4471', date: '3 November',
        org: 'COYLE & SONS — FARROW STREET', req: 'e14',
        meta: [['PLEDGE NO.', '4471'], ['TIME', '16:20'], ['ADVANCE', '£180.00'], ['REDEMPTION', '6 months']],
        blocks: [
          { table: { cols: ['ITEM', 'DESCRIPTION', 'SERIAL', 'VALUATION'], rows: [['1', 'Laptop computer, 14in, aluminium', 'C02XK41PJG5H', '£180 advanced']] } },
          { p: 'Pledged by: **M. REYES**, 4C Harrowgate Court. Photographic identification recorded per regulation. Signature on file.' },
          { p: 'Serial C02XK41PJG5H is registered to **D. OKAFOR** with the manufacturer and matches the dock and power supply recovered from flat 4B.' },
          { p: 'The machine was recovered from Coyle & Sons on 7 November and examined. Its contents are irrelevant to the death and are dealt with under separate cover.' }
        ]
      },
      {
        id: 'd15', type: 'bank', title: 'THE VELLUM BAR — TAB AND CARD RECORD', ref: 'VB/0311/T14', date: '3 November', req: 'e19',
        org: 'THE VELLUM BAR, CASS STREET — LICENSEE DISCLOSURE',
        blocks: [
          {
            table: {
              cols: ['TIME', 'ITEM', 'AMOUNT', 'METHOD'],
              rows: [
                ['20:11', 'Tab opened — "Beckett"', '—', 'Card pre-auth'],
                ['20:14', '2 × pale ale', '£11.40', 'Tab'],
                ['20:39', '2 × pale ale', '£11.40', 'Contactless'],
                ['21:05', '1 × whisky, 1 × ale', '£13.20', 'Contactless'],
                ['21:33', '2 × ale', '£11.40', 'Contactless'],
                ['22:01', '1 × whisky', '£7.80', 'Contactless'],
                ['22:29', '2 × ale', '£11.40', 'Contactless'],
                ['23:14', '1 × whisky', '£7.80', 'Contactless'],
                ['23:52', 'Tab settled', '£74.40', 'Card']
              ]
            }
          },
          { p: 'Longest interval between transactions: [[31 minutes]] (21:33 → 22:01 is 28 min; 22:29 → 23:14 is 45 min but covered by staff observation).' },
          { p: 'Licensee R. Aduba and two staff identify Beckett as present continuously from shortly after eight until settlement. He was, in the licensee\'s words, "extremely present".' },
          { p: 'Walking time, The Vellum Bar to Harrowgate Court: **19 minutes**. Return trip plus any activity at the far end requires a minimum absence of approximately 50 minutes. No such absence exists in this record.' }
        ]
      }
    ],

    /* ================= FORENSICS ================= */
    forensics: [
      {
        id: 'f1', kind: 'pathology', title: 'Post-mortem examination', req: 'e01', available: false,
        requestNote: 'Instruct Dr. Marchetti to proceed to full examination.',
        reveals: [], evidenceId: 'e04',
        fields: [['SUBJECT', 'Okafor, Daniel — 34'], ['CAUSE OF DEATH', '1a. Ligature asphyxia'], ['LIGATURE FURROW', '**Doubled** — primary rising, secondary horizontal at nape'], ['DEFENSIVE INJURY', 'None'], ['OTHER INJURY', 'Symmetrical bruising, both elbows, medial'], ['TIME OF DEATH', '21:00 – 23:00, 3 Nov']],
        confidence: 0.94,
        note: 'The pathologist declines to certify self-suspension. Two furrows at two angles cannot be produced by one act of hanging.'
      },
      {
        id: 'f2', kind: 'toxicology', title: 'Toxicological screen — femoral blood', req: 'e06',
        requestNote: 'Submit tumbler residue and blood sample for full screen.',
        reveals: ['e05'],
        fields: [['ETHANOL', '118 mg/100ml'], ['ZOLPIDEM', '**0.31 mg/L** (therapeutic peak ≈ 0.08–0.15)'], ['TUMBLER A RESIDUE', 'Ethanol + zolpidem, 2.1 mg/ml suspension'], ['TUMBLER B', 'Washed — no recoverable trace'], ['OTHER DRUGS', 'None detected'], ['INGESTION WINDOW', '45–75 minutes before death']],
        confidence: 0.97,
        note: 'At this concentration the deceased would have been unrousable. He did not stand on anything and he did not tie anything.'
      },
      {
        id: 'f3', kind: 'trace', title: 'Ligature and suspension analysis', req: 'e03',
        requestNote: 'Examine cable, knot and load transfer at the joist eye.',
        fields: [['MATERIAL', '4-core speaker cable, from reel in flat'], ['KNOT', 'Competent granny-over-round; not a trade knot'], ['LOAD MARKS AT EYE', 'Even, single-event, no sawing'], ['SWING MARKS', 'None on ceiling or panels'], ['FIBRE TRANSFER', 'Wool fibres, charcoal, recovered from the doubled section']],
        confidence: 0.71,
        note: 'Absence of swing marks means the body was raised into position and held, not dropped. The wool fibres are not from anything the deceased owned.'
      },
      {
        id: 'f4', kind: 'chemistry', title: 'Paint comparison — sill, tread, garment', req: ['e11', 'e28'],
        requestNote: 'Compare the sill gloss against the transfers recovered from the seized garment.',
        reveals: ['e10'],
        fields: [['METHOD', 'Py-GC-MS + layer structure + extender PSD'], ['SAMPLE 1', '4B outer sill'], ['SAMPLE 2', 'Fire escape tread, 2 down'], ['SAMPLE 3', 'Coat cuff & right boot edge — P. Anand'], ['RESULT', '**All three indistinguishable — single batch**'], ['CONTROL', 'Tin surrendered by I. Duarte — same batch']],
        confidence: 0.96,
        note: 'A retail match would place these paints in the same product. A batch match places them in the same tin.'
      },
      {
        id: 'f5', kind: 'digital', title: 'Digital media examination — HOLLIS_MIX_v7', req: 'e21',
        requestNote: 'Examine the delivered file and the studio machines for session activity.',
        reveals: ['e22'],
        fields: [['BWF ORIGINATION', '3 Nov, **17:12:41**'], ['FS CREATED (deliver)', '3 Nov, 17:14:06'], ['LAST MODIFIED', '3 Nov, 17:14:06 — unchanged'], ['DELIVERED', '3 Nov, 21:02:00 by SYNCD'], ['SESSION ACTIVITY 17:22–20:49', '**None on any studio machine**'], ['ACTIVITY 20:49–20:52', 'FW-02: file open, print, close']],
        confidence: 0.99,
        note: 'Somebody rendered the mix in the afternoon, dropped it in the delivery folder, and left the scheduler to provide an evening. The only activity that evening is three minutes around a printer.'
      },
      {
        id: 'f6', kind: 'documents', title: 'Questioned document examination — the note', req: 'e07',
        requestNote: 'Examine the recovered note for provenance and authorship indicators.',
        flags: ['studio_access'],
        fields: [['MEDIUM', 'Laser, 80gsm, toner consistent with FW-LASER-01'], ['FINGERMARKS', 'Two — both attributable to the deceased, both **on the lower half**'], ['MARK ORIENTATION', 'Consistent with a sheet being *placed under* a resting hand'], ['AUTHORSHIP', 'Insufficient text for reliable attribution'], ['LEXICAL NOTE', '"Reconciliation" — accounting register, not affective register']],
        confidence: 0.62,
        note: 'His prints are on it. They are in the wrong place and the wrong orientation for a man who typed it, printed it and set it down.'
      }
    ],

    /* ================= FINGERPRINTS ================= */
    prints: {
      samples: [
        { suspectId: 'victim', code: 'AF-10' }, { suspectId: 'priya', code: 'AF-11' },
        { suspectId: 'marta', code: 'AF-12' }, { suspectId: 'victor', code: 'AF-13' },
        { suspectId: 'callum', code: 'AF-14' }, { suspectId: 'ines', code: 'AF-15' }
      ],
      unknown: [
        { id: 'fp1', item: 'Tumbler A — rim', surface: 'Glass', quality: 'full', match: 'victim', req: 'e06', note: 'Clean impressions in the position of drinking.' },
        { id: 'fp2', item: 'Tumbler B — washed', surface: 'Glass', quality: 'poor', match: null, req: 'e06', note: 'Detergent-degraded. A partial hypothenar edge survives at the base. Insufficient for identification.', caution: 'A glass that has been washed is not a glass that has no owner. It is a glass whose owner had a reason.' },
        { id: 'fp3', item: 'Kettle handle', surface: 'Plastic', quality: 'full', match: 'marta', req: 'e06', note: 'Two fingers and a thumb in the position of lifting.' },
        { id: 'fp4', item: 'Mug on draining board', surface: 'Glazed ceramic', quality: 'partial', match: 'marta', req: 'e06', note: 'Consistent with drinking from it.' },
        { id: 'fp5', item: 'Bathroom window latch', surface: 'Painted timber', quality: 'partial', match: null, req: 'e09', note: 'Impression present in soft gloss with **fabric weave**, not ridge detail.', caution: 'A weave impression means a sleeve was pulled over a hand. That is a decision, made in advance, by someone who expected the surface to record them.' },
        { id: 'fp6', item: 'Whisky bottle — neck', surface: 'Glass', quality: 'full', match: 'victim', req: 'e06', note: 'Pouring position.' },
        { id: 'fp7', item: 'Consumer unit cover', surface: 'Painted steel', quality: 'partial', match: 'victor', req: 'e23', note: 'Inside face of the lid — a position reached only when the board is opened.' },
        { id: 'fp8', item: 'Laptop dock connector', surface: 'Anodised aluminium', quality: 'full', match: 'marta', req: 'e15', note: 'On the release catch of the dock.' }
      ]
    },

    /* ================= TESTIMONIES ================= */
    testimonies: [
      {
        id: 't_priya', suspectId: 'priya', taken: 'FIRST ACCOUNT', ref: 'ST/PA/01', classification: 'FALSE',
        text: 'I was at Fourth Wall from about half seven. I had the Hollis mix to finish and it went out at just after nine — you can check the delivery, it\'s all logged. I stayed on afterwards doing invoices. I didn\'t leave the building until gone eleven. Daniel and I hadn\'t argued. We never argued, that was rather the problem with us.',
        contradictedBy: [
          { req: 'e20', ev: 'e20', t: 'Her vehicle entered the car park adjoining Harrowgate Court at 20:38 and left at 21:41.' },
          { req: 'e22', ev: 'e22', t: 'The Hollis mix was rendered at 17:12 and delivered by a scheduler. There is no session activity at the studio between 17:22 and 20:49.' },
          { req: 'e26', ev: 'e26', t: 'They had not argued because Daniel had chosen not to write down what he thought. He had written to the accountant instead.' }
        ]
      },
      {
        id: 't_marta', suspectId: 'marta', taken: 'FIRST ACCOUNT', ref: 'ST/MR/01', classification: 'PARTIALLY TRUE',
        text: 'I was at home all evening. I didn\'t hear anything and I didn\'t see anybody on the landing. And before you ask — no, I haven\'t been inside that flat in months. I gave the key back in the summer. Whatever\'s in there, it\'s nothing to do with me.',
        contradictedBy: [
          { req: 'e13', ev: 'e13', t: 'Her fingerprints are on the kettle and on a mug in the flat, in positions of ordinary use.' },
          { req: 'e12', ev: 'e12', t: 'She did not give the key back. She produced it from a ring in her kitchen drawer.' },
          { req: 'e14', ev: 'e14', t: 'She was in the flat at some point before 16:20, when she pledged the deceased\'s laptop at Coyle & Sons.' }
        ],
        note: 'The lie is total and the reason for it is not the death.'
      },
      {
        id: 't_victor', suspectId: 'victor', taken: 'FIRST ACCOUNT', ref: 'ST/VL/01', classification: 'OMISSION',
        text: 'I was in the office till gone eleven, then I did the stairs like I always do, then home. Everything\'s in the log — I keep a very good log. I hadn\'t been in 4B since the twelfth of October, when he had me up there about the wiring. Terrible business. He was a nice enough lad, quiet, paid on time.',
        contradictedBy: [
          { req: 'e16', ev: 'e16', t: 'His own key register records an entry to 4B on 28 October.' },
          { req: 'e17', ev: 'e17', t: 'The maintenance log he offers as proof was written in a single sitting and contains job numbers issued on 2 November.' },
          { req: 'e31', ev: 'e31', t: 'The stairwell camera he describes as broken was unplugged by hand.' }
        ]
      },
      {
        id: 't_callum', suspectId: 'callum', taken: 'FIRST ACCOUNT', ref: 'ST/CB/01', classification: 'TRUTHFUL',
        text: 'Yes I sent them. Yes they were disgusting. I was drunk and I\'d lost a year and I wanted him to feel something about it. I was in the Vellum from eight, ask anyone, ask the till. I didn\'t know he was dead until Wednesday and I have not been all right since, which I don\'t expect you to care about.',
        contradictedBy: [],
        note: 'Volunteered the threats before he was asked about them. People concealing a killing do not usually lead with the threats.'
      },
      {
        id: 't_ines', suspectId: 'ines', taken: 'WITNESS STATEMENT', ref: 'ST/ID/01', classification: 'TRUTHFUL',
        text: 'Fourth floor frames went on the thirtieth, alkyd gloss, one coat, out of a five-litre tin I\'d opened that morning. It skins in about four hours and it stays soft underneath for a fortnight. On the Monday morning I went up to start the fifth and the fourth-floor sill outside 4B had been walked through. I told Mr Lund. He said he\'d look at it.',
        contradictedBy: [],
        req: 'e29',
        note: 'The only person in this file who has told you something useful without being made to.'
      }
    ],

    /* ================= QUESTIONING ================= */
    questioning: {
      priya: [
        { id: 'q_priya_1', q: 'Where were you on the evening of the third?', a: 'At the studio. Bellamy Wharf. I got in about half seven and I was there until eleven, maybe a little after. I had the Hollis mix to close out.', stage: 'She answers before you finish the question.', flags: ['studio_access'], note: 'Fourth Wall Audio is now within the scope of the investigation.' },
        { id: 'q_priya_2', q: 'Describe your working relationship with Daniel.', a: 'Eleven years. He engineered, I ran the business. It worked because neither of us wanted the other one\'s half. People assume there must have been friction. There genuinely wasn\'t. That is the honest answer and I know it is a boring one.' },
        { id: 'q_priya_3', q: 'Did Daniel ever mention money to you?', a: 'Only in the sense that there was never enough of it. He didn\'t look at the accounts. He looked at the accounts the way I look at a compressor — he knew it was there and he trusted somebody else to have an opinion about it.', note: 'She has answered a question about money by describing who was not watching it.' },
        { id: 'q_priya_4', q: 'Do you take any medication?', a: 'I sleep badly. I have done since college. There\'s a prescription; I\'m not going to pretend otherwise.', reveals: ['e27'], tag: 'PROBE' },
        { id: 'q_priya_5', req: 'e21', q: 'Walk me through the Hollis delivery at 21:02.', a: 'I finished the mix, I bounced it, I dropped it in the delivery folder and it went out. That\'s what the log says. That\'s what happened.', note: 'She has described placing a file in a folder. She has not described being in the room at nine.', tag: 'PROBE' },
        {
          id: 'q_priya_6', req: 'e22', press: true, q: 'The mix was rendered at 17:12 and pushed by a scheduler. There is no activity at that studio between 17:22 and 20:49. What were you actually doing?',
          a: '…That is what the system does, yes. It sends at two minutes past. I don\'t see what that changes. I could have been sitting there reading. Nobody logs reading.',
          stage: 'A pause of about four seconds. Her hands do not move at all, which is its own kind of movement.',
          flags: ['priya_pressed_1'], tag: 'PRESS'
        },
        {
          id: 'q_priya_7', req: 'e20', press: true, q: 'Your car entered the Harrowgate multi-storey at 20:38 and left at 21:41. Explain that.',
          a: 'I went to see him. All right. I went to see him because he\'d sent me a message on the Friday that made no sense and he wouldn\'t answer his phone. I sat in the car in that car park and I did not go up. I could not make myself go up. Then I drove back.',
          stage: 'The composure goes somewhere very deliberate rather than breaking.',
          flags: ['priya_pressed_2', 'warrant'], reveals: [], note: 'She has just placed herself at the scene and given you grounds for a search authority.', tag: 'PRESS'
        },
        {
          id: 'q_priya_8', req: 'e25', press: true, q: 'Eleven transfers from the client escrow account into your personal account. Thirty-eight thousand four hundred pounds. Explain that.',
          a: 'They were drawings. Partners take drawings. It is my company as much as it was his and if the reference field is empty that is an administrative failure, not a crime.',
          stage: 'Fast. Rehearsed. The first answer all afternoon that arrives complete.',
          flags: ['priya_pressed_3'], tag: 'PRESS'
        },
        {
          id: 'q_priya_9', req: ['e26', 'e08'], press: true, q: 'Daniel wrote to his accountant on the second, asking for a full reconciliation. The word "reconciliation" appears in his suicide note. That note was printed at your studio at 20:51 — while he was on the telephone to his sister, three miles away.',
          a: 'I want a solicitor.',
          stage: 'Nothing else. She says it to the table.',
          flags: ['priya_broken'], tag: 'PRESS'
        },
        {
          id: 'q_priya_10', req: ['e10', 'e28'], press: true, q: 'The paint on your coat cuff and your right boot came out of the same tin as the paint on the outside of his bathroom window.',
          a: '(No reply. She is recorded as declining to answer at 16:22. The interview is terminated at 16:24.)',
          stage: 'Her solicitor puts a hand flat on the table.', tag: 'PRESS'
        }
      ],
      marta: [
        { id: 'q_marta_1', q: 'Where were you on the evening of the third?', a: 'In. All evening. I was on a shift till five, then I came home and I did not go out again. You can\'t hear anything through those walls anyway, before you ask. Sixties concrete.' },
        { id: 'q_marta_2', q: 'When did you last go into flat 4B?', a: 'Months. Not since the summer. I gave the key back when I moved my things.', stage: 'She looks at the corner of the table when she says the word key.' },
        { id: 'q_marta_3', q: 'Tell me about the separation.', a: 'It ended in June. It was not dramatic. He was married to that studio and I got tired of being the second most interesting thing in the room. We were civil. We were extremely, exhaustingly civil.' },
        {
          id: 'q_marta_4', req: 'print:fp3>marta', press: true, q: 'Your fingerprints are on his kettle and on a mug on his draining board.',
          a: 'All right. I went in. In the afternoon, about three. He wasn\'t there. I made a cup of tea like an idiot and I sat in his flat for half an hour and then I left.',
          stage: 'Immediately. She has been waiting to be caught since she sat down.',
          reveals: ['e12'], flags: ['marta_admits_entry'], tag: 'PRESS'
        },
        {
          id: 'q_marta_5', req: 'flag:marta_admits_entry', press: true, q: 'Then you still have a key. And his laptop is missing.',
          a: 'I took it. I took it and I pawned it on Farrow Street the same afternoon and I have the receipt in my kitchen drawer and I know exactly how that looks.',
          reveals: ['e14'], flags: ['marta_admits_theft'], tag: 'PRESS'
        },
        {
          id: 'q_marta_6', req: 'flag:marta_admits_theft', q: 'Why a laptop worth eight hundred pounds for a hundred and eighty?',
          a: 'Because I didn\'t want the money. I wanted it out of his flat. There were photographs of me on it that I had asked him four times to delete and he kept saying he would and he kept not doing it. I would have paid a hundred and eighty to make it go away. Pawning it just meant I didn\'t have to carry it home.',
          stage: 'This is the first thing she has said that costs her something to say.'
        },
        { id: 'q_marta_photos', req: 'flag:marta_admits_theft', q: 'What was on the machine that mattered so much?', a: 'Photographs. Of me. From when we were together, and they were not for anybody else, and he would not delete them. That is the whole of it. That is my great secret.', stage: 'She says it flatly, daring you to make it into something.' },
        { id: 'q_marta_7', req: 'e13', q: 'What time did you leave 4B?', a: 'Half three, quarter to four. The tea was still warm when I put the mug down, so — yes. And I did not go back. Not at nine, not at eleven, not ever.' },
        { id: 'q_marta_8', req: 'e14', q: 'Did you see anyone on the landing that afternoon?', a: 'The decorator was on the stairs with her tins. And Lund was somewhere, he always is. Nobody else.' }
      ],
      victor: [
        { id: 'q_victor_1', q: 'Take me through the morning of the fourth.', a: 'Client rang the office at ten to eight — couldn\'t raise him, had a session booked. I went up, knocked, nothing. Master key, door opens four inches, chain on. Went back down for the croppers, came up, cut it. And there he was. Terrible. Terrible thing.' },
        { id: 'q_victor_2', q: 'When were you last inside 4B before that?', a: 'Twelfth of October. He\'d had me up about the consumer unit — said it was buzzing. It wasn\'t buzzing. They always say buzzing.' },
        { id: 'q_victor_3', q: 'Why has the stairwell camera not recorded for eleven days?', a: 'It\'s broken. It\'s been on order. You try getting a man out for a camera in this borough.' },
        {
          id: 'q_victor_cctv', req: 'e31', press: true, q: 'The camera is not broken. Somebody unplugged the coax and folded it behind the bracket.',
          a: 'All right, all right. I unplugged it. Not because of him — God rest him — because of 2B and 3A. They\'re let. They\'re let and they\'re not declared and if that camera runs, somebody eventually counts the people going in and out of a two-bed. That is what I did and that is all I did.',
          flags: ['victor_cctv'], tag: 'PRESS'
        },
        {
          id: 'q_victor_4', req: 'e16', press: true, q: 'Your own key register puts you inside 4B on the twenty-eighth of October. Your maintenance log says nothing happened that day.',
          a: 'Did it? Well. Meter, probably. I do a lot of meters.',
          stage: 'He looks at his own folder as though it has betrayed him.', flags: ['victor_pressed'], tag: 'PRESS'
        },
        {
          id: 'q_victor_5', req: ['e17', 'e32'], press: true, q: 'You changed that consumer unit yourself after he complained to the council, and then you rewrote a fortnight of the log to cover it. There are job numbers in there that weren\'t issued until the second of November.',
          a: 'I am not a certified electrician. I know what that means. He\'d gone to the council and the council write to the freeholder and the freeholder is my brother-in-law, and I thought — do it, get it done, write it up tidy. And then he goes and dies and everybody wants to read my log.',
          stage: 'He puts both hands on the folder as if to stop it saying anything else.',
          flags: ['victor_confesses_work'], tag: 'PRESS'
        },
        { id: 'q_victor_6', req: 'e29', q: 'Did the decorator report anything to you on the morning of the fourth?', a: 'She did say something about the paint on the fire escape being walked in. Said she\'d have to make it good. I said I\'d look. Then the client rang about him and I forgot the whole thing until this minute.', reveals: ['e29'], note: 'He was told about the paint twenty-five minutes before the body was found, and did not mention it to anybody.' },
        { id: 'q_victor_7', q: 'Who else holds keys to 4B?', a: 'Me, master. Him. And she had one — 4C, the girlfriend, the ex, whatever she is. He never asked for it back and I never made him. That\'s not my business.' }
      ],
      callum: [
        { id: 'q_callum_1', q: 'Where were you on the evening of the third?', a: 'The Vellum, on Cass Street, from about eight. Ask the till. Ask Ronnie. I was there until they turned the lights on, and then I was outside it for a while arguing with a bollard.' },
        { id: 'q_callum_2', q: 'Tell me about the messages you sent him.', a: 'They\'re disgusting. I know. I\'m not going to sit here and tell you I was misunderstood. I said I\'d put him through a window. I didn\'t mean it and it doesn\'t matter that I didn\'t mean it, because I typed it and now he\'s dead and I get to keep that.', stage: 'He volunteers this before you produce anything.' },
        { id: 'q_callum_3', req: 'e18', press: true, q: 'You threatened to come to the flat and take the drives out of the wall.', a: 'I did. I never went. I have never once been to that flat. I don\'t know which floor it\'s on. I dealt with him at the studio like a normal person, when I wasn\'t being a lunatic at two in the morning.', tag: 'PRESS' },
        { id: 'q_callum_4', q: 'Can anybody vouch for you at the Vellum?', a: 'Everyone. Ronnie behind the bar, the licensee, the two girls doing a quiz, and about nine card payments. I am not a subtle drinker.', reveals: ['e19'] },
        { id: 'q_callum_5', req: 'e19', q: 'Why did the record matter this much?', a: 'Because the label had already paid me the advance and I had already spent the advance, and every week it didn\'t come out I was closer to being a man who owes a record company twenty-two thousand pounds. That\'s the whole of my great motive. It\'s squalid. It\'s not murder.' },
        { id: 'q_callum_debt', req: 'e19', q: 'You owed the label money.', a: 'Twenty-two thousand. Spent. Gone. That\'s what all the shouting was. Not art. Arrears.' },
        { id: 'q_callum_6', req: 'e19', q: 'Did Daniel ever say he was afraid of anyone?', a: 'He said one thing, about a fortnight ago. I was being a nightmare on the phone and he went quiet and he said "I\'ve got a bigger problem than you this month." And I said something clever and we moved on. I have thought about that sentence every day since Wednesday.', note: 'A fortnight ago is before he pulled the escrow statements. He knew something was wrong before he could prove it.' }
      ],
      ines: [
        { id: 'q_ines_1', q: 'Describe the work you did on the fourth floor.', a: 'Fire-escape frames, floors three to five, before the damp inspection. Fourth floor went on the thirtieth. One coat of alkyd gloss out of a five-litre tin I opened that morning. I still have the tin.', reveals: [] },
        { id: 'q_ines_2', q: 'How does that paint behave?', a: 'Skins in about four hours. Touch dry same day. But underneath it stays soft for ten days, two weeks in the cold. If you lean on it in that time it takes the shape of you and then it keeps it. That\'s why we do it before the frost and not after.', flags: ['paint_understood'], note: 'The window records contact for a fortnight. Somebody did not know that.' },
        { id: 'q_ines_3', req: 'e09', q: 'Did you notice anything on the fourth-floor sill afterwards?', a: 'Monday morning, going up to start the fifth. The 4B sill had been walked through — hand mark on the sill, and a scuff on the tread two down. I told Mr Lund. He said he\'d look at it. Then there were police everywhere and nobody wanted to talk about paint.', reveals: ['e29'] },
        { id: 'q_ines_4', req: 'e11', q: 'Could that damage have been done by officers attending?', a: 'No. It was there at twenty to eight and they came at quarter past. And nobody attending goes out of a fourth-floor bathroom window.' },
        { id: 'q_ines_5', q: 'Did you see any of the residents while you worked?', a: 'The dead man, twice — he made me a coffee on the Wednesday, which nobody does. The woman from 4C on the stairs a few times. Mr Lund constantly. And on the Friday a woman I didn\'t know, on the fourth landing, looking at the fire escape door.', flags: ['ines_saw_woman'], note: 'On the Friday — four days before the death — a woman she did not recognise was studying the fire escape door.' },
        { id: 'q_ines_6', req: 'flag:ines_saw_woman', q: 'Describe the woman on the landing.', a: 'Thirty, maybe. Dark hair up. Long wool coat, charcoal. She wasn\'t lost — she looked at the door, then out at the escape, then went back down the stairs. I remember because she didn\'t say hello and everyone in that building says hello.', flags: ['ines_described_coat'], note: 'A charcoal wool coat. The ligature carried charcoal wool fibres.' }
      ]
    },

    /* ================= DEDUCTIONS ================= */
    deductions: [
      { id: 'd_note_printed', pair: ['e07', 'e08'], title: 'The note was not written where it was found', text: 'The note on the desk was printed at Fourth Wall Audio at 20:51 on 3 November. There is no printer in flat 4B. Somebody carried that page across the city and laid it on the desk.', unlocks: [], flags: ['note_moved'] },
      { id: 'd_note_alive', pair: ['e08', 'e24'], title: 'He could not have printed his own note', text: 'At 20:51, when note.txt printed at Bellamy Wharf, Daniel Okafor was fourteen minutes into a telephone call to his sister, on a handset that never left the Harrowgate Road cell. He was three miles from that printer. Someone else used his logged-in session.', unlocks: [], flags: ['note_forged'] },
      { id: 'd_sedation', pair: ['e05', 'e06'], title: 'The sedative came in the whisky', text: 'The residue in the unwashed tumbler is a zolpidem suspension in spirit at 2.1 mg/ml. The second glass was washed. Two people drank; one of them poured, and one of them cleaned up.', unlocks: [], flags: ['sedation_route'] },
      { id: 'd_exit', pair: ['e09', 'e11'], title: 'The locked room has a second door', text: 'Paint applied on 30 October is displaced outward on the sill of 4B, and the same gloss is transferred onto a fire-escape tread two steps below. Someone left that flat through the bathroom window and went down the outside of the building.', unlocks: [], flags: ['exit_found'] },
      { id: 'd_locked', pair: ['e02', 'e11'], title: 'How the chain was engaged', text: 'The chain was slid across from inside — which is exactly what you would do if you had no intention of using that door. The room was never locked. It was only closed from one side.', unlocks: [], flags: ['locked_room_solved'] },
      { id: 'd_alibi', pair: ['e21', 'e22'], title: 'The alibi was rendered at half past five', text: 'The Hollis mix was bounced at 17:12, placed in the delivery folder at 17:14, and pushed to the client by a scheduled task at 21:02. Nobody was required to be present. The alibi was manufactured four hours before it was needed.', unlocks: [], flags: ['alibi_broken'] },
      { id: 'd_car', pair: ['e20', 'e21'], title: 'She was not at the studio', text: 'While the studio was delivering her alibi automatically, her car was in the multi-storey attached to Harrowgate Court — in at 20:38, out at 21:41. One hour and three minutes, wrapped around the death.', unlocks: [], flags: ['priya_placed'] },
      { id: 'd_motive', pair: ['e25', 'e26'], title: 'What Daniel found on the Friday', text: '£38,400 removed from the client escrow account over fourteen months into an account in her name. On 2 November Daniel instructed an accountant to reconcile eighteen months of it, and gave his partner notice under clause 14, scheduled to send at nine on the fourth. He died on the third.', unlocks: [], flags: ['motive_found'] },
      { id: 'd_word', pair: ['e07', 'e26'], title: 'A word from the wrong vocabulary', text: 'The note says there is "a reconciliation due". That is not a word a man reaches for on the worst night of his life. It is the word from the email he sent his accountant the day before — written by somebody who had read that email and mistook its register for grief.', unlocks: [], flags: ['word_tell'] },
      { id: 'd_tod', pair: ['e23', 'e05'], title: 'Narrowing the hour', text: 'Toxicology puts ingestion 45–75 minutes before death. The studio load — 910W, on continuously since 14:10 — is switched off by hand at 21:26 and never comes back. Somebody tidied the room at 21:26. Death sits just before that, and ingestion just after nine.', unlocks: [], flags: ['tod_narrow'] },
      { id: 'd_paint_match', pair: ['e10', 'e28'], title: 'The tin, the sill and the coat', text: 'The gloss in her cuff and on the outer edge of her right boot came from the same tin as the paint on the outside of Daniel Okafor\'s bathroom window. Not the same product — the same tin.', unlocks: [], flags: ['paint_proven'] },
      { id: 'd_marta', pair: ['e14', 'e15'], title: 'The laptop was a theft, not a cover', text: 'The machine left the flat before 16:20 and was pledged for £180 by Marta Reyes, under her own name, with photographic identification, at a shop four streets away. Nobody removing evidence of a murder does it at half four in the afternoon in their own name for a hundred and eighty pounds.', unlocks: [], flags: ['marta_cleared'] },
      { id: 'd_callum', pair: ['e18', 'e19'], title: 'The loudest man in the file did nothing', text: 'Beckett threatened him twice in writing and was on camera-less but well-witnessed continuous card transactions at The Vellum Bar from 20:11 to 23:52, nineteen minutes\' walk away, with no gap long enough to get there and back.', unlocks: [], flags: ['callum_cleared'] },
      { id: 'd_victor', pair: ['e16', 'e17'], title: 'The landlord was hiding a consumer unit', text: 'An unrecorded entry on 28 October and a maintenance log rewritten in one sitting with job numbers issued on 2 November. Victor Lund replaced a consumer unit without a certificate after a council complaint and falsified a fortnight of records to bury it. It is fraud. It is not a killing.', unlocks: ['e32'], flags: ['victor_cleared'] },
      { id: 'd_fibres', pair: ['e03', 'e28'], title: 'Charcoal wool at the ligature', text: 'Wool fibres, charcoal, recovered from the doubled section of the cable where a hand would grip to take the weight. A charcoal wool overcoat hangs in a locker at Bellamy Wharf with paint from the victim\'s window driven into its cuff.', unlocks: [], flags: ['fibres_linked'] },
      { id: 'd_staging', pair: ['e04', 'e05'], title: 'He was hanged, not hanging', text: 'A doubled ligature furrow at two angles, symmetrical bruising under both arms, no defensive injury at all — and zolpidem at four times a therapeutic peak. He was unconscious when the cable went round his neck, and he was lifted.', unlocks: [], flags: ['murder_established'] }
    ],

    /* ================= RELATIONSHIPS ================= */
    relationships: [
      { a: 'victim', b: 'priya', kind: 'business', label: 'partners, 11 years', strong: true, detail: 'Fourth Wall Audio. Equal shares. Clause 14 permits dissolution on notice.' },
      { a: 'victim', b: 'marta', kind: 'romantic', label: 'former partners', detail: 'Two years. Separated June. She kept a key and he kept photographs.' },
      { a: 'victim', b: 'victor', kind: 'professional', label: 'tenant / landlord', detail: 'Okafor complained to the council about the electrical installation on 12 October.' },
      { a: 'victim', b: 'callum', kind: 'conflict', label: 'undelivered masters', detail: 'Eleven weeks late. Forty-one messages. Two threats.' },
      { a: 'victim', b: 'ines', kind: 'professional', label: 'passing acquaintance', detail: 'She painted his window frame. He made her a coffee.' },
      { a: 'priya', b: 'victim', kind: 'financial', label: '£38,400 from escrow', req: 'e25', hidden: true, strong: true, detail: 'Eleven unreferenced transfers into a personal account in her name.' },
      { a: 'marta', b: 'victor', kind: 'professional', label: 'tenant / landlord', detail: 'Flat 4C.' },
      { a: 'victor', b: 'ines', kind: 'business', label: 'contractor', detail: 'Engaged to repaint the fire-escape frames before the damp inspection.' },
      { a: 'priya', b: 'ines', kind: 'concealed', label: 'seen on the fourth landing', req: 'flag:ines_described_coat', hidden: true, detail: 'On 31 October a woman in a charcoal wool coat studied the fire escape door on the fourth floor.' }
    ],

    /* ================= TIMELINE ================= */
    timeline: {
      dateLabel: '3 NOVEMBER — INTO THE MORNING OF THE 4TH',
      label: 'Fourteen positions. Some are police-fixed; the rest you must place from the record.',
      completeFlag: 'timeline_done',
      slots: ['15:10', '17:12', '19:30', '20:15', '20:38', '20:44', '20:51', '21:02', '21:20', '21:26', '21:41', '23:05', '07:40 (+1d)', '08:05 (+1d)'],
      events: [
        { id: 'tl1', label: 'Marta Reyes lets herself into 4B', time: '15:10', req: 'e13' },
        { id: 'tl2', label: 'Hollis mix bounced to disk at the studio', time: '17:12', req: 'e22' },
        { id: 'tl3', label: 'Priya\'s stated arrival at Fourth Wall', time: '19:30', fixed: true },
        { id: 'tl4', label: 'Beckett opens a tab at The Vellum Bar', time: '20:15', req: 'e19' },
        { id: 'tl5', label: 'Silver Toyota KX19 TRO enters the multi-storey', time: '20:38', req: 'e20' },
        { id: 'tl6', label: 'Daniel telephones his sister', time: '20:44', req: 'e24' },
        { id: 'tl7', label: 'note.txt printed at Fourth Wall Audio', time: '20:51', req: 'e08' },
        { id: 'tl8', label: 'Scheduler delivers the Hollis mix', time: '21:02', req: 'e21' },
        { id: 'tl9', label: 'Sedative takes effect — Daniel unrousable', time: '21:20', req: 'e05', uncertain: '±10 min' },
        { id: 'tl10', label: 'Studio equipment switched off at the wall', time: '21:26', req: 'e23' },
        { id: 'tl11', label: 'Silver Toyota KX19 TRO leaves the multi-storey', time: '21:41', req: 'e20' },
        { id: 'tl12', label: 'Lund walks the stairwells; notes nothing', time: '23:05' },
        { id: 'tl13', label: 'Ines Duarte reports the sill paint walked through', time: '07:40 (+1d)', req: 'e29' },
        { id: 'tl14', label: 'Body discovered — chain cut', time: '08:05 (+1d)', fixed: true }
      ]
    },

    /* ================= HINTS ================= */
    hints: [
      { level: 'orientation', text: 'Two things in this flat are impossible together: a man who chained his own door, and a man who never touched a printer that night. Start with the note.' },
      { level: 'direction', text: 'A room can only be locked if it has one way out. Somebody in this building has been painting windows, and paint remembers.' },
      { level: 'direction', req: 'e07', text: 'The note was printed somewhere. Find the machine that printed it and ask what else that building can tell you — you will need a reason to go there. Press somebody about the delivery at 21:02.' },
      { level: 'specific', req: 'e21', text: 'A file that arrives at 21:02 does not prove a person was there at 21:02. Ask the laboratory when the file was actually made.' },
      { level: 'specific', req: 'e22', text: 'Compare the delivery log with the car park record. Then compare the printer log with the call data record. Both pairs go on the link bench.' },
      { level: 'specific', req: 'flag:priya_pressed_2', text: 'She has admitted being in the car park. That is grounds for a search. Something in that studio locker is wearing the victim\'s window.' },
      { level: 'conclusive', req: ['e28', 'e26'], text: 'Motive: the escrow account and the message scheduled for nine o\'clock on the fourth. Method: zolpidem in whisky, then suspension. Opportunity: 20:38 to 21:41, through a bathroom window. The name is Priya Anand.' }
    ],

    /* ================= ACCUSATION ================= */
    accusationOptions: {
      motives: [
        { id: 'm_embezzle', label: 'To prevent exposure of embezzlement', sub: 'The victim had ordered an audit that would end her.' },
        { id: 'm_jealousy', label: 'Jealousy over the relationship', sub: 'A separation that never finished separating.' },
        { id: 'm_debt', label: 'A debt owed to the victim', sub: 'Money going the other way.' },
        { id: 'm_property', label: 'To conceal unlicensed work in the building', sub: 'A council complaint and no certificate.' },
        { id: 'm_masters', label: 'Rage over the undelivered recordings', sub: 'Eleven weeks and a cancelled tour.' },
        { id: 'm_photos', label: 'To recover compromising photographs', sub: 'Images the victim refused to delete.' }
      ],
      methods: [
        { id: 'k_sedate_stage', label: 'Sedated in drink, then suspended and staged', sub: 'Zolpidem in whisky; the body raised onto the hook.' },
        { id: 'k_hang', label: 'Overpowered and hanged while conscious', sub: 'A struggle at the ligature.' },
        { id: 'k_strangle_manual', label: 'Manual strangulation, then suspension', sub: 'Hands, then the cable.' },
        { id: 'k_poison', label: 'Fatal poisoning; the hanging is cosmetic', sub: 'Death by the drug itself.' },
        { id: 'k_blunt', label: 'Blunt force, then staged suspension', sub: 'A blow first.' },
        { id: 'k_suicide_driven', label: 'Genuine suicide precipitated by another', sub: 'He did it himself, under pressure.' }
      ],
      opportunities: [
        { id: 'o_2102_2141', label: '21:02 – 21:41, entering from the car park and leaving by the fire escape', sub: 'The hour the vehicle was on site.' },
        { id: 'o_afternoon', label: 'The afternoon of 3 November, using a retained key', sub: 'Around 15:10.' },
        { id: 'o_master', label: 'Any time, using the building master key', sub: 'Unrestricted access.' },
        { id: 'o_late', label: 'After 23:05, during the manager\'s rounds', sub: 'Late in the night.' },
        { id: 'o_2015_2300', label: '20:15 – 23:00, walking from Cass Street and back', sub: 'A gap in a drinking session.' }
      ]
    },

    solution: {
      culprit: 'priya', motive: 'm_embezzle', method: 'k_sedate_stage', opportunity: 'o_2102_2141',
      evidenceNeed: 3,
      keyEvidence: ['e22', 'e20', 'e08', 'e05', 'e28', 'e10', 'e26', 'e25', 'e04', 'e11', 'e24']
    },

    wrongCulpritNote: 'The person you have named cannot be placed in that flat during the window the medical and utility evidence establishes — or can be, but for reasons the rest of the file explains innocently.',

    redHerrings: [
      { what: 'Marta Reyes\'s key, her prints, and the missing laptop', why: 'She let herself in at three in the afternoon, made a cup of tea, took the laptop and pawned it under her own name four streets away. She wanted photographs of herself off a machine, and she lied about all of it out of shame. Six hours before the death, and nothing to do with it.' },
      { what: 'Victor Lund\'s undisclosed entry and his falsified maintenance log', why: 'He replaced a consumer unit himself, without a certificate, after Okafor complained to the council — then rewrote a fortnight of the log with job numbers that had not been issued yet. He also unplugged the stairwell camera, eleven days early, to hide two undeclared tenancies. Two frauds, no murder.' },
      { what: 'Callum Beckett\'s threats of violence', why: 'Genuine, disgusting, and irrelevant. He was on a continuous bar tab nineteen minutes\' walk away with no gap long enough to make the journey. He led with the threats when questioned, which is not the behaviour of a man managing a killing.' },
      { what: 'The disabled stairwell CCTV', why: 'It looks like preparation for this crime. It began eleven days earlier, for an entirely different offence, and it made the killer\'s evening easier by pure accident.' },
      { what: 'The security chain', why: 'The single most persuasive fact in the file, and it proves only that the door was not used. It was engaged by the killer on the way in, to buy time, by someone who had already decided to leave through a window.' }
    ],

    epilogue: {
      why: 'Over fourteen months Priya Anand moved £38,400 out of the Fourth Wall Audio client escrow account into her own current account, in eleven unreferenced transfers. On Friday 1 November a client chased a payment the studio had already received, and Daniel Okafor pulled the statements. On the evening of 2 November he wrote two messages and scheduled them both for nine o\'clock on the morning of the fourth: a notice of dissolution to his partner, and an instruction to the studio\'s accountant to reconcile eighteen months of escrow.\n\nShe was not facing embarrassment. She was facing an audit, a prosecution, and the end of the only thing she had built. She had thirty-six hours.',
      how: 'She rendered the Hollis mix at 17:12 and dropped it into the delivery folder, knowing the scheduler would push it to the client at 21:02 and give her an evening she would not have to attend. At 20:49 she opened a text file on Daniel\'s never-locked studio session, printed it at 20:51, folded it into her coat, and drove eleven minutes to Harrowgate Court.\n\nShe brought whisky. Two crushed zolpidem tablets went into his glass. She sat with him while it worked, which took about twenty minutes, and she washed her own glass while she waited.\n\nWhen he could no longer stand she used the speaker cable from his own reel: drawn horizontally across the throat from behind while he was in the chair — the second furrow — and then the body lifted by both elbows onto the joist hook he had installed for a microphone boom. Charcoal wool from her coat sleeve stayed in the doubled section of the cable.',
      when: 'She entered the multi-storey at 20:38 and was inside the flat by about 21:02. Ingestion was around 21:00; he was unrousable by roughly 21:20; death followed within minutes. At 21:26:44 she switched off his monitors at the wall — a habit of tidiness that produced the sharpest timestamp in the file — and she was through the barrier at 21:41:52.',
      after: 'She squared the note to the edge of the desk, pressed his fingers to the lower half of the sheet in an orientation no author would produce, slid the security chain across the front door, and left through the bathroom window onto the fire escape, pulling her sleeve over her hand on the latch.\n\nWhat she did not know was that Ines Duarte had painted that frame four days earlier in an alkyd gloss that stays soft for a fortnight. The sill took her palm; the second tread took the edge of her right boot; her cuff and her sole carried the same paint back to a locker at Bellamy Wharf. At 22:09 she printed an invoice from her own workstation, to be seen doing it.',
      proof: 'The medical evidence removes suicide: a doubled ligature furrow at two angles, bruising under both arms, no resistance of any kind, and zolpidem at four times a therapeutic peak.\n\nThe printer log and the call data record remove Daniel as the author of the note — he was on the telephone at Harrowgate while it printed three miles away, on his own logged-in session.\n\nThe file metadata and the sync log remove her alibi: the mix was made at 17:12 and delivered by a machine.\n\nThe barrier record puts her car beside the building for the whole hour, and the paint puts her hand on the window and her boot on the fire escape — same tin, not merely same product.\n\nThe escrow statements and two unsent scheduled emails supply the reason.'
    },

    reconstruction: [
      { t: '15:10', b: 'Marta Reyes lets herself into 4B with a key she never returned, makes tea, and takes the laptop. She pledges it at 16:20 for £180. Six hours early, and irrelevant.', ev: ['e13', 'e14'] },
      { t: '17:12', b: 'Priya Anand bounces the Hollis mix to disk and places it in the delivery folder two minutes later. The evening is now pre-recorded.', ev: ['e22', 'e21'] },
      { t: '20:15', b: 'Callum Beckett opens a tab at The Vellum Bar and does not leave it until midnight.', ev: ['e19'] },
      { t: '20:38', b: 'A silver Toyota, index KX19 TRO, enters the multi-storey adjoining Harrowgate Court.', ev: ['e20'] },
      { t: '20:44', b: 'Daniel Okafor telephones his sister and talks for fourteen minutes about a difficult guitarist. He is entirely himself.', ev: ['e24'] },
      { t: '20:51', b: 'note.txt — 1,412 bytes — prints at Fourth Wall Audio on Daniel\'s unlocked session, while Daniel is three miles away on the phone.', ev: ['e08', 'e07'] },
      { t: '21:02', b: 'The scheduler pushes the Hollis mix to the client. Somewhere across town a client thanks Priya for working late.', ev: ['e21'] },
      { t: '≈21:02', b: 'She is admitted to flat 4B. Whisky is poured into two tumblers. Two zolpidem tablets go into one of them.', ev: ['e06', 'e05', 'e30'] },
      { t: '21:20', b: 'Okafor is unrousable. She washes her own glass and puts it on the draining board.', ev: ['e05', 'e06'] },
      { t: '≈21:24', b: 'The speaker cable is drawn horizontally across the throat from behind, then the body is lifted by both elbows onto the joist hook. Charcoal wool stays in the cable.', ev: ['e04', 'e03'] },
      { t: '21:26', b: 'The monitors, console and rack — 910W, on since two in the afternoon — are switched off at the wall in a single step.', ev: ['e23'] },
      { t: '≈21:33', b: 'The note is squared to the desk edge and the dead man\'s fingers are pressed to the lower half of it. The security chain is slid across.', ev: ['e07', 'e02'] },
      { t: '≈21:36', b: 'Out through the bathroom window, sleeve over the hand on the latch, palm flat on four-day-old gloss, right boot on the second tread down.', ev: ['e09', 'e11', 'e28', 'e10'] },
      { t: '21:41', b: 'KX19 TRO leaves the multi-storey.', ev: ['e20'] },
      { t: '22:09', b: 'An invoice prints at Fourth Wall Audio from her own workstation, which requires her to be standing at it.', ev: ['e08'] },
      { t: '07:40 (+1d)', b: 'Ines Duarte tells the building manager that the fourth-floor sill has been walked through overnight. He says he will look at it.', ev: ['e29'] },
      { t: '08:05 (+1d)', b: 'Victor Lund cuts the chain.', ev: ['e01', 'e02'] }
    ]
  };
})(window.TLT);
