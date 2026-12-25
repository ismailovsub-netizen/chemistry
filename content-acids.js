unit('a','Acids and bases','pH, buffers and titrations',[

lesson('a-def','Acids give protons, bases take them',[
T('Brønsted–Lowry',`> Proton, H^+ :: A hydrogen atom without its electron.
> Acid :: A proton (H^+) donor.
> Base :: A proton acceptor. It needs a lone pair to form the new bond.`,'transfer'),
T('In water',`> H_3O^+ :: Water that has accepted a proton. H^+(aq) means the same.
> OH^- :: Water that has lost a proton.
An acid gives H^+ to water:
= HNO_3 + H_2O -> H_3O^+ + NO_3^-
A base takes H^+ from water:
= NH_3 + H_2O <=> NH_4^+ + OH^-`),
Q('a','In NH_3 + H_2O <=> NH_4^+ + OH^-, what does water do?',['It acts as an acid','It acts as a base','It is a spectator','It is a catalyst'],'Water gives H^+ to NH_3, so here it is the proton donor.'),
T('Conjugate pairs',`> Conjugate acid–base pair :: Two species that differ by one H^+. Write acid/base.
1. Find the species that loses H^+. It is the acid. What is left is its conjugate base.
2. Find the species that gains H^+. It is the base. The result is its conjugate acid.
! H_2SO_4/SO_4^{2-} is not a pair: the difference is two H^+.`),
T('Worked solution: identify the pairs',`~ Bac 2025, A1 a)
HCOOH + H_2O <=> HCOO^- + H_3O^+
1. HCOOH loses H^+ and becomes HCOO^-. Pair 1: **HCOOH/HCOO^-**
2. H_2O gains H^+ and becomes H_3O^+. Pair 2: **H_3O^+/H_2O**`),
Q('b','What is the conjugate base of HCO_3^-?',['CO_3^{2-}','H_2CO_3','OH^-','CO_2'],'Take one H^+ away: HCO_3^- becomes CO_3^{2-}.'),
Q('c','What is the conjugate acid of HCO_3^-?',['H_2CO_3','CO_3^{2-}','H_3O^+','HCO_3'],'Add one H^+: HCO_3^- becomes H_2CO_3.'),
T('Amphoteric species',`> Amphoteric :: Can act as an acid and as a base.
Examples: H_2O, HCO_3^-, HSO_4^-, HPO_4^{2-}.
= HCO_3^- + H_2O <=> CO_3^{2-} + H_3O^+   (acid)
= HCO_3^- + H_2O <=> H_2CO_3 + OH^-   (base)`),
T('Diprotic acids',`> Diprotic acid :: Can give two protons, one after the other.
= H_2SO_4 + H_2O -> HSO_4^- + H_3O^+
= HSO_4^- + H_2O <=> SO_4^{2-} + H_3O^+
The first step is complete. The second is an equilibrium, because H^+ must leave a negative ion.`),
T('Worked solution: two ionisation steps',`~ Bac 2022, A1 a)
Write both steps for the weak diprotic acid H_2S.
1. Each step loses one H^+. Both are weak, so use <=>.
= H_2S + H_2O <=> HS^- + H_3O^+
= HS^- + H_2O <=> S^{2-} + H_3O^+
2. Check the charges: 0 = −1 + 1, then −1 = −2 + 1.`),
W('d','CH_3COO^- + H_2O <=> CH_3COOH + OH^-. Identify the two conjugate acid–base pairs.',['CH_3COOH/CH_3COO^-','H_2O/OH^-'])]),

lesson('a-ph','The pH scale',[
T('Definition of pH',`= pH = −log[H_3O^+]
= [H_3O^+] = 10^{-pH}
- More H_3O^+ gives a **lower** pH.
- 1 pH unit is a factor of **10** in [H_3O^+].`,'phscale'),
T('From concentration to pH, and back',`[H_3O^+] = 2.0 × 10^{-3} mol dm^{-3}
= pH = −log(2.0 × 10^{-3}) = **2.70**
pH = 4.74
= [H_3O^+] = 10^{-4.74} = **1.8 × 10^{-5}** mol dm^{-3}`),
N('a','A solution has [H_3O^+] = 1.0 × 10^{-3} mol dm^{-3}. What is its pH?',3,.01,'','pH = −log(1.0 × 10^{-3}) = 3.00.'),
N('b','Vinegar has pH 2.80. What is [H_3O^+]? Answer in ×10^{-3} mol dm^{-3}.',1.58,.02,'× 10^{-3} mol dm^{-3}','[H_3O^+] = 10^{-2.80} = 1.58 × 10^{-3} mol dm^{-3}.'),
T('Water ionises itself',`= 2H_2O(l) <=> H_3O^+(aq) + OH^-(aq)
> Ionic product of water, K_w :: The equilibrium constant of this reaction.
= K_w = [H_3O^+][OH^-] = 1.0 × 10^{-14} at 25 °C
This is true in **every** solution in water. When one ion increases, the other decreases.`),
T('Acidic, neutral, basic',`| Solution | Ions | pH at 25 °C |
| acidic | [H_3O^+] > [OH^-] | below 7 |
| neutral | [H_3O^+] = [OH^-] | 7 |
| basic | [H_3O^+] < [OH^-] | above 7 |`,'kwbars'),
T('Worked solution: both ions from the pH',`~ Bac 2026, A1
A solution has pH 8.90 at 25 °C. Find [H_3O^+] and [OH^-].
1. [H_3O^+] = 10^{-8.90} = **1.3 × 10^{-9} mol dm^{-3}**
2. [OH^-] = {K_w//[H_3O^+]} = {1.0 × 10^{-14}//1.26 × 10^{-9}} = **7.9 × 10^{-6} mol dm^{-3}**
3. [OH^-] > [H_3O^+], so the solution is basic.`),
Q('c','[H_3O^+] in a solution is 1.0 × 10^{-4} mol dm^{-3}. What is [OH^-] at 25 °C?',['1.0 × 10^{-10} mol dm^{-3}','1.0 × 10^{-4} mol dm^{-3}','1.0 × 10^{-7} mol dm^{-3}','0'],'[OH^-] = {1.0 × 10^{-14}//1.0 × 10^{-4}} = 1.0 × 10^{-10} mol dm^{-3}.'),
T('pOH',`= pOH = −log[OH^-]
= pH + pOH = 14 (at 25 °C)
A base gives you [OH^-]. Find pOH first, then the pH.`),
N('d','A solution has [OH^-] = 1.0 × 10^{-2} mol dm^{-3} at 25 °C. What is its pH?',12,.01,'','pOH = 2.00, so pH = 14 − 2.00 = 12.00.'),
T('Neutral is not always pH 7',`Self-ionisation is endothermic. Heating shifts it right, so K_w rises and the pH of pure water falls: 6.6 at 50 °C.
The water is still neutral, because [H_3O^+] = [OH^-].`),
Q('e','Pure water at 50 °C has pH 6.6. Is it acidic?',['No, it is neutral: [H_3O^+] = [OH^-]','Yes, because the pH is below 7','Yes, because heating adds H^+','No, it is basic'],'Self-ionisation is endothermic, so K_w rises with temperature and the neutral pH drops. The two ions are still equal.')]),

lesson('a-strength','Strong and weak',[
T('Definitions',`> Ionise :: Give a proton to water and form ions.
> Strong acid :: Fully ionises in water. Arrow ->
> Weak acid :: Only partially ionises in water. Arrow <=>`,'beakers'),
T('Strong and weak: the list',`| | Strong | Weak |
| Acids | HCl, HBr, HI, HNO_3, H_2SO_4 (first step) | CH_3COOH, HCOOH, HF, HCN, H_2CO_3, NH_4^+ |
| Bases | NaOH, KOH, Ca(OH)_2 | NH_3, CH_3COO^-, CO_3^{2-} |`),
T('Strong is not concentrated',`> Strong or weak :: The fraction of the acid that ionises.
> Concentrated or dilute :: The moles of acid in each dm^3.
! Calling a dilute acid weak.`),
Q('a','Which is a dilute solution of a strong acid?',['0.001 mol dm^{-3} HCl','0.001 mol dm^{-3} CH_3COOH','10 mol dm^{-3} HCl','10 mol dm^{-3} CH_3COOH'],'HCl is strong, and 0.001 mol dm^{-3} is dilute.'),
T('Worked solution: prove that an acid is strong',`~ Bac 2021, A1 a)
0.0316 mol dm^{-3} HI has pH 1.50. Show that HI is strong.
1. [H_3O^+] = 10^{-1.50} = 0.0316 mol dm^{-3}
2. This equals the concentration of the acid.
3. So every HI has ionised: HI is a **strong acid**.
! Writing only “the pH is low”. Compare [H_3O^+] with c.`),
T('K_a and pK_a',`= HA + H_2O <=> H_3O^+ + A^-
= K_a = {[H_3O^+][A^-]//[HA]}
= pK_a = −log K_a
Larger K_a, **smaller pK_a**: stronger acid.
Water is the solvent, so it is left out.`,'ladder'),
Q('b','Methanoic acid has pK_a 3.75 and ethanoic acid 4.74. Which is stronger?',['Methanoic acid','Ethanoic acid','They are equal','You need the concentrations'],'Smaller pK_a, bigger K_a, stronger acid.'),
T('K_b for bases',`= B + H_2O <=> BH^+ + OH^-
= K_b = {[BH^+][OH^-]//[B]}
For a conjugate pair at 25 °C:
= K_a × K_b = K_w = 1.0 × 10^{-14}
= pK_a + pK_b = 14
The stronger the acid, the weaker its conjugate base.`),
T('Worked example: pK_a and K_b',`HF has K_a = 6.8 × 10^{-4}. Find pK_a, and K_b of F^-.
1. pK_a = −log(6.8 × 10^{-4}) = **3.17**
2. K_b = {K_w//K_a} = {1.0 × 10^{-14}//6.8 × 10^{-4}} = **1.5 × 10^{-11}**`),
N('c','The pK_a of NH_4^+ is 9.25. What is the pK_b of NH_3 at 25 °C?',4.75,.005,'','pK_b = 14 − 9.25 = 4.75.'),
T('Worked solution: order the hydrogen halides',`~ Bac 2021, A1 b)
Bond energies in kJ mol^{-1}: H–F 570, H–Cl 431, H–Br 366, H–I 298. Order the acids by strength.
1. An acid must break its H–X bond to give H^+.
2. The lower the bond energy, the easier this is.
3. Strongest first: **HI > HBr > HCl > HF**
! Arguing with the electronegativity of F. The bond strength decides.`),
W('d','Define a strong acid and a weak acid.',['A strong acid is fully ionised in water.','A weak acid is only partially ionised in water.'])]),

lesson('a-strong','pH of strong acids and bases',[
T('Strong acid',`All of the acid ionises, so [H_3O^+] = c.
= pH = −log c
0.020 mol dm^{-3} HCl:
= pH = −log 0.020 = **1.70**`),
N('a','What is the pH of 0.050 mol dm^{-3} HNO_3?',1.3,.01,'','HNO_3 is strong: [H_3O^+] = 0.050, pH = −log 0.050 = 1.30.'),
T('Strong base',`1. Find [OH^-]. NaOH gives one OH^-, Ca(OH)_2 gives **two**.
2. pOH = −log[OH^-]
3. pH = 14 − pOH
! Stopping at pOH. A base cannot have pH 1.`),
T('Worked solution: pH of NaOH',`~ Bac 2025, A1 a)
Find the pH of 0.250 mol dm^{-3} NaOH at 25 °C.
1. NaOH is a strong base: [OH^-] = 0.250 mol dm^{-3}
2. pOH = −log 0.250 = 0.60
3. pH = 14 − 0.60 = **13.40**`),
N('b','What is the pH of 0.020 mol dm^{-3} NaOH at 25 °C?',12.3,.01,'','pOH = −log 0.020 = 1.70, so pH = 14 − 1.70 = 12.30.'),
N('c','What is the pH of 0.010 mol dm^{-3} Ca(OH)_2 at 25 °C?',12.3,.01,'','Two OH^- each: [OH^-] = 0.020. pOH = 1.70, pH = 12.30.'),
T('Dilution',`Diluting a strong acid 10 times raises its pH by 1. Diluting a strong base 10 times lowers its pH by 1.
The pH can approach 7 but not cross it. Below about 10^{-6} mol dm^{-3} the H_3O^+ from water must be counted: 10^{-8} mol dm^{-3} HCl has pH 6.98, not 8.`),
Q('d','HCl of pH 2 is diluted 100 times. What is the new pH?',['4','200','0','2.01'],'Two factors of 10 raise the pH by 2.'),
T('Mix a strong acid and a strong base',`1. Find n(H_3O^+) and n(OH^-).
2. Subtract: the smaller amount is used up.
3. Divide what is left by the **total** volume.
4. Calculate the pH.`),
T('Worked example',`40.0 cm^3 of 0.0200 mol dm^{-3} HCl + 20.0 cm^3 of 0.0100 mol dm^{-3} NaOH
1. n(H_3O^+) = 8.0 × 10^{-4} mol, n(OH^-) = 2.0 × 10^{-4} mol
2. Left: 6.0 × 10^{-4} mol H_3O^+
3. [H_3O^+] = {6.0 × 10^{-4}//0.0600} = 0.010 mol dm^{-3}
4. pH = **2.00**
! Dividing by 40.0 cm^3 instead of 60.0 cm^3.`),
N('e','30.0 cm^3 of 0.100 mol dm^{-3} HCl is mixed with 10.0 cm^3 of 0.100 mol dm^{-3} NaOH. What is the pH?',1.3,.01,'','Left: 3.0 × 10^{-3} − 1.0 × 10^{-3} = 2.0 × 10^{-3} mol in 40.0 cm^3. [H_3O^+] = 0.0500, pH = 1.30.')]),

lesson('a-weak','pH of weak acids and bases',[
T('Which formula?',`Decide what is in the solution first.`,'choose'),
T('Weak acid: the table',`Only a small part x of the acid ionises.
| | HA | H_3O^+ | A^- |
| I | c | 0 | 0 |
| C | −x | +x | +x |
| E | c − x | x | x |
= K_a = {x × x//c − x}`),
T('Two approximations: write both',`1. The H_3O^+ from water is negligible, so [A^-] = [H_3O^+].
2. The acid is only slightly ionised, so [HA] ≈ c.
Then:
= K_a = {[H_3O^+]^2//c}
= [H_3O^+] = √{K_a × c}
Check at the end: [H_3O^+] must be below 5 % of c.
! Using pH = −log c. That is for strong acids only.`),
T('Worked solution: pH of a weak acid',`~ Bac 2021, A1 a)
Find the pH of 0.250 mol dm^{-3} methanoic acid, pK_a = 3.75.
1. K_a = 10^{-3.75} = 1.78 × 10^{-4}
2. [A^-] = [H_3O^+] and [HA] ≈ 0.250
3. [H_3O^+] = √{1.78 × 10^{-4} × 0.250} = 6.67 × 10^{-3} mol dm^{-3}
4. pH = −log(6.67 × 10^{-3}) = **2.18**
Check: {6.67 × 10^{-3}//0.250} = 2.7 %, below 5 %.`),
N('a','What is the pH of 0.050 mol dm^{-3} ethanoic acid? K_a = 1.8 × 10^{-5}.',3.02,.015,'','[H_3O^+] = √{1.8 × 10^{-5} × 0.050} = 9.5 × 10^{-4} mol dm^{-3}, so pH = 3.02.'),
Q('b','Which mistake gives pH 1.0 for 0.10 mol dm^{-3} ethanoic acid?',['Using pH = −log c, as if it were strong','Forgetting the square root','Using K_b instead of K_a','Rounding too early'],'pH = −log c is only for strong acids.'),
T('Weak base',`= [OH^-] = √{K_b × c}
1. If you know K_a of the conjugate acid: K_b = {K_w//K_a}
2. Find [OH^-], then pOH.
3. pH = 14 − pOH`),
N('c','What is the pH of 0.20 mol dm^{-3} NH_3? K_b = 1.8 × 10^{-5}.',11.28,.015,'','[OH^-] = √{1.8 × 10^{-5} × 0.20} = 1.90 × 10^{-3}. pOH = 2.72, pH = 11.28.'),
T('Worked solution: K_a from a pH',`~ Bac 2025, A1 a)
A 0.120 mol dm^{-3} weak acid has pH 2.85. Find K_a.
1. [H_3O^+] = 10^{-2.85} = 1.41 × 10^{-3} mol dm^{-3}
2. [A^-] = [H_3O^+] = 1.41 × 10^{-3}
3. 1.41 × 10^{-3} is much smaller than 0.120, so [HA] ≈ 0.120
4. K_a = {(1.41 × 10^{-3})^2//0.120} = **1.7 × 10^{-5}**`),
N('d','A 0.025 mol dm^{-3} weak acid has pH 4.50. What is K_a? Answer in ×10^{-8}.',4,.05,'× 10^{-8}','[H_3O^+] = 10^{-4.50} = 3.16 × 10^{-5}, so K_a = {(3.16 × 10^{-5})^2//0.025} = 4.0 × 10^{-8}.'),
T('Worked solution: concentration from a pH',`~ Bac 2024, A1 d)
A sodium ethanoate solution has pH 8.80. K_b(CH_3COO^-) = 5.6 × 10^{-10}. Find [CH_3COO^-].
1. pOH = 14.00 − 8.80 = 5.20
2. [OH^-] = 10^{-5.20} = 6.31 × 10^{-6} mol dm^{-3}
3. K_b = {[OH^-]^2//[CH_3COO^-]}, so [CH_3COO^-] = {[OH^-]^2//K_b}
4. {(6.31 × 10^{-6})^2//5.6 × 10^{-10}} = **0.071 mol dm^{-3}**`),
T('Degree of ionisation',`> Degree of ionisation, α :: The fraction of the acid that has ionised.
= α = {[H_3O^+]//c}
Diluting a weak acid **increases** α, but [H_3O^+] still falls, so the pH rises.
If α is above 5 %, do not use [HA] ≈ c. Solve the quadratic:
= x^2 + K_ax − K_ac = 0`)]),

lesson('a-salts','Reactions and salts',[
T('Reactions of acids',`| Acid + | Products |
| reactive metal | salt + H_2 |
| metal oxide or hydroxide | salt + H_2O |
| carbonate or hydrogencarbonate | salt + H_2O + CO_2 |
= Mg + 2HCl -> MgCl_2 + H_2
= CaCO_3 + 2HCl -> CaCl_2 + H_2O + CO_2`),
Q('a','Which gas forms when an acid meets a carbonate?',['CO_2','H_2','O_2','Cl_2'],'Fizzing with a carbonate is a test for an acid.'),
T('Direction of an acid–base reaction',`The equilibrium lies on the side of the **weaker** acid (larger pK_a).
= K = {K_a(acid on the left)//K_a(acid on the right)}
= K = 10^{pK_a(right) − pK_a(left)}
CH_3COOH + NH_3 <=> CH_3COO^- + NH_4^+
1. Acids: CH_3COOH (4.74) and NH_4^+ (9.25)
2. K = 10^{9.25 − 4.74} = 3.2 × 10^4
3. K is large: it lies far to the right.`),
Q('b','HNO_3 is added to a solution of CH_3COO^-. What mostly forms?',['CH_3COOH and NO_3^-','Nothing','CH_4 and CO_2','CH_3COO^- and H_2NO_3^+'],'HNO_3 is a much stronger acid, so it gives its proton to ethanoate.'),
T('Which ions react with water?',`> Salt :: An ionic compound of the positive ion of a base and the negative ion of an acid.
| Ion | Comes from | In water |
| Na^+, K^+ | strong base | no reaction |
| Cl^-, NO_3^- | strong acid | no reaction |
| CH_3COO^-, F^- | weak acid | weak base, forms OH^- |
| NH_4^+ | weak base | weak acid, forms H_3O^+ |`),
T('Method: acidic, neutral or basic?',`1. Split the salt into its ions.
2. Cross out ions that do not react.
3. Write the equation of the other ion with water.
4. OH^- forms: basic. H_3O^+ forms: acidic. No reaction: neutral.`),
T('Worked solution: ammonium salt',`~ Bac 2023, A1 b)
Is a solution of (NH_4)_2SO_4 acidic, neutral or basic?
1. Ions: NH_4^+ and SO_4^{2-}
2. SO_4^{2-} is an extremely weak base, so it can be ignored.
3. NH_4^+ is the conjugate acid of the weak base NH_3:
= NH_4^+ + H_2O <=> NH_3 + H_3O^+
4. H_3O^+ forms: the solution is **acidic**.`),
Q('c','Which solution has a pH above 7?',['CH_3COONa','NaCl','NH_4Cl','KNO_3'],'Ethanoate is the conjugate base of a weak acid, so it makes OH^- in water.'),
T('Worked solution: sodium salt of a weak acid',`~ Bac 2021, A1 d)
Explain with an equation why NaCN(aq) has a pH above 7.
1. Na^+ does not react with water.
2. CN^- is the conjugate base of the weak acid HCN:
= CN^- + H_2O <=> HCN + OH^-
3. OH^- forms, so the pH is **above 7**.`),
N('d','What is the pH of 0.20 mol dm^{-3} sodium methanoate at 25 °C? K_a(HCOOH) = 1.8 × 10^{-4}.',8.52,.02,'','K_b = {1.0 × 10^{-14}//1.8 × 10^{-4}} = 5.6 × 10^{-11}. [OH^-] = √{5.6 × 10^{-11} × 0.20} = 3.3 × 10^{-6}. pOH = 5.48, pH = 8.52.'),
T('Ions that can do both',`Compare K_a with K_b. The larger one decides.
| Ion | K_a | K_b | Solution |
| HCO_3^- | 5.6 × 10^{-11} | 2.3 × 10^{-8} | basic |
| HSO_4^- | 1.2 × 10^{-2} | ≈ 0 | acidic |`),
W('e','Is a solution of ammonium nitrate acidic, neutral or basic? Explain with an equation.',['Acidic.','NH_4^+ is the conjugate acid of a weak base, and NO_3^- does not react with water.','NH_4^+ + H_2O <=> NH_3 + H_3O^+'])]),

lesson('a-buffers','How a buffer holds its pH',[
T('Definition: learn both halves',`**A buffer solution resists large changes in pH (1) when small quantities of a strong acid or strong base are added (1).**
It contains a **weak acid** and **its conjugate base** in similar amounts, such as CH_3COOH and CH_3COO^-, or NH_4^+ and NH_3.
! Writing “the pH stays constant”. It changes a little.`),
T('How it works',`Added H_3O^+ reacts with the base:
= CH_3COO^- + H_3O^+ -> CH_3COOH + H_2O
Added OH^- reacts with the acid:
= CH_3COOH + OH^- -> CH_3COO^- + H_2O
The added ion is used up. The ratio of base to acid changes only a little, so the pH changes only a little.`,'buffer'),
Q('a','A little NaOH is added to an ethanoic acid / ethanoate buffer. Which particle reacts with the OH^-?',['CH_3COOH','CH_3COO^-','Na^+','H_2O only'],'The acid partner gives a proton to OH^-, making CH_3COO^- and water.'),
T('Worked solution: one ion that does both',`~ Bac 2024, A1 b)
Explain with equations how H_2PO_4^- helps blood to resist a change in pH.
1. It reacts with added OH^-:
= H_2PO_4^- + OH^- -> HPO_4^{2-} + H_2O
2. It reacts with added H_3O^+:
= H_2PO_4^- + H_3O^+ -> H_3PO_4 + H_2O
Put the added ion on the **left** of each equation.`),
T('pH of a buffer',`= pH = pK_a + log {[A^-]//[HA]}
- Base on top, acid below.
- You can use moles, because both are in the same volume.
- Equal amounts: log 1 = 0, so **pH = pK_a**.
- More base: pH above pK_a. More acid: pH below pK_a.
! Putting the acid on top.`,'bufzone'),
N('b','A buffer has equal amounts of CH_3COOH and CH_3COO^- (pK_a = 4.74). What is its pH?',4.74,.005,'','The ratio is 1 and log 1 = 0, so pH = pK_a = 4.74.'),
N('c','A buffer has 0.20 mol CH_3COO^- and 0.10 mol CH_3COOH (pK_a = 4.74). What is its pH?',5.04,.01,'','pH = 4.74 + log {0.20//0.10} = 4.74 + 0.30 = 5.04. More base than acid, so above pK_a.'),
T('Worked solution: pH from masses',`~ Bac 2021, A1 d)
1.00 dm^3 contains 6.80 g HCOONa (M = 68.01) and 0.0500 mol HCOOH. pK_a = 3.75.
1. n(HCOO^-) = n(HCOONa) = {6.80//68.01} = 0.100 mol
2. n(HCOOH) = 0.0500 mol
3. pH = 3.75 + log {0.100//0.0500} = 3.75 + 0.30
4. pH = **4.05**
Check: more base than acid, so the pH is above pK_a.`),
T('Range of a buffer',`= pH = pK_a ± 1
Outside this range one of the two is more than 10 times smaller, so there is too little of it to react.
Choose the pair whose pK_a is closest to the pH you need.`),
T('Worked solution: choose a pair',`~ Bac 2022, A1 b)
Which pair suits pH 7.0: CH_3COOH/CH_3COO^- (4.74), H_2PO_4^-/HPO_4^{2-} (7.21) or NH_4^+/NH_3 (9.25)?
1. Ranges: 3.74 to 5.74, 6.21 to 8.21, 8.25 to 10.25
2. Only the second range contains 7.0.
3. Answer: **H_2PO_4^-/HPO_4^{2-}**`),
T('Three ways to make a buffer',`1. Mix a weak acid with its salt.
2. Add a strong base to an **excess** of the weak acid.
3. Add a strong acid to an **excess** of the salt.
In 2 and 3, half as many moles of the strong reagent gives equal amounts, so pH = pK_a.`),
Q('d','Which mixture is a buffer?',['0.20 mol CH_3COOH + 0.10 mol NaOH','0.10 mol CH_3COOH + 0.10 mol NaOH','0.20 mol HCl + 0.10 mol NaOH','0.10 mol HCl + 0.10 mol NaCl'],'Half of the ethanoic acid is left and half has become ethanoate, so both partners are there. HCl is strong: it can never be half of a buffer.'),
T('Worked solution: make a buffer',`~ Bac 2023, A1 d)
Solutions of NH_3, NH_4Cl, HCl and NaOH all have the same concentration. Make 150 cm^3 of buffer with pH = pK_a.
Equal amounts of NH_3 and NH_4^+ are needed.
1. NH_3 + NH_4Cl, ratio 1 : 1: **75 cm^3 + 75 cm^3**
2. NH_3 + HCl, ratio 2 : 1: **100 cm^3 + 50 cm^3**. HCl turns half of the NH_3 into NH_4^+.
3. NH_4Cl + NaOH, ratio 2 : 1: **100 cm^3 + 50 cm^3**. NaOH turns half of the NH_4^+ into NH_3.
! Equal volumes of NH_3 and HCl. All the NH_3 reacts, so there is no buffer.`),
N('e','40.0 cm^3 of 0.100 mol dm^{-3} ethanoic acid (pK_a = 4.74) is mixed with 10.0 cm^3 of 0.100 mol dm^{-3} NaOH. What is the pH?',4.26,.01,'','Acid: 4.0 × 10^{-3} − 1.0 × 10^{-3} = 3.0 × 10^{-3} mol left. Base: 1.0 × 10^{-3} mol formed. pH = 4.74 + log {1.0//3.0} = 4.74 − 0.48 = 4.26.'),
W('f','Explain why the pH of an ethanoic acid / ethanoate buffer hardly changes when a little HCl is added.',['CH_3COO^- + H_3O^+ -> CH_3COOH + H_2O','So the added H_3O^+ is used up.','The ratio of CH_3COO^- to CH_3COOH changes only a little, so the pH hardly changes.'])]),

lesson('a-titr','Titrations',[
T('What a titration is',`> Titration :: A solution of known concentration is added from a **burette** to a measured volume of an unknown solution until the reaction is complete.
> Titrant :: The solution in the burette.`,'apparatus'),
T('Equivalence and end point',`> Equivalence point :: The two substances have been mixed in the ratio of the balanced equation.
> End point :: The indicator changes colour.
Choose the indicator so that both happen at the same volume, V_E.
At equivalence, for a 1 : 1 reaction:
= c_AV_A = c_BV_E`),
T('Worked solution: concentration from V_E',`~ Bac 2023, A1 c)
25.0 cm^3 of ethylamine, C_2H_5NH_2, needs 18.0 cm^3 of 0.0200 mol dm^{-3} HCl.
1. C_2H_5NH_2 + HCl -> C_2H_5NH_3^+ + Cl^-, ratio 1 : 1
2. n(HCl) = 0.0200 × 0.0180 = 3.60 × 10^{-4} mol = n(C_2H_5NH_2)
3. c = {3.60 × 10^{-4}//0.0250} = **0.0144 mol dm^{-3}**`),
N('a','20.0 cm^3 of ethanoic acid needs 16.0 cm^3 of 0.100 mol dm^{-3} NaOH. What is the concentration of the acid?',.08,.0005,'mol dm^{-3}','c_A = {0.100 × 16.0//20.0} = 0.0800 mol dm^{-3}.'),
Q('b','20.0 cm^3 of 0.1 mol dm^{-3} HCl and 20.0 cm^3 of 0.1 mol dm^{-3} CH_3COOH: which needs more NaOH?',['Both need the same','HCl, because it is stronger','CH_3COOH, because it is weaker','CH_3COOH does not react with NaOH'],'Same moles of acid. As OH^- removes H_3O^+, the weak acid keeps ionising until all of it has reacted.'),
T('The three curves',`Tap each curve. Look at three things: the pH at the start, at half-equivalence (½E) and at equivalence (E).`,'titr'),
T('Read V_E from a curve',`1. Draw a tangent just before the steep part.
2. Draw a parallel tangent just after it.
3. Draw a third parallel line exactly between them.
4. It crosses the curve at the equivalence point. Read V_E below it.`,'tangent'),
T('Half-equivalence',`> Half-equivalence :: Half of V_E has been added. Half of HA has become A^-.
So [HA] = [A^-], and
= pH = pK_a
The flat part around it is the **buffer region**: both HA and A^- are present.
For a weak base you read the pK_a of its conjugate acid.`),
N('c','A weak acid is titrated with NaOH. V_E = 18.0 cm^3. At which volume is the pH equal to pK_a?',9,.01,'cm^3','At half-equivalence: {18.0//2} = 9.0 cm^3.'),
T('Worked solution: pK_b from a curve',`~ Bac 2023, A1 c)
For ethylamine, V_E = 18.0 cm^3 and the pH at 9.0 cm^3 is 10.8. Find pK_b.
1. 9.0 cm^3 is half of V_E, so pH = pK_a(C_2H_5NH_3^+) = 10.8
2. pK_b = 14.0 − 10.8 = **3.2**
! Giving 10.8 as pK_b.`),
T('pH at equivalence',`| Titration | In the flask at E | pH at E |
| strong + strong | spectator ions only | 7 |
| weak acid + strong base | A^-, a weak base | above 7 |
| weak base + strong acid | BH^+, a weak acid | below 7 |
! Writing that it is always 7.`),
Q('d','NH_3 is titrated with HCl. What is the pH at equivalence?',['Below 7, because NH_4^+ is a weak acid','Exactly 7','Above 7, because NH_3 is a base','Equal to pK_a'],'All the NH_3 has become NH_4^+, which gives H_3O^+ in water.'),
N('e','20.0 cm^3 of 0.100 mol dm^{-3} NH_3 is titrated with 0.100 mol dm^{-3} HCl. What is the pH at equivalence? K_a(NH_4^+) = 5.6 × 10^{-10}.',5.28,.02,'','2.0 × 10^{-3} mol NH_4^+ in 40.0 cm^3 is 0.050 mol dm^{-3}. [H_3O^+] = √{5.6 × 10^{-10} × 0.050} = 5.3 × 10^{-6}, pH = 5.28.'),
T('Worked solution: mass percentage',`~ Bac 2026, A1
1.00 g of a hand warmer is dissolved to make 100 cm^3. 20.0 cm^3 of this needs 14.5 cm^3 of 0.100 mol dm^{-3} HCl. Find the percentage of CH_3COONa (M = 82.04).
1. CH_3COO^- + H_3O^+ -> CH_3COOH + H_2O, ratio 1 : 1
2. n in 20.0 cm^3 = 0.100 × 0.0145 = 1.45 × 10^{-3} mol
3. n in 100 cm^3 = 5 × 1.45 × 10^{-3} = 7.25 × 10^{-3} mol
4. m = 7.25 × 10^{-3} × 82.04 = 0.595 g
5. {0.595//1.00} × 100 % = **59.5 %**
! Forgetting the factor 5.`)]),

lesson('a-points','pH at any point of a titration',[
T('The method',`1. Find the moles of acid and of base.
2. The reaction is complete: subtract to find what is left and what has formed.
3. Look at what is in the flask and choose the formula.
4. Use the **total** volume for a concentration.`),
T('What is in the flask?',`Weak acid HA titrated with NaOH:
| Point | In the flask | Formula |
| start | HA | [H_3O^+] = √{K_ac} |
| before E | HA and A^- | pH = pK_a + log {n(A^-)//n(HA)} |
| half-equivalence | HA = A^- | pH = pK_a |
| at E | A^- | [OH^-] = √{K_bc} |
| after E | excess OH^- | pOH = −log[OH^-] |`),
T('Worked example: before equivalence',`20.0 cm^3 of 0.100 mol dm^{-3} CH_3COOH (pK_a = 4.74) + 5.0 cm^3 of 0.100 mol dm^{-3} NaOH
1. n(HA) = 2.0 × 10^{-3} mol, n(OH^-) = 5.0 × 10^{-4} mol
2. HA left = 1.5 × 10^{-3} mol, A^- formed = 5.0 × 10^{-4} mol
3. pH = 4.74 + log {5.0 × 10^{-4}//1.5 × 10^{-3}} = 4.74 − 0.48
4. pH = **4.26**`),
T('Worked solution: why pH = pK_a',`~ Bac 2025, A1 a)
12.5 cm^3 of 0.200 mol dm^{-3} NaOH is added to 25.0 cm^3 of 0.200 mol dm^{-3} HA. Show that pH = pK_a.
1. n(HA) at the start = 0.200 × 0.0250 = 5.00 × 10^{-3} mol
2. n(OH^-) added = 0.200 × 0.0125 = 2.50 × 10^{-3} mol
3. HA left = 2.50 × 10^{-3} mol, A^- formed = 2.50 × 10^{-3} mol
4. pH = pK_a + log 1 = **pK_a**`),
T('Worked example: at equivalence',`20.0 cm^3 of 0.100 mol dm^{-3} CH_3COOH + 20.0 cm^3 of 0.100 mol dm^{-3} NaOH, K_a = 1.8 × 10^{-5}
1. All HA has become A^-: 2.0 × 10^{-3} mol
2. Total volume 40.0 cm^3, so [A^-] = 0.0500 mol dm^{-3}
3. K_b = {1.0 × 10^{-14}//1.8 × 10^{-5}} = 5.6 × 10^{-10}
4. [OH^-] = √{5.6 × 10^{-10} × 0.0500} = 5.3 × 10^{-6}
5. pOH = 5.28, pH = **8.72**`),
Q('a','NaOH is added to a weak acid, past the equivalence point. Which species sets the pH?',['The excess OH^-','HA','A^-','Na^+'],'OH^- from the strong base is present in excess. It gives far more OH^- than the weak base A^- does.'),
N('b','20.0 cm^3 of 0.100 mol dm^{-3} CH_3COOH (pK_a = 4.74) is mixed with 15.0 cm^3 of 0.100 mol dm^{-3} NaOH. What is the pH?',5.22,.015,'','HA left: 0.50 × 10^{-3} mol. A^- formed: 1.50 × 10^{-3} mol. pH = 4.74 + log {1.50//0.50} = 4.74 + 0.48 = 5.22.'),
N('c','20.0 cm^3 of 0.100 mol dm^{-3} CH_3COOH is mixed with 30.0 cm^3 of 0.100 mol dm^{-3} NaOH at 25 °C. What is the pH?',12.3,.02,'','OH^- left: 3.0 × 10^{-3} − 2.0 × 10^{-3} = 1.0 × 10^{-3} mol in 50.0 cm^3, so [OH^-] = 0.0200. pOH = 1.70, pH = 12.30.')]),

lesson('a-ind','Indicators',[
T('What an indicator is',`> Indicator :: A weak acid, HIn, that has a different colour from its conjugate base, In^-.
= HIn + H_2O <=> In^- + H_3O^+
- Acidic solution: [H_3O^+] is high, it shifts left. You see the colour of **HIn**.
- Basic solution: OH^- removes H_3O^+, it shifts right. You see the colour of **In^-**.`),
T('Colour range',`= pH = pK_{In} ± 1
Below this range HIn is more than 10 times more concentrated. Above it, In^- is. You then see only one colour.`),
Q('a','An indicator has pK_{In} = 9. Over which pH range does it change colour?',['About 8 to 10','About 6 to 8','Exactly at 9','0 to 14'],'pK_{In} ± 1, because below or above that one form is at least ten times more common.'),
T('Choose an indicator',`1. Find the pH at equivalence.
2. Choose the indicator whose range contains it.
3. The range must lie inside the steep part of the curve.
! Choosing the one with a range near 7 without checking.`,'indcurve'),
T('Common indicators',`Use the ranges printed in the question. They can differ a little from these.`,'indbars'),
Q('b','Which indicator suits ethanoic acid titrated with NaOH (pH 8.7 at equivalence)?',['Phenolphthalein, 8.2 to 9.8','Methyl orange, 3.1 to 4.4','Methyl red, 4.4 to 6.2','Universal indicator'],'8.7 lies inside the range of phenolphthalein.'),
Q('c','Which one suits ammonia titrated with HCl (pH 5.3 at equivalence)?',['Methyl red, 4.4 to 6.2','Phenolphthalein, 8.2 to 9.8','Bromothymol blue, 6.0 to 7.6','Thymol blue, 8.0 to 9.6'],'5.3 lies inside the range of methyl red.'),
T('Worked solution: choose and justify',`~ Bac 2023, A1 c) and Bac 2025, A1 a)
Ethylamine is titrated with HCl; the pH at equivalence is 6.4. Choose from methyl orange (3.1 to 4.4), bromocresol purple (5.2 to 6.8) and phenolphthalein (8.2 to 9.8).
1. The range must contain 6.4.
2. Answer: **bromocresol purple** (1)
3. Reason: the pH at equivalence, 6.4, lies between 5.2 and 6.8. (1)`),
T('In the lab',`- Use 2 or 3 drops. The indicator is a weak acid, so a large amount uses up titrant.
- Universal indicator changes gradually. It shows an approximate pH, but not an equivalence point.`),
W('d','Choose an indicator for a weak acid with pH 8.4 at equivalence, and justify your choice.',['Phenolphthalein.','Its range (8.2 to 9.8) contains the pH at equivalence, 8.4.'])])
]);
