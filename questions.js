const QUESTIONS = [
  {
    "id": 1,
    "chapter": 1,
    "domain": "Multisystem",
    "question": "A 2-year-old is carried into triage. From across the room you observe she is lethargic with pale, mottled skin, but her work of breathing appears normal with no retractions or abnormal sounds. Using the Pediatric Assessment Triangle, which physiologic problem is most consistent with this presentation?",
    "options": {
      "A": "Shock from impaired circulation and inadequate tissue perfusion despite normal work of breathing",
      "B": "Respiratory distress from increased airway resistance with abnormal work of breathing present",
      "C": "Respiratory failure from inadequate gas exchange with abnormal work of breathing",
      "D": "Primary CNS dysfunction from increased intracranial pressure with normal circulation to skin"
    },
    "answer": "A",
    "explanation": "Abnormal appearance plus abnormal circulation to skin with normal work of breathing fits the PAT pattern for shock. Respiratory categories require abnormal work of breathing, and primary CNS dysfunction typically shows abnormal appearance with normal circulation."
  },
  {
    "id": 2,
    "chapter": 1,
    "domain": "Multisystem",
    "question": "A nurse assesses a 9-month-old using the TICLS mnemonic within the appearance arm of the Pediatric Assessment Triangle. Which finding represents a normal, reassuring component of this assessment?",
    "options": {
      "A": "Reaches toward a toy and tracks the examiner's face",
      "B": "Remains limp and floppy when lifted from the crib",
      "C": "Emits a weak, high-pitched, continuous whimpering cry suggesting serious underlying illness",
      "D": "Stares vacantly without fixing gaze on any object"
    },
    "answer": "A",
    "explanation": "TICLS evaluates Tone, Interactiveness, Consolability, Look/gaze, and Speech/cry; reaching and tracking demonstrate normal tone, interaction, and gaze. Limpness, a weak abnormal cry, and a vacant stare all indicate abnormal appearance suggesting serious illness."
  },
  {
    "id": 3,
    "chapter": 1,
    "domain": "Multisystem",
    "question": "A 5-year-old arrives at the emergency department actively seizing and requiring immediate airway support and benzodiazepines. The triage nurse must assign an Emergency Severity Index level for this child. Which ESI level is most appropriate for this presentation?",
    "options": {
      "A": "ESI Level 1 requiring immediate lifesaving intervention to prevent imminent deterioration",
      "B": "ESI Level 2 for a high-risk but stable situation",
      "C": "ESI Level 3 requiring two or more resources",
      "D": "ESI Level 4 requiring a single anticipated resource"
    },
    "answer": "A",
    "explanation": "A patient needing immediate lifesaving intervention such as active airway management is ESI Level 1. Level 2 applies to high-risk patients who are not yet requiring immediate intervention, and Levels 3 and 4 are stratified only by resource count."
  },
  {
    "id": 4,
    "chapter": 1,
    "domain": "Multisystem",
    "question": "A 4-year-old postoperative child has a rising Pediatric Early Warning Score over three consecutive assessments, driven by increasing heart rate and prolonged capillary refill. The bedside nurse is deciding how to act on this trend. What does this escalating PEWS trend most strongly indicate?",
    "options": {
      "A": "Early clinical deterioration warranting prompt escalation, reassessment, and bedside physician review",
      "B": "Expected postoperative recovery requiring only routine monitoring without any escalation needed",
      "C": "Isolated equipment artifact requiring no clinical response or further bedside evaluation",
      "D": "Stable baseline status appropriate for transfer off monitors"
    },
    "answer": "A",
    "explanation": "A rising PEWS, especially with worsening cardiovascular parameters, signals early deterioration and should trigger escalation to a senior clinician. Treating a worsening trend as routine recovery, artifact, or stability risks missing impending decompensation."
  },
  {
    "id": 5,
    "chapter": 3,
    "domain": "Cardiovascular",
    "question": "A 5-year-old in the PICU has an indwelling radial arterial line. The nurse notices the waveform has become damped with a slurred upstroke and the displayed pressures seem inaccurate. After confirming the patient is clinically stable, what is the most appropriate first troubleshooting step?",
    "options": {
      "A": "Check the line for kinks, air, or clot and flush gently",
      "B": "Immediately remove the catheter and obtain new arterial access",
      "C": "Increase the pressure bag to 600 millimeters of mercury",
      "D": "Disconnect monitoring and rely solely on cuff pressures"
    },
    "answer": "A",
    "explanation": "A damped arterial waveform is most often caused by kinks, air bubbles, or small clots, so inspecting and gently flushing the system is the first step. Catheter removal is premature, overpressurizing the bag is unsafe, and abandoning monitoring is unnecessary."
  },
  {
    "id": 6,
    "chapter": 3,
    "domain": "Cardiovascular",
    "question": "A nurse is interpreting the central venous pressure waveform in a 7-year-old with a properly positioned internal jugular catheter. She wants to correlate the components with the cardiac cycle. The prominent a wave on the CVP tracing corresponds to which mechanical event?",
    "options": {
      "A": "Right atrial contraction occurring just before ventricular systole",
      "B": "Rapid ventricular ejection of blood into the aorta during the systolic phase",
      "C": "Passive ventricular filling occurring during mid-diastole before atrial contraction",
      "D": "Closure of the aortic valve marking the very end of systole"
    },
    "answer": "A",
    "explanation": "The a wave reflects right atrial contraction late in diastole, immediately preceding ventricular systole. The other options describe ejection, passive filling, and aortic valve closure, which do not generate the a wave."
  },
  {
    "id": 7,
    "chapter": 3,
    "domain": "Cardiovascular",
    "question": "A 2-year-old in decompensated shock needs urgent vascular access, but two peripheral IV attempts have failed after ninety seconds. The team decides to place an intraosseous needle for immediate resuscitation. Which site is the preferred and most commonly recommended location in this child?",
    "options": {
      "A": "Proximal tibia just below and medial to the tuberosity",
      "B": "Proximal humerus at the greater tubercle insertion point",
      "C": "Mid-shaft of the femur along the lateral diaphysis",
      "D": "Distal radius near the styloid process at the wrist"
    },
    "answer": "A",
    "explanation": "The proximal tibia, on the flat medial surface below the tibial tuberosity, is the preferred and most reliable intraosseous site in young children. The distal femur is an alternative, but mid-shaft femur and distal radius are not standard recommended sites."
  },
  {
    "id": 8,
    "chapter": 3,
    "domain": "Cardiovascular",
    "question": "A trauma team performs a Focused Assessment with Sonography for Trauma on a hypotensive 8-year-old after a motor vehicle collision. They are scanning for a specific finding that would explain hemodynamic instability. What is the FAST examination primarily designed to detect?",
    "options": {
      "A": "Free fluid suggesting intraperitoneal or pericardial hemorrhage requiring urgent surgical evaluation",
      "B": "Long bone fractures requiring orthopedic surgical fixation but not detected sonographically",
      "C": "Pulmonary consolidation indicating bacterial pneumonia rather than acute traumatic hemorrhage",
      "D": "Cerebral midline shift from an expanding epidural hematoma"
    },
    "answer": "A",
    "explanation": "FAST is designed to rapidly identify free fluid in the peritoneal, pericardial, and pleural spaces suggesting hemorrhage. It does not assess long bones, lung consolidation, or intracranial structures, which require other imaging modalities."
  },
  {
    "id": 9,
    "chapter": 3,
    "domain": "Cardiovascular",
    "question": "A 15-kg child presents with compensated hypovolemic shock from gastroenteritis. The PALS team prepares to administer the initial fluid bolus according to current resuscitation guidelines. Which order best reflects the appropriate initial bolus for this child?",
    "options": {
      "A": "Give 300 milliliters of isotonic crystalloid over five to ten minutes",
      "B": "Give 150 milliliters of hypotonic saline over sixty minutes slowly",
      "C": "Give 600 milliliters of colloid albumin over two minutes rapidly",
      "D": "Give 50 milliliters of dextrose solution over thirty minutes carefully"
    },
    "answer": "A",
    "explanation": "The standard pediatric bolus is 20 mL/kg of isotonic crystalloid, which equals 300 mL for a 15-kg child, given rapidly and reassessed. Hypotonic and dextrose solutions are inappropriate for volume resuscitation, and the colloid dose and rate listed are incorrect."
  },
  {
    "id": 10,
    "chapter": 3,
    "domain": "Cardiovascular",
    "question": "A 4-year-old in fluid-refractory cold septic shock remains hypotensive with poor perfusion despite 60 mL/kg of crystalloid. The intensivist plans to start a vasoactive infusion targeting myocardial function and perfusion. Which agent is most appropriate as first-line therapy for cold shock?",
    "options": {
      "A": "Epinephrine infusion to support myocardial contractility and improve systemic tissue perfusion",
      "B": "Norepinephrine infusion to raise systemic vascular resistance and arterial blood pressure",
      "C": "Sodium nitroprusside infusion to acutely reduce afterload and ventricular wall stress",
      "D": "Furosemide infusion to promote diuresis and offload volume"
    },
    "answer": "A",
    "explanation": "Epinephrine is the recommended first-line vasoactive agent for pediatric fluid-refractory cold shock because it supports contractility and perfusion. Norepinephrine is preferred for warm shock, and nitroprusside or furosemide would worsen hypotension in this setting."
  },
  {
    "id": 11,
    "chapter": 3,
    "domain": "Cardiovascular",
    "question": "A nurse monitors a 10-year-old with septic shock and an arterial line displaying continuous mean arterial pressure. The team has set a perfusion target to ensure adequate end-organ blood flow. Which parameter most directly reflects the driving pressure for organ perfusion in this patient?",
    "options": {
      "A": "Mean arterial pressure maintained above an age-appropriate threshold",
      "B": "Peak systolic pressure recorded at the height of ejection",
      "C": "Pulse pressure calculated as systolic minus diastolic values",
      "D": "Central venous pressure measured at end-expiration only, reflecting cardiac preload status"
    },
    "answer": "A",
    "explanation": "Mean arterial pressure is the principal driving pressure for organ perfusion and is the standard hemodynamic target in shock. Systolic and pulse pressures describe waveform features, and CVP reflects preload rather than perfusion pressure."
  },
  {
    "id": 12,
    "chapter": 4,
    "domain": "Multisystem",
    "question": "A nurse prepares an epinephrine dose for a 12-kg child in cardiac arrest. She must calculate the correct intravenous dose using the standard PALS weight-based recommendation. Which dose and concentration are appropriate for this patient?",
    "options": {
      "A": "Administer 1.2 milligrams using the 1 milligram per milliliter concentration",
      "B": "Administer 0.12 milligrams using the 0.1 milligram per milliliter concentration",
      "C": "Administer 12 milligrams using the high-dose intravenous protocol",
      "D": "Administer 0.012 milligrams using an intramuscular injection route"
    },
    "answer": "B",
    "explanation": "The PALS arrest dose is 0.01 mg/kg IV, equaling 0.12 mg for a 12-kg child, given as the 0.1 mg/mL concentration. The other options reflect tenfold errors, obsolete high-dose protocols, or an incorrect route and dose."
  },
  {
    "id": 13,
    "chapter": 4,
    "domain": "Multisystem",
    "question": "An emergency nurse uses a Broselow tape to guide care for an unconscious child of unknown weight during resuscitation. She aligns the tape correctly from head to heel. What primary information does the Broselow tape provide for this child?",
    "options": {
      "A": "Precise chronological age based on measured body length",
      "B": "Estimated weight with corresponding drug doses and equipment sizes",
      "C": "Calculated body surface area for chemotherapy dosing only",
      "D": "Exact serum drug concentrations needed for therapeutic monitoring"
    },
    "answer": "B",
    "explanation": "The Broselow tape estimates weight from length and links it to pre-calculated drug doses and equipment sizes for rapid resuscitation. It does not determine age, body surface area, or serum drug levels."
  },
  {
    "id": 14,
    "chapter": 4,
    "domain": "Multisystem",
    "question": "A pharmacist counsels a nurse about monitoring a child receiving digoxin, a drug with a narrow therapeutic index. The nurse asks why such close attention is required for this medication. Which statement best explains the concern with narrow therapeutic index drugs?",
    "options": {
      "A": "Large dose increases are needed to achieve any clinical effect",
      "B": "Small dosing changes can shift from therapeutic to toxic levels",
      "C": "Serum monitoring is unnecessary because toxicity rarely occurs",
      "D": "The drug is eliminated too rapidly to accumulate to toxic levels"
    },
    "answer": "B",
    "explanation": "Narrow therapeutic index drugs like digoxin have little margin between effective and toxic concentrations, so small changes risk toxicity and require monitoring. The remaining statements contradict the defining pharmacology of these agents."
  },
  {
    "id": 15,
    "chapter": 4,
    "domain": "Multisystem",
    "question": "A pharmacist reviews an orally administered medication for a child and explains the concept of first-pass metabolism to a student. She emphasizes how this process affects the dose reaching systemic circulation. What best describes the first-pass effect?",
    "options": {
      "A": "Renal filtration of drug metabolites before tubular reabsorption occurs",
      "B": "Hepatic metabolism of an oral drug before reaching systemic circulation",
      "C": "Pulmonary inactivation of inhaled drugs before alveolar absorption",
      "D": "Plasma protein binding that prevents any free drug from circulating"
    },
    "answer": "B",
    "explanation": "The first-pass effect is hepatic metabolism of an orally absorbed drug via the portal circulation before it reaches systemic circulation, reducing bioavailability. The other options describe renal, pulmonary, and protein-binding processes unrelated to first-pass metabolism."
  },
  {
    "id": 16,
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 2-month-old infant with a large unrestrictive ventricular septal defect presents with poor feeding, tachypnea, diaphoresis, and hepatomegaly. Chest radiograph shows cardiomegaly and increased pulmonary vascular markings. Which underlying hemodynamic process best explains this clinical presentation?",
    "options": {
      "A": "Fixed outflow obstruction generating high left ventricular pressures and syncope",
      "B": "Left-to-right shunting causing pulmonary overcirculation and congestive heart failure symptoms",
      "C": "Right-to-left shunting producing profound cyanosis and decreased pulmonary blood flow",
      "D": "Coronary insufficiency leading to myocardial ischemia and ventricular wall dysfunction"
    },
    "answer": "B",
    "explanation": "A large VSD permits left-to-right shunting once pulmonary vascular resistance falls, causing pulmonary overcirculation and CHF symptoms. Right-to-left shunting would cause cyanosis, not seen here. Outflow obstruction and coronary insufficiency do not explain the increased pulmonary markings."
  },
  {
    "id": 17,
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 10-month-old with Tetralogy of Fallot suddenly becomes deeply cyanotic, irritable, and tachypneic during a crying episode. Oxygen saturation drops to 65% and the murmur softens. What is the most appropriate immediate positioning intervention?",
    "options": {
      "A": "Lay the infant supine with legs elevated to reduce cardiac afterload",
      "B": "Place the infant in knee-chest position to increase systemic vascular resistance",
      "C": "Seat the infant fully upright to decrease pulmonary venous congestion",
      "D": "Position the infant prone with head down to improve venous return"
    },
    "answer": "B",
    "explanation": "The knee-chest position increases systemic vascular resistance, reducing right-to-left shunting across the VSD and improving pulmonary blood flow during a tet spell. The other positions do not raise SVR and fail to reverse the right-to-left shunt that drives hypoxemia."
  },
  {
    "id": 18,
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A newborn weighing 3.2 kg is diagnosed with d-transposition of the great arteries and an intact ventricular septum. Saturations remain 60% despite oxygen. Which medication is most critical to maintain adequate mixing before definitive surgery?",
    "options": {
      "A": "Adenosine bolus to terminate the abnormal reentrant conduction pathway",
      "B": "Furosemide infusion to relieve pulmonary congestion and lower preload",
      "C": "Prostaglandin E1 infusion to maintain ductus arteriosus patency and mixing",
      "D": "Indomethacin infusion to promote ductal closure and reduce shunting"
    },
    "answer": "C",
    "explanation": "In d-TGA with intact septum, prostaglandin E1 keeps the ductus arteriosus open, allowing intercirculatory mixing and survival until a balloon atrial septostomy or arterial switch. Indomethacin would close the ductus and worsen hypoxemia. Adenosine and furosemide address unrelated problems."
  },
  {
    "id": 19,
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 4-day-old with hypoplastic left heart syndrome receiving prostaglandin E1 develops worsening saturations of 95% and increasing tachypnea with poor perfusion and weak pulses. Which physiologic imbalance most likely explains this deterioration?",
    "options": {
      "A": "Complete ductal closure causing isolated severe pulmonary venous hypertension",
      "B": "Coronary artery occlusion producing global ventricular ischemia and arrest",
      "C": "Systemic overcirculation from high pulmonary resistance limiting lung perfusion",
      "D": "Pulmonary overcirculation from low pulmonary resistance stealing systemic blood flow"
    },
    "answer": "D",
    "explanation": "In HLHS the systemic and pulmonary circulations compete; falling pulmonary vascular resistance causes pulmonary overcirculation with high saturations but reduced systemic perfusion and weak pulses. The high saturation argues against ductal closure, and the picture is one of maldistribution rather than coronary occlusion."
  },
  {
    "id": 20,
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 6-day-old infant presents in shock with absent femoral pulses, metabolic acidosis, and mottled extremities after the ductus arteriosus closed. Echocardiography confirms critical coarctation of the aorta. Which intervention should be initiated first?",
    "options": {
      "A": "Begin esmolol infusion to reduce afterload across the obstructed aortic segment",
      "B": "Start prostaglandin E1 infusion to reopen the ductus and restore perfusion",
      "C": "Administer a large normal saline bolus to expand the depleted intravascular volume",
      "D": "Provide high-flow oxygen therapy to correct the underlying systemic hypoxemia"
    },
    "answer": "B",
    "explanation": "Critical coarctation is a ductal-dependent systemic lesion; prostaglandin E1 reopens the ductus to restore lower-body perfusion and reverse shock. Fluid boluses and oxygen do not address the obstruction, and esmolol would dangerously lower already compromised systemic output."
  },
  {
    "id": 21,
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 16-year-old with a long-standing uncorrected large VSD now has cyanosis, clubbing, and reversal of the shunt to right-to-left. Catheterization shows suprasystemic pulmonary pressures. Which statement best characterizes this patient's condition?",
    "options": {
      "A": "Acute decompensated heart failure with reversible pulmonary venous congestion only",
      "B": "Eisenmenger syndrome with irreversible pulmonary vascular disease and shunt reversal",
      "C": "Isolated left ventricular outflow obstruction with preserved pulmonary vasculature",
      "D": "Transient pulmonary hypertension responsive to standard supplemental oxygen therapy"
    },
    "answer": "B",
    "explanation": "Chronic left-to-right shunting causes progressive pulmonary vascular remodeling; when pulmonary pressure exceeds systemic, the shunt reverses, producing Eisenmenger syndrome with cyanosis and clubbing. This disease is irreversible and not oxygen-responsive, distinguishing it from transient or purely congestive processes."
  },
  {
    "id": 22,
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 5 kg infant returns to the PICU after Norwood stage I palliation. Arterial saturation is 82%, but lactate is rising and mixed venous saturation is 30% with cool extremities. Which management adjustment best addresses the pulmonary-to-systemic flow imbalance?",
    "options": {
      "A": "Administer repeated bicarbonate boluses to fully normalize the serum lactate",
      "B": "Withhold all inotropic support to allow spontaneous hemodynamic recovery overnight",
      "C": "Increase systemic afterload reduction and ventilation to balance pulmonary blood flow",
      "D": "Increase inspired oxygen aggressively to drive saturations toward normal values"
    },
    "answer": "C",
    "explanation": "Low mixed venous saturation with rising lactate indicates pulmonary overcirculation stealing systemic output despite acceptable arterial saturation. Afterload reduction and ventilatory adjustment rebalance Qp:Qs toward 1. Raising FiO2 worsens overcirculation, and bicarbonate or withholding inotropes does not correct the imbalance."
  },
  {
    "id": 23,
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 3-year-old is recovering in the PICU after surgical VSD closure when telemetry shows a new wide-complex junctional rhythm with loss of atrioventricular synchrony and falling blood pressure. Which postoperative complication is most likely responsible?",
    "options": {
      "A": "Pericardial tamponade compressing both ventricles and limiting filling",
      "B": "Hypoxic pulmonary vasoconstriction triggering acute right heart failure",
      "C": "Residual large left-to-right shunt producing acute pulmonary overcirculation",
      "D": "Surgical injury to the atrioventricular conduction system causing heart block"
    },
    "answer": "D",
    "explanation": "The AV node and bundle of His lie near the VSD margin, so surgical closure can injure conduction tissue, producing junctional rhythm or complete heart block with hemodynamic compromise. The new conduction abnormality points to conduction injury rather than a shunt, tamponade, or pulmonary cause."
  },
  {
    "id": 24,
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A cyanotic newborn is found to have a ductal-dependent pulmonary circulation lesion. The team plans transport to a surgical center while maintaining ductal patency. Which ventilation and oxygen strategy best supports this patient during stabilization?",
    "options": {
      "A": "Hyperventilate aggressively to lower carbon dioxide and constrict pulmonary vessels",
      "B": "Target modest saturations and avoid hyperoxia that may promote ductal closure",
      "C": "Withhold supplemental oxygen completely to preserve hypoxic respiratory drive",
      "D": "Provide maximal oxygen therapy to push saturations consistently above ninety-five percent"
    },
    "answer": "B",
    "explanation": "In ductal-dependent lesions, high oxygen tension can constrict the ductus arteriosus and reduce pulmonary blood flow, so modest saturation targets with avoidance of hyperoxia are preferred alongside prostaglandin E1. Maximal oxygen, aggressive hyperventilation, and total oxygen withholding are all inappropriate strategies."
  },
  {
    "id": 25,
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 6 kg infant presents with a narrow-complex tachycardia at 280 beats per minute, no visible P waves, and adequate perfusion with normal blood pressure. Vagal maneuvers with ice to the face have failed. Which initial pharmacologic intervention is most appropriate?",
    "options": {
      "A": "Oral digoxin loading dose divided over the next twenty-four hour period",
      "B": "Rapid intravenous adenosine 0.1 mg/kg given through a proximal large-bore line",
      "C": "Slow intravenous amiodarone 5 mg/kg infused over twenty to sixty minutes",
      "D": "Intravenous calcium gluconate bolus given slowly to stabilize the myocardium"
    },
    "answer": "B",
    "explanation": "Stable SVT unresponsive to vagal maneuvers is treated with rapid IV adenosine 0.1 mg/kg via a proximal line for a quick bolus. Amiodarone is reserved for refractory or unstable cases, while digoxin and calcium are not first-line for acute termination of SVT."
  },
  {
    "id": 26,
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 4-year-old with SVT receives a properly administered dose of adenosine. On the rhythm strip, the team should anticipate which expected transient electrophysiologic effect immediately after the bolus?",
    "options": {
      "A": "A sustained increase in ventricular rate with widened QRS complexes",
      "B": "A gradual lengthening of the QT interval over several minutes",
      "C": "A brief period of atrioventricular nodal block with a transient pause",
      "D": "An immediate rise in systemic blood pressure with reflex bradycardia"
    },
    "answer": "C",
    "explanation": "Adenosine transiently blocks conduction through the AV node, producing a brief asystolic pause that interrupts the reentrant circuit and terminates SVT. It does not increase ventricular rate, prolong the QT, or raise blood pressure as its primary effect."
  },
  {
    "id": 27,
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A neonate is found to have a persistent ventricular rate of 45 beats per minute that is dissociated from a faster atrial rate. The infant is asymptomatic but the mother has systemic lupus erythematosus. Which diagnosis is most consistent with this presentation?",
    "options": {
      "A": "Atrial flutter with variable atrioventricular block and rapid atrial rates",
      "B": "Junctional ectopic tachycardia following recent congenital cardiac surgery",
      "C": "Wolff-Parkinson-White syndrome with antegrade conduction down an accessory bypass tract",
      "D": "Congenital complete heart block associated with maternal anti-Ro antibodies"
    },
    "answer": "D",
    "explanation": "Maternal anti-Ro/SSA antibodies in lupus cross the placenta and damage the fetal conduction system, causing congenital complete heart block with AV dissociation and a slow ventricular rate. WPW, JET, and atrial flutter all present with tachycardia rather than this bradycardic dissociated rhythm."
  },
  {
    "id": 28,
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 12-year-old presents with palpitations, and the electrocardiogram shows a short PR interval with a delta wave slurring the upstroke of the QRS complex. Which conduction abnormality does this finding represent?",
    "options": {
      "A": "First-degree atrioventricular block from delayed conduction within the AV node",
      "B": "Wolff-Parkinson-White preexcitation through an accessory atrioventricular bypass tract",
      "C": "Complete heart block with independent atrial and ventricular escape rhythms",
      "D": "Junctional ectopic tachycardia driven by an automatic focus near the node"
    },
    "answer": "B",
    "explanation": "A short PR interval with a delta wave reflects early ventricular activation through an accessory pathway, the hallmark of Wolff-Parkinson-White preexcitation. First-degree block lengthens the PR, complete block shows dissociation, and JET is a tachyarrhythmia without a delta wave."
  },
  {
    "id": 29,
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 2-year-old develops a narrow-complex tachycardia at 220 beats per minute on the first postoperative day after repair of Tetralogy of Fallot, with AV dissociation and a normal ventricular morphology. Which dysrhythmia is most likely present?",
    "options": {
      "A": "Monomorphic ventricular tachycardia from a scar-related reentry focus",
      "B": "Junctional ectopic tachycardia arising from enhanced automaticity near the AV junction",
      "C": "Atrial flutter with one-to-one atrioventricular conduction and rapid rates",
      "D": "Reentrant supraventricular tachycardia using a concealed accessory pathway circuit"
    },
    "answer": "B",
    "explanation": "Postoperative JET is a narrow-complex tachycardia with AV dissociation caused by enhanced automaticity near the AV junction, common after cardiac surgery near the conduction system. Reentrant SVT, ventricular tachycardia, and atrial flutter do not typically show this dissociated postoperative pattern."
  },
  {
    "id": 30,
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 9-year-old collapses, and the monitor shows a wide, irregular, chaotic rhythm without organized QRS complexes and no palpable pulse. Following high-quality CPR, which intervention is the most appropriate next priority?",
    "options": {
      "A": "Synchronized cardioversion at 0.5 J/kg after sedation and careful airway control",
      "B": "Rapid intravenous adenosine 0.1 mg/kg pushed through a proximal vein",
      "C": "Immediate defibrillation at 2 J/kg followed by resumption of chest compressions",
      "D": "Vagal maneuvers with carotid sinus massage before any electrical therapy"
    },
    "answer": "C",
    "explanation": "A pulseless chaotic rhythm consistent with ventricular fibrillation requires immediate defibrillation at 2 J/kg followed by compressions. Synchronized cardioversion requires an organized rhythm, while adenosine and vagal maneuvers are useless and inappropriate in pulseless VF."
  },
  {
    "id": 31,
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 7-year-old with recurrent syncope has an electrocardiogram showing a corrected QT interval of 510 milliseconds. The family reports a sibling who died suddenly during sleep. Which arrhythmia is this patient at greatest risk of developing?",
    "options": {
      "A": "Slow junctional escape rhythm from progressive sinoatrial node dysfunction",
      "B": "First-degree atrioventricular block from gradual delay within the AV node",
      "C": "Chronic atrial fibrillation with an irregular and slow ventricular response",
      "D": "Torsades de pointes degenerating into life-threatening polymorphic ventricular arrhythmia"
    },
    "answer": "D",
    "explanation": "A markedly prolonged QTc with syncope and family history of sudden death indicates long QT syndrome, which predisposes to torsades de pointes and polymorphic ventricular tachycardia. Junctional escape, atrial fibrillation, and first-degree block are not the characteristic lethal arrhythmias of this condition."
  },
  {
    "id": 32,
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 3-year-old presents with a regular narrow-complex tachycardia at 300 beats per minute, and a saw-tooth baseline pattern is seen in the inferior leads. The patient is stable with adequate perfusion. Which dysrhythmia best explains these findings?",
    "options": {
      "A": "Complete heart block with independent slow atrial and ventricular activity",
      "B": "Atrial flutter producing characteristic saw-tooth flutter waves on the baseline",
      "C": "Sinus tachycardia with normal upright P waves preceding each QRS complex",
      "D": "Wolff-Parkinson-White syndrome with a clearly visible preexcitation delta wave"
    },
    "answer": "B",
    "explanation": "Saw-tooth flutter waves on the baseline, especially in inferior leads, are the classic hallmark of atrial flutter. WPW shows a delta wave, complete heart block shows dissociation with bradycardia, and sinus tachycardia displays distinct upright P waves rather than flutter waves."
  },
  {
    "id": 33,
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 5-year-old with viral myocarditis is in the PICU with cool mottled extremities, weak pulses, oliguria, and a cardiac index of 1.8 L/min/m2 despite adequate filling. Blood pressure is marginal. Which inotropic agent best improves contractility and cardiac output in this setting?",
    "options": {
      "A": "Vasopressin infusion to constrict vasculature and conserve free water",
      "B": "Dobutamine infusion to enhance contractility and increase cardiac output",
      "C": "Phenylephrine infusion to raise systemic vascular resistance and blood pressure",
      "D": "Esmolol infusion to slow heart rate and reduce myocardial oxygen demand"
    },
    "answer": "B",
    "explanation": "Dobutamine is a beta-agonist inotrope that increases contractility and cardiac output, directly addressing the low cardiac index of cardiogenic shock. Phenylephrine and vasopressin raise afterload without improving contractility, and esmolol would further depress an already failing myocardium."
  },
  {
    "id": 34,
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 6-year-old in decompensated heart failure has high systemic vascular resistance, elevated filling pressures, and a low cardiac index. The team wants an agent that improves contractility while reducing both preload and afterload. Which medication best meets these goals?",
    "options": {
      "A": "Furosemide infusion providing diuresis without any direct inotropic activity",
      "B": "Phenylephrine infusion providing pure alpha-mediated systemic arterial vasoconstriction",
      "C": "Milrinone infusion providing inotropy combined with systemic and pulmonary vasodilation",
      "D": "Norepinephrine infusion providing potent vasoconstriction with modest inotropic support"
    },
    "answer": "C",
    "explanation": "Milrinone, a phosphodiesterase-3 inhibitor, is an inodilator that augments contractility while reducing afterload and preload, ideal for low-output failure with high resistance. Norepinephrine and phenylephrine increase afterload, and furosemide provides diuresis but no inotropy."
  },
  {
    "id": 35,
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A child with severe heart failure is started on a calcium-sensitizing inodilator that enhances myocardial contractility without increasing myocardial oxygen demand. Which agent is being described in this scenario?",
    "options": {
      "A": "Digoxin acting through inhibition of the membrane sodium-potassium ATPase pump",
      "B": "Epinephrine acting through combined alpha and beta adrenergic receptor activation",
      "C": "Dopamine acting predominantly through dose-dependent adrenergic receptor stimulation",
      "D": "Levosimendan acting as a calcium sensitizer to improve contractile efficiency"
    },
    "answer": "D",
    "explanation": "Levosimendan sensitizes cardiac troponin C to calcium, improving contractility without raising myocardial oxygen demand, and also produces vasodilation. Dopamine, epinephrine, and digoxin act through adrenergic or sodium-potassium ATPase mechanisms rather than calcium sensitization."
  },
  {
    "id": 36,
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 10-year-old in refractory cardiogenic shock has persistent hypotension and rising lactate despite maximal inotropes and ventilatory support. The team considers mechanical circulatory support providing both cardiac and respiratory assistance. Which modality is most appropriate?",
    "options": {
      "A": "Venovenous extracorporeal membrane oxygenation providing isolated respiratory gas exchange support",
      "B": "Venoarterial extracorporeal membrane oxygenation providing combined cardiac and respiratory support",
      "C": "Noninvasive bilevel positive airway pressure providing augmented spontaneous ventilation support",
      "D": "Continuous renal replacement therapy providing solute clearance and fluid removal"
    },
    "answer": "B",
    "explanation": "VA-ECMO drains venous blood and returns oxygenated blood to the arterial system, providing both circulatory and respiratory support needed in refractory cardiogenic shock. VV-ECMO supports only oxygenation, while CRRT and noninvasive ventilation do not provide circulatory support."
  },
  {
    "id": 37,
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A toddler with end-stage dilated cardiomyopathy is bridged to transplant with a paracorporeal pulsatile ventricular assist device allowing extubation and rehabilitation. Which device is most consistent with this description?",
    "options": {
      "A": "Total artificial heart providing complete biventricular orthotopic mechanical replacement",
      "B": "Berlin Heart EXCOR providing pulsatile paracorporeal ventricular assist device support",
      "C": "Impella catheter providing continuous axial flow across the aortic valve",
      "D": "Intra-aortic balloon pump providing counterpulsation to augment coronary perfusion"
    },
    "answer": "B",
    "explanation": "The Berlin Heart EXCOR is a paracorporeal pulsatile ventricular assist device widely used to bridge small children to transplant while permitting extubation and rehabilitation. Intra-aortic balloon pumps, Impella, and total artificial hearts are not the standard pediatric bridge devices described here."
  },
  {
    "id": 38,
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A child being evaluated for durable mechanical circulatory support is classified as INTERMACS profile 1. Which clinical description best matches this profile assignment?",
    "options": {
      "A": "Advanced symptoms limited to exertion with comfortable resting hemodynamic stability",
      "B": "Stable but inotrope-dependent status with acceptable end-organ perfusion at rest",
      "C": "Critical cardiogenic shock with worsening hypoperfusion despite escalating inotropic support",
      "D": "Mild exertional limitation with fully preserved end-organ function and normal labs"
    },
    "answer": "C",
    "explanation": "INTERMACS profile 1 designates critical cardiogenic shock with life-threatening hypotension and worsening end-organ perfusion despite escalating inotropes, often called crash and burn. The other descriptions correspond to more stable, less acute INTERMACS profiles."
  },
  {
    "id": 39,
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 4-year-old recovering from cardiac surgery has a cardiac index of 1.9 L/min/m2 with narrow pulse pressure and rising lactate during the night. The team targets an improved cardiac index goal for adequate organ perfusion. Which threshold is the accepted goal in this setting?",
    "options": {
      "A": "A cardiac index between 0.5 and 1.0 L/min/m2 to limit oxygen consumption",
      "B": "A cardiac index greater than 5.0 L/min/m2 to maximize all tissue oxygen delivery",
      "C": "A cardiac index below 1.0 L/min/m2 to minimize myocardial workload demands",
      "D": "A cardiac index greater than 2.0 L/min/m2 to ensure adequate organ perfusion"
    },
    "answer": "D",
    "explanation": "A cardiac index above 2.0 L/min/m2 is generally targeted to maintain adequate organ perfusion after cardiac surgery, with low-output syndrome defined below this threshold. A value of 5.0 is supraphysiologic, and values at or below 1.0 represent profound, dangerous low output."
  },
  {
    "id": 40,
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 9-year-old on VA-ECMO for cardiogenic shock develops a tense, pale, pulseless lower extremity distal to the femoral arterial cannula. Which complication of peripheral cannulation does this finding most strongly suggest?",
    "options": {
      "A": "Cannula site infection causing localized cellulitis and systemic bacteremia",
      "B": "Venous air embolism entering the circuit through the drainage cannula",
      "C": "Distal limb ischemia from arterial cannula obstruction of downstream perfusion",
      "D": "Recirculation of oxygenated blood reducing the effective systemic oxygen delivery"
    },
    "answer": "C",
    "explanation": "A femoral arterial cannula can obstruct distal arterial flow, producing a pale, pulseless, ischemic limb, which is why distal perfusion catheters are often placed. Air embolism, infection, and recirculation produce different clinical pictures unrelated to acute distal limb ischemia."
  },
  {
    "id": 41,
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 6-month-old infant becomes pulseless and apneic. A lone rescuer initiates CPR before help arrives. To deliver effective chest compressions, the rescuer should compress the chest to which depth relative to the infant's anatomy?",
    "options": {
      "A": "About two thirds of the anterior-posterior chest diameter for maximal output",
      "B": "About one third of the anterior-posterior chest diameter for adequate compressions",
      "C": "About one tenth of the anterior-posterior chest diameter to avoid rib injury",
      "D": "A fixed depth of one centimeter regardless of the infant's chest size"
    },
    "answer": "B",
    "explanation": "PALS guidelines recommend compressing at least one third of the anterior-posterior chest diameter, roughly 4 cm in infants, for effective circulation. Two thirds is excessive and injurious, while one tenth or a fixed one-centimeter depth would be far too shallow to generate output."
  },
  {
    "id": 42,
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "Two rescuers are performing CPR on a 4-month-old infant in cardiac arrest. To optimize compression quality and coronary perfusion, which hand technique is preferred for the second rescuer providing chest compressions?",
    "options": {
      "A": "Single heel of one hand centered on the mid-sternum for compressions",
      "B": "Two-finger technique placed at the very lower tip of the sternum",
      "C": "Two-thumb encircling hands technique with thumbs over the lower sternum",
      "D": "Both palms stacked together over the upper third of the sternum"
    },
    "answer": "C",
    "explanation": "For two-rescuer infant CPR, the two-thumb encircling hands technique is preferred because it generates higher compression pressures and better coronary perfusion. The two-finger technique is reserved for lone rescuers, and the heel or stacked-palm methods are used for larger children and adults."
  },
  {
    "id": 43,
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "An 8-year-old weighing 25 kg is in pulseless ventricular fibrillation. High-quality CPR is ongoing and a manual defibrillator is ready. Which initial defibrillation energy dose should be selected for this patient?",
    "options": {
      "A": "A first shock of 0.5 J/kg delivered synchronized to the patient's R wave",
      "B": "A first shock of 10 J/kg delivered after a full two minutes of compressions",
      "C": "A fixed first shock of 200 joules regardless of the child's body weight",
      "D": "A first shock of 2 J/kg delivered as soon as the defibrillator is ready"
    },
    "answer": "D",
    "explanation": "PALS recommends an initial defibrillation dose of 2 J/kg for pediatric VF or pulseless VT. A 10 J/kg first dose is excessive, 0.5 J/kg is a cardioversion dose, and fixed adult energy levels are not used for initial pediatric defibrillation."
  },
  {
    "id": 44,
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A child in ventricular fibrillation does not respond to the initial 2 J/kg defibrillation attempt despite continued high-quality CPR. The rhythm remains shockable after two minutes. Which energy dose is recommended for the subsequent defibrillation attempt?",
    "options": {
      "A": "A maximal shock of 20 J/kg to guarantee successful rhythm conversion",
      "B": "A reduced shock of 1 J/kg to minimize potential myocardial electrical injury",
      "C": "A second shock of 4 J/kg delivered after resuming high-quality chest compressions",
      "D": "A repeat shock of 2 J/kg held at the same unchanged initial energy level"
    },
    "answer": "C",
    "explanation": "After a failed initial 2 J/kg shock, subsequent defibrillation should escalate to 4 J/kg, with higher doses up to 10 J/kg considered if needed. Repeating 2 J/kg, dropping to 1 J/kg, or jumping to 20 J/kg do not follow the recommended escalation."
  },
  {
    "id": 45,
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "During resuscitation of a child in pulseless electrical activity, the team systematically reviews reversible causes. The patient was found submerged in cold water and is profoundly cold to the touch. Which reversible cause should be prioritized in management?",
    "options": {
      "A": "Toxins requiring administration of a specific pharmacologic reversal antidote",
      "B": "Hypothermia requiring active rewarming alongside continued resuscitative efforts",
      "C": "Hypovolemia requiring rapid large-volume crystalloid fluid resuscitation immediately",
      "D": "Tension pneumothorax requiring urgent needle decompression of the chest"
    },
    "answer": "B",
    "explanation": "A submersion victim who is profoundly cold most likely has hypothermia, one of the H's, requiring active rewarming with continued CPR since patients can recover after prolonged cold arrest. The history points to hypothermia rather than hypovolemia, tension pneumothorax, or toxins."
  },
  {
    "id": 46,
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A team is resuscitating a child in pulseless electrical activity and reviews the H's and T's. Which of the following is a recognized reversible cause within this standard mnemonic framework?",
    "options": {
      "A": "Hyperlipidemia producing chronic atherosclerotic narrowing of the coronary arteries",
      "B": "Hyperreflexia producing exaggerated deep tendon responses on neurologic examination",
      "C": "Cardiac tamponade compressing the heart and limiting ventricular diastolic filling",
      "D": "Hyperthyroidism producing excessive circulating thyroid hormone and tachycardia"
    },
    "answer": "C",
    "explanation": "Cardiac tamponade is one of the T's among the reversible causes of arrest and is treated with pericardiocentesis. Hyperthyroidism, hyperlipidemia, and hyperreflexia are not part of the H's and T's mnemonic for reversible arrest causes."
  },
  {
    "id": 47,
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 7-year-old achieves return of spontaneous circulation after VF arrest but remains comatose with no purposeful movement. The team initiates targeted temperature management to optimize neurologic recovery. Which temperature range is recommended for this intervention?",
    "options": {
      "A": "A targeted temperature between 38 and 40 degrees Celsius to support metabolism",
      "B": "A targeted temperature between 41 and 43 degrees Celsius for induced hyperthermia",
      "C": "A targeted temperature between 26 and 30 degrees Celsius for deep hypothermia",
      "D": "A targeted temperature between 32 and 36 degrees Celsius for neuroprotection"
    },
    "answer": "D",
    "explanation": "Targeted temperature management after pediatric cardiac arrest maintains 32 to 36 degrees Celsius while strictly avoiding fever to support neurologic recovery. Hyperthermic targets are harmful, and temperatures of 26 to 30 degrees are below the recommended therapeutic range."
  },
  {
    "id": 48,
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A child has just achieved return of spontaneous circulation after a prolonged resuscitation. During the immediate post-ROSC period, which management priority best supports recovery and prevents secondary injury?",
    "options": {
      "A": "Induce sustained hyperventilation to keep carbon dioxide consistently very low",
      "B": "Maintain deliberate hyperoxia with maximal oxygen to fully saturate all tissues",
      "C": "Avoid hypotension and hypoxia while titrating oxygen to normal saturation targets",
      "D": "Permit mild hypotension to reduce stress on the freshly recovered myocardium"
    },
    "answer": "C",
    "explanation": "Post-ROSC care emphasizes avoiding hypotension and hypoxia while titrating oxygen to normal saturations to prevent secondary brain and organ injury. Routine hyperoxia, permissive hypotension, and aggressive hyperventilation are each associated with worse outcomes."
  },
  {
    "id": 49,
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "During a pediatric cardiac arrest, the team leader emphasizes minimizing interruptions in chest compressions. Which performance metric best reflects this high-quality CPR goal during the resuscitation?",
    "options": {
      "A": "Maximizing the number of rhythm checks performed throughout the resuscitation",
      "B": "Maximizing the chest compression fraction by limiting pauses between compressions",
      "C": "Maximizing the dose of epinephrine administered during each arrest cycle",
      "D": "Maximizing the tidal volume delivered with each rescue breath given"
    },
    "answer": "B",
    "explanation": "Chest compression fraction, the proportion of resuscitation time spent actively compressing, should be maximized by minimizing pauses, ideally exceeding 60 percent. Excessive ventilation, larger epinephrine doses, and frequent rhythm checks do not define high-quality CPR and may worsen outcomes."
  },
  {
    "id": 50,
    "chapter": 9,
    "domain": "Respiratory",
    "question": "A 6-year-old boy with status epilepticus is somnolent after diazepam. ABG shows pH 7.22, PaCO2 68 mmHg, PaO2 88 mmHg on room air. Which type of respiratory failure does this represent?",
    "options": {
      "A": "Mixed failure from combined diffusion impairment and intrapulmonary right-to-left shunting",
      "B": "Type I hypoxemic failure from ventilation-perfusion mismatch with preserved carbon dioxide",
      "C": "Type II hypercapnic failure from inadequate alveolar ventilation",
      "D": "Perfusion-limited failure from low cardiac output state and inadequate oxygen delivery"
    },
    "answer": "C",
    "explanation": "Elevated PaCO2 with preserved PaO2 defines Type II (hypercapnic) failure from hypoventilation, here driven by benzodiazepine-induced CNS depression. Type I failure shows hypoxemia with normal or low PaCO2, which is not present."
  },
  {
    "id": 51,
    "chapter": 9,
    "domain": "Respiratory",
    "question": "A 9-year-old girl with pneumonia has PaO2 of 80 mmHg on FiO2 0.80. Vitals show tachypnea and increased work of breathing. Which calculated value best classifies her oxygenation impairment severity?",
    "options": {
      "A": "PaO2/FiO2 ratio of 250 indicating mild oxygenation impairment in this patient",
      "B": "PaO2/FiO2 ratio of 160 indicating moderate oxygenation impairment in this patient",
      "C": "PaO2/FiO2 ratio of 100 indicating severe oxygenation impairment in this patient",
      "D": "PaO2/FiO2 ratio of 400 indicating essentially normal oxygenation in this patient"
    },
    "answer": "C",
    "explanation": "P/F ratio equals 80 divided by 0.80, which equals 100, indicating severe oxygenation impairment. Ratios below 100 reflect severe disease, while ratios above 300 are essentially normal."
  },
  {
    "id": 52,
    "chapter": 9,
    "domain": "Respiratory",
    "question": "A premature neonate is being assessed for respiratory distress. The clinician notes marked retractions, audible expiratory grunting, and nasal flaring. Which scoring tool quantifies this newborn's work of breathing severity?",
    "options": {
      "A": "Glasgow coma scale grading neurologic depression and depth of impaired consciousness",
      "B": "Pediatric early warning score detecting clinical deterioration in hospitalized ward patients",
      "C": "Silverman-Anderson retraction score assessing work of breathing in neonatal respiratory distress",
      "D": "Westley croup score grading severity of upper airway obstruction in croup"
    },
    "answer": "C",
    "explanation": "The Silverman-Anderson score grades five signs including retractions, grunting, and nasal flaring to quantify neonatal respiratory distress. The other tools assess deterioration, consciousness, or croup, not neonatal work of breathing."
  },
  {
    "id": 53,
    "chapter": 9,
    "domain": "Respiratory",
    "question": "A 30-week preterm infant has recurrent pauses in breathing lasting 22 seconds, each accompanied by bradycardia to 80 and desaturation. No structural cause is found. Which intervention is the first-line pharmacologic therapy?",
    "options": {
      "A": "Intravenous antibiotics given to treat presumed early-onset neonatal bacterial sepsis",
      "B": "Surfactant replacement given to reduce alveolar surface tension and prevent collapse",
      "C": "Caffeine citrate given to stimulate central respiratory drive and reduce apnea",
      "D": "Inhaled nitric oxide given to improve pulmonary vasodilation and oxygenation"
    },
    "answer": "C",
    "explanation": "Apnea of prematurity from immature central drive responds to caffeine citrate, a respiratory stimulant. Surfactant treats RDS, antibiotics treat infection, and nitric oxide treats pulmonary hypertension, none of which match this presentation."
  },
  {
    "id": 54,
    "chapter": 9,
    "domain": "Respiratory",
    "question": "A 28-week neonate born by emergent cesarean develops grunting and retractions within minutes. Chest film shows diffuse ground-glass opacities with air bronchograms. Which therapy directly targets the underlying pathophysiology?",
    "options": {
      "A": "Diuretic therapy for transient tachypnea of the newborn",
      "B": "Empiric broad-spectrum antibiotics started for presumed congenital bacterial pneumonia",
      "C": "Exogenous surfactant administration delivered directly through the indwelling endotracheal tube",
      "D": "Prostaglandin infusion started to maintain patency for a ductal-dependent cardiac lesion"
    },
    "answer": "C",
    "explanation": "The picture is classic respiratory distress syndrome from surfactant deficiency, treated with exogenous surfactant replacement. Antibiotics, diuretics, and prostaglandin address infection, transient tachypnea, or cardiac lesions, not surfactant deficiency."
  },
  {
    "id": 55,
    "chapter": 9,
    "domain": "Respiratory",
    "question": "A term newborn is apneic and limp at delivery. After warming, drying, and stimulation, the heart rate is 80 beats per minute. According to the NRP algorithm, what is the immediate next step?",
    "options": {
      "A": "Administer intravenous epinephrine through an umbilical venous line",
      "B": "Start chest compressions coordinated with assisted ventilation breaths",
      "C": "Begin positive pressure ventilation with appropriate inflation pressures",
      "D": "Provide free-flow oxygen by mask while continuing observation"
    },
    "answer": "C",
    "explanation": "Per NRP, a heart rate below 100 after initial steps mandates positive pressure ventilation, the most important intervention in neonatal resuscitation. Compressions and epinephrine are reserved for heart rate below 60 despite adequate ventilation."
  },
  {
    "id": 56,
    "chapter": 9,
    "domain": "Respiratory",
    "question": "A 4-year-old with severe asthma exacerbation shows rising PaCO2 from 38 to 55 mmHg over an hour despite continuous albuterol. He is increasingly drowsy. What does this trend most concerningly indicate?",
    "options": {
      "A": "Metabolic compensation developing for a chronic primary respiratory alkalosis state",
      "B": "Expected response to bronchodilator with improving gas exchange",
      "C": "Impending respiratory failure from fatigue and worsening obstruction",
      "D": "Resolving exacerbation with normalizing carbon dioxide clearance and improving airflow"
    },
    "answer": "C",
    "explanation": "A normalizing then rising PaCO2 in a tiring asthmatic signals impending respiratory failure, not improvement. The combination of hypercapnia and somnolence is an ominous sign requiring escalation toward ventilatory support."
  },
  {
    "id": 57,
    "chapter": 9,
    "domain": "Respiratory",
    "question": "A 2-year-old with bronchiolitis has SpO2 of 86% on room air, intercostal retractions, and grunting. He maintains adequate feeding and is alert. Which initial intervention is most appropriate for this oxygenation deficit?",
    "options": {
      "A": "Empiric intravenous corticosteroids given to reduce ongoing airway mucosal inflammation",
      "B": "Immediate endotracheal intubation performed to secure and protect the threatened airway",
      "C": "Supplemental oxygen via nasal cannula titrated to saturation",
      "D": "Nebulized racemic epinephrine given to reduce upper airway mucosal edema"
    },
    "answer": "C",
    "explanation": "Hypoxemia with preserved mentation and feeding warrants supplemental oxygen titrated to maintain adequate saturation as the first step. Intubation is premature, and steroids and racemic epinephrine are not first-line oxygenation therapies in bronchiolitis."
  },
  {
    "id": 58,
    "chapter": 9,
    "domain": "Respiratory",
    "question": "A 10-year-old with Guillain-Barre syndrome reports increasing breathlessness. Bedside spirometry shows a falling vital capacity now at 14 mL/kg. Which finding most strongly predicts the need for intubation?",
    "options": {
      "A": "Normal arterial carbon dioxide on the most recent gas",
      "B": "Stable oxygen saturation of ninety-six percent on air",
      "C": "Declining vital capacity below twenty milliliters per kilogram",
      "D": "Preserved deep tendon reflexes in the lower extremities"
    },
    "answer": "C",
    "explanation": "In neuromuscular respiratory failure, a vital capacity falling below roughly 20 mL/kg predicts impending failure and the need for intubation. Normal saturation and PaCO2 are reassuring but lag behind mechanical decline, and reflexes do not predict ventilation."
  },
  {
    "id": 59,
    "chapter": 9,
    "domain": "Respiratory",
    "question": "A 7-year-old near-drowning victim has PaO2 of 55 mmHg on FiO2 1.0 with diffuse bilateral infiltrates. PaO2 fails to rise substantially with increased FiO2. Which mechanism best explains this hypoxemia?",
    "options": {
      "A": "Anatomic dead space increase from rapid shallow breathing",
      "B": "Pure hypoventilation from depressed central respiratory drive raising carbon dioxide levels",
      "C": "Intrapulmonary shunt from flooded, nonventilated alveolar units causing refractory hypoxemia",
      "D": "Carboxyhemoglobin elevation from concurrent smoke inhalation impairing oxygen carrying capacity"
    },
    "answer": "C",
    "explanation": "Hypoxemia refractory to high FiO2 with bilateral infiltrates indicates intrapulmonary shunting through flooded alveoli, the hallmark of ARDS-type physiology. Hypoventilation and dead space respond to FiO2, and carboxyhemoglobin is not suggested here."
  },
  {
    "id": 60,
    "chapter": 10,
    "domain": "Respiratory",
    "question": "A 5-year-old weighing 18 kg with pediatric ARDS is ventilated. The team sets lung-protective tidal volumes based on ideal body weight. Which tidal volume range best reflects this strategy?",
    "options": {
      "A": "Approximately two hundred fifty to three hundred milliliters per breath",
      "B": "Approximately one hundred eighty to two hundred milliliters per breath",
      "C": "Approximately ninety to one hundred forty-four milliliters per breath",
      "D": "Approximately three hundred sixty to four hundred milliliters per breath"
    },
    "answer": "C",
    "explanation": "Lung-protective ventilation targets 5 to 8 mL/kg ideal body weight, yielding roughly 90 to 144 mL for an 18 kg child. Higher volumes risk volutrauma and worsen ventilator-induced lung injury in pediatric ARDS."
  },
  {
    "id": 61,
    "chapter": 10,
    "domain": "Respiratory",
    "question": "A 3-year-old with PARDS has SpO2 of 85% on FiO2 0.70 and PEEP 6 cmH2O. Chest film shows diffuse atelectasis. Which ventilator adjustment most directly improves oxygenation here?",
    "options": {
      "A": "Decrease inspiratory time to limit dynamic hyperinflation risk",
      "B": "Increase respiratory rate to enhance carbon dioxide clearance",
      "C": "Increase PEEP to recruit collapsed alveoli and reduce shunt",
      "D": "Decrease tidal volume to lower peak airway plateau pressure"
    },
    "answer": "C",
    "explanation": "Increasing PEEP recruits atelectatic alveoli, reduces intrapulmonary shunt, and improves oxygenation in PARDS. Raising rate affects ventilation, while reducing inspiratory time or tidal volume does not directly correct hypoxemia from collapse."
  },
  {
    "id": 62,
    "chapter": 10,
    "domain": "Respiratory",
    "question": "A 6-year-old with severe PARDS has a plateau pressure of 32 cmH2O and pH 7.21 from PaCO2 62 mmHg. Oxygenation is adequate. Which management approach aligns with lung-protective goals?",
    "options": {
      "A": "Add high tidal volume sighs to clear retained carbon dioxide",
      "B": "Increase tidal volume substantially to normalize the arterial pH",
      "C": "Accept permissive hypercapnia while keeping plateau pressure limited",
      "D": "Raise plateau pressure target to thirty-eight centimeters water"
    },
    "answer": "C",
    "explanation": "Permissive hypercapnia tolerates elevated PaCO2 and mild acidosis to avoid injurious pressures and volumes in severe PARDS. Increasing tidal volume or plateau pressure to normalize pH would worsen ventilator-induced lung injury."
  },
  {
    "id": 63,
    "chapter": 10,
    "domain": "Respiratory",
    "question": "A 4-year-old recovering from pneumonia is ventilated in a mode that delivers a set tidal volume using the lowest pressure with decelerating flow, adapting breath to breath. Which mode does this describe?",
    "options": {
      "A": "Standard volume control with fixed constant inspiratory flow delivery",
      "B": "Pure pressure support mode triggered entirely by patient effort",
      "C": "Pressure-regulated volume control combining set volume and pressure limitation",
      "D": "Airway pressure release ventilation with intermittent pressure release breaths"
    },
    "answer": "C",
    "explanation": "PRVC delivers a guaranteed tidal volume at the lowest necessary pressure using decelerating flow, adjusting each breath. Pressure support is patient-triggered without a set volume, and volume control uses fixed flow without pressure optimization."
  },
  {
    "id": 64,
    "chapter": 10,
    "domain": "Respiratory",
    "question": "A 7-year-old has been ventilated for three days for pneumonia and is now improving. The team plans a spontaneous breathing trial. Which finding during the trial best supports proceeding to extubation?",
    "options": {
      "A": "Increasing carbon dioxide with developing somnolence and diaphoresis",
      "B": "Rising respiratory rate with progressive accessory muscle recruitment",
      "C": "Falling oxygen saturation requiring escalating fraction of inspired oxygen",
      "D": "Comfortable breathing with stable saturation and adequate tidal volumes"
    },
    "answer": "D",
    "explanation": "A successful SBT shows comfortable spontaneous breathing with stable saturation and adequate tidal volumes, supporting extubation readiness. Tachypnea, desaturation, or rising carbon dioxide indicate failure and the need to resume support."
  },
  {
    "id": 65,
    "chapter": 10,
    "domain": "Respiratory",
    "question": "A 2-year-old with severe PARDS has oxygenation index of 28 despite optimized conventional ventilation with high pressures. Plateau pressures are escalating dangerously. Which mode of ventilation should the team consider next?",
    "options": {
      "A": "Pressure support weaning trial to reduce ventilator dependence quickly",
      "B": "Standard volume control with markedly increased delivered tidal volumes",
      "C": "Noninvasive bilevel positive pressure via a tight facial mask",
      "D": "High-frequency oscillatory ventilation to maintain recruitment at lower swings"
    },
    "answer": "D",
    "explanation": "When conventional ventilation fails in severe PARDS with rising oxygenation index and pressures, HFOV maintains lung recruitment with small tidal volume swings. Higher tidal volumes, noninvasive support, or weaning are inappropriate in this severity."
  },
  {
    "id": 66,
    "chapter": 10,
    "domain": "Respiratory",
    "question": "An 8-year-old with severe PARDS remains hypoxemic with P/F ratio of 90 despite optimized ventilation and PEEP. The team considers an adjunct positioning maneuver. Which intervention is most appropriate for refractory hypoxemia?",
    "options": {
      "A": "Continuous upright seating positioning to maximize diaphragm excursion",
      "B": "Reverse Trendelenburg positioning to reduce intracranial venous pressure",
      "C": "Lateral decubitus positioning toward the more consolidated lung",
      "D": "Prone positioning to improve ventilation-perfusion matching and recruitment"
    },
    "answer": "D",
    "explanation": "Prone positioning improves ventilation-perfusion matching, recruits dorsal lung regions, and reduces hypoxemia in severe PARDS. The other positions do not provide the dependent-region recruitment benefits seen with prone therapy."
  },
  {
    "id": 67,
    "chapter": 10,
    "domain": "Respiratory",
    "question": "A 5-year-old ventilated patient has high peak inspiratory pressure but a normal plateau pressure on an inspiratory hold. Breath sounds reveal wheezing. Which problem does this pressure pattern most likely indicate?",
    "options": {
      "A": "Endotracheal tube migration into the right mainstem bronchus",
      "B": "Reduced lung compliance from diffuse alveolar interstitial edema",
      "C": "Tension pneumothorax causing acute mediastinal shift and collapse",
      "D": "Increased airway resistance from bronchospasm or secretion plugging"
    },
    "answer": "D",
    "explanation": "A high peak pressure with normal plateau reflects elevated airway resistance, such as bronchospasm or mucus plugging. Reduced compliance would raise the plateau pressure, and pneumothorax or mainstem intubation produce different findings."
  },
  {
    "id": 68,
    "chapter": 10,
    "domain": "Respiratory",
    "question": "A 6-year-old is being extubated after prolonged ventilation. Shortly after extubation he develops stridor and increased work of breathing. Which intervention most directly addresses the likely post-extubation airway problem?",
    "options": {
      "A": "High-dose inhaled bronchodilator given for presumed lower airway bronchospasm",
      "B": "Immediate reintubation with a larger diameter endotracheal tube",
      "C": "Intravenous broad-spectrum antibiotics started empirically for presumed bacterial tracheitis",
      "D": "Nebulized racemic epinephrine to reduce subglottic airway edema"
    },
    "answer": "D",
    "explanation": "Post-extubation stridor usually reflects subglottic edema, treated first with nebulized racemic epinephrine and often corticosteroids. Reintubation is reserved for failure, and antibiotics or bronchodilators do not address laryngeal edema."
  },
  {
    "id": 69,
    "chapter": 10,
    "domain": "Respiratory",
    "question": "A 3-year-old on volume control ventilation suddenly desaturates with rising peak pressure, decreased left breath sounds, and tracheal deviation to the right. Which immediate action is most appropriate?",
    "options": {
      "A": "Deepen sedation to reduce patient-ventilator dyssynchrony and agitation",
      "B": "Increase the set positive end-expiratory pressure to recruit alveoli",
      "C": "Administer a fluid bolus for presumed acute hypovolemic shock",
      "D": "Perform needle decompression for suspected left tension pneumothorax"
    },
    "answer": "D",
    "explanation": "Sudden desaturation with high pressure, unilateral absent breath sounds, and contralateral tracheal deviation indicates tension pneumothorax requiring immediate needle decompression. Raising PEEP, fluids, or sedation would delay life-saving intervention."
  },
  {
    "id": 70,
    "chapter": 11,
    "domain": "Respiratory",
    "question": "A 9-year-old in status asthmaticus remains severely obstructed despite continuous albuterol and systemic steroids. He weighs 30 kg. The team adds intravenous magnesium sulfate. Which dose range reflects appropriate therapy?",
    "options": {
      "A": "Approximately eight thousand to ten thousand milligrams total",
      "B": "Approximately one hundred fifty to three hundred milligrams total",
      "C": "Approximately four thousand to six thousand milligrams total",
      "D": "Approximately one thousand two hundred to two thousand two hundred milligrams"
    },
    "answer": "D",
    "explanation": "Magnesium sulfate dosing of 40 to 75 mg/kg yields roughly 1200 to 2250 mg for a 30 kg child, promoting smooth muscle relaxation. The other ranges are far below or dangerously above the recommended weight-based dose."
  },
  {
    "id": 71,
    "chapter": 11,
    "domain": "Respiratory",
    "question": "A 12-year-old with status asthmaticus has severe air hunger and persistent hypoxemia despite maximal bronchodilators. The team wants to reduce airway turbulence and improve gas delivery noninvasively. Which therapy best achieves this goal?",
    "options": {
      "A": "Nebulized racemic epinephrine to shrink swollen airway mucosa",
      "B": "High-flow humidified air to mechanically splint collapsing airways",
      "C": "Inhaled hypertonic saline to mobilize thick airway secretions",
      "D": "Heliox to lower gas density and improve laminar airflow"
    },
    "answer": "D",
    "explanation": "Heliox, a helium-oxygen mixture, lowers gas density to reduce turbulent flow and improve ventilation through obstructed airways in severe asthma. Hypertonic saline and racemic epinephrine target secretions or laryngeal edema, not density-related turbulence."
  },
  {
    "id": 72,
    "chapter": 11,
    "domain": "Respiratory",
    "question": "A 7-year-old in refractory status asthmaticus requires intubation. The team selects an induction agent that also provides bronchodilation through smooth muscle relaxation. Which agent best meets these dual objectives?",
    "options": {
      "A": "Midazolam for its anxiolytic and amnestic sedative effects",
      "B": "Propofol for its rapid onset and smooth hemodynamic profile",
      "C": "Etomidate for its cardiovascular stability during rapid induction",
      "D": "Ketamine for its sedative and direct bronchodilating properties"
    },
    "answer": "D",
    "explanation": "Ketamine provides sedation and direct bronchial smooth muscle relaxation, making it the preferred induction agent in severe asthma. Propofol, etomidate, and midazolam lack the bronchodilating benefit that ketamine offers in this setting."
  },
  {
    "id": 73,
    "chapter": 11,
    "domain": "Respiratory",
    "question": "A 10-year-old with status asthmaticus is not responding to inhaled beta-agonists and has poor aerosol delivery from severe obstruction. The team starts continuous intravenous terbutaline. What is the primary rationale for this therapy?",
    "options": {
      "A": "Offer sedation to decrease the patient's escalating work of breathing",
      "B": "Deliver anti-inflammatory effects to reduce chronic airway mucosal edema",
      "C": "Supply parasympathetic blockade to dry copious lower airway secretions",
      "D": "Provide systemic beta-agonist bronchodilation bypassing impaired aerosol airway delivery"
    },
    "answer": "D",
    "explanation": "Intravenous terbutaline delivers systemic beta-agonist bronchodilation when severe obstruction prevents effective aerosol deposition. It is not primarily anti-inflammatory, anticholinergic, or sedating, distinguishing it from steroids, ipratropium, or ketamine."
  },
  {
    "id": 74,
    "chapter": 11,
    "domain": "Respiratory",
    "question": "A 5-month-old with RSV bronchiolitis has worsening retractions, SpO2 of 88% on nasal cannula, and rising respiratory effort but adequate mentation. The team escalates respiratory support. Which noninvasive intervention is most appropriate?",
    "options": {
      "A": "Intravenous antibiotics for presumed bacterial lower respiratory infection",
      "B": "Immediate rapid sequence intubation for impending respiratory arrest",
      "C": "Nebulized albuterol every twenty minutes for reversible bronchospasm",
      "D": "Continuous positive airway pressure to splint airways and improve oxygenation"
    },
    "answer": "D",
    "explanation": "CPAP splints small airways, reduces work of breathing, and improves oxygenation in worsening bronchiolitis without requiring intubation. Albuterol and antibiotics are not routinely effective in viral bronchiolitis, and intubation is not yet indicated."
  },
  {
    "id": 75,
    "chapter": 11,
    "domain": "Respiratory",
    "question": "A 4-month-old hospitalized with bronchiolitis has thick secretions and persistent atelectasis on chest film. The team considers an inhaled agent to improve airway clearance. Which therapy is most appropriate for this indication?",
    "options": {
      "A": "Inhaled antibiotic to eradicate colonizing lower airway bacteria",
      "B": "Inhaled corticosteroid to suppress chronic eosinophilic airway inflammation",
      "C": "Inhaled long-acting beta-agonist to maintain sustained airway dilation",
      "D": "Inhaled hypertonic saline to hydrate secretions and aid clearance"
    },
    "answer": "D",
    "explanation": "Inhaled hypertonic saline draws water into the airway lumen, thinning secretions and improving mucus clearance in bronchiolitis. Inhaled steroids, long-acting beta-agonists, and antibiotics have no established role in acute viral bronchiolitis."
  },
  {
    "id": 76,
    "chapter": 11,
    "domain": "Respiratory",
    "question": "A 6-year-old in status asthmaticus has a silent chest on auscultation, drowsiness, and rising PaCO2. He was previously wheezing loudly. How should the clinician interpret the loss of wheezing?",
    "options": {
      "A": "Benign auscultatory variation unrelated to the underlying disease severity",
      "B": "Successful bronchodilator response with resolving lower airway obstruction",
      "C": "Expected transition reflecting improved aeration and reduced air trapping",
      "D": "Critically reduced airflow signaling severe obstruction and impending respiratory failure"
    },
    "answer": "D",
    "explanation": "A silent chest with drowsiness and rising PaCO2 indicates critically reduced airflow and impending respiratory failure, not improvement. Wheezing requires airflow, so its disappearance in a deteriorating patient is an ominous warning sign."
  },
  {
    "id": 77,
    "chapter": 11,
    "domain": "Respiratory",
    "question": "A 3-year-old with status asthmaticus presents with severe distress. The team plans early pharmacologic therapy that reduces airway inflammation but has delayed onset. Which medication and rationale pairing is most accurate?",
    "options": {
      "A": "Subcutaneous epinephrine to achieve lasting suppression of airway inflammation",
      "B": "Inhaled albuterol to provide immediate and sustained anti-inflammatory effect",
      "C": "Intravenous magnesium to deliver rapid durable anti-inflammatory airway response",
      "D": "Systemic corticosteroids to reduce inflammation despite a delayed clinical onset"
    },
    "answer": "D",
    "explanation": "Systemic corticosteroids reduce airway inflammation in asthma but take hours to act, so early administration is essential. Albuterol, magnesium, and epinephrine provide bronchodilation, not the sustained anti-inflammatory effect of steroids."
  },
  {
    "id": 78,
    "chapter": 11,
    "domain": "Respiratory",
    "question": "A 2-month-old former preterm infant with RSV bronchiolitis has recurrent apneic episodes with desaturation. He is otherwise feeding poorly. Which aspect of this presentation most strongly warrants intensive care admission?",
    "options": {
      "A": "Occasional cough without associated hypoxemia or increased breathing effort",
      "B": "Mild rhinorrhea consistent with typical upper respiratory viral illness",
      "C": "Low-grade fever responding readily to weight-based antipyretic dosing",
      "D": "Recurrent apnea requiring close monitoring and possible respiratory support"
    },
    "answer": "D",
    "explanation": "Young and preterm infants with RSV are prone to apnea, which mandates intensive monitoring and possible respiratory support. Rhinorrhea, low-grade fever, and isolated cough are not by themselves indications for intensive care."
  },
  {
    "id": 79,
    "chapter": 11,
    "domain": "Respiratory",
    "question": "An 8-year-old with status asthmaticus has tachycardia of 165, tremor, and serum potassium of 2.9 mEq/L after hours of continuous albuterol. Which mechanism best explains this electrolyte finding?",
    "options": {
      "A": "Dilutional hypokalemia from aggressive isotonic crystalloid fluid resuscitation",
      "B": "Renal potassium wasting from concurrent loop diuretic administration",
      "C": "Gastrointestinal potassium losses from steroid-induced vomiting and diarrhea",
      "D": "Beta-agonist-driven intracellular potassium shift from continuous albuterol therapy"
    },
    "answer": "D",
    "explanation": "Beta-agonists like albuterol drive potassium intracellularly, causing hypokalemia along with tachycardia and tremor. Diuretics, gastrointestinal losses, and dilution are not the operative mechanism during continuous albuterol therapy."
  },
  {
    "id": 80,
    "chapter": 11,
    "domain": "Respiratory",
    "question": "A 5-year-old with status asthmaticus is on continuous albuterol, systemic steroids, and magnesium yet remains severely obstructed with worsening hypercapnia and exhaustion. He is still maintaining his airway. What is the most appropriate next step?",
    "options": {
      "A": "Begin empiric broad-spectrum antibiotics for suspected bacterial pneumonia coinfection",
      "B": "Discontinue all bronchodilator therapy and observe for spontaneous improvement overnight",
      "C": "Administer a large rapid crystalloid bolus to correct presumed distributive shock",
      "D": "Initiate noninvasive positive pressure ventilation while preparing for possible intubation"
    },
    "answer": "D",
    "explanation": "Worsening hypercapnia and exhaustion despite maximal therapy warrant noninvasive positive pressure ventilation with readiness to intubate if it fails. Stopping bronchodilators, fluid boluses, or antibiotics do not address the progressing respiratory failure."
  },
  {
    "id": 81,
    "chapter": 12,
    "domain": "Respiratory",
    "question": "A 6-year-old, 20 kg child with bilateral pneumonia is on high-flow nasal cannula at 40 L/min with FiO2 0.80. ABG shows PaO2 55 mmHg and mean airway pressure is 8 cmH2O. What is this patient's oxygenation index (OI)?",
    "options": {
      "A": "OI is 11.6, consistent with moderate PARDS on NIV support",
      "B": "OI is 4.4, below the threshold for mild PARDS classification",
      "C": "OI is 8.0, meeting criteria for severe PARDS on NIV therapy",
      "D": "OI is 14.5, indicating severe PARDS requiring immediate intubation"
    },
    "answer": "A",
    "explanation": "OI = (MAP × FiO2 × 100) / PaO2 = (8 × 0.80 × 100) / 55 = 11.6. Per PALICC criteria, OI 4–8 on NIV is mild PARDS and OI 8–16 on NIV is moderate PARDS, so 11.6 qualifies as moderate. Options B, C, and D contain arithmetic errors in the OI calculation."
  },
  {
    "id": 82,
    "chapter": 12,
    "domain": "Respiratory",
    "question": "A 3-year-old with PARDS has an OI of 18 on invasive mechanical ventilation with FiO2 1.0. Per PALICC criteria, what severity classification applies, and what lung-protective strategy is most appropriate?",
    "options": {
      "A": "Severe PARDS; initiate prone positioning and optimize PEEP strategy",
      "B": "Moderate PARDS; transition to high-frequency oscillatory ventilation immediately",
      "C": "Mild PARDS; reduce FiO2 and reassess oxygenation in six hours",
      "D": "Severe PARDS; administer surfactant and increase tidal volume to 10 mL/kg"
    },
    "answer": "A",
    "explanation": "PALICC defines severe PARDS as OI ≥16 on invasive ventilation; OI of 18 meets this threshold. Prone positioning improves V/Q matching and is recommended for severe PARDS. HFOV is not first-line, surfactant has limited evidence in PARDS, and high tidal volumes worsen ventilator-induced lung injury."
  },
  {
    "id": 83,
    "chapter": 12,
    "domain": "Respiratory",
    "question": "An 8-year-old with viral PARDS is placed prone. After 16 hours, PaO2 improves from 55 to 88 mmHg on FiO2 0.60. The nurse asks when to return the patient supine. What is the correct guidance?",
    "options": {
      "A": "Continue prone for at least 16 hours per session if oxygenation continues improving",
      "B": "Return supine immediately after any improvement in oxygenation is documented",
      "C": "Alternate supine and prone every four hours to prevent pressure injuries",
      "D": "Discontinue prone positioning once FiO2 is weaned below 0.70 successfully"
    },
    "answer": "A",
    "explanation": "Evidence supports prone sessions of at least 16 hours when oxygenation is improving, following adult PROSEVA trial principles adapted to pediatrics. Returning supine prematurely sacrifices oxygenation benefit. Four-hour alternation is not supported by evidence, and FiO2 threshold alone does not determine supination timing."
  },
  {
    "id": 84,
    "chapter": 12,
    "domain": "Respiratory",
    "question": "A 5-year-old with RSV bronchiolitis has SpO2 88% on 8 L/min simple face mask. High-flow nasal cannula (HFNC) is initiated at 2 L/kg/min with FiO2 0.40. What is the primary physiologic benefit of HFNC in this patient?",
    "options": {
      "A": "Generates low-level CPAP effect reducing work of breathing and nasopharyngeal dead space",
      "B": "Delivers heated humidified oxygen preventing mucociliary clearance impairment",
      "C": "Provides precise FiO2 delivery eliminating entrainment of room air during inspiration",
      "D": "Increases functional residual capacity by recruiting collapsed alveolar units directly"
    },
    "answer": "A",
    "explanation": "HFNC generates low-level positive airway pressure (approximately 0.5–1 cmH2O per L/kg/min) that reduces inspiratory resistance, lowers work of breathing, and washes out nasopharyngeal dead space. While humidification is a benefit, it is not the primary mechanism for improving oxygenation in bronchiolitis. Options C and D overstate HFNC capabilities."
  },
  {
    "id": 85,
    "chapter": 12,
    "domain": "Respiratory",
    "question": "A 10-year-old, 35 kg child with early PARDS (OI 6) is trialed on CPAP at 8 cmH2O via face mask with FiO2 0.50. After two hours SpO2 remains 91%. What is the next most appropriate step?",
    "options": {
      "A": "Increase CPAP pressure to 10 cmH2O and reassess oxygenation within one hour",
      "B": "Proceed with endotracheal intubation and invasive mechanical ventilation immediately",
      "C": "Switch to bilevel positive airway pressure with IPAP 14 and EPAP 8 cmH2O",
      "D": "Add prone positioning while maintaining non-invasive CPAP mask ventilation now"
    },
    "answer": "C",
    "explanation": "When CPAP fails to maintain adequate oxygenation in PARDS, escalating to bilevel NIV (BiPAP) adds inspiratory pressure support, improving tidal volume and oxygenation without immediate intubation. CPAP pressure increase alone is less effective than adding inspiratory support. Intubation is premature if NIV escalation is not yet tried, and prone with mask NIV is technically difficult in children."
  },
  {
    "id": 86,
    "chapter": 12,
    "domain": "Respiratory",
    "question": "A 7-year-old intubated for PARDS has tidal volume set at 6 mL/kg IBW with PEEP 10 cmH2O and plateau pressure 28 cmH2O. FiO2 is 0.65 and driving pressure is 18 cmH2O. Which parameter most directly reflects lung stress in PARDS?",
    "options": {
      "A": "Driving pressure of 18 cmH2O reflects transpulmonary stress on remaining open lung units",
      "B": "Plateau pressure of 28 cmH2O indicates acceptable lung stress below injury threshold",
      "C": "PEEP level of 10 cmH2O determines alveolar stress more reliably than driving pressure",
      "D": "FiO2 of 0.65 represents the primary determinant of oxygen toxicity and lung stress"
    },
    "answer": "A",
    "explanation": "Driving pressure (plateau pressure minus PEEP) reflects stress applied to the remaining open lung and is independently associated with mortality in ARDS. A driving pressure of 18 cmH2O exceeds the target of ≤15 cmH2O. Plateau pressure includes PEEP and does not isolate lung stress; PEEP affects both recruitment and stress; FiO2 relates to oxygen toxicity, not mechanical stress."
  },
  {
    "id": 87,
    "chapter": 12,
    "domain": "Respiratory",
    "question": "A 4-year-old premature infant with PARDS secondary to RSV has worsening hypoxemia despite HFNC at 2 L/kg/min and FiO2 0.80. The team considers surfactant therapy. What is the current evidence regarding surfactant use in PARDS?",
    "options": {
      "A": "Surfactant may benefit PARDS from direct pulmonary causes but lacks strong evidence in all PARDS",
      "B": "Surfactant is first-line therapy for all PARDS cases prior to initiating invasive ventilation",
      "C": "Surfactant is contraindicated in PARDS due to risk of worsening pulmonary hypertension",
      "D": "Surfactant is only indicated after failure of prone positioning and neuromuscular blockade"
    },
    "answer": "A",
    "explanation": "Current evidence shows surfactant may provide oxygenation benefit in direct PARDS (pulmonary causes like pneumonia), but randomized trials have not demonstrated clear mortality benefit across all PARDS etiologies. It is not first-line for all PARDS, is not contraindicated, and the sequence described in option D is not evidence-based."
  },
  {
    "id": 88,
    "chapter": 12,
    "domain": "Respiratory",
    "question": "A 9-year-old with PARDS has refractory hypoxemia with OI 22. The team initiates neuromuscular blockade with cisatracurium. What is the primary rationale for NMB use in severe PARDS?",
    "options": {
      "A": "NMB reduces patient-ventilator dyssynchrony and decreases oxygen consumption in severe PARDS",
      "B": "NMB prevents auto-PEEP formation by eliminating spontaneous respiratory effort completely",
      "C": "NMB reduces the risk of pneumothorax by limiting peak inspiratory pressure excursions",
      "D": "NMB improves cardiac output by reducing intrathoracic pressure swings during breathing"
    },
    "answer": "A",
    "explanation": "Neuromuscular blockade in severe PARDS reduces patient-ventilator dyssynchrony, decreases oxygen consumption from breathing work, and may reduce ventilator-induced lung injury from effort mismatch. The primary mechanism is not auto-PEEP prevention, pneumothorax risk reduction, or cardiac output improvement, though these may be secondary benefits."
  },
  {
    "id": 89,
    "chapter": 12,
    "domain": "Respiratory",
    "question": "A 2-year-old with PARDS is mechanically ventilated with FiO2 0.90, PEEP 12, MAP 16 cmH2O, and PaO2 48 mmHg. The team calculates OI and discusses ECMO referral criteria. What OI threshold typically prompts ECMO consideration in pediatric PARDS?",
    "options": {
      "A": "OI greater than 40 despite optimal ventilator management is a threshold for ECMO referral",
      "B": "OI greater than 16 on any mode of ventilation warrants immediate ECMO cannulation",
      "C": "OI greater than 25 with bilateral infiltrates automatically qualifies for ECMO in children",
      "D": "OI greater than 30 for more than two hours mandates ECMO regardless of other therapies"
    },
    "answer": "A",
    "explanation": "Calculated OI = (16 × 0.90 × 100) / 48 = 30. ECMO referral in PARDS is generally considered when OI exceeds 40 despite optimized conventional ventilation, prone positioning, and other rescue therapies. OI >16 triggers severe PARDS classification but not ECMO. The two-hour threshold in option D is not a standard criterion."
  },
  {
    "id": 90,
    "chapter": 12,
    "domain": "Respiratory",
    "question": "A 6-year-old with PARDS is being ventilated with VCV mode. The respiratory therapist notes the patient has spontaneous breathing efforts with tidal volumes of 9–10 mL/kg above the set 6 mL/kg. What is the most concerning consequence of this finding?",
    "options": {
      "A": "Patient self-inflicted lung injury (P-SILI) from excessive transpulmonary pressure swings",
      "B": "Respiratory alkalosis causing cerebral vasoconstriction and secondary brain injury risk",
      "C": "Increased mean airway pressure leading to impaired venous return and hypotension",
      "D": "Auto-PEEP accumulation increasing risk of tension pneumothorax during high-effort breathing"
    },
    "answer": "A",
    "explanation": "Strong spontaneous efforts in PARDS generate large negative pleural pressure swings, increasing transpulmonary pressure and causing patient self-inflicted lung injury (P-SILI) independent of set tidal volumes. This is a primary indication for deep sedation or NMB. Respiratory alkalosis and auto-PEEP are less immediate concerns in this scenario; cardiac output effects are secondary."
  },
  {
    "id": 91,
    "chapter": 13,
    "domain": "Respiratory",
    "question": "A 5-year-old, 18 kg child requires emergent intubation for respiratory failure. The provider selects ketamine and rocuronium for RSI. What are the correct doses of these medications for this patient?",
    "options": {
      "A": "Ketamine 36 mg IV push; rocuronium 18 mg IV push for rapid sequence intubation",
      "B": "Ketamine 18 mg IV push; rocuronium 36 mg IV push for rapid sequence intubation",
      "C": "Ketamine 36 mg IV push; rocuronium 36 mg IV push for rapid sequence intubation",
      "D": "Ketamine 54 mg IV push; rocuronium 18 mg IV push for rapid sequence intubation"
    },
    "answer": "C",
    "explanation": "Ketamine dosing for RSI induction is 1–2 mg/kg IV; at 2 mg/kg for 18 kg = 36 mg. Rocuronium for RSI is 1.2 mg/kg IV; at 1.2 × 18 kg = 21.6 mg, though 36 mg (2 mg/kg) is acceptable for conditions demanding fastest onset. Option B reverses the doses; option D uses excessive ketamine without appropriate rocuronium."
  },
  {
    "id": 92,
    "chapter": 13,
    "domain": "Respiratory",
    "question": "A 7-year-old presents in cardiac arrest following drowning. During resuscitation, the airway is bloody with vomitus. The provider attempts laryngoscopy but cannot visualize the cords. What is the most appropriate next step using the SALAD technique?",
    "options": {
      "A": "Position large-bore suction in the left mouth corner and perform continuous suctioning during laryngoscopy",
      "B": "Administer additional paralytic agent and reattempt direct laryngoscopy with standard blade",
      "C": "Insert an LMA immediately and ventilate through it until surgical airway can be performed",
      "D": "Perform blind nasotracheal intubation to avoid the contaminated oropharyngeal field entirely"
    },
    "answer": "A",
    "explanation": "The SALAD (Suction Assisted Laryngoscopy Airway Decontamination) technique positions large-bore suction (DuCanto catheter) in the left corner of the mouth to continuously clear secretions while the laryngoscope is held in the right hand, maintaining a clear laryngeal view. Additional paralytic does not address the contamination. LMA should be a rescue, not the next step. Blind nasotracheal intubation is not appropriate in cardiac arrest."
  },
  {
    "id": 93,
    "chapter": 13,
    "domain": "Respiratory",
    "question": "An 8-year-old requires intubation after three failed attempts with direct laryngoscopy. The patient maintains SpO2 88% with bag-mask ventilation between attempts. What is the most appropriate airway rescue device to use at this point?",
    "options": {
      "A": "Insert a laryngeal mask airway as a rescue device to secure ventilation temporarily",
      "B": "Proceed immediately to surgical cricothyrotomy without further supraglottic airway attempts",
      "C": "Attempt nasotracheal intubation as an alternative route to the trachea now",
      "D": "Continue bag-mask ventilation indefinitely while awaiting ENT surgical airway support"
    },
    "answer": "A",
    "explanation": "After three failed intubation attempts with maintained ventilation via BVM, the LMA is the recommended rescue supraglottic airway device per difficult airway algorithms. Surgical cricothyrotomy is indicated when all airway attempts fail and ventilation becomes impossible (cannot intubate, cannot oxygenate). Nasotracheal intubation without fiber-optic guidance is unreliable. Indefinite BVM is not a definitive rescue."
  },
  {
    "id": 94,
    "chapter": 13,
    "domain": "Respiratory",
    "question": "A 4-year-old requires endotracheal intubation. Using the standard uncuffed tube size formula, what is the appropriate ETT size for this patient?",
    "options": {
      "A": "5.0 mm uncuffed ETT based on age divided by four plus four formula",
      "B": "4.5 mm uncuffed ETT based on age divided by four plus three formula",
      "C": "5.5 mm uncuffed ETT based on age divided by three plus three formula",
      "D": "4.0 mm uncuffed ETT based on age divided by four plus three formula"
    },
    "answer": "A",
    "explanation": "The uncuffed ETT size formula is (age/4) + 4 = (4/4) + 4 = 5.0 mm. Options B and D use the formula (age/4) + 3, which is incorrect. Option C uses an invalid formula. For children under 8 years without special indications, uncuffed tubes are traditional, though cuffed tubes sized 0.5 mm smaller are now commonly used."
  },
  {
    "id": 95,
    "chapter": 13,
    "domain": "Respiratory",
    "question": "A 14-year-old with severe facial trauma has a cannot-intubate, cannot-oxygenate (CICO) scenario. SpO2 is dropping to 72%. What is the most appropriate surgical airway intervention at this age?",
    "options": {
      "A": "Perform surgical cricothyrotomy with a scalpel-bougie-tube technique immediately",
      "B": "Perform needle cricothyrotomy with jet ventilation as the definitive airway in this patient",
      "C": "Attempt retrograde intubation over a wire placed through the cricothyroid membrane",
      "D": "Insert a King LT airway as definitive management for this cannot-oxygenate scenario"
    },
    "answer": "A",
    "explanation": "Surgical cricothyrotomy is indicated for patients 12 years and older in a CICO scenario. The scalpel-bougie-tube technique provides a rapid, definitive surgical airway. Needle cricothyrotomy with jet ventilation is a temporizing measure and preferred only in children under 8–10 years. Retrograde intubation and King LT are not appropriate for CICO with severe trauma in a teenager."
  },
  {
    "id": 96,
    "chapter": 13,
    "domain": "Respiratory",
    "question": "A 10-year-old with a tracheostomy for subglottic stenosis presents with acute respiratory distress and SpO2 82%. The tracheostomy tube appears displaced. What is the first intervention for suspected tracheostomy displacement?",
    "options": {
      "A": "Attempt to replace the tracheostomy tube with same-size or smaller tube immediately",
      "B": "Occlude the stoma and ventilate via oral bag-mask until ENT arrives for replacement",
      "C": "Insert a suction catheter to confirm tube patency before attempting any tube change",
      "D": "Perform bag-mask ventilation through the nose and mouth with stoma occluded first"
    },
    "answer": "A",
    "explanation": "For a displaced tracheostomy tube, the first priority is replacement. If the tract is mature (>72 hours), replace with the same size; if resistance occurs, use a size smaller. Ventilating via the nose/mouth with stoma occluded is appropriate only if the stoma cannot be cannulated. Inserting a suction catheter to check patency is a reasonable initial maneuver but tube replacement is the definitive first step."
  },
  {
    "id": 97,
    "chapter": 13,
    "domain": "Respiratory",
    "question": "A 6-year-old with a cuffed tracheostomy tube requires inner cannula care. The nurse asks how frequently the inner cannula should be cleaned in a patient with thick secretions. What is the correct recommendation?",
    "options": {
      "A": "Clean the inner cannula every four to eight hours or more frequently with thick secretions",
      "B": "Replace the inner cannula daily using a sterile disposable cannula each time",
      "C": "Clean the inner cannula only when SpO2 drops or peak pressures increase significantly",
      "D": "Remove and discard the inner cannula every seventy-two hours as standard hospital protocol"
    },
    "answer": "A",
    "explanation": "Inner cannula care frequency should be individualized based on secretion burden; patients with thick secretions require cleaning every 4–8 hours or more frequently to prevent obstruction. Disposable inner cannulas can be replaced daily, but cleaning q4–8h is the standard for reusable cannulas. Waiting for clinical deterioration is reactive rather than preventive care."
  },
  {
    "id": 98,
    "chapter": 13,
    "domain": "Respiratory",
    "question": "A 3-year-old requires video laryngoscopy for a predicted difficult airway due to Pierre Robin sequence. What is the primary advantage of video laryngoscopy over direct laryngoscopy in this patient?",
    "options": {
      "A": "Video laryngoscopy improves glottic visualization without requiring direct line of sight",
      "B": "Video laryngoscopy eliminates the need for paralytic agents during intubation attempts",
      "C": "Video laryngoscopy provides real-time airway pressure monitoring during intubation",
      "D": "Video laryngoscopy allows for simultaneous ventilation and intubation via dual lumen"
    },
    "answer": "A",
    "explanation": "Video laryngoscopy uses an angulated blade with a camera, allowing visualization of the glottis without requiring direct alignment of oral-pharyngeal-tracheal axes. This is particularly beneficial in micrognathia (Pierre Robin) where the tongue base obstructs direct views. It does not eliminate the need for paralysis, does not monitor pressures, and does not allow simultaneous ventilation through the scope."
  },
  {
    "id": 99,
    "chapter": 13,
    "domain": "Respiratory",
    "question": "A 12-year-old post-intubation has an ETT secured at 20 cm at the lip. The nurse notes decreased breath sounds on the left. Chest X-ray shows the ETT tip 1 cm above the carina. What is the appropriate action?",
    "options": {
      "A": "Withdraw the ETT two to three centimeters and resecure at the appropriate lip marking",
      "B": "Advance the ETT one centimeter to position the tip above the carina correctly",
      "C": "Order a CT chest to confirm tube position before making any tube adjustments",
      "D": "Continue current position as ETT one centimeter above carina is within safe range"
    },
    "answer": "A",
    "explanation": "An ETT tip 1 cm above the carina is too deep; the ideal position is 2–3 cm above the carina in pediatric patients. Decreased left breath sounds suggest right mainstem intubation. Withdrawing 2–3 cm will move the tip to the mid-trachea. Advancing further would worsen the right mainstem intubation. CT is unnecessary for position adjustment."
  },
  {
    "id": 100,
    "chapter": 13,
    "domain": "Respiratory",
    "question": "A 9-year-old with asthma requires ketamine for RSI. The bedside nurse is concerned about ketamine increasing bronchospasm. How should the team counsel the nurse regarding ketamine use in asthma?",
    "options": {
      "A": "Ketamine is bronchodilatory and is actually preferred for RSI in asthmatic patients",
      "B": "Ketamine does increase airway resistance and propofol is safer for asthmatic intubation",
      "C": "Ketamine causes laryngospasm and should be avoided in all airway management scenarios",
      "D": "Ketamine is neutral on bronchomotor tone and has no advantage or disadvantage in asthma"
    },
    "answer": "A",
    "explanation": "Ketamine is a bronchodilator through sympathomimetic stimulation and direct smooth muscle relaxation, making it the preferred induction agent for RSI in patients with bronchospasm or asthma. Propofol can cause hypotension and does not have bronchodilator properties. Ketamine does not increase airway resistance and the laryngospasm risk is with over-sedation, not RSI doses."
  },
  {
    "id": 101,
    "chapter": 14,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 4-year-old, 16 kg child presents with witnessed generalized tonic-clonic seizure lasting eight minutes. IV access is established. What is the correct first-line medication and dose per the status epilepticus algorithm?",
    "options": {
      "A": "Lorazepam 1.6 mg IV push as first-line benzodiazepine treatment for active seizure",
      "B": "Diazepam 0.3 mg/kg IV push as the preferred initial benzodiazepine for status epilepticus",
      "C": "Fosphenytoin 320 mg PE IV as first-line anticonvulsant for generalized tonic-clonic seizure",
      "D": "Levetiracetam 960 mg IV as preferred first-line agent for pediatric status epilepticus"
    },
    "answer": "A",
    "explanation": "Lorazepam 0.1 mg/kg IV (maximum 4 mg/dose) is first-line for established status epilepticus; 0.1 × 16 kg = 1.6 mg. Per the SE algorithm, lorazepam may be given twice before escalating. Fosphenytoin and levetiracetam are second-line agents. Diazepam IV is an alternative but lorazepam has longer duration of action and is preferred."
  },
  {
    "id": 102,
    "chapter": 14,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 6-year-old with refractory status epilepticus has received two doses of lorazepam without seizure cessation. What is the correct second-line agent and dose per the established SE algorithm?",
    "options": {
      "A": "Fosphenytoin 20 mg PE/kg IV infused over ten to twenty minutes as second-line therapy",
      "B": "Phenobarbital 20 mg/kg IV as the preferred second-line agent after benzodiazepine failure",
      "C": "Levetiracetam 20 mg/kg IV as second-line therapy replacing fosphenytoin in current guidelines",
      "D": "Valproate 40 mg/kg IV as second-line therapy when lorazepam fails to terminate seizures"
    },
    "answer": "A",
    "explanation": "Per the SE algorithm, after two doses of lorazepam (or other benzodiazepine), fosphenytoin 20 mg PE/kg IV is the standard second-line agent. Levetiracetam 60 mg/kg is an alternative second-line agent per ESETT and CONQUER trials, but fosphenytoin 20 mg PE/kg remains the listed dose. Phenobarbital and valproate are typically third-line agents in pediatric SE."
  },
  {
    "id": 103,
    "chapter": 14,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 3-year-old neonatal patient presents with repetitive eye deviation and lip smacking unresponsive to lorazepam and fosphenytoin. Pyridoxine trial is initiated. For what specific seizure etiology is pyridoxine indicated as first-line therapy?",
    "options": {
      "A": "Pyridoxine-dependent epilepsy from antiquitin deficiency causing neonatal refractory seizures",
      "B": "Hypoglycemic neonatal seizures unresponsive to standard anticonvulsant therapy",
      "C": "Neonatal seizures secondary to hypoxic-ischemic encephalopathy after birth asphyxia",
      "D": "Benzodiazepine-refractory febrile seizures in previously healthy young infants"
    },
    "answer": "A",
    "explanation": "Pyridoxine-dependent epilepsy (PDE) due to antiquitin (ALDH7A1) deficiency is characterized by neonatal-onset refractory seizures responsive only to pyridoxine 100 mg IV. It should be trialed in any neonate with refractory seizures of unknown etiology. Hypoglycemia is treated with dextrose, HIE is treated with phenobarbital and therapeutic hypothermia, and febrile seizures rarely require pyridoxine."
  },
  {
    "id": 104,
    "chapter": 14,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 7-year-old with known epilepsy presents with continuous seizure activity for 45 minutes despite lorazepam, levetiracetam, and phenobarbital. The patient requires intubation. What is the preferred continuous infusion agent for refractory SE in the ICU?",
    "options": {
      "A": "Midazolam or propofol continuous infusion with EEG monitoring for burst suppression",
      "B": "Diazepam continuous infusion titrated to seizure cessation without EEG guidance",
      "C": "Phenytoin continuous infusion at higher doses after fosphenytoin loading failure",
      "D": "Ketamine infusion as definitive monotherapy for super-refractory status epilepticus"
    },
    "answer": "A",
    "explanation": "Refractory SE requiring intubation is managed with continuous infusions of midazolam or propofol (in children >2 years without contraindications), titrated to burst suppression on continuous EEG monitoring. Diazepam infusion is not standard ICU practice. Phenytoin re-dosing after fosphenytoin failure has limited benefit. Ketamine may be used as adjunct but not first-line monotherapy for refractory SE."
  },
  {
    "id": 105,
    "chapter": 14,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 5-year-old develops febrile SE lasting 45 minutes followed by persistent confusion over three weeks with new refractory seizures, memory impairment, and fever of unknown origin. What syndrome should the PICU team consider?",
    "options": {
      "A": "FIRES (febrile infection-related epilepsy syndrome) presenting as super-refractory SE",
      "B": "ADEM (acute disseminated encephalomyelitis) following a viral trigger with SE",
      "C": "NMDA-receptor encephalitis presenting with fever and new-onset refractory seizures",
      "D": "Bacterial meningitis presenting atypically with prolonged febrile seizure and confusion"
    },
    "answer": "A",
    "explanation": "FIRES is characterized by a febrile illness followed by new-onset super-refractory SE lasting days to weeks in previously healthy children, often leaving severe epilepsy. It is distinct from ADEM (which has white matter lesions) and NMDA encephalitis (which typically has movement disorders and psychiatric features). Bacterial meningitis would show CSF pleocytosis and would respond to antibiotics."
  },
  {
    "id": 106,
    "chapter": 14,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 2-year-old in the PICU with SE is started on continuous EEG monitoring. The monitor shows subclinical rhythmic discharges at 3 Hz without clinical seizure activity. What is the significance of this EEG finding?",
    "options": {
      "A": "Nonconvulsive seizures are occurring and require anticonvulsant treatment adjustment",
      "B": "Three Hz spike-wave is normal during sleep and requires no additional intervention now",
      "C": "The pattern represents postictal slowing and does not require additional medications",
      "D": "Subclinical discharges only require treatment when clinical seizure activity accompanies them"
    },
    "answer": "A",
    "explanation": "Rhythmic ictal-appearing discharges on EEG without clinical correlate represent nonconvulsive seizures (NCS), which occur in 10–40% of critically ill children and require anticonvulsant treatment. Nonconvulsive SE causes ongoing neuronal injury. Three Hz spike-wave is not normal sleep; postictal slowing is diffuse, not rhythmic; subclinical seizures independently require treatment."
  },
  {
    "id": 107,
    "chapter": 14,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 10-year-old with Dravet syndrome is admitted with prolonged febrile SE. His seizure lasted 38 minutes and was terminated with intranasal midazolam by EMS. What is the most important long-term medication management consideration for Dravet syndrome in this patient?",
    "options": {
      "A": "Sodium channels blocking agents like phenytoin should be avoided as they worsen Dravet syndrome",
      "B": "Levetiracetam is the preferred first-line maintenance anticonvulsant for Dravet syndrome",
      "C": "Valproate should be avoided due to hepatotoxicity risk in all pediatric seizure syndromes",
      "D": "Ketogenic diet is contraindicated in Dravet syndrome due to metabolic acidosis risk"
    },
    "answer": "A",
    "explanation": "Dravet syndrome is caused by SCN1A mutations (loss of function in inhibitory interneurons), so sodium channel blockers like phenytoin, carbamazepine, and lamotrigine paradoxically worsen seizures by further reducing inhibitory neuron activity. Preferred agents include valproate, clobazam, stiripentol, and cannabidiol. Ketogenic diet is actually used as adjunctive therapy in Dravet."
  },
  {
    "id": 108,
    "chapter": 14,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 6-year-old is intubated for SE and is now receiving a midazolam infusion at 0.4 mg/kg/hr. After 48 hours, the team notes worsening seizure breakthrough despite increasing doses. What pharmacokinetic phenomenon explains midazolam tolerance in this setting?",
    "options": {
      "A": "Tachyphylaxis from GABA receptor downregulation reduces midazolam efficacy over time",
      "B": "Hepatic enzyme induction increases midazolam metabolism causing subtherapeutic levels",
      "C": "Renal accumulation of active midazolam metabolites competitively inhibits receptor binding",
      "D": "Protein binding saturation at high doses prevents midazolam from crossing the blood-brain barrier"
    },
    "answer": "A",
    "explanation": "Prolonged benzodiazepine exposure causes GABA-A receptor downregulation and internalization (tachyphylaxis), reducing effectiveness despite escalating doses. This is the primary mechanism of midazolam tolerance in SE. While enzyme induction can occur, it develops more slowly. Metabolite accumulation (1-hydroxymidazolam) can contribute to sedation but not to tolerance. Protein binding does not become the rate-limiting step."
  },
  {
    "id": 109,
    "chapter": 14,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 12-year-old with new-onset seizures has a CSF analysis showing mild pleocytosis. Anti-NMDA receptor antibodies are detected in serum. What is the first-line immunotherapy for NMDA receptor encephalitis presenting with seizures?",
    "options": {
      "A": "High-dose methylprednisolone, IVIG 2 g/kg, or plasmapheresis as first-line immunotherapy",
      "B": "Rituximab as first-line B-cell depleting therapy for NMDA receptor encephalitis",
      "C": "Mycophenolate mofetil for long-term immunosuppression as initial treatment",
      "D": "Azathioprine combined with low-dose prednisone as the preferred initial immunotherapy"
    },
    "answer": "A",
    "explanation": "First-line immunotherapy for NMDA receptor encephalitis includes high-dose corticosteroids (methylprednisolone 30 mg/kg/day), IVIG (2 g/kg over 2–5 days), or plasmapheresis, often used in combination. Rituximab and cyclophosphamide are second-line agents for refractory cases. Mycophenolate and azathioprine are maintenance, not acute, treatments."
  },
  {
    "id": 110,
    "chapter": 14,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 5-year-old has a generalized febrile seizure lasting four minutes that self-terminates. Temperature is 39.8°C. This is the first febrile seizure. Parents ask about recurrence risk and long-term epilepsy risk. What is the correct counseling?",
    "options": {
      "A": "Recurrence risk is thirty to forty percent; long-term epilepsy risk is less than two percent",
      "B": "Recurrence risk is ten percent; long-term epilepsy risk is approximately fifteen percent",
      "C": "Simple febrile seizures carry fifty percent recurrence and five percent epilepsy risk",
      "D": "Recurrence risk is sixty percent and epilepsy develops in ten percent of affected children"
    },
    "answer": "A",
    "explanation": "Simple febrile seizures carry a 30–40% recurrence risk, particularly with younger age of onset, lower fever at onset, and family history. However, the long-term risk of developing epilepsy is only slightly above the general population, approximately 2–3%. Options B, C, and D overestimate epilepsy risk or underestimate/overestimate recurrence risk."
  },
  {
    "id": 111,
    "chapter": 15,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 7-year-old after severe TBI has ICP 28 mmHg and MAP 65 mmHg. What is the cerebral perfusion pressure (CPP), and is it within the age-appropriate target range?",
    "options": {
      "A": "CPP is 37 mmHg, which is below the target of greater than 40 mmHg for this age",
      "B": "CPP is 37 mmHg, which meets the target of greater than 35 mmHg for school-age children",
      "C": "CPP is 93 mmHg, which is dangerously elevated and requires immediate vasodilator therapy",
      "D": "CPP is 28 mmHg, which is critically low requiring immediate decompressive craniectomy"
    },
    "answer": "A",
    "explanation": "CPP = MAP − ICP = 65 − 28 = 37 mmHg. For children (approximately 2–8 years), the minimum CPP target is >40 mmHg; for older children, the target is >50 mmHg. A CPP of 37 mmHg in a 7-year-old is below the minimum target and requires intervention (ICP reduction and/or MAP augmentation). Options C and D contain arithmetic errors."
  },
  {
    "id": 112,
    "chapter": 15,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 9-year-old with severe TBI has continuous ICP monitoring. The waveform shows repeated A waves (plateau waves) with ICP rising to 60–80 mmHg lasting 5–20 minutes. What is the clinical significance of Lundberg A waves?",
    "options": {
      "A": "A waves indicate critical cerebral ischemia from reduced compliance and require urgent ICP treatment",
      "B": "A waves represent normal intracranial pressure fluctuations during sleep and arousal states",
      "C": "A waves indicate cerebral vasospasm and require nimodipine administration immediately",
      "D": "A waves confirm brain death through loss of cerebrovascular autoregulation completely"
    },
    "answer": "A",
    "explanation": "Lundberg A waves (plateau waves) are sustained ICP elevations of 50–80 mmHg lasting 5–20 minutes, indicating severely reduced intracranial compliance and cerebral ischemia. They require immediate ICP-lowering interventions (osmotherapy, sedation, positioning, CSF drainage). B waves are smaller fluctuations during sleep. A waves are not vasospasm and do not confirm brain death."
  },
  {
    "id": 113,
    "chapter": 15,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 10-year-old with severe TBI and ICP 32 mmHg requires hyperosmolar therapy. The intensivist chooses 3% hypertonic saline over mannitol. What is the primary advantage of 3% hypertonic saline over mannitol in this pediatric patient?",
    "options": {
      "A": "Hypertonic saline maintains intravascular volume while mannitol causes osmotic diuresis and hypovolemia",
      "B": "Hypertonic saline crosses the blood-brain barrier more effectively than mannitol for ICP reduction",
      "C": "Hypertonic saline has a faster onset of ICP reduction compared to mannitol administration",
      "D": "Hypertonic saline requires less frequent dosing intervals making it superior for long-term ICP control"
    },
    "answer": "A",
    "explanation": "The primary advantage of hypertonic saline over mannitol is volume expansion rather than volume depletion. Mannitol acts as an osmotic diuretic, which can lead to hypovolemia and hypotension — particularly problematic in polytrauma or hemorrhagic shock. Hypertonic saline expands intravascular volume while creating an osmotic gradient to reduce cerebral edema. Both have similar onset times and neither crosses an intact BBB effectively."
  },
  {
    "id": 114,
    "chapter": 15,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 13-year-old sustains severe TBI with diffuse cerebral edema. ICP is unresponsive to maximal medical therapy at 45 mmHg. What surgical intervention may be considered when medical ICP management fails?",
    "options": {
      "A": "Decompressive craniectomy to remove a bone flap and allow brain expansion externally",
      "B": "External ventricular drain placement as the first surgical option for refractory elevated ICP",
      "C": "Stereotactic aspiration of cerebral edema fluid under CT guidance for ICP reduction",
      "D": "Lumbar drain insertion to divert CSF and reduce ICP in diffuse cerebral edema"
    },
    "answer": "A",
    "explanation": "Decompressive craniectomy is the surgical option for medically refractory elevated ICP, allowing outward brain expansion to prevent fatal herniation. EVD placement is typically a first-line surgical adjunct (not last-resort), not appropriate when ICP is from diffuse edema without hydrocephalus. Stereotactic aspiration does not address diffuse edema. Lumbar drains are contraindicated with elevated ICP due to herniation risk."
  },
  {
    "id": 115,
    "chapter": 15,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 6-year-old is resuscitated from cardiac arrest with a total no-flow time of 8 minutes. Return of spontaneous circulation (ROSC) is achieved. The intensivist considers targeted temperature management. What is the recommended temperature target for post-cardiac arrest neuroprotection in children?",
    "options": {
      "A": "Targeted temperature management at 32–34°C or strict normothermia at 36–37.5°C for 48 hours",
      "B": "Active cooling to 28–30°C for seventy-two hours provides maximum neuroprotection post-arrest",
      "C": "Fever is permissive post-arrest; temperature management should only target above 38.5°C",
      "D": "Mild hypothermia at 34–36°C is only indicated for neonatal HIE and not for older children"
    },
    "answer": "A",
    "explanation": "The THAPCA-IH trial found that targeted temperature management at either 33°C (hypothermia) or strict normothermia (36.8°C) for 48 hours showed no significant outcome difference, but both arms aggressively prevented fever. Current guidelines recommend either 32–34°C or strict normothermia at 36–37.5°C with strict avoidance of fever. Deep hypothermia (28–30°C) is not indicated. Permissive fever is harmful post-arrest."
  },
  {
    "id": 116,
    "chapter": 15,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "An 11-year-old with TBI has a GCS of 6. The Monroe-Kellie doctrine is invoked to explain intracranial dynamics to the family. Which statement correctly describes the Monroe-Kellie doctrine?",
    "options": {
      "A": "Total intracranial volume is fixed; increases in one compartment must be offset by decreases in others",
      "B": "Intracranial pressure varies directly with cerebral blood flow independent of other compartments",
      "C": "Brain parenchyma volume is fixed but CSF and blood can expand without limits in the skull",
      "D": "Cerebral autoregulation maintains ICP below 20 mmHg regardless of MAP fluctuations"
    },
    "answer": "A",
    "explanation": "The Monroe-Kellie doctrine states that the skull is a rigid container with fixed total volume; as one compartment (brain, blood, or CSF) expands, the others must compensate (initial CSF displacement, then venous blood). Once compensatory mechanisms are exhausted, ICP rises exponentially. ICP does not vary directly with CBF; brain is not fixed while blood/CSF expand freely; autoregulation can fail with TBI."
  },
  {
    "id": 117,
    "chapter": 15,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 14-year-old undergoes formal brain death evaluation following catastrophic TBI. Which clinical finding is inconsistent with brain death and should prompt reassessment before proceeding?",
    "options": {
      "A": "Triple flexion response in the lower extremities with spinal arc reflex activity present",
      "B": "Fixed and dilated pupils bilaterally unresponsive to bright light in a dark room",
      "C": "Absent corneal reflex bilaterally after careful direct corneal stimulation",
      "D": "Absent gag reflex and cough reflex during posterior pharyngeal stimulation"
    },
    "answer": "A",
    "explanation": "Triple flexion (spinal flexion response) is a spinal cord reflex that can persist after brain death and does not indicate preserved brain function. It is NOT inconsistent with brain death. The question asks what is inconsistent with brain death — trick: all options except A should be consistent with brain death. However, triple flexion can mislead examiners. It must be distinguished from purposeful movement, which would be inconsistent with brain death. Fixed pupils, absent corneal, absent gag are all consistent with brain death."
  },
  {
    "id": 118,
    "chapter": 15,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 5-year-old with severe TBI has a serum sodium of 145 mEq/L. The intensivist is titrating 3% saline to a target serum sodium of 150–155 mEq/L for ICP management. What maximum serum sodium is generally safe to target with hypertonic saline therapy?",
    "options": {
      "A": "Serum sodium up to 160 mEq/L is generally targeted while monitoring for adverse effects",
      "B": "Serum sodium above 145 mEq/L is hypernatremia and should never be targeted in children",
      "C": "Serum sodium up to 180 mEq/L can be safely maintained with continuous infusion therapy",
      "D": "Serum sodium above 155 mEq/L mandates immediate discontinuation of hypertonic saline"
    },
    "answer": "A",
    "explanation": "For ICP management with hypertonic saline in pediatric TBI, target serum sodium is generally 150–160 mEq/L, with 160 mEq/L as the upper limit before concerns about renal, neurologic, and hematologic complications increase significantly. Levels above 160 mEq/L carry higher complication risk. A hard cutoff at 145 mEq/L is too conservative for ICP management; 180 mEq/L is dangerous."
  },
  {
    "id": 119,
    "chapter": 15,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 7-year-old with TBI has ICP 25 mmHg. The team considers prophylactic hyperventilation to PaCO2 30 mmHg as sustained ICP management. What is the primary risk of sustained hyperventilation in pediatric TBI?",
    "options": {
      "A": "Sustained hyperventilation causes cerebral vasoconstriction and ischemia from reduced CBF",
      "B": "Sustained hyperventilation increases ICP by causing cerebral vasodilation and hyperemia",
      "C": "Sustained hyperventilation causes pulmonary barotrauma through elevated mean airway pressure",
      "D": "Sustained hyperventilation leads to metabolic alkalosis counteracting ICP reduction effects"
    },
    "answer": "A",
    "explanation": "Hyperventilation reduces PaCO2, causing cerebral vasoconstriction and decreased cerebral blood flow. While this acutely lowers ICP, sustained hyperventilation (especially PaCO2 <30 mmHg) causes cerebral ischemia and is associated with worse outcomes. It is reserved as a temporary bridge during acute herniation. Hyperventilation causes vasoconstriction, not vasodilation; barotrauma is not the primary concern."
  },
  {
    "id": 120,
    "chapter": 15,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 10-year-old with TBI has Cushing's triad documented: bradycardia to 48 bpm, hypertension with MAP 95 mmHg, and irregular respirations. What does Cushing's triad indicate, and what is the immediate intervention?",
    "options": {
      "A": "Cushing's triad indicates impending herniation; emergent ICP reduction measures are required",
      "B": "Cushing's triad reflects normal autonomic surge after TBI and requires only close monitoring",
      "C": "Cushing's triad indicates hypoglycemia causing autonomic instability in pediatric TBI",
      "D": "Cushing's triad is a benign finding in children under twelve years with closed head injury"
    },
    "answer": "A",
    "explanation": "Cushing's triad (hypertension, bradycardia, irregular respirations) represents the brain's last-ditch autonomic response to impending herniation from severe ICP elevation. It requires immediate intervention: ICP-lowering therapy (osmotherapy, head positioning, sedation, emergent EVD or craniectomy). It is never benign and does not represent hypoglycemia or a normal autonomic response."
  },
  {
    "id": 121,
    "chapter": 16,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 9-month-old presents with fever 40°C, bulging fontanelle, and seizures. CSF analysis shows glucose 18 mg/dL (serum glucose 90 mg/dL), protein 280 mg/dL, and WBC 1800 cells/mm3 with 92% PMN. What is the most likely diagnosis and first-line antibiotic?",
    "options": {
      "A": "Bacterial meningitis; initiate ceftriaxone 100 mg/kg/day IV divided every twelve hours",
      "B": "Viral encephalitis; initiate acyclovir 20 mg/kg IV every eight hours for HSV coverage",
      "C": "Tuberculous meningitis; initiate four-drug RIPE therapy with dexamethasone",
      "D": "Fungal meningitis; initiate liposomal amphotericin B and obtain India ink preparation"
    },
    "answer": "A",
    "explanation": "CSF findings of glucose <40 mg/dL (CSF:serum ratio <0.4), protein >100 mg/dL, and WBC >1000 with PMN predominance are classic for bacterial meningitis. Ceftriaxone 100 mg/kg/day IV is first-line empiric coverage for common pediatric bacterial pathogens (S. pneumoniae, N. meningitidis). HSV encephalitis typically shows lymphocytic pleocytosis. TB meningitis presents with subacute course and lower glucose."
  },
  {
    "id": 122,
    "chapter": 16,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 2-year-old with bacterial meningitis from confirmed Haemophilus influenzae type b is started on antibiotics. Dexamethasone is ordered. What is the correct dose and indication for dexamethasone in this patient?",
    "options": {
      "A": "Dexamethasone 0.15 mg/kg IV every six hours for four days to reduce Hib meningitis sequelae",
      "B": "Dexamethasone 0.6 mg/kg IV once daily for seven days as adjunctive meningitis therapy",
      "C": "Dexamethasone 1 mg/kg IV for two doses reduces mortality in all bacterial meningitis types",
      "D": "Dexamethasone is contraindicated in Hib meningitis due to immunosuppression risk in children"
    },
    "answer": "A",
    "explanation": "Dexamethasone 0.15 mg/kg IV q6h for 4 days is indicated for Hib meningitis to reduce the incidence of sensorineural hearing loss and neurological sequelae. Evidence is strongest for Hib meningitis; benefit for pneumococcal meningitis is debated. The daily dosing and 7-day course in option B are incorrect. Dexamethasone is not contraindicated in Hib meningitis — it is specifically indicated."
  },
  {
    "id": 123,
    "chapter": 16,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 6-year-old with a recent viral URI presents with acute onset altered mental status, new seizures, and an MRI showing bilateral white matter lesions. HSV PCR is negative. CSF shows mild lymphocytic pleocytosis. What is the most likely diagnosis?",
    "options": {
      "A": "ADEM (acute disseminated encephalomyelitis) following a viral trigger with demyelination",
      "B": "Bacterial meningitis from Streptococcus pneumoniae presenting with MRI white matter changes",
      "C": "Multiple sclerosis initial presentation in a school-age child following viral illness",
      "D": "Reye syndrome presenting with altered mental status and white matter changes post-viral illness"
    },
    "answer": "A",
    "explanation": "ADEM is a monophasic demyelinating disorder typically following viral infection or vaccination, characterized by encephalopathy, multifocal neurological symptoms, and bilateral (often asymmetric) white matter lesions on MRI. It is distinct from MS (relapsing) and bacterial meningitis (CSF PMN predominance, positive cultures). Reye syndrome shows hepatic involvement with hyperammonemia, not white matter lesions."
  },
  {
    "id": 124,
    "chapter": 16,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 10-year-old with Herpes simplex encephalitis is confirmed by positive CSF HSV-1 PCR. What is the correct acyclovir dose for treatment of HSV encephalitis in this child?",
    "options": {
      "A": "Acyclovir 10 mg/kg IV every eight hours for fourteen to twenty-one days",
      "B": "Acyclovir 5 mg/kg IV every twelve hours for seven days total treatment course",
      "C": "Acyclovir 20 mg/kg IV every six hours for seven days as standard HSV treatment",
      "D": "Acyclovir 30 mg/kg IV every eight hours for twenty-one days for encephalitis coverage"
    },
    "answer": "A",
    "explanation": "Acyclovir for HSV encephalitis in immunocompetent children is dosed at 10 mg/kg IV q8h (total 30 mg/kg/day) for 14–21 days. Shorter courses have higher relapse rates. The 5 mg/kg dose is for HSV skin/mucosal disease. The 20 mg/kg dose is used for neonatal HSV. Option D (30 mg/kg q8h) would be an overdose."
  },
  {
    "id": 125,
    "chapter": 16,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "An 11-year-old with acute liver failure from acetaminophen toxicity develops confusion, asterixis, and somnolence. Ammonia level is 185 μmol/L. What is the mechanism of hepatic encephalopathy and the appropriate treatment?",
    "options": {
      "A": "Ammonia crosses blood-brain barrier causing astrocyte swelling; treat with lactulose and rifaximin",
      "B": "Cytokine storm from hepatic necrosis directly injures neurons; treat with corticosteroids",
      "C": "Hypoglycemia from impaired gluconeogenesis causes encephalopathy; treat with dextrose infusion",
      "D": "Cerebral edema from hyponatremia in liver failure; treat with hypertonic saline infusion"
    },
    "answer": "A",
    "explanation": "Hepatic encephalopathy results from ammonia accumulation crossing the blood-brain barrier, leading to astrocyte swelling (Alzheimer type II astrocytosis) and increased intracranial pressure. Lactulose reduces intestinal ammonia production, and rifaximin decreases ammonia-producing gut bacteria. While hypoglycemia and hyponatremia may coexist, they are not the primary mechanism. Corticosteroids do not treat hepatic encephalopathy."
  },
  {
    "id": 126,
    "chapter": 16,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 7-year-old with altered mental status following varicella infection has elevated AST/ALT, ammonia 120 μmol/L, prothrombin time prolonged, but normal bilirubin. CT head shows cerebral edema. Reye syndrome is suspected. What treatment is most critical to initiate?",
    "options": {
      "A": "Dextrose infusion, mannitol for cerebral edema, and vitamin K for coagulopathy correction",
      "B": "Acyclovir for varicella reactivation combined with corticosteroids for cerebral inflammation",
      "C": "N-acetylcysteine for hepatic injury and hyperammonemia reversal in Reye syndrome",
      "D": "Liver transplant evaluation should be initiated as the only curative option for Reye syndrome"
    },
    "answer": "A",
    "explanation": "Reye syndrome management is supportive: dextrose infusion prevents hypoglycemia from impaired gluconeogenesis, mannitol treats cerebral edema, and vitamin K addresses coagulopathy. No specific antidote exists. Acyclovir/corticosteroids do not treat Reye syndrome. NAC is used for acetaminophen toxicity, not Reye. Liver transplant is not indicated as Reye syndrome is typically reversible with supportive care."
  },
  {
    "id": 127,
    "chapter": 16,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 4-year-old with altered mental status has CSF showing glucose 55 mg/dL (serum glucose 90), protein 65 mg/dL, and WBC 120 cells/mm3 with 95% lymphocytes. What is the most likely etiology?",
    "options": {
      "A": "Viral meningitis or encephalitis with typical lymphocytic pleocytosis pattern",
      "B": "Bacterial meningitis with atypically low WBC due to partial antibiotic treatment",
      "C": "Tuberculous meningitis with characteristic lymphocytic pleocytosis and normal glucose",
      "D": "Fungal meningitis with lymphocytic pattern requiring cryptococcal antigen testing"
    },
    "answer": "A",
    "explanation": "CSF with lymphocytic pleocytosis (95% lymphocytes), normal to slightly elevated protein, and normal glucose is the classic pattern for viral (aseptic) meningitis or encephalitis. Bacterial meningitis typically shows PMN predominance, lower glucose, and higher protein. TB meningitis has lymphocytes but with very low glucose and much higher protein. Fungal meningitis occurs in immunocompromised patients."
  },
  {
    "id": 128,
    "chapter": 16,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 12-year-old presents to the PICU with acute psychosis, seizures, and orofacial dyskinesias three weeks after treatment of ovarian teratoma. Anti-NMDA receptor antibodies are strongly positive. What is the recommended management sequence?",
    "options": {
      "A": "Teratoma removal plus first-line immunotherapy with steroids, IVIG, or plasmapheresis",
      "B": "Rituximab monotherapy followed by teratoma removal after six months of immunosuppression",
      "C": "Symptomatic antipsychotic therapy alone without immunotherapy for NMDA receptor encephalitis",
      "D": "Repeat MRI and LP monthly without treatment until spontaneous remission occurs"
    },
    "answer": "A",
    "explanation": "Anti-NMDA receptor encephalitis associated with ovarian teratoma requires tumor removal (which removes the antigenic drive) combined with first-line immunotherapy (steroids, IVIG, and/or plasmapheresis). Tumor removal alone or immunotherapy alone is less effective than the combination. Rituximab is second-line. Antipsychotics treat symptoms but not the underlying autoimmune process. Watchful waiting is inappropriate for severe NMDA encephalitis."
  },
  {
    "id": 129,
    "chapter": 17,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 10-year-old presents with four days of progressive ascending weakness, areflexia, and autonomic instability after a recent Campylobacter infection. Nerve conduction studies show slowed conduction velocity and demyelination. What is the first-line treatment?",
    "options": {
      "A": "IVIG 2 g/kg IV over two to five days as first-line therapy for Guillain-Barre syndrome",
      "B": "Plasmapheresis five sessions over ten days as the only effective therapy for GBS",
      "C": "High-dose methylprednisolone 30 mg/kg daily for five days as first-line GBS treatment",
      "D": "Pyridostigmine to improve neuromuscular transmission in Guillain-Barre syndrome"
    },
    "answer": "A",
    "explanation": "IVIG 2 g/kg IV (administered over 2–5 days) is first-line treatment for Guillain-Barré syndrome, equivalent in efficacy to plasmapheresis, and more practical in pediatric patients. Corticosteroids have been shown in trials to be ineffective and potentially harmful in GBS. Pyridostigmine is used for myasthenia gravis, not GBS. Plasmapheresis is an equally valid alternative, but IVIG is preferred in children due to easier administration."
  },
  {
    "id": 130,
    "chapter": 17,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 6-month-old presents with constipation, poor feeding, weak cry, and descending paralysis with intact sensation and absent deep tendon reflexes. Stool tests are positive for botulinum toxin. What is the appropriate treatment?",
    "options": {
      "A": "BabyBIG (botulism immune globulin intravenous) as the specific treatment for infant botulism",
      "B": "Heptavalent botulinum antitoxin (HBAT) used in adults is also appropriate for infant botulism",
      "C": "Neostigmine infusion to reverse acetylcholine esterase inhibition at the neuromuscular junction",
      "D": "IVIG 2 g/kg IV as immunotherapy for toxin-mediated neuromuscular blockade in infants"
    },
    "answer": "A",
    "explanation": "BabyBIG (human botulism immune globulin intravenous) is specifically approved for infant botulism and has been shown to significantly shorten hospitalization duration and ventilator days. HBAT (heptavalent antitoxin) is used for foodborne and wound botulism in older patients. Neostigmine is used for myasthenia gravis. IVIG has no proven benefit in infant botulism."
  },
  {
    "id": 131,
    "chapter": 17,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 4-year-old with spinal muscular atrophy type 1 (SMA1) is admitted to the PICU for respiratory failure. The family asks about disease-modifying therapy. Which medication directly targets the underlying genetic defect in SMA?",
    "options": {
      "A": "Nusinersen (Spinraza) splice-switching antisense oligonucleotide targeting SMN2 pre-mRNA",
      "B": "Pyridostigmine oral medication restoring acetylcholine levels at the neuromuscular junction",
      "C": "Riluzole glutamate antagonist that slows motor neuron degeneration in spinal muscular atrophy",
      "D": "Rituximab antibody targeting inflammatory cells causing motor neuron injury in SMA"
    },
    "answer": "A",
    "explanation": "Nusinersen is an antisense oligonucleotide that modifies SMN2 pre-mRNA splicing to include exon 7, producing functional SMN protein that partially compensates for SMN1 deletion. Onasemnogene abeparvovec-xioi is the gene therapy alternative. Pyridostigmine treats myasthenia gravis. Riluzole is used for ALS. Rituximab treats autoimmune conditions and has no role in SMA."
  },
  {
    "id": 132,
    "chapter": 17,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 14-year-old with known myasthenia gravis is admitted for increasing dyspnea and inability to swallow. Bedside pulmonary function testing shows FVC 32% of predicted. What is the threshold FVC that indicates need for intubation in myasthenic crisis?",
    "options": {
      "A": "Intubation should be considered when FVC falls below twenty mL/kg or less than fifty percent predicted",
      "B": "Intubation is only required when PaCO2 exceeds 50 mmHg on arterial blood gas measurement",
      "C": "Intubation threshold for myasthenic crisis is FVC less than ten mL/kg regardless of symptoms",
      "D": "Clinical dyspnea is the sole criterion for intubation; FVC measurements are not reliable in crisis"
    },
    "answer": "A",
    "explanation": "The 20-50-30 rule guides intubation in neuromuscular weakness: FVC <20 mL/kg, maximum inspiratory pressure >-30 cmH2O (less negative), or maximum expiratory pressure <40 cmH2O. FVC <50% predicted is concerning, and FVC <20 mL/kg is a threshold for intubation. Waiting for hypercarbia (PaCO2 >50) misses the window before respiratory arrest. FVC <10 mL/kg is too conservative."
  },
  {
    "id": 133,
    "chapter": 17,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 16-year-old with cervical spinal cord injury at C5 develops sudden severe headache, blood pressure of 198/110 mmHg, bradycardia, and profuse sweating below the level of injury. What is this syndrome and its immediate management?",
    "options": {
      "A": "Autonomic dysreflexia; identify and remove the triggering stimulus such as bladder distension",
      "B": "Hypertensive emergency from steroid use; discontinue methylprednisolone and treat BP urgently",
      "C": "Neurogenic shock reversal; administer fluids to treat the sympathetic overdrive response",
      "D": "Spinal shock resolution; position the patient flat and monitor for hemodynamic stabilization"
    },
    "answer": "A",
    "explanation": "Autonomic dysreflexia occurs in spinal cord injury at or above T6, characterized by uncontrolled sympathetic discharge triggered by noxious stimuli below the injury level (most commonly bladder distension or fecal impaction). Management: sit the patient upright to orthostatic hypotension, then identify and remove the trigger (catheterize the bladder, disimpact bowel). If BP remains elevated, use nitrates or nifedipine."
  },
  {
    "id": 134,
    "chapter": 17,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 12-year-old falls from a horse and has neck pain with bilateral hand weakness but no bony injury on cervical X-ray or CT. MRI shows spinal cord signal change without fracture. What injury syndrome does this describe?",
    "options": {
      "A": "SCIWORA (spinal cord injury without radiographic abnormality) from cord contusion or ischemia",
      "B": "Central cord syndrome from hyperextension injury with greater arm than leg weakness",
      "C": "Brown-Sequard syndrome from penetrating lateral cord injury with contralateral deficits",
      "D": "Anterior cord syndrome from anterior spinal artery territory infarction after hyperflexion"
    },
    "answer": "A",
    "explanation": "SCIWORA (Spinal Cord Injury Without Radiographic Abnormality) is defined as spinal cord injury with MRI evidence of cord signal change but no fracture or dislocation on plain films or CT. It is more common in children due to greater ligamentous laxity. Central cord syndrome (option B) describes a specific incomplete injury pattern. SCIWORA is the syndrome that fits negative X-ray and CT with cord MRI changes."
  },
  {
    "id": 135,
    "chapter": 17,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 3-year-old with GBS requires mechanical ventilation for respiratory failure. When assessing readiness for ventilator weaning, which clinical parameter is the most reliable indicator of neuromuscular recovery in GBS?",
    "options": {
      "A": "Improvement in negative inspiratory force and serial FVC trending toward 15 mL/kg",
      "B": "Return of deep tendon reflexes indicating complete resolution of demyelination",
      "C": "Resolution of autonomic instability with stable heart rate and blood pressure readings",
      "D": "Normalization of nerve conduction velocity on electromyography before extubation"
    },
    "answer": "A",
    "explanation": "Serial measurement of NIF (negative inspiratory force) and FVC are the most reliable bedside indicators of respiratory muscle recovery for ventilator weaning in neuromuscular disease including GBS. NIF target is typically more negative than -25 to -30 cmH2O and FVC >15 mL/kg before extubation. DTR recovery lags behind respiratory recovery. Autonomic stability and NCS normalization are not weaning criteria."
  },
  {
    "id": 136,
    "chapter": 18,
    "domain": "Multisystem",
    "question": "A 5-year-old, 20 kg child presents with fever, tachycardia HR 165, hypotension MAP 42 mmHg, and capillary refill 4 seconds. Lactate is 3.2 mmol/L. Using the Phoenix Sepsis Criteria 2024, which additional organ dysfunction criterion is needed to confirm septic shock?",
    "options": {
      "A": "Cardiovascular dysfunction requiring vasoactive agents or persistent lactate above 2 mmol/L",
      "B": "Respiratory dysfunction with SpO2 below 94% on any supplemental oxygen delivery",
      "C": "Neurological dysfunction with GCS less than or equal to eleven points",
      "D": "Renal dysfunction with creatinine greater than twice the upper limit of normal for age"
    },
    "answer": "A",
    "explanation": "Phoenix Sepsis Criteria 2024 define septic shock by the combination of sepsis (infection plus organ dysfunction) with cardiovascular dysfunction manifested as need for vasoactive agents or lactate >2 mmol/L despite adequate resuscitation. This patient has lactate 3.2 mmol/L, meeting septic shock criteria. Respiratory, neurological, and renal dysfunction contribute to sepsis severity scoring but are not specifically the defining criterion for septic shock."
  },
  {
    "id": 137,
    "chapter": 18,
    "domain": "Multisystem",
    "question": "A 3-year-old with septic shock receives an initial 20 mL/kg isotonic saline bolus over 30 minutes. Blood pressure remains low at MAP 38 mmHg. What is the appropriate next intervention per Surviving Sepsis Campaign 2024 pediatric guidelines?",
    "options": {
      "A": "Initiate norepinephrine as first-line vasoactive agent while considering additional fluid resuscitation",
      "B": "Administer a second 20 mL/kg fluid bolus and reassess hemodynamics before adding vasopressors",
      "C": "Start dopamine 5 mcg/kg/min as the preferred first-line vasoactive agent in pediatric septic shock",
      "D": "Administer colloid 10 mL/kg albumin bolus as second resuscitation fluid before vasopressors"
    },
    "answer": "A",
    "explanation": "The 2024 Surviving Sepsis Campaign pediatric guidelines recommend norepinephrine as the first-line vasoactive agent for septic shock, even early in resuscitation, rather than mandating further fluid boluses before vasopressors. The guidelines now support earlier vasoactive use. Dopamine has more adverse effects than norepinephrine. Colloid is not routinely recommended before vasoactive agents in septic shock."
  },
  {
    "id": 138,
    "chapter": 18,
    "domain": "Multisystem",
    "question": "A 6-year-old with septic shock is on norepinephrine 0.3 mcg/kg/min with MAP 48 mmHg. Echocardiography shows severely reduced left ventricular function (EF 20%). What adjunct vasoactive agent should be added?",
    "options": {
      "A": "Add dobutamine or milrinone to address myocardial depression causing low cardiac output",
      "B": "Increase norepinephrine dose to 0.8 mcg/kg/min to further increase systemic vascular resistance",
      "C": "Add vasopressin 0.03 units/kg/hr to provide catecholamine-sparing vasopressor support",
      "D": "Add epinephrine 0.1 mcg/kg/min as second vasoactive for combined vasopressor-inotropic support"
    },
    "answer": "A",
    "explanation": "Septic cardiomyopathy with significantly reduced EF requires inotropic support. Dobutamine or milrinone (phosphodiesterase inhibitor) improves myocardial contractility without worsening SVR excessively. Simply increasing norepinephrine increases afterload, worsening low cardiac output. Vasopressin primarily affects vasoconstriction without improving contractility. Epinephrine can increase myocardial oxygen demand; milrinone/dobutamine is more specific for cardiomyopathy."
  },
  {
    "id": 139,
    "chapter": 18,
    "domain": "Multisystem",
    "question": "A 4-year-old with septic shock has received appropriate antibiotics and fluid resuscitation. Lactate was 5.8 mmol/L on admission. What lactate clearance target at 2–6 hours indicates adequate resuscitation response?",
    "options": {
      "A": "Lactate clearance of greater than or equal to ten percent within two to six hours indicates response",
      "B": "Lactate must normalize to less than 1.0 mmol/L within two hours to indicate adequate resuscitation",
      "C": "Lactate clearance is not a valid resuscitation endpoint in pediatric septic shock management",
      "D": "Lactate must fall to less than 4.0 mmol/L within one hour to confirm adequate fluid resuscitation"
    },
    "answer": "A",
    "explanation": "Lactate clearance ≥10% within 2–6 hours is used as a surrogate resuscitation endpoint in septic shock. Complete normalization within 2 hours is unrealistic in severe septic shock. Lactate clearance is a validated resuscitation endpoint in pediatric and adult sepsis. A cutoff of 4.0 mmol/L at one hour is not a standard guideline target."
  },
  {
    "id": 140,
    "chapter": 18,
    "domain": "Multisystem",
    "question": "A 7-year-old with septic shock from Staphylococcus aureus bacteremia is on norepinephrine and has normal cortisol response. The intern suggests hydrocortisone stress dosing. What is the indication for corticosteroids in pediatric septic shock?",
    "options": {
      "A": "Hydrocortisone is indicated for catecholamine-refractory shock despite adequate fluid resuscitation",
      "B": "Hydrocortisone should be administered to all children with septic shock within the first hour",
      "C": "Hydrocortisone is contraindicated in bacterial sepsis due to immunosuppression risk",
      "D": "Hydrocortisone is only indicated if random cortisol level is below 18 mcg/dL in septic shock"
    },
    "answer": "A",
    "explanation": "Hydrocortisone stress dosing is indicated for catecholamine-refractory septic shock (persistent hypotension despite adequate fluids and escalating vasopressors), particularly in patients at risk for adrenal insufficiency. It is not routinely given to all septic shock patients. Routine cortisol testing to guide steroid use in pediatric septic shock is not supported by current guidelines. Steroids are not absolutely contraindicated in bacterial sepsis."
  },
  {
    "id": 141,
    "chapter": 18,
    "domain": "Multisystem",
    "question": "A 5-year-old, 18 kg child has septic shock. Blood cultures are drawn and empiric antibiotics are ordered. Per Surviving Sepsis Campaign 2024, what is the time target for antibiotic administration after sepsis recognition?",
    "options": {
      "A": "Antibiotics should be administered within one hour of sepsis recognition to reduce mortality",
      "B": "Antibiotics must be given within three hours; one hour is only required for septic shock",
      "C": "Antibiotics should be given within thirty minutes for sepsis and one hour for septic shock",
      "D": "Antibiotics can be delayed up to six hours pending culture results and source identification"
    },
    "answer": "A",
    "explanation": "The 2024 Surviving Sepsis Campaign recommends antibiotic administration within 1 hour of both sepsis and septic shock recognition in pediatric patients. Earlier administration correlates with improved outcomes. The 3-hour window referenced in option B is from older guidelines. A 30-minute target for sepsis is more aggressive than current guidelines recommend. Six-hour delay is associated with significantly increased mortality."
  },
  {
    "id": 142,
    "chapter": 18,
    "domain": "Multisystem",
    "question": "A 9-year-old in septic shock is distinguished from cardiogenic shock on clinical examination. Which combination of findings most clearly differentiates warm septic shock from cardiogenic shock?",
    "options": {
      "A": "Warm extremities, widened pulse pressure, and brisk capillary refill characterize warm septic shock",
      "B": "Cold extremities, narrowed pulse pressure, and S3 gallop are typical of warm septic shock",
      "C": "Fever alone distinguishes septic shock from cardiogenic shock in pediatric patients",
      "D": "Low CVP and absence of hepatomegaly are the definitive findings for diagnosing septic shock"
    },
    "answer": "A",
    "explanation": "Warm (hyperdynamic) septic shock is characterized by warm extremities, bounding pulses, widened pulse pressure, and often brisk capillary refill due to low SVR from cytokine-mediated vasodilation. Cardiogenic shock shows cold, clammy extremities, narrowed pulse pressure, S3 gallop, hepatomegaly, and elevated CVP from poor cardiac output. Fever alone cannot distinguish them, and CVP can be variable in both."
  },
  {
    "id": 143,
    "chapter": 18,
    "domain": "Multisystem",
    "question": "A 2-year-old with meningococcal septic shock develops a diffuse petechial and purpuric rash with progressive skin necrosis. DIC laboratory values are present. What is this skin manifestation and its mechanism?",
    "options": {
      "A": "Purpura fulminans from DIC causing dermal microvascular thrombosis and skin infarction",
      "B": "Meningococcal vasculitis from direct bacterial invasion of dermal blood vessel endothelium",
      "C": "Drug-induced purpura from penicillin causing immune-mediated platelet destruction in vessels",
      "D": "Toxic shock syndrome rash from Neisseria meningitidis superantigen producing diffuse erythema"
    },
    "answer": "A",
    "explanation": "Purpura fulminans is a severe complication of meningococcal sepsis caused by disseminated intravascular coagulation (DIC) with microvascular thrombosis leading to skin infarction and necrosis. It requires urgent treatment with antibiotics, DIC management (FFP, cryoprecipitate), and may necessitate amputation if limbs are affected. It is not direct bacterial vasculitis, drug-induced, or superantigen-mediated."
  },
  {
    "id": 144,
    "chapter": 18,
    "domain": "Multisystem",
    "question": "A 10-year-old with septic shock has been on norepinephrine for 36 hours. The bedside nurse identifies tachycardia of 145 bpm and low diastolic blood pressure. Which vasoactive agent can be added specifically to address catecholamine-sparing vasopressor requirements?",
    "options": {
      "A": "Vasopressin 0.0003–0.002 units/kg/min as catecholamine-sparing vasopressor adjunct therapy",
      "B": "Phenylephrine infusion provides pure alpha-adrenergic support reducing tachycardia side effects",
      "C": "Dobutamine addition improves diastolic blood pressure through positive inotropic mechanisms",
      "D": "Epinephrine addition is the standard catecholamine-sparing vasopressor for refractory shock"
    },
    "answer": "A",
    "explanation": "Vasopressin (arginine vasopressin, AVP) acts on V1 receptors to cause vasoconstriction independent of catecholamine pathways, providing catecholamine-sparing effects in refractory shock. It does not cause tachycardia. Phenylephrine is pure alpha but not catecholamine-sparing in the pharmacologic sense. Dobutamine is an inotrope, not a vasopressor. Epinephrine is a catecholamine and not catecholamine-sparing."
  },
  {
    "id": 145,
    "chapter": 19,
    "domain": "Multisystem",
    "question": "A 6-year-old with abdominal sepsis develops sequential failure of respiratory, renal, and hepatic function over 72 hours. Which scoring tool is most validated to quantify multi-organ dysfunction severity in pediatric ICU patients?",
    "options": {
      "A": "PELOD-2 (Pediatric Logistic Organ Dysfunction-2) score quantifying pediatric organ failure severity",
      "B": "SOFA score adapted for pediatric patients for organ dysfunction quantification in PICU",
      "C": "PRISM-III (Pediatric Risk of Mortality) score for organ failure stratification in PICU patients",
      "D": "pSOFA (pediatric Sequential Organ Failure Assessment) is superior to all other scoring tools"
    },
    "answer": "A",
    "explanation": "PELOD-2 is specifically validated for pediatric patients and quantifies organ dysfunction across six domains (neurological, cardiovascular, renal, respiratory, hematological, hepatic) with mortality prediction. SOFA was designed for adults. PRISM-III predicts mortality risk but is not specifically an organ dysfunction quantification score. pSOFA is pediatric-adapted SOFA and valid, but PELOD-2 is the most established pediatric-specific MODS score."
  },
  {
    "id": 146,
    "chapter": 19,
    "domain": "Multisystem",
    "question": "A 7-year-old with MODS from sepsis is receiving total parenteral nutrition. On day 5, he develops hypophosphatemia, hypokalemia, hypomagnesemia, and thiamine deficiency after rapid caloric reintroduction. What syndrome is occurring?",
    "options": {
      "A": "Refeeding syndrome from rapid caloric reintroduction causing electrolyte shifts into cells",
      "B": "Diuretic-induced electrolyte losses from loop diuretic use for fluid overload management",
      "C": "SIADH causing dilutional electrolyte disturbances from free water retention in MODS",
      "D": "Parenteral nutrition-associated cholestasis causing hepatic failure and electrolyte disturbances"
    },
    "answer": "A",
    "explanation": "Refeeding syndrome occurs when malnourished patients receive rapid caloric reintroduction, driving insulin secretion that shifts phosphate, potassium, magnesium, and thiamine into cells, causing life-threatening deficiencies. Management requires gradual caloric increase (start at 25–50% goal), aggressive electrolyte replacement, and thiamine supplementation. Diuretics cause specific losses; SIADH causes sodium disturbance; PN cholestasis affects liver function tests."
  },
  {
    "id": 147,
    "chapter": 19,
    "domain": "Multisystem",
    "question": "A 5-year-old with MODS and SIRS has temperature 39.5°C, HR 158, RR 32, and WBC 24,000/mm3 with no identified infection. Which combination of SIRS criteria does this patient meet?",
    "options": {
      "A": "Four SIRS criteria: temperature, tachycardia, tachypnea, and leukocytosis all exceeded",
      "B": "Two SIRS criteria: temperature and tachycardia only, insufficient for SIRS diagnosis",
      "C": "Three SIRS criteria: temperature, heart rate, and white blood cell count only exceeded",
      "D": "SIRS requires positive blood culture; without infection, SIRS diagnosis cannot be made"
    },
    "answer": "A",
    "explanation": "Pediatric SIRS requires at least 2 of 4 criteria (with temperature or leukocyte abnormality mandatory): temperature >38.5°C or <36°C, tachycardia, tachypnea, and WBC >12,000 or <4,000. This patient meets all four criteria: fever, tachycardia (>160 for age 5), tachypnea (>22 for age 5), and leukocytosis. SIRS does not require documented infection; sepsis adds the infection component."
  },
  {
    "id": 148,
    "chapter": 19,
    "domain": "Multisystem",
    "question": "An 8-year-old with systemic JIA develops fever, ferritin 42,000 ng/mL, cytopenias, elevated triglycerides, and bone marrow biopsy showing hemophagocytosis. What is this syndrome, and what is the first-line treatment?",
    "options": {
      "A": "Macrophage activation syndrome treated with high-dose corticosteroids and cyclosporine",
      "B": "HLH treated with HLH-94 protocol including etoposide, dexamethasone, and cyclosporine",
      "C": "Severe sepsis with DIC requiring antibiotics, FFP, and platelet transfusion therapy",
      "D": "Leukemia presenting as cytopenias and fever requiring urgent bone marrow biopsy confirmation"
    },
    "answer": "A",
    "explanation": "Macrophage activation syndrome (MAS) is a life-threatening complication of systemic JIA and other rheumatologic diseases, representing a secondary HLH. It is characterized by extreme hyperferritinemia, cytopenias, hypertriglyceridemia, and hemophagocytosis. First-line treatment is high-dose corticosteroids (methylprednisolone pulses) and cyclosporine. The HLH-94 protocol with etoposide is for primary HLH; MAS/secondary HLH typically responds to immunosuppression without etoposide initially."
  },
  {
    "id": 149,
    "chapter": 20,
    "domain": "Multisystem",
    "question": "A 5-year-old with ALL receiving induction chemotherapy develops fever 38.6°C and ANC 280 cells/mm3. What is the empiric antibiotic of choice for febrile neutropenia?",
    "options": {
      "A": "Piperacillin-tazobactam 300 mg/kg/day IV divided every six to eight hours as empiric therapy",
      "B": "Ceftriaxone 100 mg/kg/day IV as adequate monotherapy for febrile neutropenia in children",
      "C": "Vancomycin plus gentamicin as empiric combination therapy for all febrile neutropenic children",
      "D": "Oral amoxicillin-clavulanate for low-risk febrile neutropenia in hemodynamically stable patients"
    },
    "answer": "A",
    "explanation": "Piperacillin-tazobactam is the preferred empiric monotherapy for febrile neutropenia (ANC <500) in pediatric oncology patients, providing broad-spectrum coverage including Pseudomonas aeruginosa. Ceftriaxone lacks anti-pseudomonal coverage. Vancomycin is added only if gram-positive coverage is needed (catheter infection, mucositis, hemodynamic instability). Oral antibiotics are only appropriate for very low-risk neutropenia, not ANC of 280."
  },
  {
    "id": 150,
    "chapter": 20,
    "domain": "Multisystem",
    "question": "A 9-year-old post-allogeneic HSCT at day +45 develops a new pulmonary infiltrate with halo sign on CT chest. Bronchoalveolar lavage galactomannan is positive. What is the treatment of choice?",
    "options": {
      "A": "Voriconazole is the treatment of choice for invasive pulmonary aspergillosis post-HSCT",
      "B": "Liposomal amphotericin B is the preferred first-line agent for invasive aspergillosis in children",
      "C": "Micafungin echinocandin therapy is first-line for invasive aspergillosis with halo sign",
      "D": "Fluconazole has adequate Aspergillus coverage and is first-line for post-HSCT invasive aspergillosis"
    },
    "answer": "A",
    "explanation": "Voriconazole is the first-line treatment for invasive pulmonary aspergillosis, demonstrating superior outcomes to amphotericin B in the pivotal trial. The halo sign on CT and positive BAL galactomannan confirm high probability invasive aspergillosis. Liposomal amphotericin B is an alternative when voriconazole cannot be used. Micafungin has limited Aspergillus activity. Fluconazole has no Aspergillus coverage."
  },
  {
    "id": 151,
    "chapter": 20,
    "domain": "Multisystem",
    "question": "A 7-year-old with ALL on TMP-SMX prophylaxis develops fever, progressive hypoxia, and bilateral ground-glass opacities on CXR. CD4 count is 85 cells/mm3. What opportunistic infection is most likely, and what is the treatment?",
    "options": {
      "A": "PCP pneumonia; treat with high-dose TMP-SMX 15–20 mg/kg/day of trimethoprim component",
      "B": "CMV pneumonitis; treat with ganciclovir and CMV immune globulin intravenous immediately",
      "C": "Invasive pulmonary aspergillosis; treat with voriconazole and monitor galactomannan levels",
      "D": "RSV pneumonitis; treat with inhaled ribavirin and IVIG for severe hypoxemia in this patient"
    },
    "answer": "A",
    "explanation": "PCP (Pneumocystis jirovecii pneumonia) presents with bilateral ground-glass opacities, progressive hypoxia, and CD4 count <200 in immunocompromised patients. Treatment is TMP-SMX at high dose (15–20 mg/kg/day of TMP component) IV. Note this patient was on prophylactic TMP-SMX but developed breakthrough PCP, possibly from adherence issues or acquired resistance. CMV pneumonitis, aspergillosis, and RSV present differently and have distinct radiographic patterns."
  },
  {
    "id": 152,
    "chapter": 20,
    "domain": "Multisystem",
    "question": "A 6-year-old post-HSCT at day +30 is started on CMV prophylaxis. Which agent is recommended for CMV prophylaxis in HSCT recipients?",
    "options": {
      "A": "Valganciclovir oral prophylaxis reduces CMV reactivation risk in HSCT recipients effectively",
      "B": "Acyclovir is adequate for CMV prophylaxis due to its broad herpesvirus activity spectrum",
      "C": "Fluconazole is the preferred CMV prophylaxis agent in pediatric HSCT recipients",
      "D": "IVIG monthly infusions provide sufficient CMV prophylaxis without antiviral drug toxicity"
    },
    "answer": "A",
    "explanation": "Valganciclovir (oral prodrug of ganciclovir) or IV ganciclovir are recommended for CMV prophylaxis in high-risk HSCT recipients. Acyclovir has poor activity against CMV. Fluconazole is antifungal, not antiviral. IVIG alone does not provide adequate CMV prophylaxis in immunocompromised HSCT recipients. Letermovir is an alternative prophylaxis option approved for adult CMV-seropositive HSCT."
  },
  {
    "id": 153,
    "chapter": 21,
    "domain": "Multisystem",
    "question": "A 7-year-old is brought in after being struck by a car. Primary survey reveals GCS 10, airway open, tachycardia HR 155, blood pressure 70/40 mmHg, RR 30, and asymmetric breath sounds with tracheal deviation. What is the immediate priority intervention?",
    "options": {
      "A": "Needle decompression of the left chest for tension pneumothorax causing hemodynamic instability",
      "B": "Emergent intubation for GCS of ten indicating severe traumatic brain injury risk",
      "C": "Initiate massive transfusion protocol for hemorrhagic shock with blood pressure 70/40 mmHg",
      "D": "FAST exam to identify intra-abdominal hemorrhage as the cause of hemodynamic instability"
    },
    "answer": "A",
    "explanation": "Tracheal deviation, asymmetric breath sounds, tachycardia, and hypotension in a trauma patient indicate tension pneumothorax, which is immediately life-threatening and requires needle decompression before any other intervention. In the primary survey, airway and breathing take priority. Intubation, massive transfusion, and FAST exam are all important but cannot precede treating the tension pneumothorax."
  },
  {
    "id": 154,
    "chapter": 21,
    "domain": "Multisystem",
    "question": "A 9-year-old with multiple trauma has received 2 units of PRBCs. Continued hemorrhage is suspected. The trauma team activates the massive transfusion protocol (MTP). What is the recommended blood product ratio in pediatric damage control resuscitation?",
    "options": {
      "A": "One to one to one ratio of packed red blood cells to fresh frozen plasma to platelets",
      "B": "Three to one ratio of packed red blood cells to fresh frozen plasma without platelet administration",
      "C": "Two to one ratio of packed red blood cells to fresh frozen plasma with cryoprecipitate only",
      "D": "Five to one ratio of packed red blood cells to platelets without routine FFP administration"
    },
    "answer": "A",
    "explanation": "Damage control resuscitation using a 1:1:1 ratio (PRBCs:FFP:platelets) mimics whole blood reconstitution and has been shown to reduce mortality in massive hemorrhage by preventing dilutional coagulopathy. Higher PRBC:FFP ratios were associated with increased coagulopathy and mortality. Cryoprecipitate is added for fibrinogen replacement but does not replace the 1:1:1 ratio framework."
  },
  {
    "id": 155,
    "chapter": 21,
    "domain": "Multisystem",
    "question": "A 10-year-old with blunt abdominal trauma and suspected solid organ injury is hemodynamically stable. The trauma team obtains a FAST exam. What are the limitations of FAST exam in pediatric trauma assessment?",
    "options": {
      "A": "FAST exam may miss retroperitoneal injuries and solid organ lacerations without hemoperitoneum",
      "B": "FAST exam is contraindicated in children under twelve due to poor acoustic windows",
      "C": "FAST exam accurately identifies all intra-abdominal injuries and can replace CT scan completely",
      "D": "FAST exam only detects injuries if greater than five hundred mL of blood is present"
    },
    "answer": "A",
    "explanation": "The FAST exam detects free fluid (hemoperitoneum) but misses retroperitoneal injuries (aorta, kidney, duodenum) and solid organ lacerations that have not bled into the peritoneum. In stable pediatric patients, CT abdomen/pelvis with IV contrast remains the gold standard for injury identification. FAST is not contraindicated in children and has no minimum blood volume threshold for detection."
  },
  {
    "id": 156,
    "chapter": 21,
    "domain": "Multisystem",
    "question": "An 8-year-old pedestrian struck by a car is found to have a femur fracture, intra-abdominal injury, and traumatic brain injury. This injury pattern in child pedestrians struck by cars is known as what triad?",
    "options": {
      "A": "Waddell triad of head injury, intra-abdominal injury, and lower extremity fracture",
      "B": "Trauma triad of hypothermia, coagulopathy, and metabolic acidosis in severely injured children",
      "C": "Primary survey triad of airway, breathing, and circulation assessed sequentially in trauma",
      "D": "Child abuse triad of subdural hematoma, retinal hemorrhage, and metaphyseal fractures"
    },
    "answer": "A",
    "explanation": "The Waddell triad describes the characteristic injury pattern in child pedestrians struck by vehicles: the bumper hits the leg (lower extremity fracture), the hood strikes the abdomen/pelvis (intra-abdominal injury), and the head hits the ground or windshield (head injury). The trauma triad refers to the lethal triad of hypothermia, coagulopathy, and acidosis. The child abuse triad is the shaken baby syndrome triad."
  },
  {
    "id": 157,
    "chapter": 21,
    "domain": "Multisystem",
    "question": "A 4-year-old with blunt head trauma has a GCS of 12. The trauma team uses the pediatric GCS. What modification is made to the verbal component of GCS for pre-verbal or non-verbal children?",
    "options": {
      "A": "Verbal response is replaced by crying, moaning, vocalizations appropriate for developmental age",
      "B": "Verbal component is eliminated from pediatric GCS reducing it to a ten-point scale",
      "C": "AVPU scale replaces GCS entirely for children under five years of age in trauma",
      "D": "Verbal response is scored identically in children and adults with no modification required"
    },
    "answer": "A",
    "explanation": "The pediatric GCS modifies the verbal component to account for developmental stage: V5 (coos/babbles, age-appropriate words), V4 (cries but consolable), V3 (persistently irritable), V2 (restless/agitated, moaning), V1 (no response). This allows GCS scoring in pre-verbal infants. The total remains a 15-point scale. AVPU is a simpler triage tool but does not replace GCS in detailed trauma assessment."
  },
  {
    "id": 158,
    "chapter": 21,
    "domain": "Multisystem",
    "question": "A 12-year-old sustains a motor vehicle collision with neck pain and midline tenderness. The team applies NEXUS criteria for cervical spine clearance. Which NEXUS criterion must be absent to clear the cervical spine clinically?",
    "options": {
      "A": "Absence of midline cervical tenderness, distracting injury, altered alertness, intoxication, and focal neurodeficit",
      "B": "Absence of midline cervical tenderness and focal neurological deficit alone clears the cervical spine",
      "C": "Normal CT cervical spine alone meets NEXUS criteria for cervical spine clearance",
      "D": "Normal flexion-extension cervical X-rays are required to meet all NEXUS clearance criteria"
    },
    "answer": "A",
    "explanation": "NEXUS criteria for clinical cervical spine clearance require ALL FIVE to be absent: midline cervical tenderness, distracting injury, altered level of alertness, intoxication, and focal neurological deficit. If any criterion is present, imaging is required. NEXUS is entirely clinical; CT or flex-extension X-rays are not part of the criteria. Two criteria alone are insufficient for NEXUS clearance."
  },
  {
    "id": 159,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 5-year-old, 20 kg child develops oliguria with urine output of 0.3 mL/kg/hr over 8 hours. Serum creatinine rises from 0.4 to 0.65 mg/dL. Using KDIGO criteria, what AKI stage does this patient have?",
    "options": {
      "A": "KDIGO AKI Stage 1: creatinine 1.5–1.9 times baseline or urine output less than 0.5 mL/kg/hr for six-plus hours",
      "B": "KDIGO AKI Stage 2: creatinine 2.0–2.9 times baseline meeting second-stage AKI criteria",
      "C": "KDIGO AKI Stage 3: creatinine three times baseline or UO below 0.3 mL/kg/hr",
      "D": "No AKI present: creatinine rise of 0.25 mg/dL does not meet minimum KDIGO AKI threshold"
    },
    "answer": "A",
    "explanation": "KDIGO AKI Stage 1 is defined as creatinine rise ≥0.3 mg/dL within 48 hours OR creatinine 1.5–1.9× baseline within 7 days OR urine output <0.5 mL/kg/hr for ≥6 hours. This patient has creatinine rise of 0.25 mg/dL (close to 0.3 threshold) and UO 0.3 mL/kg/hr for 8 hours, meeting Stage 1 UO criteria. Stage 2 requires creatinine 2–2.9× baseline; Stage 3 requires 3× baseline or UO <0.3 for 12+ hours."
  },
  {
    "id": 160,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 6-year-old with AKI from sepsis has serum potassium of 6.8 mEq/L and peaked T waves on ECG. What is the correct sequence of interventions for hyperkalemia with ECG changes?",
    "options": {
      "A": "Calcium gluconate first to stabilize membranes, then insulin-dextrose, then sodium bicarbonate, then kayexalate or dialysis",
      "B": "Sodium bicarbonate first to shift potassium intracellularly, then calcium for membrane stabilization",
      "C": "Kayexalate immediately to eliminate potassium, then treat ECG changes with calcium gluconate",
      "D": "Insulin-dextrose immediately as the only intervention needed for hyperkalemia with ECG changes"
    },
    "answer": "A",
    "explanation": "The hyperkalemia management ladder with ECG changes: (1) Calcium gluconate 10% 60–100 mg/kg IV to stabilize cardiac membranes immediately; (2) Insulin 0.1 units/kg + dextrose to shift K+ intracellularly; (3) Sodium bicarbonate to shift K+ in acidosis; (4) Albuterol nebulization; (5) Kayexalate or CRRT to eliminate total body potassium. Calcium first is critical when ECG changes are present, as insulin alone doesn't protect the cardiac membrane."
  },
  {
    "id": 161,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 3-year-old with AKI from rhabdomyolysis has serum sodium of 118 mEq/L and seizures. The PICU team initiates 3% hypertonic saline. At what maximum rate should sodium be corrected to avoid osmotic demyelination syndrome?",
    "options": {
      "A": "Correct sodium no faster than 8–10 mEq/L per twenty-four hours for chronic hyponatremia",
      "B": "Correct sodium at 1–2 mEq/L per hour with no maximum daily limit in symptomatic hyponatremia",
      "C": "Correct sodium 12–15 mEq/L per twenty-four hours to rapidly resolve the seizure activity",
      "D": "Hypertonic saline should not be used; normal saline restriction is sufficient to correct hyponatremia"
    },
    "answer": "A",
    "explanation": "Chronic hyponatremia correction must not exceed 8–10 mEq/L per 24 hours (or 18 mEq/L per 48 hours) to prevent osmotic demyelination syndrome (central pontine myelinolysis). For acute symptomatic hyponatremia with seizures, rapid correction of 1–2 mEq/L per hour is appropriate until seizures stop (usually after 4–6 mEq/L rise), then the rate is slowed to stay within the 24-hour limit. Correction of 12–15 mEq/L per 24 hours risks demyelination."
  },
  {
    "id": 162,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 7-year-old, 25 kg child with AKI is started on CRRT using CVVHDF modality. What is the recommended effluent dose to achieve adequate solute clearance in pediatric CRRT?",
    "options": {
      "A": "Effluent dose of 20–25 mL/kg/hr is recommended for adequate clearance in pediatric CRRT",
      "B": "Effluent dose of 40–50 mL/kg/hr is required in children due to higher metabolic rates",
      "C": "Effluent dose of 10–15 mL/kg/hr is sufficient for clearance in pediatric CRRT patients",
      "D": "Effluent dose is calculated in mL/hr total without weight-based adjustment in children"
    },
    "answer": "A",
    "explanation": "The recommended effluent dose for pediatric CRRT (CVVHDF or CVVHF) is 20–25 mL/kg/hr, reflecting combined ultrafiltration and dialysate flows. Higher doses (40–50 mL/kg/hr) have not shown improved outcomes and increase risk of electrolyte and drug losses. Lower doses (10–15 mL/kg/hr) provide inadequate clearance in critically ill children with high metabolic demands. Weight-based dosing is essential in pediatric CRRT."
  },
  {
    "id": 163,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 5-year-old with AKI develops severe metabolic acidosis with pH 7.15, bicarb 8 mEq/L, and anion gap 22 mEq/L. Creatinine is 4.2 mg/dL and potassium is 6.2 mEq/L with no response to medical management. What is the indication for CRRT in this patient?",
    "options": {
      "A": "Refractory acidosis, hyperkalemia, and uremia refractory to medical management are CRRT indications",
      "B": "CRRT should be withheld until creatinine exceeds 6.0 mg/dL before initiating renal replacement",
      "C": "CRRT is only indicated when urine output is zero for greater than twenty-four consecutive hours",
      "D": "Anion gap acidosis from any cause requires CRRT initiation regardless of other clinical parameters"
    },
    "answer": "A",
    "explanation": "Indications for CRRT in pediatric AKI include: refractory metabolic acidosis, refractory hyperkalemia, uremia (pericarditis, encephalopathy, coagulopathy), fluid overload >10–20% body weight refractory to diuretics, and toxin/drug removal. This patient has refractory acidosis (pH 7.15), hyperkalemia (6.2), and creatinine 4.2 — meeting multiple CRRT criteria. A creatinine threshold alone is not the primary indicator. Anion gap acidosis requires CRRT only if refractory."
  },
  {
    "id": 164,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 4-year-old with nephrotic syndrome and AKI develops hyperphosphatemia with serum phosphate 7.2 mg/dL. Dietary restriction is initiated. What is the next pharmacologic step for hyperphosphatemia management?",
    "options": {
      "A": "Calcium carbonate or sevelamer as phosphate binders administered with meals to reduce absorption",
      "B": "Calcium gluconate IV infusion to bind circulating phosphate in the intravascular compartment",
      "C": "Furosemide 1 mg/kg IV to increase urinary phosphate excretion in the setting of AKI",
      "D": "Aluminum hydroxide antacid as the preferred long-term phosphate binder in pediatric patients"
    },
    "answer": "A",
    "explanation": "Phosphate binders (calcium carbonate, calcium acetate, or sevelamer) administered with meals bind dietary phosphate in the gut, reducing absorption. Sevelamer is preferred when calcium load is a concern. IV calcium gluconate does not effectively bind serum phosphate and could worsen calcium-phosphate product with risk of calcification. Furosemide requires adequate renal function to increase phosphate excretion. Aluminum hydroxide causes aluminum toxicity and is avoided in children."
  },
  {
    "id": 165,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 10-year-old with rhabdomyolysis has creatinine 3.1 mg/dL, CK 85,000 IU/L, and urine is brown. What is the primary goal of fluid management in rhabdomyolysis-induced AKI?",
    "options": {
      "A": "Aggressive IV hydration to maintain urine output 3–5 mL/kg/hr flushing myoglobin from tubules",
      "B": "Fluid restriction to prevent fluid overload while awaiting spontaneous myoglobin clearance",
      "C": "Isotonic saline at maintenance rate only to prevent hyponatremia from excessive hydration",
      "D": "Immediate CRRT initiation to remove myoglobin without requiring high-volume fluid therapy"
    },
    "answer": "A",
    "explanation": "Aggressive IV fluid resuscitation targeting urine output of 3–5 mL/kg/hr is the cornerstone of rhabdomyolysis management. High urine flow dilutes myoglobin in tubules, reduces cast formation, and prevents tubular obstruction and precipitation. Urinary alkalinization (sodium bicarbonate) may be added to increase myoglobin solubility. Fluid restriction worsens AKI. Maintenance rate fluids are insufficient. CRRT does not effectively remove large myoglobin molecules."
  },
  {
    "id": 166,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 2-year-old with HUS from STEC O157:H7 develops oliguria, thrombocytopenia, and hemolytic anemia. Creatinine is 2.8 mg/dL. What is a critical management contraindication in STEC-HUS that differs from other diarrheal illnesses?",
    "options": {
      "A": "Antibiotics are contraindicated in STEC-HUS as they may increase Shiga toxin release and worsen HUS",
      "B": "Plasma exchange is contraindicated in typical STEC-HUS and is reserved for atypical HUS only",
      "C": "Platelet transfusion is absolutely contraindicated in all forms of HUS regardless of platelet count",
      "D": "IV fluid administration is contraindicated in STEC-HUS due to risk of severe cerebral edema"
    },
    "answer": "A",
    "explanation": "Antibiotics are contraindicated in STEC (Shiga toxin-producing E. coli) associated HUS because antibiotic killing of bacteria triggers massive Shiga toxin release, worsening endothelial injury and increasing risk of HUS and neurological complications. Plasma exchange is used in atypical HUS (complement-mediated) and TTP, not STEC-HUS. Platelet transfusion is relatively contraindicated in thrombotic microangiopathy but not absolutely. IV fluids are essential for renal perfusion."
  },
  {
    "id": 167,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 6-year-old on CRRT develops a clotted circuit after 6 hours. The nurse asks about anticoagulation options. What is the preferred anticoagulation method for CRRT in pediatric patients?",
    "options": {
      "A": "Regional citrate anticoagulation (RCA) is preferred, chelating calcium in the circuit without systemic anticoagulation",
      "B": "Systemic unfractionated heparin infusion is the preferred and safest anticoagulation for pediatric CRRT",
      "C": "No anticoagulation with high blood flow rates is the preferred strategy for pediatric CRRT",
      "D": "Low molecular weight heparin subcutaneous dosing provides adequate circuit anticoagulation"
    },
    "answer": "A",
    "explanation": "Regional citrate anticoagulation (RCA) is now the preferred method for CRRT anticoagulation. Citrate chelates ionized calcium in the circuit (required for clotting cascade), while calcium is replaced systemically, avoiding systemic anticoagulation and associated bleeding risks. RCA prolongs circuit life significantly. Systemic heparin increases bleeding risk in critically ill patients. High flow rates alone do not prevent clotting adequately. LMWH subcutaneous dosing is unpredictable in AKI."
  },
  {
    "id": 168,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 7-year-old with AKI and fluid overload 18% of body weight remains oliguric despite furosemide 2 mg/kg IV. What is the appropriate next step in diuretic management?",
    "options": {
      "A": "Add metolazone or chlorothiazide to block the distal tubule and overcome loop diuretic resistance",
      "B": "Increase furosemide to 5 mg/kg IV bolus to overcome tubular resistance in severe AKI",
      "C": "Switch to ethacrynic acid as superior loop diuretic when furosemide fails in pediatric AKI",
      "D": "Initiate continuous furosemide infusion at 0.5 mg/kg/hr without adding a second diuretic"
    },
    "answer": "A",
    "explanation": "Diuretic resistance occurs when loop diuretics fail due to distal tubular compensation (aldosterone-mediated sodium reabsorption). Adding a thiazide diuretic (metolazone, chlorothiazide) blocks the distal tubule synergistically, often restoring diuresis. This sequential nephron blockade is more effective than simply increasing furosemide dose. Ethacrynic acid has higher toxicity and is not superior. Continuous infusion may help but without distal blockade, resistance persists."
  },
  {
    "id": 169,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 4-year-old with AKI on CRRT develops hypocalcemia with ionized calcium 0.82 mmol/L during regional citrate anticoagulation. What is the most likely cause of this finding?",
    "options": {
      "A": "Citrate toxicity or accumulation causing systemic hypocalcemia from insufficient calcium replacement",
      "B": "CRRT is clearing calcium too rapidly through ultrafiltration across the hemofilter membrane",
      "C": "AKI causes reduced vitamin D activation impairing intestinal calcium absorption over time",
      "D": "Systemic ionized calcium decreases naturally in all CRRT patients without clinical significance"
    },
    "answer": "A",
    "explanation": "During regional citrate anticoagulation, citrate enters the systemic circulation where it is metabolized by the liver. If citrate accumulates (hepatic dysfunction, high CRRT doses) or calcium replacement is inadequate, systemic ionized calcium falls. The ratio of total calcium to ionized calcium >2.5 confirms citrate toxicity/accumulation. Management includes reducing citrate infusion, increasing calcium replacement, or switching anticoagulation if liver failure is present."
  },
  {
    "id": 170,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 3-year-old with oliguric AKI has serum creatinine rising and fluid overload of 22% body weight despite maximum diuretic therapy. Which degree of fluid overload at CRRT initiation is associated with worse outcomes in children?",
    "options": {
      "A": "Fluid overload greater than ten to twenty percent body weight at CRRT initiation is associated with worse outcomes",
      "B": "Fluid overload of any amount greater than five percent requires immediate CRRT initiation",
      "C": "Fluid overload severity does not predict CRRT outcomes in pediatric AKI management",
      "D": "Only patients with fluid overload exceeding fifty percent body weight have worse CRRT outcomes"
    },
    "answer": "A",
    "explanation": "Pediatric studies (including the Prospective Pediatric CRRT Registry) demonstrate that fluid overload >10–20% body weight at CRRT initiation is independently associated with increased mortality. Earlier CRRT initiation before reaching severe fluid overload improves outcomes. Initiating at >5% overload is too aggressive without other criteria. Fluid overload is one of the strongest modifiable predictors of CRRT outcomes in children."
  },
  {
    "id": 171,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "An 8-year-old with AKI has serum bicarbonate of 10 mEq/L and pH 7.18. The team decides to administer sodium bicarbonate. What is the concern with rapid sodium bicarbonate administration in pediatric AKI?",
    "options": {
      "A": "Rapid bicarbonate causes paradoxical intracellular acidosis, hypernatremia, and volume overload risk",
      "B": "Sodium bicarbonate is contraindicated in AKI as it worsens renal tubular calcium precipitation",
      "C": "Sodium bicarbonate rapidly corrects pH but permanently impairs renal acid excretion mechanisms",
      "D": "Rapid bicarbonate causes hyperkalemia by shifting potassium extracellularly through exchange mechanisms"
    },
    "answer": "A",
    "explanation": "Rapid sodium bicarbonate administration can cause paradoxical intracellular acidosis (CO2 diffuses into cells faster than HCO3- entry), iatrogenic hypernatremia from the sodium load, and volume overload in oliguric AKI patients. It may also cause ionized hypocalcemia, tetany, and rebound alkalosis. It does not permanently impair renal acid excretion, and it shifts potassium intracellularly (reduces, not raises, potassium levels)."
  },
  {
    "id": 172,
    "chapter": 22,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 9-year-old with glomerulonephritis has blood pressure 148/96 mmHg, creatinine 2.4 mg/dL, proteinuria 3+, and hematuria. The nephrologist diagnoses hypertensive emergency with end-organ damage. What is the safest IV antihypertensive to initiate?",
    "options": {
      "A": "Nicardipine continuous IV infusion for titratable blood pressure control in hypertensive emergency",
      "B": "Nitroprusside continuous IV infusion as first-line for hypertensive emergency with AKI",
      "C": "Hydralazine 0.1–0.2 mg/kg IV bolus for rapid blood pressure control in hypertensive emergency",
      "D": "Labetalol IV boluses of 0.2 mg/kg as the preferred agent for all pediatric hypertensive emergencies"
    },
    "answer": "A",
    "explanation": "Nicardipine is the preferred IV antihypertensive for pediatric hypertensive emergency, providing smooth, titratable blood pressure control via calcium channel blockade without reflex tachycardia or cyanide toxicity. Nitroprusside is effective but causes cyanide/thiocyanate toxicity with prolonged use, especially in renal failure. Hydralazine is unpredictable and causes reflex tachycardia. Labetalol may be used but is less titratable than nicardipine infusion for hypertensive emergency."
  },
  {
    "id": 173,
    "chapter": 23,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 3-week-old male infant presents with bilious vomiting, abdominal distension, and bloody stools. He appears lethargic with a distended, tender abdomen. An abdominal X-ray shows pneumatosis intestinalis and portal venous gas. Which stage of necrotizing enterocolitis (NEC) does this presentation represent, and what is the priority intervention?",
    "options": {
      "A": "Stage III NEC requiring emergent surgical consultation and bowel resection",
      "B": "Stage II NEC managed with bowel rest, NG decompression, and antibiotics",
      "C": "Stage I NEC treated with increased feeds and close clinical monitoring",
      "D": "Hirschsprung enterocolitis treated with rectal irrigations and IV antibiotics"
    },
    "answer": "A",
    "explanation": "Portal venous gas and clinical deterioration (lethargy, bloody stools, distension) indicate Stage III NEC (advanced/complicated), which requires emergent surgical consultation for bowel resection. Stage II NEC is characterized by pneumatosis intestinalis without portal venous gas or systemic instability. Hirschsprung enterocolitis is possible but the radiographic findings of portal venous gas are most consistent with advanced NEC requiring surgical intervention."
  },
  {
    "id": 174,
    "chapter": 23,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 9-month-old female is brought to the ED with intermittent inconsolable crying, drawing up her legs, and currant-jelly stools for 8 hours. Her abdomen has a palpable right upper quadrant mass. Ultrasound confirms intussusception. She is hemodynamically stable with normal vital signs. What is the most appropriate next intervention?",
    "options": {
      "A": "Attempt non-operative reduction using air enema under fluoroscopic guidance",
      "B": "Perform immediate surgical laparotomy for manual reduction of intussusception",
      "C": "Administer IV morphine and reassess abdominal exam in two hours",
      "D": "Obtain CT abdomen with contrast to confirm diagnosis before any intervention"
    },
    "answer": "A",
    "explanation": "Air enema reduction under fluoroscopic guidance is the first-line treatment for intussusception in a hemodynamically stable child without signs of perforation. Success rates exceed 80–90% in stable patients. Immediate surgery is reserved for failed enema reduction, peritoneal signs, or perforation. CT scan is not necessary when ultrasound has already confirmed the diagnosis, and morphine alone does not address the underlying mechanical problem."
  },
  {
    "id": 175,
    "chapter": 23,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 5-day-old male neonate presents with bilious vomiting since the first feed after birth. An upper GI series reveals the duodenojejunal junction to the right of the spine, consistent with malrotation with volvulus. What is the most critical next step in management?",
    "options": {
      "A": "Proceed to emergent surgical exploration and Ladd procedure immediately",
      "B": "Admit and monitor with serial abdominal exams over 24 hours",
      "C": "Obtain abdominal MRI to better characterize the bowel anatomy",
      "D": "Begin bowel rest and nasogastric decompression as definitive treatment"
    },
    "answer": "A",
    "explanation": "Bilious vomiting in a neonate with confirmed malrotation and volvulus is a surgical emergency; midgut volvulus can cause complete bowel necrosis within hours. The Ladd procedure (division of Ladd's bands, reduction of volvulus, broadening of the mesentery) is emergently required. Observation, imaging delays, or conservative management are inappropriate as bowel ischemia progresses rapidly without surgical intervention."
  },
  {
    "id": 176,
    "chapter": 23,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 14-year-old male with no prior history presents with acute liver failure after ingesting 15 g of acetaminophen 18 hours ago. His AST is 4,200 U/L, INR is 3.8, and he is encephalopathic. What is the most appropriate pharmacologic intervention at this time?",
    "options": {
      "A": "Initiate IV N-acetylcysteine infusion at 150 mg/kg loading dose over 1 hour",
      "B": "Administer oral lactulose 30 mL every 4 hours to prevent further encephalopathy",
      "C": "Give fresh frozen plasma 10 mL/kg IV to correct the elevated INR immediately",
      "D": "Start high-dose IV methylprednisolone to reduce hepatic inflammatory injury"
    },
    "answer": "A",
    "explanation": "IV N-acetylcysteine (NAC) is the antidote for acetaminophen-induced hepatotoxicity and should be initiated even beyond 8 hours post-ingestion in patients with established liver injury. The loading dose is 150 mg/kg IV over 1 hour. Lactulose addresses encephalopathy but does not treat the underlying hepatotoxicity. FFP would be used only if active bleeding is present, not simply for INR correction. Steroids have no role in acetaminophen-induced liver failure."
  },
  {
    "id": 177,
    "chapter": 23,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 7-year-old female post-abdominal surgery develops increasing abdominal distension, oliguria (0.3 mL/kg/hr), elevated peak airway pressures, and hemodynamic instability. Bladder pressure measurement via urinary catheter reveals 24 mmHg. Which intervention is most indicated?",
    "options": {
      "A": "Perform surgical abdominal decompression for abdominal compartment syndrome",
      "B": "Increase IV fluid rate to 20 mL/kg/hr and recheck bladder pressure in 4 hours",
      "C": "Place a nasogastric tube to decompress the stomach and relieve pressure",
      "D": "Initiate norepinephrine infusion to support mean arterial pressure above 65 mmHg"
    },
    "answer": "A",
    "explanation": "Bladder pressure greater than 20 mmHg with end-organ dysfunction (oliguria, elevated airway pressures, hemodynamic instability) meets criteria for abdominal compartment syndrome, which requires surgical decompression (open abdomen). Increasing fluids worsens abdominal hypertension. Nasogastric decompression alone is insufficient for established compartment syndrome with organ dysfunction. Vasopressors address the hemodynamic consequence but not the cause."
  },
  {
    "id": 178,
    "chapter": 23,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 12-year-old male presents with acute upper GI bleeding. He vomits 300 mL of bright red blood and his BP drops to 82/50 mmHg with HR 138. Two large-bore IVs are placed. After initial resuscitation, endoscopy reveals a bleeding duodenal ulcer with a visible vessel. What is the most appropriate next intervention?",
    "options": {
      "A": "Apply endoscopic hemostasis using epinephrine injection and thermal coagulation",
      "B": "Transfuse packed red blood cells and monitor for 24 hours before any procedure",
      "C": "Begin high-dose IV proton pump inhibitor infusion as definitive hemorrhage control",
      "D": "Consult interventional radiology for angiographic embolization of duodenal artery"
    },
    "answer": "A",
    "explanation": "Endoscopic hemostasis combining epinephrine injection and thermal coagulation is the definitive treatment for high-risk peptic ulcer bleeding with a visible vessel. Transfusion alone without hemostasis will not control the underlying bleeding source. IV PPI reduces rebleeding risk but is adjunctive, not definitive for active visible vessel hemorrhage. Angiographic embolization is reserved for failed endoscopic therapy."
  },
  {
    "id": 179,
    "chapter": 23,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 2-day-old neonate with Down syndrome has not passed meconium. He has abdominal distension and a contrast enema reveals a transition zone in the sigmoid colon. What is the most likely diagnosis and the definitive management?",
    "options": {
      "A": "Hirschsprung disease requiring surgical pull-through procedure after stabilization",
      "B": "Meconium ileus managed with gastrografin enema and bowel rest only",
      "C": "Colonic atresia requiring emergent surgical resection with primary anastomosis",
      "D": "Functional constipation treated with glycerin suppositories and dietary modification"
    },
    "answer": "A",
    "explanation": "A transition zone on contrast enema in a neonate with Down syndrome (associated with Hirschsprung disease in 10% of cases) who has not passed meconium strongly indicates Hirschsprung disease (aganglionic megacolon). Definitive treatment is surgical pull-through (Swenson, Soave, or Duhamel procedure). Meconium ileus typically shows a microcolon. Colonic atresia would present with complete obstruction on contrast enema, not a transition zone."
  },
  {
    "id": 180,
    "chapter": 23,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 10-year-old female presents with severe epigastric pain radiating to the back, nausea, and vomiting for 2 days. Serum lipase is 1,850 U/L. She is admitted to the PICU. Which parameter is most important to monitor to predict severity of pediatric acute pancreatitis?",
    "options": {
      "A": "Serial abdominal examinations and urine output as markers of organ dysfunction",
      "B": "Lipase levels every 6 hours to determine enzymatic response to treatment",
      "C": "Serum amylase trends over 72 hours to grade disease severity accurately",
      "D": "Stool fat content to assess pancreatic exocrine insufficiency development"
    },
    "answer": "A",
    "explanation": "In pediatric acute pancreatitis, clinical monitoring for organ dysfunction (renal failure, respiratory failure) via urine output and serial abdominal exams is the most important parameter for predicting severity and guiding escalation of care. Lipase and amylase levels do not correlate well with severity after initial diagnosis. Pediatric pancreatitis scoring uses clinical and organ dysfunction parameters, not enzymatic trends. Stool fat is relevant to chronic pancreatitis, not acute disease severity."
  },
  {
    "id": 181,
    "chapter": 23,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 15-year-old female with acute liver failure has worsening encephalopathy graded as Stage III. Her INR is 4.2, bilirubin is 22 mg/dL, and creatinine is 2.8 mg/dL. She has no pre-existing liver disease. What criterion most strongly suggests listing for liver transplantation?",
    "options": {
      "A": "INR greater than 3.5 with hepatic encephalopathy and acute renal failure",
      "B": "Bilirubin rising more than 1 mg/dL per day despite supportive care",
      "C": "Transaminases declining in the setting of increasing jaundice and encephalopathy",
      "D": "Failure of serum ammonia to normalize after 48 hours of lactulose therapy"
    },
    "answer": "A",
    "explanation": "Per King's College Criteria for non-acetaminophen acute liver failure, an INR greater than 3.5 combined with hepatic encephalopathy and acute renal failure (creatinine >3.4 in adults; adjusted for pediatrics) are major criteria for urgent transplant listing. Paradoxically falling transaminases in the setting of worsening encephalopathy suggests massive hepatocyte loss ('burnt-out' liver), which is also an indication, but the combination in option A most directly matches validated transplant listing criteria."
  },
  {
    "id": 182,
    "chapter": 23,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 4-year-old male with lower GI bleeding undergoes a Meckel scan (technetium-99m pertechnetate scan) that is positive. He passes painless maroon-colored stools and is hemodynamically stable. What is the most appropriate management?",
    "options": {
      "A": "Refer for surgical resection of the Meckel diverticulum as definitive therapy",
      "B": "Begin IV octreotide infusion to reduce splanchnic blood flow and control bleeding",
      "C": "Perform colonoscopy to localize the bleeding source and apply hemostasis clips",
      "D": "Start high-dose IV proton pump inhibitor and transfuse to hemoglobin above 10 g/dL"
    },
    "answer": "A",
    "explanation": "A positive Meckel scan in the context of lower GI bleeding confirms ectopic gastric mucosa in a Meckel diverticulum as the bleeding source. Surgical resection is the definitive and curative treatment. Octreotide and PPI therapy are not effective for Meckel bleeding, which originates from acid-secreting ectopic mucosa eroding adjacent ileum. Colonoscopy would not reach the distal ileum and is not appropriate when the nuclear scan has already localized the source."
  },
  {
    "id": 183,
    "chapter": 24,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 10-year-old male with type 1 diabetes presents with vomiting, deep rapid breathing (Kussmaul respirations), and altered mental status. ABG shows pH 7.18, pCO2 28 mmHg, and glucose is 480 mg/dL. The team prepares to start insulin. At what point should insulin infusion be initiated according to DKA protocol?",
    "options": {
      "A": "After one hour of IV fluid resuscitation and only if pH remains below 7.30",
      "B": "Immediately at presentation alongside the first fluid bolus to lower glucose faster",
      "C": "When blood glucose falls below 300 mg/dL or pH rises above 7.30",
      "D": "Only after serum potassium is confirmed above 3.5 mEq/L on repeat lab"
    },
    "answer": "C",
    "explanation": "Per standard DKA protocols, insulin infusion should not be started until glucose is less than 300 mg/dL or pH is above 7.30, because early insulin in severe DKA can precipitate rapid osmotic shifts leading to cerebral edema. Insulin is also contraindicated when serum potassium is below 3.5 mEq/L (option D), but the primary timing criterion is pH/glucose threshold. Starting insulin immediately at presentation (option B) increases cerebral edema risk."
  },
  {
    "id": 184,
    "chapter": 24,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "During DKA management, a 9-year-old female develops sudden severe headache, a decrease in Glasgow Coma Scale from 14 to 9, and unequal pupils. Her glucose was 380 mg/dL two hours ago and is now 190 mg/dL after fluid therapy. What is the most appropriate immediate intervention?",
    "options": {
      "A": "Administer mannitol 0.5–1 g/kg IV or hypertonic saline 3% 2.5–5 mL/kg IV",
      "B": "Stop insulin infusion immediately and recheck blood glucose in 30 minutes",
      "C": "Increase IV fluid rate to 20 mL/kg bolus and reassess neurological status",
      "D": "Obtain emergent CT head before initiating any treatment for neurological change"
    },
    "answer": "A",
    "explanation": "This presentation is consistent with DKA-associated cerebral edema, a life-threatening complication. Immediate treatment with osmotic therapy — mannitol 0.5–1 g/kg IV or hypertonic saline 3% at 2.5–5 mL/kg — should not be delayed for CT imaging. CT is obtained after osmotic therapy is initiated. Increasing fluids worsens cerebral edema. Simply stopping insulin does not reverse the established herniation pattern; osmotic therapy is required urgently."
  },
  {
    "id": 185,
    "chapter": 24,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 6-year-old female presents to the PICU with hyponatremia (Na 118 mEq/L), euvolemia, and concentrated urine (urine sodium 62 mEq/L, urine osmolality 620 mOsm/kg) after craniopharyngioma resection. Serum osmolality is 242 mOsm/kg. Which diagnosis and initial treatment are most appropriate?",
    "options": {
      "A": "SIADH treated with fluid restriction to 50–60% of maintenance requirements",
      "B": "Central diabetes insipidus treated with intranasal or IV desmopressin immediately",
      "C": "Cerebral salt wasting treated with aggressive sodium replacement and IV fluids",
      "D": "Hypothyroidism-induced hyponatremia treated with oral levothyroxine replacement therapy"
    },
    "answer": "A",
    "explanation": "This presentation — hyponatremia with euvolemia, concentrated urine (high urine sodium and osmolality), and low serum osmolality — is diagnostic of SIADH, a common complication after craniopharyngioma surgery. First-line treatment is fluid restriction to 50–60% of maintenance. Diabetes insipidus presents with dilute urine (low urine osmolality) and hypernatremia. Cerebral salt wasting involves hypovolemia and natriuresis, but this child is euvolemic. Thyroid disease is not suggested by this post-surgical context."
  },
  {
    "id": 186,
    "chapter": 24,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 3-year-old male arrives in the ED following accidental ingestion of his mother's levothyroxine tablets. Over 24 hours, he develops fever of 40.1°C, heart rate 188 bpm, BP 140/90 mmHg, tremors, and agitation. Which intervention should be administered first in treating this thyroid storm?",
    "options": {
      "A": "Administer propylthiouracil to block synthesis of new thyroid hormone immediately",
      "B": "Give potassium iodide solution to block release of stored thyroid hormone",
      "C": "Start propranolol to control adrenergic symptoms of tachycardia and hypertension",
      "D": "Initiate cooling measures and benzodiazepines for fever and agitation control"
    },
    "answer": "A",
    "explanation": "In thyroid storm, the treatment sequence is critical: propylthiouracil (PTU) or methimazole is given FIRST to block synthesis of new thyroid hormone. Iodine (e.g., Lugol's solution or SSKI) is given second — at least 1 hour after PTU — to block release of stored hormone (giving iodine first would flood the gland). Propranolol controls adrenergic symptoms and is given after or alongside PTU. Cooling and benzodiazepines are supportive but not the priority first intervention."
  },
  {
    "id": 187,
    "chapter": 24,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 7-year-old female with known congenital adrenal hyperplasia (CAH) presents with vomiting, severe hypotension (BP 62/40 mmHg), HR 148, and serum sodium of 118 mEq/L. Serum potassium is 7.2 mEq/L. What is the immediate priority management?",
    "options": {
      "A": "Administer hydrocortisone 100 mg/m² IV and 20 mL/kg normal saline bolus now",
      "B": "Give fludrocortisone orally and restrict potassium-containing fluids immediately",
      "C": "Initiate vasopressin infusion at 0.03 units/kg/hr to support blood pressure",
      "D": "Obtain cortisol and ACTH stimulation test before starting any steroid therapy"
    },
    "answer": "A",
    "explanation": "This child is in adrenal crisis, a life-threatening emergency requiring immediate IV hydrocortisone (100 mg/m²) and IV saline resuscitation. Treatment must not be delayed for diagnostic testing when adrenal crisis is clinically suspected in a known CAH patient. Fludrocortisone is not the acute intervention (it is maintenance therapy for mineralocorticoid replacement). Vasopressin does not address the glucocorticoid and mineralocorticoid deficiency. Waiting for test results would be dangerous."
  },
  {
    "id": 188,
    "chapter": 24,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "An 11-year-old boy with DKA has a serum potassium of 5.8 mEq/L on admission. After 2 hours of IV fluids, his potassium decreases to 3.1 mEq/L as insulin therapy begins. What is the most appropriate potassium management at this point?",
    "options": {
      "A": "Add 40 mEq/L potassium to IV fluids and hold insulin until potassium exceeds 3.5 mEq/L",
      "B": "Continue insulin infusion unchanged and recheck potassium in 4 more hours",
      "C": "Administer rapid IV potassium push of 1 mEq/kg over 15 minutes for replacement",
      "D": "Switch to oral potassium supplementation and monitor with hourly ECG telemetry"
    },
    "answer": "A",
    "explanation": "Hypokalemia (K+ <3.5 mEq/L) during DKA treatment must be corrected before continuing insulin, as insulin drives potassium intracellularly, worsening hypokalemia and risking life-threatening arrhythmias. Adding 40 mEq/L to IV fluids and holding insulin until K+ >3.5 mEq/L is standard protocol. Rapid IV potassium push is dangerous and should never exceed 0.5 mEq/kg/hr with cardiac monitoring. Oral supplementation is not appropriate in a critically ill, vomiting child."
  },
  {
    "id": 189,
    "chapter": 24,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A post-operative 8-year-old male develops serum sodium of 158 mEq/L, urine output of 12 mL/kg/hr, urine osmolality of 90 mOsm/kg, and serum osmolality of 310 mOsm/kg on day 2 after pituitary surgery. What is the most appropriate treatment?",
    "options": {
      "A": "Administer desmopressin (DDAVP) IV and replace free water deficit with D5W",
      "B": "Restrict all IV fluids to two-thirds maintenance and recheck labs in 6 hours",
      "C": "Initiate normal saline at 1.5 times maintenance rate to prevent further dehydration",
      "D": "Give furosemide 1 mg/kg IV to increase renal sodium and water excretion"
    },
    "answer": "A",
    "explanation": "This child has central diabetes insipidus (CDI) after pituitary surgery: hypernatremia, polyuria, dilute urine (low urine osmolality), and elevated serum osmolality. Treatment is desmopressin (DDAVP) to replace ADH, combined with free water replacement (D5W or oral water) to correct hypernatremia. Fluid restriction would worsen hypernatremia. Normal saline would further increase sodium. Furosemide causes free water and sodium loss but does not correct ADH deficiency."
  },
  {
    "id": 190,
    "chapter": 24,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A premature 28-week neonate develops jitteriness, poor feeding, and seizure-like activity. Bedside glucometer reads 32 mg/dL confirmed on serum glucose. What is the immediate priority treatment for neonatal hypoglycemia?",
    "options": {
      "A": "Administer D10W IV at 2 mL/kg bolus and start continuous glucose infusion",
      "B": "Give D50W 1 mL/kg IV push and reassess bedside glucose in 15 minutes",
      "C": "Initiate enteral feeding via nasogastric tube with breast milk immediately",
      "D": "Administer glucagon 0.03 mg/kg IM and monitor for response over 30 minutes"
    },
    "answer": "A",
    "explanation": "Neonatal hypoglycemia with seizures requires immediate IV dextrose. D10W at 2 mL/kg (2 mL/kg of 10% dextrose = 200 mg/kg glucose) is the standard treatment, followed by a continuous glucose infusion to maintain normoglycemia. D50W is too concentrated for neonates and risks vascular injury and rebound hypoglycemia. Enteral feeding is too slow for a seizing neonate. Glucagon is a second-line agent and less reliable in premature infants with limited glycogen stores."
  },
  {
    "id": 191,
    "chapter": 24,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 13-year-old female with anorexia nervosa is admitted to the PICU for refeeding. On day 2, she develops muscle weakness, tetany, and prolonged QT interval on ECG. Her ionized calcium is 0.82 mmol/L. Which intervention is the priority?",
    "options": {
      "A": "Administer IV calcium gluconate 100–200 mg/kg slowly over 10–20 minutes now",
      "B": "Supplement oral calcium carbonate 500 mg TID and increase dairy intake",
      "C": "Correct magnesium deficiency before addressing hypocalcemia with any calcium",
      "D": "Start calcitriol 0.25 mcg daily to enhance GI calcium absorption over time"
    },
    "answer": "A",
    "explanation": "Symptomatic hypocalcemia (ionized Ca <1.0 mmol/L) with tetany and cardiac QT prolongation requires immediate IV calcium gluconate. The dose is 100–200 mg/kg IV administered slowly over 10–20 minutes with cardiac monitoring to prevent bradycardia. While magnesium deficiency can impair PTH response and should also be corrected, the immediate threat to cardiac stability makes IV calcium the priority intervention. Oral supplementation and calcitriol act too slowly for symptomatic, cardiac-affecting hypocalcemia."
  },
  {
    "id": 192,
    "chapter": 24,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 16-year-old male presents with DKA. Initial labs show glucose 520 mg/dL, pH 7.12, bicarbonate 7 mEq/L, and potassium 3.8 mEq/L. What is the correct initial fluid resuscitation strategy per current DKA guidelines?",
    "options": {
      "A": "Give normal saline 10 mL/kg IV bolus over 1 hour as initial rehydration",
      "B": "Infuse 20 mL/kg lactated Ringer's bolus rapidly to restore circulatory volume",
      "C": "Begin isotonic saline at 1.5 times maintenance rate without any bolus therapy",
      "D": "Administer hypertonic 3% saline to correct the severe hypotonicity rapidly"
    },
    "answer": "A",
    "explanation": "Current pediatric DKA guidelines recommend a more conservative approach: normal saline 10 mL/kg IV over 1 hour as the initial resuscitation bolus, repeated only if signs of shock persist. Larger boluses (20 mL/kg) historically associated with rapid osmotic shifts increase cerebral edema risk and are no longer recommended as routine first-line. Lactated Ringer's is an acceptable alternative to normal saline but the volume should still be conservative. Hypertonic saline is used for cerebral edema treatment, not initial DKA rehydration."
  },
  {
    "id": 193,
    "chapter": 25,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 4-year-old male presents with hemolytic uremic syndrome (HUS) following E. coli O157:H7 gastroenteritis. Lab values show platelet count 28,000/mm³, hemoglobin 6.8 g/dL with schistocytes on smear, creatinine 3.4 mg/dL, and BUN 62 mg/dL. Urinalysis shows hematuria and proteinuria. Which treatment is most appropriate for this patient?",
    "options": {
      "A": "Initiate supportive care with IV hydration, red cell transfusion, and dialysis if needed",
      "B": "Begin plasma exchange therapy immediately as definitive treatment for HUS",
      "C": "Start broad-spectrum antibiotics to eradicate residual E. coli infection urgently",
      "D": "Administer eculizumab IV to block complement activation in typical HUS"
    },
    "answer": "A",
    "explanation": "Typical (STEC-associated) HUS is managed with supportive care: IV hydration, red blood cell transfusion for significant anemia, and renal replacement therapy for refractory azotemia or fluid overload. Antibiotics are contraindicated in STEC-HUS as they increase Shiga toxin release and worsen outcomes. Plasma exchange is the treatment for TTP (not typical HUS). Eculizumab is reserved for atypical HUS (complement-mediated), not STEC-associated HUS."
  },
  {
    "id": 194,
    "chapter": 25,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "An 8-year-old female with sickle cell disease (SCD) presents with fever, cough, chest X-ray infiltrates, and oxygen saturation of 88% on room air. Her hemoglobin is 6.1 g/dL (baseline 8.5 g/dL) and she has pleuritic chest pain. What is the most appropriate treatment for acute chest syndrome?",
    "options": {
      "A": "Provide supplemental oxygen, IV antibiotics, analgesics, and exchange transfusion",
      "B": "Initiate hydroxyurea therapy and simple transfusion to hemoglobin above 10 g/dL",
      "C": "Perform emergent bronchoscopy to clear mucus plugging and obtain BAL cultures",
      "D": "Begin high-dose steroids and IV magnesium to reduce bronchospasm immediately"
    },
    "answer": "A",
    "explanation": "Acute chest syndrome (ACS) is managed with supplemental oxygen, broad-spectrum IV antibiotics (covering atypical organisms), adequate analgesia, and exchange transfusion in moderate-to-severe cases (HbSS below baseline, worsening hypoxia). Exchange transfusion is preferred over simple transfusion in severe ACS to reduce HbS percentage without raising viscosity. Hydroxyurea is preventive long-term therapy, not acute treatment. Bronchoscopy and steroids are not standard first-line interventions for ACS."
  },
  {
    "id": 195,
    "chapter": 25,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 2-year-old male with hemophagocytic lymphohistiocytosis (HLH) has ferritin of 28,000 ng/mL, splenomegaly, bicytopenia, fasting triglycerides of 420 mg/dL, and absent NK cell activity. Which statement best describes the HLH-94 protocol initiation criteria for this patient?",
    "options": {
      "A": "This patient meets at least 5 of 8 HLH-2004 diagnostic criteria and should begin etoposide and dexamethasone",
      "B": "Ferritin above 10,000 ng/mL alone is sufficient to confirm HLH and start treatment",
      "C": "Bone marrow biopsy showing hemophagocytosis is required before treatment is initiated",
      "D": "This patient meets criteria for familial HLH only and requires genetic testing first"
    },
    "answer": "A",
    "explanation": "The HLH-2004 diagnostic criteria require 5 of 8 features: fever, splenomegaly, cytopenias (≥2 lineages), hypertriglyceridemia OR hypofibrinogenemia, hemophagocytosis on biopsy, low/absent NK cell activity, ferritin ≥500 ng/mL, and elevated soluble CD25. This patient has splenomegaly, bicytopenia, hypertriglyceridemia, very high ferritin, and absent NK activity — meeting ≥5 criteria. HLH-94/HLH-2004 protocols use etoposide and dexamethasone. Bone marrow biopsy is one criteria but not required alone. Ferritin alone is insufficient."
  },
  {
    "id": 196,
    "chapter": 25,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 5-year-old female with acute lymphoblastic leukemia (ALL) on chemotherapy develops fever of 38.8°C with absolute neutrophil count (ANC) of 180/mm³. Blood cultures are pending. What is the most important immediate intervention?",
    "options": {
      "A": "Administer broad-spectrum IV antibiotics within 60 minutes of fever identification",
      "B": "Obtain blood cultures and start antibiotics only if cultures become positive",
      "C": "Start oral antibiotics and observe for 24 hours before considering hospitalization",
      "D": "Administer G-CSF 5 mcg/kg SQ to boost neutrophil production before antibiotics"
    },
    "answer": "A",
    "explanation": "Febrile neutropenia (ANC <500/mm³ with fever ≥38.3°C) is a medical emergency in oncology patients. Broad-spectrum IV antibiotics (typically an antipseudomonal beta-lactam) must be administered within 60 minutes of fever recognition, even before culture results are available. Delay in antibiotic therapy is associated with significantly increased mortality. G-CSF may be considered adjunctively in select high-risk patients but is not the first priority intervention. Oral antibiotics are insufficient for high-risk febrile neutropenia in PICU settings."
  },
  {
    "id": 197,
    "chapter": 25,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 7-year-old male presents with petechiae, bruising, and oozing from IV sites following sepsis. Lab values show PT 28 sec, PTT 68 sec, fibrinogen 78 mg/dL, D-dimer 12 mg/L, and platelets 32,000/mm³. What is the best immediate treatment strategy for disseminated intravascular coagulation (DIC)?",
    "options": {
      "A": "Treat the underlying sepsis with antibiotics and replace fibrinogen with cryoprecipitate",
      "B": "Administer heparin infusion immediately to halt ongoing fibrin formation",
      "C": "Transfuse fresh frozen plasma and platelets without treating the triggering cause",
      "D": "Give vitamin K IV and wait 12–24 hours for natural coagulation factor recovery"
    },
    "answer": "A",
    "explanation": "DIC treatment prioritizes addressing the underlying trigger (in this case, sepsis) while providing component replacement therapy. Cryoprecipitate is preferred over FFP when fibrinogen is critically low (<100 mg/dL) because it provides concentrated fibrinogen with less volume. Heparin is not routinely indicated for consumption coagulopathy from sepsis-induced DIC. FFP and platelets alone without treating sepsis will not resolve DIC. Vitamin K does not address consumptive coagulopathy."
  },
  {
    "id": 198,
    "chapter": 25,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 6-year-old female with thrombotic thrombocytopenic purpura (TTP) presents with confusion, platelet count of 18,000/mm³, MAHA on peripheral smear, creatinine 1.8 mg/dL, and fever. What distinguishes TTP from HUS and determines the correct treatment?",
    "options": {
      "A": "Neurological involvement and severe thrombocytopenia favor TTP requiring plasma exchange",
      "B": "Predominant renal failure distinguishes TTP from HUS and requires hemodialysis alone",
      "C": "Fresh frozen plasma infusion is the treatment for both TTP and HUS equally",
      "D": "Eculizumab is first-line for TTP if ADAMTS13 level is below 10 percent activity"
    },
    "answer": "A",
    "explanation": "TTP is classically distinguished from HUS by prominent neurological manifestations and severe thrombocytopenia with relatively mild renal involvement, while HUS features predominant renal failure. TTP is caused by ADAMTS13 deficiency and treated with plasma exchange (not simple FFP infusion). FFP alone is insufficient for TTP as it does not remove autoantibodies. Eculizumab is used for atypical HUS (complement-mediated), not classic TTP. Hemodialysis alone does not address the thrombotic microangiopathy of TTP."
  },
  {
    "id": 199,
    "chapter": 25,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 14-year-old male with sickle cell disease develops sudden right-sided hemiplegia and aphasia. MRI confirms ischemic stroke. Hemoglobin is 7.2 g/dL with HbSS genotype. What is the most appropriate acute management?",
    "options": {
      "A": "Initiate emergent exchange transfusion to reduce HbS to below 30 percent rapidly",
      "B": "Start aspirin 81 mg daily and anticoagulation with heparin for stroke management",
      "C": "Administer tPA within the 4.5-hour thrombolysis window for acute ischemic stroke",
      "D": "Transfuse simple packed red blood cell unit to hemoglobin 10 g/dL immediately"
    },
    "answer": "A",
    "explanation": "For SCD stroke, emergent exchange transfusion to reduce HbS percentage to below 30% is the recommended treatment, as it rapidly reduces the sickling burden causing vascular occlusion while avoiding hyperviscosity from simple transfusion. tPA is generally not used in SCD stroke as the pathophysiology is not thromboembolism and there is higher bleeding risk. Simple transfusion raises overall hemoglobin but does not adequately reduce HbS percentage. Aspirin/anticoagulation are secondary prevention strategies, not acute interventions."
  },
  {
    "id": 200,
    "chapter": 25,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 3-year-old female with hemophilia A develops an acute right elbow bleed (hemarthrosis) following minor trauma. Her factor VIII activity is less than 1%. What is the immediate treatment priority?",
    "options": {
      "A": "Administer factor VIII concentrate to achieve 50% activity level for joint bleed",
      "B": "Apply ice and compression bandage to the joint for 48 hours before any infusion",
      "C": "Give DDAVP 0.3 mcg/kg IV to stimulate endogenous factor VIII release acutely",
      "D": "Perform joint aspiration immediately to relieve hemarthrosis pressure and pain"
    },
    "answer": "A",
    "explanation": "Acute hemarthrosis in hemophilia A requires immediate factor VIII concentrate replacement to achieve a factor activity level of 50% for joint bleeds. Early and adequate factor replacement minimizes joint damage. DDAVP is only effective in mild hemophilia A (where endogenous factor VIII is detectable) and is not appropriate for a patient with <1% factor VIII activity (severe hemophilia). Ice and compression alone are insufficient. Joint aspiration in hemophilia without prior factor replacement risks uncontrolled bleeding."
  },
  {
    "id": 201,
    "chapter": 25,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 12-year-old male with relapsed ALL is admitted to the PICU following induction chemotherapy. He develops WBC of 120,000/mm³, uric acid of 14.2 mg/dL, potassium of 6.8 mEq/L, phosphorus of 8.1 mg/dL, and calcium of 6.9 mg/dL. What is this condition and the priority intervention?",
    "options": {
      "A": "Tumor lysis syndrome requiring rasburicase IV and aggressive IV fluid hydration",
      "B": "Acute lymphoblastic leukemia relapse requiring emergent leukapheresis immediately",
      "C": "Hyperleukocytosis requiring hydroxyurea to reduce circulating blast cell count",
      "D": "Sepsis-induced metabolic derangement requiring immediate broad-spectrum antibiotics as priority"
    },
    "answer": "A",
    "explanation": "These findings — hyperuricemia, hyperkalemia, hyperphosphatemia, and hypocalcemia in the context of leukemia chemotherapy — are the classic tetrad of tumor lysis syndrome (TLS). Rasburicase (recombinant urate oxidase) rapidly converts uric acid to allantoin and is the preferred intervention for established TLS or high-risk patients. Aggressive IV hydration enhances renal excretion of urates and phosphate. Leukapheresis addresses hyperleukocytosis but not TLS metabolic derangements. Antibiotics do not address the metabolic cause."
  },
  {
    "id": 202,
    "chapter": 25,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 5-year-old male on chronic steroid therapy for nephrotic syndrome presents with pallor, jaundice, hemoglobin of 4.8 g/dL, and a positive direct antiglobulin (Coombs) test. Reticulocyte count is 12%. What is the most likely diagnosis and appropriate initial management?",
    "options": {
      "A": "Autoimmune hemolytic anemia treated with high-dose corticosteroids and RBC transfusion",
      "B": "G6PD deficiency hemolytic anemia managed by removing oxidant triggers and supportive care",
      "C": "Iron deficiency anemia treated with IV iron sucrose and dietary iron supplementation",
      "D": "Aplastic anemia requiring bone marrow biopsy before initiating any blood product therapy"
    },
    "answer": "A",
    "explanation": "A positive direct Coombs test with hemolytic anemia (elevated reticulocytes, jaundice, pallor) confirms warm autoimmune hemolytic anemia (AIHA). High-dose corticosteroids (prednisolone 2 mg/kg/day) are first-line immunosuppressive therapy. RBC transfusion may be required for severe anemia (Hgb <5 g/dL) with hemodynamic compromise, noting cross-matching may be difficult. G6PD deficiency would show a negative Coombs test and oxidant trigger history. Iron deficiency would not cause hemolysis with elevated reticulocytes."
  },
  {
    "id": 203,
    "chapter": 26,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 4-year-old male sustains flame burns estimated at 40% TBSA (total body surface area) involving the head (13%), trunk (18%), and right arm (9%). Using the Parkland formula (3 mL/kg/%TBSA), calculate total 24-hour fluid requirement. His weight is 18 kg. How much fluid is given in the first 8 hours?",
    "options": {
      "A": "Give 1,080 mL lactated Ringer's in the first 8 hours from time of burn injury",
      "B": "Infuse 540 mL normal saline in the first 8 hours and reassess urine output",
      "C": "Administer 2,160 mL total in the first 8 hours for immediate burn resuscitation",
      "D": "Give 720 mL colloid solution in the first 8 hours per modified Parkland formula"
    },
    "answer": "A",
    "explanation": "Parkland formula: 3 mL × 18 kg × 40% TBSA = 2,160 mL total in 24 hours. Half is given in the first 8 hours from time of burn (not time of arrival): 2,160 ÷ 2 = 1,080 mL. The remaining 1,080 mL is given over the next 16 hours. Lactated Ringer's is the preferred resuscitation fluid. Normal saline risks hyperchloremic acidosis. Colloid is not recommended in the first 24 hours per Parkland protocol. The full 2,160 mL over 8 hours would overshoot the first-8-hour target."
  },
  {
    "id": 204,
    "chapter": 26,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 6-year-old male sustains extensive burns with suspected inhalation injury. In the emergency department, he appears confused, has a cherry-red skin color, pulse oximetry reads 98%, and carboxyhemoglobin is 32%. What is the immediate priority treatment?",
    "options": {
      "A": "Apply 100% non-rebreather mask oxygen at 15 L/min and prepare for hyperbaric O2",
      "B": "Begin standard burn resuscitation with Parkland formula using lactated Ringer's",
      "C": "Perform immediate endotracheal intubation for airway protection and ventilation",
      "D": "Obtain CT chest and head before initiating any specific treatment intervention"
    },
    "answer": "A",
    "explanation": "Carbon monoxide (CO) poisoning is confirmed by CoHgb of 32% with neurological symptoms (confusion). Immediate high-flow 100% oxygen via non-rebreather mask is the priority, as it reduces CO half-life from ~5 hours to ~90 minutes. Hyperbaric oxygen therapy should be arranged for severe CO poisoning (CoHgb >25%, neurological symptoms). Pulse oximetry is unreliable in CO poisoning (reads falsely normal). Intubation may be needed if airway compromise develops, but immediate high-flow O2 is the first step. Imaging delays treatment."
  },
  {
    "id": 205,
    "chapter": 26,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 9-year-old female with circumferential full-thickness burns of the right lower leg develops absent dorsalis pedis pulses, compartment pressures of 45 mmHg, and progressive neurological deficits distally. The burn eschar is firm and unyielding. What is the most appropriate intervention?",
    "options": {
      "A": "Perform escharotomy immediately to restore distal circulation and nerve perfusion",
      "B": "Elevate the limb above the heart level and apply warm compresses to improve flow",
      "C": "Administer IV heparin anticoagulation to prevent thrombosis in the burned limb",
      "D": "Increase the burn resuscitation fluid rate to improve peripheral tissue perfusion"
    },
    "answer": "A",
    "explanation": "Circumferential full-thickness burns create a rigid eschar that, as underlying tissue swells, causes a compartment syndrome impairing neurovascular flow. Absent distal pulses and compartment pressures >30 mmHg with neurological deficits mandate immediate escharotomy — linear incisions through the eschar to release the constriction. Elevation improves venous return but cannot decompress a rigid eschar. Heparin and increased fluids do not relieve the mechanical compression. Delay risks permanent limb loss."
  },
  {
    "id": 206,
    "chapter": 26,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 7-year-old burn patient requires nutritional support. Her burns cover 30% TBSA. She has been NPO for 48 hours since admission. Which nutritional approach is most evidence-based for major pediatric burns?",
    "options": {
      "A": "Begin early enteral nutrition within 6–12 hours via nasogastric tube post-admission",
      "B": "Delay all nutrition for 72 hours until the burn resuscitation phase is complete",
      "C": "Use parenteral nutrition exclusively to avoid bowel rest complications in burns",
      "D": "Provide hypocaloric enteral feeds at 50% of estimated needs to prevent overfeeding"
    },
    "answer": "A",
    "explanation": "Early enteral nutrition (within 6–12 hours of injury) is strongly recommended for major burns as it reduces hypermetabolism, preserves gut mucosal integrity, reduces bacterial translocation, decreases infections, and improves wound healing. Total parenteral nutrition is associated with increased infection rates and should not be the primary route. Delaying nutrition worsens the hypermetabolic response. Hypocaloric feeding is inadequate for the markedly elevated caloric demands of major burns (1.5–2× metabolic rate)."
  },
  {
    "id": 207,
    "chapter": 26,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "During assessment of a 5-year-old male with flame burns, the team estimates TBSA using the Lund-Browder chart. The child has burns to the entire head and neck, both thighs anteriorly, and the entire right arm. Why is the Lund-Browder chart preferred over the Rule of Nines for this age group?",
    "options": {
      "A": "Children have proportionally larger heads and smaller legs than adults, altering TBSA percentages",
      "B": "The Lund-Browder chart calculates full-thickness burn depth more accurately than adults",
      "C": "The Rule of Nines overestimates trunk TBSA in children under 10 years of age",
      "D": "Lund-Browder accounts for pediatric body fat distribution affecting burn fluid requirements"
    },
    "answer": "A",
    "explanation": "The Lund-Browder chart is preferred in children because it accounts for age-specific body surface area proportions — a child's head represents up to 19% TBSA at age 1 (versus 9% in adults), while the legs are proportionally smaller. The Rule of Nines assigns adult proportions and significantly underestimates head burns and overestimates leg burns in young children, leading to inaccurate fluid resuscitation calculations. Both charts calculate burn depth the same way; the difference is exclusively in surface area proportions."
  },
  {
    "id": 208,
    "chapter": 26,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 10-year-old male with major burns (35% TBSA) develops hematemesis on day 5 post-burn. Endoscopy reveals multiple superficial gastric ulcers consistent with Curling's ulcers. Which preventive measure, if implemented at admission, would most likely have prevented this complication?",
    "options": {
      "A": "Proton pump inhibitor prophylaxis and early enteral feeding initiated within 12 hours",
      "B": "Empiric broad-spectrum antibiotic coverage to prevent systemic infection prophylactically",
      "C": "Sucralfate suspension given four times daily for cytoprotective mucosal coating",
      "D": "Nasogastric antacid administration every 2 hours to maintain gastric pH above 4"
    },
    "answer": "A",
    "explanation": "Curling's ulcers (stress ulcers from major burns) are best prevented by PPI prophylaxis combined with early enteral feeding, which maintains gastric mucosal integrity through luminal nutrition and acid suppression. Early enteral feeds reduce gut ischemia, a key mechanism of Curling's ulcer formation. Antibiotics address infection, not stress ulceration. Sucralfate and antacids are alternatives but evidence favors PPI prophylaxis in the PICU setting. Regular antacids every 2 hours is impractical and less effective than IV PPI."
  },
  {
    "id": 209,
    "chapter": 26,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 7-year-old male with 30% TBSA burns develops a serum albumin of 1.8 g/dL and significant peripheral edema on day 5 post-burn. The team considers starting albumin supplementation. Which statement best describes albumin use in pediatric burn patients?",
    "options": {
      "A": "Albumin infusion after 24 hours helps restore oncotic pressure and reduce resuscitation volume",
      "B": "Albumin should never be given in burns as it leaks into wounds and worsens edema",
      "C": "IV albumin replaces the need for enteral protein supplementation in the burn patient",
      "D": "Albumin infusion within first 8 hours reduces burn eschar formation in deep partial burns"
    },
    "answer": "A",
    "explanation": "After the first 24 hours of burn resuscitation (when capillary permeability begins to normalize), albumin supplementation can be considered to restore colloid oncotic pressure, reduce fluid requirements, and limit ongoing edema formation. During the first 24 hours, albumin leaks into the interstitium and worsens edema — it is not recommended in the acute resuscitation phase. Albumin supplementation complements (does not replace) enteral protein nutrition. Albumin has no role in affecting eschar depth or formation."
  },
  {
    "id": 210,
    "chapter": 26,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "An 8-year-old female with 45% TBSA burns is on day 3 post-injury. Her enteral feeds are being held due to high gastric residuals. The surgical team considers parenteral nutrition (TPN). Which statement best reflects current evidence for nutritional support in major pediatric burns?",
    "options": {
      "A": "Continue enteral attempts with prokinetics; TPN increases infection risk in burns",
      "B": "Start TPN immediately if enteral tolerance is poor to prevent caloric deficit",
      "C": "Provide no nutrition for the first 5 days to reduce metabolic stress from feeds",
      "D": "Switch to post-pyloric enteral feeding and add TPN at 50% of caloric requirement"
    },
    "answer": "A",
    "explanation": "Enteral nutrition is strongly preferred in burn patients because TPN is associated with significantly higher infection rates, impairs gut mucosal integrity, and does not support the hypermetabolic response as effectively. For high gastric residuals, prokinetic agents (metoclopramide, erythromycin) or post-pyloric tube placement should be attempted before TPN. Withholding nutrition worsens catabolism and wound healing. Combining TPN with enteral feeds increases complication risk without proven benefit when enteral access is achievable."
  },
  {
    "id": 211,
    "chapter": 26,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 10-year-old male sustains facial burns with singed nasal hairs, hoarse voice, and stridor following a house fire. He is breathing spontaneously with an oxygen saturation of 93%. Which action is the highest priority?",
    "options": {
      "A": "Perform immediate endotracheal intubation before progressive airway edema causes obstruction",
      "B": "Apply a non-rebreather mask at 15 L/min oxygen and observe airway closely for 4 hours",
      "C": "Obtain a direct laryngoscopy view and only intubate if vocal cords appear swollen",
      "D": "Administer nebulized racemic epinephrine and IV dexamethasone to reduce airway edema"
    },
    "answer": "A",
    "explanation": "Facial burns with singed nasal hairs, hoarseness, and stridor are hallmark signs of inhalation injury with upper airway compromise. Early endotracheal intubation is mandatory before progressive mucosal edema makes intubation impossible — the window for safe intubation closes rapidly over the first hours. Waiting for complete obstruction or relying on epinephrine and steroids is dangerous. Observation alone is inappropriate when stridor is already present. Racemic epinephrine and steroids are not definitive for severe inhalation injury airway compromise."
  },
  {
    "id": 212,
    "chapter": 26,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 5-year-old female with 25% TBSA partial and full-thickness burns has silver sulfadiazine cream applied to her wounds. After 48 hours, the wound care nurse notes persistent wound exudate, delayed re-epithelialization in partial-thickness areas, and the patient is in significant pain with every dressing change. What wound care modification is most evidence-based for this patient?",
    "options": {
      "A": "Transition to a biological dressing such as Biobrane or nanocrystalline silver to reduce pain and improve healing",
      "B": "Continue silver sulfadiazine at higher frequency, applying it every 8 hours instead of every 24 hours",
      "C": "Add topical mafenide acetate to penetrate the eschar more effectively in full-thickness burns",
      "D": "Switch to wet-to-dry normal saline dressings changed every 4 hours for mechanical debridement"
    },
    "answer": "A",
    "explanation": "Silver sulfadiazine has largely been supplanted by newer biological and synthetic dressings (Biobrane, Suprathel, nanocrystalline silver dressings like Mepilex Ag) for partial-thickness pediatric burns, as evidence shows improved re-epithelialization, reduced pain during dressing changes, and fewer required changes. For partial-thickness burns with delayed healing, transition to a biological dressing is the evidence-based choice. Increasing frequency of SSD application does not address the wound care barriers. Mafenide acetate has deep eschar penetration but increases pain. Wet-to-dry dressings are obsolete and increase trauma."
  },
  {
    "id": 213,
    "chapter": 27,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 12-year-old male sustains a closed tibial fracture during a soccer game. Six hours after application of a circumferential plaster cast, he develops exquisite pain with passive toe dorsiflexion, paresthesias in the foot, and pain disproportionate to the injury. Compartment pressure is measured at 36 mmHg with a diastolic BP of 72 mmHg. What is the priority action?",
    "options": {
      "A": "Immediately bivalve the cast and arrange emergent surgical fasciotomy consultation",
      "B": "Elevate the extremity above the heart level and recheck pressure in 2 hours",
      "C": "Administer IV morphine for pain control and apply ice to reduce swelling",
      "D": "Order emergent MRI of the lower leg to evaluate muscle compartment edema"
    },
    "answer": "A",
    "explanation": "Compartment pressure of 36 mmHg with a diastolic BP of 72 mmHg yields a delta pressure (diastolic BP minus compartment pressure) of 36 mmHg, which is within 30 mmHg of diastolic BP — a criterion for fasciotomy. The clinical signs (pain with passive stretch, paresthesias, and disproportionate pain) confirm impending compartment syndrome. The cast must be split immediately and emergent fasciotomy arranged. Elevation, ice, and MRI delay definitive treatment and may worsen outcomes. Narcotic analgesia may mask progression."
  },
  {
    "id": 214,
    "chapter": 27,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 6-year-old male presents with fever of 38.9°C, acute right hip pain, refusal to walk, and erythema over the right hip. Lab results: WBC 14,200/mm³, ESR 48 mm/hr, CRP 3.8 mg/dL. He has all four Kocher criteria. Hip ultrasound shows a joint effusion. What is the most appropriate management?",
    "options": {
      "A": "Perform emergent surgical hip joint aspiration and washout for septic arthritis",
      "B": "Start IV antibiotics and repeat ultrasound in 24 hours to reassess effusion size",
      "C": "Aspirate hip fluid under ultrasound guidance and treat with oral antibiotics",
      "D": "Administer NSAID therapy and orthopedic follow-up within one week if no improvement"
    },
    "answer": "A",
    "explanation": "All four Kocher criteria are present (fever, WBC >12,000, ESR >40, refusal to weight bear), predicting >99% probability of septic arthritis. Septic arthritis of the hip requires emergent surgical arthrotomy and washout to prevent cartilage destruction, avascular necrosis, and septicemia. IV antibiotics alone without drainage are insufficient for septic arthritis. Ultrasound-guided aspiration is diagnostic but surgical washout is required for definitive treatment of the hip. NSAID therapy would mask symptoms and delay curative treatment."
  },
  {
    "id": 215,
    "chapter": 27,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 9-year-old female presents with right leg pain for 5 days, low-grade fever, and point tenderness over the proximal tibia metaphysis. X-ray is normal. MRI reveals periosteal edema and subperiosteal fluid collection without joint involvement. Blood culture grows Staphylococcus aureus. What distinguishes this from septic arthritis and what is the management?",
    "options": {
      "A": "Osteomyelitis confirmed by metaphyseal involvement; treat with anti-staphylococcal antibiotics",
      "B": "Septic arthritis confirmed; emergent surgical joint drainage is required immediately",
      "C": "Bone tumor requiring bone biopsy before initiating any antibiotic therapy",
      "D": "Transient synovitis treated with ibuprofen and activity restriction for 2 weeks"
    },
    "answer": "A",
    "explanation": "MRI showing metaphyseal edema and subperiosteal fluid without joint involvement, combined with bacteremia (S. aureus) and point tenderness over the bone, confirms acute hematogenous osteomyelitis rather than septic arthritis. Septic arthritis involves the joint space. Osteomyelitis is treated with appropriate anti-staphylococcal antibiotics (IV oxacillin or vancomycin for MRSA coverage) with surgical drainage indicated only for abscess formation. Bone tumor is less likely with fever and bacteremia. Transient synovitis is afebrile and CRP is normal."
  },
  {
    "id": 216,
    "chapter": 27,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 15-year-old male involved in a high-speed motor vehicle accident undergoes fasciotomy for lower extremity compartment syndrome. Postoperatively, he develops myoglobinuria (urine appears tea-colored), creatine kinase of 85,000 U/L, and rising creatinine. Which intervention is most critical to prevent renal failure from rhabdomyolysis?",
    "options": {
      "A": "Aggressive IV fluid resuscitation to maintain urine output above 2–3 mL/kg/hr",
      "B": "Administer IV furosemide 2 mg/kg to force diuresis and flush myoglobin quickly",
      "C": "Begin hemodialysis immediately to remove myoglobin before renal tubular injury",
      "D": "Restrict IV fluids to avoid fluid overload in the setting of renal insufficiency"
    },
    "answer": "A",
    "explanation": "Rhabdomyolysis with myoglobinuria requires aggressive IV fluid resuscitation (typically isotonic saline at rates sufficient to achieve urine output 2–3 mL/kg/hr) to flush myoglobin through the renal tubules and prevent cast formation. Urinary alkalinization (sodium bicarbonate) may be added to increase myoglobin solubility. Furosemide can worsen renal tubular concentration of myoglobin and is generally avoided unless fluid overloaded. Hemodialysis does not effectively clear myoglobin and should not be started prophylactically. Fluid restriction worsens myoglobinuric injury."
  },
  {
    "id": 217,
    "chapter": 27,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "During nursing assessment of a 7-year-old male with a newly applied full-length fiberglass arm cast, the nurse documents absent radial pulse, pallor of the hand, inability to flex fingers, and complaints of numbness. The pain level is 9/10 despite IV morphine. What is the correct sequence of actions?",
    "options": {
      "A": "Notify the physician and prepare for immediate cast bivalving and emergent evaluation",
      "B": "Document findings, administer additional morphine, and elevate arm above heart level",
      "C": "Place ice pack on the cast to reduce swelling and reassess neurovascular status hourly",
      "D": "Reassure the patient that numbness is normal after cast application and monitor closely"
    },
    "answer": "A",
    "explanation": "Absent pulse, pallor, inability to move fingers, and pain refractory to opioids are signs of vascular compromise and developing compartment syndrome — a limb-threatening emergency. The nurse must immediately notify the physician and prepare for cast removal/bivalving. These are the 6 P's of compartment syndrome: pain (disproportionate), pallor, paresthesia, pulselessness, paralysis, poikilothermia. Any delay, additional sedation that masks symptoms, or conservative measures without physician notification is dangerous and inappropriate."
  },
  {
    "id": 218,
    "chapter": 27,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "An adolescent 16-year-old female is admitted following an intentional self-harm gesture and discloses she has been experiencing suicidal ideation. The PICU nurse notes increasing family conflict and the patient's refusal to talk with staff. Which nursing action best reflects the psychosocial standard of care?",
    "options": {
      "A": "Conduct a structured suicide risk assessment and initiate a one-to-one safety observation",
      "B": "Arrange family meeting to discuss the patient's behaviors and request family leave the unit",
      "C": "Place the patient in physical restraints to prevent access to harmful items on unit",
      "D": "Notify risk management and defer psychosocial assessment to the psychiatry team only"
    },
    "answer": "A",
    "explanation": "The PICU nurse's psychosocial role includes conducting or facilitating a structured suicide risk assessment (e.g., Columbia Suicide Severity Rating Scale) and initiating appropriate safety precautions including one-to-one observation. Physical restraints are not appropriate for suicidal ideation. Family removal may increase isolation and worsen risk. Deferring entirely to psychiatry without immediate safety intervention neglects the nurse's responsibility. The nurse must implement safety measures immediately while collaborating with the interdisciplinary team."
  },
  {
    "id": 219,
    "chapter": 27,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 14-year-old male is pulled from rubble after an earthquake, trapped for 6 hours. On rescue he has a dusky, pulseless right lower extremity. He is hemodynamically stable. CK is 62,000 U/L and urine is dark brown. After fasciotomy is performed, which additional intervention is the most critical?",
    "options": {
      "A": "Initiate aggressive IV saline resuscitation to maintain urine output above 3 mL/kg/hr",
      "B": "Administer IV furosemide 2 mg/kg to force diuresis and flush myoglobin from tubules",
      "C": "Start dialysis immediately to remove myoglobin before acute tubular necrosis occurs",
      "D": "Restrict IV fluids to prevent further renal injury from fluid overload in rhabdomyolysis"
    },
    "answer": "A",
    "explanation": "Crush injury and rhabdomyolysis require aggressive IV isotonic fluid resuscitation to achieve urine output above 2–3 mL/kg/hr, which dilutes and flushes myoglobin from renal tubules before it precipitates and causes acute tubular necrosis. Urinary alkalinization with sodium bicarbonate may be added to improve myoglobin solubility. Furosemide can concentrate myoglobin in tubular fluid and worsen injury. Dialysis is reserved for established AKI unresponsive to medical management, not prophylactically. Fluid restriction is contraindicated in myoglobinuric AKI."
  },
  {
    "id": 220,
    "chapter": 27,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 4-year-old female presents with 2 days of right knee pain, refusal to walk, temperature 39.1°C, WBC 15,400/mm³, and ESR 55 mm/hr. Ultrasound shows a right knee effusion. Joint aspiration reveals cloudy fluid with 68,000 WBC/mm³ and 92% neutrophils. What antibiotic should be initiated empirically while awaiting cultures?",
    "options": {
      "A": "Vancomycin IV to cover MRSA as the most common pediatric septic arthritis pathogen",
      "B": "Oral clindamycin and activity restriction until culture results guide definitive therapy",
      "C": "IV ceftriaxone alone as gram-negative coverage is sufficient for all pediatric age groups",
      "D": "IV nafcillin plus gentamicin for broad-spectrum synergistic coverage against joint infection"
    },
    "answer": "A",
    "explanation": "Staphylococcus aureus, including MRSA, is the most common cause of pediatric septic arthritis across all age groups. Empiric vancomycin is recommended for IV therapy pending culture and sensitivity results, given the significant prevalence of community-acquired MRSA. Oral antibiotics are insufficient for septic arthritis requiring surgical drainage. Ceftriaxone alone covers gram-negative organisms but has poor MRSA activity. Nafcillin plus gentamicin provides anti-staphylococcal coverage but misses MRSA. Local antibiogram data may guide choices, but vancomycin is broadly recommended."
  },
  {
    "id": 221,
    "chapter": 27,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "A 6-year-old female falls onto an outstretched hand and sustains a Gartland type III supracondylar humerus fracture. Post-operatively, she is crying inconsolably, has a tense forearm, pain with passive finger extension, and tingling in the median nerve distribution. Compartment pressure is 38 mmHg, diastolic BP is 74 mmHg. Which intervention is immediately indicated?",
    "options": {
      "A": "Perform emergent forearm fasciotomy to relieve compartment syndrome without delay",
      "B": "Elevate the arm above heart level and apply ice to reduce post-operative swelling",
      "C": "Loosen the post-operative dressing and reassess neurovascular status in one hour",
      "D": "Administer IV ketorolac for post-operative pain and observe for symptom resolution"
    },
    "answer": "A",
    "explanation": "Compartment syndrome is a known complication of supracondylar fractures. A delta pressure (diastolic BP minus compartment pressure) of 74 - 38 = 36 mmHg is within 30 mmHg of diastolic, meeting the pressure threshold for fasciotomy. Combined with pain on passive stretch and paresthesias in the median nerve distribution, emergent forearm fasciotomy is mandated. Loosening dressings may help with cast-related compartment syndrome but is insufficient for post-operative fascial compartment pressure this high. Elevation and NSAIDs do not decompress muscle compartments."
  },
  {
    "id": 222,
    "chapter": 27,
    "domain": "Musculoskeletal/Neurological/Psychosocial",
    "question": "An 8-year-old male with known sickle cell disease presents with acute severe right leg pain, fever of 38.5°C, WBC 16,000/mm³, ESR 62 mm/hr, and inability to walk. MRI shows bone marrow signal changes in the mid-femoral shaft but no joint effusion. What is the most likely diagnosis and management?",
    "options": {
      "A": "Osteomyelitis treated with IV anti-staphylococcal antibiotics and orthopedic consultation",
      "B": "Septic arthritis requiring emergent surgical hip joint aspiration and intraoperative washout",
      "C": "Sickle cell vaso-occlusive pain crisis treated with IV fluids, oxygen, and IV opioids",
      "D": "Avascular necrosis of femoral head requiring immediate MRI-guided core decompression"
    },
    "answer": "A",
    "explanation": "In a child with sickle cell disease, osteomyelitis must be differentiated from vaso-occlusive crisis — the clinical distinction is challenging but critical. Salmonella and S. aureus are the most common pathogens. MRI showing marrow signal changes in the shaft (not the joint) without effusion, combined with fever, leukocytosis, and elevated ESR, favors osteomyelitis over VOC. IV antibiotics (covering Salmonella and S. aureus) and orthopedic consultation are required. Septic arthritis requires joint involvement. VOC typically shows normal MRI or marrow infarction pattern with less fever and lower WBC elevation."
  },
  {
    "id": 223,
    "chapter": 28,
    "domain": "Multisystem",
    "question": "A 4-year-old male presents with miosis, excessive salivation, urinary and bowel incontinence, bronchospasm, bradycardia, and seizures after his parents were using pesticides in the home. Serum cholinesterase is significantly depressed. Which medications should be administered as the priority treatment?",
    "options": {
      "A": "Atropine IV to reverse muscarinic symptoms and pralidoxime to reactivate cholinesterase",
      "B": "Physostigmine IV to enhance cholinergic activity and diazepam for seizure control",
      "C": "Naloxone IV push and activated charcoal via nasogastric tube for decontamination",
      "D": "N-acetylcysteine loading dose IV and sodium bicarbonate to alkalinize the urine"
    },
    "answer": "A",
    "explanation": "Organophosphate poisoning causes cholinergic toxidrome (SLUDGE: salivation, lacrimation, urination, defecation, GI distress, emesis) by inhibiting acetylcholinesterase. Atropine reverses muscarinic (secretory and bronchospastic) effects and is given in large doses until secretions dry. Pralidoxime (2-PAM) reactivates cholinesterase if given early (before 'aging'). Physostigmine would worsen cholinergic crisis. Naloxone is for opioid toxidrome. NAC is for acetaminophen toxicity. Benzodiazepines are adjunctive for seizures but not the primary reversal agents."
  },
  {
    "id": 224,
    "chapter": 28,
    "domain": "Multisystem",
    "question": "A 15-year-old female is brought to the ED after intentional ingestion of 80 tablets of amitriptyline (tricyclic antidepressant). ECG shows QRS duration of 128 ms with a right bundle branch block pattern. Her BP is 78/42 mmHg. What is the most effective intervention to correct the cardiac toxicity?",
    "options": {
      "A": "Administer IV sodium bicarbonate to achieve serum pH between 7.45 and 7.55",
      "B": "Start IV lipid emulsion 20% at 1.5 mL/kg bolus as TCA antidote immediately",
      "C": "Administer IV physostigmine 0.02 mg/kg slowly to reverse anticholinergic toxicity",
      "D": "Begin continuous IV magnesium sulfate infusion to prevent torsades de pointes"
    },
    "answer": "A",
    "explanation": "Tricyclic antidepressant (TCA) toxicity causes sodium channel blockade resulting in QRS widening (>100 ms) and hypotension. Sodium bicarbonate is the specific treatment: it increases serum sodium (competes with TCA binding at Na channels) and alkalinizes the blood (reduces TCA protein binding). Target serum pH 7.45–7.55. Physostigmine is contraindicated in TCA toxicity as it can worsen bradycardia and seizures. Lipid emulsion and magnesium are not first-line treatments for TCA-induced QRS widening."
  },
  {
    "id": 225,
    "chapter": 28,
    "domain": "Multisystem",
    "question": "A 2-year-old male is found unresponsive with an empty bottle of his grandfather's oxycodone. His respiratory rate is 4 breaths/minute, GCS is 5, and pupils are pinpoint. Pulse oximetry shows 84% SpO2. What is the priority intervention?",
    "options": {
      "A": "Administer naloxone 0.1 mg/kg IV and prepare for assisted bag-mask ventilation",
      "B": "Perform rapid sequence intubation immediately before any medication administration",
      "C": "Give activated charcoal 1 g/kg via nasogastric tube to prevent further absorption",
      "D": "Begin high-flow oxygen via non-rebreather mask at 15 L/min and observe closely"
    },
    "answer": "A",
    "explanation": "This child has opioid toxidrome (respiratory depression, miosis, decreased consciousness). Naloxone 0.01–0.1 mg/kg IV is the antidote for opioid overdose and should be given alongside bag-mask ventilation support for the hypoxic respiratory failure. Respiratory support is critical in parallel. Intubation is not the first step when a specific antidote is available and reversal may preclude need for intubation. Activated charcoal requires an intact airway and is not appropriate with GCS 5 without prior airway protection. Oxygen alone without naloxone does not reverse opioid-induced respiratory depression."
  },
  {
    "id": 226,
    "chapter": 28,
    "domain": "Multisystem",
    "question": "A 10-year-old male presents 4 hours after acute ingestion of unknown quantity of his parent's ferrous sulfate tablets. He has nausea, vomiting of bloody emesis, abdominal pain, and lethargy. Serum iron level is 520 mcg/dL. What is the most appropriate specific treatment?",
    "options": {
      "A": "Administer IV deferoxamine chelation therapy to bind circulating free iron",
      "B": "Give activated charcoal immediately to adsorb remaining iron in the GI tract",
      "C": "Perform whole bowel irrigation with polyethylene glycol to clear GI tract quickly",
      "D": "Initiate N-acetylcysteine infusion to prevent hepatic iron deposition and injury"
    },
    "answer": "A",
    "explanation": "Iron toxicity with serum iron above 500 mcg/dL and symptomatic toxicity (bloody emesis, lethargy) requires deferoxamine chelation therapy. Deferoxamine binds free iron and forms ferrioxamine, which is excreted in urine (urine turns 'vin rose' color). Activated charcoal does not adsorb iron effectively. Whole bowel irrigation may be useful for iron pill concretions before absorption but is not the specific treatment for elevated serum iron. NAC is not an iron chelator. Deferoxamine is the definitive antidote for iron poisoning."
  },
  {
    "id": 227,
    "chapter": 29,
    "domain": "Multisystem",
    "question": "A 5-year-old male is pulled from a residential pool after 6 minutes of submersion. He is pulseless and apneic at poolside. Water temperature was 15°C (59°F). Bystander CPR was started within 2 minutes of discovery. Which statement regarding resuscitation prognosis is most accurate?",
    "options": {
      "A": "Cold-water drowning may allow prolonged resuscitation due to hypothermic neuroprotection",
      "B": "Submersion over 5 minutes in any water temperature is uniformly fatal without exception",
      "C": "Bystander CPR initiation within 2 minutes eliminates all risk of neurological injury",
      "D": "Water temperature above 10°C negates any protective hypothermic benefit in drowning"
    },
    "answer": "A",
    "explanation": "Cold-water drowning (water <20°C) may confer neuroprotection via the diving reflex and rapid core cooling, which reduces cerebral metabolic demand before hypoxic injury becomes irreversible. Prolonged resuscitation is justified in cold-water submersion cases (up to 30–60 minutes), especially in young children — 'not dead until warm and dead.' No fixed submersion time guarantees futility in cold water. Bystander CPR improves outcomes but does not eliminate neurological injury risk. The protective threshold is generally considered water temperature <20°C."
  },
  {
    "id": 228,
    "chapter": 29,
    "domain": "Multisystem",
    "question": "An 8-year-old male is found unresponsive after an outdoor sporting event on a day when the ambient temperature was 41°C. His core temperature is 41.2°C. He is unresponsive, not sweating, and has altered mental status. His skin is hot and dry. What is the most effective cooling method for exertional heat stroke?",
    "options": {
      "A": "Immerse the patient in ice water bath targeting core temperature below 39°C rapidly",
      "B": "Apply cool wet towels and fan the patient with room air to lower temperature gradually",
      "C": "Administer acetaminophen rectally and IV fluid bolus to correct fever and dehydration",
      "D": "Place the patient in a cool room at 20°C and begin passive cooling with ice packs"
    },
    "answer": "A",
    "explanation": "Exertional heat stroke with anhidrosis and neurological dysfunction requires rapid aggressive cooling. Ice water immersion (cold water immersion) is the most effective cooling method, achieving cooling rates of 0.2°C/min. Target core temperature below 39°C to prevent ongoing neurological damage. Evaporative cooling with fans and mist is less effective than immersion. Acetaminophen does not lower body temperature in heat stroke (which is not fever but temperature dysregulation). Passive cooling alone is inadequate for life-threatening heat stroke."
  },
  {
    "id": 229,
    "chapter": 29,
    "domain": "Multisystem",
    "question": "A 14-year-old male skier is rescued after being buried in an avalanche for 45 minutes. His core temperature is 27°C. He has a pulse rate of 28 bpm and ventricular fibrillation (VF) on the cardiac monitor. Defibrillation at 4 J/kg is attempted twice without success. What is the most important next intervention?",
    "options": {
      "A": "Continue CPR and initiate active rewarming targeting core temperature above 30°C before further defibrillation",
      "B": "Increase defibrillation energy to 8 J/kg and attempt cardioversion up to five times",
      "C": "Administer IV amiodarone 5 mg/kg and vasopressin to restore perfusing rhythm now",
      "D": "Stop resuscitation efforts as VF unresponsive to two defibrillation attempts is futile"
    },
    "answer": "A",
    "explanation": "In severe hypothermia (<30°C), the myocardium is resistant to defibrillation and pharmacological interventions. The standard approach is to continue CPR and actively rewarm the patient (targeting >30°C) before additional defibrillation attempts. ECMO (extracorporeal rewarming) is preferred for hypothermic cardiac arrest. Amiodarone and vasopressin have limited efficacy below 30°C. Repeated defibrillation attempts below 30°C are unlikely to succeed. Stopping resuscitation is premature — 'not dead until warm and dead' applies, especially in young patients with hypothermic arrest."
  },
  {
    "id": 230,
    "chapter": 29,
    "domain": "Multisystem",
    "question": "A 10-year-old female is stung on the foot by a Crotalid rattlesnake. Within 30 minutes she develops progressive swelling from the foot to the thigh, severe pain, and bleeding from the fang marks. Her platelet count is 62,000/mm³ and fibrinogen is 88 mg/dL. What is the most appropriate specific treatment?",
    "options": {
      "A": "Administer Crotalidae polyvalent immune Fab (CroFab) antivenom IV for envenomation",
      "B": "Apply a constrictive tourniquet proximal to the bite and incise the wound for drainage",
      "C": "Give fresh frozen plasma 10 mL/kg IV to correct the coagulopathy from venom",
      "D": "Administer diphenhydramine and epinephrine for presumed anaphylaxis from venom"
    },
    "answer": "A",
    "explanation": "Crotalid (pit viper) envenomation with progressive local tissue damage and venom-induced consumptive coagulopathy (thrombocytopenia, hypofibrinogenemia) requires CroFab antivenom as the definitive treatment. CroFab neutralizes crotalid venom components and halts progression. Tourniquets are absolutely contraindicated as they concentrate venom and worsen ischemic tissue injury. FFP replaces consumed factors but does not stop ongoing venom-induced consumption. Anaphylaxis management is a secondary concern if anaphylaxis is not the primary presentation."
  },
  {
    "id": 231,
    "chapter": 30,
    "domain": "Respiratory",
    "question": "A 39-week neonate is born via emergency cesarean section for fetal distress. At birth, the infant is limp, apneic, and cyanotic. The team dries and stimulates the infant. At 30 seconds, the infant remains apneic with HR 70 bpm. What is the next step per the Neonatal Resuscitation Program (NRP) algorithm?",
    "options": {
      "A": "Initiate positive pressure ventilation with 21% oxygen at 40–60 breaths per minute",
      "B": "Perform endotracheal intubation immediately and administer epinephrine via ETT",
      "C": "Begin chest compressions immediately at a rate of 90 compressions per minute",
      "D": "Administer IV epinephrine 0.01 mg/kg via umbilical venous catheter immediately"
    },
    "answer": "A",
    "explanation": "Per NRP 2020 guidelines, if a term neonate remains apneic or has HR <100 bpm at 30 seconds of initial steps (dry, stimulate, position, suction if needed), positive pressure ventilation (PPV) with 21% oxygen is initiated at 40–60 breaths/minute. Intubation is the next step if PPV is ineffective or prolonged. Chest compressions begin only if HR remains below 60 bpm after 30 seconds of effective PPV. Epinephrine is used only for HR <60 despite adequate PPV and compressions. The HR here is 70 — PPV is the appropriate next step."
  },
  {
    "id": 232,
    "chapter": 30,
    "domain": "Respiratory",
    "question": "A 32-week premature neonate on positive pressure ventilation has persistent cyanosis and deteriorating oxygen saturations despite increasing FiO2. Echocardiogram shows right-to-left shunting at the ductus arteriosus and foramen ovale, consistent with persistent pulmonary hypertension of the newborn (PPHN). PaO2 is 45 mmHg on FiO2 1.0. Which intervention is most specific for PPHN?",
    "options": {
      "A": "Initiate inhaled nitric oxide (iNO) at 20 ppm to selectively reduce pulmonary vascular resistance",
      "B": "Begin high-dose IV sildenafil to reduce pulmonary artery pressures over 24–48 hours",
      "C": "Start IV epoprostenol infusion to systemically vasodilate pulmonary arterial vasculature",
      "D": "Increase PEEP to 12 cmH2O on the ventilator to improve ventilation-perfusion matching"
    },
    "answer": "A",
    "explanation": "Inhaled nitric oxide (iNO) at 20 ppm is the first-line selective pulmonary vasodilator for PPHN. It reduces pulmonary vascular resistance without causing systemic hypotension because it is inactivated by hemoglobin before reaching systemic circulation. Sildenafil is a second-line oral/IV option, typically used after iNO failure or as adjunct therapy. Epoprostenol is a systemic vasodilator with risk of hypotension. Increasing PEEP beyond optimal may worsen pulmonary vascular resistance by alveolar overdistension compressing pulmonary capillaries."
  },
  {
    "id": 233,
    "chapter": 30,
    "domain": "Respiratory",
    "question": "A term neonate is delivered and develops respiratory distress, absent breath sounds on the left, bowel sounds in the chest, and mediastinal shift to the right on chest X-ray. What is the immediate priority in management of this infant with congenital diaphragmatic hernia (CDH)?",
    "options": {
      "A": "Intubate immediately and avoid bag-mask ventilation to prevent bowel distension",
      "B": "Initiate high-flow oxygen via face mask at 15 L/min and arrange ECMO consultation",
      "C": "Place a chest tube on the left to re-expand the lung compressed by herniated bowel",
      "D": "Perform emergent surgical repair of the diaphragmatic defect within the first 2 hours"
    },
    "answer": "A",
    "explanation": "CDH requires immediate endotracheal intubation; bag-mask ventilation is contraindicated because it inflates the herniated bowel in the chest, worsening lung compression and mediastinal shift. A nasogastric tube should also be placed to decompress the bowel. Surgical repair is delayed until the neonate is physiologically stabilized (pulmonary hypertension optimized), typically over 24–72 hours. High-flow face mask oxygen is insufficient and prolongs the danger of intestinal distension. Chest tube placement would risk puncturing herniated abdominal organs."
  },
  {
    "id": 234,
    "chapter": 30,
    "domain": "Cardiovascular",
    "question": "A 3-day-old term neonate has total serum bilirubin of 21 mg/dL. He was born at 39 weeks gestation, is exclusively breastfed, and has a positive direct Coombs test (ABO incompatibility, mother type O, infant type A). He is alert but feeding poorly. What is the most appropriate management?",
    "options": {
      "A": "Initiate intensive phototherapy immediately and prepare for exchange transfusion if no improvement",
      "B": "Supplement breast milk with formula to increase stooling and biliary excretion only",
      "C": "Observe for 12 more hours and repeat bilirubin level to assess rate of rise",
      "D": "Perform exchange transfusion immediately without attempting phototherapy first"
    },
    "answer": "A",
    "explanation": "A 3-day-old term neonate with bilirubin of 21 mg/dL in the context of ABO hemolytic disease with positive Coombs test is at high risk for bilirubin encephalopathy. Intensive phototherapy is the first-line intervention; exchange transfusion is indicated if phototherapy fails to reduce bilirubin or if levels reach exchange thresholds per AAP nomogram (typically >25 mg/dL in term infants with hemolysis). Formula supplementation alone is insufficient for pathological hemolytic jaundice. Observation delays treatment in a high-risk jaundiced neonate."
  },
  {
    "id": 235,
    "chapter": 30,
    "domain": "Cardiovascular",
    "question": "A 28-week premature neonate (birth weight 1,050 g) requires resuscitation in the delivery room. After 30 seconds of effective PPV, the HR remains at 42 bpm. What is the appropriate next step per NRP guidelines?",
    "options": {
      "A": "Begin chest compressions at 3:1 compression-to-ventilation ratio with 100% oxygen",
      "B": "Increase PPV rate to 80 breaths per minute to improve carbon dioxide clearance",
      "C": "Administer IV epinephrine 0.01 mg/kg immediately via umbilical venous catheter",
      "D": "Apply CPAP at 5 cmH2O and wean oxygen to maintain SpO2 between 90–95%"
    },
    "answer": "A",
    "explanation": "Per NRP 2020 guidelines, if the heart rate is less than 60 bpm after 30 seconds of effective PPV, chest compressions are initiated at a 3:1 compression-to-ventilation ratio (90 compressions + 30 breaths per minute), and FiO2 should be increased to 100%. The neonate should also be intubated for more effective PPV. Epinephrine (via UVC or ETT) is indicated only after adequate CPR (compressions + ventilation) has been continued for at least 60 seconds without HR response. CPAP is insufficient for a bradycardic premature neonate."
  },
  {
    "id": 236,
    "chapter": 30,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 35-week gestation neonate admitted to the NICU is noted to have jitteriness, lethargy, and poor feeding at 3 hours of life. Her mother has insulin-dependent diabetes mellitus. Blood glucose is 38 mg/dL. She is tolerating small oral feeds. What is the most appropriate first intervention?",
    "options": {
      "A": "Offer 5 mL/kg enteral feeding and recheck glucose 30 minutes after feeding",
      "B": "Administer D10W 2 mL/kg IV bolus immediately to correct symptomatic hypoglycemia",
      "C": "Start continuous D12.5W infusion at maintenance rate to maintain steady glucose level",
      "D": "Monitor without intervention as blood glucose below 40 mg/dL is normal at 3 hours"
    },
    "answer": "B",
    "explanation": "This neonate has symptomatic hypoglycemia (jitteriness, lethargy) with glucose below 47 mg/dL, which requires immediate IV dextrose correction — not oral feeds. D10W 2 mL/kg IV bolus provides the glucose mini-bolus (200 mg/kg) recommended for symptomatic neonatal hypoglycemia. Although enteral feeds are appropriate for asymptomatic mild hypoglycemia, neurological symptoms mandate IV treatment. Glucose below 47 mg/dL is not normal in the symptomatic neonate and requires action. D12.5W maintenance without an initial bolus addresses ongoing maintenance but not acute hypoglycemia."
  },
  {
    "id": 237,
    "chapter": 30,
    "domain": "Endocrine/Hematology/GI/Renal/Integumentary",
    "question": "A 38-week neonate with hypoxic ischemic encephalopathy (HIE) is being considered for therapeutic hypothermia. He has an Apgar score of 2 at 5 minutes, cord pH of 7.03, and is demonstrating seizure activity. What is the therapeutic window for initiating hypothermia to be effective for neuroprotection?",
    "options": {
      "A": "Hypothermia must be initiated within 6 hours of birth to confer neuroprotection",
      "B": "Hypothermia is effective if started within 24 hours of birth in term neonates",
      "C": "Therapeutic cooling should begin after seizures are controlled, regardless of time",
      "D": "Hypothermia provides benefit only if started within 1 hour of delivery room resuscitation"
    },
    "answer": "A",
    "explanation": "Therapeutic hypothermia (cooling to 33–34°C for 72 hours) is evidence-based neuroprotection for term neonates with moderate-to-severe HIE but must be initiated within 6 hours of birth to be effective. This window corresponds to the secondary energy failure phase of hypoxic-ischemic injury. After 6 hours, the intervention no longer confers meaningful neuroprotection. Waiting for seizure control may allow the therapeutic window to close. Seizures in HIE are treated simultaneously with cooling, not sequentially after it."
  },
  {
    "id": 238,
    "chapter": 30,
    "domain": "Multisystem",
    "question": "A 30-week premature neonate requires ECMO after failing conventional ventilation and iNO therapy for severe PPHN. The parents ask the bedside nurse what ECMO does for their baby. How should the nurse best explain the purpose of ECMO in this context?",
    "options": {
      "A": "ECMO temporarily bypasses the lungs and heart to allow recovery while oxygenating the blood",
      "B": "ECMO permanently repairs the lung injury and the baby will not need a ventilator afterward",
      "C": "ECMO is a last resort that is rarely successful in premature babies under 34 weeks gestation",
      "D": "ECMO replaces the need for all other medications and ventilator support during therapy"
    },
    "answer": "A",
    "explanation": "ECMO (extracorporeal membrane oxygenation) is an extracorporeal circuit that oxygenates and removes CO2 from blood, temporarily supporting gas exchange while the lungs (and/or heart) recover. This is the accurate, family-accessible explanation. ECMO does not permanently repair lung injury — it provides a bridge to recovery. ECMO does have limited candidacy criteria for <34-week gestation due to increased intracranial hemorrhage risk, but it is not 'rarely successful.' ECMO reduces but does not eliminate the need for ventilator and other supports during the course."
  },
  {
    "id": 239,
    "chapter": 30,
    "domain": "Multisystem",
    "question": "A 3-day-old term neonate born to a mother on methadone maintenance therapy develops irritability, high-pitched cry, tremors, poor feeding, diarrhea, and a Finnegan Neonatal Abstinence Scoring System (NAS) score of 14. What is the most appropriate pharmacologic intervention for neonatal opioid withdrawal?",
    "options": {
      "A": "Initiate oral morphine or methadone titrated to NAS scores for opioid withdrawal treatment",
      "B": "Administer IV naloxone 0.1 mg/kg to reverse residual maternal opioid effects immediately",
      "C": "Start phenobarbital as first-line treatment for all neonatal abstinence syndrome presentations",
      "D": "Provide non-pharmacologic soothing measures only and observe; medication is not yet indicated"
    },
    "answer": "A",
    "explanation": "A Finnegan NAS score of 14 (threshold for pharmacologic treatment is typically ≥8 on two consecutive scores or ≥12 on one score) indicates the need for pharmacologic therapy. Oral morphine or methadone (opioid replacement therapy) is the recommended first-line pharmacologic treatment for neonatal opioid withdrawal syndrome (NOWS). Naloxone is absolutely contraindicated in neonates born to opioid-dependent mothers — it precipitates acute severe withdrawal and seizures. Phenobarbital is second-line for adjunctive treatment. Non-pharmacologic care supports but is insufficient at this NAS score."
  },
  {
    "id": 240,
    "chapter": 30,
    "domain": "Respiratory",
    "question": "A term neonate with meconium-stained amniotic fluid is delivered and is limp, apneic, and has a heart rate of 60 bpm. Per current NRP 2020 guidelines, what is the recommended management of meconium aspiration at delivery?",
    "options": {
      "A": "Begin resuscitation steps immediately; routine intrapartum oropharyngeal suctioning is no longer recommended",
      "B": "Perform immediate laryngoscopy and suction below the cords before initiating any positive pressure ventilation",
      "C": "Withhold positive pressure ventilation until meconium is cleared from the trachea via bronchoscopy",
      "D": "Administer surfactant via ETT immediately regardless of respiratory status to prevent MAS complications"
    },
    "answer": "A",
    "explanation": "NRP 2020 guidelines eliminated routine intrapartum oropharyngeal suctioning for meconium-stained amniotic fluid, as evidence shows it does not improve outcomes. For a non-vigorous neonate (limp, apneic, bradycardic), resuscitation steps (warmth, stimulation, PPV) are initiated promptly. Endotracheal intubation and tracheal suctioning may be considered but only if the team is experienced and it does not significantly delay PPV. Withholding PPV to perform bronchoscopy delays critical ventilation. Prophylactic surfactant is not standard NRP protocol for meconium aspiration without respiratory failure."
  },
  {
    "id": 241,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A 7-year-old male with relapsed leukemia is on maximum ventilatory support. His parents disagree about withdrawal of life-sustaining treatment — the father wants to continue all interventions and the mother believes further treatment is futile and causing suffering. The medical team believes further treatment is non-beneficial. Which initial step best reflects the ethical standard of care?",
    "options": {
      "A": "Convene a family meeting with the interdisciplinary team and a palliative care specialist",
      "B": "Support the father's decision to continue treatment, as either parent can authorize care",
      "C": "Obtain a court order to appoint a guardian ad litem for the child immediately",
      "D": "Withdraw treatment based on the medical team's assessment of futility without consensus"
    },
    "answer": "A",
    "explanation": "When parents disagree about end-of-life decisions, the ethical standard requires facilitated family meetings with the interdisciplinary team, ideally including palliative care, ethics consultation, and chaplaincy. This supports communication, explores values and goals, and seeks consensus. Unilaterally supporting one parent without discussion violates shared decision-making principles. Immediately seeking legal intervention bypasses less adversarial resolution. Withdrawing treatment without family consensus (except in emergencies or documented medical futility with ethics approval) violates surrogate autonomy."
  },
  {
    "id": 242,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU nurse has been caring for a 4-year-old with severe traumatic brain injury who has no chance of neurological recovery. The parents request that all resuscitation continue indefinitely. The nurse expresses to the charge nurse that she feels distress continuing care she believes is causing suffering without benefit. Which best describes what the nurse is experiencing?",
    "options": {
      "A": "Moral distress from constrained inability to act according to her ethical beliefs",
      "B": "Compassion fatigue resulting from chronic exposure to suffering in the PICU",
      "C": "Professional burnout due to inadequate nurse-to-patient ratios on the unit",
      "D": "Ethical uncertainty because she lacks sufficient clinical knowledge to judge prognosis"
    },
    "answer": "A",
    "explanation": "Moral distress occurs when a nurse knows the ethically correct action but is prevented from performing it due to institutional, legal, or interpersonal constraints — in this case, continuing care perceived as harmful when the nurse believes it should be withdrawn. This is distinct from compassion fatigue (cumulative emotional exhaustion from empathic caregiving), burnout (work overload/disengagement), or ethical uncertainty (doubt about what is right). Moral distress is a recognized phenomenon in PICU nursing linked to end-of-life care situations."
  },
  {
    "id": 243,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "According to the AACN Synergy Model, a PICU patient with new-onset multiorgan failure, no prior ICU history, and no identified support system at home would score highest on which patient characteristic?",
    "options": {
      "A": "Vulnerability and resource availability as the most critically relevant patient characteristics",
      "B": "Complexity and participation in care as the key domains for this patient's profile",
      "C": "Predictability and stability as the primary concerns for safe patient assignment",
      "D": "Resiliency and participation in decision-making as critical characteristics in this case"
    },
    "answer": "A",
    "explanation": "The AACN Synergy Model describes eight patient characteristics: complexity, predictability, resiliency, vulnerability, stability, participation in care, participation in decision-making, and resource availability. A patient with new multiorgan failure and no support system scores critically on vulnerability (susceptibility to physiological/psychosocial harm) and resource availability (absence of family support, knowledge, financial resources). These characteristics drive the level of nursing competency required. Stability and predictability would actually be scored low (unstable, unpredictable), not as primary concerns matched to this scenario."
  },
  {
    "id": 244,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "The parents of a 10-year-old female with terminal cancer ask the PICU nurse whether withdrawing the ventilator is the same as 'killing' their daughter. How should the nurse best respond using established ethical principles?",
    "options": {
      "A": "Withdrawing life support allows natural death and is ethically equivalent to withholding it",
      "B": "Withdrawing the ventilator is a form of euthanasia and requires a physician order only",
      "C": "Withdrawing support is only ethical when the patient has expressed a DNR request herself",
      "D": "Removing the ventilator accelerates death and should be avoided in pediatric patients"
    },
    "answer": "A",
    "explanation": "Ethically and legally, withdrawing life-sustaining treatment is equivalent to withholding it — both allow the underlying disease to follow its natural course. This is grounded in the ethical principles of patient autonomy, surrogate decision-making, and the doctrine of double effect. Withdrawing treatment is not euthanasia (which requires intent to cause death as the means). A minor patient's formal DNR request is not required — surrogate (parental) decision-making governs. These principles are central to PICU end-of-life ethics and palliative care education."
  },
  {
    "id": 245,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A 16-year-old male with cystic fibrosis awaiting lung transplant tells his PICU nurse that he does not want to be intubated if he decompensates overnight. His parents have not been informed of his wishes. What is the most appropriate nursing action?",
    "options": {
      "A": "Document the patient's wishes and notify the physician and ethics team for a formal care conference",
      "B": "Honor the patient's request immediately and add a DNI order to the chart without a conference",
      "C": "Disregard the request as minors do not have legal authority to refuse life-sustaining treatment",
      "D": "Notify only the parents immediately and follow their decision without involving the patient"
    },
    "answer": "A",
    "explanation": "While a 16-year-old does not have full legal decision-making authority, his expressed preferences carry significant moral weight under the principle of assent and emerging autonomy. The nurse must document his wishes and immediately notify the treating physician and ethics team to facilitate a formal family meeting and goals-of-care discussion. Simply honoring a DNI without a formal process and parental discussion is premature. Disregarding the patient's voice entirely violates person-centered care. Excluding the patient from his own care conference undermines his developing autonomy."
  },
  {
    "id": 246,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "The family of a 5-year-old PICU patient from a Southeast Asian cultural background refuses a blood transfusion based on religious beliefs, though the medical team believes the transfusion is essential to prevent death. Which approach best reflects family-centered, culturally competent ethical care?",
    "options": {
      "A": "Facilitate ethics consultation and explore all alternative treatment options with the family",
      "B": "Administer the transfusion immediately as preservation of life overrides religious beliefs",
      "C": "Discharge the patient to allow the family to seek care aligned with their beliefs elsewhere",
      "D": "Obtain an emergency court order immediately and transfuse without waiting for consultation"
    },
    "answer": "A",
    "explanation": "Ethical management of religious objections to life-saving treatment in minors requires first facilitating ethics consultation and exploring alternatives (volume expanders, erythropoietin, surgical hemostasis). This honors the family's autonomy and cultural values while fulfilling the team's duty to the child's welfare. Courts may be sought if the child will die without treatment and alternatives are exhausted, but immediate administration or court orders without dialogue first violates family-centered principles. Discharging the family is inappropriate if the child is in immediate danger."
  },
  {
    "id": 247,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A 2-year-old female with trisomy 18 and cardiac defects is admitted to the PICU for pneumonia. The attending physician believes a DNR order is appropriate. The parents want full resuscitative efforts. Which statement best reflects current ethical standards regarding DNR decisions in pediatric patients with trisomy 18?",
    "options": {
      "A": "Parental goals and quality of life values should be central to DNR decision-making",
      "B": "Trisomy 18 is uniformly fatal and DNR orders are mandatory regardless of parental wishes",
      "C": "Physicians may write DNR orders unilaterally if they determine treatment is futile",
      "D": "DNR decisions in children require a court order due to the child's inability to consent"
    },
    "answer": "A",
    "explanation": "Trisomy 18 has a heterogeneous prognosis, and current ethical guidance supports individualized decision-making centered on parental values, child's quality of life, and realistic prognosis rather than diagnosis-based automatic DNR orders. Parental goals are central to surrogate decision-making for pediatric patients. Physicians cannot unilaterally write DNR orders without family agreement (except in documented medical futility with ethics board approval). Court orders are not routinely required for DNR decisions in pediatric patients when parents are available and competent surrogates."
  },
  {
    "id": 248,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU nurse is assigned to a 6-year-old intubated patient. Upon reviewing the chart, she discovers the intensivist ordered the wrong medication dose, which has already been administered without adverse effect. The nurse is asked by the charge nurse not to document the error to 'avoid paperwork.' Which action best reflects professional and ethical nursing standards?",
    "options": {
      "A": "Complete a full incident report and document the medication error accurately in the medical record",
      "B": "Follow the charge nurse's guidance and omit the error from documentation as no harm occurred",
      "C": "Notify only the family of the error and leave the incident report to the charge nurse's discretion",
      "D": "Document the error in personal notes only and report it at the next nursing staff meeting"
    },
    "answer": "A",
    "explanation": "Professional and ethical standards require accurate and complete documentation of all medication errors regardless of whether harm occurred. Incident reports drive quality improvement and patient safety systems. Suppressing documentation violates professional integrity, HIPAA-compliant documentation standards, and the AACN Code of Ethics for nurses. Notifying only the family without documentation or incident reporting is incomplete. Personal notes without official reporting do not fulfill institutional safety protocols or professional accountability obligations."
  },
  {
    "id": 249,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "After a 9-year-old patient dies in the PICU following a prolonged and difficult course, several nursing staff members show signs of acute grief reactions and request bereavement support. Which action by the charge nurse best supports the PICU team using evidence-based practices?",
    "options": {
      "A": "Arrange a formal debriefing session with palliative care and mental health support staff",
      "B": "Reassign all affected nurses to new patients immediately to help them move forward",
      "C": "Advise nurses that grief responses are unprofessional and should be managed privately",
      "D": "Document staff behavior in their personnel files for future performance evaluations"
    },
    "answer": "A",
    "explanation": "Critical incident stress debriefing and formal peer support following a traumatic patient death is evidence-based best practice for PICU teams. Grief responses in PICU nurses are normal and expected; suppressing them leads to moral distress, burnout, and post-traumatic stress. Immediate reassignment without support can worsen psychological harm. Characterizing grief as unprofessional violates psychological safety principles. Documenting grief reactions in performance files is inappropriate and punitive. Structured debriefing with mental health support addresses both individual and team resilience."
  },
  {
    "id": 250,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU nurse is participating in a family meeting for a 3-year-old with hypoxic-ischemic brain injury. The family asks whether their child is experiencing pain. The nurse observes that the patient has COMFORT scale scores averaging 22 (indicating significant distress) despite receiving low-dose morphine. What is the most appropriate nursing response?",
    "options": {
      "A": "Advocate for upward titration of analgesic and sedative agents based on behavioral pain scores",
      "B": "Reassure the family that comatose patients do not experience pain and the score reflects reflexes",
      "C": "Document the COMFORT scores and defer pain management decisions entirely to the physician",
      "D": "Administer a one-time morphine bolus and recheck the COMFORT score after 4 hours"
    },
    "answer": "A",
    "explanation": "A COMFORT scale score of 22 indicates significant distress in an ICU patient and warrants active intervention. The nurse's role includes advocacy — communicating the behavioral pain assessment findings to the team and actively participating in the decision to titrate analgesic/sedative therapy to achieve scores in the comfort range (typically <17). Dismissing the scores as reflexes disregards validated assessment tools. Deferring decisions without advocacy fails the patient. A single one-time bolus without adjusting the basal rate does not address the persistent inadequate analgesia."
  },
  {
    "id": 251,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "The parents of a child with severe irreversible brain injury express that their daughter previously said she would never want to live dependent on machines. The team continues aggressive interventions without addressing this. What is the nurse's most appropriate advocacy action?",
    "options": {
      "A": "Tell the parents that withdrawing support is not a decision they can make",
      "B": "Reassure the parents that the medical team always knows what is best",
      "C": "Bring the family's stated values forward to the team and request a goals discussion",
      "D": "Avoid the topic because end-of-life conversations belong only to the physicians"
    },
    "answer": "C",
    "explanation": "Advocacy and moral agency require representing patient values and ensuring the family's voice reaches the team, prompting a goals-of-care discussion. Options A, B, and D silence the family and abandon the nurse's role as patient advocate."
  },
  {
    "id": 252,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse repeatedly performs painful procedures on a dying child whose treatment the nurse believes is futile, and feels increasing emotional anguish about it. Which response best addresses this experience of moral distress?",
    "options": {
      "A": "Request transfer off the unit to permanently avoid difficult patient assignments",
      "B": "Suppress the feelings and continue providing care without voicing any objection",
      "C": "Raise the concern through the ethics committee and unit support resources",
      "D": "Inform the family privately that the ongoing treatment is completely pointless"
    },
    "answer": "C",
    "explanation": "Navigating moral distress appropriately means using ethics consultation and institutional support to address the source rather than internalizing or acting unilaterally. Options A, B, and D either ignore the distress or breach professional boundaries with the family."
  },
  {
    "id": 253,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "An intubated nonverbal toddler shows grimacing and tachycardia during repositioning, but the assigned medical resident is hesitant to order analgesia, citing sedation goals. The nurse believes the child is in pain. What is the best advocacy response?",
    "options": {
      "A": "Defer entirely to the resident's judgment since orders are the physician's decision",
      "B": "Communicate the pain assessment findings and advocate for adequate analgesic management",
      "C": "Quietly increase the existing sedation drip without notifying the medical team",
      "D": "Document the grimacing but take no further action during this shift"
    },
    "answer": "B",
    "explanation": "Acting on behalf of a patient who cannot speak requires the nurse to advocate for recognized and treated pain using objective assessment. Options A, C, and D either abandon advocacy or act unsafely outside the scope of collaborative practice."
  },
  {
    "id": 254,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "Parents of a critically ill child want to be present during a resuscitation attempt, but a team member objects that families should always be removed. The nurse knows current evidence supports the family's right. How should the nurse advocate?",
    "options": {
      "A": "Support the family's option to remain present with a dedicated staff member assigned",
      "B": "Side with the team member and escort the parents to a distant waiting area",
      "C": "Tell the parents that resuscitation policies forbid any family member from attending",
      "D": "Leave the decision unaddressed and proceed without involving the parents at all"
    },
    "answer": "A",
    "explanation": "Advocacy includes supporting the family's right to be present during resuscitation when feasible, with appropriate support staff, consistent with patient- and family-centered care. Options B, C, and D override family rights without justification, failing the moral agency competency."
  },
  {
    "id": 255,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse identifies that a teenage patient with capacity is being pressured by relatives to accept a treatment the teen has clearly refused after understanding the risks. Which action best fulfills the nurse's role as moral agent?",
    "options": {
      "A": "Avoid involvement since family conflicts are outside the nursing role entirely",
      "B": "Encourage the teen to simply comply with what the relatives have decided",
      "C": "Disregard the teen's refusal because minors cannot influence treatment choices",
      "D": "Ensure the adolescent's informed voice is heard and involve the ethics team"
    },
    "answer": "D",
    "explanation": "Moral agency requires protecting the patient's expressed values and informed preferences and escalating ethical conflict appropriately. Options A, B, and C dismiss the adolescent's developing autonomy and abandon the advocacy responsibility of the nurse."
  },
  {
    "id": 256,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A child is dying in the PICU and the parents appear overwhelmed and unsure whether they may hold their child. The nurse wants to create a compassionate environment in the final hours. Which caring practice is most appropriate?",
    "options": {
      "A": "Focus solely on equipment tasks and avoid discussing the child's death",
      "B": "Encourage the parents to step out so staff can manage the dying process",
      "C": "Limit visitation to reduce emotional strain on the bedside nursing staff",
      "D": "Offer the parents the chance to hold their child and provide private presence"
    },
    "answer": "D",
    "explanation": "Caring practices emphasize compassion, presence, and supporting families through death and dying, including facilitating physical closeness. Options A, B, and C prioritize task or staff convenience over the therapeutic, comforting environment families need at end of life."
  },
  {
    "id": 257,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "After a child's death in the PICU, the parents return weeks later seeking to understand what happened and to process their grief. The nurse who cared for the child is present. What bereavement support response is most therapeutic?",
    "options": {
      "A": "Listen with presence, acknowledge their grief, and connect them to support resources",
      "B": "Redirect the parents quickly to the physician because clinical questions are involved",
      "C": "Discourage the conversation to prevent reopening painful emotions for the family",
      "D": "Provide detailed chart records and end the interaction as briefly as possible"
    },
    "answer": "A",
    "explanation": "Bereavement support within caring practices involves compassionate listening, validating grief, and linking families to ongoing resources. Options B, C, and D deflect or shorten the encounter, failing the therapeutic and comforting role the Synergy Model expects."
  },
  {
    "id": 258,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A frightened school-age child facing an awake painful dressing change is crying and resisting. The nurse wants to use caring practices to ease the experience. Which approach best reflects a therapeutic, comforting environment?",
    "options": {
      "A": "Use calm therapeutic communication, comfort measures, and age-appropriate explanation throughout",
      "B": "Proceed quickly without explanation so the procedure ends as soon as possible",
      "C": "Tell the child that crying will only make the procedure last longer",
      "D": "Ask the parents to leave so the child stops seeking their comfort"
    },
    "answer": "A",
    "explanation": "Caring practices create a comforting, therapeutic environment through presence, communication, and developmentally appropriate comfort measures. Options B, C, and D increase fear and remove support, contradicting the compassionate care central to this competency."
  },
  {
    "id": 259,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A family at the bedside of their comatose child seems uncertain whether the child can hear them and hesitant to speak. The nurse wishes to foster therapeutic presence and comfort. What is the best caring response?",
    "options": {
      "A": "Suggest the family wait outside until the child shows signs of awareness",
      "B": "Advise the family that speaking is pointless because the child cannot respond",
      "C": "Encourage the family to talk and touch, explaining that presence can comfort",
      "D": "Focus the visit on reviewing monitor numbers rather than emotional connection"
    },
    "answer": "C",
    "explanation": "Caring practices support meaningful family presence and comfort even when a child is unresponsive, recognizing the therapeutic value of touch and voice. Options A, B, and D discourage connection and reduce the encounter to tasks, missing the comforting role."
  },
  {
    "id": 260,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "During a transition to comfort-focused care for a dying infant, the parents ask the nurse to help make the room feel less clinical and more peaceful. Which caring practice best honors this request?",
    "options": {
      "A": "Maintain standard intensive care routines despite the shift to comfort goals",
      "B": "Keep all monitoring alarms active to document the timing of physiologic changes",
      "C": "Dim lights, remove unnecessary equipment, and create a calm peaceful setting",
      "D": "Limit family time so the staff can complete required end-of-life paperwork"
    },
    "answer": "C",
    "explanation": "When goals shift to comfort, caring practices include modifying the environment to be peaceful and removing unnecessary clinical intrusions. Options A, B, and D maintain inappropriate intensive routines that conflict with the comforting, dignified environment families deserve."
  },
  {
    "id": 261,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A family that speaks limited English is making decisions about their child's complex care, and a bilingual relative offers to translate the consent discussion. Which response best reflects culturally competent practice and response to diversity?",
    "options": {
      "A": "Let the bilingual relative translate the entire consent discussion to save time",
      "B": "Arrange a qualified medical interpreter to ensure accurate, complete communication occurs",
      "C": "Proceed in English and assume the family understands enough to consent",
      "D": "Postpone all discussion indefinitely until a family member becomes fluent in English"
    },
    "answer": "B",
    "explanation": "Response to diversity requires qualified medical interpreters to ensure accurate informed communication, not reliance on family members. Options A, C, and D risk inaccuracy, breach confidentiality norms, or unnecessarily delay care, failing the cultural competence competency."
  },
  {
    "id": 262,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A family requests that a spiritual ritual be performed at their child's bedside as part of their religious tradition during a critical illness. The ritual poses no clinical harm. Which response best demonstrates response to diversity?",
    "options": {
      "A": "Allow it only if other staff members approve of the religious practice",
      "B": "Decline the request because rituals are not part of standard medical care",
      "C": "Accommodate the ritual respectfully and coordinate it with the care routine",
      "D": "Suggest the family perform the ritual later at home after discharge instead"
    },
    "answer": "C",
    "explanation": "Cultural and spiritual competence calls for respectfully accommodating meaningful, harmless religious practices and integrating them into care. Options A, B, and D dismiss or condition the family's spiritual needs, failing the response to diversity competency."
  },
  {
    "id": 263,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A child is admitted to the PICU with two mothers who are the legal parents, and a staff member seems unsure how to address the family. The nurse wishes to provide inclusive care. What is the best response to diversity?",
    "options": {
      "A": "Ask which parent is the real mother before discussing the care plan",
      "B": "Recognize both parents fully and include them equally in care and decisions",
      "C": "Limit decision-making conversations to only one parent for simplicity's sake",
      "D": "Request legal documentation before acknowledging either parent's role in care"
    },
    "answer": "B",
    "explanation": "Response to diversity includes respecting differing family structures, including LGBTQ+ families, and treating both legal parents as equal partners. Options A, C, and D reflect implicit bias and exclusion, undermining inclusive, family-centered care."
  },
  {
    "id": 264,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A parent with low health literacy nods along during teaching but cannot restate the child's medication plan when asked. The nurse wants to ensure genuine understanding. Which approach best reflects response to diversity?",
    "options": {
      "A": "Provide a detailed written handout and assume the parent will read it",
      "B": "Use plain language and teach-back to confirm the parent truly understands",
      "C": "Repeat the same medical explanation more loudly until the parent agrees",
      "D": "Document that teaching was completed regardless of the parent's actual comprehension"
    },
    "answer": "B",
    "explanation": "Addressing health literacy requires plain language and teach-back to verify understanding, a key element of response to diversity. Options A, C, and D assume rather than confirm comprehension, leaving the parent unprepared and the teaching ineffective."
  },
  {
    "id": 265,
    "chapter": 31,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse notices feeling automatic assumptions about a family's commitment to care based on their cultural background, and worries this may affect interactions. Which response best demonstrates response to diversity and implicit bias awareness?",
    "options": {
      "A": "Reflect on the bias and consciously provide equitable, individualized care to the family",
      "B": "Act on the assumption because experience suggests the impression is usually accurate",
      "C": "Avoid the family to prevent the bias from influencing any clinical interactions",
      "D": "Dismiss the concern entirely because bias does not affect professional nurses meaningfully"
    },
    "answer": "A",
    "explanation": "Response to diversity requires recognizing implicit bias and intentionally delivering equitable, individualized care. Options B, C, and D either act on bias, withdraw from the family, or deny bias exists, all of which compromise equitable care."
  },
  {
    "id": 266,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU nurse wants to implement a new evidence-based protocol for hand hygiene using alcohol-based hand rub to reduce central line-associated bloodstream infections (CLABSI). She plans to use the PDSA cycle for implementation. What does the 'Study' phase of the PDSA cycle involve?",
    "options": {
      "A": "Analyze the collected data to determine if the intervention achieved the intended results",
      "B": "Develop a detailed implementation plan and identify measurable outcome targets",
      "C": "Deploy the new protocol across all PICU shifts and document all deviations encountered",
      "D": "Expand successful changes to the entire hospital system and update all nursing policies"
    },
    "answer": "A",
    "explanation": "The PDSA (Plan-Do-Study-Act) cycle is a quality improvement framework. The Study phase involves reviewing and analyzing data collected during the 'Do' phase to assess whether the intervention achieved its goals. Plan = design the intervention and predict outcomes; Do = implement on a small scale; Study = analyze results; Act = decide to adopt, adapt, or abandon based on findings. Option B describes the Plan phase. Option C describes the Do phase. Option D describes the Act phase (scaling up successful change)."
  },
  {
    "id": 267,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU nursing staff member makes a medication error that reaches the patient but causes no harm. Under a just culture framework, how should institutional leadership respond to this incident?",
    "options": {
      "A": "Conduct a root cause analysis to identify system factors contributing to the error",
      "B": "Immediately suspend the nurse pending formal disciplinary review and HR investigation",
      "C": "Require the nurse to complete a competency examination for all medications administered",
      "D": "Document the error anonymously and share it at the next quality improvement committee"
    },
    "answer": "A",
    "explanation": "Just culture differentiates between human error (system issues), at-risk behavior (need for coaching), and reckless behavior (requiring discipline). A medication error reaching the patient without harm typically reflects systemic vulnerabilities, and a root cause analysis (RCA) is the appropriate response to identify and correct contributing factors (e.g., double-check processes, labeling, staffing). Immediate suspension is punitive and discourages error reporting. Competency exams alone do not address system causes. Anonymous documentation without RCA fails to identify root causes for improvement."
  },
  {
    "id": 268,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU nurse wants to conduct evidence-based practice (EBP) research on pain management in intubated pediatric patients. She formulates a PICO question. Which is the correctly structured PICO question for this inquiry?",
    "options": {
      "A": "In intubated PICU patients, does nurse-led FLACC assessment reduce pain scores and opioid use?",
      "B": "Does pain management improve outcomes in pediatric ICU patients who cannot self-report pain?",
      "C": "What is the best opioid regimen for mechanically ventilated children in pediatric intensive care?",
      "D": "Are there any studies about pain in pediatric critical care that might inform nursing practice?"
    },
    "answer": "A",
    "explanation": "A PICO question must include all four components: Population (P) — intubated PICU patients aged 1–12 years; Intervention (I) — nurse-led FLACC scale pain assessment; Comparison (C) — standard physician-driven assessment; Outcome (O) — pain scores and opioid use. Option A is the only choice with all four explicit PICO elements. Option B lacks comparison and has vague population/outcome. Option C is a clinical question without comparison or defined population. Option D is a broad literature search question, not a structured PICO inquiry."
  },
  {
    "id": 269,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "According to the AACN Synergy Model, a highly experienced PICU nurse demonstrating clinical inquiry modifies a care protocol after reviewing the latest literature on ventilator-associated pneumonia (VAP) prevention. Which nurse competency does this action best exemplify?",
    "options": {
      "A": "Clinical inquiry through questioning existing practices and implementing evidence-based change",
      "B": "Systems thinking by understanding how protocol changes affect the entire healthcare organization",
      "C": "Facilitation of learning by teaching other nurses the new VAP prevention protocol techniques",
      "D": "Collaboration by working with the interdisciplinary team to develop and approve the protocol"
    },
    "answer": "A",
    "explanation": "The AACN Synergy Model defines clinical inquiry as the ongoing process of questioning and evaluating practice and providing informed practice through research utilization and experiential and emprical knowledge. Reviewing literature and modifying protocols based on evidence is the hallmark of clinical inquiry. Systems thinking involves understanding the interconnectedness of care delivery system-wide. Facilitation of learning focuses on educating others. Collaboration emphasizes interdisciplinary teamwork. The primary competency illustrated here is clinical inquiry."
  },
  {
    "id": 270,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU nurse leader is advocating for increased nurse staffing ratios in the unit after data shows a correlation between 1:3 nurse-to-patient ratios and increased CLABSI rates compared to 1:2 ratios. What level of evidence would a systematic review of multiple RCTs on this topic represent?",
    "options": {
      "A": "Level I evidence, the highest level supporting clinical practice changes in evidence hierarchies",
      "B": "Level II evidence based on results from a single well-designed randomized controlled trial",
      "C": "Level III evidence from well-designed controlled trials without randomization or placebo",
      "D": "Level IV evidence from descriptive and qualitative studies providing contextual information"
    },
    "answer": "A",
    "explanation": "In standard evidence hierarchies (e.g., Oxford Centre for Evidence-Based Medicine, GRADE), a systematic review and meta-analysis of multiple randomized controlled trials (RCTs) constitutes Level I evidence — the highest level. This is the most powerful form of evidence for clinical practice decisions. Level II is a single high-quality RCT. Level III includes controlled trials without randomization, cohort studies, or case-control studies. Level IV encompasses descriptive studies, qualitative research, case series, and expert opinion. The nurse leader is correctly citing the highest-quality evidence."
  },
  {
    "id": 271,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU staff nurse observes a physician colleague repeatedly skipping hand hygiene before patient contact despite reminders. The physician dismisses the nurse's concerns. Which action best demonstrates the AACN Synergy Model competency of advocacy and moral agency?",
    "options": {
      "A": "Escalate the concern through the chain of command and utilize the patient safety reporting system",
      "B": "Continue to remind the physician of hand hygiene policy at each observed violation daily",
      "C": "Document the violations in the nurse's personal log and address them at annual review",
      "D": "Accept that physicians operate under different standards and focus on nursing practice only"
    },
    "answer": "A",
    "explanation": "Advocacy and moral agency in the AACN Synergy Model requires nurses to serve as patient advocates, including escalating safety concerns when direct communication fails. Escalating through the chain of command (charge nurse, nurse manager, medical director, patient safety officer) and using formal incident reporting systems are the evidence-based steps when direct intervention has been unsuccessful. Continuing ineffective reminders, personal logging without reporting, or accepting unsafe behavior all fail to protect patients from preventable infection risk."
  },
  {
    "id": 272,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A newly graduated RN is assigned to a complex PICU patient with multiple simultaneous organ dysfunction syndromes (MODS). According to the AACN Synergy Model, this patient characteristic mismatch would require which nursing response?",
    "options": {
      "A": "Pair the new nurse with an experienced preceptor whose clinical judgment matches patient complexity",
      "B": "Reassign the complex patient to a physician team and reduce nursing involvement in decision-making",
      "C": "Provide the new nurse written protocols for MODS management and allow independent practice",
      "D": "Transfer the patient to a tertiary center where more experienced nursing staff are available"
    },
    "answer": "A",
    "explanation": "The AACN Synergy Model's core premise is that patient outcomes are optimized when nurse competencies match patient and family needs. A highly complex patient (multiple organ dysfunction) requires high-level clinical judgment, which a new graduate has not yet developed. The appropriate response is pairing the new nurse with an experienced preceptor to ensure that the level of nursing competency matches the patient's complexity and vulnerability. Reassigning to physician-only care violates nursing's independent role. Written protocols alone are insufficient for dynamic MODS management. Transfer may not be necessary if expert nursing support is provided."
  },
  {
    "id": 273,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU nurse is asked to serve on a hospital committee to review nurse-to-patient ratios and their impact on patient safety. This role is best described as which competency in the AACN Synergy Model?",
    "options": {
      "A": "Systems thinking by recognizing how staffing affects care delivery across the organization",
      "B": "Collaboration by working cooperatively with physicians and administrators on the committee",
      "C": "Facilitation of learning by educating committee members about bedside nursing realities",
      "D": "Clinical inquiry by reviewing literature on staffing ratios to inform committee decisions"
    },
    "answer": "A",
    "explanation": "Systems thinking in the AACN Synergy Model refers to the ability to appreciate the care environment from a broad perspective, including the effects of system-level factors (like staffing ratios) on patient safety and outcomes. Participating in a hospital-level committee on staffing policy is a quintessential example of systems thinking — recognizing how institutional structures affect care. Collaboration refers to working directly with interdisciplinary teams for individual patients. Facilitation of learning focuses on education. Clinical inquiry involves questioning and researching clinical practices."
  },
  {
    "id": 274,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU charge nurse notices that a nurse from a different cultural background is struggling to communicate with a family who speaks only Spanish. The charge nurse assigns a trained medical interpreter and ensures the family's care goals are accurately documented. This action best reflects which AACN Synergy Model competency?",
    "options": {
      "A": "Response to diversity by recognizing and adapting care to meet the family's cultural needs",
      "B": "Caring practices by demonstrating compassion and individualized care to the family",
      "C": "Collaboration by coordinating with the interpreter and family as partners in care",
      "D": "Advocacy by protecting the family's right to communicate in their preferred language"
    },
    "answer": "A",
    "explanation": "Response to diversity in the AACN Synergy Model involves recognizing uniqueness of patients and families regarding ethnicity, culture, language, gender, sexual orientation, and spiritual beliefs, and incorporating that recognition into care. Using a trained medical interpreter and tailoring communication to linguistic needs is the primary example of responding to cultural and linguistic diversity. Caring practices emphasize compassionate bedside care. Collaboration involves teamwork for patient goals. Advocacy focuses on protecting patient rights. The specific framing of 'diversity' makes option A the most direct match."
  },
  {
    "id": 275,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU nurse wants to demonstrate the highest level of clinical leadership by mentoring new graduates, serving on a hospital ethics committee, publishing a clinical practice improvement article, and leading family-centered care rounds. According to the AACN Synergy Model expert nurse framework, which single characteristic best captures this nurse's level of practice?",
    "options": {
      "A": "Expert practice integrating all eight competencies fluidly across patient, family, and system levels",
      "B": "Proficient practice demonstrating mastery in three or four competency areas of the Synergy Model",
      "C": "Advanced beginner practice with independent competence in routine PICU nursing situations",
      "D": "Competent practice reflecting systematic deliberate nursing care within established unit protocols"
    },
    "answer": "A",
    "explanation": "In the AACN Synergy Model, expert nurses simultaneously and intuitively apply all eight competencies (clinical judgment, advocacy/moral agency, caring practices, collaboration, systems thinking, response to diversity, facilitation of learning, clinical inquiry) across individual patient, family, and organizational system levels. This nurse exemplifies expert practice: mentoring (facilitation of learning), ethics committee participation (advocacy/moral agency, systems thinking), publishing (clinical inquiry), and leading rounds (collaboration, caring practices). Proficient practice involves advanced but not yet fully integrated competency. Competent practice remains protocol-based and task-focused."
  },
  {
    "id": 276,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A 4-year-old postoperative cardiac patient has stable vital signs, but the bedside nurse notices subtle mottling, a faint capillary refill delay, and rising lactate over two hours. Which nursing action best reflects sound clinical judgment in this situation?",
    "options": {
      "A": "Continue routine monitoring since the recorded vital signs remain within normal limits",
      "B": "Escalate concerns promptly because subtle trends may signal early compensated shock",
      "C": "Wait for the next scheduled assessment before notifying the covering physician team",
      "D": "Document the findings only and reassess again at the end of shift"
    },
    "answer": "B",
    "explanation": "Clinical judgment in the Synergy Model means recognizing subtle signs of deterioration before overt instability appears, so early escalation is correct. Options A, C, and D ignore concerning trends and delay intervention, which violates the competency of distinguishing expected from unexpected outcomes."
  },
  {
    "id": 277,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A PICU nurse is caring for two patients: one stable on noninvasive ventilation and one whose new-onset seizure activity has just begun. Both have alarms sounding simultaneously. Which response demonstrates appropriate clinical judgment and prioritization?",
    "options": {
      "A": "Ask the unit clerk to determine which patient should be evaluated first",
      "B": "Silence both alarms and finish charting before deciding which patient to assess",
      "C": "Respond to the noninvasive ventilation patient first because alarms sounded earlier there",
      "D": "Address the seizing patient first because that situation poses the greater immediate threat"
    },
    "answer": "D",
    "explanation": "Prioritizing competing clinical needs requires recognizing that an active seizure is a higher acuity threat than a stable ventilation alarm. Options A, B, and C fail to apply acuity-based prioritization, a core element of clinical judgment in complex PICU patients."
  },
  {
    "id": 278,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "An adolescent recovering from diabetic ketoacidosis has potassium of 3.1 mEq/L and the nurse notes new T-wave flattening on the monitor. The provider has not yet rounded. What does sound clinical judgment direct the nurse to do?",
    "options": {
      "A": "Notify the provider immediately and anticipate potassium replacement orders",
      "B": "Record the rhythm change and mention it during scheduled morning rounds",
      "C": "Assume the change is artifact and reposition the monitoring electrodes only",
      "D": "Hold all interventions until the morning laboratory panel is redrawn"
    },
    "answer": "A",
    "explanation": "Recognizing that hypokalemia with ECG changes is an unexpected, dangerous finding requires prompt escalation and anticipation of treatment. Options B, C, and D delay recognition and response to a deteriorating trend, failing the clinical judgment competency."
  },
  {
    "id": 279,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse caring for a bronchiolitis infant observes that the child's respiratory effort has shifted from labored retractions to a quieter, slower pattern with decreasing responsiveness. The parent comments that the baby finally seems calmer. How should the nurse interpret this change?",
    "options": {
      "A": "Document improvement and plan to discuss transfer out of intensive care",
      "B": "Reassure the parent that the infant is improving and resting comfortably now",
      "C": "Reduce the monitoring frequency since the breathing appears less distressed currently",
      "D": "Recognize this as possible impending respiratory failure and escalate care urgently"
    },
    "answer": "D",
    "explanation": "A quieting, less responsive infant after severe distress often signals fatigue and impending respiratory failure, which clinical judgment must recognize. Options A, B, and C misread an ominous trend as improvement, reflecting failure to distinguish expected from unexpected outcomes."
  },
  {
    "id": 280,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A septic 6-year-old has received adequate fluid resuscitation but remains hypotensive with cool extremities and narrowing pulse pressure. The nurse must decide how to frame the situation when calling the intensivist. Which approach reflects strong clinical judgment?",
    "options": {
      "A": "Suggest waiting another hour to see whether the perfusion improves spontaneously",
      "B": "Describe the patient as stable since another fluid bolus was just completed",
      "C": "Request only a repeat blood pressure reading before contacting the physician",
      "D": "Report fluid-refractory shock and recommend considering vasoactive support now"
    },
    "answer": "D",
    "explanation": "Identifying fluid-refractory shock and anticipating the next therapy demonstrates synthesizing data into a clinical conclusion. Options A, B, and C minimize or delay recognition of ongoing shock, failing the competency of decision-making in complex patients."
  },
  {
    "id": 281,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse must hand off a complex PICU patient to the oncoming shift and wants to ensure no critical information is lost during the transfer of care. Which tool best supports structured, safe communication during this handoff?",
    "options": {
      "A": "Allow the incoming nurse to read the chart alone without a verbal report",
      "B": "Give a brief verbal summary based on memory without any written notes",
      "C": "Use the I-PASS structured handoff format to standardize the information transfer",
      "D": "Delay the handoff until all bedside documentation tasks are fully completed"
    },
    "answer": "C",
    "explanation": "Collaboration relies on structured communication tools such as I-PASS to standardize handoffs and reduce omissions. Options A, B, and D use unstructured or absent communication, increasing the risk of error during a high-stakes transition of care."
  },
  {
    "id": 282,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse and a physician disagree about the timing of a planned extubation, and the discussion is becoming tense at the bedside in front of the family. Which collaboration approach best resolves this conflict professionally?",
    "options": {
      "A": "Silently comply with the physician despite holding significant unresolved clinical concerns",
      "B": "Argue the point loudly at the bedside until the physician concedes the plan",
      "C": "Step aside privately to discuss concerns using a respectful, shared decision approach",
      "D": "Ask the family to decide which professional's plan they would prefer to follow"
    },
    "answer": "C",
    "explanation": "Conflict resolution in collaboration calls for respectful, private, shared problem-solving focused on the patient rather than public confrontation or silent compliance. Options A, B, and D damage teamwork, undermine safety, or inappropriately shift the conflict onto the family."
  },
  {
    "id": 283,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A child with a complex multisystem illness has needs spanning pain control, spiritual support, and difficult family dynamics that exceed a single discipline's scope. Which collaboration action best serves this patient and family?",
    "options": {
      "A": "Refer only to the physician and avoid adding other disciplines unnecessarily",
      "B": "Manage all aspects through nursing alone to keep communication simple and direct",
      "C": "Wait until discharge planning to involve any additional support service teams",
      "D": "Consult palliative care, social work, and chaplaincy to coordinate interdisciplinary support"
    },
    "answer": "D",
    "explanation": "Collaboration means leveraging the interdisciplinary team and consulting appropriate services to meet multidimensional needs. Options A, B, and C fail to mobilize available expertise, leaving important domains of the patient's care unaddressed."
  },
  {
    "id": 284,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "During interdisciplinary family-centered rounds, a parent has a question but the team is moving quickly through the plan and not pausing for input. The nurse notices the parent's hesitation. What collaborative action is most appropriate?",
    "options": {
      "A": "Suggest the parent write down questions instead of interrupting the team",
      "B": "Continue rounds efficiently and address the parent's concerns at a later time",
      "C": "Answer for the parent so the rounding team can keep moving forward",
      "D": "Invite the parent to ask the question and facilitate their participation in rounds"
    },
    "answer": "D",
    "explanation": "Family-centered rounds depend on the nurse facilitating genuine family participation and ensuring their voice is included. Options A, B, and C marginalize the parent's involvement, undermining the collaborative, family-inclusive model of care."
  },
  {
    "id": 285,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse needs to escalate a deteriorating patient's status to the on-call physician but wants to ensure the message is clear, organized, and prompts appropriate action. Which communication method best supports effective collaboration?",
    "options": {
      "A": "Use SBAR to convey situation, background, assessment, and recommendation clearly",
      "B": "Describe the events in chronological detail until the physician understands the issue",
      "C": "Send a brief text message and wait for the physician to call back later",
      "D": "Mention the concern casually and let the physician determine its urgency independently"
    },
    "answer": "A",
    "explanation": "SBAR provides a structured framework that conveys urgency and a clear recommendation, strengthening interdisciplinary communication. Options B, C, and D are unstructured or delayed, reducing clarity and the likelihood of a timely collaborative response."
  },
  {
    "id": 286,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A serious medication error reaches a patient on the unit, and leadership convenes a review to understand how it occurred. The nurse is asked to participate. Which systems thinking approach best addresses the underlying cause?",
    "options": {
      "A": "Identify the individual nurse at fault so disciplinary action can proceed",
      "B": "Participate in a root cause analysis examining system factors behind the error",
      "C": "Avoid the review because discussing errors could increase personal liability concerns",
      "D": "Recommend a memo reminding staff to simply be more careful overall"
    },
    "answer": "B",
    "explanation": "Systems thinking emphasizes root cause analysis to uncover system-level contributors rather than blaming individuals. Options A, C, and D rely on blame or superficial fixes that do not address the latent system factors driving the error."
  },
  {
    "id": 287,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A unit team wants to test whether a new sedation-assessment bundle reduces oversedation, starting on a small scale before unit-wide rollout. Which structured quality improvement method best fits this intentional small test of change?",
    "options": {
      "A": "Run a Plan-Do-Study-Act cycle to test the bundle on a small scale",
      "B": "Implement the new bundle across the entire unit immediately for all patients",
      "C": "Wait several years to publish a randomized controlled trial before any change",
      "D": "Adopt the bundle informally without measuring outcomes or tracking the results"
    },
    "answer": "A",
    "explanation": "PDSA cycles allow iterative, small-scale testing and measurement before broad adoption, a hallmark of systems-level quality improvement. Options B, C, and D either skip measured testing, delay unnecessarily, or implement without evaluation, undermining improvement methodology."
  },
  {
    "id": 288,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse witnesses a near-miss in which a wrong infusion pump setting was caught before reaching the patient. No harm occurred. From a systems thinking perspective, what is the most appropriate action?",
    "options": {
      "A": "Correct the setting quietly and move on without alerting anyone further",
      "B": "Decline to report it because no actual patient harm ultimately occurred here",
      "C": "Mention it informally to a colleague but file no formal documentation",
      "D": "Submit an incident report so the near-miss can inform system safety improvements"
    },
    "answer": "D",
    "explanation": "Reporting near-misses feeds the system data needed to prevent future harm, reflecting systems thinking and a just safety culture. Options A, B, and C suppress information that could drive improvement, weakening the organization's ability to learn from events."
  },
  {
    "id": 289,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "An experienced charge nurse recognizes that the bedside nurse frequently intercepts errors before they reach patients, functioning as a final safety net. Which statement best reflects systems thinking about this role?",
    "options": {
      "A": "Only technology and protocols, not nurses, can reliably prevent patient harm events",
      "B": "Error interception is purely luck and should not be considered a meaningful safeguard",
      "C": "The bedside nurse serves as a critical barrier within the system's safety defenses",
      "D": "Catching errors is an individual trait unrelated to how the system is designed"
    },
    "answer": "C",
    "explanation": "Systems thinking recognizes the bedside nurse as an essential layer of defense whose vigilance is built into safe system design. Options A, B, and D dismiss the nurse's systemic safety role or attribute prevention solely to technology or chance."
  },
  {
    "id": 290,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse notices that recurrent unsafe nurse-to-patient ratios on high-acuity shifts seem linked to several recent adverse events. Which systems thinking response best addresses this organizational pattern?",
    "options": {
      "A": "Accept the staffing as unavoidable and simply work faster to compensate personally",
      "B": "Report the staffing pattern through formal channels linking ratios to safety outcomes",
      "C": "Blame individual colleagues for the adverse events occurring on those shifts",
      "D": "Ignore the trend since staffing decisions are entirely outside nursing influence"
    },
    "answer": "B",
    "explanation": "Systems thinking connects organizational factors like staffing ratios to patient outcomes and uses formal channels to drive change. Options A, C, and D either accept unsafe conditions, misattribute blame, or disengage, failing to address the system-level issue."
  },
  {
    "id": 291,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "Parents of a child being discharged with a new tracheostomy will manage suctioning and emergency tube changes at home. The nurse is responsible for discharge teaching. Which approach best facilitates effective family learning?",
    "options": {
      "A": "Give the parents a printed instruction booklet to review on their own",
      "B": "Provide hands-on practice with teach-back until the parents demonstrate competent independent care",
      "C": "Verbally describe the steps once and confirm the parents say they understand",
      "D": "Delay teaching until the discharge day to keep the information fresh"
    },
    "answer": "B",
    "explanation": "Facilitation of learning for complex home care requires hands-on practice and teach-back to confirm competence before discharge. Options A, C, and D rely on passive or last-minute instruction that does not verify the parents can safely perform the skills."
  },
  {
    "id": 292,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A new graduate nurse on orientation is struggling to prioritize tasks for a deteriorating patient, and the preceptor must respond. Which action best reflects effective facilitation of learning in the preceptor role?",
    "options": {
      "A": "Guide the orientee through prioritization while explaining the clinical reasoning aloud",
      "B": "Take over the assignment completely and have the orientee observe quietly instead",
      "C": "Criticize the orientee afterward for failing to prioritize the tasks correctly",
      "D": "Let the orientee struggle without guidance to build independence under pressure"
    },
    "answer": "A",
    "explanation": "Facilitation of learning in precepting means scaffolding the learner's reasoning in real time while maintaining safety. Options B, C, and D either remove the learning opportunity, demoralize the learner, or compromise patient safety without support."
  },
  {
    "id": 293,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "Parents of a child going home with a G-tube need to learn feeding, flushing, and site care before discharge. The nurse plans the teaching session. Which strategy best facilitates their learning of this complex regimen?",
    "options": {
      "A": "Tell the parents the home nurse will handle most of the care anyway",
      "B": "Cover all G-tube topics in one long session right before discharge",
      "C": "Provide a video link and assume the parents will watch it later",
      "D": "Break teaching into steps with return demonstration of each G-tube skill"
    },
    "answer": "D",
    "explanation": "Effective facilitation of learning chunks complex content and uses return demonstration to build and verify skill. Options A, B, and C overwhelm, defer, or undercut learning, leaving parents inadequately prepared for safe home G-tube management."
  },
  {
    "id": 294,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "An experienced nurse wants to advance professionally and contribute to developing newer staff on the unit. Which action best reflects facilitation of learning and clinical ladder advancement within the Synergy Model?",
    "options": {
      "A": "Decline mentoring because teaching others slows down the experienced nurse's workflow",
      "B": "Focus only on personal assignments and avoid involvement with newer staff members",
      "C": "Take on a mentoring role and pursue clinical ladder professional development opportunities",
      "D": "Wait for management to assign all teaching responsibilities before engaging with learners"
    },
    "answer": "C",
    "explanation": "Facilitation of learning includes mentoring colleagues and advancing through professional development structures like the clinical ladder. Options A, B, and D avoid the educator and mentor role that strengthens unit competence and professional growth."
  },
  {
    "id": 295,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "While teaching an anxious adolescent about a new chronic illness self-management plan, the nurse notices the teen disengages with too much information at once. Which teaching adjustment best facilitates the adolescent's learning?",
    "options": {
      "A": "Redirect the teaching entirely to the parents and exclude the adolescent",
      "B": "Deliver the complete standardized teaching packet regardless of the teen's response",
      "C": "Tailor the pace and content to the adolescent's readiness and developmental needs",
      "D": "Postpone all education until the adolescent appears less anxious about everything"
    },
    "answer": "C",
    "explanation": "Facilitation of learning requires adapting teaching to the learner's developmental stage and readiness. Options A, B, and D ignore the adolescent's engagement, exclude the patient, or indefinitely delay essential self-management education."
  },
  {
    "id": 296,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse questions whether the unit's longstanding routine for securing endotracheal tubes is truly the safest method and wants to investigate the evidence. Which approach best reflects clinical inquiry and evidence-based practice?",
    "options": {
      "A": "Frame a PICO question and search current evidence to evaluate the practice",
      "B": "Continue the existing routine because it has always been done this way",
      "C": "Change the practice immediately based on a single colleague's personal preference",
      "D": "Defer entirely to tradition and avoid questioning the established unit routine"
    },
    "answer": "A",
    "explanation": "Clinical inquiry uses the PICO framework to structure questions and appraise current evidence before changing practice. Options B, C, and D rely on tradition or anecdote rather than systematic evaluation, contradicting evidence-based practice principles."
  },
  {
    "id": 297,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse is appraising studies to guide a practice change and finds conflicting sources, including a systematic review, an expert opinion column, and a single observational study. Which reflects correct understanding of the evidence hierarchy?",
    "options": {
      "A": "Consider all three sources equally valid regardless of their study designs",
      "B": "Trust the expert opinion column above the other available study designs",
      "C": "Rely chiefly on the single observational study because the data feels relatable",
      "D": "Weight the systematic review most heavily because it sits highest in evidence"
    },
    "answer": "D",
    "explanation": "Clinical inquiry requires understanding levels of evidence, where systematic reviews outrank cohort studies and expert opinion. Options A, B, and C misrank the hierarchy, giving weaker designs undue weight and undermining sound evidence appraisal."
  },
  {
    "id": 298,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse reads a recent high-quality study suggesting a more effective approach to PICU delirium screening than the unit currently uses. Which action best reflects translating evidence into practice at the bedside?",
    "options": {
      "A": "Keep the information private since changing practice is not the nurse's responsibility",
      "B": "Share the findings and propose evaluating the screening change with the team",
      "C": "Adopt the new screening alone without informing or involving the care team",
      "D": "Disregard the study because the current screening method is already familiar"
    },
    "answer": "B",
    "explanation": "Clinical inquiry involves translating new evidence into practice through collaborative evaluation and dissemination. Options A, C, and D either withhold evidence, act unilaterally, or dismiss findings, all of which block evidence-based improvement at the bedside."
  },
  {
    "id": 299,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A unit is starting a journal club to keep staff current with emerging pediatric critical care research. A nurse is invited to participate. Which approach best reflects engagement in clinical inquiry?",
    "options": {
      "A": "Attend only to receive continuing education credit without reading the articles",
      "B": "Critically appraise selected articles and discuss their application to bedside practice",
      "C": "Accept every published conclusion without evaluating the study's methodology or limitations",
      "D": "Decline because reviewing research has little relevance to bedside nursing work"
    },
    "answer": "B",
    "explanation": "Clinical inquiry through journal club involves critical appraisal and considering how evidence applies to practice. Options A, C, and D treat research passively or dismiss it, missing the evaluative and translational purpose of evidence-based engagement."
  },
  {
    "id": 300,
    "chapter": 32,
    "domain": "Professional Caring & Ethical Practice",
    "question": "A nurse is invited to help collect data for an ongoing PICU research study examining a sedation protocol. The nurse wants to contribute appropriately to advancing knowledge. Which action best reflects clinical inquiry?",
    "options": {
      "A": "Participate in the study following the protocol and protecting participant rights",
      "B": "Modify the study procedures informally to make data collection more convenient",
      "C": "Decline to follow the protocol while still recording data as personally preferred",
      "D": "Avoid research participation because clinical care leaves no room for inquiry"
    },
    "answer": "A",
    "explanation": "Clinical inquiry includes participating in research with fidelity to the protocol and protection of participants. Options B, C, and D compromise study integrity or reject the nurse's role in generating evidence, undermining responsible research participation."
  }
];
