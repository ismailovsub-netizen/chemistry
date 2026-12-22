// Exam questions, written for this app in the style of the Bac. p: [question, one entry per mark].
const EXAM=[
{u:'f',id:'x-f1',title:'Burning ethanol',intro:'Ethanol, C_2H_5OH, is used as a fuel. Density 0.789 g cm^{-3}. M(ethanol) = 46.08 and M(CO_2) = 44.01 g mol^{-1}. V_m = 24.0 dm^3 mol^{-1}.',p:[
 ['Write the equation for the complete combustion of ethanol.',['C_2H_5OH + 3O_2 -> 2CO_2 + 3H_2O']],
 ['Calculate the mass of CO_2 made by burning 1.00 dm^3 of ethanol.',['m(ethanol) = ρV = 0.789 × 1000 = 789 g','n(ethanol) = {789//46.08} = 17.1 mol','n(CO_2) = 2 × 17.12 = 34.2 mol','m(CO_2) = 34.25 × 44.01 = 1.51 × 10^3 g']],
 ['Calculate the volume of this CO_2.',['V = n × V_m = 34.25 × 24.0 = 822 dm^3']],
 ['The reaction has ΔH < 0. What does this tell you?',['It is exothermic: heat is given out, and the products are lower in energy than the reactants.']]]},
{u:'f',id:'x-f2',title:'Marble in acid',intro:'2.50 g of calcium carbonate (M = 100.09 g mol^{-1}) is added to 40.0 cm^3 of 1.00 mol dm^{-3} HCl. V_m = 24.0 dm^3 mol^{-1}.',p:[
 ['Write the equation for the reaction.',['CaCO_3 + 2HCl -> CaCl_2 + H_2O + CO_2']],
 ['Show by calculation which reactant is limiting.',['n(CaCO_3) = {2.50//100.09} = 0.0250 mol','n(HCl) = 1.00 × 0.0400 = 0.0400 mol','0.0250 mol CaCO_3 would need 0.0500 mol HCl, so HCl is limiting.']],
 ['Calculate the volume of CO_2 made, in cm^3.',['n(CO_2) = {0.0400//2} = 0.0200 mol','V = 0.0200 × 24.0 = 0.480 dm^3 = 480 cm^3']],
 ['What mass of calcium carbonate is left?',['n(left) = 0.0250 − 0.0200 = 0.0050 mol','m = 0.0050 × 100.09 = 0.50 g']],
 ['Why does powdered marble react faster than one lump?',['Its surface area is larger, so there are more collisions each second.']]]},

{u:'e',id:'x-e1',title:'Hydrogen from water gas',intro:'CO(g) + H_2O(g) <=> CO_2(g) + H_2(g), ΔH = −41 kJ mol^{-1}. At the temperature used, K_c = 9.0. 1.00 mol CO and 1.00 mol H_2O are put into a closed 10.0 dm^3 vessel.',p:[
 ['Write the expression for K_c.',['K_c = {[CO_2][H_2]//[CO][H_2O]}']],
 ['Calculate the amount of each substance at equilibrium.',['E row: 1.00 − x, 1.00 − x, x, x. There are 2 mol of gas on each side, so V cancels.','{x^2//(1.00 − x)^2} = 9.0, so {x//1.00 − x} = 3.0 and x = 0.75','0.25 mol CO, 0.25 mol H_2O, 0.75 mol CO_2, 0.75 mol H_2']],
 ['State Le Chatelier\u2019s principle.',['When a system at equilibrium is disturbed, the position of equilibrium shifts','so as to counteract the effect of the disturbance.']],
 ['Predict and explain the effect of a higher pressure on the yield of H_2.',['No effect on the yield.','There are equal moles of gas on both sides, so no shift can lower the pressure.']],
 ['Predict and explain the effect of a higher temperature on K_c.',['Heating favours the endothermic direction, which is the reverse one, so there is less product.','K_c decreases.']]]},
{u:'e',id:'x-e2',title:'Making methanol',intro:'CO(g) + 2H_2(g) <=> CH_3OH(g), ΔH = −91 kJ mol^{-1}. In one mixture at equilibrium: [CO] = 0.20, [H_2] = 0.50 and [CH_3OH] = 0.25 mol dm^{-3}.',p:[
 ['Explain what is meant by dynamic equilibrium.',['The forward and reverse reactions both continue, at the same rate.','So the concentrations stay constant.']],
 ['Write the expression for K_c and calculate its value.',['K_c = {[CH_3OH]//[CO][H_2]^2}','K_c = {0.25//0.20 × 0.50^2} = 5.0']],
 ['Another flask at the same temperature holds [CO] = 0.10, [H_2] = 0.10 and [CH_3OH] = 0.010 mol dm^{-3}. In which direction does the reaction go?',['Q = {0.010//0.10 × 0.10^2} = 10','Q > K_c, so there is too much product.','The reaction goes in reverse, until Q = 5.0.']],
 ['Give the temperature and pressure that favour a high yield. Explain each choice.',['Low temperature, because the forward reaction is exothermic.','High pressure, because there are fewer moles of gas on the product side (3 -> 1).']],
 ['A catalyst is used. What is its effect on the yield and on the time?',['The yield does not change.','Equilibrium is reached sooner, because both reactions speed up equally.']]]},
{u:'e',id:'x-e3',title:'Silver chloride in ammonia',intro:'(1) AgCl(s) <=> Ag^+(aq) + Cl^-(aq), K_1 = 1.8 × 10^{-10}. (2) Ag^+(aq) + 2NH_3(aq) <=> Ag(NH_3)_2^+(aq), K_2 = 1.7 × 10^7.',p:[
 ['Write the expression for K_1. Why does AgCl not appear in it?',['K_1 = [Ag^+][Cl^-]','AgCl is a solid, so its concentration is constant and counts as 1.']],
 ['Write the overall equation for AgCl dissolving in ammonia.',['AgCl(s) + 2NH_3(aq) <=> Ag(NH_3)_2^+(aq) + Cl^-(aq)']],
 ['Calculate the equilibrium constant of the overall reaction.',['Adding equations multiplies the constants: K = K_1 × K_2','K = 1.8 × 10^{-10} × 1.7 × 10^7 = 3.1 × 10^{-3}']],
 ['Nitric acid is added to the clear solution. Explain why a white solid appears.',['H_3O^+ reacts with NH_3 and lowers its concentration.','The equilibrium shifts to the left to replace NH_3, so solid AgCl forms again.']]]},

{u:'a',id:'x-a1',title:'Lactic acid in milk',intro:'Milk turns sour as lactic acid forms. Call it HA: a weak monoprotic acid with K_a = 1.4 × 10^{-4} and M = 90.08 g mol^{-1}.',p:[
 ['Define a weak acid.',['A substance that donates protons to a small extent,','so it is only partially ionised in aqueous solution.']],
 ['Write the equation of HA with water and identify the conjugate pairs.',['HA + H_2O <=> A^- + H_3O^+','HA/A^-','H_3O^+/H_2O']],
 ['Calculate the pH of 0.100 mol dm^{-3} HA. State your assumption.',['K_a = {[H_3O^+]^2//c}, assuming [HA] ≈ c because the acid is only slightly ionised','[H_3O^+] = √{1.4 × 10^{-4} × 0.100} = 3.7 × 10^{-3} mol dm^{-3}','pH = 2.43']],
 ['25.0 cm^3 of sour milk needs 8.4 cm^3 of 0.100 mol dm^{-3} NaOH. Calculate the concentration of HA in mol dm^{-3} and in g dm^{-3}.',['1 : 1 reaction, so n(HA) = n(NaOH) = 0.100 × 8.4 × 10^{-3} = 8.4 × 10^{-4} mol','c = {8.4 × 10^{-4}//0.0250} = 0.0336 mol dm^{-3}','0.0336 × 90.08 = 3.03 g dm^{-3}']],
 ['The pH at equivalence is 8.1. Choose from methyl red (4.4 to 6.2), thymol blue (8.0 to 9.6) and alizarin yellow (10.1 to 12.0). Justify.',['Thymol blue.','Its range contains the pH at equivalence.']]]},
{u:'a',id:'x-a2',title:'An ethanoate buffer',intro:'1.00 dm^3 of a solution contains 0.150 mol CH_3COOH and 0.100 mol CH_3COONa. pK_a = 4.74.',p:[
 ['Define a buffer solution.',['A solution that resists large changes in pH','when small quantities of a strong acid or strong base are added.']],
 ['Write the equations for the buffer reacting with added H_3O^+ and with added OH^-.',['CH_3COO^- + H_3O^+ -> CH_3COOH + H_2O','CH_3COOH + OH^- -> CH_3COO^- + H_2O']],
 ['Calculate the pH of the buffer.',['pH = pK_a + log {[CH_3COO^-]//[CH_3COOH]}','pH = 4.74 + log {0.100//0.150} = 4.56']],
 ['0.010 mol HCl is added, with no change in volume. Calculate the new pH.',['n(CH_3COO^-) = 0.100 − 0.010 = 0.090 mol','n(CH_3COOH) = 0.150 + 0.010 = 0.160 mol','pH = 4.74 + log {0.090//0.160} = 4.49']],
 ['What would the pH be if the same HCl were added to 1.00 dm^3 of pure water?',['[H_3O^+] = 0.010 mol dm^{-3}, so pH = 2.00']]]},
{u:'a',id:'x-a3',title:'An ammonia cleaner',intro:'A cleaner contains ammonia. It is diluted 50 times, and 20.0 cm^3 of the diluted solution is titrated with 0.100 mol dm^{-3} HCl. The curve gives V_E = 15.0 cm^3. pK_a(NH_4^+) = 9.25, M(NH_3) = 17.04 g mol^{-1}.',p:[
 ['Write the equation for the titration reaction.',['NH_3 + H_3O^+ -> NH_4^+ + H_2O']],
 ['Calculate the concentration of ammonia in the diluted solution.',['c = {0.100 × 15.0//20.0} = 0.0750 mol dm^{-3}']],
 ['Calculate the concentration in the cleaner, in mol dm^{-3} and in g dm^{-3}.',['0.0750 × 50 = 3.75 mol dm^{-3}','3.75 × 17.04 = 63.9 g dm^{-3}']],
 ['What is the pH when 7.5 cm^3 of HCl has been added? Explain.',['This is half-equivalence, so [NH_3] = [NH_4^+].','pH = pK_a(NH_4^+) = 9.25']],
 ['Is the pH at equivalence above, below or equal to 7? Explain with an equation.',['Below 7, because the flask holds NH_4^+, a weak acid.','NH_4^+ + H_2O <=> NH_3 + H_3O^+']],
 ['Between 2 and 13 cm^3 the pH changes slowly. Explain why.',['Both NH_3 and NH_4^+ are present in similar amounts,','so the solution is a buffer.']]]},
{u:'a',id:'x-a4',title:'Salts in water',intro:'K_a(NH_4^+) = 5.6 × 10^{-10}. For HCO_3^-: as an acid K_a = 5.6 × 10^{-11}, as a base K_b = 2.3 × 10^{-8}. All at 25 °C.',p:[
 ['Say whether each solution is acidic, neutral or basic: NaCl, NH_4Cl, CH_3COONa.',['NaCl: neutral','NH_4Cl: acidic','CH_3COONa: basic']],
 ['Calculate the pH of 0.200 mol dm^{-3} NH_4Cl.',['NH_4^+ + H_2O <=> NH_3 + H_3O^+, and Cl^- is a spectator','[H_3O^+] = √{5.6 × 10^{-10} × 0.200} = 1.06 × 10^{-5} mol dm^{-3}','pH = 4.98']],
 ['HCO_3^- is amphoteric. Write one equation for each behaviour.',['Acid: HCO_3^- + H_2O <=> CO_3^{2-} + H_3O^+','Base: HCO_3^- + H_2O <=> H_2CO_3 + OH^-']],
 ['Explain why a solution of NaHCO_3 is basic.',['K_b (2.3 × 10^{-8}) is larger than K_a (5.6 × 10^{-11}),','so HCO_3^- makes more OH^- than H_3O^+.']]]},

{u:'o',id:'x-o1',title:'Two alcohols, C_4H_{10}O',intro:'A is butan-1-ol (boiling point 118 °C). B is 2-methylpropan-2-ol (boiling point 82 °C).',p:[
 ['Give the class of each alcohol.',['A is primary.','B is tertiary.']],
 ['Explain why A boils higher than B.',['A is a longer, unbranched molecule with more contact between molecules, so its London forces are stronger.','In B the OH is crowded by three methyl groups, so hydrogen bonds between molecules are weaker.']],
 ['Both are warmed with acidified potassium dichromate. What do you see in each?',['A: orange turns green.','B: it stays orange, because there is no H on the C–OH carbon.']],
 ['Write the half-equation for the oxidation of A to an aldehyde.',['CH_3CH_2CH_2CH_2OH -> CH_3CH_2CH_2CHO','+ 2H^+ + 2e^-']],
 ['Combine it with Cr_2O_7^{2-} + 14H^+ + 6e^- -> 2Cr^{3+} + 7H_2O.',['Multiply the first half-equation by 3 so that 6 electrons cancel.','3CH_3CH_2CH_2CH_2OH + Cr_2O_7^{2-} + 8H^+ -> 3CH_3CH_2CH_2CHO + 2Cr^{3+} + 7H_2O']],
 ['How would you make butanoic acid from A instead?',['Use an excess of the oxidant and heat under reflux.']]]},
{u:'o',id:'x-o2',title:'Two mechanisms',intro:'One enantiomer of 3-methylhexan-3-ol reacts with HBr. The product, 3-bromo-3-methylhexane, does not rotate plane-polarised light.',p:[
 ['Why is 3-methylhexan-3-ol chiral?',['Carbon 3 carries four different groups: OH, CH_3, C_2H_5 and C_3H_7.']],
 ['Name the mechanism and describe its steps.',['S_N1','The OH is protonated (fast).','Water leaves and a tertiary carbocation forms (slow, rate-determining).','Br^- attacks the carbocation (fast).']],
 ['Explain why the product does not rotate plane-polarised light.',['The carbocation is flat, so Br^- attacks both faces equally.','A racemic mixture forms, and the two rotations cancel.']],
 ['Butan-1-ol reacts with HBr by another mechanism. Name it and describe the key step.',['S_N2','Br^- attacks from the side opposite to the water, while water leaves.','This goes in one step through a transition state, because a primary carbocation is too unstable.']],
 ['The concentration of Br^- is doubled. What happens to the rate in each case?',['S_N1: no change, because Br^- is not in the slow step.','S_N2: the rate doubles.']]]},
{u:'o',id:'x-o3',title:'The smell of pineapple',intro:'Ethyl butanoate smells of pineapple. 8.80 g of butanoic acid (M = 88.12 g mol^{-1}) is heated with excess ethanol and a little concentrated H_2SO_4. 7.0 g of ester (M = 116.18 g mol^{-1}) is collected.',p:[
 ['Write the equation.',['CH_3CH_2CH_2COOH + CH_3CH_2OH <=> CH_3CH_2CH_2COOCH_2CH_3 + H_2O: correct formulae','⇌ arrow and water as a product']],
 ['Give two roles of the concentrated sulfuric acid.',['It is a catalyst.','It removes water, which shifts the equilibrium towards the ester.']],
 ['Calculate the percentage yield.',['n(acid) = {8.80//88.12} = 0.0999 mol','Theoretical yield = 0.0999 × 116.18 = 11.6 g','{7.0//11.6} × 100 % = 60 %']],
 ['Suggest two ways to raise the yield.',['Use an even larger excess of ethanol.','Remove the ester or the water as it forms.']],
 ['Name an isomer of the ester that is a carboxylic acid.',['Hexanoic acid (C_6H_{12}O_2)']]]},
{u:'o',id:'x-o4',title:'An unknown, C_3H_6O',intro:'A liquid with the formula C_3H_6O gives a yellow-orange precipitate with 2,4-DNPH and a silver mirror with Tollens\u2019 reagent.',p:[
 ['What does each test tell you?',['2,4-DNPH: it contains a C=O group.','Tollens\u2019: it is easily oxidised, so it is an aldehyde and not a ketone.']],
 ['Name the compound and the isomer that the tests rule out.',['Propanal','Propanone']],
 ['Write the half-equation for the oxidation of the compound in alkaline solution.',['CH_3CH_2CHO + 3OH^- -> CH_3CH_2COO^- + 2H_2O','+ 2e^-']],
 ['Describe the mechanism of its reaction with HCN.',['The nucleophile CN^- attacks the δ+ carbon of C=O.','The electrons of the double bond move onto the oxygen.','The O^- takes a proton, giving CH_3CH_2CH(OH)CN.']],
 ['Explain why the product is optically inactive although it has a chiral centre.',['CN^- attacks the flat C=O equally from both sides.','Both enantiomers form in equal amounts: a racemic mixture.']]]},
{u:'o',id:'x-o5',title:'Comparing acids',intro:'Compare ethanol, ethanoic acid, propanoic acid and chloroethanoic acid.',p:[
 ['Arrange them in order of increasing acid strength.',['ethanol < propanoic acid < ethanoic acid < chloroethanoic acid']],
 ['Explain the position of chloroethanoic acid.',['Chlorine is electronegative and pulls electrons away (−I).','This spreads the negative charge and stabilises the anion, so the equilibrium lies further right.']],
 ['Explain the position of ethanol.',['The ethoxide ion has its charge on one oxygen only, and the ethyl group (+I) destabilises it.','In a carboxylate ion the charge is spread over two oxygens, which makes it far more stable.']],
 ['Propanoic acid boils at 141 °C and butan-1-ol, with the same molar mass, at 118 °C. Explain.',['Both form hydrogen bonds between their molecules.','Those of the acid are stronger, and its molecules pair up as dimers, so more energy is needed.']]]}
];

const REF=[
{id:'r-formulae',title:'Formula sheet',b:`
**Amounts**
= n = {m//M}   n = c × V   n = {V//V_m}
= ρ = {m//V}   c_1V_1 = c_2V_2
= % yield = {actual yield//theoretical yield} × 100 %
**Equilibrium**: aA + bB <=> cC + dD
= K_c = {[C]^c [D]^d//[A]^a [B]^b}
Q has the same form, with the concentrations at that moment.
Reverse: {1//K}. Multiply by n: K^n. Add two equations: K_1 × K_2.
**pH**
= pH = −log[H_3O^+]   [H_3O^+] = 10^{-pH}
= K_w = [H_3O^+][OH^-] = 1.0 × 10^{-14}
= pH + pOH = 14 (at 25 °C)
**Strong acid and strong base**
= pH = −log c_A   pH = 14 + log c_B
**Weak acid and weak base**
= K_a = {[H_3O^+][A^-]//[HA]}   K_b = {[BH^+][OH^-]//[B]}
= [H_3O^+] = √{K_a c_A}   [OH^-] = √{K_b c_B}
= pH = {1//2}(pK_a − log c_A)
= K_a × K_b = K_w   pK_a + pK_b = 14
The last line is for a conjugate pair only.
**Buffer**
= pH = pK_a + log {[A^-]//[HA]}
**Titration**, 1 : 1 ratio
= c_AV_A = c_BV_E
At half-equivalence pH = pK_a.
**Indicator**: colour change over about pK_{In} ± 1.`},
{id:'r-definitions',title:'Definitions',b:`
Learn these. Each number is the marks it is usually worth.
| Term | Say this |
| Acid (Brønsted–Lowry) | A proton (H^+) donor. (1) |
| Base (Brønsted–Lowry) | A proton acceptor. (1) |
| Strong acid | Fully ionises in water. (1) |
| Weak acid | Only partially ionises in water. (1) |
| Conjugate pair | Two species that differ by one H^+. (1) |
| Amphoteric | Can act as an acid and as a base. (1) |
| Buffer solution | Resists large changes in pH (1) when small amounts of a strong acid or strong base are added (1). |
| Equivalence point | Where the titrated substance and the titrant have been mixed in the ratio of the balanced equation. (1) |
| End point | Where the indicator changes colour. (1) |
| Dynamic equilibrium | Forward and reverse reactions go on at equal rates (1), so the concentrations stay constant (1). |
| Closed system | No matter can enter or leave. (1) |
| Le Chatelier\u2019s principle | When a system at equilibrium is disturbed, the position of equilibrium shifts (1) so as to counteract the effect of the disturbance (1). |
| Nucleophile | A negative ion or neutral molecule that donates an electron pair to form a covalent bond. (1) |
| Electrophile | A positive ion or neutral molecule that accepts an electron pair. (1) |
| Homologous series | Compounds with the same functional group and general formula, each differing from the next by CH_2. (1) |
| Chiral centre | A carbon atom joined to four different groups. (1) |
| Racemic mixture | Equal amounts of both enantiomers. It does not rotate plane-polarised light. (1) |`},
{id:'r-mistakes',title:'Common mistakes',b:`
**Equations**
- Use <=> for weak acids, weak bases and equilibria, -> for complete reactions.
- Check atoms **and** charges.
**Calculations**
- Change cm^3 to dm^3 before n = c × V.
- After mixing, divide by the **total** volume.
- Round once, at the end. Give about 3 significant figures, and a unit.
**Equilibrium**
- Leave solids, pure liquids and solvent water out of K_c.
- Divide moles by the volume first, unless V cancels. Then say why it cancels.
- Only temperature changes K_c.
- Rates are equal; concentrations are constant, not equal.
- For pressure, count the moles of **gas** only.
**Acids and bases**
- pH = −log c is for strong acids only.
- For a base, find pOH first, then 14 − pOH.
- In the buffer equation the base goes on top.
- pH 7 at equivalence is only true for strong acid + strong base.
- Write a conjugate pair as acid / base.
**Compounds with oxygen**
- Write propan-1-ol, never propanol.
- Curly arrows start at a lone pair or a bond.
- In S_N1 the slow step is water leaving, not protonation.
- Give the starting **and** the final colour of a test.
- Write “acidified” dichromate. Distil for the aldehyde, reflux for the acid.
- 3° alcohols are not oxidised.
- Explain acid strength through the stability of the **anion**.
- Explain boiling points by naming the forces in **both** substances.`},
{id:'r-words',title:'What the question word wants',b:`
| Word | Write |
| Define | The exact definition, with its key words. |
| State, give | A short answer. No explanation. |
| Identify | Name or pick it. |
| Calculate | Formula, numbers put in, answer, unit. |
| Show by calculation | Every step. The answer is printed, so the marks are for the working. |
| Determine from a graph | The value, and how you read it. |
| Explain | The cause and the effect, joined by “because” or “so”. |
| Justify | The evidence for your choice: one fact per mark. |
| Deduce | A conclusion, with the data that leads to it. |
| Predict | What happens, plus the reason if there are 2 marks. |
| Compare | Both things, with words like “higher than”. |
| Draw the mechanism | Curly arrows, lone pairs, charges, δ+ and δ−, and the intermediate or transition state. |`},
{id:'r-paper',title:'How the paper works',b:`
The paper lasts 3 hours. It has four questions of 25 marks, so about **45 minutes each**.
| Question | Topic |
| A1 | equilibrium, acids and bases |
| A2 | electrochemistry (not in this app) |
| B1 | compounds with oxygen |
| B2 | nitrogen compounds (not in this app) |
**In the exam**
1. Read the whole introduction. The K_a and pK_a values you need are there. Use those, not the ones you remember.
2. Look at the marks. One mark is one point. Two marks usually need a fact **and** a reason.
3. Show every step: formula, numbers, answer, unit. Each one can earn its own mark.
4. If a value is printed, you can use it in the next part even if you could not show it.
5. Check that it makes sense: an acid has a pH below 7, and a concentration is never negative.`}
];
