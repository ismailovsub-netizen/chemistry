unit('a','Acids and bases','Protons on the move: pH, buffers, titrations and indicators.',[

lesson('a-def','Acids give protons, bases take them',[
T('Brønsted–Lowry',`- An **acid** is a proton (H^+) donor.
- A **base** is a proton acceptor.
A proton is a hydrogen atom without its electron. In water it sits on a water molecule as H_3O^+, so H^+(aq) and H_3O^+(aq) mean the same thing.`),
T('In water',`An acid gives a proton **to** water:
= HNO_3 + H_2O -> H_3O^+ + NO_3^-
A base takes a proton **from** water:
= NH_3 + H_2O <=> NH_4^+ + OH^-`),
Q('a','In NH_3 + H_2O <=> NH_4^+ + OH^-, what does water do?',['It acts as an acid','It acts as a base','It is a spectator','It is a catalyst'],'Water gives H^+ to NH_3, so here it is the proton donor.'),
T('Conjugate pairs',`Two species that differ by exactly one H^+ are a **conjugate acid–base pair**. Always write acid / base.
= HBr + H_2O -> H_3O^+ + Br^-
The pairs are HBr/Br^- and H_3O^+/H_2O. Every acid–base reaction has two pairs.
! Pairing H_2SO_4 with SO_4^{2-}. They differ by two protons. The pair is H_2SO_4/HSO_4^-.`),
Q('b','What is the conjugate base of HCO_3^-?',['CO_3^{2-}','H_2CO_3','OH^-','CO_2'],'Take one H^+ away: HCO_3^- becomes CO_3^{2-}.'),
Q('c','What is the conjugate acid of HCO_3^-?',['H_2CO_3','CO_3^{2-}','H_3O^+','HCO_3'],'Add one H^+: HCO_3^- becomes H_2CO_3.'),
T('Both at once: amphoteric',`Some species can give **or** take a proton. They are **amphoteric** (or amphiprotic): H_2O, HCO_3^-, HSO_4^-, HPO_4^{2-}.
= HCO_3^- + H_2O <=> CO_3^{2-} + H_3O^+   (as an acid)
= HCO_3^- + H_2O <=> H_2CO_3 + OH^-   (as a base)`),
T('Losing protons one at a time',`A **diprotic** acid has two protons to give, each with its own step.
= H_2SO_4 + H_2O -> HSO_4^- + H_3O^+
= HSO_4^- + H_2O <=> SO_4^{2-} + H_3O^+
The first step is complete, the second is an equilibrium.`),
W('d','CH_3COO^- + H_2O <=> CH_3COOH + OH^-. Identify the two conjugate acid–base pairs.',['CH_3COOH/CH_3COO^-','H_2O/OH^-'])]),

lesson('a-ph','The pH scale',[
T('pH counts powers of ten',`= pH = −log[H_3O^+]
= [H_3O^+] = 10^{-pH}
One step on the pH scale is a factor of 10. pH 3 has ten times more H_3O^+ than pH 4.
! Thinking that a low pH means little H_3O^+. The minus sign turns it round: low pH, high [H_3O^+].`,'phscale'),
N('a','A solution has [H_3O^+] = 1.0 × 10^{-3} mol dm^{-3}. What is its pH?',3,.01,'','pH = −log(1.0 × 10^{-3}) = 3.00.'),
N('b','Vinegar has pH 2.80. What is [H_3O^+]? Answer in ×10^{-3} mol dm^{-3}.',1.58,.02,'× 10^{-3} mol dm^{-3}','[H_3O^+] = 10^{-2.80} = 1.58 × 10^{-3} mol dm^{-3}.'),
T('Water makes its own ions',`= 2H_2O(l) <=> H_3O^+(aq) + OH^-(aq)
The **ionic product of water** is
= K_w = [H_3O^+][OH^-] = 1.0 × 10^{-14} at 25 °C
It holds in every aqueous solution. If one ion goes up, the other goes down.`),
T('Worked example',`A sample of rain has pH 5.60. Find both ions at 25 °C.
1. [H_3O^+] = 10^{-5.60} = 2.5 × 10^{-6} mol dm^{-3}
2. [OH^-] = {1.0 × 10^{-14}//2.5 × 10^{-6}} = 4.0 × 10^{-9} mol dm^{-3}
There is more H_3O^+ than OH^-, so the rain is acidic.`),
Q('c','[H_3O^+] in a solution is 1.0 × 10^{-4} mol dm^{-3}. What is [OH^-] at 25 °C?',['1.0 × 10^{-10} mol dm^{-3}','1.0 × 10^{-4} mol dm^{-3}','1.0 × 10^{-7} mol dm^{-3}','0'],'[OH^-] = {1.0 × 10^{-14}//1.0 × 10^{-4}} = 1.0 × 10^{-10} mol dm^{-3}.'),
T('pH and pOH',`= pOH = −log[OH^-]
= pH + pOH = 14 (at 25 °C)
**Neutral** means [H_3O^+] = [OH^-]. In pure water at 25 °C both are 1.0 × 10^{-7}, so the pH is 7.`),
N('d','A solution has [OH^-] = 1.0 × 10^{-2} mol dm^{-3} at 25 °C. What is its pH?',12,.01,'','pOH = 2.00, so pH = 14 − 2.00 = 12.00.'),
Q('e','Pure water at 50 °C has pH 6.6. Is it acidic?',['No, it is neutral: [H_3O^+] = [OH^-]','Yes, because the pH is below 7','Yes, because heating adds H^+','No, it is basic'],'Self-ionisation is endothermic, so K_w rises with temperature and the neutral pH drops. The two ions are still equal.')]),

lesson('a-strength','Strong and weak',[
T('Strong means all of it ionises',`- A **strong acid** is fully ionised in water: HCl, HBr, HI, HNO_3, H_2SO_4 (first step). Arrow ->
- A **weak acid** is only partly ionised: CH_3COOH, HCOOH, HF, HCN, H_2CO_3, NH_4^+. Arrow <=>
- Strong bases: NaOH, KOH, Ca(OH)_2. Weak bases: NH_3, CH_3COO^-, CO_3^{2-}.`),
T('Strong is not concentrated',`**Strong or weak** says what fraction ionises.
**Concentrated or dilute** says how much acid is in each dm^3.
A dilute strong acid and a concentrated weak acid can have the same pH.
! Calling a dilute acid weak. Weak means that only part of it ionises.`),
Q('a','Which is a dilute solution of a strong acid?',['0.001 mol dm^{-3} HCl','0.001 mol dm^{-3} CH_3COOH','10 mol dm^{-3} HCl','10 mol dm^{-3} CH_3COOH'],'HCl is strong, and 0.001 mol dm^{-3} is dilute.'),
T('K_a measures the strength',`= HA + H_2O <=> H_3O^+ + A^-
= K_a = {[H_3O^+][A^-]//[HA]}
= pK_a = −log K_a
Bigger K_a means **smaller pK_a** and a stronger acid. Water is the solvent, so it is left out.`,'ladder'),
Q('b','Methanoic acid has pK_a 3.75 and ethanoic acid 4.74. Which is stronger?',['Methanoic acid','Ethanoic acid','They are equal','You need the concentrations'],'Smaller pK_a, bigger K_a, stronger acid.'),
T('The same for bases',`= B + H_2O <=> BH^+ + OH^-
= K_b = {[BH^+][OH^-]//[B]}
For a conjugate pair:
= K_a × K_b = K_w
= pK_a + pK_b = 14
So the stronger the acid, the weaker its conjugate base.`),
T('Worked example',`HF has K_a = 6.8 × 10^{-4}. Find pK_a, and K_b of F^-.
1. pK_a = −log(6.8 × 10^{-4}) = 3.17
2. K_b = {K_w//K_a} = {1.0 × 10^{-14}//6.8 × 10^{-4}} = 1.5 × 10^{-11}
HF is a weak acid, and F^- is a very weak base.`),
N('c','The pK_a of NH_4^+ is 9.25. What is the pK_b of NH_3 at 25 °C?',4.75,.005,'','pK_b = 14 − 9.25 = 4.75.'),
T('Why HI is the strongest',`Acid strength rises HF < HCl < HBr < HI.
Down the group the H–X bond gets longer and **weaker**, so H^+ comes off more easily. The bond strength decides, not the polarity.`),
W('d','Define a strong acid and a weak acid.',['A strong acid is fully ionised in water.','A weak acid is only partially ionised in water.'])]),

lesson('a-strong','pH of strong acids and bases',[
T('Strong acid: read it straight off',`Every HA gives one H_3O^+, so
= [H_3O^+] = c
= pH = −log c`),
N('a','What is the pH of 0.050 mol dm^{-3} HNO_3?',1.3,.01,'','HNO_3 is strong: [H_3O^+] = 0.050, pH = −log 0.050 = 1.30.'),
T('Strong base: go through pOH',`1. Find [OH^-]. NaOH gives one OH^-, Ca(OH)_2 gives **two**.
2. pOH = −log[OH^-]
3. pH = 14 − pOH
! Stopping at pOH. If a base comes out with pH 1 or 2, you forgot step 3.`),
N('b','What is the pH of 0.020 mol dm^{-3} NaOH at 25 °C?',12.3,.01,'','pOH = −log 0.020 = 1.70, so pH = 14 − 1.70 = 12.30.'),
N('c','What is the pH of 0.010 mol dm^{-3} Ca(OH)_2 at 25 °C?',12.3,.01,'','Two OH^- each: [OH^-] = 0.020. pOH = 1.70, pH = 12.30.'),
T('Diluting',`Diluting a strong acid 10 times raises its pH by exactly 1.
But it never passes 7. In 10^{-8} mol dm^{-3} HCl the water itself makes more H_3O^+ than the acid does, and the pH is 6.98, not 8.`),
Q('d','HCl of pH 2 is diluted 100 times. What is the new pH?',['4','200','0','2.01'],'Two factors of 10 raise the pH by 2.'),
T('Mixing acid and base',`40.0 cm^3 of 0.0200 mol dm^{-3} HCl + 20.0 cm^3 of 0.0100 mol dm^{-3} NaOH:
1. n(H_3O^+) = 8.0 × 10^{-4} mol, n(OH^-) = 2.0 × 10^{-4} mol
2. Left over: 6.0 × 10^{-4} mol H_3O^+
3. **Total** volume = 60.0 cm^3, so [H_3O^+] = {6.0 × 10^{-4}//0.0600} = 0.010
4. pH = 2.00
! Dividing by 40.0 cm^3 instead of the total volume.`),
N('e','30.0 cm^3 of 0.100 mol dm^{-3} HCl is mixed with 10.0 cm^3 of 0.100 mol dm^{-3} NaOH. What is the pH?',1.3,.01,'','Left: 3.0 × 10^{-3} − 1.0 × 10^{-3} = 2.0 × 10^{-3} mol in 40.0 cm^3. [H_3O^+] = 0.0500, pH = 1.30.')]),

lesson('a-weak','pH of weak acids and bases',[
T('A weak acid needs K_a',`Only a little ionises, so [H_3O^+] is much smaller than c.
| | HA | H_3O^+ | A^- |
| Start | c | 0 | 0 |
| End | c − x ≈ c | x | x |
= K_a = {x^2//c}  so  [H_3O^+] = √{K_a × c}
! Using pH = −log c for a weak acid. That is for strong acids only.`),
T('State two approximations',`These sentences earn marks:
1. H_3O^+ from water is negligible, so [A^-] = [H_3O^+].
2. The acid is only slightly ionised, so [HA] ≈ c.
Check the second one at the end: [H_3O^+] should be below about 5 % of c.`),
T('Worked example',`What is the pH of 0.200 mol dm^{-3} methanoic acid? K_a = 1.8 × 10^{-4}.
1. The acid is only slightly ionised, so [HA] ≈ 0.200
2. [H_3O^+] = √{1.8 × 10^{-4} × 0.200} = 6.0 × 10^{-3} mol dm^{-3}
3. pH = −log(6.0 × 10^{-3}) = **2.22**
Check: 6.0 × 10^{-3} is 3 % of 0.200, below 5 %, so the approximation is fine.`),
N('a','What is the pH of 0.050 mol dm^{-3} ethanoic acid? K_a = 1.8 × 10^{-5}.',3.02,.015,'','[H_3O^+] = √{1.8 × 10^{-5} × 0.050} = 9.5 × 10^{-4} mol dm^{-3}, so pH = 3.02.'),
Q('b','Which mistake gives pH 1.0 for 0.10 mol dm^{-3} ethanoic acid?',['Using pH = −log c, as if it were strong','Forgetting the square root','Using K_b instead of K_a','Rounding too early'],'pH = −log c is only for strong acids.'),
T('Weak base',`= [OH^-] = √{K_b × c}
Then pOH, then pH = 14 − pOH.
If you only have K_a of the conjugate acid, first find K_b = {K_w//K_a}.`),
N('c','What is the pH of 0.20 mol dm^{-3} NH_3? K_b = 1.8 × 10^{-5}.',11.28,.015,'','[OH^-] = √{1.8 × 10^{-5} × 0.20} = 1.90 × 10^{-3}. pOH = 2.72, pH = 11.28.'),
T('Finding K_a from a pH',`1. [H_3O^+] = 10^{-pH}, and [A^-] is the same.
2. K_a = {[H_3O^+]^2//c}
0.120 mol dm^{-3} acid, pH 2.85: [H_3O^+] = 1.41 × 10^{-3}, so
= K_a = {(1.41 × 10^{-3})^2//0.120} = 1.7 × 10^{-5}`),
N('d','A 0.025 mol dm^{-3} weak acid has pH 4.50. What is K_a? Answer in ×10^{-8}.',4,.05,'× 10^{-8}','[H_3O^+] = 10^{-4.50} = 3.16 × 10^{-5}, so K_a = {(3.16 × 10^{-5})^2//0.025} = 4.0 × 10^{-8}.'),
T('Dilution changes the fraction',`The **degree of ionisation** α is the fraction that ionises.
For a weak acid, α goes **up** when you dilute. But [H_3O^+] still goes down, so the pH rises.`)]),

lesson('a-salts','Reactions and salts',[
T('What acids do',`| Acid + | Products |
| reactive metal | salt + H_2 |
| metal oxide or hydroxide | salt + H_2O |
| carbonate or hydrogencarbonate | salt + H_2O + CO_2 |
= Mg + 2HCl -> MgCl_2 + H_2
= CaCO_3 + 2HCl -> CaCl_2 + H_2O + CO_2`),
Q('a','Which gas forms when an acid meets a carbonate?',['CO_2','H_2','O_2','Cl_2'],'Fizzing with a carbonate is a test for an acid.'),
T('Which side wins?',`The stronger acid and the stronger base always react to make the **weaker** pair. Compare the pK_a of the acid on each side: the equilibrium lies away from the smaller pK_a.
= K = {K_a(acid on the left)//K_a(acid on the right)}
= CH_3COOH + NH_3 <=> CH_3COO^- + NH_4^+
pK_a 4.74 against 9.25: K = 10^{9.25 − 4.74} = 3.2 × 10^4, far to the right.`),
Q('b','HNO_3 is added to a solution of CH_3COO^-. What mostly forms?',['CH_3COOH and NO_3^-','Nothing','CH_4 and CO_2','CH_3COO^- and H_2NO_3^+'],'HNO_3 is a much stronger acid, so it gives its proton to ethanoate.'),
T('A salt can have a pH',`Split the salt into ions and ask: does one of them react with water?
- Ions from **strong** acids and bases do nothing: Na^+, K^+, Cl^-, NO_3^-.
- The ion of a **weak acid** is a base: CH_3COO^- + H_2O <=> CH_3COOH + OH^-
- The ion of a **weak base** is an acid: NH_4^+ + H_2O <=> NH_3 + H_3O^+
! Saying that every salt solution is neutral. Check both ions first.`),
Q('c','Which solution has a pH above 7?',['CH_3COONa','NaCl','NH_4Cl','KNO_3'],'Ethanoate is the conjugate base of a weak acid, so it makes OH^- in water.'),
N('d','What is the pH of 0.20 mol dm^{-3} sodium methanoate at 25 °C? K_a(HCOOH) = 1.8 × 10^{-4}.',8.52,.02,'','K_b = {1.0 × 10^{-14}//1.8 × 10^{-4}} = 5.6 × 10^{-11}. [OH^-] = √{5.6 × 10^{-11} × 0.20} = 3.3 × 10^{-6}. pOH = 5.48, pH = 8.52.'),
W('e','Is a solution of ammonium nitrate acidic, neutral or basic? Explain with an equation.',['Acidic.','NH_4^+ is the conjugate acid of a weak base, and NO_3^- does not react with water.','NH_4^+ + H_2O <=> NH_3 + H_3O^+'])]),

lesson('a-buffers','How a buffer holds its pH',[
T('What a buffer is',`**A buffer solution resists large changes in pH when small amounts of a strong acid or strong base are added.**
It contains **both** partners of a weak pair in similar amounts, such as CH_3COOH and CH_3COO^-, or NH_4^+ and NH_3.`),
T('One partner for each attack',`Acid added: the base partner takes it.
= CH_3COO^- + H_3O^+ -> CH_3COOH + H_2O
Base added: the acid partner takes it.
= CH_3COOH + OH^- -> CH_3COO^- + H_2O
The added ion is used up. The ratio of the two partners hardly changes, so the pH hardly changes.`),
Q('a','A little NaOH is added to an ethanoic acid / ethanoate buffer. Which particle reacts with the OH^-?',['CH_3COOH','CH_3COO^-','Na^+','H_2O only'],'The acid partner gives a proton to OH^-, making CH_3COO^- and water.'),
T('The buffer equation',`= pH = pK_a + log {[A^-]//[HA]}
**Base on top**, acid below. You may use moles, because both are in the same volume.
When the two are equal, log 1 = 0 and **pH = pK_a**.
! Putting the acid on top. More base must give a higher pH, so the base goes on top.`,'bufzone'),
T('Worked example',`A buffer holds 0.30 mol NH_3 and 0.15 mol NH_4^+. pK_a(NH_4^+) = 9.25.
1. The base is NH_3 and the acid is NH_4^+.
2. pH = 9.25 + log {0.30//0.15} = 9.25 + 0.30 = **9.55**
Check: there is more base than acid, so the pH is above pK_a.`),
N('b','A buffer has equal amounts of CH_3COOH and CH_3COO^- (pK_a = 4.74). What is its pH?',4.74,.005,'','The ratio is 1 and log 1 = 0, so pH = pK_a = 4.74.'),
N('c','A buffer has 0.20 mol CH_3COO^- and 0.10 mol CH_3COOH (pK_a = 4.74). What is its pH?',5.04,.01,'','pH = 4.74 + log {0.20//0.10} = 4.74 + 0.30 = 5.04. More base than acid, so above pK_a.'),
T('Three ways to make one',`1. Mix a weak acid with its salt: CH_3COOH + CH_3COONa.
2. Neutralise **part** of a weak acid with a strong base.
3. React **part** of the salt with a strong acid.
Convert exactly half and you get pH = pK_a.
A buffer works from about pK_a − 1 to pK_a + 1, so choose a pair whose pK_a is close to the pH you want.`),
Q('d','Which mixture is a buffer?',['0.20 mol CH_3COOH + 0.10 mol NaOH','0.10 mol CH_3COOH + 0.10 mol NaOH','0.20 mol HCl + 0.10 mol NaOH','0.10 mol HCl + 0.10 mol NaCl'],'Half of the ethanoic acid is left and half has become ethanoate, so both partners are there. HCl is strong: it can never be half of a buffer.'),
N('e','40.0 cm^3 of 0.100 mol dm^{-3} ethanoic acid (pK_a = 4.74) is mixed with 10.0 cm^3 of 0.100 mol dm^{-3} NaOH. What is the pH?',4.26,.01,'','Acid: 4.0 × 10^{-3} − 1.0 × 10^{-3} = 3.0 × 10^{-3} mol left. Base: 1.0 × 10^{-3} mol formed. pH = 4.74 + log {1.0//3.0} = 4.74 − 0.48 = 4.26.'),
W('f','Explain why the pH of an ethanoic acid / ethanoate buffer hardly changes when a little HCl is added.',['CH_3COO^- + H_3O^+ -> CH_3COOH + H_2O','So the added H_3O^+ is used up.','The ratio of CH_3COO^- to CH_3COOH changes only a little, so the pH hardly changes.'])]),

lesson('a-titr','Titrations',[
T('Finding an unknown concentration',`You add a solution of known concentration from a **burette** to a measured volume of the unknown in a flask, until they have exactly reacted.`,'apparatus'),
T('Two points people mix up',`- **Equivalence point**: the two substances have been mixed in the ratio of the balanced equation.
- **End point**: the indicator changes colour.
A good indicator makes them happen together.
At equivalence, for a 1 : 1 reaction:
= c_AV_A = c_BV_E`),
T('Worked example',`25.0 cm^3 of HCl needs 18.5 cm^3 of 0.100 mol dm^{-3} NaOH.
1. n(NaOH) = 0.100 × 0.0185 = 1.85 × 10^{-3} mol
2. HCl + NaOH -> NaCl + H_2O, ratio 1 : 1, so n(HCl) = 1.85 × 10^{-3} mol
3. c(HCl) = {1.85 × 10^{-3}//0.0250} = **0.0740 mol dm^{-3}**`),
N('a','20.0 cm^3 of ethanoic acid needs 16.0 cm^3 of 0.100 mol dm^{-3} NaOH. What is the concentration of the acid?',.08,.0005,'mol dm^{-3}','c_A = {0.100 × 16.0//20.0} = 0.0800 mol dm^{-3}.'),
Q('b','20.0 cm^3 of 0.1 mol dm^{-3} HCl and 20.0 cm^3 of 0.1 mol dm^{-3} CH_3COOH: which needs more NaOH?',['Both need the same','HCl, because it is stronger','CH_3COOH, because it is weaker','CH_3COOH does not react with NaOH'],'Same moles of acid. As OH^- removes H_3O^+, the weak acid keeps ionising until all of it has reacted.'),
T('Read the curve',`Switch between the three curves. Look at the start, the half-way point, and the pH at equivalence (E).`,'titr'),
T('Half-equivalence',`Half the weak acid has become its conjugate base, so [HA] = [A^-] and
= pH = pK_a
That is how you read pK_a from a curve: find V_E, halve it, read the pH there. The flat part around it is the **buffer zone**.`),
N('c','A weak acid is titrated with NaOH. V_E = 18.0 cm^3. At which volume is the pH equal to pK_a?',9,.01,'cm^3','At half-equivalence: {18.0//2} = 9.0 cm^3.'),
T('pH at equivalence',`| Titration | pH at E | Because the flask holds |
| strong + strong | 7 | only spectator ions |
| weak acid + strong base | above 7 | A^-, a weak base |
| weak base + strong acid | below 7 | BH^+, a weak acid |
! Saying that the pH at equivalence is always 7. That is true only for a strong acid with a strong base.`),
Q('d','NH_3 is titrated with HCl. What is the pH at equivalence?',['Below 7, because NH_4^+ is a weak acid','Exactly 7','Above 7, because NH_3 is a base','Equal to pK_a'],'All the NH_3 has become NH_4^+, which gives H_3O^+ in water.'),
N('e','20.0 cm^3 of 0.100 mol dm^{-3} NH_3 is titrated with 0.100 mol dm^{-3} HCl. What is the pH at equivalence? K_a(NH_4^+) = 5.6 × 10^{-10}.',5.28,.02,'','2.0 × 10^{-3} mol NH_4^+ in 40.0 cm^3 is 0.050 mol dm^{-3}. [H_3O^+] = √{5.6 × 10^{-10} × 0.050} = 5.3 × 10^{-6}, pH = 5.28.')]),

lesson('a-ind','Indicators',[
T('A weak acid with two colours',`= HIn + H_2O <=> In^- + H_3O^+
HIn and In^- have different colours.
- In acid, the equilibrium shifts left: you see the colour of HIn.
- In base, OH^- removes H_3O^+ and it shifts right: you see the colour of In^-.
The change happens over about pK_{In} ± 1.`),
Q('a','An indicator has pK_{In} = 9. Over which pH range does it change colour?',['About 8 to 10','About 6 to 8','Exactly at 9','0 to 14'],'pK_{In} ± 1, because below or above that one form is at least ten times more common.'),
T('Choosing one',`The colour range must lie **inside the steep jump** of the curve and ideally contain the pH at equivalence.
! Choosing an indicator because its range is near 7. Compare it with the pH at equivalence.`,'indbars'),
Q('b','Which indicator suits ethanoic acid titrated with NaOH (pH 8.7 at equivalence)?',['Phenolphthalein, 8.2 to 9.8','Methyl orange, 3.1 to 4.4','Methyl red, 4.4 to 6.2','Universal indicator'],'8.7 lies inside the range of phenolphthalein.'),
Q('c','Which one suits ammonia titrated with HCl (pH 5.3 at equivalence)?',['Methyl red, 4.4 to 6.2','Phenolphthalein, 8.2 to 9.8','Bromothymol blue, 6.0 to 7.6','Thymol blue, 8.0 to 9.6'],'5.3 lies inside the range of methyl red.'),
T('Two practical points',`- Use only 2 or 3 drops. The indicator is a weak acid too and uses up titrant.
- Universal indicator changes gradually. It is good for estimating a pH, useless for spotting an end point.`),
W('d','Choose an indicator for a weak acid with pH 8.4 at equivalence, and justify your choice.',['Phenolphthalein.','Its range (8.2 to 9.8) contains the pH at equivalence, 8.4.'])])
]);
