/* ============================================================
   CASE 03 — THE MERIDIAN VANISHING
   Difficulty: HARD · target 1.5–2 h
   Hidden solution:
     Anton Vasek killed Hana Sorenson in the Level -2 stairwell of
     Meridian House at ~18:05 on 9 March, then moved her in pool
     car MER-04 to Kelsmere Reservoir that night. The woman filmed
     boarding the 18:52 train was Karin Lidell in Hana's coat,
     persuaded that she was helping Hana escape a stalker.
     Every "last sighting" is therefore a forgery.
   ============================================================ */
(function (T) {
  'use strict';

  T.cases.case3 = {
    id: 'case3', number: 3, fileRef: 'MER-KLS-0309',
    title: 'The Meridian Vanishing',
    difficulty: 'HARD', estTime: '1.5–2 hours', parMinutes: 110,
    location: 'Meridian House & Kelsmere Reservoir',
    locationFull: 'MERIDIAN HOUSE · FALKBRIDGE · AND KELSMERE RESERVOIR',
    date: '9 March — body recovered 20 March',
    teaser: 'Eleven days of searching for a woman who never got on that train.',
    blurb: 'A forensic accountant vanishes after boarding the 18:52 from Falkbridge Parkway. Eleven days later she is ' +
      'recovered from a reservoir forty miles away. The entire investigation has been built on a woman in a grey coat ' +
      'walking through a ticket barrier — and the whole of that timeline is wrong.',

    victim: {
      name: 'Hana Sorenson', age: 38, portrait: 'hana-sorenson-2',
      occupation: 'Senior forensic accountant, Meridian Trust (fund administration)',
      found: '20 March — Kelsmere Reservoir, north shore, 4.1m of water',
      cause: 'Blunt head injury; immersion after death',
      tod: 'Disputed. Officially "after 18:52, 9 March". The file says otherwise.',
      pronounced: '20 March, 14:50',
      kin: 'Marcus Sorenson (husband, separated); one daughter, aged 6'
    },

    brief: 'Hana Sorenson left her desk on the fourth floor of Meridian House on the evening of 9 March and was never seen again. ' +
      'At 18:52 a woman in Hana\'s grey wool coat passed through the barriers at Falkbridge Parkway using Hana\'s season card and ' +
      'boarded the 18:52 service. Missing-persons worked from that frame for eleven days.\n\n' +
      'On 20 March a fisherman found her in Kelsmere Reservoir, forty-one miles north, with a depressed fracture of the right ' +
      'temple and no diatoms in her bone marrow — which means she did not drown, and was dead before she entered the water.\n\n' +
      'Everything this investigation believes about where she was after six o\'clock comes from that one camera frame.',

    initialFindings: [
      'Body recovered 20 March, weighted with two 25kg sacks of road grit of a type used in commercial car parks.',
      'Depressed fracture of the right temple with a linear crush — an edge, not a curved face.',
      'No diatoms in bone marrow: she did not breathe water. She was dead before immersion.',
      'Stomach contents place death within 60–90 minutes of a meal taken at 17:20.',
      'Meridian House Level −2 car park CCTV for 18:00–18:40 on 9 March exists and shows nothing.',
      'Her handset travelled to Ardwell and stopped transmitting at 19:20. It has never been recovered.'
    ],

    deskNote: 'From the review officer: *"Eleven days of resource went into the wrong forty miles. Before you re-run any of it, ' +
      'ask yourself the only question nobody asked in March: how do we actually know that is her on the platform?"*',

    intro: [
      { slug: 'CASE 03 · FALKBRIDGE', h: 'The Meridian Vanishing', p: 'A grey coat, a ticket barrier, and a camera that everyone believed.' },
      {
        p: 'For eleven days this was a missing person who got on a train. Officers traced the 18:52 to its terminus, canvassed four stations, ' +
          'and built a timeline outward from a single frame of a woman walking through a barrier at 18:52:14.'
      },
      { quote: 'A timeline is only as good as the moment it starts from. Break the first frame and every hour after it belongs to somebody else.' },
      {
        slug: 'THE DECEASED', facts: [
          ['NAME', 'Hana Sorenson, 38'],
          ['ROLE', 'Senior forensic accountant. She audited the funds her own employer administered.'],
          ['LAST CONFIRMED', 'Her desk, fourth floor, Meridian House — 17:58'],
          ['"LAST SIGHTING"', 'Falkbridge Parkway barriers, 18:52:14'],
          ['RECOVERED', '20 March — Kelsmere Reservoir, 41 miles north'],
          ['MEDICAL', 'Depressed temporal fracture. **No diatoms in marrow.** Dead before the water.']
        ]
      },
      {
        slug: 'WHAT SHE WAS DOING', list: [
          'A closing report on three client entities: Vireo Holdings, Aldan Partners SC and Ferro Trust Anstalt.',
          'The three between them had moved €14.2m through Meridian in fourteen months.',
          'She had asked twice, in writing, for the beneficial ownership records. Twice she had been sent something else.',
          'She sent herself an encrypted copy of her draft at 16:40 on 9 March.',
          'By 17:52 a copy of that draft was in the managing director\'s inbox. She did not send it.'
        ]
      },
      { slug: 'PERSONS OF INTEREST', h: 'Seven people inside one building', people: true },
      {
        p: 'Almost everybody here is committing a separate offence. One of them is a stalker, one is bribed, one is leaking, one is lying to protect a friend, ' +
          'and one moved a body forty-one miles in a company car.',
        quote: 'Start with the camera. Cameras cannot lie, which is exactly why people make them repeat themselves.'
      }
    ],

    /* ================= SUSPECTS ================= */
    suspects: [
      {
        id: 'vasek', name: 'Anton Vasek', age: 54, portrait: 'anton-vasek-14',
        occupation: 'Managing director, Meridian Trust',
        relation: 'Employer. Signed off every client relationship she was auditing.',
        background: 'Twenty-one years at Meridian, the last nine running it. Sits on two charitable boards and a licensing panel. ' +
          'Has never been the subject of a regulatory finding, which he mentions in the first four minutes of the interview.',
        personality: 'Warm, expansive, extremely generous with information that does not matter.',
        alibi: 'In his office until 18:40, then a dinner at the Corn Exchange from 19:30.',
        alibiSupport: 'The dinner is confirmed from 19:34. The hour before it is not.',
        motive: 'None declared. Describes Hana Sorenson as "our best forensic mind" and appears to mean it.',
        movements: 'Building access shows his card at the Level −2 lobby door at 18:02 and 18:19.',
        printCode: 'BF-31', dna: 'Elimination sample provided',
        baseMood: 'COOPERATIVE',
        interviewOpen: 'He shakes your hand, asks after the review officer by first name, and sits down as though chairing.',
        secrets: [
          { req: 'h22', k: 'BENEFICIAL OWNER', t: 'He is the ultimate beneficial owner of Ferro Trust Anstalt, through two intermediate nominees.' },
          { req: 'h23', k: 'THE MONEY', t: '€14.2m routed through three client entities. €9.6m of it is gone — property, a boat, and a settlement with a former employee.' },
          { req: 'h13', k: 'THE POOL CAR', t: 'Pool car MER-04 was booked out at 18:10 in Hana Sorenson\'s name, using her building card, and returned at 23:38 with 71 extra miles.' },
          { req: 'ded:x_karin_told', k: 'THE STORY HE TOLD', t: 'He personally asked Karin Lidell to walk through the barriers in Hana\'s coat, telling her Hana needed to disappear from a man who was following her.' }
        ],
        suspicionFlag: 'h13'
      },
      {
        id: 'karin', name: 'Karin Lidell', age: 34, portrait: 'karin-lidell-5',
        occupation: 'Compliance analyst, Meridian Trust',
        relation: 'Hana\'s closest friend in the building. Godmother to her daughter.',
        background: 'Six years at Meridian, four of them at the desk beside Hana\'s. Height 1.64m; Hana was 1.71m. ' +
          'Has not slept properly since 9 March and it shows in everything she says.',
        personality: 'Frightened, evasive about one specific thing and transparent about everything else.',
        alibi: 'Left the building at 18:31 and went home.',
        alibiSupport: 'None. Lives alone.',
        motive: 'None identified.',
        movements: 'Her card leaves the building at 18:31. Her car leaves Ardwell station car park at 19:16.',
        printCode: 'BF-32', dna: 'Elimination sample provided',
        baseMood: 'DEFENSIVE',
        interviewOpen: 'She sits down and immediately asks whether she can be arrested for something she did not know was a something.',
        secrets: [
          { req: 'h16', k: 'IMPERSONATION', t: 'She is the woman on the 18:52. She wore Hana\'s coat, used Hana\'s season card, and got off two stops later at Ardwell.' },
          { req: 'q:q_kar_press3', k: 'WHY', t: 'She was told Hana had to vanish for a fortnight because a man inside the building had been following her, and that the police could not be trusted with it because he had access to their systems.' },
          { req: 'q:q_kar_press4', k: 'THE HANDSET', t: 'She was given Hana\'s handset in the coat pocket and told to switch it off and drop it after Ardwell. She put it in a bin on the footbridge.' }
        ],
        clearedBy: 'ded:x_karin_told'
      },
      {
        id: 'teodor', name: 'Teodor Ruiz', age: 41, portrait: 'teodor-ruiz-9',
        occupation: 'Infrastructure manager (networks, access control, CCTV)',
        relation: 'Colleague. Administered every system that recorded her.',
        background: 'Eleven years. Holds root on the access-control platform, the video management system and the fleet booking tool. ' +
          'One HR file note in 2022 for "inappropriate persistence" towards a contractor, closed with no action.',
        personality: 'Quietly hostile. Answers the narrowest possible version of every question.',
        alibi: 'At his desk on the second floor until 19:10.',
        alibiSupport: 'Workstation activity, which he administers.',
        motive: 'Unclear. He had been accessing her records for months.',
        movements: 'No card movements between 16:20 and 19:10.',
        printCode: 'BF-33', dna: 'Elimination sample provided',
        baseMood: 'HOSTILE',
        interviewOpen: 'He asks whether he is being recorded, is told yes, and says "good" in a way that means the opposite.',
        secrets: [
          { req: 'h27', k: 'SURVEILLANCE', t: 'Between November and March he queried Hana Sorenson\'s access records, calendar and door history 214 times, from an administrative account, with no ticket against any of it.' },
          { req: 'h28', k: 'CONCEALMENT', t: 'He knew the Level −2 footage had been substituted within a week and said nothing, because an audit of that system would have exposed his own queries.' },
          { req: 'q:q_teo_press3', k: 'THE STALKER', t: 'He is the man Hana was frightened of. He had followed her to her car twice and she had reported it to nobody but Karin Lidell.' }
        ],
        clearedBy: 'ded:x_teodor'
      },
      {
        id: 'orla', name: 'Orla Brennan', age: 46, portrait: 'orla-brennan-7',
        occupation: 'Head of client onboarding',
        relation: 'Colleague. Approved two of the three entities Hana was auditing.',
        background: 'Fourteen years. Signs the file that says a client is who they say they are. Has signed eleven thousand of them ' +
          'and remembers none, which is either a professional necessity or the whole problem.',
        personality: 'Brisk, defensive, treats every question as an audit finding.',
        alibi: 'Left the building at 17:40 to collect her son.',
        alibiSupport: 'School club register, 17:58.',
        motive: 'Her signature is on two files that do not survive inspection.',
        movements: 'Card out at 17:41. No return.',
        printCode: 'BF-34', dna: 'Not requested',
        baseMood: 'DEFENSIVE',
        interviewOpen: 'She has brought a lever-arch file and opens it at a tab, which is not an answer to anything but does look like one.',
        secrets: [
          { req: 'h24', k: 'PAYMENT', t: 'Received €40,000 in three "consultancy" payments from an entity ultimately owned by the same nominee chain as Ferro Trust.' },
          { req: 'q:q_orl_press2', k: 'WHAT SHE SIGNED', t: 'She approved Vireo Holdings and Aldan Partners on beneficial-ownership evidence she had been told to accept and knew was thin.' }
        ],
        clearedBy: 'ded:x_orla'
      },
      {
        id: 'patrice', name: 'Patrice Colombe', age: 58, portrait: 'patrice-colombe-12',
        occupation: 'Engagement partner, Halvern & Roe (external auditors)',
        relation: 'External auditor. Signed four clean opinions on Meridian.',
        background: 'Thirty-one years in practice, the last nine on this engagement, which is two years past his own firm\'s rotation policy. ' +
          'The extension was granted by a committee Anton Vasek sits on.',
        personality: 'Courteous, elliptical, has spent three decades not writing things down.',
        alibi: 'At his firm\'s offices in the city; nowhere near Falkbridge.',
        alibiSupport: 'Office access records; a partners\' meeting until 19:00.',
        motive: 'Four clean opinions that a forensic accountant was about to contradict.',
        movements: 'Not in Falkbridge on 9 March.',
        printCode: 'BF-35', dna: 'Not requested',
        baseMood: 'COOPERATIVE',
        interviewOpen: 'He declines coffee, water and the offer of a solicitor, all with the same small smile.',
        secrets: [
          { req: 'h25', k: 'CONFLICT', t: 'Halvern & Roe billed Meridian €310,000 in "advisory" fees over four years, undeclared alongside the audit.' },
          { req: 'q:q_pat_press2', k: 'WHAT HE SAW', t: 'He raised the Ferro Trust ownership chain internally in the second year and was told the matter was resolved at board level. He recorded nothing.' }
        ],
        clearedBy: 'ded:x_patrice'
      },
      {
        id: 'marcus', name: 'Marcus Sorenson', age: 40, portrait: 'marcus-sorenson-3',
        occupation: 'Structural engineer',
        relation: 'Husband, separated eleven months. Ongoing dispute over their daughter.',
        background: 'They separated last April. Contact arrangements were before the court in February. ' +
          'A life policy on Hana pays £400,000 to him. He reported her missing at 07:15 on 10 March.',
        personality: 'Wretched, angry at everyone including himself, entirely without self-pity.',
        alibi: 'At home in Ardwell with his daughter from 17:30.',
        alibiSupport: 'A neighbour, a food delivery at 18:44, and a six-year-old.',
        motive: 'A life policy and a custody dispute he was losing.',
        movements: 'Ardwell all evening. His home is 900m from the station where the woman in the coat got off.',
        printCode: 'BF-36', dna: 'Elimination sample provided',
        baseMood: 'HOSTILE',
        interviewOpen: 'He has been interviewed four times already and knows exactly which of your colleagues thought it was him.',
        secrets: [
          { req: 'h29', k: 'POLICY', t: 'A £400,000 term policy on his wife\'s life, in force since 2019, premiums paid from a joint account.' },
          { req: 'q:q_mar_press2', k: 'THE ALLEGATION', t: 'An allegation of violence made in the custody proceedings was withdrawn in January after the family court found it "not made in good faith".' },
          { req: 'q:q_mar_4', k: 'WHAT SHE TOLD HIM', t: 'On 6 March Hana told him she thought somebody at work was following her, and asked him to keep their daughter for a fortnight.' }
        ],
        clearedBy: 'ded:x_marcus'
      },
      {
        id: 'nadia', name: 'Nadia Farooqi', age: 29, portrait: 'nadia-farooqi-8',
        occupation: 'Forensic accountant (junior), Meridian Trust',
        relation: 'Hana\'s direct report. Worked on all three entity files.',
        background: 'Two years qualified, ferociously capable, and third in line for a job there are two of. ' +
          'Had access to every working paper Hana produced.',
        personality: 'Composed until the exact moment she is not.',
        alibi: 'Left at 18:10 for a gym class at 18:45.',
        alibiSupport: 'Gym entry scan, 18:39.',
        motive: 'Advancement. And a thing she did on 9 March that she has not told anybody about.',
        movements: 'Card out 18:11. Gym 18:39.',
        printCode: 'BF-37', dna: 'Not requested',
        baseMood: 'COOPERATIVE',
        interviewOpen: 'She has clearly decided in advance how much she is going to say, and it is not enough.',
        secrets: [
          { req: 'h07', k: 'THE LEAK', t: 'At 17:52 on 9 March she forwarded Hana\'s draft report to Anton Vasek from her own account.' },
          { req: 'q:q_nad_press2', k: 'WHY', t: 'She had been told that flagging "quality concerns" directly to the managing director would be noticed favourably at promotion.' }
        ],
        clearedBy: 'ded:x_nadia'
      }
    ],

    /* ================= LOCATIONS ================= */
    locations: [
      {
        id: 'level2', name: 'Meridian House — Level −2 car park',
        desc: 'Forty-one bays, a lobby door on a card reader, a fire stair with painted concrete nosings, and a grit store under the ramp. ' +
          'Six cameras, all of them pointed at the bays and none at the stair.',
        spots: [
          { id: 'l_stair', name: 'Fire stair, Level −2 to Level −1', hint: 'No camera covers it.', result: 'Fourteen steps of painted concrete. On the seventh nosing down, a 30mm section of paint is chipped away and the concrete beneath is bright. Beside it, in the angle of the tread, a dark deposit that has been wiped rather than washed.', yields: ['h03'] },
          { id: 'l_bay41', name: 'Bay 41 and the barrier', hint: 'Where the fleet cars live.', result: 'Bays 38 to 41 are reserved for the pool fleet. The barrier system logs every entry and exit by transponder and plate, independently of the cameras.', yields: ['h11'] },
          { id: 'l_grit', name: 'Grit store, under the ramp', hint: 'Winter salt for the ramp.', result: 'A cage of 25kg polypropylene sacks of rock salt and grit, delivered in November. The pallet count on the delivery note is 40. There are 37 sacks, and the manifest has not been altered.', yields: ['h04'] },
          { id: 'l_cctv', name: 'Camera coverage of Level −2', hint: 'Six cameras, and the recorder.', result: 'The video management system holds ninety days. The export for 9 March, 18:00–18:40, plays perfectly, is the right length, and carries the right timestamp burn-in.', yields: ['h05'] },
          { id: 'l_door', name: 'Lobby door card reader', hint: 'The only carded route from the lifts.', result: 'A reader on the Level −2 lobby door, logging card ID and direction. It is not administered by the same platform as the cameras, which is the single most useful accident in this file.', yields: ['h06'] },
          { id: 'l_drain', name: 'Floor drain beside bay 41', hint: 'The floor falls towards it.', result: 'A cast gully with a removable grate. In the trap: grit, oil, cigarette filters, and a single tortoiseshell hair clasp of a pattern sold by four shops in the county.', yields: ['h30'] }
        ]
      },
      {
        id: 'meridian', name: 'Meridian House — offices',
        desc: 'Four floors of open plan above a marble lobby with a water feature that nobody has ever looked at. ' +
          'Fourth floor is forensic accounting; second is technology; the managing director is on five, alone.',
        spots: [
          { id: 'm_desk', name: "Hana Sorenson's desk", hint: 'Untouched since 9 March.', result: 'Two monitors, a locked pedestal, a photograph of a child on a beach, and a printed compliment slip in the drawer with a handwritten mobile number that is not in her contacts.', yields: ['h01', 'h31'] },
          { id: 'm_mail', name: 'Mail and file server', hint: 'What she sent and what was sent about her.', result: 'Server-side mail store, retained. Her sent items end at 16:40 with an encrypted message to her own private address. Someone else\'s sent items are more interesting.', yields: ['h02', 'h07'] },
          { id: 'm_print', name: 'Secure print queue', hint: 'Jobs held until released at the device.', result: 'A job submitted at 17:47 by H.SORENSON, 62 pages, released at the fourth-floor device at 17:51. The device counter agrees. The pages have not been recovered.', yields: ['h08'] },
          { id: 'm_files', name: 'Client files — Vireo, Aldan, Ferro', hint: 'The three entities she was auditing.', result: 'Three onboarding files, two of them signed by Orla Brennan, all three sharing a registered agent, a correspondence address and a company secretary.', yields: ['h20', 'h21'] },
          { id: 'm_fleet', name: 'Fleet booking terminal', hint: 'Pool cars are booked with a building card.', result: 'A wall terminal beside the lifts. You tap a card, choose a vehicle, and the keys drop. It records card ID, vehicle, out and in, and the odometer at both ends.', yields: ['h13'] },
          { id: 'm_it', name: 'Access-control and video administration', hint: 'Who can change what.', result: 'Two platforms, one administrator. The video management system keeps an administrative action log that the administrator can clear. He cleared it on 12 March. He did not clear the storage-array journal underneath it, because he did not know it existed.', yields: ['h14', 'h28'] },
          { id: 'm_hr', name: 'HR and system audit records', req: 'flag:it_authority', lockedHint: 'Requires authority to audit administrative accounts.', hint: 'Query logs, ticket references, file notes.', result: 'A query export from the access-control platform, cross-referenced against the ticketing system. Two hundred and fourteen queries against one employee record, none of them attached to a ticket.', yields: ['h27'] }
        ]
      },
      {
        id: 'station', name: 'Falkbridge Parkway & Ardwell',
        req: 'flag:station_access',
        desc: 'A park-and-ride station with sixteen cameras, a ticket gateline, and a footbridge. Two stops up the line, Ardwell: one platform, one car park, one ANPR camera on the entrance.',
        spots: [
          { id: 't_gate', name: 'Gateline, 18:52', hint: 'The frame the whole case was built on.', result: 'A woman in a grey wool coat, hood up, presenting a season card registered to H. Sorenson. Face not visible at any point. The bag is on the left shoulder.', yields: ['h15'] },
          { id: 't_platform', name: 'Platform 2 and the 18:52 service', hint: 'Four cameras, one train.', result: 'The same coat boards the rear unit at 18:53:40 and sits with the hood up for the entire journey. At 19:11 she alights at Ardwell.', yields: ['h16'] },
          { id: 't_ardwell', name: 'Ardwell station car park', hint: 'One camera on the entrance.', result: 'ANPR on the entrance and exit. At 19:16:22 a blue hatchback leaves the car park. The plate is registered to K. Lidell of Falkbridge.', yields: ['h17'] },
          { id: 't_bridge', name: 'Ardwell footbridge and bins', hint: 'Emptied on a Tuesday.', result: 'The bins were emptied on 11 March and the contents went to a transfer station and then to landfill. The handset is not recoverable. The bridge camera, however, is.', yields: ['h18'] },
          { id: 't_season', name: 'Season card usage record', hint: 'Every tap, both ends.', result: 'The card was used at Falkbridge at 18:52:14 and at Ardwell at 19:11:50. It had not been used at all that morning — she drove in, as she had every day that week.', yields: ['h19'] }
        ]
      },
      {
        id: 'kelsmere', name: 'Kelsmere Reservoir',
        desc: 'Forty-one miles north on the B4174. A water company access track with a locked gate, a north shore that shelves quickly, ' +
          'and no lighting of any kind.',
        spots: [
          { id: 'k_recovery', name: 'Recovery point, north shore', hint: '4.1m of water, 22m from the bank.', result: 'She was weighted with two 25kg grit sacks tied through the coat with blue polypropylene twine. The sacks carry a batch code printed by the supplier for each delivery.', yields: ['h09'] },
          { id: 'k_gate', name: 'Water company access gate', hint: 'A padlock and a key register.', result: 'A commercial padlock on the access track. The water company issues keys to eleven contractors and logs each issue. One of the eleven is the facilities contractor for Meridian House.', yields: ['h10'] },
          { id: 'k_track', name: 'Access track and turning area', hint: 'Soft ground in March.', result: 'A turning circle of compacted stone with soft margins. Two tyre impressions in the margin, cast in March by the search team and never compared to anything because there was nothing to compare them to.', yields: ['h12'] },
          { id: 'k_anpr', name: 'B4174 camera, Hollowmoor junction', hint: 'The only camera on that road.', result: 'A single fixed ANPR unit at the junction eleven miles south of the reservoir, retained for 12 months.', yields: ['h32'] }
        ]
      },
      {
        id: 'homes', name: 'Residences',
        req: 'flag:warrant3',
        desc: 'Three addresses, entered under authority: a flat in Falkbridge, a house in Ardwell, and a converted mill at Hallowfield.',
        spots: [
          { id: 'r_karin', name: "Karin Lidell's flat", hint: 'She has not been sleeping.', result: 'On the back of the bedroom door, on a hanger, inside a dry-cleaning bag: a grey wool coat, size 12, with a repaired lining. It is not her size and it is not her coat.', yields: ['h33'] },
          { id: 'r_marcus', name: "Marcus Sorenson's house, Ardwell", hint: '900m from the station.', result: 'A child\'s room, a delivery bag from 9 March still in the recycling, and a man who has been sleeping in a chair by the front door since March.', yields: ['h34'] },
          { id: 'r_vasek', name: "Anton Vasek's house, Hallowfield", hint: 'A converted mill and a double garage.', result: 'In the garage, on a shelf of paint tins, a coil of blue polypropylene twine with the cut end still splayed. In a drawer in the study, a folded printout of 62 pages, stapled, with a coffee ring on page one.', yields: ['h35', 'h36'] }
        ]
      }
    ],

    /* ================= EVIDENCE ================= */
    evidence: [
      { id: 'h00', name: 'Missing person file — original', category: 'document', where: 'Case file', source: { kind: 'start' }, docId: 'm01', summary: 'Eleven days of enquiry built outward from the 18:52 gateline frame.', detail: 'The original investigation. Every action in it — the canvass, the terminus search, the appeal — starts from one assumption: that the woman in the grey coat is Hana Sorenson.\n\nNobody tested the assumption, because it did not look like an assumption. It looked like a photograph.', implications: [{ k: 'context', t: 'The entire post-18:52 timeline rests on a single unverified identification.' }] },
      { id: 'h01', name: "Hana's working papers", category: 'document', where: 'Meridian House — 4th floor', source: { kind: 'search' }, docId: 'm02', summary: 'A closing report on three entities: Vireo, Aldan, Ferro. €14.2m in fourteen months.', detail: 'Her draft runs to sixty-two pages. It does not accuse anybody of anything. It sets out, patiently, that three unrelated clients share a registered agent, a correspondence address, a company secretary and a pattern of transfers, and that beneficial ownership evidence for all three has been requested twice and not supplied.\n\nThe final paragraph asks for the matter to be referred outside the firm.', implications: [{ k: 'implies', t: 'She was one step from putting it beyond the building\'s control.' }], critical: true },
      { id: 'h02', name: 'Encrypted self-addressed message, 16:40', category: 'digital', where: 'Mail server', source: { kind: 'search' }, summary: 'She sent the draft to her own private address at 16:40 on 9 March.', detail: 'A single encrypted attachment to a personal account she had never used from a company machine before.\n\nThis is what a person does when they have stopped trusting the place they work.', implications: [{ k: 'implies', t: 'By late afternoon on 9 March she was protecting her own work from her own employer.' }] },
      { id: 'h07', name: 'Forwarded draft — 17:52', category: 'digital', where: 'Mail server', source: { kind: 'search' }, docId: 'm03', people: ['nadia', 'vasek'], summary: 'N. Farooqi forwarded Hana\'s draft to A. Vasek at 17:52 on 9 March.', detail: 'From the sent items of Nadia Farooqi: the full sixty-two page draft, attached, to the managing director, at 17:52:11, with four words in the body: *"You should see this."*\n\nIt was read at 17:56. Thirteen minutes before Hana Sorenson\'s last recorded movement in the building.', implications: [{ k: 'proves', t: 'Anton Vasek knew the contents of the report before she left the building.' }, { k: 'proves', t: 'He had thirteen minutes\' notice.' }], critical: true },
      { id: 'h08', name: 'Secure print job, 17:47', category: 'digital', where: 'Meridian House', source: { kind: 'search' }, summary: '62 pages submitted by H.SORENSON at 17:47, released at the 4th-floor device 17:51. Pages never recovered.', detail: 'The queue and the device counter agree: sixty-two pages, released, collected.\n\nThe document is not in her desk, her bag, her car or her flat. She printed her own report at ten to six and it left the building with somebody.', implications: [{ k: 'implies', t: 'A physical copy of the report existed and is missing.' }] },
      { id: 'h03', name: 'Fire stair — chipped nosing and wiped deposit', category: 'physical', where: 'Level −2 fire stair', source: { kind: 'search' }, summary: 'Paint chipped from the seventh nosing; a wiped deposit in the tread angle.', detail: 'A 30mm section of nosing paint removed by impact, exposing bright concrete — an event, not wear.\n\nIn the angle where tread meets riser, a deposit that has been wiped along its length rather than washed away. Wiping moves material to the ends of the stroke and drives it into the surface, which is why wiping is worse than doing nothing.', implications: [{ k: 'implies', t: 'A forceful impact occurred against this edge.' }, { k: 'implies', t: 'Somebody attempted to clean it.' }], forensicId: 'n3', critical: true },
      { id: 'h04', name: 'Grit store — three sacks short', category: 'observation', where: 'Level −2 grit store', source: { kind: 'search' }, summary: 'Delivery note says 40 sacks. 37 remain. No usage record.', detail: 'Rock salt and grit, 25kg polypropylene sacks, delivered 14 November, batch code printed on each sack by the supplier.\n\nThe facilities log records ramp gritting on six occasions, each consuming half a sack. Six half-sacks is three sacks. Thirty-seven remain of forty.\n\nWhich is correct, and therefore useless — until you count what was recovered from the reservoir.', implications: [{ k: 'context', t: 'The store is not obviously short. The batch code is the point, not the count.' }] },
      { id: 'h09', name: 'Weighting recovered with the body', category: 'physical', where: 'Kelsmere Reservoir', source: { kind: 'search' }, summary: 'Two 25kg grit sacks tied through the coat with blue polypropylene twine.', detail: 'Two sacks, both intact, both carrying the supplier\'s printed batch code **RS-114-NOV**, tied through the coat and under the arms with 6mm blue polypropylene twine, in two half-hitches and a reef knot.\n\nThe sacks are heavy enough and the water deep enough that she should not have been found for years. She was found because the north shore silt is shallower than the chart says.', implications: [{ k: 'proves', t: 'The body was deliberately weighted and concealed.' }, { k: 'implies', t: 'The person who did it had access to bulk grit and to twine.' }], critical: true },
      { id: 'h05', name: 'Level −2 CCTV export, 18:00–18:40', category: 'digital', where: 'Meridian House', source: { kind: 'search' }, docId: 'm05', summary: 'Plays cleanly, correct length, correct timestamp burn-in. Shows nothing at all.', detail: 'Forty minutes across six cameras. No person enters or leaves the frame. No vehicle moves. The timestamp burn-in advances correctly. The file is not corrupt, not truncated, and not obviously edited.\n\nIt is also raining outside from 17:40, and every vehicle that arrives in this footage is dry.', implications: [{ k: 'context', t: 'Absence of activity in a busy car park at six in the evening is itself an anomaly.' }] },
      { id: 'h06', name: 'Level −2 lobby door card log', category: 'digital', where: 'Meridian House', source: { kind: 'search' }, docId: 'm06', people: ['vasek'], summary: 'Vasek\'s card: in at 18:02, out at 18:19. Sorenson\'s card: in at 17:59, never out.', detail: 'The door reader is on a different platform from the cameras, administered separately, and nobody thought about it in March.\n\n17:59:41 — card 0441 (H. SORENSON) — IN\n18:02:16 — card 0102 (A. VASEK) — IN\n18:19:03 — card 0102 (A. VASEK) — OUT\n\nCard 0441 never registers an exit from Level −2 on 9 March or on any day since.', implications: [{ k: 'proves', t: 'Hana Sorenson entered Level −2 at 17:59 and her card never left it.' }, { k: 'proves', t: 'Anton Vasek was in that car park from 18:02 to 18:19.' }], critical: true },
      { id: 'h11', name: 'Car park barrier and plate log', category: 'digital', where: 'Level −2', source: { kind: 'search' }, docId: 'm07', summary: 'A vehicle visible in the CCTV at 18:22 had exited the barrier at 17:05.', detail: 'The barrier system is transponder-and-plate based and entirely independent of the cameras.\n\nOn 9 March, index **YH19 CPD** — a silver estate belonging to a second-floor employee — exits at 17:05:48 and does not return.\n\nThe same vehicle is plainly parked in bay 26 in the "18:22" camera frame.\n\nA car cannot be in a bay it left seventy-seven minutes earlier.', implications: [{ k: 'proves', t: 'The Level −2 camera export for 9 March is not footage of 9 March.' }], critical: true },
      { id: 'h13', name: 'Fleet booking — MER-04', category: 'digital', where: 'Meridian House', source: { kind: 'search' }, docId: 'm08', people: ['vasek'], summary: 'Booked out 18:10 on card 0441 (Sorenson); returned 23:38; odometer +71 miles.', detail: 'The wall terminal beside the lifts records card, vehicle, times and odometer.\n\nOUT 18:10:55 — card 0441 (H. SORENSON) — MER-04 — odo 44,206\nIN  23:38:12 — MER-04 — odo 44,277\n\nSeventy-one miles. Meridian House to Kelsmere Reservoir by the B4174 and back is sixty-eight, plus the estate roads.\n\nHer card booked that car eleven minutes after she was last seen alive and five hours before it came back.', implications: [{ k: 'proves', t: 'A pool vehicle covered 71 miles that evening on Hana Sorenson\'s card.' }, { k: 'implies', t: 'Whoever used it had her card, which was never handed in and has not been found.' }], critical: true },
      { id: 'h32', name: 'B4174 ANPR — Hollowmoor junction', category: 'digital', where: 'Kelsmere approach', source: { kind: 'search' }, docId: 'm09', summary: 'MER-04 northbound 21:05:40, southbound 22:51:16, on 9 March.', detail: 'A single fixed camera at the junction eleven miles south of the reservoir, retained twelve months and never queried in March because nobody was looking forty-one miles north.\n\n21:05:40 — northbound — MER-04\n22:51:16 — southbound — MER-04\n\nOne hour forty-six minutes between them. The gate to the north shore is fourteen minutes from that junction.', implications: [{ k: 'proves', t: 'Pool car MER-04 travelled to the Kelsmere area and back on the night of 9 March.' }], critical: true },
      { id: 'h10', name: 'Reservoir gate key register', category: 'document', where: 'Kelsmere Reservoir', source: { kind: 'search' }, docId: 'm10', summary: 'Eleven contractor keys issued. Key 07 is held by the facilities contractor for Meridian House.', detail: 'The water company issues keys to the north shore access track to eleven contractors and records each issue by name and organisation.\n\nKey 07: **Ashgrove Facilities Management** — who hold the total facilities contract for Meridian House, including the Level −2 grit store, and who keep their key cabinet in the Meridian House basement plant room.\n\nThe cabinet is opened with a building card. The card reader on it logs.', implications: [{ k: 'proves', t: 'A key to that gate was accessible from inside Meridian House.' }] },
      { id: 'h37', name: 'Plant room key cabinet log', category: 'digital', where: 'Meridian House', source: { kind: 'auto', req: 'h10' }, docId: 'm11', people: ['vasek'], summary: 'Cabinet opened by card 0102 (A. Vasek) at 18:24 on 9 March; closed 23:52.', detail: 'The Ashgrove key cabinet in the basement plant room is on a carded lock that logs each opening.\n\n18:24:31 — card 0102 (A. VASEK) — OPEN\n23:52:07 — card 0102 (A. VASEK) — OPEN\n\nThe managing director of a fund administration business has no operational reason to open a facilities contractor\'s key cabinet at any time, and certainly not twice in one night.', implications: [{ k: 'proves', t: 'Vasek accessed the cabinet containing the reservoir gate key at 18:24 and returned it at 23:52.' }], critical: true },
      { id: 'h12', name: 'Tyre impressions, reservoir turning area', category: 'forensic', where: 'Kelsmere Reservoir', source: { kind: 'search' }, summary: 'Two casts taken in March. Never compared, because nothing had been identified to compare them to.', detail: 'Casts of a front and rear impression in the soft margin of the turning circle, taken on 21 March.\n\nTread pattern, section width and wear characteristics were recorded. In March there was no candidate vehicle. There is now.', implications: [{ k: 'context', t: 'Useless in isolation. Decisive once a vehicle exists.' }], forensicId: 'n5' },
      { id: 'h30', name: 'Hair clasp from the Level −2 drain', category: 'physical', where: 'Level −2 floor gully', source: { kind: 'search' }, summary: 'Tortoiseshell clasp in the drain trap beside bay 41.', detail: 'Recovered from the trap of the gully six metres from bay 41. Tortoiseshell effect, sprung, one tooth broken.\n\nIn the photograph on her desk, taken in August, Hana Sorenson is wearing it.\n\nThere is a single hair still in it.', implications: [{ k: 'implies', t: 'The deceased was physically present on Level −2, near bay 41, and something happened abruptly enough to take a clasp out of her hair.' }], forensicId: 'n4', critical: true },
      { id: 'h15', name: 'Gateline frame, 18:52:14', category: 'digital', where: 'Falkbridge Parkway', source: { kind: 'search' }, docId: 'm12', summary: 'Grey coat, hood up, face never visible. Season card registered to H. Sorenson.', detail: 'The frame that ran on the news for eleven days. The coat is unmistakable — Hana Sorenson wore it every day of the winter, and it has a repaired lining visible at the hem in three frames.\n\nAt no point in sixteen cameras across two stations is the wearer\'s face visible. The hood is up throughout, indoors and out.', implications: [{ k: 'context', t: 'A coat was identified. A person was assumed.' }] },
      { id: 'h16', name: 'Anthropometric analysis of the gateline figure', category: 'forensic', where: 'Laboratory', source: { kind: 'lab' }, forensicId: 'n6', people: ['karin'], docId: 'm13', summary: 'Standing height 163–166cm. Hana Sorenson was 171cm. Bag carried on the left shoulder; she was right-shouldered.', detail: 'Photogrammetric analysis against surveyed reference points in the gateline.\n\nStanding height: **163–166 cm**. Hana Sorenson measured 171 cm at post-mortem and 171 cm on her medical record.\n\nGait: stride length and cadence inconsistent with the subject in reference footage of Hana Sorenson from 6 March.\n\nThe bag is carried on the left shoulder in every frame. In eleven items of reference footage, Hana Sorenson carries it on the right.\n\nKarin Lidell measures 164 cm.', implications: [{ k: 'proves', t: 'The woman filmed at 18:52 is not Hana Sorenson.' }, { k: 'proves', t: 'Every hour of the official timeline after 18:52 belongs to somebody else.' }], critical: true },
      { id: 'h17', name: 'Ardwell car park ANPR, 19:16', category: 'digital', where: 'Ardwell station', source: { kind: 'search' }, docId: 'm14', people: ['karin'], summary: 'Blue hatchback registered to K. Lidell leaves Ardwell car park at 19:16:22.', detail: 'The woman in the coat alights at 19:11:50. Five minutes and thirty-two seconds later a blue hatchback registered to Karin Lidell of Falkbridge leaves the station car park.\n\nThe same vehicle entered that car park at 07:44 that morning, which is eleven hours before Karin Lidell was at her desk in Falkbridge, twenty-two miles away.\n\nShe left her car at Ardwell before work, on purpose, and took the train in.', implications: [{ k: 'proves', t: 'The journey was planned in advance, in the morning.' }, { k: 'implies', t: 'The woman on the train drove home in Karin Lidell\'s car.' }], critical: true },
      { id: 'h18', name: 'Ardwell footbridge camera, 19:14', category: 'digital', where: 'Ardwell station', source: { kind: 'search' }, summary: 'The coat drops a small dark object into the footbridge bin at 19:14:08.', detail: 'A single fixed camera on the footbridge, low resolution, retained because nobody had ever asked for it.\n\nAt 19:14:08 the figure in the grey coat pauses at the bin, reaches into the right coat pocket, and drops a small dark object.\n\nHana Sorenson\'s handset ceased transmitting at 19:20 in the Ardwell cell. The bins were emptied on 11 March.', implications: [{ k: 'proves', t: 'The handset was disposed of by the woman in the coat, not by Hana Sorenson.' }] },
      { id: 'h19', name: 'Season card usage — 9 March', category: 'document', where: 'Rail operator', source: { kind: 'search' }, docId: 'm15', summary: 'Used at 18:52 and 19:11. Not used that morning — she drove in all week.', detail: 'Hana Sorenson\'s season card records two taps on 9 March: Falkbridge 18:52:14, Ardwell 19:11:50.\n\nThere is no morning tap. Her own car was in the Meridian House Level −2 car park, in bay 12, where it remained until it was seized on 21 March.\n\nA woman who drove to work does not have her season card in her coat unless the coat is not hers to plan for.', implications: [{ k: 'implies', t: 'The card was handed over with the coat.' }] },
      { id: 'h33', name: 'Grey wool coat in Karin Lidell\'s flat', category: 'physical', where: 'Falkbridge — flat', source: { kind: 'search' }, people: ['karin'], summary: 'Size 12, repaired lining, in a dry-cleaning bag. Karin Lidell takes a size 8.', detail: 'On the back of the bedroom door, cleaned and bagged. Size 12 with a hand-repaired lining at the left hem — the repair visible in the gateline frames.\n\nKarin Lidell takes a size 8. She has kept it, cleaned, for eleven days, on the back of a door she has to look at every morning.', implications: [{ k: 'proves', t: 'The coat filmed at 18:52 was in Karin Lidell\'s possession.' }], critical: true },
      { id: 'h20', name: 'Client files — Vireo, Aldan, Ferro', category: 'document', where: 'Meridian House', source: { kind: 'search' }, docId: 'm16', people: ['orla'], summary: 'Three "unrelated" clients sharing agent, address, secretary and transfer pattern.', detail: 'Three onboarding files. Two signed by Orla Brennan, one by a leaver.\n\nAll three name Corvenna Corporate Services as registered agent, all three use the same correspondence address in Vaduz, and all three appoint the same company secretary.\n\nBeneficial ownership in all three cases is evidenced by a certificate from the registered agent — that is, by the same people, certifying themselves.', implications: [{ k: 'implies', t: 'The three entities are one entity wearing three hats.' }] },
      { id: 'h21', name: 'Transfer pattern — €14.2m', category: 'financial', where: 'Meridian House', source: { kind: 'search' }, docId: 'm17', summary: 'Funds cycle Vireo → Aldan → Ferro and out, in fourteen months.', detail: 'Two hundred and six transfers. Money enters as a client subscription to Vireo, is paid as a "management fee" to Aldan, is paid as a "loan repayment" to Ferro, and leaves.\n\nNothing is ever invested in anything. The aggregate is **€14.2m** and the round-trip time is between four and eleven days.', implications: [{ k: 'proves', t: 'The three entities exist to move money, not to hold it.' }], critical: true },
      { id: 'h22', name: 'Beneficial ownership — the nominee chain', category: 'financial', where: 'Registry disclosure', source: { kind: 'lab' }, forensicId: 'n7', docId: 'm18', people: ['vasek'], summary: 'Ferro Trust Anstalt resolves, through two nominees, to A. Vasek.', detail: 'The registered agent\'s certificate names a nominee. The nominee is a professional trustee in Vaduz who acts for one hundred and six entities.\n\nProduction against the trustee, executed on 24 March, produces the underlying mandate. It names a second nominee. The second nominee\'s mandate names a natural person and gives a passport number.\n\nThe passport number is **Anton Vasek\'s**.', implications: [{ k: 'proves', t: 'Anton Vasek is the ultimate beneficial owner of a client entity his own firm administers.' }, { k: 'proves', t: 'The report Hana Sorenson wrote would have ended his career and his liberty.' }], critical: true },
      { id: 'h23', name: 'Where the money went', category: 'financial', where: 'Financial investigation', source: { kind: 'auto', req: 'h22' }, docId: 'm19', people: ['vasek'], summary: '€9.6m spent: property, a vessel, and a settlement paid to a former employee in 2021.', detail: 'Of €14.2m, €4.6m remains in the chain. €9.6m has been spent.\n\n€3.1m — Hallowfield Mill and eleven acres, 2019.\n€1.4m — a 54ft motor yacht, Palma, 2020.\n€2.2m — a settlement and non-disclosure agreement with a former Meridian employee, 2021.\n€2.9m — miscellaneous, over four years.\n\nThe 2021 settlement was paid to a woman who had raised, internally, the ownership of Ferro Trust Anstalt.', implications: [{ k: 'proves', t: 'The money is gone and cannot be quietly returned.' }, { k: 'implies', t: 'Somebody had raised this before and been paid to stop.' }], critical: true },
      { id: 'h24', name: 'Payments to O. Brennan', category: 'financial', where: 'Financial investigation', source: { kind: 'lab' }, forensicId: 'n7', docId: 'm20', people: ['orla'], summary: '€40,000 in three "consultancy" payments from an entity in the same nominee chain.', detail: 'Three payments of €15,000, €15,000 and €10,000 across nineteen months, from Halvenna Advisory SC — which shares a nominee with Ferro Trust Anstalt.\n\nDeclared to nobody. Described on her tax return as "consultancy".', implications: [{ k: 'proves', t: 'Orla Brennan was paid by the beneficial owner of a client she onboarded.' }, { k: 'context', t: 'It is corruption. It is not, on its own, a killing.' }] },
      { id: 'h25', name: 'Halvern & Roe advisory fees', category: 'financial', where: 'Financial investigation', source: { kind: 'lab' }, forensicId: 'n7', people: ['patrice'], summary: '€310,000 of undeclared advisory billing alongside four clean audit opinions.', detail: 'The audit fee is €68,000 a year and is disclosed. The advisory billing — "systems assurance", "process review", "transition support" — is €310,000 over four years and is not.\n\nThe rotation extension that kept Colombe on the engagement two years past his firm\'s own policy was granted by a committee on which Anton Vasek sits.', implications: [{ k: 'implies', t: 'The external audit was structurally incapable of finding this.' }] },
      { id: 'h27', name: 'Administrative queries against one employee', category: 'digital', where: 'Meridian House', source: { kind: 'search' }, docId: 'm21', people: ['teodor'], summary: '214 queries against H. Sorenson\'s access, calendar and door history. No tickets.', detail: 'An export from the access-control platform, cross-referenced against the ticketing system.\n\nBetween 4 November and 9 March, the account TRUIZ-ADM ran 214 queries returning the door history, calendar and car park usage of a single employee. None is attached to a ticket, an incident or a request.\n\nThe queries cluster between 16:30 and 18:30 — the half-hours in which she would leave the building.', implications: [{ k: 'proves', t: 'Teodor Ruiz was systematically tracking Hana Sorenson\'s movements for four months.' }, { k: 'implies', t: 'She had a concrete reason to be frightened of somebody at work.' }], critical: true },
      { id: 'h14', name: 'Video system — administrative action log, cleared', category: 'digital', where: 'Meridian House', source: { kind: 'search' }, people: ['teodor'], summary: 'The VMS action log was cleared on 12 March by TRUIZ-ADM.', detail: 'The video management system keeps a log of administrative actions — exports, deletions, retention changes, file replacements — and permits an administrator to clear it.\n\nIt was cleared at 09:14 on 12 March from the account TRUIZ-ADM.\n\nUnderneath it, the storage array keeps its own journal of block-level writes, which is not part of the video system, is not administered by him, and has never been cleared by anybody.', implications: [{ k: 'implies', t: 'Somebody removed the record of what was done to the video system.' }] },
      { id: 'h28', name: 'Storage array journal — file substitution', category: 'digital', where: 'Meridian House', source: { kind: 'search' }, docId: 'm22', summary: 'The 9 March 18:00–18:40 segment was overwritten at 20:41 on 9 March with the 8 March segment.', detail: 'The array journals every block write with a timestamp, a source and a checksum.\n\n09 Mar 20:41:07 — segment CAM01-06 / 09MAR / 1800-1840 — **overwritten**\nSource checksum matches: segment CAM01-06 / **08MAR** / 1800-1840\n\nThe forty minutes in question were replaced, two and a half hours after the killing, with the same forty minutes from the previous day. That is why the cars are dry: on 8 March it did not rain.\n\nThe write originated from a workstation on the fifth floor, not from the technology floor.', implications: [{ k: 'proves', t: 'The footage was deliberately substituted on the evening of 9 March.' }, { k: 'proves', t: 'The substitution was performed from the fifth floor — where the managing director\'s office is.' }, { k: 'eliminates', t: 'The infrastructure manager as the person who performed it.' }], critical: true },
      { id: 'h29', name: 'Life policy on the deceased', category: 'document', where: 'Insurer disclosure', source: { kind: 'question' }, people: ['marcus'], summary: '£400,000 term policy, in force since 2019, payable to M. Sorenson.', detail: 'Taken out jointly in 2019 when they bought the Ardwell house. Premiums paid from a joint account until the separation and from his account since.\n\nHe has not contacted the insurer. The insurer contacted him on 22 March and he did not return the call.', implications: [{ k: 'implies', t: 'A substantial financial benefit accrues to the husband.' }] },
      { id: 'h31', name: 'Compliment slip with a handwritten number', category: 'physical', where: "Hana's desk", source: { kind: 'search' }, summary: 'A mobile number in her handwriting, not in her contacts.', detail: 'A Meridian compliment slip, folded once, in the pedestal drawer. On it, in her hand, an eleven-digit mobile number and the word *"ONLY"*.\n\nThe number is a pay-as-you-go handset activated on 2 March and used for four calls, all to the Financial Conduct Authority whistleblowing line.\n\nThe last call was made at 16:52 on 9 March and lasted nine minutes.', implications: [{ k: 'proves', t: 'She had already begun reporting outside the firm.' }, { k: 'implies', t: 'She had until the following week before it stopped being containable.' }], critical: true },
      { id: 'h34', name: 'Ardwell delivery record, 18:44', category: 'document', where: 'Ardwell', source: { kind: 'search' }, people: ['marcus'], summary: 'Food delivery handed to M. Sorenson at his door at 18:44 on 9 March.', detail: 'Order placed 18:02, delivered 18:44, photograph taken at the door by the courier as required by the platform. The photograph shows him in the doorway with a child behind him.\n\nHe is twenty-two miles from Meridian House and eight hundred metres from Ardwell station.', implications: [{ k: 'eliminates', t: 'Marcus Sorenson from the 18:00–18:20 window at Meridian House.' }] },
      { id: 'h35', name: 'Blue polypropylene twine, Hallowfield garage', category: 'physical', where: 'Hallowfield Mill', source: { kind: 'search' }, people: ['vasek'], summary: 'A coil of 6mm blue twine with a freshly splayed cut end.', detail: 'On a shelf above the paint tins. Six-millimetre blue polypropylene, the cut end splayed and unfused.\n\nThe twine recovered from the body is 6mm blue polypropylene, cut, unfused, of the same construction and lay.', implications: [{ k: 'implies', t: 'The material used to weight the body is present in his garage.' }], forensicId: 'n8', critical: true },
      { id: 'h36', name: 'The missing 62 pages', category: 'document', where: 'Hallowfield Mill — study', source: { kind: 'search' }, people: ['vasek'], summary: 'Hana Sorenson\'s printed draft, stapled, in a drawer in Vasek\'s study.', detail: 'Sixty-two pages, stapled at the corner, with a coffee ring on the title page and the fourth-floor device\'s job footer printed at the base of every sheet.\n\nThis is the copy released at 17:51 on 9 March. It has been read: there are pencil marks in the margin at the paragraphs concerning Ferro Trust Anstalt, and the final page — the one asking for external referral — has been folded over twice.', implications: [{ k: 'proves', t: 'The physical report that left the fourth floor at 17:51 is in Anton Vasek\'s house.' }], critical: true },
      { id: 'h40', name: 'Post-mortem report', category: 'forensic', where: 'Laboratory', source: { kind: 'auto', req: 'lab:n1' }, docId: 'm23', forensicId: 'n1', summary: 'Depressed temporal fracture with a linear crush. No diatoms in marrow. Dead before immersion.', detail: 'A depressed fracture of the right temporal bone with a **linear crush margin 4mm wide and 62mm long** — an edge, not a curved face and not a flat one.\n\nDiatom analysis of femoral marrow: **negative**, against a positive control from the reservoir water. She did not breathe water. She was dead when she entered it.\n\nImmersion of approximately eleven days is consistent with the recovery date.\n\nNo defensive injury. Nothing under the nails.', implications: [{ k: 'proves', t: 'She was killed by an impact against a straight edge.' }, { k: 'proves', t: 'She was dead before she reached the water.' }, { k: 'contradicts', t: 'Any account in which she went into the reservoir alive.' }], critical: true },
      { id: 'h41', name: 'Gastric contents and interval', category: 'forensic', where: 'Laboratory', source: { kind: 'lab' }, forensicId: 'n2', docId: 'm24', summary: 'Death 60–90 minutes after a meal taken at 17:20. Window: 18:20–18:50.', detail: 'Gastric contents correspond to the staff canteen menu of 9 March and to a card transaction at 17:20:44 in her name.\n\nDigestion is arrested at a stage consistent with **sixty to ninety minutes** post-ingestion.\n\nThat places death between **18:20 and 18:50**.\n\nThe woman in the grey coat passed the Falkbridge gateline at 18:52:14.', implications: [{ k: 'proves', t: 'Hana Sorenson was dead before the gateline frame was recorded.' }, { k: 'contradicts', t: 'The entire original investigation.' }], critical: true },
      { id: 'h42', name: 'Stair deposit — DNA', category: 'forensic', where: 'Laboratory', source: { kind: 'lab' }, forensicId: 'n3', summary: 'Blood in the wiped deposit; full profile matching the deceased. Concrete edge matches the wound.', detail: 'The wiped deposit on the seventh nosing yields a full DNA profile matching Hana Sorenson at all loci.\n\nThe chipped nosing presents a straight arris 4mm wide. Superimposition against the temporal fracture crush margin is a match in width, length and angle.\n\nCement and paint particles consistent with the stair coating were recovered from the wound margin at post-mortem.', implications: [{ k: 'proves', t: 'Hana Sorenson\'s head struck that stair nosing.' }, { k: 'proves', t: 'She died on Level −2 of Meridian House.' }], critical: true },
      { id: 'h43', name: 'Hair clasp — hair and contact DNA', category: 'forensic', where: 'Laboratory', source: { kind: 'lab' }, forensicId: 'n4', summary: 'Hair root matches the deceased; a second contact profile on the sprung tang matches A. Vasek.', detail: 'One hair with root sheath: full profile, matches the deceased.\n\nOn the outer face of the sprung tang — the part a hand grips to open the clasp — a low-template contact profile. Interpretable, single contributor.\n\nMatches Anton Vasek. Likelihood ratio in the order of one in ninety million.', implications: [{ k: 'proves', t: 'Anton Vasek had physical contact with an item taken from Hana Sorenson\'s hair, recovered from a drain six metres from bay 41.' }], critical: true },
      { id: 'h44', name: 'Tyre comparison — MER-04', category: 'forensic', where: 'Laboratory', source: { kind: 'lab' }, forensicId: 'n5', summary: 'The reservoir casts match MER-04\'s tyres, including a repaired sidewall scuff.', detail: 'The casts taken on 21 March are compared against MER-04, seized 24 March.\n\nTread pattern and section width correspond. The near-side rear cast reproduces an **irregular wear scallop** and a scuff profile that corresponds to a kerbing repair recorded in MER-04\'s service history on 2 February.\n\nAcquired characteristics of this kind are individualising.', implications: [{ k: 'proves', t: 'Pool car MER-04 was in the reservoir turning area.' }], critical: true },
      { id: 'h45', name: 'Twine comparison', category: 'forensic', where: 'Laboratory', source: { kind: 'lab' }, forensicId: 'n8', summary: 'The garage coil and the body twine are physically continuous — the cut ends match.', detail: 'Six-millimetre blue polypropylene, three-strand, right-hand lay, identical extrusion striations and identical dye lot.\n\nMore than that: the splayed cut end of the coil recovered from the Hallowfield garage and the cut end of the length recovered from the body present **corresponding filament displacement** — a physical fit. They were one piece of twine.', implications: [{ k: 'proves', t: 'The twine that weighted the body was cut from a coil in Anton Vasek\'s garage.' }], critical: true }
    ],

    /* ================= DOCUMENTS ================= */
    documents: [
      {
        id: 'm01', type: 'police-report', title: 'MISSING PERSON — INVESTIGATION SUMMARY', ref: 'MP/0903/SOR', date: '9–20 March',
        org: 'FALKBRIDGE DIVISION — MISSING PERSONS UNIT', stamp: 'SUPERSEDED',
        meta: [['SUBJECT', 'SORENSON, Hana — 38'], ['REPORTED', '10 March, 07:15, by M. Sorenson'], ['LAST SIGHTING (AS RECORDED)', 'Falkbridge Parkway gateline, 18:52:14, 9 March'], ['OUTCOME', 'Body recovered 20 March, Kelsmere Reservoir']],
        blocks: [
          { h: 'BASIS OF THE ENQUIRY' },
          { p: 'The subject was identified on gateline CCTV at Falkbridge Parkway at 18:52:14 on 9 March by her coat and by the use of her registered season card. All subsequent enquiry proceeded from that identification.' },
          { h: 'ACTIONS TAKEN' },
          {
            table: {
              cols: ['DATE', 'ACTION', 'RESULT'],
              rows: [
                ['10 Mar', 'Terminus and intermediate station canvass', 'Negative'],
                ['11 Mar', 'Handset last cell — Ardwell — search of area', 'Negative'],
                ['12 Mar', 'Husband interviewed (1 of 4)', 'No disclosure'],
                ['13 Mar', 'Media appeal using gateline still', 'Sightings: 61, all negative'],
                ['16 Mar', 'Workplace enquiry — "no concerns raised"', 'Closed'],
                ['20 Mar', 'Body recovered, Kelsmere Reservoir', 'Enquiry re-graded']
              ]
            }
          },
          { h: 'REVIEW OFFICER\'S NOTE, 21 MARCH' },
          { p: 'The subject\'s face is [[not visible in any frame]] at either station. The identification rests on a garment and a card. No anthropometric comparison was requested. No enquiry was made at the workplace beyond a telephone call to the managing director.' },
          { p: 'Eleven days of enquiry have been conducted in the wrong direction and, on the medical evidence now available, [[in the wrong hour]].' }
        ]
      },
      {
        id: 'm02', type: 'memo', title: 'DRAFT CLOSING REPORT — ENTITIES V/A/F (EXTRACT)', ref: 'HS/DRAFT/62', date: '9 March', req: 'h01',
        org: 'MERIDIAN TRUST — FORENSIC ACCOUNTING (WORKING PAPER)', stamp: 'DRAFT',
        blocks: [
          { h: 'PARAGRAPH 4 — COMMON FEATURES' },
          { p: 'Vireo Holdings Ltd, Aldan Partners SC and Ferro Trust Anstalt are presented to the firm as unrelated clients. They share: (i) the same registered agent (Corvenna Corporate Services); (ii) the same correspondence address; (iii) the same appointed company secretary; and (iv) a transfer pattern in which funds pass between all three and exit within eleven days.' },
          { h: 'PARAGRAPH 9 — BENEFICIAL OWNERSHIP' },
          { p: 'Beneficial ownership for all three is evidenced solely by certificate of the registered agent. [[The registered agent is therefore certifying its own clients to itself.]] I have requested the underlying mandates on 14 January and again on 21 February. Neither request has been answered.' },
          { h: 'PARAGRAPH 27 — CONCLUSION' },
          { p: 'I do not say that these entities are improper. I say that this firm cannot presently demonstrate that they are proper, that €14.2m has passed through them in fourteen months, and that two written requests for the primary evidence have gone unanswered within the firm.' },
          { p: 'I recommend that the matter be [[referred outside the firm]] and that I be instructed accordingly.' },
          { sign: 'H. Sorenson — draft, 9 March, 16:38.' }
        ]
      },
      {
        id: 'm03', type: 'email', title: 'FORWARDED MESSAGE — 17:52, 9 MARCH', ref: 'MAIL/0903/1752', date: '9 March', dark: true, req: 'h07',
        org: 'MERIDIAN TRUST — MAIL STORE EXTRACT',
        blocks: [
          {
            pre: 'From:    n.farooqi@meridiantrust.com\n' +
              'To:      a.vasek@meridiantrust.com\n' +
              'Sent:    9 March, [[17:52:11]]\n' +
              'Read:    9 March, [[17:56:40]]\n' +
              'Subject: FW: closing report — V/A/F (draft)\n' +
              'Attach:  HS_closing_draft_v4.pdf  (62 pp)\n\n' +
              'You should see this.\n\n' +
              'N.'
          },
          { h: 'NOTE' },
          { p: 'Read at 17:56:40. Card 0441 (H. Sorenson) enters Level −2 at [[17:59:41]] — two minutes and twenty-one seconds later. Card 0102 (A. Vasek) follows at 18:02:16.' }
        ]
      },
      {
        id: 'm05', type: 'log', title: 'VIDEO EXPORT — LEVEL −2, 18:00–18:40, 9 MARCH', ref: 'VMS/0903/L2', date: '9 March', dark: true, req: 'h05',
        org: 'MERIDIAN HOUSE — VIDEO MANAGEMENT SYSTEM',
        blocks: [
          { h: 'EXPORT PROPERTIES' },
          { table: { cols: ['PROPERTY', 'VALUE'], rows: [['Cameras', 'CAM01–CAM06 (Level −2)'], ['Period', '18:00:00 – 18:40:00, 9 March'], ['Duration', '00:40:00 — correct'], ['Timestamp burn-in', 'Present, advancing correctly'], ['Integrity', 'No truncation, no visible edit points'], ['Activity recorded', '[[None. No person, no vehicle movement.]]']] } },
          { h: 'OBSERVATIONS BY THE REVIEWING OFFICER' },
          { list: [
            'Level −2 holds 41 bays for a building of 210 staff. Between 18:00 and 18:40 on a Thursday, thirty-one vehicles left the building according to the barrier system. [[None of them appears in this footage.]]',
            'Rain commenced at Falkbridge at 17:40 and continued until 21:10 (Met records). [[Every vehicle visible in this footage is dry.]]',
            'Bay 26 is occupied throughout by a silver estate, index YH19 CPD.'
          ] }
        ]
      },
      {
        id: 'm06', type: 'log', title: 'CARD READER LOG — LEVEL −2 LOBBY DOOR', ref: 'ACS/0903/L2', date: '9 March', dark: true, req: 'h06',
        org: 'MERIDIAN HOUSE — ACCESS CONTROL (SEPARATE PLATFORM)',
        blocks: [
          {
            table: {
              cols: ['TIME', 'CARD', 'HOLDER', 'DIRECTION'],
              rows: [
                ['17:41:02', '0388', 'O. BRENNAN', 'OUT (ground)'],
                ['[[17:59:41]]', '[[0441]]', '[[H. SORENSON]]', '[[IN]]'],
                ['[[18:02:16]]', '[[0102]]', '[[A. VASEK]]', '[[IN]]'],
                ['18:11:40', '0517', 'N. FAROOQI', 'OUT (ground)'],
                ['[[18:19:03]]', '[[0102]]', '[[A. VASEK]]', '[[OUT]]'],
                ['18:31:22', '0293', 'K. LIDELL', 'OUT (ground)'],
                ['18:47:11', '0204', 'R. Aldiss', 'IN'],
                ['—', '[[0441]]', '[[H. SORENSON]]', '[[NO EXIT — 9 MARCH OR SINCE]]']
              ], flag: [1, 2, 4, 7]
            }
          },
          { h: 'TECHNICAL NOTE' },
          { p: 'This reader runs on the access-control platform. The cameras run on the video management system. [[They are separate products with separate databases and separate administration.]] Whoever attended to the footage did not attend to this.' }
        ]
      },
      {
        id: 'm07', type: 'log', title: 'CAR PARK BARRIER — TRANSPONDER AND PLATE', ref: 'BAR/0903', date: '9 March', dark: true, req: 'h11',
        org: 'MERIDIAN HOUSE — BARRIER SYSTEM (INDEPENDENT)',
        blocks: [
          {
            table: {
              cols: ['TIME', 'PLATE', 'DIRECTION', 'BAY (ASSIGNED)'],
              rows: [
                ['16:48:20', 'LR68 XTA', 'OUT', '19'],
                ['[[17:05:48]]', '[[YH19 CPD]]', '[[OUT]]', '[[26]]'],
                ['17:41:55', 'GD20 NWO', 'OUT', '31'],
                ['18:10:59', 'MER-04 (pool)', 'OUT', '41'],
                ['18:33:07', 'VN17 EBS', 'OUT', '08'],
                ['23:38:20', 'MER-04 (pool)', 'IN', '41']
              ], flag: [1]
            }
          },
          { h: 'THE ANOMALY' },
          { p: 'Index [[YH19 CPD]] exits the car park at 17:05:48 on 9 March and does not return that day.' },
          { p: 'The video export timestamped [[18:22]] on 9 March shows YH19 CPD [[parked in bay 26]].' },
          { p: 'On 8 March, YH19 CPD exited at 19:20. It was therefore in bay 26 at 18:22 on the eighth. It was not there at 18:22 on the ninth.' }
        ]
      },
      {
        id: 'm08', type: 'log', title: 'FLEET BOOKING TERMINAL — MER-04', ref: 'FLT/0903/04', date: '9 March', dark: true, req: 'h13',
        org: 'MERIDIAN TRUST — POOL VEHICLE SYSTEM',
        blocks: [
          {
            pre: 'VEHICLE  MER-04   (grey estate, pool)\n\n' +
              'OUT   09 Mar [[18:10:55]]   card [[0441  H. SORENSON]]   odo [[44,206]]\n' +
              'IN    09 Mar [[23:38:12]]   (no card presented — key return)   odo [[44,277]]\n\n' +
              'DISTANCE  [[71 miles]]\n' +
              'PURPOSE FIELD  (blank)\n' +
              'AUTHORISER     (blank — self-service)\n\n' +
              'PREVIOUS BOOKING  06 Mar 09:14–11:40  card 0155  odo 44,171–44,206'
          },
          { h: 'NOTE' },
          { p: 'Meridian House to the Kelsmere north-shore access gate by the B4174 is 34 miles. Return: 68. Plus estate and access roads: [[68–72]].' },
          { p: 'Card 0441 was used at 18:10:55 to book this vehicle. On the medical evidence, Hana Sorenson was dead or dying at that moment, one floor below, [[eleven minutes after her card entered Level −2 and never came out]].' }
        ]
      },
      {
        id: 'm09', type: 'log', title: 'ANPR — B4174 HOLLOWMOOR JUNCTION', ref: 'ANPR/B4174/0903', date: '9 March', dark: true, req: 'h32',
        org: 'REGIONAL ANPR — 12 MONTH RETENTION',
        blocks: [
          {
            table: {
              cols: ['TIME', 'PLATE', 'DIRECTION', 'CONFIDENCE'],
              rows: [
                ['20:44:12', 'KY19 PLM', 'NB', '0.99'],
                ['[[21:05:40]]', '[[MER-04]]', '[[NORTHBOUND]]', '0.98'],
                ['21:31:55', 'DA68 RRV', 'SB', '0.97'],
                ['[[22:51:16]]', '[[MER-04]]', '[[SOUTHBOUND]]', '0.99'],
                ['23:12:03', 'LT20 WHN', 'SB', '0.96']
              ], flag: [1, 3]
            }
          },
          { p: 'Hollowmoor junction to the north-shore access gate: [[14 minutes]]. Time between the two MER-04 reads: [[1 h 45 m 36 s]].' },
          { p: 'This camera was not queried in March. The enquiry was looking north-east along the rail corridor and had no reason to consider a road forty-one miles north.' }
        ]
      },
      {
        id: 'm10', type: 'permit', title: 'ACCESS KEY REGISTER — NORTH SHORE TRACK', ref: 'KWC/KLS/NS', date: 'Current', req: 'h10',
        org: 'KELSMERE WATER — ESTATES DEPARTMENT',
        blocks: [
          {
            table: {
              cols: ['KEY', 'ISSUED TO', 'PURPOSE', 'ISSUED'],
              rows: [
                ['01–04', 'Kelsmere Water operations', 'Routine', '—'],
                ['05', 'Environment agency', 'Sampling', '2019'],
                ['06', 'Brandell Fencing', 'Boundary', '2022'],
                ['[[07]]', '[[Ashgrove Facilities Management]]', '[[Grounds & winter maintenance, contract sites]]', '[[2021]]'],
                ['08–11', 'Various contractors', 'Various', '—']
              ], flag: [3]
            }
          },
          { p: 'Ashgrove Facilities Management holds the total facilities contract for [[Meridian House]], including the Level −2 grit store and ramp gritting.' },
          { p: 'Ashgrove\'s key cabinet for this region is located in the [[Meridian House basement plant room]] and is opened with a Meridian building card.' }
        ]
      },
      {
        id: 'm11', type: 'log', title: 'PLANT ROOM KEY CABINET — ACCESS LOG', ref: 'ACS/PLANT/0903', date: '9 March', dark: true, req: 'h37',
        org: 'MERIDIAN HOUSE — ACCESS CONTROL',
        blocks: [
          {
            pre: '05 Mar 07:12   card 0611  ASHGROVE (contractor)   OPEN\n' +
              '07 Mar 07:09   card 0611  ASHGROVE (contractor)   OPEN\n' +
              '[[09 Mar 18:24:31   card 0102  A. VASEK              OPEN]]\n' +
              '[[09 Mar 23:52:07   card 0102  A. VASEK              OPEN]]\n' +
              '12 Mar 07:15   card 0611  ASHGROVE (contractor)   OPEN'
          },
          { h: 'NOTE' },
          { p: 'Card 0102 has no other recorded interaction with this cabinet in the 24 months of retained data. The cabinet contains contractor keys for eleven sites including the [[Kelsmere north shore access track]].' },
          { p: 'The second opening at 23:52:07 is fourteen minutes after MER-04 was returned to bay 41.' }
        ]
      },
      {
        id: 'm12', type: 'log', title: 'GATELINE STILL — FALKBRIDGE PARKWAY 18:52:14', ref: 'RAIL/FBP/0903', date: '9 March', dark: true, req: 'h15',
        org: 'RAIL OPERATOR — CCTV DISCLOSURE',
        blocks: [
          { h: 'DESCRIPTION OF THE FRAME' },
          { p: 'Female figure, grey wool three-quarter coat, hood raised, dark trousers, shoulder bag on the [[left]] shoulder. Presents a season card at gate 3. Face not visible; the hood is raised inside a covered concourse.' },
          {
            table: {
              cols: ['FEATURE', 'GATELINE FIGURE', 'H. SORENSON (REFERENCE)'],
              rows: [
                ['Coat', 'Grey wool, repaired lining at left hem', 'Identical — hers'],
                ['Season card', 'Registered H. SORENSON', 'Hers'],
                ['[[Height (photogrammetric)]]', '[[163–166 cm]]', '[[171 cm]]'],
                ['[[Bag shoulder]]', '[[Left, all frames]]', '[[Right, 11 reference items]]'],
                ['Face', 'Not visible in any frame', '—'],
                ['Hood', 'Raised throughout, indoors', 'Not habitual']
              ], flag: [2, 3]
            }
          },
          { p: 'The original enquiry recorded this as a positive identification. It is an identification of a coat.' }
        ]
      },
      {
        id: 'm13', type: 'forensic', title: 'ANTHROPOMETRIC AND GAIT ANALYSIS', ref: 'FSL/ANT/0325', date: '25 March', req: 'lab:n6',
        org: 'FORENSIC SCIENCE LABORATORY — IMAGING SECTION',
        blocks: [
          { h: 'METHOD' },
          { p: 'Photogrammetric reconstruction against surveyed reference points at the Falkbridge gateline (gate post height, ceiling grid, floor tile module), performed on eleven frames from three cameras.' },
          { h: 'RESULTS' },
          {
            table: {
              cols: ['MEASURE', 'GATELINE SUBJECT', 'H. SORENSON', 'K. LIDELL'],
              rows: [
                ['Standing height', '[[163–166 cm]]', '[[171 cm]]', '[[164 cm]]'],
                ['Shoulder breadth (bi-acromial)', '36.5 ± 1.5 cm', '39 cm', '36 cm'],
                ['Stride length (mean)', '61 cm', '69 cm', '60 cm'],
                ['Cadence', '119 steps/min', '104 steps/min', '117 steps/min'],
                ['Bag carriage', 'Left shoulder', 'Right (11/11 refs)', 'Left (4/4 refs)']
              ], flag: [0, 4]
            }
          },
          { h: 'OPINION' },
          { p: 'The gateline subject is [[excluded as Hana Sorenson]] on height alone, at a confidence the examiner describes as "as close to certainty as this discipline permits".' },
          { p: 'Every measured parameter is consistent with Karin Lidell. The examiner offers **strong support** for the proposition that the gateline subject is K. Lidell rather than any other person on the elimination set.' }
        ]
      },
      {
        id: 'm14', type: 'log', title: 'ANPR — ARDWELL STATION CAR PARK', ref: 'ANPR/ARD/0903', date: '9 March', dark: true, req: 'h17',
        org: 'RAIL OPERATOR CAR PARK — ANPR',
        blocks: [
          {
            pre: '09 Mar [[07:44:10]]  IN    LF19 BKT   (blue hatchback)   — registered K. LIDELL, Falkbridge\n' +
              '09 Mar 08:02:55  IN    GH20 PRC\n' +
              '09 Mar 17:50:31  OUT   GH20 PRC\n' +
              '09 Mar [[19:16:22]]  OUT   LF19 BKT\n\n' +
              'RAIL: gateline ARDWELL — season card H. SORENSON — [[19:11:50]]\n' +
              'RAIL: gateline FALKBRIDGE — season card H. SORENSON — [[18:52:14]]'
          },
          { h: 'NOTE' },
          { p: 'K. Lidell lives in Falkbridge and works in Falkbridge. On 9 March her car was left at [[Ardwell]] — twenty-two miles from both — at 07:44, before the working day.' },
          { p: 'Five minutes and thirty-two seconds after the grey coat leaves the Ardwell gateline, that car leaves the car park.' }
        ]
      },
      {
        id: 'm15', type: 'log', title: 'SEASON CARD USAGE — H. SORENSON', ref: 'RAIL/SC/0441', date: '3–9 March', dark: true, req: 'h19',
        org: 'RAIL OPERATOR — SMARTCARD RECORD',
        blocks: [
          {
            table: {
              cols: ['DATE', 'AM TAP', 'PM TAP', 'NOTE'],
              rows: [
                ['3 Mar', '—', '—', 'Vehicle in bay 12'],
                ['4 Mar', '—', '—', 'Vehicle in bay 12'],
                ['5 Mar', '—', '—', 'Vehicle in bay 12'],
                ['6 Mar', '—', '—', 'Vehicle in bay 12'],
                ['[[9 Mar]]', '[[— none]]', '[[18:52 Falkbridge / 19:11 Ardwell]]', '[[Vehicle in bay 12 all day and until seizure]]']
              ], flag: [4]
            }
          },
          { p: 'She had not used the card in six working days. Her own car was in the building\'s car park and remained there until it was seized on 21 March.' },
          { p: 'A woman who drives to work does not carry a season card to the station in the evening. [[A person handed that card, with that coat, would.]]' }
        ]
      },
      {
        id: 'm16', type: 'contract', title: 'ONBOARDING FILES — VIREO / ALDAN / FERRO', ref: 'MT/CDD/3', date: 'Various', req: 'h20',
        org: 'MERIDIAN TRUST — CLIENT DUE DILIGENCE',
        blocks: [
          {
            table: {
              cols: ['ENTITY', 'JURISDICTION', 'REGISTERED AGENT', 'CORRESPONDENCE', 'SECRETARY', 'APPROVED BY'],
              rows: [
                ['Vireo Holdings Ltd', 'BVI', '[[Corvenna Corporate Services]]', '[[Städtle 28, Vaduz]]', '[[Corvenna Nominees]]', '[[O. Brennan]]'],
                ['Aldan Partners SC', 'Luxembourg', '[[Corvenna Corporate Services]]', '[[Städtle 28, Vaduz]]', '[[Corvenna Nominees]]', '[[O. Brennan]]'],
                ['Ferro Trust Anstalt', 'Liechtenstein', '[[Corvenna Corporate Services]]', '[[Städtle 28, Vaduz]]', '[[Corvenna Nominees]]', 'R. Aldiss (leaver)']
              ], flag: [0, 1, 2]
            }
          },
          { h: 'BENEFICIAL OWNERSHIP EVIDENCE HELD' },
          { p: 'All three: **certificate of the registered agent**. No underlying mandate. No passport. No source-of-wealth documentation beyond a one-page narrative signed by the agent.' },
          { p: 'Requests for the underlying mandates were raised by H. Sorenson on [[14 January]] and [[21 February]]. Neither request is answered on any file.' }
        ]
      },
      {
        id: 'm17', type: 'bank', title: 'TRANSFER PATTERN — V / A / F', ref: 'MT/TRF/14M', date: '14 months', req: 'h21',
        org: 'MERIDIAN TRUST — FUND MOVEMENT ANALYSIS',
        blocks: [
          {
            table: {
              cols: ['STAGE', 'FROM', 'TO', 'DESCRIPTION', 'TYPICAL'],
              rows: [
                ['1', 'External subscriber', 'Vireo Holdings', 'Fund subscription', '€180k–€900k'],
                ['2', 'Vireo Holdings', 'Aldan Partners', '"Management fee"', '96–99% of stage 1'],
                ['3', 'Aldan Partners', 'Ferro Trust', '"Loan repayment"', '~100% of stage 2'],
                ['4', 'Ferro Trust', '[[External — nominee chain]]', '"Distribution"', '[[~100%]]']
              ], flag: [3]
            }
          },
          { p: 'Two hundred and six cycles in fourteen months. Aggregate **€14.2m**. Round-trip: 4–11 days.' },
          { p: 'At no point is any sum invested in any asset, security or instrument. A "management fee" of ninety-eight per cent of subscriptions is not a management fee. It is a corridor.' }
        ]
      },
      {
        id: 'm18', type: 'contract', title: 'NOMINEE MANDATE — FERRO TRUST ANSTALT', ref: 'PROD/VAD/0324', date: 'Produced 24 March', req: 'h22',
        org: 'PRODUCTION ORDER — VADUZ (MUTUAL ASSISTANCE)', stamp: 'RESTRICTED',
        blocks: [
          { h: 'CHAIN' },
          {
            table: {
              cols: ['LAYER', 'NAMED', 'NATURE'],
              rows: [
                ['Registered agent certificate', 'Corvenna Nominees', 'Certifies "beneficial owner: client of record"'],
                ['First mandate', 'Halvenna Treuhand AG', 'Professional nominee — acts for 106 entities'],
                ['Second mandate', 'H. Reisinger (nominee)', 'Natural person, professional nominee'],
                ['[[Underlying mandate]]', '[[VASEK, Anton — passport [redacted]]]', '[[ULTIMATE BENEFICIAL OWNER]]']
              ], flag: [3]
            }
          },
          { p: 'The mandate is dated 2018 and bears a wet signature. It has been examined and the signature is not questioned.' },
          { p: 'Halvenna Advisory SC — the entity from which O. Brennan received €40,000 — shares the [[Halvenna Treuhand]] nominee.' }
        ]
      },
      {
        id: 'm19', type: 'bank', title: 'APPLICATION OF FUNDS — €9.6m', ref: 'FIU/APP/0326', date: '26 March', req: 'h23',
        org: 'FINANCIAL INVESTIGATION UNIT',
        blocks: [
          {
            table: {
              cols: ['YEAR', 'APPLICATION', 'AMOUNT'],
              rows: [
                ['2019', 'Hallowfield Mill and 11 acres', '€3.1m'],
                ['2020', 'Motor yacht, 54ft, Palma', '€1.4m'],
                ['[[2021]]', '[[Settlement and NDA — former employee]]', '[[€2.2m]]'],
                ['2019–24', 'Miscellaneous', '€2.9m'],
                ['—', 'Remaining in chain', '€4.6m']
              ], flag: [2]
            }
          },
          { h: 'THE 2021 SETTLEMENT' },
          { p: 'Paid to a former Meridian compliance officer who had, in March 2021, raised internally the question of [[who ultimately owned Ferro Trust Anstalt]].' },
          { p: 'She left the firm eight weeks later. The agreement prohibits her from discussing "the circumstances of her employment" and was funded, through the nominee chain, [[with the money she was asking about]].' },
          { p: 'She has spoken to this investigation. She was not asked to breach the agreement and did not.' }
        ]
      },
      {
        id: 'm20', type: 'bank', title: 'PAYMENTS TO O. BRENNAN', ref: 'FIU/OB/0325', date: '25 March', req: 'h24',
        org: 'FINANCIAL INVESTIGATION UNIT',
        blocks: [
          { table: { cols: ['DATE', 'FROM', 'AMOUNT', 'DESCRIBED AS'], rows: [['Aug (2 yrs prior)', 'Halvenna Advisory SC', '€15,000', 'Consultancy'], ['Feb (prior yr)', 'Halvenna Advisory SC', '€15,000', 'Consultancy'], ['Mar (this yr)', 'Halvenna Advisory SC', '€10,000', 'Consultancy']] } },
          { p: 'No engagement letter, no scope, no deliverable, no invoice raised by her. Declared on her tax return; declared to her employer [[nowhere]].' },
          { p: 'Halvenna Advisory SC shares a nominee with Ferro Trust Anstalt. She was paid, in substance, by the beneficial owner of the clients she approved.' }
        ]
      },
      {
        id: 'm21', type: 'log', title: 'ADMINISTRATIVE QUERY EXPORT — TRUIZ-ADM', ref: 'ACS/AUD/TR', date: '4 Nov – 9 Mar', dark: true, req: 'h27',
        org: 'ACCESS CONTROL PLATFORM — QUERY AUDIT',
        blocks: [
          {
            table: {
              cols: ['PERIOD', 'QUERIES', 'SUBJECT', 'TICKET REF', 'TIME OF DAY (MODAL)'],
              rows: [
                ['Nov', '31', 'SORENSON, H.', '[[none]]', '16:30–18:30'],
                ['Dec', '44', 'SORENSON, H.', '[[none]]', '16:30–18:30'],
                ['Jan', '52', 'SORENSON, H.', '[[none]]', '16:30–18:30'],
                ['Feb', '58', 'SORENSON, H.', '[[none]]', '16:30–18:30'],
                ['1–9 Mar', '29', 'SORENSON, H.', '[[none]]', '16:30–18:30'],
                ['Same period', '6', 'All other staff combined', 'all ticketed', '—']
              ], flag: [0, 1, 2, 3, 4]
            }
          },
          { p: 'Two hundred and fourteen queries returning one employee\'s door history, calendar and car park usage. [[Six queries against everybody else in the building put together]], all of them attached to tickets.' },
          { p: 'The last query against SORENSON, H. was run at [[17:44 on 9 March]].' }
        ]
      },
      {
        id: 'm22', type: 'log', title: 'STORAGE ARRAY JOURNAL — BLOCK WRITE RECORD', ref: 'SAN/JRN/0903', date: '9–12 March', dark: true, req: 'h28',
        org: 'STORAGE ARRAY — VENDOR-EXTRACTED JOURNAL', stamp: 'DECISIVE',
        blocks: [
          {
            pre: '09 Mar 18:41:02  WRITE  seg CAM01-06/09MAR/1800-1840  (normal recording)\n' +
              '[[09 Mar 20:41:07  WRITE  seg CAM01-06/09MAR/1800-1840  OVERWRITE]]\n' +
              '                  source checksum  a41f9c… ==  [[seg CAM01-06/08MAR/1800-1840]]\n' +
              '                  originating host  [[WS-5F-01  (fifth floor)]]\n' +
              '                  credential        [[VMS operator — shared "reception" account]]\n' +
              '12 Mar 09:14:33  ADMIN  action-log cleared     host WS-2F-11  cred TRUIZ-ADM\n' +
              '                  (array journal not affected — separate subsystem)'
          },
          { h: 'WHAT THIS ESTABLISHES' },
          { list: [
            'The forty minutes covering the killing were [[overwritten at 20:41 on the night itself]] with the same forty minutes from 8 March.',
            'That is why the vehicles are dry and why YH19 CPD is in bay 26: it is footage of the previous day.',
            'The overwrite originated from [[WS-5F-01]] — a workstation on the fifth floor. The technology department is on the second.',
            'The credential used was the shared "reception" VMS account, not an administrative one — [[the act of somebody with access to the building but not to the systems]].',
            'The clearing of the action log on 12 March by TRUIZ-ADM is a [[separate act by a separate person]], three days later, and it did not touch this journal because he did not know this journal existed.'
          ] }
        ]
      },
      {
        id: 'm23', type: 'autopsy', title: 'REPORT OF POST-MORTEM EXAMINATION', ref: 'PM-03-0221', date: '21 March', req: 'lab:n1',
        org: 'DEPARTMENT OF FORENSIC PATHOLOGY', stamp: 'RESTRICTED',
        meta: [['DECEASED', 'SORENSON, Hana — 38'], ['RECOVERED', '20 March — Kelsmere Reservoir, 4.1 m'], ['IMMERSION', 'Approximately 11 days'], ['CAUSE OF DEATH', '1a. Depressed fracture of the skull with intracranial haemorrhage']],
        blocks: [
          { h: 'HEAD INJURY' },
          { p: 'Depressed fracture of the right temporal bone with an inwardly displaced fragment. The margin presents a [[linear crush 4 mm in width and 62 mm in length]], with sharply defined ends.' },
          { p: 'This is the signature of an [[edge]] — an arris, a nosing, a sill — and not of a hemispherical implement (which crushes in an arc) nor of a flat surface (which produces stellate radiation without a linear crush).' },
          { p: 'Cement and paint particles were recovered from the wound margin and retained.' },
          { h: 'DIATOM ANALYSIS' },
          {
            table: {
              cols: ['SAMPLE', 'RESULT', 'INTERPRETATION'],
              rows: [
                ['Femoral marrow, left', '[[Negative]]', 'No diatoms entered the circulation'],
                ['Femoral marrow, right', '[[Negative]]', 'As above'],
                ['Control — reservoir water', 'Positive, abundant', 'The water is diatom-rich'],
                ['Control — lung washings', 'Positive (passive)', 'Post-mortem passive entry only']
              ], flag: [0, 1]
            }
          },
          { p: 'Diatoms enter marrow only via a beating heart. Their absence, against a strongly positive water control, establishes that [[the deceased was not breathing when she entered the water]].' },
          { h: 'OTHER' },
          { p: 'No defensive injury. No material beneath the nails. Ligature marks at both upper arms are [[post-mortem]] and correspond to the twine used to secure the weighting.' },
          { sign: 'Dr. E. Nkemelu — 21 March.' }
        ]
      },
      {
        id: 'm24', type: 'forensic', title: 'GASTRIC CONTENTS AND POST-PRANDIAL INTERVAL', ref: 'FSL/GAS/0322', date: '22 March', req: 'lab:n2',
        org: 'FORENSIC SCIENCE LABORATORY',
        blocks: [
          { h: 'CONTENTS' },
          { p: 'Approximately 340 ml of partly digested material. Identifiable components: chicken, rice, red pepper, coriander — corresponding to the Meridian House staff canteen menu for 9 March and to a card transaction in the deceased\'s name at [[17:20:44]].' },
          { h: 'INTERVAL' },
          {
            table: {
              cols: ['INDICATOR', 'OBSERVATION', 'INTERVAL'],
              rows: [
                ['Gastric emptying stage', 'Early–mid', '60–90 min'],
                ['Duodenal contents', 'Present, minimal', 'Consistent'],
                ['Terminal ileum', 'Nil of this meal', '< 2 h'],
                ['[[DEATH WINDOW]]', '[[Meal at 17:20]]', '[[18:20 – 18:50]]']
              ], flag: [3]
            }
          },
          { h: 'THE CONSEQUENCE' },
          { p: 'The gateline frame at Falkbridge Parkway is timed [[18:52:14]].' },
          { p: 'On this evidence Hana Sorenson was already dead, by a margin of between two and thirty-two minutes, when the woman in her coat walked through that barrier. [[The founding fact of the original investigation is impossible.]]' }
        ]
      }
    ],

    /* ================= FORENSICS ================= */
    forensics: [
      {
        id: 'n1', kind: 'pathology', title: 'Post-mortem examination', req: 'h00',
        requestNote: 'Full examination including diatom analysis of bone marrow.',
        fields: [['CAUSE 1a', 'Depressed skull fracture, intracranial haemorrhage'], ['WOUND MARGIN', '**Linear crush, 4 × 62 mm** — an edge'], ['DIATOMS, MARROW', '**Negative** (water control strongly positive)'], ['IMMERSION', '≈ 11 days'], ['ARM LIGATURES', 'Post-mortem — the weighting'], ['DEFENSIVE INJURY', 'None']],
        confidence: 0.96,
        note: 'She did not drown and she did not fall against anything curved. Find a straight edge that has been cleaned.'
      },
      {
        id: 'n2', kind: 'pathology', title: 'Gastric contents and post-prandial interval', req: 'h00',
        requestNote: 'Establish the interval between the last meal and death.',
        reveals: ['h41'],
        fields: [['MEAL', 'Canteen, 9 March — card transaction 17:20:44'], ['EMPTYING STAGE', 'Early–mid'], ['INTERVAL', '60–90 minutes'], ['DEATH WINDOW', '**18:20 – 18:50**'], ['GATELINE FRAME', '18:52:14']],
        confidence: 0.88,
        note: 'This single result destroys eleven days of enquiry. She was dead before the camera that started it.'
      },
      {
        id: 'n3', kind: 'biology', title: 'Stair nosing — deposit and impact comparison', req: 'h03',
        requestNote: 'Examine the wiped deposit and compare the chipped arris to the wound.',
        reveals: ['h42'], flags: ['scene_established'],
        fields: [['DEPOSIT', 'Blood — **full profile, matches the deceased**'], ['CLEANING', 'Wiped, not washed — material driven into the surface'], ['ARRIS WIDTH', '4 mm — matches wound crush margin'], ['SUPERIMPOSITION', 'Match in width, length and angle'], ['WOUND PARTICLES', 'Cement and paint consistent with the stair coating']],
        confidence: 0.95,
        note: 'The killing did not happen at a reservoir. It happened fourteen steps below a car park lobby door.'
      },
      {
        id: 'n4', kind: 'biology', title: 'Hair clasp — DNA', req: 'h30',
        requestNote: 'Examine the clasp recovered from the Level −2 gully.',
        reveals: ['h43'],
        fields: [['HAIR ROOT', 'Full profile — matches the deceased'], ['CONTACT DNA, SPRUNG TANG', 'Single contributor, interpretable'], ['MATCH', '**A. VASEK**'], ['LIKELIHOOD RATIO', '≈ 1 in 90 million'], ['MIXTURE?', 'No — single contributor']],
        confidence: 0.93,
        note: 'The tang is the part you grip to open it. That is not a transfer you get from sharing a lift.'
      },
      {
        id: 'n5', kind: 'trace', title: 'Tyre impression comparison', req: ['h12', 'h13'],
        requestNote: 'Compare the March casts from the reservoir turning area against pool vehicle MER-04.',
        reveals: ['h44'],
        fields: [['CASTS', '2 — near-side front and rear, 21 March'], ['CLASS CHARACTERISTICS', 'Pattern and section width correspond'], ['ACQUIRED — WEAR SCALLOP', 'Reproduced in cast'], ['ACQUIRED — KERB SCUFF', 'Corresponds to repair logged 2 Feb'], ['OPINION', '**Individualising — this vehicle**']],
        confidence: 0.91,
        note: 'Class characteristics put a thousand cars there. The kerbing scuff puts one.'
      },
      {
        id: 'n6', kind: 'imaging', title: 'Anthropometric and gait analysis — gateline subject', req: 'h15',
        requestNote: 'Test the founding identification. Compare the gateline figure to the deceased and to the elimination set.',
        reveals: ['h16'], flags: ['identity_broken'],
        fields: [['SUBJECT HEIGHT', '163–166 cm'], ['H. SORENSON', '**171 cm — excluded**'], ['K. LIDELL', '164 cm — consistent'], ['STRIDE / CADENCE', 'Consistent with Lidell, not Sorenson'], ['BAG SHOULDER', 'Left — Sorenson carries right in 11/11 references'], ['OPINION', 'Strong support: the subject is K. Lidell']],
        confidence: 0.94,
        note: 'Nobody asked this question for eleven days because the coat was so obviously hers.'
      },
      {
        id: 'n7', kind: 'financial', title: 'Beneficial ownership production — Vaduz', req: ['h20', 'h21'],
        requestNote: 'Execute mutual assistance against the nominee chain behind Ferro Trust Anstalt.',
        reveals: ['h22', 'h24', 'h25'], flags: ['warrant3'],
        fields: [['LAYERS', '3 nominees'], ['LAYER 1', 'Halvenna Treuhand AG (106 entities)'], ['LAYER 2', 'H. Reisinger, professional nominee'], ['UNDERLYING', '**VASEK, Anton**'], ['MANDATE DATE', '2018, wet signature, unquestioned'], ['CROSS-LINK', 'Halvenna Advisory SC — payer of O. Brennan']],
        confidence: 0.99,
        note: 'This is what she asked for twice in writing and was never sent. It authorises search of the addresses.'
      },
      {
        id: 'n8', kind: 'trace', title: 'Twine comparison — physical fit', req: 'h35',
        requestNote: 'Compare the coil from the Hallowfield garage against the twine recovered with the body.',
        reveals: ['h45'],
        fields: [['CONSTRUCTION', '6 mm, 3-strand, right-hand lay — identical'], ['EXTRUSION STRIATIONS', 'Identical'], ['DYE LOT', 'Identical'], ['CUT ENDS', '**Corresponding filament displacement — physical fit**'], ['OPINION', 'The two lengths were one length']],
        confidence: 0.97,
        note: 'A physical fit is not a similarity. It is a jigsaw.'
      }
    ],

    /* ================= FINGERPRINTS ================= */
    prints: {
      samples: [
        { suspectId: 'victim', code: 'BF-30' }, { suspectId: 'vasek', code: 'BF-31' },
        { suspectId: 'karin', code: 'BF-32' }, { suspectId: 'teodor', code: 'BF-33' },
        { suspectId: 'orla', code: 'BF-34' }, { suspectId: 'patrice', code: 'BF-35' },
        { suspectId: 'marcus', code: 'BF-36' }, { suspectId: 'nadia', code: 'BF-37' }
      ],
      unknown: [
        { id: 'gp1', item: 'Fire stair handrail, Level −2', surface: 'Powder-coated steel', quality: 'partial', match: 'victim', req: 'h03', note: 'Descending orientation, right hand.' },
        { id: 'gp2', item: 'Fleet terminal — card platen', surface: 'Polycarbonate', quality: 'poor', match: null, req: 'h13', note: 'Forty-one users a week. Nothing interpretable.', caution: 'A shared terminal is a print graveyard. The card log is the evidence; the platen never will be.' },
        { id: 'gp3', item: 'MER-04 — driver door interior release', surface: 'Plastic', quality: 'full', match: 'vasek', req: 'h13', note: 'The interior release is pulled from inside, once, on the way out.', caution: 'He will say he uses pool cars. Check whether he has ever booked one.' },
        { id: 'gp4', item: 'MER-04 — load space sill', surface: 'Painted steel', quality: 'partial', match: 'vasek', req: 'h13', note: 'On the sill edge, in a position consistent with leaning in to place a load.' },
        { id: 'gp5', item: 'Grit sack, recovered — outer', surface: 'Woven polypropylene', quality: 'poor', match: null, req: 'h09', note: 'Eleven days in water. Nothing survives on the outer face.' },
        { id: 'gp6', item: 'Plant room key cabinet handle', surface: 'Aluminium', quality: 'full', match: 'vasek', req: 'h37', note: 'Fresh, over contractor marks.' },
        { id: 'gp7', item: "Hana's season card", surface: 'PVC', quality: 'full', match: 'karin', req: 'h19', note: 'Recovered from the Ardwell gateline reject bin on 22 March.', caution: 'It is the victim\'s card and it carries somebody else\'s fingers.' },
        { id: 'gp8', item: 'Stapled 62-page report, Hallowfield study', surface: 'Paper (ninhydrin)', quality: 'full', match: 'vasek', req: 'h36', note: 'Throughout, including the folded final page.' },
        { id: 'gp9', item: 'Compliment slip in desk drawer', surface: 'Paper (ninhydrin)', quality: 'partial', match: 'victim', req: 'h31', note: 'Hers only. She told nobody in that building.' }
      ]
    },

    /* ================= TESTIMONIES ================= */
    testimonies: [
      {
        id: 'w_vasek', suspectId: 'vasek', taken: 'FIRST ACCOUNT', ref: 'ST/AV/01', classification: 'FALSE',
        text: 'I was in my office until about twenty to seven and then I drove to the Corn Exchange for a dinner. Hana was our best forensic mind and I want that on the record. If she had concerns about a client she would have brought them to me, and she never did. I had no idea she was even working on those entities until you told me.',
        contradictedBy: [
          { req: 'h07', ev: 'h07', t: 'Her draft report was forwarded to him at 17:52 and read at 17:56 — before she left her floor.' },
          { req: 'h06', ev: 'h06', t: 'His card entered Level −2 at 18:02 and left at 18:19. He did not mention going to the car park at all.' },
          { req: 'h37', ev: 'h37', t: 'He opened a facilities contractor\'s key cabinet at 18:24 and again at 23:52.' },
          { req: 'h36', ev: 'h36', t: 'The printed report he says he never saw is in a drawer in his study, annotated.' }
        ]
      },
      {
        id: 'w_karin', suspectId: 'karin', taken: 'FIRST ACCOUNT', ref: 'ST/KL/01', classification: 'FALSE',
        text: 'I left at half six and went home. I didn\'t see Hana after about five. We were friends — we are friends — and if I knew anything at all I would have said it on the tenth of March and not made you all spend eleven days on it.',
        contradictedBy: [
          { req: 'h16', ev: 'h16', t: 'She is the woman at the Falkbridge gateline at 18:52. Height, stride, cadence and bag carriage all correspond to her and exclude the deceased.' },
          { req: 'h17', ev: 'h17', t: 'Her car was left at Ardwell at 07:44 that morning and driven away at 19:16, five minutes after the grey coat left the Ardwell gateline.' },
          { req: 'h33', ev: 'h33', t: 'The coat, cleaned and bagged, is on the back of her bedroom door.' }
        ],
        note: 'She has lied continuously for eleven days about the one thing, and told the truth about everything else, including things that hurt her.'
      },
      {
        id: 'w_teodor', suspectId: 'teodor', taken: 'FIRST ACCOUNT', ref: 'ST/TR/01', classification: 'MISLEADING',
        text: 'I was at my desk. I administer the systems; I don\'t sit and watch them. If the Level −2 export shows nothing then nothing happened on Level −2, and I would be careful about suggesting otherwise in writing.',
        contradictedBy: [
          { req: 'h27', ev: 'h27', t: '214 unticketed administrative queries against one employee\'s movements in four months, clustered on the half-hours she left the building.' },
          { req: 'h14', ev: 'h14', t: 'He cleared the video system\'s administrative action log on 12 March.' },
          { req: 'h28', ev: 'h28', t: 'The substitution itself was performed from the fifth floor on a shared reception credential — not by him.' }
        ]
      },
      {
        id: 'w_orla', suspectId: 'orla', taken: 'FIRST ACCOUNT', ref: 'ST/OB/01', classification: 'OMISSION',
        text: 'I approved those files on the evidence in front of me at the time, which was a registered agent certificate, which was policy. I left at twenty to six to collect my son. I have signed eleven thousand of these and I am not going to apologise for the two you have chosen.',
        contradictedBy: [
          { req: 'h24', ev: 'h24', t: 'She received €40,000 from an entity sharing a nominee with the client she approved.' },
          { req: 'h20', ev: 'h20', t: 'Both files she signed name the same agent, address and secretary as a third file — a pattern policy exists to catch.' }
        ]
      },
      {
        id: 'w_patrice', suspectId: 'patrice', taken: 'FIRST ACCOUNT', ref: 'ST/PC/01', classification: 'PARTIALLY TRUE',
        text: 'I was in the city all day and at a partners\' meeting until seven. I have signed four unqualified opinions on this client and I would sign them again on the information provided to me. Whether the information provided to me was complete is a different question and not one I am able to answer.',
        contradictedBy: [
          { req: 'h25', ev: 'h25', t: '€310,000 of undeclared advisory billing alongside the audit, and a rotation extension granted by a committee on which the client\'s managing director sits.' }
        ],
        note: 'Every sentence is defensible. Taken together they describe a man who arranged not to know.'
      },
      {
        id: 'w_marcus', suspectId: 'marcus', taken: 'FOURTH INTERVIEW', ref: 'ST/MS/04', classification: 'TRUTHFUL',
        text: 'I have told four of you the same thing. I was at home with my daughter. The food came at quarter to seven and the man took a photograph of me holding it. I know about the insurance and I know what you all thought and I know that for eleven days you looked at me instead of at whoever did this, and I will never get those eleven days back.',
        contradictedBy: [],
        note: 'Confirmed by a delivery photograph and a neighbour. The insurance is real and irrelevant.'
      },
      {
        id: 'w_nadia', suspectId: 'nadia', taken: 'FIRST ACCOUNT', ref: 'ST/NF/01', classification: 'OMISSION',
        text: 'I left at ten past six for a class at quarter to seven. I worked on all three files with Hana. She was thorough and she was right and I have no idea what happened to her.',
        contradictedBy: [
          { req: 'h07', ev: 'h07', t: 'At 17:52 she forwarded Hana\'s draft to the managing director with the words "You should see this."' }
        ],
        note: 'She did not mention the single most consequential thing she did that year.'
      }
    ],

    /* ================= QUESTIONING ================= */
    questioning: {
      vasek: [
        { id: 'q_vas_1', q: 'Take me through the evening of the ninth.', a: 'Office until roughly twenty to seven. Then the Corn Exchange — a dinner for the chamber, I was on the top table, I was photographed about nine times. I heard on the Tuesday that Hana hadn\'t come in and I assumed illness. When it became clear it was something else I put the whole firm at your disposal.', flags: ['station_access'] },
        { id: 'q_vas_2', q: 'What was Hana Sorenson working on?', a: 'Closing reviews. She had a portfolio of client files and she was going through them the way she went through everything, which is to say slowly and completely. If you are asking whether she had flagged anything to me — no. She hadn\'t.' },
        { id: 'q_vas_3', q: 'Describe your relationship with her.', a: 'Correct and warm. She was the best forensic mind in the building and I told her so twice a year at review, and I promoted her over people who had been there longer. There was nothing between us and there was nothing wrong between us.' },
        { id: 'q_vas_4', q: 'Who owns Ferro Trust Anstalt?', a: 'I have no idea. That is what onboarding is for. Do you know who owns every client of every business you have ever worked for?', stage: 'The first question he answers with a question.' },
        {
          id: 'q_vas_5', req: 'h07', press: true, q: 'Nadia Farooqi sent you Hana\'s draft at 17:52 and you opened it at 17:56.',
          a: 'Nadia sends me a great deal. I open a great deal. I could not tell you what was in it and I would not have read sixty-two pages standing up at six o\'clock in the evening.',
          flags: ['vas_p1'], tag: 'PRESS'
        },
        {
          id: 'q_vas_6', req: 'h06', press: true, q: 'Your card entered Level −2 at 18:02 and left at 18:19. You did not mention the car park.',
          a: 'I went to get something from my car. I do that most days. I did not see Hana, I did not see anybody, and the cameras will tell you the same thing.',
          stage: 'He says *the cameras will tell you the same thing* with more confidence than any other sentence so far.',
          flags: ['vas_p2'], tag: 'PRESS'
        },
        {
          id: 'q_vas_7', req: 'h11', press: true, q: 'The cameras show a car that had already left the building. That footage is from the eighth.',
          a: 'Then somebody has made a mess of your video system, and I would start with the man who runs it, who has an HR file you should ask to see.',
          stage: 'Instantly, and with a name ready.',
          flags: ['vas_p3', 'it_authority'], tag: 'PRESS'
        },
        {
          id: 'q_vas_8', req: 'h13', press: true, q: 'A pool car was booked at 18:10 on Hana Sorenson\'s card and came back at 23:38 with seventy-one extra miles.',
          a: 'Then Hana took a pool car. That is what the record says. I did not book a pool car; I have a car.',
          stage: 'He does not ask the obvious question, which is where she went.',
          flags: ['vas_p4'], tag: 'PRESS'
        },
        {
          id: 'q_vas_9', req: ['h32', 'h37'], press: true, q: 'That car went to Kelsmere and back. And at 18:24 you opened a facilities contractor\'s key cabinet containing the key to the reservoir gate — and opened it again at 23:52.',
          a: 'I want to take advice before I answer any further questions about the plant room.',
          stage: 'He straightens the cuff of his shirt, which is the first small physical thing he has done in ninety minutes.',
          flags: ['vas_p5'], tag: 'PRESS'
        },
        {
          id: 'q_vas_10', req: 'h22', press: true, q: 'Ferro Trust Anstalt resolves through two nominees to your passport number.',
          a: 'That is a mandate from 2018 and there are perfectly ordinary reasons a person holds an interest through a structure.',
          stage: 'His solicitor puts a hand out and he talks over it.', flags: ['vas_p6'], tag: 'PRESS'
        },
        {
          id: 'q_vas_11', req: ['h43', 'h36'], press: true, q: 'Her hair clasp was in a drain six metres from bay 41 with your DNA on the tang. Her printed report is in your study with your fingerprints on every page and the last page folded over twice.',
          a: 'She would not stop. I gave her everything — I made her, I promoted her over three people — and she wrote sixty-two pages that would have taken it out of the building. I asked her on the stairs to give me a week. One week. And she said the word "referred" and she turned round to go back up and I put my hand out and I do not know whether I pushed her or pulled her and it does not matter, does it, because of what I did afterwards.',
          stage: 'Very quietly, to the middle of the table, in one continuous sentence.',
          flags: ['vas_broken'], tag: 'PRESS'
        },
        {
          id: 'q_vas_12', req: ['flag:vas_broken', 'h16'], press: true, q: 'And Karin Lidell?',
          a: 'I told her Hana was frightened of a man in this building and needed a fortnight to be nowhere. Which was true — the frightened part was true, that is why it worked. I gave her the coat and the card and I asked her to walk through a barrier. She thought she was saving her.',
          stage: 'He looks at the recorder rather than at you.', tag: 'PRESS'
        }
      ],
      karin: [
        { id: 'q_kar_1', q: 'When did you last see Hana?', a: 'About five. She came past my desk and she squeezed my shoulder, which she did about four times a day, and she went back to her floor.', stage: 'She holds her own shoulder as she says it and does not notice.' },
        { id: 'q_kar_2', q: 'What time did you leave the building?', a: 'Half six. Twenty-five past, half past.' },
        { id: 'q_kar_3', q: 'How did you get home?', a: 'I — drove.', stage: 'A pause of about a second and a half before "drove".' },
        {
          id: 'q_kar_press1', req: 'h17', press: true, q: 'Your car was at Ardwell station from 07:44 that morning. You did not drive home. You drove home from twenty-two miles away.',
          a: 'I can\'t. I can\'t talk about this. Please.',
          stage: 'She puts both hands flat on the table like someone bracing on a boat.',
          flags: ['kar_p1'], tag: 'PRESS'
        },
        {
          id: 'q_kar_press2', req: 'h16', press: true, q: 'The woman in Hana\'s coat at the gateline is 164cm. Hana was 171. You are 164. She carried the bag on the right; that woman carries it on the left, and so do you.',
          a: 'It was me. It was me, it was me. Oh God.',
          stage: 'She says it three times and then stops making any sound at all for about twenty seconds.',
          flags: ['kar_p2'], reveals: ['h33'], tag: 'PRESS'
        },
        {
          id: 'q_kar_press3', req: 'flag:kar_p2', press: true, q: 'Why?',
          a: 'Because he told me she was in danger. He came to my desk at about ten past six and he said Hana had found something and there was a man in this building who had been following her — following her, to her car, twice — and that she had to be gone for a fortnight and it had to look like she\'d got on a train. And he said we couldn\'t go to the police because the man had access to the systems and he\'d know within an hour. And every part of that was true except who was doing it and what he wanted it for.',
          stage: 'She is not crying now. She is furious, which is different.',
          flags: ['kar_p3', 'karin_named_vasek'], tag: 'PRESS'
        },
        {
          id: 'q_kar_press4', req: 'flag:kar_p3', press: true, q: 'What did you do with her handset?',
          a: 'It was in the coat pocket. He said switch it off after Ardwell and get rid of it and she\'d be given a new one. I put it in the bin on the footbridge. I have walked past that bin — I made myself walk past it on the twelfth and it was already empty.',
          flags: ['kar_p4'], tag: 'PRESS'
        },
        { id: 'q_kar_4', req: 'flag:kar_p3', q: 'Who is "he"?', a: 'Anton. Mr Vasek. He came to my desk himself, he didn\'t send anybody, and I thought — I actually thought at the time — how good of him, to handle it himself.', reveals: [], flags: ['karin_named_vasek'] },
        { id: 'q_kar_5', req: 'flag:kar_p3', q: 'Did Hana ever tell you she was being followed?', a: 'In January. She said somebody kept turning up in the car park when she left, and it was always the same person, and she\'d started leaving at different times and he\'d started being there at the different times. She wouldn\'t report it. She said she had one fight in that building and she was going to spend it on the client files.', flags: ['stalker_known'] },
        { id: 'q_kar_6', req: 'flag:stalker_known', q: 'Did she name him?', a: 'Teodor. The IT one. She said it the way you say something you\'ve decided not to do anything about.', flags: ['teodor_named'] }
      ],
      teodor: [
        { id: 'q_teo_1', q: 'Where were you on the evening of the ninth?', a: 'At my desk. Second floor. Until ten past seven.' },
        { id: 'q_teo_2', q: 'You administer the video system.', a: 'Among eleven other platforms. I don\'t watch footage. I keep the storage from filling up and the licences from expiring.' },
        { id: 'q_teo_3', req: 'h05', q: 'The Level −2 export for that evening shows nothing at all.', a: 'Then nothing happened. That is what a camera is for.', stage: 'He is enjoying this more than he should.' },
        {
          id: 'q_teo_press1', req: 'h14', press: true, q: 'You cleared the video system\'s administrative action log on the twelfth of March.',
          a: 'Housekeeping. That log grows and it is not evidential and I have cleared it every quarter for four years.',
          stage: 'It has been cleared twice in four years. Both times in March.',
          flags: ['teo_p1'], tag: 'PRESS'
        },
        {
          id: 'q_teo_press2', req: 'h27', press: true, q: 'Two hundred and fourteen queries against one employee\'s door history in four months. Six against everyone else combined, all ticketed.',
          a: 'Those are system queries. I run health checks.',
          stage: 'For the first time he stops making eye contact.',
          flags: ['teo_p2'], tag: 'PRESS'
        },
        {
          id: 'q_teo_press3', req: ['flag:teodor_named', 'h27'], press: true, q: 'They cluster between half four and half six. They are the half-hours she left the building. She told a colleague in January that a man kept being in the car park when she left, and she named you.',
          a: 'I never touched her. I never spoke to her outside a meeting. I wanted to know where she was, that is all, that is the whole of it, and I know how that sounds and I have known how it sounds for four months.',
          stage: 'He says "I never touched her" before you have suggested that he did.',
          flags: ['teo_p3'], tag: 'PRESS'
        },
        {
          id: 'q_teo_press4', req: 'h28', press: true, q: 'The footage was substituted at 20:41 on the ninth from a fifth-floor workstation on a reception credential. That is not you. When did you know?',
          a: 'The fourteenth. The segment checksums didn\'t line up on a routine integrity run and it took me about four minutes to see what had been done. And then I sat there and I worked out that if I reported it there would be an audit of that whole platform, and an audit of that platform means somebody reads my query history. So I cleared the action log and I said nothing for eleven days while you all looked for her at the wrong end of a railway line.',
          stage: 'Flatly, and without any attempt to make it sound better.',
          flags: ['teo_confess'], tag: 'PRESS'
        },
        { id: 'q_teo_4', req: 'flag:teo_confess', q: 'Who has access to a fifth-floor workstation and a reception credential?', a: 'The reception account is on a card taped inside the desk drawer at the front desk. Everybody knows it. Everybody has always known it. And there is exactly one workstation on the fifth floor, because there is exactly one person on the fifth floor.', flags: ['fifth_floor'] }
      ],
      orla: [
        { id: 'q_orl_1', q: 'You approved two of the three entities.', a: 'On a registered agent certificate, which was and is policy. If you want to prosecute the policy I will hold your coat.' },
        { id: 'q_orl_2', q: 'Did nothing about the three files strike you?', a: 'Eleven thousand files. Same agent, same address — half the offshore world uses four addresses. It is not a red flag, it is a postcode.' },
        { id: 'q_orl_press1', req: 'h20', press: true, q: 'Same agent, same address, same secretary, and a transfer pattern that returns the money in eleven days. Policy exists to catch precisely that.', a: 'I did not see the transfers. Onboarding sees the front end. That is a real answer and it is also, I accept, a convenient one.', flags: ['orl_p1'], tag: 'PRESS' },
        { id: 'q_orl_press2', req: 'h24', press: true, q: 'Forty thousand euros from Halvenna Advisory, which shares a nominee with Ferro Trust.', a: 'It was described to me as advisory work on a jurisdictional review and there were three telephone calls and no report. I knew what it was by the second payment and I took the third one anyway. I did not kill anybody. I sold my signature for forty thousand euros and I would like that to be the worst thing on my file.', reveals: [], stage: 'She closes the lever-arch file.', flags: ['orl_p2'], tag: 'PRESS' },
        { id: 'q_orl_3', req: 'flag:orl_p2', q: 'Who asked you to accept the agent certificates?', a: 'Anton. Not as an instruction — nothing is ever an instruction. "We are comfortable with Corvenna." Six words, in a corridor, and eleven thousand files go through on six words.' },
        { id: 'q_orl_4', req: 'h34', q: 'What time did you leave on the ninth?', a: 'Twenty to six. My son\'s club register will have me at two minutes to. I have never been so pleased about a football club in my life.' }
      ],
      patrice: [
        { id: 'q_pat_1', q: 'Four unqualified opinions.', a: 'On the information provided. Audit is not investigation, whatever the public believes. I look at whether the accounts give a true and fair view of what the company says it did.' },
        { id: 'q_pat_2', q: 'Did the client entity structures ever concern you?', a: 'I raised the ownership of one entity in my second year on the engagement.' },
        { id: 'q_pat_press1', req: 'h25', press: true, q: 'Three hundred and ten thousand euros of advisory billing that is not disclosed alongside the audit fee.', a: 'Disclosed to my firm. Not, I accept, prominently disclosed to anybody reading the accounts.', flags: ['pat_p1'], tag: 'PRESS' },
        { id: 'q_pat_press2', req: 'flag:pat_p1', press: true, q: 'You raised Ferro Trust. What happened?', a: 'I was told the matter had been considered at board level and was resolved. I asked for the board minute. I was told it was a verbal item. And I wrote nothing down, and I signed, and my rotation was extended two years past my own firm\'s policy by a committee he sits on. I have thought about that sequence a great deal since the twentieth of March.', stage: 'The small smile has gone.', flags: ['pat_p2'], tag: 'PRESS' },
        { id: 'q_pat_3', req: 'flag:pat_p2', q: 'Did you ever meet Hana Sorenson?', a: 'Twice. She asked me, in February, whether an auditor could be given a client file if the firm refused to give it to its own staff. I said no. I have thought about that too.' }
      ],
      marcus: [
        { id: 'q_mar_1', q: 'Where were you on the ninth?', a: 'Home. Ardwell. With my daughter, who is six, and who has now been asked about it by three separate adults.' },
        { id: 'q_mar_2', q: 'Tell me about the insurance policy.', a: 'Four hundred thousand, taken out in 2019 when we bought the house, on both of us, because that is what the mortgage adviser tells everybody to do. I have not rung them. They rang me on the twenty-second and I did not ring back, because there is no version of that telephone call I can survive.', reveals: ['h29'] },
        { id: 'q_mar_press2', req: 'h29', press: true, q: 'There was an allegation of violence in the custody proceedings.', a: 'Made in October and withdrawn in January, and the judge said in terms that it was not made in good faith, and it is in the order, and every one of your colleagues has asked me about it and none of them has read the order.', stage: 'He puts a folded court order on the table and does not push it towards you.', flags: ['mar_p2'], tag: 'PRESS' },
        { id: 'q_mar_3', req: 'h34', q: 'The delivery at 18:44.', a: 'Chicken and rice for a six-year-old who then didn\'t eat it. The man took a photograph of me in the doorway because they all do now. That photograph is the only reason I am sitting here and not somewhere worse.' },
        { id: 'q_mar_4', q: 'When did you last speak to Hana?', a: 'The sixth. Thursday before. She rang and she asked if I could have Ivy for a fortnight, which she has never once asked, and she said somebody at her work had been following her to her car and she was going to finish what she was doing and then deal with it. And I said finish what first, and she said "you don\'t want to know", and she laughed. And that is the last thing my wife ever said to me.', flags: ['marcus_told', 'stalker_known'], note: 'On 6 March she was already planning to be away for a fortnight — and she told her husband, not her employer.' },
        { id: 'q_mar_5', req: 'flag:marcus_told', q: 'Did she say who?', a: 'No. She said "one of the IT people" and then she changed the subject, and I let her, because we were being careful with each other and I did not want to spend the phone call on it. I let her change the subject.' }
      ],
      nadia: [
        { id: 'q_nad_1', q: 'What were you working on with Hana?', a: 'All three entity files. I did the transaction extraction and she did the analysis and the drafting. It was the best work I have ever been near.' },
        { id: 'q_nad_2', q: 'What time did you leave?', a: 'Ten past six. Gym at quarter to seven. The scan will have me at twenty-one to.' },
        { id: 'q_nad_3', q: 'Did anyone else see the draft?', a: 'It was on the shared working area. Anyone in the team could open it.', stage: 'This is technically true and is not an answer.' },
        {
          id: 'q_nad_press1', req: 'h07', press: true, q: 'You forwarded it to Anton Vasek at 17:52 with the words "You should see this."',
          a: 'Yes.',
          stage: 'One syllable, and then nothing for eight seconds.',
          flags: ['nad_p1'], tag: 'PRESS'
        },
        {
          id: 'q_nad_press2', req: 'flag:nad_p1', press: true, q: 'Why?',
          a: 'Because in October he stopped me in the lift and he said that people who bring quality concerns straight to him get noticed, and there are two senior jobs and there are three of us. And I told myself it was a quality concern. I told myself that for about five months and I stopped being able to at approximately eight o\'clock on the twentieth of March.',
          stage: 'Composed until exactly here, and then not at all.',
          flags: ['nad_p2'], tag: 'PRESS'
        },
        { id: 'q_nad_4', req: 'flag:nad_p2', q: 'Did he ask you for it, specifically?', a: 'Never specifically. That is the thing I keep going round. He never once asked me for anything. He just told me, in a lift, five months earlier, what he would like to happen — and then it happened, and he never had to ask.' },
        { id: 'q_nad_5', req: 'h01', q: 'Was Hana\'s conclusion right?', a: 'Paragraph twenty-seven is right. Everything in it is right. I checked it again on the twenty-first because I could not sleep and I have checked it four times since. She was right on the ninth of March and she was right at ten to six and she was right when she walked down those stairs.' }
      ]
    },

    /* ================= DEDUCTIONS ================= */
    deductions: [
      { id: 'x_notdrowned', pair: ['h40', 'h09'], title: 'She did not drown, and she did not fall in', text: 'No diatoms in marrow against a strongly positive water control: she was not breathing when she entered the reservoir. And she was weighted with two 25kg grit sacks tied through her coat. This is disposal, not death.', flags: ['disposal_est'] },
      { id: 'x_window', pair: ['h41', 'h15'], title: 'She was dead before the founding frame', text: 'A canteen meal at 17:20 and a gastric interval of sixty to ninety minutes place death between 18:20 and 18:50. The gateline frame that started the whole enquiry is timed 18:52:14. The investigation began two minutes after its subject had already died.', flags: ['window_est3'] },
      { id: 'x_notheratall', pair: ['h16', 'h19'], title: 'It was never her on that platform', text: 'The gateline figure stands 163–166cm; Hana Sorenson was 171. She carries the bag on the left; Hana carried it on the right in eleven reference items. And the season card had not been used in six working days, because Hana drove — her car was in bay 12 the entire time.', flags: ['identity_est'] },
      { id: 'x_karin_is', pair: ['h16', 'h17'], title: 'The woman in the coat drove Karin Lidell home', text: 'The figure alights at Ardwell at 19:11:50. At 19:16:22 a car registered to Karin Lidell leaves the Ardwell car park — a car she had left there at 07:44 that morning, twenty-two miles from her home and her office. The journey was arranged before the working day began.', flags: ['karin_est'] },
      { id: 'x_coat', pair: ['h33', 'h15'], title: 'The coat on the back of the door', text: 'A size 12 grey wool coat with a hand-repaired left hem, dry-cleaned and bagged, hanging in the flat of a woman who takes a size 8. The repair is visible in the gateline frames.', flags: ['coat_est3'] },
      { id: 'x_karin_told', pair: ['h27', 'h33'], title: 'Why an intelligent woman agreed to it', text: 'Hana genuinely was being followed — 214 unticketed queries against her movements, clustered on the half-hours she left the building. That is what made the story work. Karin Lidell was told her friend had to vanish from a man with access to the systems, and every part of that was true except who was telling it and why.', flags: ['karin_motive'] },
      { id: 'x_loop', pair: ['h05', 'h11'], title: 'The camera was made to repeat itself', text: 'A silver estate, YH19 CPD, exits the barrier at 17:05:48 and does not return — yet sits in bay 26 throughout the "18:22" footage. Thirty-one vehicles left the building in those forty minutes and none appears. It rained from 17:40 and every car in the frame is dry.', flags: ['loop_est'] },
      { id: 'x_substitution', pair: ['h28', 'h05'], title: 'Overwritten at 20:41 that night', text: 'The storage array journal — a subsystem the video administrator did not know existed — records the 9 March 18:00–18:40 segment being overwritten at 20:41:07 with the identical segment from 8 March, from workstation WS-5F-01 on the shared reception credential.', flags: ['sub_est'] },
      { id: 'x_fifthfloor', pair: ['h28', 'h06'], title: 'The fifth floor, and who is on it', text: 'The substitution came from the only workstation on the fifth floor, on a credential taped inside a drawer at the front desk. The technology department is on the second. And the fifth floor has one occupant, whose card was on Level −2 from 18:02 to 18:19.', flags: ['fifth_est'] },
      { id: 'x_cardnever', pair: ['h06', 'h13'], title: 'Her card went down and never came up', text: 'Card 0441 enters Level −2 at 17:59:41 and registers no exit on 9 March or on any day since. At 18:10:55 the same card books a pool car. Between those two facts is a woman who could not have used it.', flags: ['card_est'] },
      { id: 'x_scene', pair: ['h42', 'h03'], title: 'The killing happened in the stairwell', text: 'Full DNA profile matching the deceased in a wiped deposit on the seventh nosing; a 4mm chipped arris that superimposes onto the wound crush margin in width, length and angle; and cement and paint from the stair coating in the wound itself. She died fourteen steps below the car park lobby door.', flags: ['scene_est'] },
      { id: 'x_clasp', pair: ['h43', 'h30'], title: 'His hand, her hair', text: 'A hair clasp from the drain six metres from bay 41: her hair by the root, and on the sprung tang — the part you grip to open it — a single-contributor contact profile matching Anton Vasek at a likelihood ratio around one in ninety million.', flags: ['clasp_est'] },
      { id: 'x_car', pair: ['h13', 'h32'], title: 'Seventy-one miles on a dead woman\'s card', text: 'MER-04 out at 18:10:55 on card 0441, back at 23:38 with 71 extra miles — and the Hollowmoor ANPR has it northbound at 21:05:40 and southbound at 22:51:16. Meridian House to the reservoir gate and back is sixty-eight miles.', flags: ['car_est'] },
      { id: 'x_tyres', pair: ['h44', 'h12'], title: 'The turning circle', text: 'Casts taken on 21 March, when there was nothing to compare them to, reproduce a wear scallop and a kerbing scuff that correspond to a repair logged against MER-04 on 2 February. Class characteristics put a thousand cars in that turning area; the scuff puts one.', flags: ['tyre_est'] },
      { id: 'x_key', pair: ['h10', 'h37'], title: 'The key to a locked gate, three floors down', text: 'The north-shore access key is held by Ashgrove Facilities Management, whose regional key cabinet sits in the Meridian House basement and opens on a building card. Card 0102 — A. Vasek — opened it at 18:24 on 9 March, and again at 23:52, fourteen minutes after the pool car came back.', flags: ['key_est'] },
      { id: 'x_grit', pair: ['h04', 'h09'], title: 'The sacks came from the building', text: 'The weighting is two 25kg sacks printed with the supplier batch code RS-114-NOV — the November delivery to the Level −2 grit store of Meridian House, forty-one miles from the water they were found in.', flags: ['grit_est'] },
      { id: 'x_twine', pair: ['h45', 'h35'], title: 'One piece of twine', text: 'The coil in the Hallowfield garage and the length recovered from the body are not merely the same product, dye lot and lay — the cut ends present corresponding filament displacement. They were a single piece of twine, cut once.', flags: ['twine_est'] },
      { id: 'x_motive', pair: ['h22', 'h01'], title: 'What sixty-two pages would have cost him', text: 'The report asks that the matter be referred outside the firm. The production against the nominee chain resolves Ferro Trust Anstalt, through two layers, to Anton Vasek\'s passport number. Referral outside the firm meant the end of everything he had.', flags: ['motive_est3'] },
      { id: 'x_spent', pair: ['h23', 'h22'], title: 'It could not be given back', text: 'Of €14.2m, €9.6m is spent — a house, a boat, and a £2.2m settlement paid in 2021 to a compliance officer who had asked the same question and was paid, with the money she was asking about, to stop asking it. The last time this was raised it cost money. This time there was no money left.', flags: ['spent_est'] },
      { id: 'x_notice', pair: ['h07', 'h06'], title: 'Thirteen minutes of notice', text: 'Nadia Farooqi forwards the draft at 17:52; it is read at 17:56. At 17:59:41 Hana Sorenson\'s card enters Level −2. At 18:02:16 his follows her down.', flags: ['notice_est'] },
      { id: 'x_report', pair: ['h36', 'h08'], title: 'The pages that left the fourth floor', text: 'Sixty-two pages released at the fourth-floor device at 17:51 and never found — recovered from a drawer in Hallowfield Mill, annotated in pencil at the Ferro Trust paragraphs, with the final page folded over twice.', flags: ['report_est'] },
      { id: 'x_whistle', pair: ['h31', 'h23'], title: 'She had already gone outside', text: 'A pay-as-you-go handset activated on 2 March, four calls to the regulator\'s whistleblowing line, the last at 16:52 on 9 March, lasting nine minutes — and a 2021 settlement showing exactly what happens to people inside that building who ask the question. She had stopped trusting the building a week before she died.', flags: ['whistle_est'] },
      { id: 'x_teodor', pair: ['h28', 'h27'], title: 'The stalker did not do it', text: 'His queries are real, obsessive and four months old — but the substitution came from a fifth-floor workstation on a shared reception credential at 20:41 on the night, and he did not learn of it until an integrity run on the fourteenth. He then buried it, because an audit of that platform would have surfaced his own two hundred and fourteen queries.', flags: ['teodor_cleared'] },
      { id: 'x_marcus', pair: ['h34', 'h41'], title: 'The husband was twenty-two miles away', text: 'A courier photographed him in his doorway at 18:44 in Ardwell, inside a death window of 18:20–18:50 at a building twenty-two miles away. Eleven days of suspicion, ended by a photograph of a man holding a bag of chicken and rice.', flags: ['marcus_cleared'] },
      { id: 'x_orla', pair: ['h24', 'h20'], title: 'The signature was bought, not the killing', text: 'Forty thousand euros from an entity sharing a nominee with the client she approved — and a card out of the building at 17:41, a school register at 17:58, and no return. She sold a signature. She did not go down a staircase.', flags: ['orla_cleared'] },
      { id: 'x_patrice', pair: ['h25', 'h20'], title: 'The auditor arranged not to know', text: '€310,000 of undeclared advisory billing, a rotation extension granted by a committee the client\'s managing director sits on, and a concern raised in year two that was answered with a board minute that did not exist. He was in the city all day. Negligence dressed as courtesy.', flags: ['patrice_cleared'] },
      { id: 'x_nadia', pair: ['h07', 'h01'], title: 'The junior handed him the knife', text: 'She forwarded sixty-two pages to the one person named in none of them and implicated in all of them, four minutes after finishing work, because five months earlier a man in a lift told her that bringing quality concerns straight to him got noticed. She caused it. She did not do it.', flags: ['nadia_cleared'] }
    ],

    /* ================= RELATIONSHIPS ================= */
    relationships: [
      { a: 'victim', b: 'vasek', kind: 'professional', label: 'employee / managing director', strong: true, detail: 'He promoted her over three more senior people. She was auditing his money.' },
      { a: 'victim', b: 'karin', kind: 'family', label: 'closest friend; godmother to her daughter', strong: true, detail: 'Four years at the next desk.' },
      { a: 'victim', b: 'marcus', kind: 'family', label: 'husband, separated 11 months', detail: 'Custody proceedings; a £400,000 policy.' },
      { a: 'victim', b: 'nadia', kind: 'professional', label: 'her junior on all three files', detail: 'Did the transaction extraction for the report that killed her.' },
      { a: 'victim', b: 'teodor', kind: 'concealed', label: 'four months of surveillance', req: 'h27', hidden: true, strong: true, detail: '214 unticketed queries against her door history, calendar and car park usage.' },
      { a: 'victim', b: 'orla', kind: 'conflict', label: 'audited her signatures', detail: 'Two of the three onboarding files are hers.' },
      { a: 'victim', b: 'patrice', kind: 'professional', label: 'asked him a question in February', detail: '"Can an auditor be given a client file the firm won\'t give its own staff?"' },
      { a: 'vasek', b: 'orla', kind: 'financial', label: '€40,000 through the nominee chain', req: 'h24', hidden: true, detail: 'Six words in a corridor: "We are comfortable with Corvenna."' },
      { a: 'vasek', b: 'patrice', kind: 'financial', label: '€310,000 advisory; rotation extended', req: 'h25', hidden: true, detail: 'Extension granted by a committee Vasek sits on.' },
      { a: 'vasek', b: 'nadia', kind: 'concealed', label: 'a conversation in a lift, five months earlier', req: 'q:q_nad_press2', hidden: true, detail: 'He never asked her for anything. He did not have to.' },
      { a: 'vasek', b: 'karin', kind: 'concealed', label: 'gave her the coat and the card', req: 'flag:karin_named_vasek', hidden: true, strong: true, detail: 'Came to her desk himself at about 18:10 and told her Hana was in danger.' },
      { a: 'karin', b: 'teodor', kind: 'conflict', label: 'she knew who Hana was frightened of', req: 'flag:teodor_named', detail: 'Which is precisely why the story she was told was believable.' }
    ],

    /* ================= TIMELINE ================= */
    timeline: {
      dateLabel: '9 MARCH — AND WHAT FOLLOWED',
      label: 'The official timeline was built forwards from 18:52. Build this one from the medical evidence instead.',
      completeFlag: 'timeline_done3',
      slots: ['07:44', '16:40', '16:52', '17:20', '17:47', '17:52', '17:59', '18:02', '18:10', '18:19', '18:24', '18:31', '18:52', '19:11', '19:16', '20:41', '21:05', '22:51', '23:38', '23:52'],
      events: [
        { id: 'v1', label: "Karin Lidell's car left at Ardwell station", time: '07:44', req: 'h17' },
        { id: 'v2', label: 'Hana emails the draft to her private address', time: '16:40', req: 'h02' },
        { id: 'v3', label: 'Nine-minute call to the regulator\'s whistleblowing line', time: '16:52', req: 'h31' },
        { id: 'v4', label: 'Hana buys a meal in the staff canteen', time: '17:20', req: 'h41' },
        { id: 'v5', label: 'Sixty-two pages released at the fourth-floor printer', time: '17:47', req: 'h08' },
        { id: 'v6', label: 'Nadia forwards the draft to Vasek; read at 17:56', time: '17:52', req: 'h07' },
        { id: 'v7', label: 'Card 0441 enters Level −2 — and never exits', time: '17:59', req: 'h06' },
        { id: 'v8', label: 'Card 0102 enters Level −2', time: '18:02', req: 'h06' },
        { id: 'v9', label: 'MER-04 booked out on card 0441', time: '18:10', req: 'h13' },
        { id: 'v10', label: 'Card 0102 leaves Level −2', time: '18:19', req: 'h06' },
        { id: 'v11', label: 'Plant room key cabinet opened by card 0102', time: '18:24', req: 'h37' },
        { id: 'v12', label: 'Karin Lidell leaves the building wearing Hana\'s coat', time: '18:31', req: 'h16' },
        { id: 'v13', label: 'The grey coat passes the Falkbridge gateline', time: '18:52', fixed: true },
        { id: 'v14', label: 'The grey coat alights at Ardwell', time: '19:11', req: 'h16' },
        { id: 'v15', label: "Karin Lidell's car leaves Ardwell car park", time: '19:16', req: 'h17' },
        { id: 'v16', label: 'Level −2 footage overwritten from a fifth-floor workstation', time: '20:41', req: 'h28' },
        { id: 'v17', label: 'MER-04 northbound at Hollowmoor junction', time: '21:05', req: 'h32' },
        { id: 'v18', label: 'MER-04 southbound at Hollowmoor junction', time: '22:51', req: 'h32' },
        { id: 'v19', label: 'MER-04 returned to bay 41 — odometer +71', time: '23:38', req: 'h13' },
        { id: 'v20', label: 'Plant room key cabinet opened again by card 0102', time: '23:52', req: 'h37' }
      ]
    },

    /* ================= HINTS ================= */
    hints: [
      { level: 'orientation', text: 'Eleven days of enquiry rest on one frame of a woman in a coat, and nobody ever tested it. Everything you need to break this case is upstream of 18:52, not downstream.' },
      { level: 'direction', text: 'Two medical results decide this case before any of the digital evidence: what her stomach says about when she died, and what her bone marrow says about whether she drowned. Authorise both.' },
      { level: 'direction', req: 'h05', text: 'A camera that shows nothing in a car park at six in the evening is showing you something. Compare what is parked in that footage against the barrier system, which is a completely separate machine.' },
      { level: 'direction', req: 'h15', text: 'You can measure a person from a camera frame if you know how tall the door is. Send the gateline stills to imaging and ask them for a height.' },
      { level: 'specific', req: 'h16', text: 'If it is not her on the platform, it is somebody her size in her coat — and that person had to get home. Look at what left the Ardwell car park five minutes later, and when it arrived there.' },
      { level: 'specific', req: 'h06', text: 'Her card went into Level −2 and never came out, and eleven minutes later it booked a pool car. Find out how far that car went and which road it took.' },
      { level: 'specific', req: 'h13', text: 'A locked gate at a reservoir needs a key. Find out who holds one — then find out where that organisation keeps its keys, and who opened that cabinet on 9 March.' },
      { level: 'specific', req: 'h27', text: 'The stalking is real and it is not the murder. It is the reason a sensible woman agreed to put on somebody else\'s coat. Ask who told her the story, and press her on the car at Ardwell.' },
      { level: 'conclusive', req: ['h22', 'h28'], text: 'Culprit: Anton Vasek, ultimate beneficial owner of Ferro Trust Anstalt. Motive: sixty-two pages that would have gone outside the firm. Method: struck against the stair nosing on Level −2, then moved in MER-04 and weighted with grit sacks. Opportunity: 18:02–18:19, thirteen minutes after he read her report.' }
    ],

    /* ================= ACCUSATION ================= */
    accusationOptions: {
      motives: [
        { id: 'z_owner', label: 'To prevent a report exposing him as the beneficial owner', sub: 'Referral outside the firm meant prosecution.' },
        { id: 'z_bribe', label: 'To conceal payments received for approving clients', sub: '€40,000 in "consultancy".' },
        { id: 'z_audit', label: 'To protect four clean audit opinions', sub: 'And €310,000 of undisclosed billing.' },
        { id: 'z_insurance', label: 'To collect on a life policy', sub: '£400,000, in force since 2019.' },
        { id: 'z_custody', label: 'To end a custody dispute', sub: 'Proceedings listed in February.' },
        { id: 'z_obsession', label: 'Obsession with the victim', sub: 'Four months of surveillance.' },
        { id: 'z_promotion', label: 'To remove a rival for promotion', sub: 'Two senior posts, three candidates.' }
      ],
      methods: [
        { id: 'y_stair', label: 'Struck against the stairwell nosing, then moved and sunk', sub: 'Death at Meridian House; disposal at Kelsmere.' },
        { id: 'y_drown', label: 'Drowned in the reservoir', sub: 'She went into the water alive.' },
        { id: 'y_weapon', label: 'Beaten with a carried weapon, then moved', sub: 'A curved or blunt implement.' },
        { id: 'y_car', label: 'Struck by a vehicle in the car park', sub: 'A collision on Level −2.' },
        { id: 'y_train', label: 'Killed after leaving the train at Ardwell', sub: 'The official timeline, followed to its end.' },
        { id: 'y_fall', label: 'An accidental fall on the stairs, then concealed', sub: 'No intent at the moment of death.' }
      ],
      opportunities: [
        { id: 'q_1802_1819', label: '18:02 – 18:19, on Level −2 at Meridian House', sub: 'Seventeen minutes between two card events.' },
        { id: 'q_1911_1930', label: 'After 19:11, at Ardwell', sub: 'Where the coat got off the train.' },
        { id: 'q_2105_2251', label: '21:05 – 22:51, at the reservoir', sub: 'The disposal window.' },
        { id: 'q_1740_1758', label: '17:40 – 17:58, leaving for the school run', sub: 'Before the death window.' },
        { id: 'q_1811_1839', label: '18:11 – 18:39, between the office and the gym', sub: 'Twenty-eight minutes unaccounted.' }
      ]
    },

    solution: {
      culprit: 'vasek', motive: 'z_owner', method: 'y_stair', opportunity: 'q_1802_1819',
      evidenceNeed: 5,
      keyEvidence: ['h41', 'h16', 'h42', 'h43', 'h06', 'h13', 'h28', 'h22', 'h37', 'h45', 'h36', 'h32', 'h44', 'h07', 'h40']
    },

    wrongCulpritNote: 'The medical evidence fixes death between 18:20 and 18:50 inside Meridian House. The person you have named is either provably elsewhere in that window, or has no route to the two things the disposal required: a pool car booked on the victim\'s card and a key to a locked reservoir gate.',

    redHerrings: [
      { what: 'The woman on the 18:52 train', why: 'Not a red herring planted by chance — a deliberate forgery that consumed eleven days of enquiry. Karin Lidell, 164cm, in Hana\'s 171cm coat, carrying the bag on the wrong shoulder, hood up indoors, having left her own car at Ardwell that morning. She believed she was saving her friend from a stalker.' },
      { what: 'Teodor Ruiz — 214 queries, and clearing the audit log', why: 'He genuinely was following her, for four months, and she genuinely was frightened of him. But the footage was substituted at 20:41 from a fifth-floor workstation on a shared reception credential; he found out on the fourteenth and buried it to protect himself. His obsession is what made the killer\'s cover story believable, which is the cruellest thing in the file.' },
      { what: 'Marcus Sorenson — £400,000 and a custody fight', why: 'A policy taken out by a mortgage adviser in 2019 and an allegation the family court found was not made in good faith. He was photographed in his doorway in Ardwell at 18:44, inside the death window, twenty-two miles away. Four interviews, eleven days, and a photograph of a takeaway.' },
      { what: 'Orla Brennan\'s €40,000', why: 'Real corruption, real signature, real money — and she was at a school football club at 17:58 and never came back. She sold a signature on six words in a corridor.' },
      { what: 'Patrice Colombe and four clean opinions', why: '€310,000 of undisclosed advisory work and a rotation extension granted by a committee the client\'s own managing director sat on. He raised Ferro Trust once, was told about a board minute that did not exist, and wrote nothing down. Structural failure, not murder.' },
      { what: 'Nadia Farooqi\'s forwarded email', why: 'The proximate cause of the killing and not the killing. A conversation in a lift five months earlier, two senior jobs and three candidates. He never once had to ask her for it.' }
    ],

    epilogue: {
      why: 'Hana Sorenson spent fourteen months establishing that three "unrelated" clients of her own employer shared a registered agent, an address, a company secretary and a corridor through which €14.2m had passed without ever being invested in anything. She asked twice, in writing, for the underlying beneficial-ownership mandates. Both requests died inside the firm.\n\nOn 24 March a production order in Vaduz produced what she had asked for. Behind two professional nominees, Ferro Trust Anstalt resolves to Anton Vasek\'s passport number.\n\nOf the €14.2m, €9.6m was gone: a mill house, a boat in Palma, and — in 2021 — a €2.2m settlement paid to a compliance officer who had asked the same question, funded with the money she was asking about. That was how the problem had been solved the last time. This time there was nothing left to solve it with, and Hana Sorenson\'s paragraph 27 asked that the matter be referred outside the firm.\n\nAt 17:52 on 9 March, Nadia Farooqi forwarded him sixty-two pages. He read them at 17:56. He had thirteen minutes.',
      how: 'She went down to Level −2 at 17:59:41. He followed at 18:02:16.\n\nHe asked her, on the fire stair, for a week. She said the word "referred" and turned to go back up. What happened next took perhaps a second: his hand, her shoulder, fourteen steps of painted concrete, and the arris of the seventh nosing against her right temple. A linear crush four millimetres wide and sixty-two long, cement and paint in the wound, and a tortoiseshell clasp out of her hair and down a gully six metres from bay 41.\n\nHe was out of the door at 18:19:03. At 18:24:31 he opened the Ashgrove key cabinet in the plant room and took key 07.',
      when: 'Death between 18:20 and 18:50 on the gastric interval — in practice within a minute or two of 18:05, given the card events. Everything the original investigation believed about the following four hours belonged to somebody else.\n\nAt 20:41:07 he sat at the only workstation on the fifth floor, logged in on a reception credential taped inside a drawer at the front desk, and overwrote forty minutes of Level −2 footage with the same forty minutes from the previous day. He did not know it had rained on the ninth and not on the eighth. He did not know the storage array keeps its own journal.\n\nMER-04 passed Hollowmoor northbound at 21:05:40 and southbound at 22:51:16. It came back into bay 41 at 23:38 with seventy-one extra miles. He returned key 07 at 23:52:07.',
      after: 'At about 18:10 he had gone to Karin Lidell\'s desk himself and told her that Hana had found something, that a man in the building had been following her to her car, that she had to be nowhere for a fortnight, and that the police could not be told because he had access to the systems.\n\nAll of that was true except the ending. Teodor Ruiz had run two hundred and fourteen queries against her movements in four months. Hana had told two people about it and neither of them was her employer. It was the most credible lie available and he did not have to invent a word of it.\n\nHe gave Karin the coat, the season card and the handset. She walked through the Falkbridge gateline at 18:52:14 with the hood up, sat with it up for nineteen minutes, dropped the handset in a bin on the Ardwell footbridge at 19:14:08, and drove home in a car she had left there that morning because he had told her to.\n\nShe kept the coat. She had it dry-cleaned and hung it on the back of her bedroom door and looked at it every morning for eleven days.',
      proof: 'Two laboratory results end the official case: no diatoms in bone marrow against a strongly positive water control, and a gastric interval placing death between 18:20 and 18:50 — before the frame the entire enquiry was built on.\n\nImaging excludes the gateline figure as Hana Sorenson on height alone and gives strong support for Karin Lidell, whose car had been parked at Ardwell since 07:44 and left five minutes after the coat got off the train.\n\nThe stair holds her blood in a wiped deposit and an arris that superimposes onto her wound. Her hair clasp, from a drain six metres from bay 41, carries his contact DNA on the tang.\n\nHer card entered Level −2 at 17:59 and never came out; his followed at 18:02 and left at 18:19; and at 18:10 her card booked a pool car that did seventy-one miles, was photographed twice on the only road to Kelsmere, and left a kerbing scuff in the reservoir turning area that matches a repair logged against it on 2 February.\n\nThe key to that gate lives in a cabinet he opened at 18:24 and again at 23:52. The twine around her body is a physical fit to a coil in his garage. The sacks carry the batch code of the November delivery to his own building.\n\nAnd the sixty-two pages that vanished from a printer at 17:51 are in a drawer in his study, annotated in pencil, with the last page folded over twice.'
    },

    reconstruction: [
      { t: '07:44', b: 'A blue hatchback is left at Ardwell station car park, twenty-two miles from its owner\'s home and office. Whatever happens tonight was arranged before breakfast.', ev: ['h17'] },
      { t: '16:52', b: 'Hana Sorenson makes a nine-minute call to the regulator\'s whistleblowing line from a handset she activated on 2 March.', ev: ['h31'] },
      { t: '17:20', b: 'She eats in the staff canteen. This meal will later fix the hour of her death and destroy eleven days of police work.', ev: ['h41'] },
      { t: '17:51', b: 'Sixty-two pages are released at the fourth-floor printer and collected.', ev: ['h08'] },
      { t: '17:52', b: 'Nadia Farooqi forwards the draft to the managing director: "You should see this." Read at 17:56.', ev: ['h07'] },
      { t: '17:59', b: 'Card 0441 enters Level −2. It never registers an exit, on that day or any day since.', ev: ['h06'] },
      { t: '18:02', b: 'Card 0102 follows her down.', ev: ['h06'] },
      { t: '≈18:05', b: 'On the fire stair he asks for a week. She says "referred". Her right temple meets the arris of the seventh nosing; a clasp comes out of her hair and goes down a gully.', ev: ['h42', 'h43', 'h40', 'h03'] },
      { t: '18:10', b: 'Her card books pool car MER-04 at the terminal by the lifts.', ev: ['h13'] },
      { t: '≈18:10', b: 'He goes to Karin Lidell\'s desk and tells her a true story with the wrong villain.', ev: ['h27', 'h33'] },
      { t: '18:19', b: 'Card 0102 leaves Level −2.', ev: ['h06'] },
      { t: '18:24', b: 'The Ashgrove key cabinet in the plant room is opened on card 0102. Key 07 opens a gate at Kelsmere.', ev: ['h37', 'h10'] },
      { t: '18:52', b: 'A woman 164cm tall walks through the Falkbridge gateline in a 171cm woman\'s coat, hood up, bag on the wrong shoulder.', ev: ['h15', 'h16'] },
      { t: '19:14', b: 'On the Ardwell footbridge, a small dark object goes into a bin. The handset stops transmitting six minutes later.', ev: ['h18'] },
      { t: '20:41', b: 'From the only workstation on the fifth floor, on a credential taped inside a drawer at reception, forty minutes of Level −2 are overwritten with the same forty minutes from the previous day. It rained on the ninth. It did not rain on the eighth.', ev: ['h28', 'h05', 'h11'] },
      { t: '21:05', b: 'MER-04 northbound at Hollowmoor. Two 25kg sacks of the building\'s own grit, tied on with twine cut from a coil in a garage at Hallowfield.', ev: ['h32', 'h09', 'h45'] },
      { t: '22:51', b: 'MER-04 southbound. In the turning circle it leaves a kerbing scuff logged against it on 2 February.', ev: ['h32', 'h44'] },
      { t: '23:38', b: 'The car returns to bay 41. Seventy-one miles.', ev: ['h13'] },
      { t: '23:52', b: 'Key 07 goes back in the cabinet.', ev: ['h37'] },
      { t: '20 Mar', b: 'The north shore silt is shallower than the chart says.', ev: ['h09', 'h40'] }
    ]
  };
})(window.TLT);
