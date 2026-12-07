# Unit III – Aromaticity, Benzene and Aryl Substitution

*Covers: aromatic / antiaromatic ★★★ (2025 Q4, 2024 Q4), electrophilic substitution of benzene ★★★ (2025 Q10ii, Q11; 2024 Q11), Friedel–Crafts ★★★, nucleophilic aromatic substitution ★★ (2024 Q13).*

---

## 1. Aromaticity: Aromatic, Antiaromatic, Non-aromatic ★★★

**Criteria (Hückel's rule)**
1. Molecule must be **cyclic**.
2. Must be **planar**.
3. Must have a **continuous cycle of overlapping p-orbitals** (fully conjugated; every ring atom sp² or with a p-orbital).
4. Must contain **(4n + 2) π electrons** (n = 0, 1, 2…: 2, 6, 10, 14…) → **aromatic** (extra stability).

| Class | Cyclic, planar, conjugated? | π electrons | Effect |
|---|---|---|---|
| **Aromatic** | Yes | 4n + 2 | Extra stabilisation, resonance energy |
| **Antiaromatic** | Yes | 4n (4, 8…) | Destabilised, very reactive; distorts to avoid planarity |
| **Non-aromatic** | Fails ≥ 1 criterion (e.g. has sp³ C, or not planar) | any | Behaves like polyene |

**How to count π electrons:** each C=C = 2 e⁻; a **carbocation** C⁺ contributes **0** (empty p-orbital); a **carbanion** C⁻ contributes **2**; hetero-atom with lone pair in conjugation = 2; **boron with an empty p-orbital = 0**.

### 2024 Q4 – answers
| Molecule | π e⁻ | Result |
|---|---|---|
| (a) Cyclopropenyl cation | 2 (one C=C + empty p) | **Aromatic** (4n+2, n=0) |
| (b) Cyclobutadiene | 4 | **Antiaromatic** (4n, n=1); rectangular, very unstable |
| (c) Cyclopentadienyl anion | 6 (two C=C + lone pair) | **Aromatic** (4n+2, n=1); explains acidity of cyclopentadiene (pKa ≈ 16) |
| (d) Cyclopentadienyl cation | 4 (two C=C + empty p) | **Antiaromatic** (4n, n=1) |

### 2025 Q4 – answers
| Molecule | π e⁻ and reasoning | Result |
|---|---|---|
| (a) **Triafulvalene** (bicyclopropenylidene) | Two cyclopropene rings joined by an exocyclic C=C. Cross-conjugated, π system is not a single cyclic conjugation of 4n+2. If the exocyclic bond is polarised, one ring becomes a cyclopropenyl **cation** (2π, aromatic) and the other a cyclopropenyl **anion** (4π, antiaromatic) – the opposing effects cancel. | **Non-aromatic** (no net aromatic stabilisation; not a normal aromatic) |
| (b) **1H-Borole** | Ring of 4 C + B. Two C=C = 4π; B has only an **empty p-orbital** (0 e⁻) → cyclic, planar, conjugated, **4π** | **Antiaromatic** (4n, n=1) |
| (c) **1H-Borepin** | 7-membered ring; three C=C = 6π; B empty p-orbital (0 e⁻) → **6π over 7 p-orbitals**, 4n+2 (n=1) | **Aromatic** |
| (d) **Naphthalene** | Two fused benzene rings, 10 π electrons (n = 2), planar, delocalised | **Aromatic** |

> **Caution:** the official answer key for (a) was not available; the polarisation argument above is the logical reasoning, and many textbooks treat triafulvene-type compounds as cross-conjugated/non-aromatic. If your teacher gave a different statement, follow the teacher's.

**Other examples to remember:** aromatic – benzene, pyridine, pyrrole, furan, thiophene, azulene, tropylium cation (6π), cyclooctatetraene dianion (10π); antiaromatic – cyclobutadiene, cyclopentadienyl cation, cyclopropenyl anion; non-aromatic – cyclooctatetraene (tub-shaped, non-planar), cyclohexane.

---

## 2. Electrophilic Aromatic Substitution (EAS) ★★★ [2024 Q11]

**Definition.** Reaction in which an **electrophile (E⁺)** replaces a hydrogen of an aromatic ring. Benzene is electron-rich (π cloud) and prefers **substitution** (retains aromaticity) over addition.

**General mechanism (arenium ion / σ-complex)**
1. **Generation of electrophile** E⁺ (using catalyst).
2. **Attack of π electrons** on E⁺ (slow, rate-determining) → **σ-complex (arenium ion / Wheland intermediate)**: a resonance-stabilised cyclohexadienyl cation; aromaticity temporarily lost.
3. **Loss of H⁺** (fast) by a base → aromaticity restored → substituted benzene.

```
C₆H₆ + E⁺ → [C₆H₅(H)E]⁺ (σ-complex, 3 resonance forms) → C₆H₅–E + H⁺
```
**Evidence:** no primary kinetic isotope effect (C₆D₆ and C₆H₆ nitrate at the same rate) → C–H cleavage is *not* rate-determining.

---

### 2.1 Nitration ★★★ [2025 Q11iii]
**Reagents/conditions:** conc. HNO₃ + conc. H₂SO₄ (**nitrating mixture**), **50–60 °C** (above 60 °C → m-dinitrobenzene).
```
C₆H₆ + HNO₃ --(conc. H₂SO₄, 50–60 °C)--> C₆H₅NO₂ + H₂O
```
**Mechanism**
1. Generation of **nitronium ion**:
   HNO₃ + 2 H₂SO₄ ⇌ **NO₂⁺** + H₃O⁺ + 2 HSO₄⁻  (H₂SO₄ protonates HNO₃ → H₂NO₃⁺ → loses H₂O).
2. Attack: benzene π electrons + NO₂⁺ → σ-complex (slow).
3. HSO₄⁻ removes H⁺ → **nitrobenzene** (pale yellow oil, smell of bitter almonds).

*Evidence for NO₂⁺:* Raman spectrum (1400 cm⁻¹), ionic salts NO₂⁺ClO₄⁻ nitrate benzene. Nitrobenzene on further nitration (fuming HNO₃, H₂SO₄, 100 °C) → **m-dinitrobenzene** (–NO₂ is meta-directing, deactivating).

### 2.2 Sulphonation ★★★ [2025 Q11ii, 2024 Q11]
**Reagents:** **fuming H₂SO₄ (oleum, H₂SO₄ + SO₃)** at room temp–80 °C (or conc. H₂SO₄ on heating).
```
C₆H₆ + H₂SO₄ (SO₃) → C₆H₅SO₃H + H₂O   (benzenesulphonic acid)
```
**Mechanism**
1. Electrophile: **SO₃** (neutral but strongly electrophilic S) or HSO₃⁺ (from 2 H₂SO₄ ⇌ SO₃ + H₃O⁺ + HSO₄⁻).
2. Benzene π attacks S of SO₃ → σ-complex (slow).
3. Loss of H⁺ → benzenesulphonate anion (C₆H₅SO₃⁻) → protonation gives **C₆H₅SO₃H**.

**Key point:** sulphonation is **reversible** (dilute H₂SO₄ + steam → benzene); used to block positions; shows kinetic isotope effect (C₆D₆ slower), so proton loss is partly rate-limiting.

### 2.3 Halogenation (Chlorination / Bromination) ★★★ [2024 Q11]
**Reagents:** Cl₂ or Br₂ with **Lewis acid (anhydrous FeCl₃, FeBr₃ or AlCl₃; Fe filings generate FeX₃)**, dark, room temperature.
```
C₆H₆ + Cl₂ --(anhyd. FeCl₃)--> C₆H₅Cl + HCl
C₆H₆ + Br₂ --(FeBr₃)--> C₆H₅Br + HBr
```
**Mechanism**
1. Polarisation: Br–Br + FeBr₃ → Br⁺ [FeBr₄]⁻ (**Br⁺**, effectively Br–Br···FeBr₃ complex).
2. π electrons attack Br⁺ → σ-complex (slow).
3. [FeBr₄]⁻ removes H⁺ → bromobenzene + HBr + FeBr₃ (catalyst regenerated).

Without Lewis acid, benzene + Cl₂ in sunlight → C₆H₆Cl₆ (BHC/gammexane/lindane), a *free-radical addition*, not EAS.

### 2.4 Iodination ★★ [2025 Q11i]
**Why special:** I₂ is the **least reactive** halogen electrophile, and the by-product **HI is a strong reducing agent** which reduces iodobenzene back to benzene (**reversible**). So an **oxidising agent** is added to destroy HI and generate I⁺.
**Reagents:** I₂ + **HNO₃** (or HIO₃, H₂O₂, or Cu²⁺/CuCl₂, Hg(OAc)₂ etc.), warm.
```
C₆H₆ + I₂ --(conc. HNO₃, Δ)--> C₆H₅I + HI
2 HI + 2 HNO₃ → I₂ + 2 NO₂ + 2 H₂O  (HI destroyed; drives reaction forward)
```
**Mechanism**
1. Oxidant converts I₂ to the electrophile **I⁺** (or I–NO₂ / I₂⁺ complex): I₂ + 2HNO₃ → 2 I⁺ + ... (written simply: I₂ + [O] → 2 I⁺).
2. Benzene π attacks I⁺ → σ-complex.
3. Loss of H⁺ → **iodobenzene**.

### 2.5 Friedel–Crafts Alkylation ★★★ [2025 Q10ii]
**Reagents:** R–X (or alkene/alcohol) + **anhydrous AlCl₃** (Lewis acid), dry conditions.
```
C₆H₆ + CH₃Cl --(anhyd. AlCl₃)--> C₆H₅CH₃ (toluene) + HCl
```
**Mechanism**
1. Formation of electrophile: R–Cl + AlCl₃ → **R⁺ [AlCl₄]⁻** (polarised complex R^δ+···Cl···AlCl₃).
2. R⁺ attacked by benzene π cloud → σ-complex.
3. [AlCl₄]⁻ removes H⁺ → alkylbenzene + HCl + AlCl₃.

**Limitations**
1. **Polyalkylation** – alkyl group activates ring (use excess benzene).
2. **Carbocation rearrangement** – n-propyl chloride gives mainly **isopropylbenzene (cumene)**, n-butyl → sec-butylbenzene.
3. Fails with strongly deactivated rings (nitrobenzene, –SO₃H, –COR) and with –NH₂ (complexes with AlCl₃).
4. Aryl/vinyl halides don't work (no stable carbocation).

### 2.6 Friedel–Crafts Acylation ★★★ [2025 Q10ii, 2024 Q11]
**Reagents:** RCOCl (acid chloride) or (RCO)₂O + **anhyd. AlCl₃ (≥ 1 equivalent, since ketone product complexes with AlCl₃)**.
```
C₆H₆ + CH₃COCl --(anhyd. AlCl₃)--> C₆H₅COCH₃ (acetophenone) + HCl
```
**Mechanism**
1. **Acylium ion** formed: CH₃COCl + AlCl₃ → CH₃–C≡O⁺ [AlCl₄]⁻ (resonance-stabilised, **no rearrangement**).
2. Benzene attacks acylium C → σ-complex.
3. [AlCl₄]⁻ removes H⁺ → ketone–AlCl₃ complex → hydrolysed (H₂O) → **acetophenone**.

**Comparison**

| Point | Alkylation | Acylation |
|---|---|---|
| Electrophile | R⁺ (carbocation) | RCO⁺ (acylium ion) |
| Rearrangement | Occurs | **Does not** occur |
| Poly-substitution | Common (product activated) | **Absent** (product deactivated) |
| AlCl₃ needed | Catalytic | ≥ 1 equiv |
| Product | Alkylbenzene | Aryl ketone (reducible to alkylbenzene by Clemmensen) |

**Synthetic use:** straight-chain alkylbenzene: C₆H₆ + RCOCl → ArCOR → Zn–Hg/HCl → ArCH₂R (n-propylbenzene from propanoyl chloride).

---

## 3. Directing Effects (supporting)
* **o/p-directing, activating:** –OH, –OR, –NH₂, –NHCOCH₃, –CH₃ (lone pair/+I/hyperconjugation stabilise ortho/para σ-complex).
* **o/p-directing, deactivating:** –X (halogens; –I outweighs +R).
* **m-directing, deactivating:** –NO₂, –CN, –COOH, –CHO, –COR, –SO₃H, –NR₃⁺.

---

## 4. Nucleophilic Aromatic Substitution (SNAr) ★★ [2024 Q13]

**Definition.** Replacement of a leaving group (usually halide) on an aromatic ring by a **nucleophile**. Aryl halides are normally inert to SN1/SN2 (sp² C–X, partial double-bond character due to resonance, ring blocks backside attack). Two mechanisms:

### 4.1 Addition–Elimination (SNAr / Bimolecular displacement)
**Conditions:** halide has strong **electron-withdrawing groups (–NO₂)** at **ortho and/or para** positions.
```
2,4-dinitrochlorobenzene + OH⁻ (aq. Na₂CO₃/NaOH, warm) → 2,4-dinitrophenol + Cl⁻
p-chloronitrobenzene + NaOH (160 °C) → p-nitrophenol
chlorobenzene + NaOH (300 °C, 200 atm; Dow) → sodium phenoxide → phenol
```
**Mechanism**
1. **Addition (slow, rate-determining):** Nu⁻ attacks the ipso carbon bearing Cl → **Meisenheimer complex** (carbanion; negative charge delocalised over the ring, onto ortho/para –NO₂ groups).
2. **Elimination (fast):** Cl⁻ leaves, restoring aromaticity.

**Notes:** Rate ∝ [ArX][Nu⁻] (second order). **Reactivity of leaving group: F > Cl ≈ Br > I** (reverse of SN2 – because step 1 is rate-determining; F's strong –I effect stabilises the intermediate). m-Nitro group has little effect (charge cannot be delocalised onto –NO₂). More EWG → faster (2,4,6-trinitrochlorobenzene (picryl chloride) hydrolyses in water at room temp.).

### 4.2 Elimination–Addition (Benzyne mechanism)
**Conditions:** aryl halide **without activating groups** + **very strong base** (NaNH₂ in liq. NH₃, −33 °C; or KNH₂).
```
C₆H₅Cl + NaNH₂ --(liq. NH₃)--> C₆H₅NH₂ (aniline) + NaCl
```
**Mechanism**
1. **Elimination:** NH₂⁻ abstracts the **ortho H**; Cl⁻ leaves → **benzyne** (1,2-didehydrobenzene), a strained, highly reactive intermediate with a weak in-plane "triple bond" (sp² orbitals overlapping sideways, not part of the π system).
2. **Addition:** NH₂⁻ adds to either carbon of benzyne → aryl carbanion.
3. Protonation by NH₃ → **aniline**.

**Evidence (J.D. Roberts, 1953):** chlorobenzene labelled with ¹⁴C at C-1 + KNH₂/NH₃ → aniline with ¹⁴C **50 % at C-1 and 50 % at C-2** – the two carbons become equivalent via a symmetrical benzyne. Also: *o*-chlorotoluene gives *o*- and *m*-toluidine; **2,6-disubstituted halides (no ortho H) do not react** – supports the mechanism. Benzyne trapped with furan by Diels–Alder.

**Comparison**

| Point | Addition–Elimination | Elimination–Addition |
|---|---|---|
| Ring activator | o/p –NO₂ necessary | Not needed |
| Base/Nu | Weak/moderate (OH⁻, RO⁻, NH₃) | Very strong (NH₂⁻) |
| Intermediate | Meisenheimer carbanion | Benzyne |
| Position of Nu | Same carbon as leaving group (ipso) | Same **or adjacent** carbon (cine-substitution) |
| Leaving-group order | F > Cl > Br > I | Br > I > Cl > F |
