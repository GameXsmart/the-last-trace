/* ============================================================
   CASE 02 — SALT AND ASH
   Difficulty: NORMAL · target 1–1.5 h
   Hidden solution:
     Tobias Grell struck Eleanor Vance-Hoyt with a bung mallet in
     the No.2 cellar, shut the extraction damper and vented
     washback 4's blow-off into the room, killing her with CO2.
     Motive: she had recovered the original 2012 ventilation
     record proving he caused her husband's death and forged the
     paperwork afterwards.
   ============================================================ */
(function (T) {
  'use strict';

  T.cases.case2 = {
    id: 'case2', number: 2, fileRef: 'ALD-C2-1412',
    title: 'Salt and Ash',
    difficulty: 'NORMAL', estTime: '1–1.5 hours', parMinutes: 85,
    location: 'Aldercross House, Marrow & Vane Distillery',
    locationFull: 'ALDERCROSS HOUSE · MARROW & VANE DISTILLERY · GLEN CARRICK',
    date: '14 December',
    teaser: 'She died at her own party, three floors beneath the toast, in air that would not keep her.',
    blurb: 'The chair of a family distillery is found in a fermentation cellar during the company\'s 140th anniversary reception. ' +
      'The room was full of carbon dioxide, the extraction was closed, and the door was chocked. Six people had motive, ' +
      'four of them were committing an entirely different offence that evening, and one of them has been carrying a body ' +
      'for twelve years.',

    victim: {
      name: 'Eleanor Vance-Hoyt', age: 61, portrait: 'eleanor-vance-hoyt',
      occupation: 'Chair and majority owner, Marrow & Vane Distillery Ltd',
      found: '14 Dec, 22:41 — No. 2 fermentation cellar, floor level, beside washback 4',
      cause: 'Asphyxia in a carbon-dioxide enriched atmosphere; depressed occipital fracture (non-fatal)',
      tod: 'Between 21:36 and 22:10 on 14 Dec',
      pronounced: '14 Dec, 23:18 at scene',
      kin: 'Rosalind Vane (sister); Julian Hoyt (stepson)'
    },

    brief: 'Marrow & Vane has made whisky in Glen Carrick for a hundred and forty years, and on the fourteenth of December ' +
      'it invited two hundred people to say so. At 21:36 Eleanor Vance-Hoyt walked down the stone stair to the No. 2 ' +
      'fermentation cellar. At 22:41 an agency events manager found her on the floor beside washback 4 with the ' +
      'extraction damper closed, the blow-off valve open, and 14.9% carbon dioxide in the room — a concentration ' +
      'that will put a healthy adult down in under two minutes and kill in ten.\n\n' +
      'The distillery is calling it an appalling accident. There is a wound at the back of her head that the floor cannot account for.',

    initialFindings: [
      'Extraction damper for No. 2 cellar found in the CLOSED position. It is interlocked to open automatically when the room is occupied.',
      'The blow-off from washback 4 — actively fermenting, high CO₂ output — was found routed into the cellar rather than to the flue.',
      'The cellar door was held open 40mm by an oak cask chock, insufficient to ventilate but sufficient to prevent latching.',
      'A depressed fracture of the occipital bone. The floor is flagstone; the wound profile is not.',
      'The ventilation control panel requires a distiller\'s key fob. One fob was presented at 21:41.',
      'A cask bung mallet is missing from the tun room rack. Its outline is in the dust.'
    ],

    deskNote: 'From the divisional inspector: *"The family want a verdict of misadventure before the funeral. ' +
      'The insurer wants one before the quarter. You will notice that nobody wants an investigation. Have one anyway."*',

    intro: [
      { slug: 'CASE 02 · GLEN CARRICK', h: 'Salt and Ash', p: 'Two hundred guests, a marquee on the lawn, and beneath all of it a stone cellar where the air is heavier than the people standing in it.' },
      {
        p: 'Carbon dioxide is the by-product of everything a distillery does. It pours off a fermenting washback at a rate that would fill a room in minutes. ' +
          'It is invisible, it has no smell, it sits on the floor, and it does not warn you. Every cellar in the industry is built around not letting it gather. ' +
          'At Aldercross the extraction is interlocked to the door, and the interlock has never failed in twelve years.'
      },
      { quote: 'It failed once before. Nobody looked at it properly then, either.' },
      {
        slug: 'THE DECEASED', facts: [
          ['NAME', 'Eleanor Vance-Hoyt, 61'],
          ['POSITION', 'Chair and majority owner. Took control after her husband\'s death in 2012.'],
          ['FOUND', '14 December, 22:41, by the events manager'],
          ['CAUSE', 'Asphyxia in a CO₂-enriched atmosphere. A head injury that did not kill her.'],
          ['WINDOW', '21:36 — 22:10'],
          ['ROOM AT DISCOVERY', '14.9% CO₂. Damper closed. Blow-off open. Door chocked.']
        ]
      },
      {
        slug: 'WHAT THE FIRST OFFICERS FOUND', list: [
          'A closed extraction damper that is designed to be impossible to close while the room is occupied.',
          'Washback 4\'s blow-off vented into the cellar instead of up the flue.',
          'A cask chock in the door — 40mm, enough to stop it latching, not enough to let the room breathe.',
          'A depressed occipital fracture that a flagstone floor cannot produce.',
          'A gap in the tun room mallet rack, and an outline in twelve years of dust.'
        ]
      },
      { slug: 'PERSONS OF INTEREST', h: 'Six people who were in that house', people: true },
      {
        p: 'Everyone was somewhere. Almost everyone can prove it. The distillery is fully instrumented — fobs, dampers, gravities, valve positions — ' +
          'which means that for once the building will testify.',
        quote: 'Ask the building first. It has no reason to protect anybody.'
      }
    ],

    /* ================= SUSPECTS ================= */
    suspects: [
      {
        id: 'tobias', name: 'Tobias Grell', age: 49, portrait: 'tobias-grell-11',
        occupation: 'Master distiller, Marrow & Vane (22 years)',
        relation: 'Employee. Worked under Peter Hoyt, then under Eleanor.',
        background: 'Came to Glen Carrick at twenty-seven and never left. Runs the mash house, the tun room and the still house, ' +
          'and holds the only fob rated for the ventilation controls other than the general manager\'s. He is the reason the ' +
          'whisky is good and he knows it, which is the closest thing he has to a personality.',
        personality: 'Slow, deliberate, disproportionately calm. Answers technical questions at great length and personal ones in four words.',
        alibi: 'In the still house from about 21:35 taking a gravity reading on washback 4; back in the Long Hall before the toast.',
        alibiSupport: 'A handwritten entry in the tun room hydrometer log timed 21:40.',
        motive: 'None declared. Says he and Eleanor "got on the way people do after twenty years".',
        movements: 'Left the Long Hall at 21:38. Returned at 21:52.',
        printCode: 'AF-21', dna: 'Elimination sample provided',
        baseMood: 'COOPERATIVE',
        interviewOpen: 'He sits with his forearms on the table. There is dried mash under two fingernails and he does not apologise for it.',
        secrets: [
          { req: 'e18', k: 'FRAUD', t: 'Eleven casks sold as "1978 Reserve" since 2019 were filled in 1994 and re-documented. Approximately **£310,000** of misdescribed stock.' },
          { req: 'e26', k: 'THE OLD DEATH', t: 'In 2012 he bypassed the CO₂ extraction interlock in the No. 2 cellar to hold a fermentation temperature. Peter Hoyt went down there and did not come up.' },
          { req: 'e27', k: 'FORGERY', t: 'He rewrote the 2012 ventilation service record after the death and filed the altered copy. The original survived in an archive box.' },
          { req: 'ded:d_fob_forged', k: 'THE LOST FOB', t: 'His report of a lost key fob was written after the killing and back-dated. Its reference number belongs to a block not issued until 17 December.' }
        ],
        suspicionFlag: 'e08'
      },
      {
        id: 'julian', name: 'Julian Hoyt', age: 34, portrait: 'julian-hoyt-4',
        occupation: 'No fixed occupation; formerly "brand ambassador", Marrow & Vane',
        relation: 'Stepson. Peter Hoyt\'s son by his first marriage; Eleanor raised him from eleven.',
        background: 'Removed from the payroll in March after an incident at a trade fair. Lives in the gate lodge rent-free and has ' +
          'been asking Eleanor for money at roughly six-week intervals since the spring.',
        personality: 'Charming in short bursts. Lies fluently and without much conviction.',
        alibi: '"Circulating." Unable to name anyone he spoke to between 21:15 and 21:50.',
        alibiSupport: 'None offered initially.',
        motive: 'Inherits a nineteen per cent holding. Owes £74,000 to a private lender.',
        movements: 'Seen by two staff heading down the service corridor towards the cellar stair at about 21:22.',
        printCode: 'AF-22', dna: 'Elimination sample provided',
        baseMood: 'DEFENSIVE',
        interviewOpen: 'He arrives in yesterday\'s dinner jacket and asks whether this will take long.',
        secrets: [
          { req: 'e21', k: 'DEBT', t: 'Owes £74,000 to Carrick Bridging Finance. Two missed instalments; a demand letter dated 2 December.' },
          { req: 'e22', k: 'FORGERY', t: 'A cheque for £30,000 drawn on Eleanor\'s personal account bears a signature that is not hers.' },
          { req: 'q:q_jul_press3', k: 'THEFT', t: 'At 21:22 he went to the wine store, not the cellar, and removed three bottles of 1978 Reserve to sell privately.' }
        ],
        clearedBy: 'ded:d_julian'
      },
      {
        id: 'rosalind', name: 'Rosalind Vane', age: 58, portrait: 'rosalind-vane-8',
        occupation: 'Director; head of heritage & visitor operations',
        relation: 'Younger sister of the deceased. Holds 14% of the company.',
        background: 'Ran the visitor centre for twenty years and was passed over for the chair in 2012 in favour of a widow with no ' +
          'distilling experience. She has mentioned this at every board meeting since, in different words.',
        personality: 'Precise, wounded, extremely good at implying things she will not say.',
        alibi: 'On the east terrace from about 21:28 until the toast.',
        alibiSupport: 'Photographs taken by guests; a caterer.',
        motive: 'Twelve years of resentment and a shareholding that becomes decisive if Eleanor\'s block is broken up.',
        movements: 'Long Hall until 21:28, terrace until 22:03.',
        printCode: 'AF-23', dna: 'Not requested',
        baseMood: 'GUARDED',
        interviewOpen: 'She has brought her own solicitor and then talks over him for forty minutes.',
        secrets: [
          { req: 'e23', k: 'BETRAYAL', t: 'She has been passing internal valuation and stock data to Nikolai Bortz of Kestrel Spirits for four months.' },
          { req: 'q:q_ros_press2', k: 'PERSONAL', t: 'The relationship with Bortz is not only commercial and has been going on for over a year.' },
          { req: 'e35', k: 'INTERFERENCE', t: 'She unlocked and read Eleanor\'s telephone at 23:40, after the body was found and before it was seized.' }
        ],
        clearedBy: 'ded:d_rosalind'
      },
      {
        id: 'amara', name: 'Amara Osei', age: 41, portrait: 'amara-osei-6',
        occupation: 'Finance director, Marrow & Vane',
        relation: 'Senior employee, seven years. Eleanor recruited her personally.',
        background: 'Came from a large drinks group and has spent seven years trying to make a small one behave like one. ' +
          'Built the Kestrel valuation model. The only person in the building who understood what the company was actually worth.',
        personality: 'Exact. Dislikes imprecision more than she dislikes suspicion.',
        alibi: 'On a conference bridge to Singapore from 21:25 until 22:26, from the estate office.',
        alibiSupport: 'Bridge dial-in and participant log.',
        motive: 'She had modelled a management buyout that the Kestrel sale would have destroyed.',
        movements: 'Left the Long Hall 21:21; estate office 21:25–22:26.',
        printCode: 'AF-24', dna: 'Not requested',
        baseMood: 'COOPERATIVE',
        interviewOpen: 'She puts a printed timeline of her own evening on the table and turns it to face you.',
        secrets: [
          { req: 'e24', k: 'PARALLEL COMPANY', t: 'She incorporated Vane & Marrow Consulting Ltd on 3 November, with two of the distillery\'s customers named in its filings.' },
          { req: 'q:q_amara_press2', k: 'BUYOUT', t: 'She had a funded management buyout ready to table in January and Eleanor knew about it.' }
        ],
        clearedBy: 'ded:d_amara'
      },
      {
        id: 'nikolai', name: 'Nikolai Bortz', age: 52, portrait: 'nikolai-bortz-13',
        occupation: 'Head of acquisitions, Kestrel Spirits Group',
        relation: 'Prospective purchaser. Guest of the deceased.',
        background: 'Has bought eleven small distilleries in nine years and closed four of them. Was at Aldercross to sign heads of terms ' +
          'on the fifteenth. The offer on the table was £26.4m.',
        personality: 'Cordial, unhurried, entirely comfortable being suspected.',
        alibi: 'East terrace with Rosalind Vane from about 21:28.',
        alibiSupport: 'Photographs; a caterer; Rosalind.',
        motive: 'A sale that Eleanor had begun to have doubts about.',
        movements: 'Long Hall until 21:28, terrace until 22:03.',
        printCode: 'AF-25', dna: 'Not requested',
        baseMood: 'COOPERATIVE',
        interviewOpen: 'He thanks you for your time as though you had asked for his.',
        secrets: [
          { req: 'e25', k: 'DUE DILIGENCE', t: 'Kestrel\'s own auditors had flagged an inventory discrepancy in the aged stock — eleven casks whose paperwork did not survive scrutiny.' },
          { req: 'q:q_bortz_press1', k: 'RELATIONSHIP', t: 'He has been receiving internal documents from Rosalind Vane for four months.' }
        ],
        clearedBy: 'ded:d_rosalind'
      },
      {
        id: 'fenn', name: 'Fenn Marsh', age: 27, portrait: 'fenn-marsh-1',
        occupation: 'Events manager, Thistlegate Staffing (agency)',
        relation: 'Contracted for the evening. Had never met the deceased before 14 December.',
        background: 'Third season with the agency. A caution for theft from an employer at nineteen, disclosed on his file. ' +
          'Ran the floor plan, the wine runs and eleven casual staff, and was the last person to speak to Eleanor Vance-Hoyt.',
        personality: 'Nervy, over-explains, tells you the incriminating thing first because he cannot bear the wait.',
        alibi: 'Moving continuously between the Long Hall, the service corridor and the wine store.',
        alibiSupport: 'Eleven staff, none of whom can account for any particular five minutes.',
        motive: 'None identified.',
        movements: 'Everywhere. Found the body at 22:41 while looking for more of the 1978.',
        printCode: 'AF-26', dna: 'Elimination sample provided',
        baseMood: 'DEFENSIVE',
        interviewOpen: 'He says "I know how this looks" before you have opened the folder.',
        secrets: [
          { req: 'e30', k: 'THEFT', t: 'A silver salver from the Long Hall sideboard was in his van. Value £900.' },
          { req: 'q:q_fenn_3', k: 'THE CHOCK', t: 'The oak chock in the cellar door is his. He puts it there at every event so the wine runs do not have to fob in and out.' },
          { req: 'q:q_fenn_5', k: 'OVERHEARD', t: 'At about 21:14 he heard Eleanor tell the master distiller to meet her at cask 47 "when they start the toast".' }
        ]
      }
    ],

    /* ================= LOCATIONS ================= */
    locations: [
      {
        id: 'cellar', name: 'No. 2 fermentation cellar — the scene',
        desc: 'Twenty-two steps below the courtyard. Eight oak washbacks, four of them working, a stone floor that slopes to a drain, ' +
          'and an extraction system that is the only thing standing between this room and the periodic table.',
        spots: [
          { id: 'c_body', name: 'Position of the body', hint: 'Floor level, beside washback 4.', result: 'She is on her right side, two metres from the washback, head towards the drain. There is no disturbance to the dust between the stair and the body other than her own passage and one other set of prints. Her shoes are on. Her spectacles are eleven feet away, towards the stair — behind her.', yields: ['e02'] },
          { id: 'c_damper', name: 'Extraction damper & interlock', hint: 'Closed. It should be impossible.', result: 'The damper is fully closed. The interlock that should hold it open whenever the door contact is broken has been overridden at the panel — a maintenance function requiring a rated key fob and a two-step confirmation. It is not something done in passing.', yields: ['e03'] },
          { id: 'c_blowoff', name: 'Washback 4 — blow-off routing', hint: 'To the flue, or to the room.', result: 'A three-way valve at head height directs fermentation gas either up the flue or, for cleaning, into the room. It is on the room. The wheel is stiff and takes both hands and a quarter-turn of commitment.', yields: ['e04'] },
          { id: 'c_door', name: 'Cellar door & chock', hint: 'Held open 40mm by a piece of oak.', result: 'An oak chock, cask-stave offcut, worn smooth. It holds the door off the latch by forty millimetres — enough that a person carrying crates does not need to fob in, nowhere near enough to ventilate a room producing gas at this rate.', yields: ['e05'] },
          { id: 'c_cask47', name: 'Cask 47', hint: 'She came down here to look at something.', result: 'A refill hogshead on the second rack, chalked 47. The bung has been out recently — the wax seal is broken and there is a fresh valinch mark. The cask ledger says 1978. The wood does not: the head is stamped with a cooperage mark that was not in use before 1991.', yields: ['e17'] },
          { id: 'c_mallet', name: 'Search for the missing mallet', hint: 'A gap in the tun room rack.', result: 'Behind the fourth washback, wedged under the plinth where the floor slopes to the drain, a beech bung mallet. There is a wet-cleaned area on the head and a dark deposit in the grain where cleaning does not reach.', yields: ['e06'], req: 'e07' },
          { id: 'c_stair', name: 'Cellar stair & handrail', hint: 'Twenty-two steps of stone.', result: 'Dust on the treads, disturbed in two directions. Two sets of impressions descend; one ascends. Nothing on the handrail worth lifting — it is waxed weekly and was waxed that morning.', yields: ['e19'] }
        ]
      },
      {
        id: 'house', name: 'Aldercross House',
        desc: 'A Victorian distiller\'s house with a Long Hall that seats a hundred and forty and a service corridor that everyone uses and nobody looks at.',
        spots: [
          { id: 'h_hall', name: 'The Long Hall', hint: 'Two hundred guests and a seating plan.', result: 'The seating plan, the toast running order, and eleven agency staff who between them can place almost everybody almost all of the time.', yields: ['e10'] },
          { id: 'h_study', name: "Eleanor's study", hint: 'She worked here that afternoon.', result: 'A desk with a green blotter. In the top drawer, an opened archive envelope from the Glen Carrick Heritage Trust, and inside it a photocopied service sheet from 2012 with a yellow flag on the ventilation section.', yields: ['e26', 'e28'] },
          { id: 'h_terrace', name: 'East terrace', hint: 'Where the smokers went.', result: 'Twelve guests were out here between nine and ten. Four of them took photographs with timestamps, and two of those photographs contain other people in the background, which is the only reason any of this is provable.', yields: ['e23'] },
          { id: 'h_wine', name: 'Wine store, service corridor', hint: 'Off the corridor to the cellar stair.', result: 'Racked bottles, an inventory clipboard, and three gaps in the 1978 Reserve row that the clipboard does not account for. The dust line on the shelf is broken in three places.', yields: ['e29'] },
          { id: 'h_cloak', name: 'Cloakroom & staff area', hint: 'Coats, crates, an agency van outside.', result: 'Under a folded tablecloth in a crate destined for the van: a Georgian silver salver from the Long Hall sideboard, wrapped in a napkin.', yields: ['e30'] },
          { id: 'h_office', name: 'Estate office', hint: 'Where the finance director spent her evening.', result: 'A speakerphone, a laptop still logged in to a conference bridge, and a printed agenda for a call that ran from twenty-five past nine until twenty-six past ten.', yields: ['e31'] }
        ]
      },
      {
        id: 'still', name: 'Still house & tun room',
        desc: 'Copper, steam and the smell of hot cereal. The tun room holds eight washbacks with automated gravity and temperature logging, and a wall rack of hand tools that has not changed since the nineteen-eighties.',
        spots: [
          { id: 's_rack', name: 'Tool rack', hint: 'One outline in the dust.', result: 'Nine hooks, eight tools. The gap is third from the left and the dust outline is a bung mallet. The dust in the outline is undisturbed at the edges: the tool was lifted straight off, not knocked.', yields: ['e07'] },
          { id: 's_hydro', name: 'Hydrometer log book', hint: 'Readings taken by hand.', result: 'A ruled book, a reading every two hours, initialled. The entry for 21:40 on 14 December records washback 4 at specific gravity 1.021, initialled T.G.', yields: ['e08'] },
          { id: 's_scada', name: 'Process datalogger (SCADA)', hint: 'The building keeps its own diary.', result: 'Temperature, gravity, valve position and damper state, every thirty seconds, for four hundred days. Nobody has ever asked it anything.', yields: ['e09', 'e11'] },
          { id: 's_panel', name: 'Ventilation control panel', hint: 'Fob reader, two-step override.', result: 'A stainless panel with a fob reader and a physical confirm button. Every presentation of a fob is written to the site security controller with the fob number and the function selected.', yields: ['e12'] }
        ]
      },
      {
        id: 'admin', name: 'Distillery office & archive',
        req: 'flag:archive_access',
        desc: 'Two rooms over the filling store: personnel and stock on one side, and on the other a hundred and forty years of paper that the Heritage Trust has been digitising since September.',
        spots: [
          { id: 'a_fob', name: 'Security controller — fob log', hint: 'Every door, every panel, every fob.', result: 'The site controller\'s event log for 14 December, exported without argument by a duty engineer who is plainly relieved that somebody has asked.', yields: ['e13'] },
          { id: 'a_lost', name: 'Incident file — lost fob report', hint: 'Filed after the death.', result: 'A one-page internal report: FOB-03 reported lost, signed T. Grell, dated 9 December. Reference MV-SEC-0489.', yields: ['e14'] },
          { id: 'a_refblock', name: 'Reference number issue schedule', hint: 'How the office numbers its own paper.', result: 'The office buys pre-printed reference blocks from a stationer in Perth and logs each block on receipt. The schedule is dull, complete and fatal.', yields: ['e15'] },
          { id: 'a_2012', name: 'Archive box 41 — 2012 service records', hint: 'The Heritage Trust has been working through it.', result: 'An unsorted box of maintenance paper from 2011–2013, half of it already scanned. The ventilation contractor\'s carbon copy for 2012 is still in it, because nobody in 2012 thought about the contractor\'s own file.', yields: ['e27'] },
          { id: 'a_inquest', name: 'Inquest papers — P. Hoyt, 2012', hint: 'The last time somebody died in that cellar.', result: 'A thin file. Narrative verdict, cardiac event, no post-mortem CO₂ estimation because nobody requested one and the body had been moved before anyone thought to.', yields: ['e16'] },
          { id: 'a_casks', name: 'Cask ledger & warehouse records', hint: 'Which cask is which age.', result: 'The ledger, the bond returns, and a reconciliation that has not reconciled since 2019 if anybody had checked the cooperage marks against the fill dates.', yields: ['e18'] },
          { id: 'a_hr', name: 'Personnel files', hint: 'Twenty-two years of one man.', result: 'Grell\'s file is thick and unremarkable except for a two-page note from March 2012 recording an informal warning about "unauthorised adjustment of interlocked plant" that was never escalated. It is signed by Peter Hoyt, eleven days before he died.', yields: ['e32'] }
        ]
      }
    ],

    /* ================= EVIDENCE ================= */
    evidence: [
      { id: 'e01', name: 'Initial scene report — No. 2 cellar', category: 'document', where: 'Case file', source: { kind: 'start' }, docId: 'g01', summary: 'Atmosphere at 14.9% CO₂ on entry. Damper closed, blow-off open, door chocked.', detail: 'The first responding officers were turned back twice by their own gas monitors before the fire service ventilated the cellar at 23:04. The report records the state of three controls, each of which must be operated deliberately.', implications: [{ k: 'context', t: 'Three separate deliberate acts were required to make that room lethal.' }] },
      { id: 'e02', name: 'Position of the body and spectacles', category: 'physical', where: 'No. 2 cellar', source: { kind: 'search' }, summary: 'On her right side, head to the drain; spectacles eleven feet away, behind her, towards the stair.', detail: 'A person who collapses from gas goes down where they are standing, and their spectacles go down with them or a foot away.\n\nHers are eleven feet away, in the direction she came from — the direction a struck object travels when the head moves forward sharply.', implications: [{ k: 'implies', t: 'She was struck from behind while facing away from the stair.' }, { k: 'contradicts', t: 'A simple collapse from asphyxia.' }] },
      { id: 'e03', name: 'Extraction damper — closed and overridden', category: 'physical', where: 'No. 2 cellar', source: { kind: 'search' }, summary: 'Closed, with the door interlock overridden at the panel.', detail: 'The damper is interlocked: when the door contact breaks, extraction goes to maximum and cannot be closed. Overriding it requires a rated fob at the panel, a menu selection, and a physical confirm button held for three seconds.\n\nIt cannot be leaned against, knocked, or done in error.', implications: [{ k: 'proves', t: 'Somebody with a rated fob deliberately disabled the cellar\'s ventilation.' }], critical: true },
      { id: 'e04', name: 'Washback 4 blow-off routed into the room', category: 'physical', where: 'No. 2 cellar', source: { kind: 'search' }, summary: 'The three-way gas valve was turned from FLUE to ROOM.', detail: 'A hard quarter-turn on a stiff wheel at head height, used only when the vessel is being cleaned and empty. Washback 4 was in day three of fermentation — peak gas output, roughly 30 cubic metres of CO₂ an hour.\n\nWith extraction closed, this valve fills the cellar to a lethal concentration in under nine minutes.', implications: [{ k: 'proves', t: 'The gas was deliberately introduced, not merely allowed to accumulate.' }, { k: 'implies', t: 'The person who did it understood fermentation, ventilation and this specific plant.' }], critical: true },
      { id: 'e05', name: 'Oak chock in the cellar door', category: 'physical', where: 'No. 2 cellar', source: { kind: 'search' }, summary: 'Holds the door 40mm off the latch. Worn smooth with use.', detail: 'A cask-stave offcut, rounded by years of handling. Forty millimetres is enough to stop a fire door latching and to let someone shoulder through with a crate. It is nowhere near enough to ventilate.\n\nIt is not a murder weapon. It is a catering shortcut.', implications: [{ k: 'context', t: 'The chock explains why the door contact did not trigger the interlock in the ordinary way — but the interlock was separately overridden regardless.' }] },
      { id: 'e06', name: 'Bung mallet, recovered', category: 'physical', where: 'No. 2 cellar — under plinth', source: { kind: 'search' }, summary: 'Beech mallet, head wet-cleaned, dark deposit surviving in the grain.', detail: 'Recovered from under the plinth of washback 4, where the floor slopes to the drain and a thrown object will come to rest.\n\nThe head has been wiped with something wet. The grain of beech does not release what has soaked into it, and the laboratory has recovered a deposit.', implications: [{ k: 'implies', t: 'The weapon was cleaned in haste and discarded within the room.' }], forensicId: 'k3', critical: true },
      { id: 'e07', name: 'Gap in the tun room tool rack', category: 'observation', where: 'Tun room', source: { kind: 'search' }, summary: 'Eight tools on nine hooks; a bung mallet outline in undisturbed dust.', detail: 'The dust outline is clean-edged on all sides, meaning the tool was lifted vertically off the hook by somebody who knew it was there and was not in a hurry.\n\nThe rack is in the tun room, which is not on the route from the Long Hall to the cellar. It is a detour.', implications: [{ k: 'implies', t: 'The weapon was collected deliberately from a working area, en route.' }] },
      { id: 'e08', name: 'Hydrometer log entry, 21:40', category: 'document', where: 'Tun room', source: { kind: 'search' }, docId: 'g08', people: ['tobias'], summary: 'Handwritten: washback 4, SG 1.021, initialled T.G.', detail: 'The tun room log has been kept by hand since 1971 and is initialled by whoever takes the reading. The entry for 21:40 on 14 December records washback 4 at specific gravity 1.021.\n\nIt is the whole of Tobias Grell\'s alibi.', implications: [{ k: 'context', t: 'It places him in the still house at 21:40 — if the reading is real.' }] },
      { id: 'e09', name: 'SCADA gravity trace — washback 4', category: 'digital', where: 'Still house', source: { kind: 'search' }, docId: 'g07', summary: 'Automated logging every 30s: SG 1.021 occurred at 19:08. At 21:40 it was 1.014.', detail: 'The vessel has been logged automatically every thirty seconds since 2019 and nobody has ever consulted it, because the men who run this room trust the hydrometer and the book.\n\nSpecific gravity falls monotonically through a fermentation. 1.021 was passed at 19:08. By 21:40 the wash was at 1.014 and still falling.\n\nA reading of 1.021 written against 21:40 was not taken at 21:40. It was remembered — from earlier in the day — by somebody writing the book up afterwards.', implications: [{ k: 'contradicts', t: 'The hydrometer entry that constitutes Tobias Grell\'s alibi.' }, { k: 'proves', t: 'The 21:40 entry was fabricated after the fact.' }], critical: true },
      { id: 'e11', name: 'SCADA valve and damper events', category: 'digital', where: 'Still house', source: { kind: 'search' }, docId: 'g07b', summary: 'Damper CLOSED at 21:41:12. Blow-off ROOM at 21:47:06. CO₂ crosses 10% at 21:53.', detail: 'The process logger records plant state changes to the second:\n\n21:41:12 — No.2 extraction damper: OPEN → CLOSED (override active)\n21:47:06 — WB4 blow-off: FLUE → ROOM\n21:53:44 — No.2 cellar CO₂ sensor: 10.0% (alarm inhibited — override active)\n22:02:19 — CO₂ 15.2%, plateau\n23:04:50 — forced ventilation, fire service\n\nThe override that closed the damper also inhibits the cellar\'s own gas alarm. That is by design, for maintenance, and it is the single most useful thing in this file.', implications: [{ k: 'proves', t: 'The lethal atmosphere was created between 21:41 and 21:53.' }, { k: 'proves', t: 'The cellar alarm was suppressed by the same override.' }], critical: true },
      { id: 'e12', name: 'Ventilation panel — fob reader', category: 'observation', where: 'Still house', source: { kind: 'search' }, summary: 'Every fob presentation is written to the site security controller with the function selected.', detail: 'The panel is dumb but talkative. It cannot be operated without a rated fob, and it tells the security controller which fob, at what second, and which menu item was confirmed.\n\nThree fobs on site are rated for ventilation override: FOB-01 (general manager, in Portugal since 9 December), FOB-03 (master distiller) and FOB-07 (engineering, in the workshop safe all evening).', implications: [{ k: 'implies', t: 'The field of people capable of closing that damper is three, and two of them were demonstrably elsewhere.' }] },
      { id: 'e13', name: 'Site security controller — fob event log', category: 'digital', where: 'Distillery office', source: { kind: 'search' }, docId: 'g04', people: ['tobias'], summary: 'FOB-03 presented at the No.2 ventilation panel at 21:41:04, function VENT-OVR.', detail: 'The controller logs every fob presentation at every reader on site.\n\nOn 14 December, FOB-03 — issued to T. Grell — appears at the tun room door at 21:39:41, at the No. 2 ventilation panel at 21:41:04 selecting VENT-OVR, and at the courtyard door at 21:50:22.\n\nFOB-01 does not appear on site at all after 9 December. FOB-07 does not leave the workshop.', implications: [{ k: 'proves', t: 'The fob issued to Tobias Grell disabled the cellar ventilation at 21:41:04.' }], critical: true },
      { id: 'e14', name: 'Lost fob report — FOB-03', category: 'document', where: 'Distillery office', source: { kind: 'search' }, docId: 'g05', people: ['tobias'], summary: 'Reports FOB-03 lost on 9 December. Signed T. Grell. Reference MV-SEC-0489.', detail: 'A one-page internal form. It states that FOB-03 was mislaid "somewhere in the filling store" on 9 December and requests a replacement.\n\nNo replacement was ever issued, which is odd for a man who cannot do his job without one. And the paper carries a reference number.', implications: [{ k: 'context', t: 'If genuine, it removes the fob evidence entirely: anybody could have picked it up.' }] },
      { id: 'e15', name: 'Reference block issue schedule', category: 'document', where: 'Distillery office', source: { kind: 'search' }, docId: 'g06', summary: 'Block MV-SEC-0451 to 0500 was received from the stationer and logged into use on 17 December.', detail: 'The office buys pre-printed, sequentially numbered internal forms in blocks of fifty and records each block against the date it is opened.\n\nBlock 0401–0450: opened 22 October.\nBlock 0451–0500: **delivered 16 December, opened 17 December**.\n\nA form bearing reference MV-SEC-0489 cannot have been completed on 9 December. On 9 December that piece of paper was in a box in Perth.', implications: [{ k: 'proves', t: 'The lost fob report was written on or after 17 December — three days after the death — and back-dated.' }], critical: true },
      { id: 'e16', name: 'Inquest file — Peter Hoyt, 2012', category: 'document', where: 'Distillery archive', source: { kind: 'search' }, docId: 'g11', summary: 'Narrative verdict, cardiac event. Body moved before examination. No CO₂ estimation performed.', detail: 'Peter Hoyt, 58, found in the No. 2 cellar on 26 March 2012. He was carried up to the courtyard by two workers before anybody thought about the scene, which destroyed the only evidence that mattered.\n\nThe pathologist recorded ischaemic heart disease and did not test for asphyxial gases, because nobody suggested it. The verdict is narrative. The ventilation was inspected two days later and certified as functioning correctly.\n\nThat certificate is in the file. It is signed off on the basis of a service record.', implications: [{ k: 'implies', t: 'A death in the same room, in circumstances nobody examined.' }] },
      { id: 'e26', name: 'Archive envelope in Eleanor\'s study', category: 'document', where: 'Aldercross House — study', source: { kind: 'search' }, docId: 'g12', summary: 'From the Heritage Trust archivist, 11 Dec: a photocopy of the 2012 contractor\'s carbon, flagged.', detail: 'A padded envelope, opened, with a covering letter from Dr. Halim of the Glen Carrick Heritage Trust dated 11 December:\n\n*"...found in box 41 while scanning. I would not normally trouble you with a service sheet, but this is the contractor\'s own carbon copy and it does not match the version in your maintenance file. Given the date I thought you should see both."*\n\nA yellow flag is stuck to the ventilation section.', implications: [{ k: 'proves', t: 'Eleanor Vance-Hoyt received evidence of a discrepancy in the 2012 ventilation record three days before she died.' }], critical: true },
      { id: 'e27', name: '2012 ventilation service record — contractor\'s carbon', category: 'document', where: 'Archive box 41', source: { kind: 'search' }, docId: 'g09', people: ['tobias'], summary: 'The original states the No.2 interlock was found BYPASSED and re-enabled. Initialled T.G.', detail: 'Carbon copy, retained by Ferngate Ventilation Services and returned to the distillery with their 2013 archive transfer.\n\nSection 4, No. 2 cellar: *"Extraction interlock found bypassed at panel (link fitted). Removed link, function tested, interlock restored. Bypass reported by site as intentional — temp control. Site rep initials: T.G."*\n\nDate of visit: **28 March 2012** — two days after Peter Hoyt died in that room.', implications: [{ k: 'proves', t: 'The No. 2 cellar interlock was bypassed at the time of Peter Hoyt\'s death.' }, { k: 'proves', t: 'Tobias Grell knew, and signed the contractor\'s sheet acknowledging it.' }], critical: true },
      { id: 'e28', name: '2012 service record — the filed copy', category: 'document', where: 'Aldercross House — study', source: { kind: 'search' }, docId: 'g10', people: ['tobias'], summary: 'The copy in the distillery\'s own maintenance file says the interlock was found CORRECT.', detail: 'The same visit, the same form number, the same signature block — and section 4 reads: *"Extraction interlock function tested, correct."*\n\nThe typeface of the substituted line does not match the rest of the form. The carbon impression on the reverse, which cannot be faked without the original pad, corresponds to the wording in the contractor\'s copy and not to the wording on the face of this one.', implications: [{ k: 'proves', t: 'The distillery\'s filed record of the 2012 inspection was altered after the fact.' }], critical: true },
      { id: 'e32', name: 'Personnel note — March 2012', category: 'document', where: 'Distillery office', source: { kind: 'search' }, docId: 'g16', people: ['tobias'], summary: 'Informal warning from Peter Hoyt for "unauthorised adjustment of interlocked plant", 15 March 2012.', detail: 'Two pages, handwritten, in Peter Hoyt\'s file copy and never escalated:\n\n*"Spoke to T.G. again about the No.2 interlock. He maintains the extraction pulls the temperature down and he cannot hold 32° with it running. I have told him plainly that if I find it linked out again I will have to treat it formally. He says he understands."*\n\nDated 15 March 2012. Peter Hoyt died on 26 March 2012.', implications: [{ k: 'proves', t: 'Grell had bypassed that specific interlock before, deliberately, and had been warned by the man who later died in that room.' }, { k: 'implies', t: 'The 2012 death was a consequence he had been told to expect.' }], critical: true },
      { id: 'e17', name: 'Cask 47 — cooperage mark', category: 'physical', where: 'No. 2 cellar', source: { kind: 'search' }, summary: 'Ledger says 1978. The head bears a cooperage stamp not in use before 1991.', detail: 'The bung has been out within the week and there is a fresh valinch mark in the wax.\n\nThe ledger records cask 47 as a 1978 fill. The head is stamped with the mark of Kelso & Renn, a cooperage that adopted that mark in 1991 and did not exist under that name in 1978.', implications: [{ k: 'implies', t: 'Cask 47 is not what the ledger says it is.' }, { k: 'implies', t: 'Somebody had recently drawn a sample from it.' }] },
      { id: 'e18', name: 'Cask ledger reconciliation', category: 'financial', where: 'Distillery archive', source: { kind: 'search' }, docId: 'g15', people: ['tobias'], summary: 'Eleven casks sold as 1978 Reserve carry post-1991 cooperage marks. ~£310,000 misdescribed.', detail: 'Cross-referencing fill dates against cooperage marks and bond returns produces eleven casks disposed of since 2019 as "1978 Reserve" whose physical evidence puts them in the mid-nineties.\n\nAt the prices realised, the misdescription is worth approximately £310,000. The re-documentation was done by somebody with warehouse authority and a knowledge of what a 1978 cask should look like on paper.\n\nThe master distiller has both.', implications: [{ k: 'proves', t: 'Tobias Grell has been misdescribing stock for five years.' }, { k: 'context', t: 'It is a serious fraud. It is also the offence he would much rather you were interested in.' }] },
      { id: 'e10', name: 'Seating plan and staff observations', category: 'document', where: 'Aldercross House', source: { kind: 'search' }, docId: 'g19', summary: 'Places most of the party most of the time. Grell absent from the Long Hall 21:38–21:52.', detail: 'The plan, the running order, and eleven statements from agency staff. Between them they establish presence for four of the six people of interest for the whole of the relevant period.\n\nTobias Grell is recorded leaving by the service door at 21:38 and returning at 21:52 — noted only because he was due to speak after the toast and the events manager was watching for him.', implications: [{ k: 'proves', t: 'Grell was absent from the Long Hall for the entire fourteen minutes in which the cellar was made lethal.' }], critical: true },
      { id: 'e19', name: 'Dust impressions on the cellar stair', category: 'forensic', where: 'Cellar stair', source: { kind: 'search' }, summary: 'Two descending sets, one ascending. The ascending set is a size 11 work boot.', detail: 'The treads are stone and hold a fine flour dust from the mill.\n\nTwo separate descents: a narrow heel consistent with the deceased\'s shoes, and a broad flat sole. One ascent, in the same broad flat sole, superimposed over the deceased\'s descent — therefore later.\n\nThe pattern is a Redwing-type work boot, size 11. Nobody wore work boots to that reception except the man who was working.', implications: [{ k: 'proves', t: 'A second person descended after her and came back up.' }, { k: 'implies', t: 'They were in work footwear, not evening dress.' }], critical: true },
      { id: 'e20', name: 'Post-mortem report', category: 'forensic', where: 'Laboratory', source: { kind: 'auto', req: 'lab:k1' }, docId: 'g02', forensicId: 'k1', summary: 'Depressed occipital fracture from a curved striking face. Death by CO₂ asphyxia, with the injury incapacitating.', detail: 'A depressed fracture, 44mm across, at the occiput, with a curved impression and no radiating stellate pattern — a rounded striking face of hard wood or leather, not stone.\n\nShe was alive when the gas reached her: the lungs and blood tell that story unambiguously. The blow did not kill her. It stopped her from climbing twenty-two steps.\n\nThere are no defensive injuries. She never saw it.', implications: [{ k: 'proves', t: 'She was struck from behind with a curved wooden implement.' }, { k: 'proves', t: 'The head injury was not the cause of death; she asphyxiated while unconscious.' }, { k: 'contradicts', t: 'Any account in which she fell.' }], critical: true },
      { id: 'e33', name: 'Weapon comparison — mallet to wound', category: 'forensic', where: 'Laboratory', source: { kind: 'lab' }, forensicId: 'k3', summary: 'The mallet head matches the wound profile. Blood in the grain is the deceased\'s.', detail: 'The recovered beech mallet has a striking face of 46mm diameter with a crowned profile. Superimposition against the depressed fracture is a match in diameter, curvature and the position of a small chip at the rim, which is reproduced in the wound margin.\n\nThe head has been washed. Beech end-grain does not give up what has soaked into it: DNA recovered from 4mm depth is a full profile matching the deceased at all loci.', implications: [{ k: 'proves', t: 'This mallet inflicted the injury.' }], critical: true },
      { id: 'e34', name: 'Trace on the mallet handle', category: 'forensic', where: 'Laboratory', source: { kind: 'lab' }, forensicId: 'k4', summary: 'Barley dust, copper polish and a wax specific to the tun room — no evening-dress fibres.', detail: 'The handle carries an occupational deposit: mill dust, copper polish residue and the beeswax used on the tun room rack. Overlying it, cotton fibres of a heavy twill consistent with a work coat.\n\nThere are no fibres from wool dinner-suiting, silk, or any of the fabrics represented in the Long Hall that evening.\n\nWhoever swung it was dressed for the still house.', implications: [{ k: 'implies', t: 'The person who used the mallet was in working clothes, not evening dress.' }] },
      { id: 'e36', name: 'Atmospheric reconstruction — No. 2 cellar', category: 'forensic', where: 'Laboratory', source: { kind: 'lab' }, docId: 'g03', forensicId: 'k2', summary: 'With damper closed and WB4 venting to room, 10% CO₂ at ~9 minutes; unconsciousness inevitable.', detail: 'Modelled from the room volume, the measured fermentation gas output of washback 4 on day three, and the leakage of a door held 40mm off the latch.\n\nFrom the moment the blow-off is turned to ROOM with extraction closed: 5% at 4 minutes, 10% at 9 minutes, 15% at 14 minutes and stable thereafter.\n\nA conscious adult at floor level would have perhaps ninety seconds of useful action after the 10% point, and would be unable to climb the stair. An unconscious adult at floor level, where the gas is densest, has no chance at all.\n\nThe modelled curve matches the sensor record to within forty seconds.', implications: [{ k: 'proves', t: 'The room was made lethal on purpose and on a schedule.' }, { k: 'implies', t: 'The person who did it had eight or nine minutes in hand, and used six of them to leave.' }], critical: true },
      { id: 'e21', name: 'Demand letter — Carrick Bridging Finance', category: 'financial', where: 'Gate lodge', source: { kind: 'question' }, docId: 'g14', people: ['julian'], summary: '£74,000 outstanding; two missed instalments; formal demand dated 2 December.', detail: 'A short letter of the kind that is followed by other kinds. £74,000 principal and interest, two instalments missed, seven days to remedy.\n\nJulian Hoyt inherits nineteen per cent of a company being offered £26.4m.', implications: [{ k: 'implies', t: 'A pressing financial motive.' }] },
      { id: 'e22', name: 'Cheque bearing a forged signature', category: 'financial', where: 'Bank records', source: { kind: 'question' }, docId: 'g13', people: ['julian'], summary: '£30,000 on Eleanor\'s personal account, 21 November. The signature is not hers.', detail: 'Presented on 21 November and honoured. The signature is a competent imitation with a characteristic hesitation at the terminal stroke that Eleanor Vance-Hoyt does not have and Julian Hoyt does.\n\nEleanor identified it as forged on 28 November and instructed her solicitor to "leave it for the moment".', implications: [{ k: 'proves', t: 'Julian Hoyt committed a substantial fraud against the deceased three weeks before her death.' }, { k: 'implies', t: 'She knew, and had not yet acted.' }] },
      { id: 'e29', name: 'Wine store — three missing bottles', category: 'observation', where: 'Service corridor', source: { kind: 'search' }, people: ['julian'], summary: 'Three gaps in the 1978 Reserve row, unaccounted for on the clipboard.', detail: 'The inventory clipboard is completed by the agency staff at set-up and strike. It records the 1978 row as complete at 18:40.\n\nThere are three gaps in it now, and the dust line is broken in three places. Retail value of the missing bottles is approximately £4,200.', implications: [{ k: 'implies', t: 'Someone removed high-value stock from the wine store during the evening.' }] },
      { id: 'e30', name: 'Silver salver in the agency van', category: 'physical', where: 'Cloakroom / van', source: { kind: 'search' }, people: ['fenn'], summary: 'Georgian salver from the Long Hall sideboard, wrapped and crated for removal.', detail: 'Hallmarked London 1809, from the sideboard in the Long Hall, wrapped in a service napkin under a folded tablecloth in a crate marked for the van.\n\nValue approximately £900. Fenn Marsh has a caution for exactly this at nineteen.', implications: [{ k: 'implies', t: 'Fenn Marsh was stealing during the evening.' }, { k: 'context', t: 'A man stealing a salver is a man who wants the evening to end quietly.' }] },
      { id: 'e23', name: 'Terrace photographs, 21:28–22:03', category: 'digital', where: 'East terrace', source: { kind: 'search' }, docId: 'g17', people: ['rosalind', 'nikolai'], summary: 'Four guests\' timestamped photographs place Vane and Bortz on the terrace throughout.', detail: 'Four separate handsets, four separate accounts, and eleven photographs with intact capture metadata between 21:28 and 22:03.\n\nRosalind Vane and Nikolai Bortz appear in the background of six of them, in five different postures, across thirty-five minutes. Two of the photographs also show the courtyard door — and in the frame timed 21:50:31, a man in a work coat crossing it.', implications: [{ k: 'eliminates', t: 'Rosalind Vane and Nikolai Bortz for the period 21:28 to 22:03.' }, { k: 'implies', t: 'A man in working clothes crossed the courtyard at 21:50:31.' }], critical: true },
      { id: 'e24', name: 'Companies register — Vane & Marrow Consulting Ltd', category: 'document', where: 'Public register', source: { kind: 'question' }, docId: 'g18', people: ['amara'], summary: 'Incorporated 3 November by A. Osei. Two Marrow & Vane customers named in filings.', detail: 'A private company limited by shares, incorporated 3 November, single director A. Osei, registered at her home address.\n\nThe first filing names two of the distillery\'s trade customers as prospective clients. It is the scaffolding of a management buyout, or of a defection, and either would have been unwelcome.', implications: [{ k: 'implies', t: 'Amara Osei was preparing to move against or away from the company.' }] },
      { id: 'e31', name: 'Conference bridge participant log', category: 'digital', where: 'Estate office', source: { kind: 'search' }, docId: 'g20', people: ['amara'], summary: 'A. Osei joined 21:25:02 and left 22:26:41. Continuous audio; she spoke at 21:44 and 21:58.', detail: 'The bridge records join and leave events per participant, and the platform retains a speaker-activity trace.\n\nOsei\'s endpoint is connected without interruption from 21:25:02 to 22:26:41. The speaker trace shows her contributing at 21:44 for three minutes and at 21:58 for six.\n\nThe estate office is 140 metres and one locked courtyard from the cellar stair.', implications: [{ k: 'eliminates', t: 'Amara Osei for the whole of the relevant window.' }], critical: true },
      { id: 'e25', name: 'Kestrel due diligence memorandum', category: 'document', where: 'Provided by N. Bortz', source: { kind: 'question' }, docId: 'g21', people: ['nikolai', 'tobias'], summary: 'Kestrel\'s auditors flagged eleven casks of aged stock whose documentation "does not withstand inspection".', detail: 'An internal Kestrel memorandum dated 6 December, disclosed by Bortz without being asked twice:\n\n*"Aged inventory: eleven casks represented as 1978 fill cannot be substantiated against cooperage evidence. We would require this to be resolved, or the aged stock excluded from the valuation, before completion."*\n\nEleanor Vance-Hoyt was copied in on 8 December.', implications: [{ k: 'proves', t: 'The cask fraud was about to be exposed by the purchaser\'s own auditors.' }, { k: 'implies', t: 'Tobias Grell was six days from discovery on a matter of £310,000 — before anybody had thought about 2012.' }] },
      { id: 'e35', name: 'Deceased\'s telephone — accessed after death', category: 'digital', where: 'Aldercross House', source: { kind: 'auto', req: 'print:fp8>rosalind' }, docId: 'g22', people: ['rosalind'], summary: 'Unlocked at 23:40, after the body was found and before seizure. Two messages deleted.', detail: 'The handset was on the study desk. Device logs show a successful biometric-bypass PIN unlock at 23:40:16 and two thread deletions at 23:41.\n\nThe deleted threads were recovered. Both are between Eleanor Vance-Hoyt and Nikolai Bortz and concern the sale price. Neither has anything to do with the death.', implications: [{ k: 'implies', t: 'Rosalind Vane interfered with the deceased\'s property after death.' }, { k: 'eliminates', t: 'The deletion as concealment of the killing — the content is commercial.' }] },
      { id: 'e37', name: 'Overheard instruction to the distiller', category: 'testimony', where: 'Long Hall', source: { kind: 'question' }, people: ['tobias', 'fenn'], summary: 'At ~21:14 Eleanor told Grell to meet her at cask 47 "when they start the toast".', detail: 'Fenn Marsh, carrying a tray past the sideboard, heard the chair of the company tell the master distiller: *"Cask forty-seven. When they start the toast, so we\'re not interrupted."*\n\nHe remembers it because he had to reroute around them and because she said it pleasantly, in the tone people use when the thing itself is not pleasant.', implications: [{ k: 'proves', t: 'The meeting in the cellar was arranged by the deceased, with Tobias Grell, for the time of the toast.' }, { k: 'implies', t: 'She chose a moment when the whole house would be looking somewhere else.' }], critical: true },
      { id: 'e38', name: 'Work coat, filling store locker', category: 'physical', where: 'Distillery office', source: { kind: 'auto', req: 'flag:warrant2' }, people: ['tobias'], summary: 'Heavy twill work coat; barley dust and a fine flour dust from the cellar stair on the right cuff and both knees.', detail: 'Recovered under a search authority from the filling store locker of T. Grell.\n\nThe cuffs and knees carry the mill-flour dust that lies on the cellar stair treads, in a distribution consistent with kneeling. The right cuff also carries the tun room rack wax.\n\nHe was wearing it in the photograph timed 21:50:31.', implications: [{ k: 'proves', t: 'Grell was in the cellar and knelt on its stair or floor that evening.' }], critical: true }
    ],

    /* ================= DOCUMENTS ================= */
    documents: [
      {
        id: 'g01', type: 'police-report', title: 'INITIAL SCENE REPORT — NO. 2 CELLAR', ref: 'ALD/1412/A', date: '15 December',
        org: 'POLICE SCOTLAND — GLEN CARRICK', stamp: 'RESTRICTED',
        meta: [['REPORTING', 'Sgt. M. Dunnet'], ['SCENE SECURED', '14 Dec, 22:58'], ['VENTILATED', '14 Dec, 23:04 (fire service)'], ['ATMOSPHERE ON ENTRY', '14.9% CO₂ at 1m; 18.1% at floor']],
        blocks: [
          { h: 'ACCESS AND HAZARD' },
          { p: 'Officers were turned back twice by personal gas monitors. The cellar was force-ventilated by the fire service before the body could be approached. This delayed examination by twenty-three minutes and is noted for the record.' },
          { h: 'STATE OF CONTROLS AS FOUND' },
          {
            table: {
              cols: ['CONTROL', 'STATE AS FOUND', 'NORMAL STATE', 'HOW OPERATED'],
              rows: [
                ['No.2 extraction damper', '[[CLOSED]]', 'Open (interlocked)', 'Rated fob + confirm at panel'],
                ['Door interlock', '[[OVERRIDE ACTIVE]]', 'Armed', 'Rated fob, maintenance menu'],
                ['WB4 blow-off 3-way', '[[ROOM]]', 'Flue', 'Hand wheel, quarter turn, stiff'],
                ['Cellar CO₂ alarm', '[[INHIBITED]]', 'Armed', 'Automatic while override active'],
                ['Cellar door', 'Chocked 40mm', 'Closed, self-latching', 'Oak chock']
              ], flag: [0, 1, 2, 3]
            }
          },
          { h: 'BODY' },
          { p: 'Female, later identified as Eleanor VANCE-HOYT (61). Right lateral position, head towards floor drain, approx. 2m from washback 4. Spectacles recovered [[3.4m from the body, in the direction of the stair]]. Visible injury to the occiput. No disturbance to clothing.' },
          { h: 'PRELIMINARY VIEW' },
          { p: 'Four controls were found in states that each require deliberate operation, three of them requiring either a rated key fob or two hands and a quarter turn. The undersigned does not consider this consistent with an industrial accident and has referred the matter to Division 9.' },
          { sign: 'Sgt. 1187 M. DUNNET — 15 Dec, 02:40.' }
        ]
      },
      {
        id: 'g02', type: 'autopsy', title: 'REPORT OF POST-MORTEM EXAMINATION', ref: 'PM-12-1104', date: '16 December', req: 'lab:k1',
        org: 'DEPARTMENT OF FORENSIC MEDICINE — TAYSIDE', stamp: 'RESTRICTED',
        meta: [['DECEASED', 'VANCE-HOYT, Eleanor — 61 years'], ['PATHOLOGIST', 'Dr. A. Ferreira'], ['CAUSE OF DEATH', '1a. Asphyxia in a carbon-dioxide enriched atmosphere; 2. Depressed fracture of the occipital bone']],
        blocks: [
          { h: 'HEAD INJURY' },
          { p: 'A depressed fracture of the left occipital bone, maximum dimension 44mm, with a [[shallow curved impression]] and inward displacement of 6mm. There is no stellate radiation and no abrasion of the sort produced by a rough or angular surface.' },
          { p: 'The morphology indicates a **rounded, hard, non-abrasive striking face** of approximately 45mm diameter — hardwood, leather or dense polymer. Flagstone produces a stellate fracture with abrasion and does not produce this.' },
          { p: 'Vital reaction at the fracture margins is present and well developed. She survived the blow by a material interval.' },
          { h: 'ASPHYXIAL FINDINGS' },
          {
            table: {
              cols: ['FINDING', 'RESULT', 'INTERPRETATION'],
              rows: [
                ['Conjunctival petechiae', 'Marked, bilateral', 'Asphyxial'],
                ['Pulmonary oedema', 'Present', 'Asphyxial'],
                ['Blood carboxyhaemoglobin', '1.1% (background)', '[[Excludes carbon monoxide]]'],
                ['Blood pH / lactate', 'pH 6.98, lactate 14.2', 'Severe respiratory acidosis'],
                ['Cyanide, opiates, alcohol', 'Not detected / 11 mg%', 'Not contributory'],
                ['Cardiac', 'Mild atheroma, no infarct', 'Not contributory']
              ], flag: [2, 3]
            }
          },
          { h: 'DEFENSIVE INJURY' },
          { p: 'None. No injury to the hands, forearms or fingernails. No material under the nails. She did not see it and did not resist it.' },
          { h: 'CONCLUSION' },
          { p: 'Death resulted from asphyxia in an atmosphere heavily enriched with carbon dioxide. The occipital injury was **not fatal in itself** but would have produced immediate loss of consciousness for a period of minutes, during which she was at floor level, where the gas concentration is highest. The injury was inflicted with a curved implement, from behind, by a second party.' },
          { sign: 'Dr. A. FERREIRA — 16 December.' }
        ]
      },
      {
        id: 'g03', type: 'forensic', title: 'ATMOSPHERIC RECONSTRUCTION — NO. 2 CELLAR', ref: 'FSL/ATM/1219', date: '19 December', req: 'lab:k2',
        org: 'FORENSIC SCIENCE LABORATORY — ENVIRONMENTAL SECTION', dark: true,
        meta: [['ROOM VOLUME', '412 m³'], ['SOURCE', 'Washback 4, day 3, measured 29.6 m³/h CO₂'], ['LEAKAGE', 'Door held 40mm off latch; measured 0.31 ACH'], ['VALIDATION', 'Modelled curve vs. sensor record: ±40 s']],
        blocks: [
          { h: 'MODELLED CONCENTRATION FOLLOWING BLOW-OFF DIVERSION' },
          {
            table: {
              cols: ['ELAPSED', 'CO₂ AT 1 m', 'CO₂ AT FLOOR', 'EFFECT ON A HEALTHY ADULT'],
              rows: [
                ['2 min', '2.8%', '4.1%', 'Increased respiration; discomfort'],
                ['4 min', '5.0%', '7.4%', 'Headache, visual disturbance, dizziness'],
                ['[[9 min]]', '[[10.0%]]', '[[14.1%]]', '[[Loss of consciousness within ~90 s]]'],
                ['14 min', '15.0%', '19.6%', 'Convulsion; death within minutes'],
                ['20 min', '15.2% (plateau)', '19.9%', 'Not survivable']
              ], flag: [2, 3]
            }
          },
          { h: 'NOTES' },
          { p: 'Carbon dioxide at these concentrations is a simple asphyxiant with no odour and no warning. It is **denser than air** and stratifies: a person on the floor is in a materially worse atmosphere than a person standing.' },
          { p: 'A conscious adult who began to feel unwell at four minutes would have had time to reach the stair. [[An unconscious adult at floor level had no possibility of survival from the moment of the diversion.]]' },
          { p: 'The modelled curve corresponds to the site sensor record to within forty seconds throughout, which validates both the model and the sensor.' }
        ]
      },
      {
        id: 'g04', type: 'log', title: 'SITE SECURITY CONTROLLER — FOB EVENT LOG', ref: 'MV/SEC/1412', date: '14 December', dark: true,
        org: 'MARROW & VANE — SITE CONTROLLER (EXPORT)',
        meta: [['FOBS RATED FOR VENT-OVR', 'FOB-01 (GM), FOB-03 (Master Distiller), FOB-07 (Engineering)'], ['EXPORTED BY', 'Duty engineer R. Craik, 15 Dec']],
        blocks: [
          {
            table: {
              cols: ['TIME', 'FOB', 'HOLDER', 'READER', 'FUNCTION'],
              rows: [
                ['18:02:11', 'FOB-03', 'T. Grell', 'Tun room door', 'ACCESS'],
                ['19:14:38', 'FOB-03', 'T. Grell', 'Courtyard door', 'ACCESS'],
                ['20:41:07', 'FOB-11', 'F. Marsh (temp)', 'Service corridor', 'ACCESS'],
                ['21:22:50', 'FOB-11', 'F. Marsh (temp)', 'Wine store', 'ACCESS'],
                ['[[21:39:41]]', '[[FOB-03]]', '[[T. Grell]]', '[[Tun room door]]', '[[ACCESS]]'],
                ['[[21:41:04]]', '[[FOB-03]]', '[[T. Grell]]', '[[No.2 vent panel]]', '[[VENT-OVR — CONFIRMED]]'],
                ['[[21:50:22]]', '[[FOB-03]]', '[[T. Grell]]', '[[Courtyard door]]', '[[ACCESS]]'],
                ['22:44:02', 'FOB-11', 'F. Marsh (temp)', 'Service corridor', 'ACCESS'],
                ['23:01:19', 'FOB-07', 'Engineering', 'No.2 vent panel', 'OVR-CLEAR (fire service)']
              ], flag: [4, 5, 6]
            }
          },
          { h: 'ENGINEER\'S NOTE' },
          { p: 'FOB-01 has not been presented at any reader on this site since **09 December** (holder abroad). FOB-07 was signed out of the workshop safe at 23:00 by the duty engineer at the request of the fire service and not before.' },
          { p: 'The VENT-OVR function requires the fob to be held at the reader, a menu selection, and the confirm button to be pressed and held for three seconds. It [[cannot be triggered accidentally]] and it simultaneously inhibits the cellar gas alarm.' }
        ]
      },
      {
        id: 'g05', type: 'memo', title: 'INTERNAL INCIDENT REPORT — LOST ACCESS FOB', ref: 'MV-SEC-0489', date: 'Dated 9 December',
        org: 'MARROW & VANE DISTILLERY — SECURITY', stamp: 'QUESTIONED',
        meta: [['FORM REFERENCE', 'MV-SEC-0489'], ['DATED', '9 December'], ['SUBMITTED BY', 'T. Grell, Master Distiller'], ['FOUND IN FILE', '16 December']],
        blocks: [
          { h: 'REPORT' },
          { p: 'I wish to report the loss of access fob FOB-03, which I believe I mislaid in the filling store on or about the above date. I have searched the filling store, the tun room and my vehicle without success. Please arrange a replacement at your convenience.' },
          { sign: 'Signed: T. GRELL — Master Distiller.\nReceived by: (no receipt stamp)\nReplacement issued: (no entry)' },
          { h: 'INVESTIGATOR\'S NOTE' },
          { p: 'No replacement fob was ever issued or requested again. The master distiller performed his ordinary duties on 10, 11, 12 and 13 December, all of which require a fob, and FOB-03 appears at readers on each of those days.' }
        ]
      },
      {
        id: 'g06', type: 'log', title: 'STATIONERY REFERENCE BLOCK — ISSUE SCHEDULE', ref: 'MV/ADM/REF', date: 'Current year',
        org: 'MARROW & VANE — OFFICE ADMINISTRATION',
        blocks: [
          { p: 'Internal forms are supplied pre-printed and sequentially numbered by Kelbourne Stationers (Perth) in blocks of fifty. Each block is logged into use on the day it is opened.' },
          {
            table: {
              cols: ['BLOCK', 'DELIVERED', 'OPENED / IN USE FROM', 'SIGNED'],
              rows: [
                ['MV-SEC-0351 – 0400', '04 May', '09 May', 'J. Prue'],
                ['MV-SEC-0401 – 0450', '18 Oct', '22 Oct', 'J. Prue'],
                ['[[MV-SEC-0451 – 0500]]', '[[16 December]]', '[[17 December]]', '[[J. Prue]]'],
                ['MV-SEC-0501 – 0550', 'Not yet delivered', '—', '—']
              ], flag: [2]
            }
          },
          { h: 'ADMINISTRATOR\'S STATEMENT — J. PRUE' },
          { p: '*"The 0451 block came in on the sixteenth. I opened it on the seventeenth because I ran out of the old one. Before that there was no such form in this building. I would stake my job on it — I sign every block in and I have done for eleven years."*' },
          { p: 'A form bearing reference [[MV-SEC-0489]] and dated 9 December is therefore impossible. On 9 December that sheet of paper had not been printed, delivered, or opened.' }
        ]
      },
      {
        id: 'g07', type: 'log', title: 'PROCESS DATALOGGER — WASHBACK 4 GRAVITY', ref: 'MV/SCADA/WB4', date: '14 December', dark: true,
        org: 'MARROW & VANE — SCADA EXPORT (30 s INTERVAL, ABRIDGED)',
        blocks: [
          {
            table: {
              cols: ['TIME', 'SPECIFIC GRAVITY', 'TEMP °C', 'NOTE'],
              rows: [
                ['12:00', '1.038', '30.1', 'Day 3 begins'],
                ['15:00', '1.031', '31.4', ''],
                ['17:00', '1.026', '32.0', ''],
                ['[[19:08]]', '[[1.021]]', '32.2', '[[Value recorded by hand in the log against 21:40]]'],
                ['20:00', '1.019', '32.1', ''],
                ['21:00', '1.016', '31.9', ''],
                ['[[21:40]]', '[[1.014]]', '31.8', '[[Actual value at the logged time]]'],
                ['23:00', '1.011', '31.4', '']
              ], flag: [3, 6]
            }
          },
          { h: 'NOTE' },
          { p: 'Specific gravity in a fermenting wash falls monotonically. A value of 1.021 occurs **once**, at approximately 19:08. It cannot recur at 21:40 and it cannot be read at 21:40 by any instrument.' },
          { p: 'The automated logger has run continuously since 2019 and its calibration certificate is current. It is not consulted by the tun room staff, who work from the hand log.' }
        ]
      },
      {
        id: 'g07b', type: 'log', title: 'PROCESS DATALOGGER — PLANT STATE EVENTS', ref: 'MV/SCADA/EVT', date: '14 December', dark: true,
        org: 'MARROW & VANE — SCADA EVENT EXPORT',
        blocks: [
          {
            pre: '14-12  21:39:58  DOOR   No.2 cellar door contact  CLOSED->OPEN (chocked)\n' +
              '14-12  [[21:41:12  DAMP   No.2 extraction damper    OPEN->CLOSED  (OVERRIDE ACTIVE)]]\n' +
              '14-12  21:41:12  ALRM   No.2 CO2 alarm            ARMED->INHIBITED (by override)\n' +
              '14-12  [[21:47:06  VALV   WB4 blow-off 3-way        FLUE->ROOM]]\n' +
              '14-12  21:49:30  GAS    No.2 CO2                  5.1%\n' +
              '14-12  [[21:53:44  GAS    No.2 CO2                  10.0%   (alarm inhibited)]]\n' +
              '14-12  21:58:12  GAS    No.2 CO2                  13.4%\n' +
              '14-12  22:02:19  GAS    No.2 CO2                  15.2%   plateau\n' +
              '14-12  22:41:55  DOOR   No.2 cellar door contact  OPEN (person present)\n' +
              '14-12  23:01:19  DAMP   Override cleared, damper  CLOSED->OPEN\n' +
              '14-12  23:04:50  VENT   Forced ventilation        START'
          },
          { h: 'NOTE' },
          { p: 'The six minutes between the damper closing and the blow-off diversion are consistent with a person crossing the cellar floor, doing something else, and returning to the valve.' },
          { p: 'The alarm inhibition is automatic and unavoidable while the override is active. It is a maintenance feature. Its consequence here was that nothing in the building called for help.' }
        ]
      },
      {
        id: 'g08', type: 'log', title: 'TUN ROOM HYDROMETER LOG — EXTRACT', ref: 'MV/TUN/HYD', date: '14 December',
        org: 'MARROW & VANE — HAND LOG (KEPT SINCE 1971)',
        blocks: [
          {
            table: {
              cols: ['TIME', 'VESSEL', 'SG', 'TEMP', 'INITIALS'],
              rows: [
                ['09:40', 'WB4', '1.042', '29.8', 'T.G.'],
                ['11:40', 'WB4', '1.039', '30.2', 'T.G.'],
                ['13:40', 'WB4', '1.034', '31.0', 'A.M.'],
                ['15:40', 'WB4', '1.030', '31.5', 'A.M.'],
                ['17:40', 'WB4', '1.025', '32.0', 'T.G.'],
                ['19:40', 'WB4', '1.020', '32.2', 'T.G.'],
                ['[[21:40]]', '[[WB4]]', '[[1.021]]', '31.9', '[[T.G.]]']
              ], flag: [6]
            }
          },
          { h: 'OBSERVATION' },
          { p: 'The entry at 21:40 records a gravity [[higher than the entry two hours before it]]. Fermentation does not run backwards. Either the reading is wrong, the instrument is wrong, or the entry was not made at the time it claims.' },
          { p: 'The hydrometer from the tun room was tested and is accurate to ±0.001.' }
        ]
      },
      {
        id: 'g09', type: 'permit', title: 'VENTILATION SERVICE SHEET 2012 — CONTRACTOR CARBON', ref: 'FVS/2012/0338-C', date: '28 March 2012',
        org: 'FERNGATE VENTILATION SERVICES LTD — RETAINED COPY', stamp: 'ORIGINAL',
        meta: [['SITE', 'Marrow & Vane, Glen Carrick'], ['ENGINEER', 'D. Whyte'], ['VISIT', '28 March 2012'], ['PROVENANCE', 'Contractor file; returned to site with 2013 archive transfer']],
        blocks: [
          { h: 'SECTION 4 — NO. 2 FERMENTATION CELLAR' },
          { p: '*"Extraction interlock [[found bypassed at panel (link fitted)]]. Removed link, function tested, interlock restored to normal operation. Bypass reported by site as intentional — temperature control during fermentation. Advised site in strongest terms. Site rep initials: [[T.G.]]"*' },
          { h: 'SECTION 5 — GENERAL' },
          { p: 'All other extraction serviced and found correct. Next service due March 2013.' },
          { sign: 'Engineer: D. WHYTE. Site representative: T. GRELL.\nCarbon retained by contractor per company procedure.' },
          { h: 'INVESTIGATOR\'S NOTE' },
          { p: 'This visit took place **two days after Peter Hoyt died in this cellar**. The interlock that would have prevented that death was found disabled by a physical link fitted at the panel.' }
        ]
      },
      {
        id: 'g10', type: 'permit', title: 'VENTILATION SERVICE SHEET 2012 — SITE FILE COPY', ref: 'FVS/2012/0338', date: '28 March 2012',
        org: 'MARROW & VANE — MAINTENANCE FILE', stamp: 'ALTERED',
        blocks: [
          { h: 'SECTION 4 — NO. 2 FERMENTATION CELLAR' },
          { p: '*"Extraction interlock function tested, correct."*' },
          { h: 'QUESTIONED DOCUMENT EXAMINATION' },
          {
            table: {
              cols: ['FEATURE', 'FINDING'],
              rows: [
                ['Typeface, section 4', '[[Does not match]] remainder of form — different machine'],
                ['Baseline alignment', 'Section 4 line sits 0.4mm high'],
                ['Carbon impression, reverse', '[[Corresponds to the contractor wording, not the face text]]'],
                ['Indentation analysis (ESDA)', 'Recovers "found bypassed at panel" beneath the substituted line'],
                ['Paper', 'Same stock; single sheet, not a re-type of the whole form']
              ], flag: [0, 2, 3]
            }
          },
          { p: 'The conclusion is unavoidable: one line of this form was removed and retyped. The reverse of the sheet still carries the carbon impression of the words that were taken off the front.' },
          { sign: 'Questioned Documents — R. Iyer, 20 December.' }
        ]
      },
      {
        id: 'g11', type: 'police-report', title: 'INQUEST SUMMARY — PETER HOYT (2012)', ref: 'FAI/2012/GC-14', date: 'July 2012',
        org: 'SHERIFF COURT — FATAL ACCIDENT INQUIRY (SUMMARY)',
        meta: [['DECEASED', 'HOYT, Peter — 58'], ['DATE OF DEATH', '26 March 2012'], ['PLACE', 'No. 2 fermentation cellar, Marrow & Vane'], ['DETERMINATION', 'Narrative — ischaemic heart disease']],
        blocks: [
          { h: 'CIRCUMSTANCES' },
          { p: 'The deceased was found at floor level in the No. 2 cellar at approximately 07:20 by two employees, who [[carried him to the courtyard before summoning assistance]]. He was pronounced at 07:55.' },
          { h: 'MEDICAL EVIDENCE' },
          { p: 'Post-mortem recorded moderate coronary atheroma. [[No estimation of asphyxial gases was requested or performed.]] The pathologist noted that the deceased had been removed from the locus before examination and that he could offer no opinion on the atmosphere in which death occurred.' },
          { h: 'ENGINEERING EVIDENCE' },
          { p: 'The court was told that the extraction system had been inspected on 28 March and certified as operating correctly. The certificate produced to the court was the [[site file copy]] of the Ferngate service sheet.' },
          { h: 'DETERMINATION' },
          { p: 'Narrative determination. No finding of fault. No recommendation made.' },
          { h: 'INVESTIGATOR\'S NOTE, DECEMBER' },
          { p: 'The certificate relied upon by that court was not the document the engineer wrote.' }
        ]
      },
      {
        id: 'g12', type: 'letter', title: 'COVERING LETTER — GLEN CARRICK HERITAGE TRUST', ref: 'GCHT/EL/1112', date: '11 December',
        org: 'GLEN CARRICK HERITAGE TRUST — ARCHIVE DIGITISATION',
        meta: [['FROM', 'Dr. S. Halim, Archivist'], ['TO', 'Mrs E. Vance-Hoyt, Chair'], ['ENCLOSED', 'Photocopy, Ferngate service sheet FVS/2012/0338-C']],
        blocks: [
          { p: 'Dear Eleanor,' },
          { p: 'Two things from box 41, which is the 2011–13 maintenance material.' },
          { p: 'The first is that the box contains Ferngate\'s **own carbon copy** of the March 2012 service, returned to you with their archive in 2013. I would not normally trouble you with a service sheet.' },
          { p: 'The second is that [[it does not say the same thing as the copy in your maintenance file]], and the difference is in the section about the No. 2 cellar interlock. Given the date of that visit I did not feel able to simply scan it and move on.' },
          { p: 'Both are enclosed. I have not mentioned this to anyone else and I will not. Telephone me when you have read them.' },
          { sign: 'S. Halim.' },
          { h: 'INVESTIGATOR\'S NOTE' },
          { p: 'Telephone records confirm a call from Dr. Halim to the deceased on 14 December at [[20:50]], lasting nine minutes. Dr. Halim states the deceased told her she "would deal with it tonight, quietly, and then properly on Monday".' }
        ]
      },
      {
        id: 'g13', type: 'bank', title: 'CHEQUE 100431 — SIGNATURE EXAMINATION', ref: 'QD/1219/CHQ', date: '21 November', req: 'e22',
        org: 'QUESTIONED DOCUMENTS — SIGNATURE COMPARISON',
        blocks: [
          { table: { cols: ['ITEM', 'DETAIL'], rows: [['Instrument', 'Cheque 100431, personal account of E. Vance-Hoyt'], ['Amount', '£30,000.00'], ['Payee', 'J. HOYT'], ['Presented', '21 November — honoured'], ['Signature', '[[Simulated — not the account holder]]']] } },
          { p: 'The questioned signature reproduces the overall design of the genuine signature but shows tremor at the initial stroke, a blunt terminal, and a [[pen lift within the surname]] that does not occur in any of forty-one specimens.' },
          { p: 'Comparison against known writing of Julian HOYT shows correspondence in the formation of the capital V and in the characteristic terminal hesitation. The examiner\'s opinion is **strong support** for Julian Hoyt as the writer.' },
          { p: 'The deceased identified the cheque as forged on 28 November and instructed her solicitor in writing to "leave it for the moment". She had not reported it.' }
        ]
      },
      {
        id: 'g14', type: 'letter', title: 'FORMAL DEMAND — CARRICK BRIDGING FINANCE', ref: 'CBF/JH/1121', date: '2 December', req: 'e21',
        org: 'CARRICK BRIDGING FINANCE LTD',
        blocks: [
          { p: 'Dear Mr Hoyt,' },
          { p: 'Account 8842. Principal and accrued interest outstanding: **£74,180.00**. Instalments due 1 November and 1 December remain unpaid.' },
          { p: 'Unless the arrears are remedied within seven days we will proceed as set out in clause 9 of the facility agreement, and you will appreciate that clause 9 provides for us to approach the guarantor.' },
          { sign: 'For and on behalf of Carrick Bridging Finance Ltd.' },
          { h: 'NOTE' },
          { p: 'No guarantor is named in the executed agreement. Mr Hoyt had represented at the time of drawdown that his stepmother would stand behind the facility. She had not agreed to and did not know of it.' }
        ]
      },
      {
        id: 'g15', type: 'manifest', title: 'CASK LEDGER RECONCILIATION — AGED STOCK', ref: 'MV/WHS/REC', date: '18 December',
        org: 'MARROW & VANE — WAREHOUSE RECONCILIATION (INVESTIGATOR PREPARED)',
        blocks: [
          { p: 'Cross-reference of the cask ledger fill dates against the cooperage marks physically stamped on the cask heads.' },
          {
            table: {
              cols: ['CASK', 'LEDGER FILL', 'COOPERAGE MARK', 'MARK IN USE FROM', 'DISPOSAL', 'REALISED'],
              rows: [
                ['[[47]]', '1978', 'Kelso & Renn (crown)', '[[1991]]', 'Held', '—'],
                ['[[112]]', '1978', 'Kelso & Renn (crown)', '[[1991]]', '2019', '£28,400'],
                ['[[118]]', '1978', 'Kelso & Renn (crown)', '[[1991]]', '2020', '£31,100'],
                ['[[121]]', '1978', 'Speyburn Cooperage 3-bar', '[[1994]]', '2021', '£26,900'],
                ['[[140]]', '1978', 'Speyburn Cooperage 3-bar', '[[1994]]', '2022', '£33,600'],
                ['203', '1996', 'Speyburn Cooperage 3-bar', '1994', '2022', '£4,100'],
                ['[[+ 6 further]]', '1978', 'post-1991 marks', '—', '2019–24', '£189,900']
              ], flag: [0, 1, 2, 3, 4, 6]
            }
          },
          { p: 'Eleven casks represented as 1978 fill carry cooperage marks that did not exist in 1978. Aggregate realised on the misdescribed disposals: **approximately £310,000**.' },
          { p: 'Re-documentation in the ledger is in a single hand. Warehouse authority for re-documentation rests with the master distiller.' }
        ]
      },
      {
        id: 'g16', type: 'memo', title: 'PERSONNEL FILE NOTE — T. GRELL', ref: 'MV/HR/2012/03', date: '15 March 2012', req: 'e32',
        org: 'MARROW & VANE — PERSONNEL (FILE COPY, NOT ESCALATED)',
        blocks: [
          { h: 'NOTE OF INFORMAL DISCUSSION' },
          { p: '*"Spoke to T.G. again about the No.2 interlock. He maintains the extraction pulls the temperature down and he cannot hold 32° with it running. I have told him plainly that [[if I find it linked out again I will have to treat it formally]]. He says he understands. Third time. I do not want to lose him but I am not going to have somebody killed over a degree and a half."*' },
          { sign: 'P.H. — 15 March.' },
          { h: 'INVESTIGATOR\'S NOTE' },
          { p: 'The author of this note died in that cellar [[eleven days later]]. The note was never escalated, never actioned, and remained in a personnel file that Eleanor Vance-Hoyt is not recorded as having opened until this year.' }
        ]
      },
      {
        id: 'g17', type: 'log', title: 'TERRACE PHOTOGRAPHS — METADATA SCHEDULE', ref: 'DIG/1412/TER', date: '14 December', dark: true,
        org: 'DIGITAL FORENSICS — GUEST HANDSET EXTRACTIONS',
        blocks: [
          {
            table: {
              cols: ['#', 'CAPTURED', 'SOURCE', 'PERSONS IN FRAME', 'BACKGROUND'],
              rows: [
                ['1', '21:28:44', 'Guest A', 'Vane, Bortz (bg)', 'Terrace balustrade'],
                ['2', '21:33:02', 'Guest C', 'Vane (bg)', 'Terrace'],
                ['3', '21:41:19', 'Guest A', 'Vane, Bortz (bg)', 'Terrace, courtyard door visible'],
                ['4', '21:46:55', 'Guest D', 'Bortz (bg)', 'Terrace'],
                ['[[5]]', '[[21:50:31]]', '[[Guest B]]', 'Two guests', '[[Courtyard door — man in work coat crossing]]'],
                ['6', '21:57:40', 'Guest C', 'Vane, Bortz (bg)', 'Terrace'],
                ['7', '22:02:58', 'Guest A', 'Vane (bg)', 'Terrace']
              ], flag: [4]
            }
          },
          { p: 'Capture metadata intact on all seven; four independent devices; no evidence of alteration.' },
          { p: 'Frame 5 shows a male figure in a heavy pale work coat crossing the courtyard from the direction of the cellar stair towards the tun room. Height estimate from the door frame: **178–184 cm**. Facial detail insufficient.' }
        ]
      },
      {
        id: 'g18', type: 'permit', title: 'COMPANIES REGISTER EXTRACT', ref: 'SC-748812', date: '3 November', req: 'e24',
        org: 'REGISTER OF COMPANIES — EXTRACT',
        blocks: [
          { table: { cols: ['FIELD', 'VALUE'], rows: [['Company', 'VANE & MARROW CONSULTING LTD'], ['Number', 'SC748812'], ['Incorporated', '3 November'], ['Director', 'OSEI, Amara — sole'], ['Registered office', 'Residential — director\'s address'], ['SIC', '70229 — Management consultancy']] } },
          { p: 'First filing names two trade customers of Marrow & Vane Distillery Ltd as prospective clients. No trading activity recorded to date.' },
          { p: 'The name is a transposition of the employer\'s, which is either provocation or a failure of imagination.' }
        ]
      },
      {
        id: 'g19', type: 'manifest', title: 'ATTENDANCE, SEATING AND STAFF OBSERVATIONS', ref: 'ALD/1412/ATT', date: '14 December',
        org: 'DIVISION 9 — COMPILED FROM ELEVEN STAFF STATEMENTS',
        blocks: [
          {
            table: {
              cols: ['PERSON', '21:15', '21:30', '21:40', '21:50', '22:00', 'BASIS'],
              rows: [
                ['E. Vance-Hoyt', 'Long Hall', 'Long Hall', '[[CELLAR]]', '[[CELLAR]]', '[[CELLAR]]', 'CCTV to stair 21:36'],
                ['[[T. Grell]]', 'Long Hall', 'Long Hall', '[[ABSENT]]', '[[ABSENT]]', 'Long Hall', '[[Out 21:38, in 21:52]]'],
                ['J. Hoyt', 'Corridor', 'Wine store', 'Wine store', 'Gate lodge', 'Gate lodge', 'Fob + two staff'],
                ['R. Vane', 'Long Hall', 'Terrace', 'Terrace', 'Terrace', 'Terrace', 'Photographs ×5'],
                ['N. Bortz', 'Long Hall', 'Terrace', 'Terrace', 'Terrace', 'Terrace', 'Photographs ×4'],
                ['A. Osei', 'Long Hall', 'Estate office', 'Estate office', 'Estate office', 'Estate office', 'Bridge log, spoke 21:44'],
                ['F. Marsh', 'Hall/corridor', 'Corridor', 'Hall', 'Corridor', 'Hall', 'Staff, continuous']
              ], flag: [0, 1]
            }
          },
          { h: 'EVENTS MANAGER\'S OBSERVATION' },
          { p: 'F. Marsh was watching for the master distiller because he was billed to speak immediately after the toast. He is clear: *"He went out the service door at twenty to, near enough, and he wasn\'t back until they were already pouring. I remember because I had to move his card."*' }
        ]
      },
      {
        id: 'g20', type: 'log', title: 'CONFERENCE BRIDGE — PARTICIPANT AND SPEAKER LOG', ref: 'BRG/1412/SG', date: '14 December', dark: true,
        org: 'CONFERENCING PLATFORM — DISCLOSURE EXPORT',
        blocks: [
          {
            pre: 'BRIDGE  4471-882  "MV / Tanaka-Sim distribution"\n' +
              'PARTICIPANT           JOINED     LEFT       DURATION\n' +
              'Tanaka, H (SG)        21:22:10   22:31:04   1:08:54\n' +
              'Sim, L (SG)           21:23:47   22:31:04   1:07:17\n' +
              '[[Osei, A (UK)          21:25:02   22:26:41   1:01:39]]\n' +
              'Beattie, R (UK)       21:26:55   22:12:30   0:45:35\n\n' +
              'SPEAKER ACTIVITY — Osei, A\n' +
              '  21:26:40 – 21:27:15   (0:35)\n' +
              '  [[21:44:02 – 21:47:11   (3:09)]]\n' +
              '  [[21:58:20 – 22:04:44   (6:24)]]\n' +
              '  22:19:03 – 22:24:50   (5:47)\n\n' +
              'ENDPOINT: estate office fixed line. No hold, no mute-and-leave, no reconnect.'
          },
          { p: 'The estate office is 140 metres from the cellar stair by the only available route, through a courtyard door which would have generated a fob event. No such event exists for Osei.' }
        ]
      },
      {
        id: 'g21', type: 'memo', title: 'KESTREL SPIRITS — DUE DILIGENCE MEMORANDUM (EXTRACT)', ref: 'KSG/DD/MV-11', date: '6 December', req: 'e25',
        org: 'KESTREL SPIRITS GROUP — INTERNAL', stamp: 'COMMERCIAL',
        blocks: [
          { h: 'ITEM 11 — AGED INVENTORY' },
          { p: '*"Eleven casks represented in the ledger as 1978 fill [[cannot be substantiated against physical cooperage evidence]]. Our surveyor reports cooperage marks post-dating the stated fill by thirteen to sixteen years. We would require this to be resolved to our satisfaction, or the aged stock excluded from the valuation, before completion.\n\nWe note that five comparable casks have already been disposed of by the company on the same representation since 2019. If that representation is unsound the exposure is not limited to valuation."*' },
          { p: 'Circulated internally 6 December. **Copied to E. Vance-Hoyt on 8 December.**' },
          { h: 'INVESTIGATOR\'S NOTE' },
          { p: 'On 8 December the deceased learned that the aged stock was misdescribed. On 11 December she learned that the 2012 ventilation record had been altered. Both matters lead to the same man, and she had six days to think about it.' }
        ]
      },
      {
        id: 'g22', type: 'log', title: 'HANDSET ACCESS LOG — DECEASED', ref: 'DIG/1412/EVH', date: '14–15 December', dark: true, req: 'e35',
        org: 'DIGITAL FORENSICS — DEVICE EXAMINATION',
        blocks: [
          {
            pre: '14-12  20:50:11  CALL IN   S. Halim (GCHT)         00:09:04\n' +
              '14-12  21:12:40  SCREEN    unlock (owner biometric)\n' +
              '14-12  21:14:02  SCREEN    lock\n' +
              '14-12  22:41:00  —         device stationary, study desk\n' +
              '14-12  [[23:40:16  SCREEN    unlock (PIN — 3rd attempt)]]\n' +
              '14-12  [[23:41:02  APP       thread delete ×2 (recovered)]]\n' +
              '14-12  23:41:55  SCREEN    lock\n' +
              '15-12  00:20:00  SEIZED'
          },
          { h: 'RECOVERED CONTENT' },
          { p: 'Both deleted threads are with N. Bortz and concern the offer price and a disagreement about the treatment of the aged stock. Nothing in either thread relates to the death.' },
          { p: 'The unlock at 23:40 succeeded on a third PIN attempt, one hour after the body was found. Fingermarks on the handset are identified below.' }
        ]
      }
    ],

    /* ================= FORENSICS ================= */
    forensics: [
      {
        id: 'k1', kind: 'pathology', title: 'Post-mortem examination', req: 'e01',
        requestNote: 'Instruct full examination including asphyxial gas assessment.',
        fields: [['CAUSE 1a', 'Asphyxia, CO₂-enriched atmosphere'], ['CAUSE 2', 'Depressed occipital fracture (non-fatal)'], ['WOUND PROFILE', '44mm, **curved, non-abrasive** striking face'], ['VITAL REACTION', 'Present and developed — she survived the blow'], ['DEFENSIVE INJURY', 'None'], ['CARBOXYHAEMOGLOBIN', '1.1% — excludes carbon monoxide']],
        confidence: 0.95,
        note: 'A flagstone floor produces a stellate fracture with abrasion. This is a rounded wooden face, swung.'
      },
      {
        id: 'k2', kind: 'environmental', title: 'Atmospheric reconstruction of the cellar', req: ['e03', 'e04'],
        requestNote: 'Model the room from the plant state as found.',
        reveals: ['e36'],
        fields: [['ROOM', '412 m³, stone, one door'], ['SOURCE', 'WB4 day 3 — 29.6 m³/h CO₂'], ['10% CO₂ AT 1 m', '**9 minutes**'], ['15% (PLATEAU)', '14 minutes'], ['MODEL vs SENSOR', 'Agreement within 40 seconds'], ['SURVIVABILITY, UNCONSCIOUS AT FLOOR', 'Nil']],
        confidence: 0.93,
        note: 'The person who opened that valve had between eight and nine minutes to be somewhere else. They used six.'
      },
      {
        id: 'k3', kind: 'weapon', title: 'Weapon comparison and DNA — bung mallet', req: 'e06',
        requestNote: 'Compare the recovered mallet to the wound and examine for biological material.',
        reveals: ['e33'],
        fields: [['STRIKING FACE', '46mm, crowned, beech'], ['SUPERIMPOSITION', 'Match — diameter, curvature, rim chip reproduced in wound margin'], ['SURFACE', 'Wet-cleaned, detergent traces'], ['DNA AT 4 mm DEPTH', '**Full profile — matches the deceased**'], ['OTHER PROFILES', 'None recoverable from the head']],
        confidence: 0.98,
        note: 'You can wash the outside of a beech mallet. You cannot wash the inside of it.'
      },
      {
        id: 'k4', kind: 'trace', title: 'Trace examination — mallet handle', req: 'e06',
        requestNote: 'Examine the handle for occupational and contact trace.',
        reveals: ['e34'],
        fields: [['DEPOSIT', 'Barley mill dust; copper polish; tun room rack beeswax'], ['OVERLYING FIBRES', 'Heavy cotton twill, natural — work coat'], ['DINNER-SUITING FIBRES', '**None**'], ['SILK / EVENING FABRICS', 'None'], ['GLOVE MARKS', 'Absent — bare hand over existing deposit']],
        confidence: 0.79,
        note: 'Two hundred people in that house were dressed for a party. The handle says the person holding it was not.'
      },
      {
        id: 'k5', kind: 'documents', title: 'Questioned document — 2012 service sheets', req: ['e27', 'e28'],
        requestNote: 'Compare the contractor carbon against the site file copy.',
        fields: [['TYPEFACE, SECTION 4', 'Site copy does not match remainder of form'], ['BASELINE', 'Substituted line sits 0.4mm high'], ['REVERSE CARBON IMPRESSION', '**Corresponds to contractor wording**'], ['ESDA INDENTATION', 'Recovers "found bypassed at panel"'], ['CONCLUSION', 'One line removed and retyped after execution']],
        confidence: 0.97,
        note: 'He took the words off the front of the page. He could not take them off the back.'
      },
      {
        id: 'k6', kind: 'documents', title: 'Questioned document — lost fob report', req: ['e14', 'e15'],
        requestNote: 'Test the internal report against the stationery issue schedule.',
        flags: ['warrant2'],
        fields: [['FORM REFERENCE', 'MV-SEC-0489'], ['BLOCK', 'MV-SEC-0451–0500'], ['BLOCK DELIVERED', '16 December'], ['BLOCK OPENED', '17 December'], ['DATE ON FORM', '**9 December**'], ['CONCLUSION', 'Back-dated by not less than eight days']],
        confidence: 0.99,
        note: 'A forgery defeated by a stationery ledger. This authorises a search of his locker and vehicle.'
      },
      {
        id: 'k7', kind: 'trace', title: 'Garment examination — work coat', req: 'e38',
        requestNote: 'Examine the seized work coat for scene-associated trace.',
        fields: [['CUFFS', 'Mill flour dust matching cellar stair treads'], ['KNEES', 'Same dust, **distribution consistent with kneeling**'], ['RIGHT CUFF', 'Tun room rack beeswax'], ['FIBRE COMPARISON', 'Matches fibres recovered from mallet handle'], ['BLOOD', 'Not detected — consistent with a single blow to a covered scalp']],
        confidence: 0.88,
        note: 'The dust on the knees is the difficult part to explain. Nobody kneels in a cellar they have not been in.'
      }
    ],

    /* ================= FINGERPRINTS ================= */
    prints: {
      samples: [
        { suspectId: 'victim', code: 'AF-20' }, { suspectId: 'tobias', code: 'AF-21' },
        { suspectId: 'julian', code: 'AF-22' }, { suspectId: 'rosalind', code: 'AF-23' },
        { suspectId: 'amara', code: 'AF-24' }, { suspectId: 'nikolai', code: 'AF-25' },
        { suspectId: 'fenn', code: 'AF-26' }
      ],
      unknown: [
        { id: 'fp1', item: 'Bung mallet — handle', surface: 'Beech', quality: 'partial', match: 'tobias', req: 'e06', note: 'Two fingers and a partial palm on the shaft.', caution: 'He is the master distiller. His prints are on every tool in that building and have been for twenty-two years. This proves nothing by itself and he will say so.' },
        { id: 'fp2', item: 'Blow-off valve wheel', surface: 'Painted cast iron', quality: 'poor', match: null, req: 'e04', note: 'Smeared, no ridge detail. Consistent with a gloved or coat-sleeved hand.' },
        { id: 'fp3', item: 'Ventilation panel confirm button', surface: 'Stainless', quality: 'poor', match: null, req: 'e03', note: 'Wiped. A clean stainless button on a filthy panel is itself a finding.' },
        { id: 'fp4', item: 'Cask 47 — bung and wax seal', surface: 'Oak / wax', quality: 'full', match: 'victim', req: 'e17', note: 'She drew the sample herself. She was checking the cask before she confronted him.' },
        { id: 'fp5', item: 'Oak door chock', surface: 'Oak', quality: 'full', match: 'fenn', req: 'e05', note: 'Several impressions, in the position of placing.' },
        { id: 'fp6', item: '1978 Reserve rack, wine store', surface: 'Varnished pine', quality: 'partial', match: 'julian', req: 'e29', note: 'On the shelf edge where a bottle is drawn out.' },
        { id: 'fp7', item: 'Archive envelope — inner document', surface: 'Paper (ninhydrin)', quality: 'full', match: 'tobias', req: 'e26', reveals: [], flags: ['grell_saw_sheet'], note: 'A thumb and forefinger on the photocopied service sheet, in the position of holding a page up to read it.', caution: 'This document reached the house on 11 December and never left the study. He has held it.' },
        { id: 'fp8', item: 'Deceased\'s handset — rear glass', surface: 'Glass', quality: 'full', match: 'rosalind', req: 'e01', note: 'Recent, over the deceased\'s own marks.' },
        { id: 'fp9', item: 'Silver salver, wrapped', surface: 'Silver', quality: 'full', match: 'fenn', req: 'e30', note: 'Unmistakable.' }
      ]
    },

    /* ================= TESTIMONIES ================= */
    testimonies: [
      {
        id: 'v_tobias', suspectId: 'tobias', taken: 'FIRST ACCOUNT', ref: 'ST/TG/01', classification: 'FALSE',
        text: 'I stepped out about twenty to, went across to the tun room and took a gravity on four. It\'s in the book. Then I came back for the toast because I was speaking after it. I wasn\'t down in the cellar. I hadn\'t been down there since Tuesday. Eleanor and I got on the way you do after twenty years — we didn\'t have to like each other, we had to make whisky.',
        contradictedBy: [
          { req: 'e09', ev: 'e09', t: 'The gravity he recorded at 21:40 occurred at 19:08. The log entry was written from memory afterwards.' },
          { req: 'e13', ev: 'e13', t: 'His fob overrode the No. 2 ventilation at 21:41:04 — a function requiring a menu selection and a three-second confirm.' },
          { req: 'e19', ev: 'e19', t: 'A size 11 work boot descended the cellar stair after her and ascended again.' },
          { req: 'e37', ev: 'e37', t: 'The deceased arranged to meet him at cask 47 during the toast. He was told where to be.' }
        ]
      },
      {
        id: 'v_julian', suspectId: 'julian', taken: 'FIRST ACCOUNT', ref: 'ST/JH/01', classification: 'MISLEADING',
        text: 'I was circulating. I don\'t know who with. It was a party — you talk to forty people and remember none of them. I certainly wasn\'t anywhere near the cellar. And whatever anybody\'s told you about money, Eleanor and I were absolutely fine.',
        contradictedBy: [
          { req: 'e21', ev: 'e21', t: 'He owed £74,180 under formal demand, having falsely represented that she stood behind the facility.' },
          { req: 'e22', ev: 'e22', t: 'He forged her signature on a cheque for £30,000 three weeks before her death, and she knew.' },
          { req: 'e29', ev: 'e29', t: 'His fob opened the wine store at 21:22 and three bottles left the 1978 row.' }
        ]
      },
      {
        id: 'v_rosalind', suspectId: 'rosalind', taken: 'FIRST ACCOUNT', ref: 'ST/RV/01', classification: 'OMISSION',
        text: 'I was on the terrace from about half past nine with Mr Bortz, discussing the visitor centre. I did not go inside again until the toast was called. My sister and I were not close but we were not at war either, whatever Julian has been telling you.',
        contradictedBy: [
          { req: 'e23', ev: 'e23', t: 'The terrace is confirmed. What is omitted is what the two of them were discussing, and for how many months.' },
          { req: 'e35', ev: 'e35', t: 'At 23:40, an hour after the body was found, she unlocked the deceased\'s telephone and deleted two message threads.' }
        ],
        note: 'Almost everything she says is true. The shape of it is a lie.'
      },
      {
        id: 'v_amara', suspectId: 'amara', taken: 'FIRST ACCOUNT', ref: 'ST/AO/01', classification: 'TRUTHFUL',
        text: 'I left the hall at twenty past nine for a call to Singapore that had been in the diary for three weeks. I joined at 21:25 and left at 22:26. I spoke twice at length. There will be a log of all of it, and I would rather you looked at the log than took my word.',
        contradictedBy: [],
        note: 'The only person in this file who asked to be checked.'
      },
      {
        id: 'v_nikolai', suspectId: 'nikolai', taken: 'FIRST ACCOUNT', ref: 'ST/NB/01', classification: 'PARTIALLY TRUE',
        text: 'I was on the terrace with Miss Vane. We had a great deal to talk about. Eleanor and I were to sign heads of terms on the fifteenth, and I will say plainly that her death is a catastrophe for that transaction, not a convenience.',
        contradictedBy: [
          { req: 'e25', ev: 'e25', t: 'His own auditors had already found the cask discrepancy and he had copied the deceased in on 8 December. He did not volunteer this at first asking.' }
        ]
      },
      {
        id: 'v_fenn', suspectId: 'fenn', taken: 'FIRST ACCOUNT', ref: 'ST/FM/01', classification: 'PARTIALLY TRUE',
        text: 'I found her. I went down for more of the seventy-eight because we\'d run dry and the wine store was empty and someone said there was stock in the cellar, and I got four steps in and my head went and I got back out. I know I\'ve got a record. I know how it looks. I didn\'t touch anything down there and I never met the woman before tonight.',
        contradictedBy: [
          { req: 'e30', ev: 'e30', t: 'A silver salver from the Long Hall sideboard was crated in his van.' }
        ],
        note: 'His account of the discovery is exactly right, including a detail — the immediate physiological effect at four steps — that only somebody who actually went down would produce.'
      }
    ],

    /* ================= QUESTIONING ================= */
    questioning: {
      tobias: [
        { id: 'q_tob_1', q: 'Take me through your evening.', a: 'Speeches at quarter past eight. Talked to people, which I am not good at. Went across to the tun room about twenty to ten to take a gravity on four, came back, toast, and then I was meant to say something about my grandfather and I never got to.', flags: ['archive_access'] },
        { id: 'q_tob_2', q: 'Explain the ventilation in the No. 2 cellar.', a: 'It\'s interlocked. Door opens, extraction goes to full, and you cannot shut it while there\'s a contact broken. There\'s an override on the panel for when you\'re servicing, but that\'s a fob and a confirm and a very deliberate thing to do. In twelve years I have used it perhaps four times.' },
        { id: 'q_tob_3', q: 'What is cask 47?', a: 'A refill hogshead in the second rack. Seventy-eight fill. Why?' },
        { id: 'q_tob_4', q: 'Who can override that ventilation?', a: 'Three fobs. Mine, the general manager\'s — he\'s in the Algarve — and engineering\'s, which lives in the workshop safe.', note: 'He has narrowed the field to himself without being asked.' },
        {
          id: 'q_tob_5', req: 'e09', press: true, q: 'The gravity you wrote at 21:40 is 1.021. The automatic logger says the wash passed 1.021 at ten past seven and was at 1.014 by twenty to ten.',
          a: 'Then the logger is wrong. Or I transposed it. I have written that book for twenty-two years and I have never had a machine tell me what a wash is doing.',
          stage: 'He does not blink. He also does not offer to check.', flags: ['tob_press1'], tag: 'PRESS'
        },
        {
          id: 'q_tob_6', req: 'e13', press: true, q: 'Your fob overrode the No. 2 ventilation at 21:41 and four seconds. Menu selection, three-second confirm.',
          a: 'I lost that fob on the ninth. There\'s a report in the office. Anybody could have picked it up — half this workforce could walk into that filling store.',
          stage: 'This is the fastest he has answered anything.', flags: ['tob_press2', 'archive_access'], tag: 'PRESS'
        },
        {
          id: 'q_tob_7', req: 'e15', press: true, q: 'The form you reported that loss on was printed in a block that arrived from Perth on the sixteenth and was opened on the seventeenth. You wrote it three days after she died.',
          a: '…',
          stage: 'Eleven seconds. He looks at the corner of the room, and then at his hands, and then at nothing.', flags: ['tob_press3'], tag: 'PRESS'
        },
        {
          id: 'q_tob_8', req: 'e18', press: true, q: 'Eleven casks sold as 1978 fill with cooperage marks from the nineties. Three hundred and ten thousand pounds.',
          a: 'Yes. All right. Yes. That was me and it has been me since 2019 and I will sign whatever you want about it. The stock was there and it was good and the paperwork was a mess and I made the paperwork say what the whisky was worth. I have not slept properly in five years.',
          stage: 'He gives it up whole, immediately, almost gratefully.',
          note: 'He has just confessed to a £310,000 fraud without being pressed twice. Ask yourself what a man is protecting when he gives you that.',
          flags: ['tob_confess_fraud'], tag: 'PRESS'
        },
        { id: 'q_tob_9', req: 'flag:tob_confess_fraud', q: 'Did Eleanor know about the casks?', a: 'Kestrel\'s people found it in the diligence. She was copied on the sixth or the eighth. She hadn\'t said a word to me about it. I assumed she was choosing her moment.', note: 'He believed the meeting at cask 47 was going to be about the casks. It was not.' },
        {
          id: 'q_tob_10', req: 'e26', press: true, q: 'Tell me about Peter Hoyt.',
          a: 'He was the best man I ever worked for and he taught me everything I know about this trade. He had a heart attack in the No. 2 in 2012 and I found him and I have thought about it every single day since.',
          stage: 'The first entirely sincere sentence of the interview, and it is a lie built on a true feeling.', flags: ['tob_press_hoyt'], tag: 'PRESS'
        },
        {
          id: 'q_tob_11', req: ['e27', 'e32'], press: true, q: 'Ferngate found the No. 2 interlock linked out two days after he died, and you initialled their sheet. Peter Hoyt warned you in writing eleven days before, and you altered the copy that went to the inquiry.',
          a: 'It was one and a half degrees. Do you understand that? One and a half degrees and the whole character of the spirit. I linked it out in the March because I could not hold thirty-two with the extraction running, and he went down there at seven in the morning to look at a leak I had told him about, and I killed him. I have known that for twelve years and I have made the best whisky in this glen every single day of them.',
          stage: 'He says all of it in one breath, quietly, as though he has been rehearsing it in a room for twelve years.',
          flags: ['tob_confess_2012'], tag: 'PRESS'
        },
        {
          id: 'q_tob_12', req: ['flag:tob_confess_2012', 'e37'], press: true, q: 'And on the fourteenth of December she asked you to meet her at cask 47, during the toast, so you would not be interrupted. She had the Ferngate carbon in her study and your thumbprint is on it.',
          a: 'She had it in her hand. She stood by forty-seven with it in her hand and she said, "I have read this three times and I want you to tell me it is not what it is." And I picked up the mallet on the way through the tun room without deciding to. I want that written down. I did not decide to. I was holding it before I knew I had it.',
          stage: 'His hands are flat on the table and completely still.',
          flags: ['tob_broken'], tag: 'PRESS'
        }
      ],
      julian: [
        { id: 'q_jul_1', q: 'Where were you between nine and ten?', a: 'Circulating. It\'s a party. I talked to about forty people and I couldn\'t name six of them.' },
        { id: 'q_jul_2', q: 'What is your financial position?', a: 'Comfortable enough. Why?', stage: 'He asks "why" a fraction too fast.' },
        { id: 'q_jul_3', press: true, q: 'Two members of staff saw you in the service corridor at about twenty past nine, heading for the cellar stair.', a: 'The corridor, yes. Not the cellar. The corridor goes three places and only one of them is a cellar.', flags: ['jul_press1'], tag: 'PRESS' },
        { id: 'q_jul_press2', req: 'flag:jul_press1', press: true, q: 'Carrick Bridging want seventy-four thousand pounds and you told them your stepmother was standing behind it.', a: 'That was — I was going to tell her. I was going to tell her that night, actually, and ask her properly. And now everybody\'s going to say I killed her for nineteen per cent of a distillery I can\'t even sell for eighteen months.', reveals: ['e21'], tag: 'PRESS' },
        { id: 'q_jul_press3', req: 'e29', press: true, q: 'Your fob opened the wine store at 21:22 and three bottles of the 1978 left the rack.', a: 'Four thousand two hundred pounds\' worth, and they are in the boot of my car, and yes I was going to sell them, and I would like you to understand that this is the smallest and stupidest thing I have ever done and it is also the only thing I did.', reveals: ['e22'], flags: ['jul_admits_theft'], stage: 'He puts his face in his hands, which is at least honest.', tag: 'PRESS' },
        { id: 'q_jul_4', req: 'flag:jul_admits_theft', q: 'The cheque for thirty thousand.', a: 'She knew. She knew within a week and she didn\'t do anything about it, which was worse. She wrote to Fairbairn and said leave it for the moment. I have been waiting eleven weeks for the moment.' },
        { id: 'q_jul_5', req: 'e17', q: 'Did you know anything about the aged casks?', a: 'The seventy-eight? It\'s the good stuff. It\'s the only reason anybody\'s ever heard of us. Why — is there something wrong with it?', stage: 'His surprise is the genuine article, and rather deflating for everybody.' },
        { id: 'q_jul_6', q: 'Tell me about your father.', a: 'He died in that cellar when I was twenty-two. Heart. He was fifty-eight and he\'d never had a day\'s trouble with it, and then he was on the floor of a room he\'d worked in for thirty years. Eleanor held the whole thing together afterwards, which is the reason I have never quite been able to hate her properly.', note: 'Nobody in 2012 asked what the air in that room was like.' }
      ],
      rosalind: [
        { id: 'q_ros_1', q: 'Where were you between half past nine and ten?', a: 'The east terrace, with Mr Bortz, discussing the visitor centre. Photographed extensively by strangers, I imagine, since nobody at that party could go five minutes without doing it.' },
        { id: 'q_ros_2', q: 'Describe your relationship with your sister.', a: 'She married my father\'s business and then she ran it, and she ran it competently, and I was head of the gift shop. You may make of that whatever you like; the police always do.' },
        { id: 'q_ros_3', press: true, q: 'You were passing internal documents to a prospective purchaser.', a: 'I was providing context to a serious buyer about a business I have given thirty years to. Eleanor was going to accept twenty-six point four million for something worth thirty-two and I was not going to stand in the gift shop and watch it.', reveals: ['e23'], flags: ['ros_press1'], tag: 'PRESS' },
        { id: 'q_ros_press2', req: 'flag:ros_press1', press: true, q: 'How long have you and Bortz been involved?', a: 'Fourteen months. If you are about to ask me whether I would kill my sister for a man I see eleven times a year, the answer is that I would not, and the more interesting question is why nobody has asked me about the cellar itself.', stage: 'She is offended and, irritatingly, useful.', tag: 'PRESS' },
        { id: 'q_ros_4', req: 'q:q_ros_press2', q: 'All right. Tell me about the cellar itself.', a: 'My father built that extraction in 1979 and it has never once failed. Peter died in that room in 2012 and everybody said heart, and I said at the time — I said it to Eleanor, in this house — that a man does not simply stop in a room full of carbon dioxide and have it be a coincidence. She told me I was being ghoulish.', flags: ['ros_2012_doubt'], note: 'Somebody said this out loud in 2012 and was told to stop.' },
        { id: 'q_ros_5', req: 'print:fp8>rosalind', press: true, q: 'Your prints are on your sister\'s telephone, over hers, and two threads were deleted at 23:41.', a: 'They were about the price. They were about the price and about the fact that I had been feeding him numbers, and my sister was lying dead in a cellar and my first coherent thought was for my own skin. I have to live with that. It is not murder. It is just very small.', reveals: ['e35'], tag: 'PRESS' },
        { id: 'q_ros_6', req: 'e26', q: 'Did Eleanor mention anything she had received from the archive?', a: 'On the Wednesday she asked me what I remembered about the week Peter died. Not the day — the week. I thought it was grief coming round again, the way it does at Christmas. She said, "Ros, was the extraction running?" and I said how on earth would I know.', flags: ['ros_recalls_question'] }
      ],
      amara: [
        { id: 'q_am_1', q: 'Account for your movements.', a: 'Left the hall 21:21. Estate office. Bridge to Singapore 21:25 to 22:26 — Tanaka and Sim, distribution renewal, in the diary three weeks. I spoke at 21:44 for three minutes and at 21:58 for six. The platform logs all of it and I would rather you read the log.' },
        { id: 'q_am_2', q: 'What was the company worth?', a: 'Kestrel offered twenty-six point four. The aged stock was carried at four point one of that. If the aged stock is not what the ledger says, the offer collapses to about twenty-two and the whole transaction stops being interesting to them.' },
        { id: 'q_am_3', press: true, q: 'You incorporated a competing company on the third of November.', a: 'I incorporated a vehicle for a management buyout, which is a legitimate thing for a finance director to do and which I told Eleanor about on the seventh. She said, and I quote, "Good. Beat them." She would rather have sold it to me than to Kestrel and she was three weeks from saying so.', reveals: ['e24'], flags: ['am_press1'], tag: 'PRESS' },
        { id: 'q_amara_press2', req: 'flag:am_press1', press: true, q: 'So her death destroys your buyout rather than enabling it.', a: 'Completely. Julian and Rosalind between them control thirty-three per cent and neither of them will back me, and the estate will take eighteen months. I have lost more than anybody in this building except the woman on the floor.', tag: 'PRESS' },
        { id: 'q_am_4', req: 'e25', q: 'When did Eleanor learn about the cask discrepancy?', a: 'The eighth. She rang me at home. She was not angry, which frightened me more than angry — she said "I want to know how long, and I want to know whether it is only the casks." That last part I did not understand at the time.', flags: ['am_only_casks'], note: '"Whether it is only the casks." On the eighth, she was already wondering what else he had rewritten.' },
        { id: 'q_am_5', req: 'e18', q: 'Could Grell have re-documented those casks alone?', a: 'Yes. Warehouse re-documentation is a master distiller\'s authority and always has been. It is the one control this company never had, because the whole place is built on trusting the man who makes the whisky.' }
      ],
      nikolai: [
        { id: 'q_nik_1', q: 'Why were you at the reception?', a: 'To be seen being charming, and to sign heads of terms on the fifteenth. Twenty-six point four million, of which four point one sits in eleven casks that I no longer believe exist in the form described.' },
        { id: 'q_nik_2', q: 'Where were you between half past nine and ten?', a: 'On the terrace with Rosalind, being photographed by strangers, which I have never before been grateful for.' },
        { id: 'q_bortz_press1', press: true, q: 'You have been receiving internal documents from a director of the company you are buying.', a: 'I have. It is grubby and it is not illegal, and I would remind you that everything she sent me made me offer *less*, not more. If you are looking for a man who profits from Eleanor Vance-Hoyt dying the night before signature, look somewhere other than the buyer.', reveals: ['e23'], tag: 'PRESS' },
        { id: 'q_nik_3', req: 'e17', q: 'Tell me about the cask problem.', a: 'My surveyor is sixty-one and has been putting his nose into cask heads since he was nineteen. He looked at the seventy-eights and he said, "These heads are younger than my mortgage." Eleven of them. I copied Eleanor on the eighth because I wanted it resolved, not because I wanted a scandal.', reveals: ['e25'] },
        { id: 'q_nik_4', req: 'e25', q: 'How did she respond?', a: 'She telephoned me on the ninth. She asked one question: "Who has the authority to re-document a cask?" I said I assumed the master distiller. There was a pause of about five seconds and then she said thank you and rang off.', flags: ['nik_recalls_call'], note: 'On the ninth she knew who. On the eleventh she learned what else he had rewritten.' },
        { id: 'q_nik_5', req: 'e23', q: 'Did you see anything from the terrace?', a: 'A man in a pale work coat crossing the courtyard at some point, going away from the cellar side. I thought nothing of it — it is a working distillery and there are men in coats. One of the guests photographed him by accident.' }
      ],
      fenn: [
        { id: 'q_fen_1', q: 'Tell me how you found her.', a: 'We\'d run dry on the seventy-eight and someone said try the cellar. I went down four steps and my head went — properly went, like standing up too fast but worse — and I came back up and told Mr Bortz something was wrong down there. Then the fire brigade. I never got near her.' },
        { id: 'q_fen_2', q: 'Whose chock is in the cellar door?', a: 'Mine. Every event. You cannot run wine up twenty-two steps and fob in every time; you\'d be down there all night. I put it in at set-up and I take it out at strike and I have done it at eleven venues.', reveals: ['e05'] },
        { id: 'q_fenn_3', q: 'Did you know the chock affects the ventilation?', a: 'No. Nobody told me. Nobody tells the agency anything except where the bins are. If I\'d known that door was doing something clever I\'d never have touched it, and I have thought about that a great deal this week.' },
        { id: 'q_fen_4', press: true, q: 'There is a silver salver in your van.', a: 'Yes. Nine hundred quid, from the sideboard, and I took it at about half nine and I have been sick about it since before you got here. I have a caution from when I was nineteen and I know exactly what you are all going to do with that.', reveals: ['e30'], flags: ['fenn_admits'], tag: 'PRESS' },
        { id: 'q_fen_5', req: 'flag:fenn_admits', q: 'Did you overhear anything between Mrs Vance-Hoyt and any member of staff?', a: 'The distiller. About quarter past nine, by the sideboard — I had to go round them with a tray. She said, "Cask forty-seven. When they start the toast, so we\'re not interrupted." Pleasant as anything. But it was the pleasant you do when the thing itself isn\'t.', reveals: ['e37'] },
        { id: 'q_fenn_5', req: 'flag:fenn_admits', q: 'Repeat exactly what she said to the distiller.', a: '"Cask forty-seven. When they start the toast, so we\'re not interrupted." Word for word. I\'ve said it to myself about four hundred times since Saturday.', reveals: ['e37'] },
        { id: 'q_fen_6', req: 'e10', q: 'You were watching for the distiller that night. Why?', a: 'He was billed to speak straight after the toast and I had his card on the top table. He went out the service door at twenty to ten and he was not back until they were pouring. I had to move his card and then move it back.' },
        { id: 'q_fen_7', req: 'e37', q: 'What was he wearing?', a: 'Work coat. The pale canvas thing. All night — he never changed for it. Everybody else was in black tie and he was dressed like a Tuesday.', flags: ['fenn_coat'], note: 'He was in working clothes all evening — which is why nobody thought twice about a man in a work coat crossing the courtyard.' }
      ]
    },

    /* ================= DEDUCTIONS ================= */
    deductions: [
      { id: 'd_notaccident', pair: ['e03', 'e04'], title: 'Three deliberate acts, not one failure', text: 'The damper was overridden with a rated fob and a three-second confirm; the blow-off was turned a hard quarter-turn from FLUE to ROOM. Neither can happen by accident, and together they are a method. This was never an industrial accident.', flags: ['murder_est'] },
      { id: 'd_struck', pair: ['e20', 'e02'], title: 'She was struck, and struck from behind', text: 'A curved 44mm impression at the occiput with no abrasion, and her spectacles eleven feet away towards the stair. A person who faints drops their glasses at their feet. A person struck from behind sends them forward — which means she was facing away from the door when it happened.', flags: ['struck_est'] },
      { id: 'd_weapon', pair: ['e06', 'e07'], title: 'The weapon came from the tun room', text: 'A bung mallet lifted cleanly off a rack in a room that is not on the route from the Long Hall to the cellar, and found under a plinth in the cellar with its head washed. Somebody made a detour to collect it.', flags: ['weapon_est'] },
      { id: 'd_dna', pair: ['e33', 'e06'], title: 'That mallet, that wound', text: 'The 46mm crowned face matches the fracture including a rim chip reproduced in the wound margin, and a full DNA profile of the deceased was recovered from four millimetres inside washed beech.', flags: ['weapon_proven'] },
      { id: 'd_window', pair: ['e11', 'e36'], title: 'The room was made lethal on a timetable', text: 'Damper closed at 21:41:12, blow-off diverted at 21:47:06, ten per cent at 21:53:44 — and the model says the person who turned that valve had eight or nine minutes to be elsewhere. The gap between the two acts is six minutes: long enough to cross the floor, do something, and come back.', flags: ['window_est'] },
      { id: 'd_fob', pair: ['e13', 'e12'], title: 'Three fobs, and only one of them on site', text: 'FOB-01 has not been presented anywhere since 9 December. FOB-07 was in the workshop safe until the fire service asked for it at 23:00. FOB-03 overrode the No. 2 ventilation at 21:41:04.', flags: ['fob_est'] },
      { id: 'd_fob_forged', pair: ['e14', 'e15'], title: 'A fob reported lost on paper that did not exist', text: 'The lost-fob report is dated 9 December and carries reference MV-SEC-0489. That block of forms was delivered from Perth on 16 December and opened on the 17th. The report was written after the killing to explain the fob log, and back-dated by a man who did not think about his own stationery cupboard.', flags: ['fob_forged'] },
      { id: 'd_alibi_gravity', pair: ['e08', 'e09'], title: 'The alibi runs backwards', text: 'The hand log records washback 4 at 1.021 at 21:40 — a gravity higher than the entry two hours earlier, and one the automatic logger places at 19:08. Fermentation does not run backwards. He wrote that entry afterwards, from memory, and picked the wrong number.', flags: ['alibi_broken2'] },
      { id: 'd_absence', pair: ['e10', 'e11'], title: 'Absent for the whole of it', text: 'Grell left the Long Hall at 21:38 and returned at 21:52. The damper closed at 21:41 and the blow-off was diverted at 21:47. His absence contains the entire operation with three minutes to spare at each end.', flags: ['absence_est'] },
      { id: 'd_boots', pair: ['e19', 'e34'], title: 'Working clothes, in a house full of dinner jackets', text: 'A size 11 work boot descended after her and came back up. The mallet handle carries heavy cotton twill and mill dust and no evening fabrics at all. Two hundred people were dressed for a party; the person in that cellar was dressed for a shift.', flags: ['clothes_est'] },
      { id: 'd_courtyard', pair: ['e23', 'e10'], title: 'Photographed by accident', text: 'A guest\'s photograph timed 21:50:31 catches a man in a pale work coat crossing the courtyard from the cellar side towards the tun room — one minute before Grell walked back into the Long Hall, and nine seconds after FOB-03 opened the courtyard door.', flags: ['photo_est'] },
      { id: 'd_meeting', pair: ['e37', 'e17'], title: 'She chose the cask and she chose the hour', text: 'Eleanor arranged to meet the master distiller at cask 47 during the toast, and cask 47 is one of the eleven whose head is stamped by a cooperage that did not exist at its supposed fill date. Her own prints are on its bung. She had drawn a sample and she had the evidence in her hand.', flags: ['meeting_est'] },
      { id: 'd_2012', pair: ['e27', 'e28'], title: 'The record that was rewritten', text: 'Ferngate\'s carbon copy says the No. 2 interlock was found bypassed with a link fitted, and is initialled T.G. The copy in the distillery\'s file — the copy the 2012 inquiry relied on — says the interlock tested correct. One line was lifted off the front of that page and the carbon on the back still says what it was.', flags: ['record_forged'] },
      { id: 'd_manslaughter', pair: ['e32', 'e16'], title: 'He had been warned, in writing, eleven days before', text: 'Peter Hoyt recorded an informal warning about "unauthorised adjustment of interlocked plant" on 15 March 2012 and died in the No. 2 cellar on the 26th, with no asphyxial gas testing performed because his body had already been carried up to the courtyard. The interlock he had warned about was found linked out two days later.', flags: ['old_death_est'] },
      { id: 'd_realmotive', pair: ['e26', 'e37'], title: 'What the meeting was actually about', text: 'On 11 December the archivist sent Eleanor the contractor\'s carbon and told her it did not match the file copy. On the 14th she arranged to meet Grell at cask 47 during the toast. He believed he was going to be asked about £310,000 of whisky. He was going to be asked about a man\'s death.', flags: ['motive_est'] },
      { id: 'd_thumbprint', pair: ['e26', 'e27'], title: 'He had already read it', text: 'A photocopy of the Ferngate carbon reached that study on 11 December and never left it — and it carries Tobias Grell\'s thumb and forefinger in the position of a page held up to be read. He knew what she had before he went down those stairs.', flags: ['knew_before'] },
      { id: 'd_coat', pair: ['e38', 'e19'], title: 'Dust on the knees', text: 'The work coat from his locker carries the cellar stair\'s mill-flour dust on both cuffs and both knees, in a distribution consistent with kneeling, and fibres matching those on the mallet handle. Nobody kneels on a stair they never descended.', flags: ['coat_est'] },
      { id: 'd_julian', pair: ['e29', 'e22'], title: 'The stepson was committing a smaller crime', text: 'Fob into the wine store at 21:22, three bottles of 1978 out of the rack, and a forged cheque three weeks old. £74,000 of debt makes an excellent motive and a poor case: he was stealing bottles in a room with a door log while the cellar was being filled with gas.', flags: ['julian_cleared'] },
      { id: 'd_rosalind', pair: ['e23', 'e35'], title: 'The sister was protecting a betrayal, not a killing', text: 'Rosalind Vane is in the background of five timestamped photographs across thirty-five minutes covering the entire window, and the threads she deleted at 23:41 are about an offer price. She sold her sister\'s numbers to a buyer and then panicked over a telephone. Neither is murder.', flags: ['ros_cleared'] },
      { id: 'd_amara', pair: ['e31', 'e24'], title: 'The finance director loses everything', text: 'An unbroken bridge connection from 21:25 to 22:26 with speaker activity at 21:44 and 21:58, from an office behind a fob-controlled courtyard door she never opened. And her buyout — the thing that looked like motive — dies with Eleanor.', flags: ['amara_cleared'] },
      { id: 'd_fenn', pair: ['e05', 'e30'], title: 'The agency man stole a plate', text: 'The chock in the door is his, placed at set-up as he does at every event, and the salver in his van is worth £900. He is a thief who walked into a room that had been lethal for forty minutes and got out because the gas was densest at the floor and he only went down four steps.', flags: ['fenn_cleared'] },
      { id: 'd_fraud_screen', pair: ['e18', 'e25'], title: 'The confession that was meant to be found', text: 'Kestrel\'s auditors flagged the casks on 6 December and Eleanor was copied on the 8th. Grell surrenders the entire £310,000 fraud at the first press, without a solicitor, almost with relief. A man who hands you a five-year fraud that easily is buying something with it.', flags: ['screen_est'] }
    ],

    /* ================= RELATIONSHIPS ================= */
    relationships: [
      { a: 'victim', b: 'tobias', kind: 'professional', label: 'employer / master distiller', strong: true, detail: 'Twenty-two years, twelve of them under her.' },
      { a: 'victim', b: 'julian', kind: 'family', label: 'stepmother / stepson', detail: 'Raised him from eleven. Removed him from the payroll in March.' },
      { a: 'victim', b: 'rosalind', kind: 'family', label: 'sisters', detail: 'Rosalind was passed over for the chair in 2012.' },
      { a: 'victim', b: 'amara', kind: 'business', label: 'chair / finance director', detail: 'Recruited personally seven years ago. Encouraged the buyout.' },
      { a: 'victim', b: 'nikolai', kind: 'business', label: 'seller / buyer', detail: 'Heads of terms were to be signed on 15 December at £26.4m.' },
      { a: 'victim', b: 'fenn', kind: 'professional', label: 'no prior acquaintance', detail: 'Contracted for the evening only.' },
      { a: 'rosalind', b: 'nikolai', kind: 'concealed', label: 'passing internal documents', req: 'e23', hidden: true, strong: true, detail: 'Four months of valuation and stock data. Fourteen months of something else.' },
      { a: 'julian', b: 'victim', kind: 'financial', label: 'forged cheque, £30,000', req: 'e22', hidden: true, detail: 'She identified it as forged on 28 November and did nothing.' },
      { a: 'tobias', b: 'victim', kind: 'conflict', label: 'meeting at cask 47', req: 'e37', hidden: true, strong: true, detail: 'Arranged by her, for the moment of the toast, so they would not be interrupted.' },
      { a: 'amara', b: 'nikolai', kind: 'conflict', label: 'competing for the company', req: 'e24', detail: 'A management buyout against a trade sale.' },
      { a: 'tobias', b: 'amara', kind: 'professional', label: 'warehouse authority', req: 'e18', detail: 'Re-documentation of casks is a master distiller\'s authority and always has been.' }
    ],

    /* ================= TIMELINE ================= */
    timeline: {
      dateLabel: '14 DECEMBER — THE RECEPTION',
      label: 'The building recorded most of this to the second. Place what you can prove.',
      completeFlag: 'timeline_done2',
      slots: ['19:30', '20:15', '20:50', '21:14', '21:22', '21:28', '21:36', '21:38', '21:41', '21:47', '21:50', '21:52', '22:26', '22:41', '23:04'],
      events: [
        { id: 'u1', label: 'Reception opens; guests admitted', time: '19:30', fixed: true },
        { id: 'u2', label: 'Eleanor addresses the guests', time: '20:15', fixed: true },
        { id: 'u3', label: 'Nine-minute call from the Heritage Trust archivist', time: '20:50', req: 'e26' },
        { id: 'u4', label: '"Cask forty-seven. When they start the toast."', time: '21:14', req: 'e37' },
        { id: 'u5', label: 'Julian Hoyt fobs into the wine store', time: '21:22', req: 'e29' },
        { id: 'u6', label: 'Vane and Bortz move to the east terrace', time: '21:28', req: 'e23' },
        { id: 'u7', label: 'Eleanor descends the cellar stair', time: '21:36', fixed: true },
        { id: 'u8', label: 'Grell leaves the Long Hall by the service door', time: '21:38', req: 'e10' },
        { id: 'u9', label: 'FOB-03 overrides No. 2 ventilation; alarm inhibited', time: '21:41', req: 'e13' },
        { id: 'u10', label: 'Washback 4 blow-off diverted to the room', time: '21:47', req: 'e11' },
        { id: 'u11', label: 'Man in a work coat photographed crossing the courtyard', time: '21:50', req: 'e23' },
        { id: 'u12', label: 'Grell returns to the Long Hall', time: '21:52', req: 'e10' },
        { id: 'u13', label: 'Amara Osei leaves the Singapore bridge', time: '22:26', req: 'e31' },
        { id: 'u14', label: 'Fenn Marsh descends four steps and retreats', time: '22:41', fixed: true },
        { id: 'u15', label: 'Fire service force-ventilates the cellar', time: '23:04', req: 'e01' }
      ]
    },

    /* ================= HINTS ================= */
    hints: [
      { level: 'orientation', text: 'Nothing in that cellar happened by itself. Four controls were found in four wrong states and each one needs a hand, a tool or a key. Start by asking who could physically do it.' },
      { level: 'direction', text: 'This distillery instruments everything and consults none of it. There is an automatic record of the same measurements that the men write in a book by hand — and the two records do not agree.' },
      { level: 'direction', req: 'e08', text: 'A fermentation gravity only ever falls. Compare the hand-written hydrometer entry against the automatic logger.' },
      { level: 'direction', req: 'e13', text: 'The fob evidence has an answer waiting for it. When somebody produces a document that conveniently destroys your best exhibit, check how that document was printed, not what it says.' },
      { level: 'specific', req: 'e14', text: 'Internal forms are numbered in blocks and the office logs when each block was opened. Put the lost-fob report next to the issue schedule.' },
      { level: 'specific', req: 'e18', text: 'He gave you a three-hundred-thousand-pound fraud without a fight. Ask why a man does that — and look at what happened in that same cellar in 2012.' },
      { level: 'specific', req: 'e26', text: 'The archivist sent Eleanor two versions of the same 2012 service sheet. Find the contractor\'s own carbon copy in the archive and put it beside the one in the distillery\'s file.' },
      { level: 'conclusive', req: ['e27', 'e32'], text: 'Motive: not the whisky — the 2012 death of Peter Hoyt, caused by an interlock he had been warned about in writing and a service record he altered afterwards. Method: struck with a bung mallet, then the ventilation overridden and washback 4 vented into the room. Opportunity: 21:38 to 21:52. The name is Tobias Grell.' }
    ],

    /* ================= ACCUSATION ================= */
    accusationOptions: {
      motives: [
        { id: 'n_oldkill', label: 'To conceal responsibility for a death twelve years earlier', sub: 'The 2012 cellar death and the record he altered afterwards.' },
        { id: 'n_caskfraud', label: 'To conceal the misdescribed cask fraud', sub: '£310,000 of whisky sold as something it was not.' },
        { id: 'n_inherit', label: 'To inherit a shareholding', sub: 'Nineteen per cent of a company under offer.' },
        { id: 'n_sale', label: 'To stop or force through the Kestrel sale', sub: '£26.4m on the table.' },
        { id: 'n_succession', label: 'Resentment at being passed over for the chair', sub: 'Twelve years of it.' },
        { id: 'n_buyout', label: 'To clear the way for a management buyout', sub: 'A rival transaction.' },
        { id: 'n_theft', label: 'To silence a witness to a theft', sub: 'Caught in the act during the evening.' }
      ],
      methods: [
        { id: 'w_mallet_gas', label: 'Struck with a bung mallet, then killed with vented CO₂', sub: 'Incapacitated first; the gas did the rest.' },
        { id: 'w_gas_only', label: 'Locked in and killed with vented CO₂ alone', sub: 'No blow; the room did everything.' },
        { id: 'w_mallet_only', label: 'Beaten to death with the bung mallet', sub: 'The head injury was fatal.' },
        { id: 'w_push', label: 'Pushed down the cellar stair', sub: 'The fall caused the injury.' },
        { id: 'w_accident', label: 'A genuine plant failure', sub: 'Nobody killed her.' },
        { id: 'w_smother', label: 'Smothered, then staged in the cellar', sub: 'Killed elsewhere and moved.' }
      ],
      opportunities: [
        { id: 'p_2138_2152', label: '21:38 – 21:52, absent from the Long Hall', sub: 'Fourteen minutes containing every logged act.' },
        { id: 'p_2122', label: '21:22, during the wine store visit', sub: 'The corridor and the cellar stair.' },
        { id: 'p_2128_2203', label: '21:28 – 22:03, from the east terrace', sub: 'The smokers\' half-hour.' },
        { id: 'p_2125_2226', label: '21:25 – 22:26, during the Singapore call', sub: 'Alone in the estate office.' },
        { id: 'p_2241', label: 'At 22:41, at the moment of discovery', sub: 'The first person down the stair.' }
      ]
    },

    solution: {
      culprit: 'tobias', motive: 'n_oldkill', method: 'w_mallet_gas', opportunity: 'p_2138_2152',
      evidenceNeed: 4,
      keyEvidence: ['e13', 'e15', 'e09', 'e11', 'e27', 'e32', 'e33', 'e37', 'e10', 'e38', 'e26', 'e20']
    },

    wrongCulpritNote: 'The person you have named is either physically accounted for throughout the fourteen minutes in which that cellar was made lethal, or lacks the one thing the plant demands: a fob rated to override the ventilation.',

    redHerrings: [
      { what: 'The cask fraud — £310,000 of misdescribed whisky', why: 'Entirely real, five years old, and confessed at the first press without a solicitor. It is also the wrong secret. He surrendered it precisely because it explains a guilty man\'s behaviour without explaining a death, and because he believed Eleanor had summoned him to the cellar about casks. She had not.' },
      { what: 'Julian Hoyt\'s £74,000 debt and forged cheque', why: 'Both genuine. He inherits nineteen per cent of a company he cannot sell for eighteen months, and he spent the relevant twenty minutes fobbing into a wine store and stealing three bottles worth £4,200 — a crime committed in a room with a door log.' },
      { what: 'Rosalind Vane feeding documents to the buyer, and deleting her sister\'s messages', why: 'Corporate betrayal and a fourteen-month affair, followed by an hour-old panic over a telephone. She is in five timestamped photographs across the whole window. The deleted threads are about an offer price.' },
      { what: 'Amara Osei\'s parallel company', why: 'A legitimate management buyout vehicle that Eleanor knew about and encouraged. Eleanor\'s death destroys it. She spent the window on an unbroken conference bridge, speaking twice.' },
      { what: 'Fenn Marsh — a caution for theft, a stolen salver, and the chock in the door', why: 'He stole a £900 plate and he props that door at every event so the wine runs are quicker. The chock is why the door contact reads OPEN; it is not why the ventilation was closed. He also gave you the single most important sentence in the case.' },
      { what: 'The lost fob report', why: 'A forgery that would have worked, defeated by a stationery ledger in a drawer. It is the clearest evidence of consciousness of guilt in the file.' }
    ],

    epilogue: {
      why: 'On 26 March 2012, Peter Hoyt walked into the No. 2 fermentation cellar at seven in the morning to look at a leak, and did not come out. The extraction interlock — the one thing standing between that room and its own atmosphere — had been linked out at the panel by Tobias Grell, who could not hold thirty-two degrees in washback 4 with the extraction running. Peter Hoyt had warned him about it in writing eleven days earlier.\n\nHoyt was carried up to the courtyard before anybody thought about the scene. No asphyxial gases were tested for. Two days later the ventilation contractor found the link still fitted, wrote it on his sheet, and had Grell initial it. Grell then lifted one line off the site copy, retyped it, and filed the version the inquiry relied on.\n\nHe made the best whisky in the glen for twelve years afterwards.\n\nOn 11 December an archivist digitising box 41 found the contractor\'s own carbon copy and sent it to Eleanor Vance-Hoyt with a note saying the two versions did not match. On the 14th, Eleanor asked Grell to meet her at cask 47 during the toast, so they would not be interrupted.\n\nHe thought she wanted to talk about whisky. He was six days into believing that £310,000 of misdescribed casks was the worst thing she could know about him.',
      how: 'He left the Long Hall at 21:38 by the service door and went through the tun room, where he lifted a bung mallet off the rack — cleanly, straight off the hook, in a room that is not on the route.\n\nShe was standing at cask 47 with the photocopy in her hand. He struck her once at the back of the head with a 46mm crowned beech face. She went down at floor level and her spectacles went eleven feet towards the stair.\n\nHe then walked to the panel, held FOB-03 to the reader at 21:41:04, selected VENT-OVR and held the confirm button for three seconds — which closed the extraction damper and, automatically, inhibited the cellar\'s own gas alarm. Six minutes later, at 21:47:06, he turned the washback 4 blow-off from FLUE to ROOM with both hands.\n\nThe room reached ten per cent carbon dioxide at 21:53:44. She was unconscious on the floor, where the gas is densest. She never regained consciousness and she was never going to.',
      when: 'Fourteen minutes: out of the Long Hall at 21:38, back in it at 21:52, one minute after a guest\'s camera caught him in a pale work coat crossing the courtyard at 21:50:31. He rinsed the mallet head, threw it under the plinth of washback 4 where the floor slopes, and went back to a party at which he was billed to speak.',
      after: 'He wrote a hydrometer reading into the tun room book against 21:40 — 1.021, which was the gravity at ten past seven, because he could not remember the current one and did not know the vessel had been logging itself every thirty seconds since 2019.\n\nThree days after the killing, on 17 December, he took a fresh internal form from a block that had arrived from Perth the day before, wrote a report that FOB-03 had been lost on 9 December, dated it accordingly, and filed it. It was the only thing he did that was not calm, and it is the thing that finished him.\n\nWhen finally pressed he surrendered a five-year, £310,000 fraud in a single answer, without a solicitor, almost with relief — because a man who has just given you a fraud is not, you might think, a man still hiding a killing.',
      proof: 'The pathology removes any accident: a curved 44mm wooden impression at the occiput with vital reaction, on a woman who then asphyxiated on the floor.\n\nThe mallet carries the deceased\'s full DNA profile four millimetres inside washed beech and matches the fracture down to a chip in its rim.\n\nThe fob log records FOB-03 overriding that ventilation at 21:41:04 — and the report that would have explained the fob away is printed on paper that did not exist until eight days later.\n\nThe SCADA record destroys his alibi: the gravity he wrote at 21:40 occurred at 19:08.\n\nThe attendance record has him out of the room for the whole fourteen minutes; a guest photographed him crossing the courtyard at 21:50:31; the stair holds a size 11 work boot going down after her and coming back up; and his work coat carries the stair\'s flour dust on both knees.\n\nAnd the motive is in two documents: Ferngate\'s carbon, initialled by him in 2012, and a personnel note in a dead man\'s handwriting dated eleven days before that dead man went down those stairs.'
    },

    reconstruction: [
      { t: '20:50', b: 'Dr. Halim telephones Eleanor for nine minutes. Eleanor says she will "deal with it tonight, quietly, and then properly on Monday".', ev: ['e26'] },
      { t: '21:14', b: 'By the sideboard, within earshot of a man carrying a tray: "Cask forty-seven. When they start the toast, so we\'re not interrupted."', ev: ['e37'] },
      { t: '21:22', b: 'Julian Hoyt fobs into the wine store and removes three bottles of 1978 Reserve. It is the whole of his crime.', ev: ['e29', 'e22'] },
      { t: '21:28', b: 'Rosalind Vane and Nikolai Bortz go out to the east terrace and are photographed there, by strangers, for the next thirty-five minutes.', ev: ['e23'] },
      { t: '21:36', b: 'Eleanor Vance-Hoyt descends twenty-two stone steps carrying a photocopy of a service sheet from 2012.', ev: ['e26', 'e02'] },
      { t: '21:38', b: 'Grell leaves the Long Hall by the service door and detours through the tun room. A bung mallet comes cleanly off the rack.', ev: ['e10', 'e07'] },
      { t: '≈21:40', b: 'At cask 47 she holds up the page and asks him to tell her it is not what it is. He strikes her once at the back of the head.', ev: ['e20', 'e33', 'e02'] },
      { t: '21:41', b: 'FOB-03 at the No. 2 ventilation panel. VENT-OVR selected, confirm held three seconds. The damper closes and the gas alarm is inhibited with it.', ev: ['e13', 'e03', 'e11'] },
      { t: '21:47', b: 'Both hands on a stiff wheel at head height: washback 4\'s blow-off turns from FLUE to ROOM.', ev: ['e04', 'e11'] },
      { t: '21:50', b: 'A man in a pale work coat crosses the courtyard, photographed by accident from the terrace, nine seconds after FOB-03 opens the door.', ev: ['e23', 'e13'] },
      { t: '21:52', b: 'He walks back into the Long Hall. He is due to speak after the toast.', ev: ['e10'] },
      { t: '21:53', b: 'Carbon dioxide in the No. 2 cellar passes ten per cent. Nothing sounds, because the override silenced the alarm twelve minutes earlier.', ev: ['e11', 'e36'] },
      { t: '22:41', b: 'Fenn Marsh goes down four steps looking for whisky, feels his head go, and comes back up.', ev: ['e01'] },
      { t: '17 Dec', b: 'A fresh internal form is taken from a block delivered the previous day. FOB-03 is reported lost on 9 December.', ev: ['e14', 'e15'] }
    ]
  };
})(window.TLT);
