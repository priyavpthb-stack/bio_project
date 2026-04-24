import { CellData, Note, QuizQuestion } from './types';

export const ANIMAL_CELL: CellData = {
  type: 'animal',
  organelles: [
    {
      id: 'nucleus',
      name: 'Nucleus',
      description: 'The control center of the cell, containing genetic material (DNA). It controls all cell activities.',
      position: [0, 0, 0],
      color: '#7c5fff'
    },
    {
      id: 'mitochondria',
      name: 'Mitochondria',
      description: 'The powerhouse of the cell, where ATP (energy) is produced through cellular respiration.',
      position: [1.8, -0.5, 1.2],
      color: '#ff6b6b'
    },
    {
      id: 'golgi',
      name: 'Golgi Apparatus',
      description: 'Modifies, sorts, and packages proteins and lipids for secretion or delivery to other organelles.',
      position: [-1.5, -1.2, 0.8],
      color: '#ffa94d'
    },
    {
      id: 'er',
      name: 'Rough Endoplasmic Reticulum',
      description: 'A membrane network studded with ribosomes that synthesises and folds proteins.',
      position: [0.5, -1.8, -0.5],
      color: '#ffd166'
    },
    {
      id: 'smoothEr',
      name: 'Smooth Endoplasmic Reticulum',
      description: 'A tubular membrane network without ribosomes; makes lipids and detoxifies chemicals.',
      position: [-0.6, -1.4, 1.5],
      color: '#ffb86b'
    },
    {
      id: 'ribosome',
      name: 'Ribosomes',
      description: 'Tiny particles of RNA and protein that assemble amino acids into proteins.',
      position: [1.4, 1.0, -1.4],
      color: '#ffe066'
    },
    {
      id: 'peroxisome',
      name: 'Peroxisome',
      description: 'Breaks down fatty acids and detoxifies hydrogen peroxide using oxidative enzymes.',
      position: [-1.7, -0.2, 1.4],
      color: '#fcc419'
    },
    {
      id: 'centrosome',
      name: 'Centrosome',
      description: 'A pair of perpendicular centrioles that organise microtubules during cell division.',
      position: [0.1, 1.9, 1.3],
      color: '#a5d8ff'
    },
    {
      id: 'cytoskeleton',
      name: 'Cytoskeleton',
      description: 'A network of microtubules and filaments that gives the cell shape and enables transport.',
      position: [1.7, -1.3, -1.0],
      color: '#74c0fc'
    },
    {
      id: 'lysosome',
      name: 'Lysosome',
      description: 'Contains digestive enzymes to break down waste materials and cellular debris.',
      position: [-1.8, 1.5, -0.5],
      color: '#e056fd'
    },
    {
      id: 'vesicle-1',
      name: 'Vesicle',
      description: 'Small membrane-bound sacs that move products into, out of, and within a cell.',
      position: [1.2, 1.8, 0.5],
      color: '#dfe6e9'
    },
    {
      id: 'vesicle-2',
      name: 'Vesicle',
      description: 'Small membrane-bound sacs that move products into, out of, and within a cell.',
      position: [-0.8, -1.5, -1.5],
      color: '#b2bec3'
    },
    {
      id: 'vesicle-3',
      name: 'Vesicle',
      description: 'Small membrane-bound sacs that move products into, out of, and within a cell.',
      position: [2.2, 0.2, -0.8],
      color: '#dfe6e9'
    }
  ]
};

export const PLANT_CELL: CellData = {
  type: 'plant',
  organelles: [
    // Plants typically lack centrosomes — filter that out from the shared list
    ...ANIMAL_CELL.organelles.filter((o) => o.id !== 'centrosome'),
    {
      id: 'plasmodesmata',
      name: 'Plasmodesmata',
      description: 'Tiny channels through the cell wall that connect neighbouring plant cells.',
      position: [0, 2.6, 0],
      color: '#a9e34b'
    },
    {
      id: 'chloroplast',
      name: 'Chloroplast',
      description: 'The site of photosynthesis, converting light energy into chemical energy (glucose).',
      position: [1.8, 1.2, 0],
      color: '#51cf66'
    },
    {
      id: 'vacuole',
      name: 'Large Central Vacuole',
      description: 'Stores water, nutrients, and waste products; maintains turgor pressure in plant cells.',
      position: [-1, 0.5, -1.5],
      color: '#74c0fc'
    },
    {
      id: 'cellwall',
      name: 'Cell Wall',
      description: 'A rigid outer layer made of cellulose that provides structural support and protection.',
      position: [0, 0, -2.5],
      color: '#69db7c'
    }
  ]
};

export const STUDY_NOTES: Note[] = [
  /* ============================================================
     MODULE 1 — CELL: THE BASIC UNIT OF LIFE & BIOMOLECULES
     ============================================================ */
  {
    id: 'm1-1',
    title: 'The Cell — Structure & Functions',
    category: 'Module 1',
    content: `🔹 Definition
• The cell is the basic structural and functional unit of all living organisms.

🔹 Cell Theory (Schleiden, Schwann, Virchow)
1. All living organisms are composed of cells.
2. The cell is the basic unit of structure and function.
3. All cells arise from pre-existing cells.

⸻

🔹 Major Parts of a Cell

1. Cell / Plasma Membrane
• Phospholipid bilayer with proteins (Fluid Mosaic Model).
• Selectively permeable — controls entry & exit of substances.

2. Cytoplasm
• Jelly-like fluid containing organelles; site of most metabolic reactions.

3. Nucleus
• Contains DNA; controls all cell activities.

4. Organelles (eukaryotic cells)
• Mitochondria — ATP production.
• Ribosomes — protein synthesis.
• Endoplasmic Reticulum — protein/lipid synthesis & transport.
• Golgi Apparatus — modification, sorting & packaging.
• Lysosomes — intracellular digestion.
• Peroxisomes — detoxification, fatty-acid oxidation.
• Cytoskeleton — shape, movement, division.

⸻

🔹 Functions of a Cell
• Nutrition, respiration, excretion, growth, reproduction, response to stimuli.

🔹 Quick Recap (Exam-ready)
• Cells are the smallest unit of life.
• Eukaryotic cells have a nucleus + membrane-bound organelles.
• Mitochondria → energy, Ribosomes → protein, Nucleus → control.`
  },
  {
    id: 'm1-2',
    title: 'Plant vs Animal · Prokaryotic vs Eukaryotic',
    category: 'Module 1',
    content: `🔹 Prokaryotic vs Eukaryotic Cells

| Feature | Prokaryotic | Eukaryotic |
|---|---|---|
| Nucleus | Absent (nucleoid) | Present, membrane-bound |
| Membrane organelles | Absent | Present |
| DNA | Circular, single | Linear, multiple chromosomes |
| Size | 1–10 μm | 10–100 μm |
| Examples | Bacteria, Archaea | Plants, Animals, Fungi, Protists |

⸻

🔹 Plant vs Animal Cells

| Feature | Plant Cell | Animal Cell |
|---|---|---|
| Cell wall | Present (cellulose) | Absent |
| Chloroplasts | Present | Absent |
| Vacuole | One large central | Small, many |
| Shape | Fixed, rectangular | Irregular, rounded |
| Centrosome | Usually absent | Present |
| Plasmodesmata | Present | Absent |

⸻

🔹 Why It Matters in Engineering
• Bacterial (prokaryotic) cells are used as factories in recombinant DNA technology.
• Plant cell walls inspire biodegradable plastics & filters.
• Animal cells used in vaccine production & tissue engineering.

🔹 High-Yield Points
• Cellulose cell wall = plant identifier.
• Bacteria = prokaryote = no nucleus.
• Centriole = animal cell.`
  },
  {
    id: 'm1-3',
    title: 'Stem Cells & Their Applications',
    category: 'Module 1',
    content: `🔹 What are Stem Cells?
• Unspecialised cells with two unique properties:
  1. Self-renewal — divide repeatedly.
  2. Potency — differentiate into specialised cell types.

⸻

🔹 Classification by Potency
• Totipotent: form all cell types + extra-embryonic tissues (zygote).
• Pluripotent: form any body cell (embryonic stem cells).
• Multipotent: form a limited range (hematopoietic stem cells).
• Unipotent: produce only one cell type (skin stem cells).

⸻

🔹 Sources
• Embryonic Stem Cells (ESCs) — from blastocyst's inner cell mass.
• Adult/Somatic Stem Cells — bone marrow, skin, intestine.
• Induced Pluripotent Stem Cells (iPSCs) — adult cells reprogrammed using Yamanaka factors (Oct4, Sox2, Klf4, c-Myc).

⸻

🔹 Applications (VTU favourite)
• Regenerative medicine — repairing tissues, organs.
• Bone-marrow transplants — leukaemia, lymphoma.
• Drug testing on patient-derived iPSCs.
• Disease modelling — Parkinson's, diabetes, cardiac disease.
• Tissue engineering — artificial skin, cartilage.
• Spinal cord injury research.

⸻

🔹 Ethical Considerations
• Use of human embryos for ESCs raises ethical concerns.
• iPSCs avoid these issues by reprogramming adult cells.

🔹 Key Insight
• All body cells share the same DNA — different cells just express different genes.`
  },
  {
    id: 'm1-4',
    title: 'Carbohydrates — Properties & Functions',
    category: 'Module 1',
    content: `🔹 Definition
• Polyhydroxy aldehydes/ketones with general formula (CH₂O)ₙ.
• Primary source of biological energy.

⸻

🔹 Classification
1. Monosaccharides — simplest sugars (Glucose, Fructose, Galactose).
2. Disaccharides — two monosaccharides (Sucrose = G + F, Lactose = G + Gal, Maltose = G + G).
3. Oligosaccharides — 3–10 sugar units.
4. Polysaccharides — many sugar units (Starch, Glycogen, Cellulose, Chitin).

⸻

🔹 Properties
• Sweet to taste (most), water-soluble (small ones).
• Reducing vs non-reducing sugars.
• Form glycosidic bonds (α or β).

⸻

🔹 Biological Functions
• Energy: glucose → ATP via cellular respiration.
• Storage: starch (plants), glycogen (animals — liver/muscle).
• Structure: cellulose (plant cell wall), chitin (insect/fungal cell wall).
• Recognition: glycoproteins on cell surfaces (blood groups).

⸻

🔹 Engineering Relevance
• Cellulose used in paper, water filters, biodegradable packaging.
• Starch & sugars fermented into bioethanol.
• Polylactic acid (PLA) bioplastic from corn starch.

🔹 Quick Recap
• Carbs = energy + structure.
• Glucose = body's preferred fuel.
• Cellulose & chitin = structural carbs.`
  },
  {
    id: 'm1-5',
    title: 'Nucleic Acids — DNA & RNA',
    category: 'Module 1',
    content: `🔹 Building Blocks
• Nucleotide = nitrogenous base + pentose sugar + phosphate group.
• Bases:
  – Purines: Adenine (A), Guanine (G).
  – Pyrimidines: Cytosine (C), Thymine (T in DNA), Uracil (U in RNA).

⸻

🔹 DNA (Deoxyribonucleic Acid)
• Double helix — Watson & Crick, 1953.
• Sugar = deoxyribose; antiparallel strands.
• Base pairing: A–T (2 H-bonds), G–C (3 H-bonds).
• Function: stores hereditary information.

🔹 DNA Replication (Semi-conservative)
• Helicase unwinds → DNA polymerase synthesises new strands → ligase joins.
• Each daughter DNA = one old + one new strand.

⸻

🔹 RNA (Ribonucleic Acid)
• Single-stranded; sugar = ribose; U replaces T.
• Types:
  1. mRNA — carries genetic message.
  2. tRNA — delivers amino acids during translation.
  3. rRNA — structural part of ribosomes.

⸻

🔹 Central Dogma
DNA → RNA → Protein
(Transcription)   (Translation)

⸻

🔹 Functions / Importance
• Heredity, protein synthesis, gene regulation.
• Foundation of biotechnology (PCR, sequencing, gene editing).

🔹 Exam-ready Points
• A–T, G–C base pairing.
• DNA = storage; RNA = working copy.
• Always remember: helicase opens, polymerase copies, ligase seals.`
  },
  {
    id: 'm1-6',
    title: 'Proteins — Structure & Function',
    category: 'Module 1',
    content: `🔹 Building Blocks
• 20 standard amino acids linked by peptide bonds.
• Each amino acid = central carbon + amino (-NH₂) + carboxyl (-COOH) + side chain (R).

⸻

🔹 Levels of Protein Structure
1. Primary — sequence of amino acids.
2. Secondary — local folding (α-helix, β-sheet) via H-bonds.
3. Tertiary — overall 3-D shape (hydrogen, ionic, disulfide bonds).
4. Quaternary — multiple polypeptide chains together (e.g., haemoglobin).

⸻

🔹 Properties
• Denaturation by heat, pH, chemicals → loss of function.
• Highly specific function based on shape.

⸻

🔹 Functions of Proteins
• Structural — collagen, keratin.
• Transport — haemoglobin (O₂), albumin (lipids).
• Defence — antibodies (immunoglobulins).
• Enzymes — biological catalysts.
• Hormonal — insulin, growth hormone.
• Movement — actin, myosin in muscles.
• Storage — ferritin (iron).

⸻

🔹 Engineering & Health Importance
• Whey & soy protein — sports/food supplements.
• Antibodies as biomarkers in disease diagnosis.
• Recombinant insulin manufactured in bacteria.

🔹 Quick Recap
• Proteins = workhorses of the cell.
• Shape decides function — denaturation = lost function.`
  },
  {
    id: 'm1-7',
    title: 'Lipids — Glycerides, Phospholipids, Steroids',
    category: 'Module 1',
    content: `🔹 What are Lipids?
• Heterogeneous group of biomolecules — insoluble in water, soluble in organic solvents.

⸻

🔹 Major Classes

1. Triglycerides (Fats & Oils)
• Glycerol + 3 fatty acids.
• Long-term energy storage (adipose tissue).
• Saturated (no double bonds, solid) vs Unsaturated (double bonds, liquid).

2. Phospholipids
• Glycerol + 2 fatty acids + phosphate group.
• Amphipathic: hydrophilic head, hydrophobic tails.
• Form the cell membrane bilayer.

3. Steroids
• Four fused carbon rings (e.g., cholesterol, testosterone, oestrogen).
• Cell membrane fluidity, hormone synthesis.

4. Waxes
• Long-chain fatty acid + alcohol.
• Waterproofing — plant cuticle, beeswax.

⸻

🔹 Functions of Lipids
• Energy storage (more than 2× per gram vs carbs).
• Structural component of membranes.
• Hormone precursors.
• Insulation & cushioning of organs.

⸻

🔹 Engineering Applications
• Biodiesel from plant oils & algae.
• Liposomes for drug delivery (cosmetics, mRNA vaccines).
• Phospholipids used in food emulsifiers (lecithin).

🔹 Key Points
• Phospholipid bilayer = membrane core.
• Cholesterol stabilises membrane fluidity.
• Lipids = energy + structure + signalling.`
  },
  {
    id: 'm1-8',
    title: 'Enzymes, Vitamins & Hormones',
    category: 'Module 1',
    content: `🔹 Enzymes
• Biological catalysts (mostly proteins) that speed up chemical reactions.
• Properties: highly specific, reusable, sensitive to temperature & pH.

🔹 Classification (IUBMB — 6 classes)
1. Oxidoreductases — redox reactions (e.g., dehydrogenase).
2. Transferases — group transfer (e.g., kinase).
3. Hydrolases — hydrolysis (e.g., amylase, lipase).
4. Lyases — bond cleavage without water (e.g., decarboxylase).
5. Isomerases — rearrangement (e.g., phosphoglucose isomerase).
6. Ligases — bond formation with ATP (e.g., DNA ligase).

🔹 Mechanism
• Lock-and-Key Model & Induced-Fit Model.
• Affected by temperature, pH, substrate concentration, inhibitors.

⸻

🔹 Vitamins
• Organic micronutrients required in small amounts.
• Fat-soluble: A, D, E, K — stored in body fat.
• Water-soluble: B-complex, C — excreted in urine, needed daily.
• Function: enzyme cofactors, antioxidants.
• Deficiency examples: Vit A → night blindness; Vit C → scurvy; Vit D → rickets.

⸻

🔹 Hormones
• Chemical messengers from endocrine glands → travel via blood → target cells.
• Types:
  – Peptide/Protein: insulin, growth hormone.
  – Steroid: testosterone, cortisol.
  – Amino-acid derived: adrenaline, thyroxine.
• Function: regulate metabolism, growth, reproduction, mood.

⸻

🔹 Engineering Relevance
• Industrial enzymes (proteases, amylases) in detergents & food processing.
• Recombinant insulin & growth hormone.
• Vitamin enrichment of foods (fortification).

🔹 Quick Recap
• Enzymes lower activation energy → faster reactions.
• Vitamins help enzymes work (cofactors).
• Hormones coordinate distant cells.`
  },

  /* ============================================================
     MODULE 2 — BIOMOLECULES IN ENGINEERING APPLICATIONS
     ============================================================ */
  {
    id: 'm2-1',
    title: 'Carbohydrate Engineering — Filters & Bioplastics',
    category: 'Module 2',
    content: `🔹 Why Carbohydrates Matter to Engineers
• Most abundant biomass on Earth (cellulose).
• Renewable, biodegradable, low-cost feedstock.

⸻

🔹 Cellulose-Based Water Filters
• Cellulose nanofibres form porous mats → trap bacteria, viruses, heavy metals.
• Modified with silver nanoparticles for antibacterial action.
• Used in low-cost rural water purifiers.
• Advantages: cheap, biodegradable, scalable.

⸻

🔹 Bioplastics from Carbohydrates

1. PLA (Polylactic Acid)
• Made from corn starch / sugarcane.
• Lactic acid (fermented) → polymerised into PLA.
• Used in 3-D printing filament, food packaging, surgical sutures.
• Compostable, lower carbon footprint than PET.

2. PHA (Polyhydroxyalkanoates)
• Naturally produced by bacteria from sugars/lipids.
• Fully biodegradable in soil & marine environments.
• Used in medical implants, agricultural mulch films.

⸻

🔹 Comparison: Conventional vs Bioplastic
• Petroleum plastic — cheap, non-biodegradable, fossil-derived.
• PLA / PHA — slightly costlier, biodegradable, plant/microbe-derived.

🔹 Engineering Importance
• Reduces plastic waste & ocean pollution.
• Aligns with circular bioeconomy goals.
• Active research area for VTU AIML projects in sustainable computing & green tech.`
  },
  {
    id: 'm2-2',
    title: 'Nucleic Acid Applications — Vaccines & Forensics',
    category: 'Module 2',
    content: `🔹 DNA Vaccines (e.g., Rabies)
• Plasmid DNA encoding the viral antigen is injected into the body.
• Cells take up the DNA → produce the antigen → trigger immune response.
• Advantages: stable at room temp, easy to manufacture, safer than live vaccines.
• Used for veterinary rabies, certain cancers (under research).

⸻

🔹 RNA Vaccines (e.g., COVID-19)
• mRNA encoding spike protein delivered inside lipid nanoparticles.
• Cells translate mRNA → spike protein → immune system makes antibodies.
• Examples: Pfizer-BioNTech, Moderna COVID-19 vaccines.
• Pros: rapid design (weeks), no live virus.
• Cons: requires cold storage (-20 to -70 °C).

⸻

🔹 DNA Fingerprinting (Forensics)
• Each person (except identical twins) has a unique DNA pattern.
• Steps:
  1. Extract DNA from sample (blood, hair, skin).
  2. Amplify by PCR.
  3. Cut with restriction enzymes / analyse STRs (Short Tandem Repeats).
  4. Run on gel electrophoresis → unique band pattern.
• Applications: criminal investigation, paternity testing, identifying victims, archaeology.

⸻

🔹 PCR (Polymerase Chain Reaction)
• Amplifies DNA from tiny samples in vitro.
• Steps per cycle:
  1. Denaturation (~95 °C).
  2. Annealing (~55 °C) — primers bind.
  3. Extension (~72 °C) — Taq polymerase synthesises new strands.
• 30 cycles → ~1 billion copies.

🔹 Engineering / AIML Relevance
• Bioinformatics pipelines analyse DNA sequence data.
• Machine learning predicts vaccine antigens & disease genes.
• Deep learning identifies forensic patterns in mixed-DNA samples.`
  },
  {
    id: 'm2-3',
    title: 'Proteins as Food, Biomarkers & Therapeutics',
    category: 'Module 2',
    content: `🔹 Proteins as Food

1. Whey Protein
• By-product of cheese making.
• Rich in essential amino acids (BCAAs).
• Used in sports supplements, infant formula, medical nutrition.

2. Soy & Plant Proteins
• Alternative to animal protein (vegetarian / vegan).
• Used in meat analogues, protein bars.

3. Single-Cell Protein (SCP)
• Microbial biomass (algae, fungi) grown industrially.
• Sustainable protein source for animal feed.

⸻

🔹 Proteins as Biomarkers
• Biomarker = measurable indicator of biological state or disease.
• Examples:
  – Troponin → heart attack.
  – PSA (Prostate-Specific Antigen) → prostate cancer.
  – CRP (C-Reactive Protein) → inflammation.
  – HbA1c → long-term blood sugar.
• Detected by ELISA, immunoassays, lateral flow tests (e.g., COVID rapid test).

⸻

🔹 Therapeutic Proteins
• Recombinant insulin — produced by genetically engineered E. coli.
• Monoclonal antibodies (mAbs) — cancer immunotherapy (Trastuzumab, Rituximab).
• Erythropoietin — for anaemia in kidney patients.
• Clotting factors — for haemophilia.

⸻

🔹 Engineering / AIML Angle
• Protein structure prediction by AlphaFold (DeepMind) — game-changer for drug design.
• ML-based biomarker discovery from large clinical datasets.
• Computer-aided design of synthetic proteins (Rosetta, ProteinMPNN).

🔹 Quick Recap
• Whey → food.
• Troponin → diagnosis.
• mAbs → therapy.
• AI → designing new proteins.`
  },

  /* ============================================================
     MODULE 3 — HUMAN ORGAN SYSTEMS AS ENGINEERING SYSTEMS
     ============================================================ */
  {
    id: 'm3-1',
    title: 'Eye as a Camera System',
    category: 'Module 3',
    content: `🔹 Engineering Analogy
• Eye ≈ camera: lens focuses light, retina = sensor, optic nerve = data cable to brain.

⸻

🔹 Architecture of the Eye
• Cornea — transparent front, primary refraction.
• Iris & Pupil — control light intake (aperture).
• Lens — fine-focuses light onto retina (auto-focus by ciliary muscles).
• Retina — light-sensitive layer with photoreceptor cells.
• Optic nerve — transmits signals to brain.

⸻

🔹 Photoreceptors
• Rod cells (~120 million): low-light, monochrome, peripheral vision.
• Cone cells (~6–7 million): bright light, colour (3 types — Red, Green, Blue), central vision.
• Together they enable trichromatic, high-resolution vision.

⸻

🔹 Common Optical Defects & Corrections
• Myopia (short-sight) → concave lens.
• Hyperopia (long-sight) → convex lens.
• Astigmatism → cylindrical lens.
• Presbyopia → bifocal/progressive lenses.

⸻

🔹 Cataract & Lens Materials
• Cataract = clouding of natural lens (often age-related).
• Treatment: surgical replacement with Intra-Ocular Lens (IOL).
• Materials: PMMA (rigid), silicone (foldable), hydrophobic acrylic (modern, flexible).

⸻

🔹 Bionic Eye (Visual Prosthesis)
• For retinitis pigmentosa & end-stage macular degeneration.
• Camera in glasses → wireless signal → microelectrode array implanted in retina.
• Stimulates remaining retinal cells → low-resolution but functional sight restored.
• Examples: Argus II, PRIMA system.

🔹 AIML / Engineering Relevance
• Computer vision (CNNs) inspired by retinal processing.
• Image sensors (CMOS, CCD) parallel rod/cone arrays.
• AI improves bionic eye image processing & object recognition.`
  },
  {
    id: 'm3-2',
    title: 'Heart as a Pump System',
    category: 'Module 3',
    content: `🔹 Engineering Analogy
• Heart ≈ a dual positive-displacement pump.
• Two pumps in parallel: right side (pulmonary), left side (systemic).

⸻

🔹 Architecture of the Heart
• Four chambers: 2 atria + 2 ventricles.
• Valves: tricuspid, mitral, pulmonary, aortic — prevent backflow.
• Cardiac muscle (myocardium) — auto-contracting, fatigue-resistant.

🔹 Pump Cycle
• Diastole — chambers relax & fill.
• Systole — chambers contract & eject blood.
• Stroke volume × heart rate = cardiac output (~5 L/min at rest).

⸻

🔹 Electrical Signalling
• SA node (natural pacemaker) → AV node → Bundle of His → Purkinje fibres.
• Generates rhythmic action potentials.

🔹 Electrocardiogram (ECG / EKG)
• Records electrical activity of the heart.
• Waves: P (atrial depolarisation), QRS (ventricular depolarisation), T (ventricular repolarisation).
• Used to diagnose arrhythmias, MI, blockages.

⸻

🔹 Blood Vessel Blockage
• Atherosclerosis: cholesterol plaque build-up narrows arteries.
• Causes: high LDL, smoking, diabetes, hypertension.
• Result: angina, heart attack, stroke.

⸻

🔹 Biomedical Devices

1. Stents
• Mesh tubes (stainless steel, cobalt-chromium, drug-eluting polymer-coated) inserted to keep arteries open.

2. Pacemakers
• Battery-powered implants generate electrical pulses to maintain heart rhythm in bradycardia.

3. Defibrillators
• Deliver controlled shocks to restore normal rhythm during cardiac arrest.
• Implantable Cardioverter Defibrillator (ICD) for high-risk patients.

🔹 AIML Relevance
• ML-based ECG analysis detects arrhythmias automatically.
• Deep learning predicts heart-attack risk from imaging (echo, CT angiography).`
  },
  {
    id: 'm3-3',
    title: 'Lungs as a Purification System',
    category: 'Module 3',
    content: `🔹 Engineering Analogy
• Lungs ≈ gas-exchange membrane reactor — bring O₂ in, expel CO₂.

⸻

🔹 Architecture
• Trachea → Bronchi → Bronchioles → Alveoli (~300 million tiny air sacs).
• Alveoli wrapped by capillaries — site of gas exchange.
• Surface area ≈ 70 m² (about a tennis court!).

⸻

🔹 Gas Exchange Mechanism
• Inhaled air rich in O₂ diffuses across alveolar membrane → blood.
• CO₂ diffuses from blood → alveoli → exhaled.
• Driven by partial pressure gradients (Fick's law of diffusion).
• Haemoglobin transports O₂; CO₂ travels mainly as bicarbonate.

⸻

🔹 Spirometry
• Measures lung function — volumes & flow rates.
• Key parameters:
  – Tidal Volume (TV): air per normal breath.
  – Vital Capacity (VC): max air exhaled after max inhalation.
  – FEV1: forced expiratory volume in 1 sec.
  – FEV1 / FVC ratio — diagnoses obstructive vs restrictive disease.

⸻

🔹 Abnormal Physiology — COPD
• Chronic Obstructive Pulmonary Disease.
• Includes chronic bronchitis & emphysema.
• Causes: smoking, air pollution.
• Symptoms: breathlessness, wheezing, chronic cough.

⸻

🔹 Biomedical Devices

1. Ventilators
• Mechanical pumps that deliver pressurised air to lungs.
• Modes: volume-controlled, pressure-controlled.
• Critical in ICU & during COVID-19 pandemic.

2. Heart-Lung Machine (Cardiopulmonary Bypass)
• Temporarily takes over heart & lung function during open-heart surgery.
• Oxygenator + pump replaces lung gas exchange & cardiac pumping.

🔹 AIML Relevance
• Deep learning interprets chest X-rays & CT scans (TB, COVID, pneumonia).
• AI optimises ventilator settings for each patient.`
  },
  {
    id: 'm3-4',
    title: 'Kidney as a Filtration System',
    category: 'Module 3',
    content: `🔹 Engineering Analogy
• Kidney ≈ ultrafiltration + reabsorption plant.
• Filters ~180 L of plasma per day → 1.5 L of urine.

⸻

🔹 Architecture
• Two bean-shaped organs in the abdomen.
• Functional unit: nephron (~1 million per kidney).
• Each nephron = Glomerulus + Bowman's capsule + Proximal tubule + Loop of Henle + Distal tubule + Collecting duct.

⸻

🔹 Mechanism of Filtration
1. Glomerular filtration — pressure-driven filtration of blood plasma.
2. Tubular reabsorption — useful solutes (glucose, amino acids, ions, water) reabsorbed.
3. Tubular secretion — wastes (H⁺, K⁺, drugs) added to filtrate.
4. Concentration & excretion — final urine sent to bladder.

🔹 Functions
• Excretion of metabolic waste (urea, creatinine).
• Regulation of fluid balance, electrolytes, blood pH.
• Hormone secretion: erythropoietin (RBC production), renin (BP control), calcitriol (Vit D).

⸻

🔹 Chronic Kidney Disease (CKD)
• Gradual loss of kidney function.
• Causes: diabetes, hypertension, glomerulonephritis.
• Stages 1–5 based on GFR (Glomerular Filtration Rate).

⸻

🔹 Dialysis (Engineering Marvel)

1. Haemodialysis
• Blood is pumped through an external dialyser containing a semi-permeable membrane.
• Diffusion + ultrafiltration remove wastes & excess fluid.
• Done 3× weekly, ~4 hrs per session.

2. Peritoneal Dialysis
• Dialysis fluid placed in abdominal cavity uses peritoneum as natural membrane.
• Performed at home, daily.

🔹 AIML Relevance
• ML predicts CKD progression from clinical data.
• AI personalises dialysis prescriptions & predicts complications.

🔹 Quick Recap
• Nephron = filter unit.
• GFR = kidney report card.
• Dialysis = artificial kidney.`
  },

  /* ============================================================
     MODULE 4 — NERVOUS & MUSCULOSKELETAL SYSTEMS
     ============================================================ */
  {
    id: 'm4-1',
    title: 'Nervous System & Brain–Computer Interfaces',
    category: 'Module 4',
    content: `🔹 Engineering Analogy
• Nervous system ≈ biological information & control network.
• Neurons = wires; synapses = switches; brain = CPU.

⸻

🔹 Structure of a Neuron
• Dendrites — receive signals.
• Cell body (soma) — integrates inputs.
• Axon — transmits action potential.
• Myelin sheath — insulates axon, speeds up conduction.
• Synapse — junction where signal passes to next neuron via neurotransmitters.

⸻

🔹 Signal Transmission
1. Resting potential (~ −70 mV) maintained by Na⁺/K⁺ pump.
2. Stimulus opens Na⁺ channels → depolarisation → action potential (~ +40 mV).
3. Repolarisation by K⁺ efflux.
4. Signal travels along axon (saltatory conduction in myelinated fibres).
5. At synapse → neurotransmitter release → next neuron fires.

⸻

🔹 Divisions of the Nervous System
• Central NS: brain + spinal cord.
• Peripheral NS: somatic (voluntary) + autonomic (involuntary: sympathetic & parasympathetic).

⸻

🔹 Brain–Computer Interfaces (BCI)
• Direct communication between brain and external device.
• Types:
  – Invasive: electrode arrays implanted in cortex (Utah array, Neuralink).
  – Non-invasive: EEG, fNIRS.
• Applications:
  – Restoring movement in paralysed patients (robotic arms, exoskeletons).
  – Cursor / typing control by thought.
  – Speech synthesis from brain signals.
  – Cochlear implants (auditory BCI).

⸻

🔹 AIML Relevance
• Deep learning decodes neural signals into movement / speech intent.
• Spiking neural networks model biological neurons for neuromorphic chips.

🔹 Quick Recap
• Neuron = electrochemical wire.
• Synapse = chemical junction.
• BCI = brain ↔ machine link.`
  },
  {
    id: 'm4-2',
    title: 'Musculoskeletal System & Prosthetics',
    category: 'Module 4',
    content: `🔹 Engineering Analogy
• Bones ≈ structural beams; joints ≈ hinges/ball-sockets; muscles ≈ actuators.
• Together: the body's biomechanical chassis.

⸻

🔹 Components

1. Bones
• ~206 in adult human body.
• Composition: collagen (flex) + hydroxyapatite (rigidity).
• Functions: support, protection, movement, blood-cell production (marrow), mineral storage.

2. Joints
• Synovial (knee, shoulder), Cartilaginous (vertebrae), Fibrous (skull sutures).

3. Muscles
• Skeletal — voluntary, striated.
• Cardiac — involuntary, found only in heart.
• Smooth — involuntary, in walls of organs.
• Contraction by sliding-filament mechanism (actin & myosin) powered by ATP.

⸻

🔹 Robotic Arm Prosthetics
• Replace lost limb function — controlled by:
  – Myoelectric signals (EMG) from residual muscles.
  – BCI signals from brain (advanced).
• Use lightweight materials (carbon fibre, titanium).
• Multiple degrees of freedom (DoF) for natural motion.
• Sensory feedback prosthetics return touch/pressure sensation.

⸻

🔹 Engineering Solutions for Parkinson's Disease
• Parkinson's = loss of dopamine-producing neurons → tremor, rigidity, slow movement.
• Deep Brain Stimulation (DBS):
  – Electrode implanted in subthalamic nucleus.
  – Pulse generator delivers controlled stimulation.
  – Reduces motor symptoms dramatically.
• Wearable sensors + AI monitor symptoms & medication response.
• Anti-tremor utensils, exoskeletons aid daily living.

⸻

🔹 AIML Relevance
• ML decodes EMG & EEG signals to control prosthetics naturally.
• Computer vision tracks gait for early Parkinson's diagnosis.
• Reinforcement learning trains exoskeletons for adaptive walking.`
  },

  /* ============================================================
     MODULE 5 — BIOMIMETICS & BIO-INSPIRED SYSTEMS
     ============================================================ */
  {
    id: 'm5-1',
    title: 'Biomimetics — Echolocation & Photosynthesis',
    category: 'Module 5',
    content: `🔹 What is Biomimetics?
• Engineering design inspired by nature's solutions evolved over millions of years.
• Biomimicry / Bionics — same idea.

⸻

🔹 Echolocation → Sonar & Ultrasonography
• Bats & dolphins emit high-frequency sound → analyse echoes to "see" surroundings.

🔹 Engineering Adaptations
1. SONAR (Sound Navigation And Ranging)
• Used in submarines, fish-finding, ocean mapping.
• Active sonar emits pings; passive sonar listens.

2. Ultrasonography (Medical Ultrasound)
• Probe emits high-frequency sound (1–15 MHz).
• Reflected echoes from tissues form images.
• Used in pregnancy scans, cardiac imaging, abdominal scans.
• Safe — no ionising radiation.

⸻

🔹 Photosynthesis → Solar Energy & Bionic Leaf

🔹 Natural Photosynthesis
• Plants convert sunlight + CO₂ + H₂O → glucose + O₂.
• Light reactions (in thylakoids) + Calvin cycle (in stroma).

🔹 Photovoltaic (Solar) Cells
• Inspired by chlorophyll absorbing light → electron flow.
• Silicon PV cells convert sunlight directly to electricity.
• Dye-sensitised solar cells (DSSCs) literally use plant-like dye molecules.

🔹 Bionic Leaf (Artificial Photosynthesis)
• Daniel Nocera's "Bionic Leaf" — uses sunlight + water + CO₂ + bacteria → liquid fuels & fertiliser.
• Goal: store solar energy as chemical fuel (more efficient than batteries).
• Could enable carbon-neutral fuel & decentralised farming.

⸻

🔹 AIML Relevance
• ML optimises ultrasound image quality & auto-diagnoses tumours.
• AI improves solar-cell materials discovery (data-driven materials science).

🔹 Quick Recap
• Bats → sonar / ultrasound.
• Plants → photovoltaics / bionic leaf.
• Nature is the world's oldest R&D lab.`
  },
  {
    id: 'm5-2',
    title: 'Bird Flight, Lotus Effect, Velcro & Shark Skin',
    category: 'Module 5',
    content: `🔹 Bird Flight → Aircraft & GPS

🔹 Inspiration
• Wing aerodynamics: cambered (curved) shape generates lift.
• Adjustable feathers control roll & yaw.
• Birds navigate using Earth's magnetic field & visual landmarks.

🔹 Engineering Outcomes
• Aircraft wings (aerofoil shape) directly inspired by birds.
• Wright brothers studied pigeon flight for control surfaces.
• GPS navigation systems borrow from biological navigation principles.
• Drones mimic bird flight for agile manoeuvring.

⸻

🔹 Lotus Leaf Effect → Self-Cleaning Surfaces

🔹 Natural Phenomenon
• Lotus leaves are super-hydrophobic — water rolls off, taking dirt with it.
• Caused by microscopic wax-coated bumps (nano + micro roughness).

🔹 Engineering Applications
• Self-cleaning paints (Lotusan™) for buildings.
• Stain-resistant fabrics & glass.
• Anti-icing aircraft surfaces.
• Anti-fouling marine coatings.

⸻

🔹 Plant Burrs → Velcro

🔹 Inspiration
• Swiss engineer George de Mestral (1941) noticed cocklebur seeds clinging to his dog's fur.
• Tiny hooks on burrs caught loops of fur.

🔹 Outcome
• Invented Velcro: hook-and-loop fastener.
• Used in clothing, footwear, medical braces, even spacesuits.

⸻

🔹 Shark Skin → Drag Reduction

🔹 Natural Structure
• Shark skin has microscopic scales called dermal denticles, aligned in ribbed grooves.
• Reduces turbulence & drag → faster, more efficient swimming.
• Also resists bacterial growth (used in hospital surfaces).

🔹 Engineering Applications
• Speedo Fastskin swimsuits (banned in Olympics for being too good!).
• Drag-reducing coatings on aircraft & wind-turbine blades.
• Antibacterial surfaces (Sharklet™) in hospitals to prevent infections.

⸻

🔹 AIML Relevance
• Bio-inspired algorithms: genetic algorithms, ant-colony optimisation, particle swarm — all rooted in biomimetics.
• Reinforcement-learning drones imitate bird flight.

🔹 Quick Recap
• Birds → aircraft, drones, GPS.
• Lotus → self-cleaning paint.
• Burrs → Velcro.
• Shark skin → drag reduction & antibacterial surfaces.

🔹 Big Idea
• 3.8 billion years of evolution = nature's R&D budget engineers can leverage.`
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which organelle is known as the "Powerhouse of the Cell"?',
    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'],
    correctAnswer: 1,
    explanation: 'Mitochondria produce ATP through cellular respiration, providing energy for the cell.'
  },
  {
    id: 'q2',
    question: 'What is the primary function of the Chloroplast in plant cells?',
    options: ['Protein Synthesis', 'Waste Disposal', 'Photosynthesis', 'DNA Storage'],
    correctAnswer: 2,
    explanation: 'Chloroplasts capture light energy to produce glucose through photosynthesis.'
  },
  {
    id: 'q3',
    question: 'Which of the following is a characteristic of Prokaryotic cells?',
    options: ['Presence of a Nucleus', 'Membrane-bound organelles', 'Circular DNA', 'Large size'],
    correctAnswer: 2,
    explanation: 'Prokaryotes have circular DNA and lack a membrane-bound nucleus.'
  }
];
