/* =========================================================
   NPTE Prep Portal — Practice Quiz Question Bank
   Standalone, mixed-domain question set for the general
   Practice Quiz tool (tools/practice-quiz.html).
   Each item: domain, subtopic, stem, options[], correctIndex,
   rationale, reference.
   `domain`   = broad NPTE content area (used for top-level filter)
   `subtopic` = granular topic within that domain (used for
                drill-down filter once a domain is selected)
   ========================================================= */

const QUIZ_QUESTIONS = [
  // ---------------------------------------------------------
  // Original 15-question set (now tagged with subtopic)
  // ---------------------------------------------------------
  {
    domain: "Musculoskeletal",
    subtopic: "Post-Operative Management",
    stem: "A patient 3 days post total knee arthroplasty reports sudden onset of calf pain, warmth, and swelling in the surgical leg. The PHYSICAL THERAPIST'S priority action is to:",
    options: [
      "Apply compression and continue gait training as tolerated",
      "Perform Homan's sign to confirm suspicion of DVT",
      "Stop the session and refer for urgent medical evaluation",
      "Ice the area and reassess in 24 hours"
    ],
    correctIndex: 2,
    rationale: "Unilateral calf pain, warmth, and swelling after lower-extremity surgery are classic signs of a possible deep vein thrombosis (DVT), a medical emergency due to pulmonary embolism risk. Homan's sign has poor sensitivity/specificity and should not be used to rule in or out DVT.",
    reference: "O'Sullivan, Physical Rehabilitation, 7th ed., Ch. on Orthopedic Management"
  },
  {
    domain: "Neuromuscular",
    subtopic: "Stroke / CVA",
    stem: "A patient with a right-sided ischemic stroke presents with left-sided neglect, impulsivity, and poor safety awareness. This clinical presentation is MOST consistent with damage to the:",
    options: [
      "Left cerebral hemisphere",
      "Right cerebral hemisphere",
      "Cerebellum",
      "Brainstem"
    ],
    correctIndex: 1,
    rationale: "Right hemisphere strokes classically produce left-sided hemineglect, impulsivity, poor insight into deficits, and impaired safety awareness — in contrast to left hemisphere strokes, which more often produce aphasia and right-sided motor/sensory deficits with better safety awareness.",
    reference: "Umphred's Neurological Rehabilitation, 7th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Exercise Testing",
    stem: "During a graded exercise test, a patient's heart rate fails to rise appropriately with increasing workload and blood pressure drops. This response is MOST indicative of:",
    options: [
      "Normal age-related deconditioning",
      "Chronotropic incompetence / possible cardiac pathology — test should be terminated",
      "Excellent cardiovascular fitness",
      "A vasovagal response requiring only rest"
    ],
    correctIndex: 1,
    rationale: "A flat or blunted heart rate response combined with a drop in systolic blood pressure during increasing workload is an abnormal response and a standard indication to terminate exercise testing. It can indicate chronotropic incompetence or myocardial ischemia and warrants physician notification.",
    reference: "ACSM's Guidelines for Exercise Testing and Prescription, 11th ed."
  },
  {
    domain: "Integumentary",
    subtopic: "Wound Management",
    stem: "A wound presents with a pink/red wound bed, granulation tissue, and no undermining or tunneling. According to pressure injury staging, this description is MOST consistent with:",
    options: [
      "Stage 1 pressure injury",
      "Stage 2 pressure injury",
      "Stage 3 pressure injury",
      "Unstageable pressure injury"
    ],
    correctIndex: 1,
    rationale: "A Stage 2 pressure injury presents as partial-thickness skin loss with exposed dermis — the wound bed is typically pink/red and moist, without slough. Granulation tissue, deeper tissue loss, or exposed fat suggest Stage 3; Stage 1 has intact skin with non-blanchable erythema.",
    reference: "National Pressure Injury Advisory Panel (NPIAP) Staging System"
  },
  {
    domain: "Pharmacology",
    subtopic: "Cardiovascular Pharmacology",
    stem: "A patient taking a beta-blocker for hypertension is participating in an exercise program. The therapist should expect this medication to primarily affect which exercise response?",
    options: [
      "Blunted heart rate response to exercise",
      "Exaggerated heart rate response to exercise",
      "Increased exercise-induced bronchospasm",
      "Hypoglycemia unrelated to exercise intensity"
    ],
    correctIndex: 0,
    rationale: "Beta-blockers reduce sympathetic stimulation of the heart, blunting the normal heart rate (and sometimes blood pressure) response to exercise. Because of this, therapists should use the Rating of Perceived Exertion (RPE/Borg scale) rather than target heart rate zones to monitor exercise intensity in these patients.",
    reference: "Goodman & Fuller, Pathology: Implications for the Physical Therapist, 4th ed."
  },
  {
    domain: "Musculoskeletal",
    subtopic: "Manual Therapy",
    stem: "A therapist assesses talocrural joint mobility and finds significant restriction in dorsiflexion with minimal associated pain. Which Maitland mobilization grade is MOST appropriate?",
    options: [
      "Grade I",
      "Grade II",
      "Grade III",
      "Grade IV"
    ],
    correctIndex: 3,
    rationale: "Because the presentation is stiffness-dominant with minimal pain, a Grade IV mobilization (small-amplitude movement at the very end of available range) is most appropriate. Grades I–II are reserved for pain-dominant presentations, not primarily mechanical/capsular restrictions.",
    reference: "Maitland's Peripheral Manipulation, 5th ed."
  },
  {
    domain: "Safety & Professional Responsibilities",
    subtopic: "PT / PTA Roles",
    stem: "A physical therapist assistant (PTA) wants to modify a patient's plan of care based on new findings during a treatment session. According to standard practice, the PTA should:",
    options: [
      "Modify the plan of care independently, since the PTA is treating the patient directly",
      "Discontinue treatment until the physician approves changes",
      "Communicate findings to the supervising physical therapist, who determines any changes to the plan of care",
      "Document the change and proceed without further consultation"
    ],
    correctIndex: 2,
    rationale: "PTAs implement the plan of care established by the supervising physical therapist but are not permitted to independently modify it. Any new findings suggesting a change in the plan of care must be communicated to the PT, who is responsible for evaluation, plan of care decisions, and any modifications.",
    reference: "APTA Standards of Practice & Guide for Conduct of the PTA"
  },
  {
    domain: "Neuromuscular",
    subtopic: "Movement Disorders",
    stem: "A patient with Parkinson's disease demonstrates festinating gait and reduced postural reactions. Which intervention is MOST appropriate to address the festinating gait pattern?",
    options: [
      "High-repetition, low-load resistance training only",
      "External cueing strategies such as visual floor markers or rhythmic auditory cues",
      "Strict bed rest until symptoms resolve",
      "Avoiding all gait training until medication is adjusted"
    ],
    correctIndex: 1,
    rationale: "External cueing strategies — visual cues (floor markers, lines to step over) and rhythmic auditory cues (metronome-paced walking) — are well-supported interventions to reduce festinating gait and freezing episodes in Parkinson's disease by compensating for impaired internal cueing from the basal ganglia.",
    reference: "Umphred's Neurological Rehabilitation, 7th ed.; APTA Clinical Practice Guideline — Parkinson Disease"
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Pulmonary Rehabilitation",
    stem: "A patient with COPD exhibits pursed-lip breathing during activity. The PRIMARY physiological benefit of this technique is to:",
    options: [
      "Increase airway resistance to strengthen the diaphragm",
      "Prevent early airway collapse and reduce air trapping by maintaining positive airway pressure",
      "Increase respiratory rate to improve oxygenation",
      "Decrease tidal volume to conserve energy"
    ],
    correctIndex: 1,
    rationale: "Pursed-lip breathing creates back-pressure that splints open the small airways during exhalation, reducing dynamic airway collapse and air trapping common in COPD. This allows more complete exhalation, reduces work of breathing, and can improve dyspnea and oxygenation.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Musculoskeletal",
    subtopic: "Post-Operative Management",
    stem: "Following a posterolateral approach total hip arthroplasty, which activity should the patient be instructed to AVOID in the early post-operative period?",
    options: [
      "Side-lying with a pillow between the knees",
      "Crossing the operated leg over the midline while seated",
      "Standing marching in place with hip flexion to 70°",
      "Sitting in a chair with hips flexed to 80°"
    ],
    correctIndex: 1,
    rationale: "After a posterolateral THA, the combined motions to avoid are hip flexion beyond 90°, adduction past midline, and internal rotation. Crossing the leg over the midline is adduction and risks posterior dislocation; the other listed activities stay within standard precautions.",
    reference: "O'Sullivan, Physical Rehabilitation, 7th ed."
  },
  {
    domain: "Research & Measurement",
    subtopic: "Psychometrics",
    stem: "A new outcome measure consistently produces similar scores when administered by two different, independently trained raters to the same patient on the same day. This describes which measurement property?",
    options: [
      "Construct validity",
      "Inter-rater reliability",
      "Responsiveness",
      "Criterion validity"
    ],
    correctIndex: 1,
    rationale: "Inter-rater reliability refers to the consistency of scores when a measure is administered by different raters under the same conditions. This is distinct from validity, which concerns whether the tool measures what it claims to measure, and from responsiveness, which concerns sensitivity to clinically meaningful change over time.",
    reference: "Portney & Watkins, Foundations of Clinical Research, 4th ed."
  },
  {
    domain: "Pharmacology",
    subtopic: "Musculoskeletal Pharmacology",
    stem: "A patient reports muscle pain and weakness and is currently taking a statin medication for hyperlipidemia. The therapist should be MOST concerned about which adverse effect?",
    options: [
      "Tendon rupture",
      "Statin-induced myopathy / rhabdomyolysis",
      "Hypoglycemia",
      "Peripheral neuropathy unrelated to the medication"
    ],
    correctIndex: 1,
    rationale: "Statins carry a known risk of myopathy, ranging from mild myalgia to rare but serious rhabdomyolysis. New-onset muscle pain and weakness in a patient on statin therapy warrants communication with the referring provider, as creatine kinase levels and medication review may be needed.",
    reference: "Ciccone, Pharmacology in Rehabilitation, 5th ed."
  },
  {
    domain: "Equipment & Devices",
    subtopic: "Orthotics & Prosthetics",
    stem: "A patient with significant quadriceps weakness and poor knee control during stance requires an orthosis to prevent knee buckling during gait. Which orthotic is MOST appropriate?",
    options: [
      "Ankle-foot orthosis (AFO) with a free ankle joint",
      "Knee-ankle-foot orthosis (KAFO) with a locked knee joint",
      "Shoe insert / foot orthosis only",
      "Flexible elastic knee sleeve"
    ],
    correctIndex: 1,
    rationale: "A KAFO with a locked knee joint provides the knee stability needed to prevent buckling in patients with significant quadriceps weakness, since an AFO alone does not control the knee. Simple sleeves or shoe inserts do not provide adequate mechanical stabilization for this level of weakness.",
    reference: "Lusardi & Nielsen, Orthotics and Prosthetics in Rehabilitation, 3rd ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Spinal Cord Injury",
    stem: "A patient with a complete C6 spinal cord injury (ASIA A) would be expected to retain functional use of which muscle group, enabling independent transfers with equipment?",
    options: [
      "Triceps brachii",
      "Wrist extensors",
      "Intrinsic hand muscles",
      "Finger flexors"
    ],
    correctIndex: 1,
    rationale: "At the C6 level, wrist extensors (innervated by C6) are typically intact, enabling tenodesis grasp, while triceps (C7), intrinsic hand muscles (C8-T1), and finger flexors (C8) are typically absent or significantly impaired. Wrist extension allows for functional tenodesis grip used in transfers and ADLs.",
    reference: "Umphred's Neurological Rehabilitation, 7th ed.; ASIA Impairment Scale"
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Exercise Response & Vital Signs",
    stem: "A patient's pulse oximetry reading drops from 96% to 88% during ambulation, and the patient reports increased shortness of breath but denies chest pain or dizziness. The therapist should:",
    options: [
      "Continue the session since the patient denies chest pain",
      "Stop the activity, allow rest, apply supplemental oxygen per protocol/orders, and monitor closely",
      "Immediately call emergency medical services",
      "Increase the activity intensity to improve tolerance"
    ],
    correctIndex: 1,
    rationale: "An SpO2 drop to 88% with increased dyspnea indicates exercise-induced desaturation and requires stopping the activity, rest, and use of supplemental oxygen per existing orders/protocol, with close monitoring. This does not yet require emergency services unless the patient fails to stabilize or develops more severe symptoms.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },

  // ---------------------------------------------------------
  // NEW: 15 additional Neuromuscular questions
  // (TBI, MS, Vestibular, Cranial Nerves, Movement Disorders,
  //  Neuromuscular Junction, Motor Neuron Disease, SCI,
  //  Stroke, Peripheral Neuropathy)
  // ---------------------------------------------------------
  {
    domain: "Neuromuscular",
    subtopic: "Traumatic Brain Injury",
    stem: "A patient with a traumatic brain injury is agitated, confused, and exhibits non-purposeful, inconsistent responses to stimuli, requiring maximal assistance and close supervision for safety. This presentation is MOST consistent with which Rancho Los Amigos Level of Cognitive Functioning?",
    options: [
      "Level II — Generalized Response",
      "Level IV — Confused/Agitated",
      "Level VI — Confused/Appropriate",
      "Level VIII — Purposeful/Appropriate"
    ],
    correctIndex: 1,
    rationale: "Rancho Level IV (Confused/Agitated) is characterized by heightened activity, agitation, confusion, and non-purposeful, often inconsistent behavior, requiring maximal assistance and a structured, low-stimulation environment for safety. Level II shows only generalized, non-specific responses; Level VI shows goal-directed but inconsistent behavior with reduced confusion; Level VIII reflects purposeful, appropriate, largely independent function.",
    reference: "Rancho Los Amigos Levels of Cognitive Functioning Scale; Umphred's Neurological Rehabilitation, 7th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Traumatic Brain Injury",
    stem: "A patient arrives in the emergency department after a motor vehicle accident. On examination, the patient opens eyes only to pain, makes incomprehensible sounds, and exhibits abnormal flexion (decorticate posturing) to painful stimuli. What is this patient's approximate Glasgow Coma Scale (GCS) score?",
    options: [
      "3 (severe, lowest possible score)",
      "6 (eye opening 2, verbal 2, motor 2)",
      "7 (eye opening 2, verbal 2, motor 3)",
      "12 (moderate injury)"
    ],
    correctIndex: 2,
    rationale: "Eye opening to pain = 2, incomprehensible sounds = 2, abnormal flexion/decorticate posturing = 3, for a total GCS of 7, consistent with severe traumatic brain injury (GCS ≤ 8). The GCS is scored out of a maximum of 15 and a minimum of 3; decorticate posturing scores higher (3) on the motor subscale than localizing to pain would be lower, but higher than decerebrate extension (2) or no response (1).",
    reference: "Glasgow Coma Scale; Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Multiple Sclerosis",
    stem: "A patient with multiple sclerosis reports that her symptoms — including fatigue and blurred vision — consistently worsen after a hot shower or during exercise, then resolve with cooling. This phenomenon is BEST described as:",
    options: [
      "Lhermitte's sign",
      "Uhthoff's phenomenon",
      "Autonomic dysreflexia",
      "A true disease exacerbation/relapse"
    ],
    correctIndex: 1,
    rationale: "Uhthoff's phenomenon is a temporary worsening of neurological symptoms in MS due to increased body or environmental temperature impairing nerve conduction in demyelinated axons, and it resolves with cooling. It is not a true relapse and does not represent new disease activity. Lhermitte's sign refers to an electric-shock sensation down the spine with neck flexion.",
    reference: "Umphred's Neurological Rehabilitation, 7th ed.; National MS Society"
  },
  {
    domain: "Neuromuscular",
    subtopic: "Multiple Sclerosis",
    stem: "A patient with multiple sclerosis reports a sudden, electric shock-like sensation radiating down the spine and into the limbs when flexing the neck. This finding is known as:",
    options: [
      "Uhthoff's phenomenon",
      "Lhermitte's sign",
      "Babinski sign",
      "Romberg sign"
    ],
    correctIndex: 1,
    rationale: "Lhermitte's sign is an electric shock-like sensation traveling down the spine and sometimes into the extremities, provoked by neck flexion, and is associated with cervical spinal cord demyelination commonly seen in multiple sclerosis. Uhthoff's phenomenon relates to heat sensitivity, not neck flexion; the Romberg sign assesses proprioceptive/vestibular balance.",
    reference: "Umphred's Neurological Rehabilitation, 7th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Vestibular Disorders",
    stem: "A patient reports brief episodes of vertigo triggered by rolling over in bed or looking up. The Dix-Hallpike test reproduces vertigo and torsional/upbeating nystagmus. This presentation is MOST consistent with:",
    options: [
      "Vestibular neuritis",
      "Benign paroxysmal positional vertigo (BPPV)",
      "Ménière's disease",
      "Acoustic neuroma"
    ],
    correctIndex: 1,
    rationale: "BPPV results from displaced otoconia (canaliths) in the semicircular canals, most commonly the posterior canal. It classically presents with brief, position-triggered vertigo and is diagnosed with the Dix-Hallpike test, which reproduces characteristic torsional/upbeating nystagmus. The Epley (canalith repositioning) maneuver is the standard treatment.",
    reference: "APTA Clinical Practice Guideline — Vestibular Rehabilitation for BPPV; Umphred's Neurological Rehabilitation, 7th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Vestibular Disorders",
    stem: "A patient with chronic unilateral vestibular hypofunction reports dizziness and blurred vision with head movement during walking. Which intervention is MOST appropriate to promote vestibular adaptation?",
    options: [
      "Strict avoidance of head movement until symptoms fully resolve",
      "Gaze stabilization exercises (e.g., ×1 viewing) that pair head movement with a fixed visual target",
      "Bed rest and vestibular suppressant medication as the primary long-term treatment",
      "Isolated strengthening of the lower extremities without any vestibular-specific exercise"
    ],
    correctIndex: 1,
    rationale: "Gaze stabilization exercises, such as having the patient move their head while maintaining focus on a stationary target (×1 viewing), drive central vestibular adaptation and are a cornerstone of vestibular rehabilitation for unilateral hypofunction. Avoidance of movement and prolonged vestibular suppressant use can delay central compensation and worsen long-term outcomes.",
    reference: "APTA Clinical Practice Guideline — Vestibular Rehabilitation for Peripheral Vestibular Hypofunction"
  },
  {
    domain: "Neuromuscular",
    subtopic: "Cranial Nerve Dysfunction",
    stem: "A patient presents with unilateral facial droop involving the forehead (unable to raise the eyebrow on the affected side), inability to fully close the eye, and drooling. This presentation is MOST consistent with a lesion of:",
    options: [
      "Cranial nerve V (trigeminal)",
      "Cranial nerve VII (facial) — peripheral lesion (e.g., Bell's palsy)",
      "Cranial nerve VII — central (upper motor neuron) lesion",
      "Cranial nerve XII (hypoglossal)"
    ],
    correctIndex: 1,
    rationale: "A peripheral CN VII lesion (as in Bell's palsy) affects the entire ipsilateral face, including the forehead, because the lower facial muscles receive only contralateral cortical input while the upper face receives bilateral input. A central (UMN) facial lesion, such as from stroke, typically spares the forehead because of this bilateral innervation, allowing the patient to still raise the eyebrow on the affected side.",
    reference: "Umphred's Neurological Rehabilitation, 7th ed.; Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Cranial Nerve Dysfunction",
    stem: "A patient presents with ptosis, a dilated and non-reactive pupil, and the eye deviated \"down and out\" at rest. This presentation is MOST consistent with a lesion of:",
    options: [
      "Cranial nerve II (optic)",
      "Cranial nerve III (oculomotor)",
      "Cranial nerve VI (abducens)",
      "Cranial nerve IV (trochlear)"
    ],
    correctIndex: 1,
    rationale: "Cranial nerve III (oculomotor) innervates most extraocular muscles, the levator palpebrae (eyelid elevation), and carries parasympathetic fibers for pupillary constriction. A CN III palsy classically produces ptosis, a fixed and dilated pupil, and a \"down and out\" eye position due to unopposed action of the lateral rectus (CN VI) and superior oblique (CN IV).",
    reference: "Umphred's Neurological Rehabilitation, 7th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Movement Disorders",
    stem: "A patient presents with involuntary, irregular, non-rhythmic, dance-like movements affecting the face, trunk, and limbs, along with progressive cognitive decline and a family history of a similar condition. This presentation is MOST consistent with:",
    options: [
      "Parkinson's disease",
      "Huntington's disease",
      "Cerebellar ataxia",
      "Guillain-Barré syndrome"
    ],
    correctIndex: 1,
    rationale: "Huntington's disease is an autosomal dominant hyperkinetic basal ganglia disorder characterized by chorea (involuntary, irregular, dance-like movements), progressive cognitive decline, and psychiatric changes. This contrasts with Parkinson's disease, a hypokinetic basal ganglia disorder featuring bradykinesia, rigidity, and resting tremor.",
    reference: "Umphred's Neurological Rehabilitation, 7th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Neuromuscular Junction Disorders",
    stem: "A patient reports muscle weakness and ptosis that worsen with repeated or sustained activity throughout the day and improve with rest. This presentation is MOST consistent with:",
    options: [
      "Myasthenia gravis",
      "Guillain-Barré syndrome",
      "Amyotrophic lateral sclerosis",
      "Multiple sclerosis"
    ],
    correctIndex: 0,
    rationale: "Myasthenia gravis is an autoimmune disorder affecting the neuromuscular junction (antibodies against acetylcholine receptors), producing fatigable weakness that worsens with sustained or repeated muscle use and improves with rest, classically affecting ocular, bulbar, and proximal limb muscles. This fatigability pattern distinguishes it from the fixed or progressive weakness seen in GBS, ALS, or MS.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Motor Neuron Disease",
    stem: "A patient presents with a combination of muscle atrophy, fasciculations, and weakness (lower motor neuron signs) ALONG WITH hyperreflexia and spasticity (upper motor neuron signs), with no sensory loss. This presentation is MOST consistent with:",
    options: [
      "Multiple sclerosis",
      "Guillain-Barré syndrome",
      "Amyotrophic lateral sclerosis (ALS)",
      "Peripheral neuropathy"
    ],
    correctIndex: 2,
    rationale: "ALS is a progressive motor neuron disease that uniquely presents with a mix of both upper motor neuron signs (hyperreflexia, spasticity, Babinski) and lower motor neuron signs (atrophy, fasciculations, weakness) in the SAME patient, without sensory involvement, because it selectively affects motor neurons in the brain and spinal cord while sparing sensory pathways.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed.; Umphred's Neurological Rehabilitation, 7th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Spinal Cord Injury",
    stem: "A patient with a complete spinal cord injury above the level of the sacral micturition center develops a bladder that empties reflexively in response to stretch, without voluntary control. This is BEST described as a:",
    options: [
      "Areflexic (flaccid) bladder",
      "Reflexic (spastic/upper motor neuron) bladder",
      "Normal, voluntary bladder pattern",
      "Overflow incontinence from an atonic detrusor"
    ],
    correctIndex: 1,
    rationale: "Lesions above the sacral micturition center (S2-S4) typically result in a reflexic (upper motor neuron/spastic) bladder, in which the bladder empties involuntarily via intact reflex arcs once a stretch threshold is reached, often incompletely and without voluntary control. In contrast, lesions at or below the sacral micturition center (including the cauda equina) produce an areflexic (flaccid, lower motor neuron) bladder.",
    reference: "Umphred's Neurological Rehabilitation, 7th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Stroke / CVA",
    stem: "A patient recovering from a posterior cerebral artery (PCA) stroke demonstrates a loss of vision in the same half of the visual field in both eyes. The therapist should expect this patient to benefit MOST from which compensatory strategy during functional mobility training?",
    options: [
      "Avoiding all environments with visual complexity",
      "Scanning strategies that teach the patient to actively turn the head toward the affected visual field",
      "Relying solely on peripheral vision in the intact field without any compensatory training",
      "Patching the unaffected eye permanently"
    ],
    correctIndex: 1,
    rationale: "This describes homonymous hemianopsia, a common finding after PCA stroke due to damage to the visual cortex or optic radiations. Because the deficit is central (both eyes affected in the same field), patching one eye does not help. The evidence-based compensatory approach is to train the patient to use head-turning/visual scanning strategies toward the affected side to compensate for the visual field loss during functional tasks.",
    reference: "Umphred's Neurological Rehabilitation, 7th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Peripheral Neuropathy",
    stem: "A patient with longstanding, poorly controlled type 2 diabetes reports progressive numbness and tingling that began in the toes and has gradually ascended to the mid-calf, with similar but milder symptoms now emerging in the fingertips. This sensory distribution pattern is BEST described as:",
    options: [
      "A single peripheral nerve (mononeuropathy) distribution",
      "A dermatomal (nerve root) distribution",
      "A symmetric, length-dependent \"stocking-glove\" distribution",
      "A pure upper motor neuron sensory pattern"
    ],
    correctIndex: 2,
    rationale: "Diabetic peripheral neuropathy classically produces a symmetric, distal, length-dependent sensory loss — the longest nerve fibers (to the feet) are affected first, giving a \"stocking\" pattern, with hand (\"glove\") involvement appearing later as the neuropathy progresses. This distinguishes it from a focal mononeuropathy or a dermatomal nerve root pattern.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Neuromuscular",
    subtopic: "Cerebellar Dysfunction",
    stem: "During finger-to-nose testing, a patient's finger overshoots the target and the tremor worsens as the finger approaches the therapist's finger. This finding, along with a wide-based, unsteady gait, is MOST consistent with dysfunction of the:",
    options: [
      "Basal ganglia",
      "Cerebellum",
      "Corticospinal tract",
      "Dorsal columns"
    ],
    correctIndex: 1,
    rationale: "Dysmetria (overshooting/undershooting a target) and an intention tremor that worsens as the limb approaches its target are classic signs of cerebellar dysfunction, along with ataxic, wide-based gait. This contrasts with the resting tremor of basal ganglia (Parkinson's) disease, which improves with voluntary movement, and with the sensory ataxia of dorsal column lesions.",
    reference: "Umphred's Neurological Rehabilitation, 7th ed."
  }  ,

  // ---------------------------------------------------------
  // NEW: 15 additional Cardiopulmonary questions
  // (Cardiac rehab phases, post-CABG precautions, vital sign
  //  responses, heart failure, pulmonary hygiene/positioning,
  //  pacemakers, PAD, pulmonary function)
  // ---------------------------------------------------------
  {
    domain: "Cardiopulmonary",
    subtopic: "Cardiac Rehabilitation Phases",
    stem: "A patient is 2 days post-myocardial infarction, currently in the hospital, performing bed mobility, dangling at the edge of the bed, and short-distance ambulation in the room under continuous ECG monitoring. This patient is in which phase of cardiac rehabilitation?",
    options: [
      "Phase I — Inpatient/acute",
      "Phase II — Outpatient, monitored",
      "Phase III — Outpatient, supervised/unmonitored",
      "Phase IV — Independent maintenance"
    ],
    correctIndex: 0,
    rationale: "Phase I cardiac rehabilitation occurs in the inpatient/acute setting, typically beginning within 24–48 hours post-event, and focuses on low-intensity mobilization (bed mobility, dangling, short-distance ambulation) with continuous monitoring, rather than conditioning. Phase II shifts to supervised outpatient exercise with telemetry monitoring after discharge.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Post-Operative Precautions",
    stem: "A patient is 3 weeks post-CABG via median sternotomy and is still within the sternal precaution period. Which activity should the therapist instruct the patient to AVOID?",
    options: [
      "Walking on a level surface at a comfortable pace",
      "Performing unilateral, light functional reaching below shoulder height",
      "Pushing up from a chair's armrests using both arms to stand",
      "Deep breathing exercises with incentive spirometry"
    ],
    correctIndex: 2,
    rationale: "Sternal precautions restrict pushing, pulling, and lifting through the upper extremities (generally 5–10 lbs or less) to protect the healing sternotomy, so pushing up from armrests with both arms should be avoided. Walking, light reaching below shoulder height, and incentive spirometry are all appropriate and encouraged during this period.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Vital Sign Responses",
    stem: "During a treadmill test, a patient's systolic blood pressure drops from 134 mmHg to 118 mmHg as treadmill speed and incline increase. The PHYSICAL THERAPIST'S MOST appropriate action is to:",
    options: [
      "Continue the test since this is a normal response to increasing workload",
      "Terminate the test, as a drop in systolic BP with increasing workload is an abnormal response",
      "Decrease the workload slightly and continue monitoring without further action",
      "Have the patient perform a Valsalva maneuver to normalize blood pressure"
    ],
    correctIndex: 1,
    rationale: "Normally, systolic blood pressure rises with increasing workload. A drop in systolic BP of 10 mmHg or more with increasing exercise intensity is an abnormal response and a standard indication to terminate an exercise test, as it may indicate left ventricular dysfunction or significant cardiac compromise.",
    reference: "ACSM's Guidelines for Exercise Testing and Prescription, 11th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Heart Failure",
    stem: "A patient with chronic heart failure presents with jugular venous distension, hepatomegaly, and significant bilateral lower extremity edema, but denies shortness of breath or orthopnea. This presentation is MOST consistent with:",
    options: [
      "Left-sided heart failure",
      "Right-sided heart failure",
      "Acute pulmonary embolism",
      "Cardiac tamponade"
    ],
    correctIndex: 1,
    rationale: "Right-sided heart failure leads to systemic venous congestion, producing jugular venous distension, hepatomegaly, ascites, and peripheral/dependent edema. Left-sided heart failure, by contrast, causes pulmonary congestion with dyspnea, orthopnea, paroxysmal nocturnal dyspnea, and crackles, which are notably absent in this presentation.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Pulmonary Hygiene & Positioning",
    stem: "A patient has a diagnosis of pneumonia isolated to the posterior basal segments of the bilateral lower lobes. Which position is MOST appropriate for postural drainage of this region?",
    options: [
      "Sitting upright, leaning slightly backward",
      "Prone, head down (Trendelenburg), with a pillow under the hips",
      "Supine, rotated one-quarter turn to the right, head down",
      "Side-lying with the head of the bed elevated"
    ],
    correctIndex: 1,
    rationale: "Postural drainage of the posterior basal segments of the lower lobes requires a prone, head-down (Trendelenburg) position with a pillow placed under the hips, using gravity to mobilize secretions from these posterior segments toward the central airways.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Pacemakers & ICDs",
    stem: "A patient with a newly implanted permanent pacemaker is beginning outpatient physical therapy. Which instruction regarding upper extremity activity is MOST appropriate during the initial 4–6 week healing period?",
    options: [
      "Avoid overhead reaching and excessive shoulder motion on the side of implantation to prevent lead dislodgement",
      "Begin aggressive resistance training of the ipsilateral shoulder immediately to prevent adhesive capsulitis",
      "There are no upper extremity restrictions with a pacemaker at any time",
      "Only the contralateral arm needs any activity restriction"
    ],
    correctIndex: 0,
    rationale: "During the initial healing period after pacemaker or ICD implantation (typically 4–6 weeks), patients should avoid excessive overhead reaching, abduction, and resistance activity on the ipsilateral side to prevent lead dislodgement or migration. Gentle, submaximal range of motion is generally permitted, but aggressive strengthening should be deferred until cleared by cardiology.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Peripheral Arterial Disease",
    stem: "A patient with peripheral arterial disease (PAD) reports reproducible calf pain after walking a consistent distance that resolves with rest. This symptom is BEST described as:",
    options: [
      "Venous claudication",
      "Intermittent claudication",
      "Neurogenic claudication",
      "Rest pain"
    ],
    correctIndex: 1,
    rationale: "Intermittent claudication is the classic symptom of PAD — reproducible muscle ischemic pain (often calf pain) that occurs with a consistent walking distance/workload and resolves promptly with rest, due to inadequate arterial blood supply during increased demand. Rest pain indicates more severe, critical limb ischemia; neurogenic claudication is related to lumbar spinal stenosis and typically worsens with extension/relieved by flexion rather than simply by rest.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Peripheral Arterial Disease",
    stem: "A patient with suspected peripheral arterial disease undergoes ankle-brachial index (ABI) testing. An ABI value of 0.5 is MOST consistent with:",
    options: [
      "Normal arterial circulation",
      "Mild peripheral arterial disease",
      "Moderate to severe peripheral arterial disease",
      "Venous insufficiency rather than arterial disease"
    ],
    correctIndex: 2,
    rationale: "A normal ABI is generally 1.0–1.4. Values between 0.9–0.6 suggest mild disease (often correlating with claudication), while values between roughly 0.5 and 0.4 indicate moderate to severe disease, and values below 0.4 suggest severe/critical ischemia. An ABI of 0.5 falls into the moderate-to-severe disease range and should prompt caution with aggressive exercise and vascular referral.",
    reference: "ACSM's Guidelines for Exercise Testing and Prescription, 11th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Pulmonary Function",
    stem: "Pulmonary function testing on a patient reveals a reduced FEV1/FVC ratio with a normal or increased total lung capacity. This pattern is MOST consistent with:",
    options: [
      "A restrictive pulmonary disorder (e.g., pulmonary fibrosis)",
      "An obstructive pulmonary disorder (e.g., COPD, asthma)",
      "A purely cardiac disorder with no pulmonary involvement",
      "Normal pulmonary function"
    ],
    correctIndex: 1,
    rationale: "Obstructive pulmonary disorders (such as COPD and asthma) are characterized by a reduced FEV1/FVC ratio due to airflow limitation, typically with normal or increased total lung capacity from air trapping. Restrictive disorders, by contrast, show a reduced total lung capacity and FVC with a normal or even increased FEV1/FVC ratio, since both volumes are reduced proportionally.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Exercise Response & Monitoring",
    stem: "A patient reports new-onset substernal chest pressure radiating to the left jaw during a treadmill walking session. The PHYSICAL THERAPIST'S priority action is to:",
    options: [
      "Continue the session at a reduced incline and monitor symptoms",
      "Stop the activity immediately, have the patient rest, and notify medical staff/activate emergency response as indicated",
      "Have the patient perform deep breathing exercises to relieve the pressure",
      "Administer the patient's prescribed nitroglycerin without further assessment"
    ],
    correctIndex: 1,
    rationale: "New-onset chest pressure radiating to the jaw during exertion is a classic anginal-equivalent symptom suggesting possible myocardial ischemia. The therapist should stop the activity immediately, have the patient rest, assess vital signs, and notify medical staff or activate the emergency response system as appropriate — administering medication is outside the PT's scope without direct medical involvement/protocol.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Cardiac Rehabilitation Phases",
    stem: "A patient has completed a 12-week supervised, ECG-telemetry-monitored outpatient cardiac rehabilitation program and is transitioning to a community-based fitness program with intermittent, non-continuous supervision. This patient is entering which phase of cardiac rehabilitation?",
    options: [
      "Phase I",
      "Phase II",
      "Phase III",
      "Phase IV"
    ],
    correctIndex: 2,
    rationale: "Phase III cardiac rehabilitation follows completion of the monitored Phase II program and involves community or gym-based exercise with intermittent (not continuous ECG) supervision, emphasizing the transition toward independent, lifelong exercise habits. Phase IV represents fully independent maintenance without supervision.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Positioning & Ventilation",
    stem: "A patient with significant unilateral left lung disease (e.g., left lower lobe pneumonia) is being positioned to optimize oxygenation. Which position is generally MOST appropriate?",
    options: [
      "Left side-lying (affected lung dependent)",
      "Right side-lying (unaffected lung dependent, \"good lung down\")",
      "Supine with legs elevated",
      "Prone with no rotation"
    ],
    correctIndex: 1,
    rationale: "In unilateral lung disease, positioning the unaffected (\"good\") lung in the dependent position — here, right side-lying — generally optimizes ventilation-perfusion matching and oxygenation, because the healthy, better-ventilated lung receives greater perfusion in the dependent position. Placing the affected lung dependent can worsen V/Q mismatch and oxygenation.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Post-Operative Precautions",
    stem: "A patient who is post-sternotomy needs to cough to clear secretions but is unable to tolerate the intrathoracic pressure changes of a typical cough. Which technique is MOST appropriate to teach this patient?",
    options: [
      "A single, maximal forced cough with breath-holding",
      "Huff coughing — an open-glottis forced exhalation",
      "Avoiding any airway clearance technique until sternal precautions are lifted",
      "Holding the breath for 30 seconds before attempting to cough"
    ],
    correctIndex: 1,
    rationale: "Huff coughing uses an open-glottis forced exhalation technique that generates airflow to mobilize secretions while minimizing the intrathoracic pressure spikes associated with a traditional closed-glottis cough, making it well-suited for patients who are post-sternotomy or otherwise unable to tolerate standard coughing.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Exercise Response & Monitoring",
    stem: "A patient with COPD has a baseline resting SpO2 of 90% on room air per their established parameters. During ambulation, SpO2 drops to 86% and the patient reports increased work of breathing but remains alert and hemodynamically stable. The MOST appropriate therapist action is to:",
    options: [
      "Continue the activity since the patient remains alert and stable",
      "Stop the activity, allow rest, apply/adjust supplemental oxygen per existing orders, and reassess before resuming",
      "Immediately activate emergency medical services",
      "Disregard the SpO2 reading since COPD patients often have low baseline saturations"
    ],
    correctIndex: 1,
    rationale: "A further drop in SpO2 below established parameters (here, from a baseline of 90% down to 86%) accompanied by increased symptoms warrants stopping the activity, allowing rest, and adjusting supplemental oxygen per existing medical orders/protocol, followed by reassessment before resuming. This does not yet require emergency activation but should not be ignored simply because the patient has COPD.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Cardiopulmonary",
    subtopic: "Heart Failure",
    stem: "A home health physical therapist is monitoring a patient with chronic heart failure for signs of decompensation between visits. Which finding should prompt the therapist to contact the physician BEFORE the next scheduled treatment session?",
    options: [
      "A stable weight with no change from the prior visit",
      "A weight gain of 4 pounds since yesterday with new difficulty breathing while lying flat",
      "Mild fatigue after a longer-than-usual walk the previous day",
      "A resting heart rate within 5 bpm of the patient's established baseline"
    ],
    correctIndex: 1,
    rationale: "A rapid weight gain (commonly defined as ≥ 2–3 lbs in one day or ≥ 5 lbs in a week) combined with new orthopnea is a hallmark sign of acute heart failure decompensation from fluid retention and warrants prompt physician notification rather than waiting for the next scheduled visit. The other findings described are within normal, non-concerning limits.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  }  ,

  // ---------------------------------------------------------
  // NEW: 15 additional "Other Systems" questions
  // (Integumentary, Lymphatic, GI, GU, Metabolic/Endocrine,
  //  Multisystem Diagnoses, System Interactions)
  // ---------------------------------------------------------
  {
    domain: "Other Systems",
    subtopic: "Integumentary",
    stem: "A wound with exposed bone and muscle is classified as which pressure injury stage?",
    options: [
      "Stage 2",
      "Stage 3",
      "Stage 4",
      "Deep tissue injury"
    ],
    correctIndex: 2,
    rationale: "Stage 4 pressure injuries involve full-thickness tissue loss with exposed bone, tendon, or muscle. Stage 3 exposes subcutaneous fat but not these deeper structures.",
    reference: "NPIAP Pressure Injury Staging System"
  },
  {
    domain: "Other Systems",
    subtopic: "Integumentary",
    stem: "A burn with a white, leathery appearance and absent pain sensation at the site is MOST consistent with which depth?",
    options: [
      "Superficial (1st degree)",
      "Superficial partial-thickness",
      "Deep partial-thickness",
      "Full-thickness (3rd degree)"
    ],
    correctIndex: 3,
    rationale: "Full-thickness burns destroy nerve endings, producing a painless, white/leathery/charred appearance, and require grafting since they cannot re-epithelialize on their own.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Integumentary",
    stem: "A punched-out ulcer on the plantar surface of the foot with callused edges and no reported pain is MOST likely a:",
    options: [
      "Venous ulcer",
      "Arterial ulcer",
      "Diabetic/neuropathic ulcer",
      "Pressure injury"
    ],
    correctIndex: 2,
    rationale: "Diabetic/neuropathic ulcers classically occur on plantar weight-bearing surfaces, have punched-out, callused edges, and are painless due to peripheral neuropathy.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Lymphatic",
    stem: "Pitting edema that fully resolves with limb elevation is characteristic of which lymphedema stage?",
    options: [
      "Stage 0",
      "Stage I",
      "Stage II",
      "Stage III"
    ],
    correctIndex: 1,
    rationale: "Stage I lymphedema presents as pitting edema that reduces with elevation and is considered reversible, distinguishing it from Stage II, which is non-pitting and does not resolve with elevation alone.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Lymphatic",
    stem: "Which of the following is a core component of Complete Decongestive Therapy (CDT)?",
    options: [
      "Aggressive resistive strengthening of the affected limb",
      "Manual lymphatic drainage",
      "Prolonged limb immobilization",
      "Heat application to the affected limb"
    ],
    correctIndex: 1,
    rationale: "Complete Decongestive Therapy includes manual lymphatic drainage, compression bandaging/garments, therapeutic exercise, and skin/nail care — not immobilization or heat, which can worsen lymphedema.",
    reference: "Hillegass, Essentials of Cardiopulmonary Physical Therapy, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Gastrointestinal",
    stem: "A patient with GERD should AVOID which positioning shortly after meals?",
    options: [
      "Sitting upright",
      "High Fowler's position",
      "Head-down (Trendelenburg) positioning",
      "Side-lying with the head of bed elevated"
    ],
    correctIndex: 2,
    rationale: "Head-down (Trendelenburg) positioning shortly after meals can worsen reflux symptoms in patients with GERD and should be avoided; upright positioning is preferred.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Gastrointestinal",
    stem: "Left lower quadrant abdominal pain with fever is MOST suggestive of which condition?",
    options: [
      "Diverticulitis",
      "GERD",
      "Peptic ulcer disease",
      "Irritable bowel syndrome"
    ],
    correctIndex: 0,
    rationale: "Diverticulitis classically presents with left lower quadrant pain and fever, which can be mistaken for musculoskeletal low back pain and requires medical referral when systemic signs are present.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Genitourinary",
    stem: "Urinary leakage that occurs with coughing or sneezing, without a preceding urge, is MOST consistent with:",
    options: [
      "Urge incontinence",
      "Stress urinary incontinence",
      "Overflow incontinence",
      "Functional incontinence"
    ],
    correctIndex: 1,
    rationale: "Stress urinary incontinence involves leakage during activities that increase intra-abdominal pressure (coughing, sneezing, exertion) without a preceding urge, and responds well to pelvic floor muscle training.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Genitourinary",
    stem: "Sudden-onset confusion in an older adult with no prior cognitive decline should prompt screening for which common cause?",
    options: [
      "Urinary tract infection",
      "Osteoarthritis flare",
      "Peripheral neuropathy",
      "Tension headache"
    ],
    correctIndex: 0,
    rationale: "In older adults, urinary tract infections frequently present atypically as acute confusion or functional decline rather than classic dysuria/urgency, making UTI an important differential for sudden confusion.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Metabolic/Endocrine",
    stem: "Rapid onset of shakiness, sweating, and confusion during an exercise session in a patient with diabetes is MOST consistent with:",
    options: [
      "Hyperglycemia",
      "Hypoglycemia",
      "Diabetic ketoacidosis",
      "Peripheral neuropathy"
    ],
    correctIndex: 1,
    rationale: "Hypoglycemia has a rapid onset with shakiness, sweating, confusion, and tachycardia, and should be treated promptly with fast-acting sugar, in contrast to the more gradual onset of hyperglycemia.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Metabolic/Endocrine",
    stem: "Which combination of findings is MOST consistent with hyperthyroidism?",
    options: [
      "Weight gain, cold intolerance, slowed reflexes",
      "Weight loss, heat intolerance, tachycardia",
      "Fatigue, muscle cramping, bradycardia",
      "Hypotension, bradycardia, weight gain"
    ],
    correctIndex: 1,
    rationale: "Hyperthyroidism classically presents with weight loss, heat intolerance, tachycardia, tremor, and anxiety — the opposite pattern of hypothyroidism, which causes weight gain, cold intolerance, and slowed reflexes.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Metabolic/Endocrine",
    stem: "Which exercise should be AVOIDED in a patient with osteoporosis due to vertebral fracture risk?",
    options: [
      "Weight-bearing walking",
      "Resistance training within pain-free range",
      "Loaded spinal flexion (e.g., sit-ups, toe-touches)",
      "Postural extension exercises"
    ],
    correctIndex: 2,
    rationale: "Loaded or high-velocity spinal flexion (such as sit-ups or toe-touches) increases the risk of vertebral compression fracture in patients with osteoporosis and should be avoided in favor of weight-bearing and extension-biased exercise.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Multisystem Diagnoses",
    stem: "Widespread chronic pain with multiple tender points and fatigue, without evidence of systemic inflammation, is MOST consistent with:",
    options: [
      "Rheumatoid arthritis",
      "Fibromyalgia",
      "Systemic lupus erythematosus",
      "Scleroderma"
    ],
    correctIndex: 1,
    rationale: "Fibromyalgia presents with widespread chronic musculoskeletal pain, multiple tender points, fatigue, and sleep disturbance, without the systemic inflammatory markers or organ involvement seen in conditions like lupus or RA.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "Multisystem Diagnoses",
    stem: "A malar (butterfly) rash with photosensitivity and joint pain is a hallmark presentation of:",
    options: [
      "Rheumatoid arthritis",
      "Fibromyalgia",
      "Systemic lupus erythematosus",
      "Chronic fatigue syndrome"
    ],
    correctIndex: 2,
    rationale: "A malar rash with photosensitivity and joint pain is a classic presentation of systemic lupus erythematosus, which can also involve renal, cardiac, and pulmonary systems.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Other Systems",
    subtopic: "System Interactions",
    stem: "Which cross-system relationship explains why patients with diabetes have an increased risk of foot ulceration?",
    options: [
      "Hyperthyroidism causing increased skin fragility",
      "Peripheral neuropathy reducing protective sensation combined with microvascular disease impairing healing",
      "Renal osteodystrophy increasing fracture risk",
      "Lymphatic obstruction causing chronic swelling"
    ],
    correctIndex: 1,
    rationale: "In diabetes, peripheral neuropathy reduces protective sensation (increasing unnoticed trauma) while microvascular disease impairs circulation and wound healing — together raising the risk of foot ulceration.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  }  ,

  // ---------------------------------------------------------
  // NEW: 15 additional "Non-Systems" questions
  // (Pharmacology, Equipment/Devices/Modalities, Legal & Ethics,
  //  Safety & Emergency Procedures, Infection Control,
  //  Professional Responsibilities)
  // ---------------------------------------------------------
  {
    domain: "Non-Systems",
    subtopic: "Pharmacology",
    stem: "A patient on long-term corticosteroid therapy reports sudden sharp pain at the Achilles tendon during a jumping activity. This is MOST concerning for:",
    options: [
      "Normal post-exercise soreness",
      "Tendon rupture",
      "Delayed-onset muscle soreness",
      "Peripheral neuropathy"
    ],
    correctIndex: 1,
    rationale: "Long-term corticosteroid use weakens tendon tissue and increases the risk of spontaneous tendon rupture; sudden sharp pain during loading warrants immediate medical referral rather than continued activity.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Non-Systems",
    subtopic: "Pharmacology",
    stem: "A patient on a fluoroquinolone antibiotic reports new tendon pain. The therapist should:",
    options: [
      "Continue the planned strengthening program as usual",
      "Apply heat and continue stretching",
      "Recognize an increased tendon rupture risk and modify/refer accordingly",
      "Ignore it since antibiotics do not affect connective tissue"
    ],
    correctIndex: 2,
    rationale: "Fluoroquinolone antibiotics are associated with an increased risk of tendon rupture, especially of the Achilles tendon. New tendon pain in a patient on this drug class should prompt activity modification and appropriate referral.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Non-Systems",
    subtopic: "Pharmacology",
    stem: "Which medication class is MOST associated with orthostatic hypotension and increased fall risk in older adults?",
    options: [
      "NSAIDs",
      "Diuretics",
      "Oral hypoglycemics",
      "Antibiotics"
    ],
    correctIndex: 1,
    rationale: "Diuretics can cause volume depletion and electrolyte shifts leading to orthostatic hypotension, increasing fall risk — therapists should monitor blood pressure with position changes in patients taking these medications.",
    reference: "Goodman & Fuller, Pathology for the Physical Therapist, 4th ed."
  },
  {
    domain: "Non-Systems",
    subtopic: "Equipment/Devices/Modalities",
    stem: "Which gait device is MOST appropriate for a patient with Parkinson's disease who has difficulty lifting a standard walker?",
    options: [
      "Standard walker",
      "Front-wheeled walker",
      "Axillary crutches",
      "Standard cane"
    ],
    correctIndex: 1,
    rationale: "A front-wheeled walker allows a more continuous, functional gait pattern without requiring the patient to fully lift the device, which benefits patients with Parkinson's disease who have difficulty initiating the lift-and-place pattern of a standard walker.",
    reference: "O'Sullivan & Schmitz, Physical Rehabilitation, 7th ed."
  },
  {
    domain: "Non-Systems",
    subtopic: "Equipment/Devices/Modalities",
    stem: "Ultrasound is contraindicated over which of the following?",
    options: [
      "Lumbar paraspinal muscles",
      "A site of known malignancy",
      "Distal hamstring tendon",
      "Quadriceps muscle belly"
    ],
    correctIndex: 1,
    rationale: "Ultrasound is contraindicated over a known or suspected malignancy due to the risk of promoting tumor growth/spread via increased blood flow and cellular activity.",
    reference: "Cameron, Physical Agents in Rehabilitation, 5th ed."
  },
  {
    domain: "Non-Systems",
    subtopic: "Equipment/Devices/Modalities",
    stem: "When fitting a standard wheelchair, how much clearance should exist between the popliteal fossa and the front edge of the seat?",
    options: [
      "No clearance; the seat should touch the popliteal fossa",
      "1 inch",
      "2 inches",
      "4 inches"
    ],
    correctIndex: 2,
    rationale: "Proper wheelchair seat depth allows approximately 2 inches of clearance between the popliteal fossa and the front edge of the seat to avoid posterior thigh pressure while maintaining adequate thigh support.",
    reference: "O'Sullivan & Schmitz, Physical Rehabilitation, 7th ed."
  },
  {
    domain: "Non-Systems",
    subtopic: "Legal & Ethical Standards",
    stem: "A patient mid-session states they no longer wish to continue treatment. The therapist should:",
    options: [
      "Continue to complete the planned session since it was already scheduled",
      "Immediately honor the patient's right to refuse treatment",
      "Convince the patient to continue using persuasive arguments",
      "Contact the physician before stopping"
    ],
    correctIndex: 1,
    rationale: "Patients retain the right to refuse treatment at any point, even mid-session, as an expression of patient autonomy. This must be honored immediately regardless of the existing plan of care.",
    reference: "APTA Code of Ethics for the Physical Therapist"
  },
  {
    domain: "Non-Systems",
    subtopic: "Legal & Ethical Standards",
    stem: "The ethical principle of 'do no harm' is best described as:",
    options: [
      "Autonomy",
      "Beneficence",
      "Nonmaleficence",
      "Justice"
    ],
    correctIndex: 2,
    rationale: "Nonmaleficence refers to the obligation to avoid causing harm to the patient, distinct from beneficence, which is the obligation to actively act in the patient's best interest.",
    reference: "APTA Code of Ethics for the Physical Therapist"
  },
  {
    domain: "Non-Systems",
    subtopic: "Legal & Ethical Standards",
    stem: "A therapist suspects elder abuse but lacks definitive proof. What is the appropriate action?",
    options: [
      "Wait for definitive proof before reporting",
      "Report based on reasonable suspicion, per mandatory reporting laws",
      "Discuss concerns only with family members",
      "Document only, with no further action"
    ],
    correctIndex: 1,
    rationale: "Mandated reporters are required to report reasonable suspicion of abuse or neglect — definitive proof is not required to trigger the legal duty to report, and this obligation generally supersedes standard confidentiality rules.",
    reference: "APTA Code of Ethics for the Physical Therapist"
  },
  {
    domain: "Non-Systems",
    subtopic: "Safety & Emergency Procedures",
    stem: "During adult CPR, the recommended chest compression rate is:",
    options: [
      "60–80 compressions/minute",
      "80–100 compressions/minute",
      "100–120 compressions/minute",
      "120–140 compressions/minute"
    ],
    correctIndex: 2,
    rationale: "Current BLS guidelines recommend a chest compression rate of 100–120 compressions per minute with a depth of approximately 2 inches for adults.",
    reference: "American Heart Association, BLS Guidelines"
  },
  {
    domain: "Non-Systems",
    subtopic: "Safety & Emergency Procedures",
    stem: "A Timed Up and Go (TUG) score greater than 13.5 seconds is associated with:",
    options: [
      "Decreased fall risk",
      "Increased fall risk",
      "Normal functional mobility",
      "No clinical significance"
    ],
    correctIndex: 1,
    rationale: "A TUG score greater than 13.5 seconds is associated with increased fall risk and should prompt further balance assessment and fall-prevention intervention.",
    reference: "O'Sullivan & Schmitz, Physical Rehabilitation, 7th ed."
  },
  {
    domain: "Non-Systems",
    subtopic: "Safety & Emergency Procedures",
    stem: "When guarding a patient during ambulation with a standard assistive device, the therapist should typically position themselves:",
    options: [
      "In front of the patient at all times",
      "Behind and slightly to the side of the patient",
      "On the uninvolved side only, regardless of task",
      "At least 6 feet away to allow independence"
    ],
    correctIndex: 1,
    rationale: "Standard guarding technique during level ambulation places the therapist behind and slightly to the side (typically the involved side) of the patient to allow quick intervention if balance is lost.",
    reference: "O'Sullivan & Schmitz, Physical Rehabilitation, 7th ed."
  },
  {
    domain: "Non-Systems",
    subtopic: "Infection Control",
    stem: "Alcohol-based hand sanitizer is NOT effective against which organism?",
    options: [
      "MRSA",
      "Influenza virus",
      "Clostridioides difficile (C. diff)",
      "Common cold rhinovirus"
    ],
    correctIndex: 2,
    rationale: "Alcohol-based hand sanitizers do not kill C. diff spores. Soap and water with mechanical friction is required for effective hand hygiene after contact with a patient who has known or suspected C. diff.",
    reference: "CDC Hand Hygiene Guidelines"
  },
  {
    domain: "Non-Systems",
    subtopic: "Infection Control",
    stem: "Which precaution type requires only a surgical mask (not an N95 respirator)?",
    options: [
      "Airborne precautions",
      "Droplet precautions",
      "Contact precautions",
      "Standard precautions for all patients"
    ],
    correctIndex: 1,
    rationale: "Droplet precautions require a surgical mask for protection against large respiratory droplets (e.g., influenza, pertussis), whereas airborne precautions require an N95 respirator and negative-pressure room for smaller airborne particles.",
    reference: "CDC Transmission-Based Precautions Guidelines"
  },
  {
    domain: "Non-Systems",
    subtopic: "Professional Responsibilities",
    stem: "Which of the following responsibilities CANNOT be delegated to a physical therapist assistant (PTA)?",
    options: [
      "Performing a selected therapeutic exercise intervention",
      "Applying a previously established modality protocol",
      "Conducting the initial examination and evaluation",
      "Documenting a treatment session under PT supervision"
    ],
    correctIndex: 2,
    rationale: "The initial examination, evaluation, diagnosis, prognosis, and plan of care are core PT responsibilities that cannot be delegated to a PTA. PTAs may carry out selected interventions established by the supervising PT.",
    reference: "APTA Standards of Practice for Physical Therapy"
  }
];
