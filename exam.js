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
 ['Propanoic acid boils at 141 °C and butan-1-ol, with the same molar mass, at 118 °C. Explain.',['Both form hydrogen bonds between their molecules.','Those of the acid are stronger, and its molecules pair up as dimers, so more energy is needed.']]]},

// Mock paper: four questions of 25 marks, all on topics in this app. A third entry in a part is text to read before it.
{u:'m',id:'x-m1',title:'Equilibrium',intro:'Two equilibria: a mixture of gases, then a colour change in solution.',p:[
 ['Give two features of a system in dynamic equilibrium.',['The forward and reverse reactions go on at equal rates.','The concentrations stay constant.'],'Nitrogen monoxide reacts with bromine vapour in a closed flask: 2NO(g) + Br_2(g) <=> 2NOBr(g), with ΔH < 0.'],
 ['Write the expression for K_c.',['K_c = {[NOBr]^2//[NO]^2 [Br_2]}']],
 ['0.60 mol NO and 0.40 mol Br_2 are put into a 2.0 dm^3 flask. At equilibrium 0.20 mol NO is left. Calculate the amounts of Br_2 and NOBr at equilibrium.',['0.60 − 0.20 = 0.40 mol NO has reacted.','Ratio 2 : 1, so 0.20 mol Br_2 has reacted and 0.40 − 0.20 = 0.20 mol is left.','Ratio 2 : 2, so 0.40 mol NOBr has formed.']],
 ['Calculate K_c at this temperature.',['Divide by 2.0 dm^3: [NO] = 0.10, [Br_2] = 0.10 and [NOBr] = 0.20 mol dm^{-3}','K_c = {0.20^2//0.10^2 × 0.10}','K_c = 40']],
 ['The volume is suddenly halved to 1.0 dm^3 at the same temperature. Use Q to show which way the reaction goes.',['All concentrations double: 0.20, 0.20 and 0.40 mol dm^{-3}','Q = {0.40^2//0.20^2 × 0.20} = 20','Q < K_c, so it goes forward and more NOBr forms.']],
 ['The flask is heated instead, at constant volume. Predict and explain what happens to the amount of NOBr and to K_c.',['Heating favours the endothermic direction, which is the reverse one.','The amount of NOBr decreases.','K_c decreases.']],
 ['Write the expression for K_c, and explain why water does not appear in it.',['K_c = {[CoCl_4^{2-}]//[Co(H_2O)_6^{2+}][Cl^-]^4}','Water is the solvent, so its concentration is practically constant.'],'Cobalt(II) ions change colour when chloride ions are added: Co(H_2O)_6^{2+}(aq) + 4Cl^-(aq) <=> CoCl_4^{2-}(aq) + 6H_2O(l). The ion on the left is pink, the one on the right is blue. A solution that holds both is purple.'],
 ['Sodium chloride is dissolved in the purple solution. State and explain what you see.',['The solution turns bluer.','[Cl^-] rises, so the equilibrium shifts right to use some of it up.']],
 ['The purple solution turns pink in ice and blue in hot water. Deduce the sign of ΔH for the forward reaction.',['Heating shifts the equilibrium to the right, and heating always favours the endothermic direction.','So the forward reaction is endothermic, ΔH > 0.']],
 ['A few drops of silver nitrate solution give a white solid, and the blue colour fades to pink. Explain.',['Ag^+ + Cl^- -> AgCl(s), so [Cl^-] falls.','The equilibrium shifts left to replace the Cl^-.']],
 ['What would a catalyst change, and what would it not change?',['Equilibrium is reached sooner, because both reactions speed up equally.','K_c and the position of equilibrium stay the same.']]]},
{u:'m',id:'x-m2',title:'Acids and bases',intro:'A kettle cleaner contains methanoic acid, HCOOH. At 25 °C its K_a is 1.8 × 10^{-4}. M(HCOOH) = 46.03 g mol^{-1}.',p:[
 ['Define a Brønsted–Lowry acid. Write the equation of methanoic acid with water and identify both conjugate pairs.',['A proton (H^+) donor.','HCOOH + H_2O <=> HCOO^- + H_3O^+','HCOOH/HCOO^-','H_3O^+/H_2O']],
 ['Calculate the concentration of the diluted acid.',['n(HCOOH) = n(NaOH) = 0.150 × 0.0220 = 3.30 × 10^{-3} mol','c = {3.30 × 10^{-3}//0.0250} = 0.132 mol dm^{-3}'],'The cleaner is diluted 10 times. 25.0 cm^3 of the diluted acid is titrated with 0.150 mol dm^{-3} NaOH. Equivalence is reached at 22.0 cm^3.'],
 ['Calculate the concentration of the acid in the cleaner itself, in mol dm^{-3} and in g dm^{-3}.',['0.132 × 10 = 1.32 mol dm^{-3}','1.32 × 46.03 = 60.8 g dm^{-3}']],
 ['Calculate the pH of the diluted acid before any NaOH is added. State your assumption.',['The acid is only slightly ionised, so [HCOOH] ≈ 0.132 mol dm^{-3}','[H_3O^+] = √{1.8 × 10^{-4} × 0.132} = 4.9 × 10^{-3} mol dm^{-3}','pH = 2.31']],
 ['What is the pH after 11.0 cm^3 of NaOH? Explain without a long calculation.',['This is half-equivalence, so [HCOOH] = [HCOO^-].','pH = pK_a = −log(1.8 × 10^{-4}) = 3.74']],
 ['Is the pH at equivalence above, below or equal to 7? Explain with an equation.',['Above 7, because the flask holds HCOO^-, a weak base.','HCOO^- + H_2O <=> HCOOH + OH^-']],
 ['The pH at equivalence is 8.3. Choose from methyl orange (3.1 to 4.4), bromothymol blue (6.0 to 7.6) and phenolphthalein (8.2 to 9.8). Justify.',['Phenolphthalein.','Its range contains the pH at equivalence.']],
 ['Limescale is calcium carbonate. Write the equation for the cleaner dissolving it.',['2HCOOH + CaCO_3 -> Ca(HCOO)_2 + H_2O + CO_2: correct formulae','Balanced, with 2HCOOH.']],
 ['Calculate the pH of this mixture.',['n(HCOOH) at the start = 0.250 × 0.500 = 0.125 mol','n(HCOO^-) = 0.050 mol, because OH^- turns the same amount of acid into its base','n(HCOOH) left = 0.125 − 0.050 = 0.075 mol','pH = 3.74 + log {0.050//0.075} = 3.56'],'0.050 mol of solid NaOH is dissolved in 500 cm^3 of 0.250 mol dm^{-3} methanoic acid. The volume does not change.'],
 ['A few drops of strong acid are added to this mixture. Explain, with an equation, why its pH hardly changes.',['HCOO^- + H_3O^+ -> HCOOH + H_2O','The added acid is used up and the ratio of HCOO^- to HCOOH hardly changes.']]]},
{u:'m',id:'x-m3',title:'Alcohols',intro:'Three liquids have the formula C_5H_{12}O. A is 2-methylbutan-2-ol, B is pentan-1-ol and C is pentan-2-ol.',p:[
 ['Give the class of each alcohol.',['A is tertiary.','B is primary.','C is secondary.']],
 ['Which of the three is chiral? Explain.',['C, pentan-2-ol.','Its carbon 2 carries four different groups: H, OH, CH_3 and C_3H_7.']],
 ['B boils at 138 °C and A at 102 °C. Explain the difference.',['B is unbranched, so its molecules touch over a larger area and the London forces are stronger.','In A alkyl groups crowd the OH, so the hydrogen bonds between molecules are weaker.']],
 ['One of the three gives a ketone with acidified potassium permanganate. Which one? Name the ketone and give the colour change.',['C','Pentan-2-one','From purple to colourless.']],
 ['Write the half-equation for this oxidation.',['CH_3CH(OH)C_3H_7 -> CH_3COC_3H_7','+ 2H^+ + 2e^-']],
 ['Combine it with MnO_4^- + 8H^+ + 5e^- -> Mn^{2+} + 4H_2O.',['Multiply the oxidation by 5 and the reduction by 2, so that 10 electrons cancel.','5CH_3CH(OH)C_3H_7 + 2MnO_4^- + 6H^+ -> 5CH_3COC_3H_7 + 2Mn^{2+} + 8H_2O']],
 ['A reacts with HBr. Name the mechanism and describe its three steps. Say which steps are fast or slow.',['S_N1','A lone pair on the oxygen takes H^+ (fast).','Water leaves and a tertiary carbocation forms (slow).','Br^- attacks the carbocation (fast).']],
 ['Twice as much Br^- does not make this reaction faster. Why?',['Br^- is not in the slow, rate-determining step.']],
 ['B reacts with HBr by another mechanism. Name it and give two differences.',['S_N2','Br^- attacks while water leaves, in one step through a transition state, with no carbocation.','Br^- is in the rate-determining step, so its concentration does affect the rate.']],
 ['B is heated to 170 °C with excess concentrated sulfuric acid. Write the equation, name the type of reaction and give a test for the organic product.',['CH_3CH_2CH_2CH_2CH_2OH -> CH_3CH_2CH_2CH=CH_2 + H_2O','Elimination (intramolecular dehydration)','Bromine water turns from orange to colourless.']]]},
{u:'m',id:'x-m4',title:'Carbonyl compounds, acids and esters',intro:'An unlabelled bottle, then an ester that smells of pears.',p:[
 ['What does each test show?',['2,4-DNPH: X contains a C=O group.','Fehling\u2019s: X is easily oxidised, so it is an aldehyde and not a ketone.'],'X is a liquid with the formula C_4H_8O and an unbranched chain. It gives a yellow-orange precipitate with 2,4-DNPH. Warmed with Fehling\u2019s solution, it gives a brick-red precipitate.'],
 ['Name X and write its condensed formula.',['Butanal','CH_3CH_2CH_2CHO']],
 ['Name the ketone with the same formula.',['Butanone']],
 ['What is the brick-red solid, and what has happened to the copper ions?',['Copper(I) oxide, Cu_2O','Cu^{2+} has been reduced to Cu^+: it has gained an electron.']],
 ['X reacts with HCN. Describe the mechanism.',['The nucleophile CN^- gives its lone pair to the δ+ carbon of the C=O.','The electrons of the double bond move onto the oxygen.','The O^- takes a proton.']],
 ['Write the condensed formula of the product.',['CH_3CH_2CH_2CH(OH)CN']],
 ['The product has a chiral centre, but it does not rotate plane-polarised light. Explain.',['The C=O is flat, so CN^- attacks from both sides equally.','Equal amounts of the two enantiomers form: a racemic mixture.']],
 ['Write the equation for making the ester.',['CH_3COOH + CH_3CH_2CH_2OH <=> CH_3COOCH_2CH_2CH_3 + H_2O: correct formulae','⇌ arrow and water as a product']  ,'Propyl ethanoate smells of pears. 12.0 g of ethanoic acid (M = 60.06 g mol^{-1}) is heated with excess propan-1-ol and a little concentrated sulfuric acid. 13.9 g of the ester (M = 102.15 g mol^{-1}) is collected.'],
 ['Calculate the percentage yield.',['n(acid) = {12.0//60.06} = 0.200 mol','Theoretical yield = 0.200 × 102.15 = 20.4 g','{13.9//20.4} × 100 % = 68 %']],
 ['Give two jobs of the sulfuric acid.',['It is a catalyst.','It removes water, which shifts the equilibrium towards the ester.']],
 ['Put ethanoic acid, fluoroethanoic acid and propan-1-ol in order of increasing acid strength. Explain both ends of your list.',['propan-1-ol < ethanoic acid < fluoroethanoic acid','Fluorine pulls electrons away (−I), which spreads the charge and stabilises the anion.','The propoxide ion keeps its charge on one oxygen, and the alkyl group (+I) destabilises it further.']],
 ['Ethanoic acid and propan-1-ol cannot make a polyester. What kind of molecules can, and what is this type of polymerisation called?',['One with two COOH groups and one with two OH groups, so that the chain can grow at both ends.','Condensation polymerisation: each link loses one H_2O.']]]}
];

// One set for each Bac question A1 and B1, 2021 to 2026. Same methods and order, own substances, numbers and wording.
// p: [question, one step per mark, text to read before it, how to start]. Never change an id: saved scores depend on it.
const BAC=(id,name,title,intro,p)=>EXAM.push({u:'b',id,name,title,intro,p});

BAC('x-b21a','2021 · A1','Weak acid, strong acid, buffer','Benzoic acid, C_6H_5COOH, is a weak acid with pK_a = 4.20. All solutions are at 25 °C.',[
 ['Define a weak acid.',['An acid that only partially ionises in water.'],,'Weak describes the fraction that ionises, not the concentration.'],
 ['Write the equation of benzoic acid with water. Give both conjugate pairs.',['C_6H_5COOH + H_2O <=> C_6H_5COO^- + H_3O^+','C_6H_5COOH/C_6H_5COO^-','H_3O^+/H_2O'],,'Move one H^+ from the acid to water. Weak acid, so use <=>.'],
 ['Calculate the pH of 0.0500 mol dm^{-3} benzoic acid.',['K_a = 10^{-4.20} = 6.31 × 10^{-5}. [A^-] = [H_3O^+] and [HA] ≈ 0.0500, so [H_3O^+]^2 = K_a × 0.0500','[H_3O^+] = √{6.31 × 10^{-5} × 0.0500} = 1.78 × 10^{-3} mol dm^{-3}','pH = −log(1.78 × 10^{-3}) = 2.75. Check: 3.6 % of 0.0500, below 5 %.'],,'Weak acid with known pK_a and c: use the K_a expression with two approximations.'],
 ['0.0126 mol dm^{-3} HClO_4 has pH 1.90. Show that HClO_4 is a strong acid.',['[H_3O^+] = 10^{-1.90} = 0.0126 mol dm^{-3}','This equals the concentration of the acid, so it is fully ionised: a strong acid.'],,'Compare [H_3O^+] with the concentration of the acid.'],
 ['Bond energies in kJ mol^{-1}: O–H 463, S–H 367, Se–H 317. Arrange H_2O, H_2S and H_2Se by decreasing acid strength and explain.',['H_2Se > H_2S > H_2O','The lower the bond energy, the more easily the bond breaks and H^+ is released.'],,'To act as an acid, the molecule must break its bond to H.'],
 ['NH_3 boils at −33 °C and PH_3 at −88 °C. Explain.',['N is much more electronegative than P, so N–H is more polar than P–H.','NH_3 molecules form hydrogen bonds.','PH_3 has only weaker dipole–dipole and London forces, so less energy is needed to separate its molecules.'],,'Compare the forces between the molecules, not the bonds inside them.'],
 ['Define a buffer solution.',['A solution that resists large changes in pH','when small quantities of a strong acid or strong base are added.']],
 ['7.21 g of C_6H_5COONa (M = 144.11) and 3.05 g of C_6H_5COOH (M = 122.13) are dissolved to make 1.00 dm^3. Calculate the pH.',['n(C_6H_5COO^-) = {7.21//144.11} = 0.0500 mol','n(C_6H_5COOH) = {3.05//122.13} = 0.0250 mol','pH = pK_a + log {n(base)//n(acid)} = 4.20 + log {0.0500//0.0250}','pH = 4.20 + 0.30 = 4.50'],,'Find the moles of base and acid first. Both are in the same volume, so use moles.'],
 ['Explain with an equation why a solution of sodium benzoate is basic.',['C_6H_5COO^- + H_2O <=> C_6H_5COOH + OH^-'],,'Na^+ does not react. Look at the other ion.'],
 ['Which acid is stronger, 2-fluorobutanoic acid or 4-fluorobutanoic acid? Explain.',['F is very electronegative (−I). In 2-fluorobutanoic acid it is next to the COOH and strongly stabilises the anion: this is the stronger acid.','In 4-fluorobutanoic acid F is far from the COOH, so its effect is weak.'],,'The −I effect decreases with distance.']]);

BAC('x-b21b','2021 · B1','A sugar acid, a phenol and a polyester','Compound S is OHC–CH(OH)–CH(OH)–COOH.',[
 ['Name the three different oxygen-containing groups in S.',['Aldehyde group, –CHO','Hydroxyl group, –OH','Carboxyl group, –COOH']],
 ['Which carbon atoms of S are asymmetric?',['Carbons 2 and 3: each carries H, OH and two different chain ends. Carbons 1 and 4 have a C=O.'],,'An asymmetric carbon has four different groups.'],
 ['S is warmed with Fehling’s solution. What do you see?',['A brick-red precipitate (Cu_2O).']],
 ['Write the half-equation for the oxidation of R–CHO in alkaline solution.',['R–CHO and OH^- on the left, R–COO^-, H_2O and e^- on the right','R–CHO + 3OH^- -> R–COO^- + 2H_2O + 2e^-'],,'The carbon goes from +I to +III, so 2e^- are lost. Balance the charge with OH^-, then H with H_2O.'],
 ['What is the hybridisation of the carbon atoms in a benzene ring? Explain.',['sp^2: each carbon is bonded to three atoms in a flat triangle, with angles of 120°.']],
 ['A non-polar medicine is joined to S in the liver. Why does it then dissolve better in urine?',['S has many –OH groups and a –COOH, which form hydrogen bonds with water.','The new molecule is more polar and so more soluble in water.'],,'Link structure, forces and solubility.'],
 ['4-Methylphenol, CH_3C_6H_4OH, is a weak acid. Write its equation with water.',['CH_3C_6H_4OH + H_2O <=> CH_3C_6H_4O^- + H_3O^+'],,'The H that leaves is the one on O.'],
 ['Phenylmethanol, C_6H_5CH_2OH (M = 108), and ethylbenzene, C_6H_5C_2H_5 (M = 106): which boils higher? Explain.',['Phenylmethanol.','Its –OH group forms hydrogen bonds. Ethylbenzene has only London dispersion forces.'],,'The masses are almost equal, so the type of force decides.'],
 ['A polyester has the unit –CO–(CH_2)_4–CO–^*O–CH_2–CH_2–^*O–. Give the two monomers and show where ^*O goes.',['HOOC–(CH_2)_4–COOH','HO–CH_2–CH_2–OH','Both ^*O atoms stay in the diol, because the bond between C=O and ^*O breaks.'],,'Break each bond between C=O and O. Add –OH to C=O and –H to O.']]);

BAC('x-b22a','2022 · A1','Carbon dioxide in a lake','CO_2 dissolves in a lake and forms carbonic acid, H_2CO_3. The pH falls from 8.20 to 7.90. Molar volume: 24.0 dm^3 mol^{-1}.',[
 ['Define a Brønsted–Lowry acid.',['A proton (H^+) donor.']],
 ['Calculate [H_3O^+] at pH 8.20.',['[H_3O^+] = 10^{-8.20} = 6.31 × 10^{-9} mol dm^{-3}']],
 ['By what factor does [H_3O^+] increase when the pH falls to 7.90?',['[H_3O^+] = 10^{-7.90} = 1.26 × 10^{-8} mol dm^{-3}','{1.26 × 10^{-8}//6.31 × 10^{-9}} = 2.0'],,'Calculate both concentrations, then divide.'],
 ['Carbonic acid is diprotic. Write both ionisation steps.',['H_2CO_3 + H_2O <=> HCO_3^- + H_3O^+','HCO_3^- + H_2O <=> CO_3^{2-} + H_3O^+'],,'One H^+ in each step.'],
 ['Which of these is the weakest acid? Justify.',['HCO_3^-','It has the highest pK_a.'],'pK_a values: H_2CO_3 6.37, H_2PO_4^- 7.21, HCO_3^- 10.25, HF 3.17.'],
 ['Write equations that show how H_2PO_4^-/HPO_4^{2-} acts as a buffer.',['Added base: H_2PO_4^- + OH^- -> HPO_4^{2-} + H_2O','Added acid: HPO_4^{2-} + H_3O^+ -> H_2PO_4^- + H_2O'],,'Put the added OH^- or H_3O^+ on the left.'],
 ['Which pair of the list is the best buffer at pH 7.0? Justify.',['A buffer works at pH = pK_a ± 1.','For H_2PO_4^-/HPO_4^{2-} this is 6.21 to 8.21, which contains 7.0, and 7.21 is the closest pK_a.'],,'H_2CO_3/HCO_3^- (5.37 to 7.37) also contains 7.0, so compare which pK_a is closest.'],
 ['The pH falls. Explain what happens to [CO_3^{2-}].',['[H_3O^+] increases.','H_3O^+ is a product, so the second equilibrium shifts left and [CO_3^{2-}] decreases.'],,'Name the change, the direction, then the result.'],
 ['Shells form by Ca^{2+} + CO_3^{2-} <=> CaCO_3(s). What does the lower pH do to them?',['[CO_3^{2-}] is lower.','The equilibrium shifts left: less CaCO_3 forms, or some dissolves.']],
 ['Write the equation for magnesium carbonate with hydrochloric acid.',['Correct formulae: MgCO_3, HCl, MgCl_2, H_2O, CO_2','MgCO_3 + 2HCl -> MgCl_2 + H_2O + CO_2'],,'Acid + carbonate give salt + water + CO_2.'],
 ['What volume of CO_2 does 0.843 g of MgCO_3 (M = 84.31) give?',['n = {0.843//84.31} = 0.0100 mol, ratio 1 : 1','V = 0.0100 × 24.0 = 0.240 dm^3']]]);

BAC('x-b22b','2022 · B1','A molecule with C=C and C=O','Cinnamaldehyde is C_6H_5–CH=CH–CHO. Its molecules are flat and mostly non-polar.',[
 ['Why does cinnamaldehyde dissolve in fat?',['Its molecule is mostly a non-polar hydrocarbon part, like the chains of a fat.']],
 ['Air changes –CHO into –COOH. Is this oxidation or reduction? Use oxidation numbers.',['The carbon gains a bond to O: oxidation.','–CHO: −1 + 2 = +I. –COOH: +2 + 1 = +III. Two electrons are lost.'],,'Count the bonds of this carbon: H −1, O +1, C 0.'],
 ['Hydrogen changes –CHO into –CH_2OH. Do the same for this reaction.',['The carbon gains H: reduction.','–CHO: +I. –CH_2OH: −2 + 1 = −I. Two electrons are gained.']],
 ['Why does the reaction with H_2 give a mixture of products?',['H_2 can also add to the C=C bond.']],
 ['An ester of cinnamyl alcohol is hydrolysed. What forms besides the alcohol?',['A carboxylic acid.'],,'Ester + water give acid + alcohol.'],
 ['Cinnamaldehyde has a cis and a trans form. Explain why.',['There is no free rotation about C=C.','Rotation would break the π bond, the sideways overlap of two p orbitals.']],
 ['Does it have optical isomers? Explain.',['No.','No carbon atom has four different groups: all its carbons have double bonds or belong to the ring.']],
 ['Squalene (M = 410.7) has six C=C bonds. What mass of H_2 saturates 2.05 g?',['n(squalene) = {2.05//410.7} = 4.99 × 10^{-3} mol','n(H_2) = 6 × 4.99 × 10^{-3} = 2.99 × 10^{-2} mol','m(H_2) = 2.99 × 10^{-2} × 2.02 = 6.05 × 10^{-2} g'],,'One H_2 for each C=C.']]);

BAC('x-b23a','2023 · A1','Ammonia: titration and buffers','20.0 cm^3 of an ammonia solution is titrated with 0.0500 mol dm^{-3} HCl. The curve shows V_E = 16.0 cm^3 and pH 9.2 at 8.0 cm^3.',[
 ['Give the difference between a strong and a weak acid.',['Strong: fully ionises in water.','Weak: only partially ionises in water.']],
 ['Write the equation of the strong acid HClO_4 with water.',['HClO_4 + H_2O -> ClO_4^- + H_3O^+'],,'Strong, so use ->.'],
 ['Which of Na^+, HS^- and Cl^- is amphoteric? Explain.',['HS^-: it can become S^{2-} by losing H^+, or H_2S by gaining H^+.'],,'It needs an H to give and a negative charge to accept H^+.'],
 ['Is a solution of CH_3NH_3Cl acidic, neutral or basic? Explain with an equation.',['Acidic. Cl^- does not react with water.','CH_3NH_3^+ + H_2O <=> CH_3NH_2 + H_3O^+'],,'Split the salt into ions. Which ion reacts with water?'],
 ['A reaction has an endothermic forward direction. It is cooled. What happens to the equilibrium?',['Cooling favours the exothermic direction, which gives out heat.','This is the reverse direction, so it shifts left.']],
 ['Write the equation of the titration.',['NH_3 + HCl -> NH_4^+ + Cl^-'],,'A titration reaction is complete: use ->.'],
 ['Calculate the concentration of the ammonia solution.',['c = {0.0500 × 16.0//20.0} = 0.0400 mol dm^{-3}'],,'Ratio 1 : 1, so c_AV_A = c_BV_E.'],
 ['Find pK_b of NH_3 from the curve.',['8.0 cm^3 is half of V_E, so pH = pK_a(NH_4^+) = 9.2','pK_b = 14.0 − 9.2 = 4.8'],,'Half-equivalence gives the pK_a of the conjugate acid.'],
 ['The pH at equivalence is 5.4. Choose from methyl yellow (2.9 to 4.0), methyl red (4.4 to 6.2) and phenolphthalein (8.2 to 9.8). Justify.',['Methyl red.','Its range contains the pH at equivalence, 5.4.']],
 ['CH_3COOH, CH_3COONa, NaOH and HCl solutions have equal concentrations. Give two ways to make 60 cm^3 of buffer with pH = pK_a.',['CH_3COOH + CH_3COONa','30 cm^3 of each (1 : 1)','CH_3COOH + NaOH (or CH_3COONa + HCl)','40 cm^3 + 20 cm^3 (2 : 1): half of the first substance is converted'],,'You need equal amounts of CH_3COOH and CH_3COO^- in the end.']]);

BAC('x-b23b','2023 · B1','Aldehydes, dehydration and an ester','Aldehydes give many perfumes their smell. One of them, 2-methyloctanal, has a chain of 8 carbons with a CH_3 branch.',[
 ['Give the molecular formula of 2-methyloctanal.',['C_9H_{18}O'],,'8 + 1 = 9 carbons, one C=O, no ring: C_nH_{2n}O.'],
 ['Write the structural formula of pentanal.',['CH_3CH_2CH_2CH_2CHO'],,'Count the C of –CHO.'],
 ['Give the structure and name of a ketone isomer of pentanal.',['CH_3COCH_2CH_2CH_3','Pentan-2-one (or pentan-3-one, C_2H_5COC_2H_5)'],,'Move the C=O inside the chain.'],
 ['Which alcohol is oxidised to pentanal?',['Pentan-1-ol, a primary alcohol with 5 carbons.']],
 ['Oxygen from the air oxidises propanal. Write the equation and name the product.',['Correct formulae: C_2H_5CHO, O_2 and C_2H_5COOH','2C_2H_5CHO + O_2 -> 2C_2H_5COOH','Propanoic acid'],,'Each aldehyde gains one O, so one O_2 oxidises two molecules.'],
 ['Is 2-methyloctanal more or less soluble in water than pentanal? Explain.',['Its hydrophobic hydrocarbon part is longer.','Both have one polar C=O, so 2-methyloctanal is less soluble.']],
 ['Order methanol, methoxymethane and water by increasing boiling point. Explain.',['methoxymethane < methanol < water','Water and methanol form hydrogen bonds.','Water forms more of them, because it has two O–H bonds.','Methoxymethane has no O–H, so it has only weaker dipole–dipole and London forces.'],,'First the type of force, then the number of hydrogen bonds.'],
 ['Give conditions for changing propan-1-ol into propene.',['Concentrated H_2SO_4 at 170 °C, or hot Al_2O_3.']],
 ['Write the equation.',['CH_3CH_2CH_2OH -> CH_3CH=CH_2 + H_2O']],
 ['Describe the E2 mechanism.',['A lone pair on O takes H^+: –OH becomes –OH_2^+.','In one step, H^+ leaves the neighbouring carbon, C=C forms and H_2O leaves.'],,'–OH is a poor leaving group, so protonate it first.'],
 ['Why is the mechanism not E1?',['E1 needs a carbocation. Here it would be primary, which is too unstable.','In E2 everything happens in one step, so no carbocation forms.']],
 ['Write the equation for ethanoic acid with propan-2-ol.',['CH_3COOH + CH_3CH(OH)CH_3 on the left','<=> CH_3COOCH(CH_3)_2 + H_2O'],,'The ester O is bonded to carbon 2 of the alcohol.']]);

BAC('x-b24a','2024 · A1','Metal hydroxides and salts in soil','Zn(OH)_2(s) <=> Zn^{2+}(aq) + 2OH^-(aq), K_c = 3.0 × 10^{-17} at 25 °C.',[
 ['Write the expression for K_c.',['K_c = [Zn^{2+}][OH^-]^2'],,'Leave out the solid.'],
 ['State Le Chatelier’s principle.',['When a system at equilibrium is disturbed, the position of equilibrium shifts','so as to counteract the effect of the disturbance.']],
 ['The pH of the soil rises. What happens to [Zn^{2+}]?',['[OH^-] increases.','The equilibrium shifts left, so [Zn^{2+}] decreases.']],
 ['Calculate [Zn^{2+}] at pH 8.50.',['pOH = 14.00 − 8.50 = 5.50, so [OH^-] = 10^{-5.50} = 3.16 × 10^{-6} mol dm^{-3}','[Zn^{2+}] = {3.0 × 10^{-17}//(3.16 × 10^{-6})^2} = 3.0 × 10^{-6} mol dm^{-3}'],,'Find [OH^-] from the pH, then rearrange K_c.'],
 ['(1) BaCO_3(s) <=> Ba^{2+} + CO_3^{2-}, K_1 = 2.6 × 10^{-9}. (2) CO_3^{2-} + H_2O <=> HCO_3^- + OH^-, K_2 = 1.8 × 10^{-4}. Find K for BaCO_3(s) + H_2O <=> Ba^{2+} + HCO_3^- + OH^-.',['The sum of (1) and (2) gives this equation, so K = K_1 × K_2','K = 2.6 × 10^{-9} × 1.8 × 10^{-4} = 4.7 × 10^{-13}'],,'Adding equations multiplies the constants.'],
 ['Does this rock make water acidic or basic? Explain.',['Basic.','CO_3^{2-} reacts with water and forms OH^-.']],
 ['Explain how HPO_4^{2-} helps soil to resist a change in pH.',['It reacts with added acid: HPO_4^{2-} + H_3O^+ -> H_2PO_4^- + H_2O','It reacts with added base: HPO_4^{2-} + OH^- -> PO_4^{3-} + H_2O']],
 ['NH_4Cl is added to pure water. What happens to the pH? Explain.',['The pH falls.','NH_4^+ + H_2O <=> NH_3 + H_3O^+'],,'Cl^- does not react. NH_4^+ is a weak acid.'],
 ['Define a weak base.',['A base that accepts protons only to a small extent in water.']],
 ['A sodium fluoride solution has pH 8.10. K_b(F^-) = 1.5 × 10^{-11}. Calculate [F^-].',['pOH = 5.90, so [OH^-] = 10^{-5.90} = 1.26 × 10^{-6} mol dm^{-3}','[F^-] = {[OH^-]^2//K_b} = {(1.26 × 10^{-6})^2//1.5 × 10^{-11}} = 0.106 mol dm^{-3}'],,'[HF] = [OH^-], so K_b = {[OH^-]^2//[F^-]}.'],
 ['500 cm^3 of this solution was made from 25.0 g of a powder. Calculate the mass of NaF (M = 41.99) in 1.00 kg of powder.',['n = 0.106 × 0.500 = 0.0530 mol, so m = 0.0530 × 41.99 = 2.23 g in 25.0 g','{2.23 × 1000//25.0} = 89 g'],,'Find the mass in the sample, then scale to 1000 g.']]);

BAC('x-b24b','2024 · B1','Halogenoalkane, alcohols and an ester','1-Chlorobutane reacts with NaOH(aq) to give butan-1-ol.',[
 ['Define a nucleophile.',['A negatively charged ion or neutral molecule that donates a pair of electrons to form a covalent bond.']],
 ['Why does OH^- attack the carbon bonded to Cl?',['OH^- is negative and has lone pairs. This carbon is δ+, because Cl is more electronegative.']],
 ['Write the equation.',['CH_3CH_2CH_2CH_2Cl + OH^- -> CH_3CH_2CH_2CH_2OH + Cl^-']],
 ['Name the mechanism and justify it.',['Nucleophilic substitution, S_N2.','The carbon is primary: a primary carbocation is too unstable for S_N1.','Two species collide in the only step: OH^- bonds while Cl^- leaves.'],,'Look at the class of the carbon bonded to Cl.'],
 ['Where do the two curly arrows start and end?',['From a lone pair on O of OH^- to the carbon bonded to Cl.','From the C–Cl bond to Cl.'],,'Arrows start at electrons.'],
 ['Why can 2-chlorobutane also react by S_N1?',['It gives a secondary carbocation, which two alkyl groups (+I) stabilise.','So the step in which Cl^- leaves first is also possible.']],
 ['Give the structures of pentan-2-ol and its oxidation product.',['CH_3CH(OH)CH_2CH_2CH_3','CH_3COCH_2CH_2CH_3'],,'Secondary alcohol gives a ketone.'],
 ['Why does pentan-2-one need a number, but butanone not?',['In pentanone the C=O can be on carbon 2 or 3. In butanone both inner carbons count as carbon 2.']],
 ['Write the half-equation for propanal in alkaline solution.',['Correct formulae: C_2H_5CHO, OH^-, C_2H_5COO^-, H_2O, e^-','C_2H_5CHO + 3OH^- -> C_2H_5COO^- + 2H_2O + 2e^-'],,'Product in alkali: the carboxylate ion.'],
 ['A student lists boiling points: propanone 56 °C, butanone 80 °C, pentan-2-one 80 °C, hexan-2-one 128 °C. Which value is wrong? Explain.',['Pentan-2-one.','It is the same as butanone, but one more CH_2 gives stronger London forces.','The steps are +24, 0 and +48 °C. They should be similar. (The real value is 102 °C.)'],,'Compare the step for each extra CH_2.'],
 ['Name the ester from C_4H_9OH (butan-1-ol) and C_2H_5COOH.',['Butyl propanoate'],,'Alcohol first. Count the C of COOH.'],
 ['A method says: “Warm a little acid with some alcohol and sulfuric acid.” Give two improvements.',['Give exact volumes, with a 1 : 1 mole ratio of acid and alcohol.','Give the temperature of the water bath and the heating time.']]]);

BAC('x-b25a','2025 · A1','Lactic acid and a gas equilibrium','A 0.150 mol dm^{-3} solution of lactic acid, HA, has pH 2.34 at 25 °C.',[
 ['Define a weak acid.',['A substance that donates protons only to a small extent,','so it is partially ionised in aqueous solution.']],
 ['Give both conjugate pairs in HA + H_2O <=> A^- + H_3O^+.',['HA/A^-','H_3O^+/H_2O']],
 ['Show that K_a is about 1.4 × 10^{-4}.',['[H_3O^+] = 10^{-2.34} = 4.57 × 10^{-3} mol dm^{-3}','[A^-] = [H_3O^+] = 4.57 × 10^{-3} mol dm^{-3}','K_a = {(4.57 × 10^{-3})^2//0.150} = 1.39 × 10^{-4}'],,'The answer is printed, so show every step and give one more figure.'],
 ['Calculate the pH of 0.300 mol dm^{-3} NaOH.',['Strong base: [OH^-] = 0.300 mol dm^{-3}, pOH = −log 0.300 = 0.52','pH = 14.00 − 0.52 = 13.48']],
 ['10.0 cm^3 of 0.300 mol dm^{-3} NaOH is added to 20.0 cm^3 of 0.300 mol dm^{-3} HA. Show that pH = pK_a.',['n(HA) = 6.00 × 10^{-3} mol and n(OH^-) = 3.00 × 10^{-3} mol, so half of HA reacts: half-equivalence.','n(HA) left = n(A^-) = 3.00 × 10^{-3} mol, so pH = pK_a + log 1 = pK_a'],,'Compare the moles of HA and OH^-.'],
 ['Choose an indicator for this titration: methyl orange (3.1 to 4.4), bromothymol blue (6.0 to 7.6) or phenolphthalein (8.2 to 9.8). Justify.',['Phenolphthalein.','At equivalence the flask holds A^-, a weak base, so the pH is above 7 and in its range.']],
 ['Write K_c for 2ICl(g) <=> I_2(g) + Cl_2(g).',['K_c = {[I_2][Cl_2]//[ICl]^2}'],'Another equilibrium, in a 1.00 dm^3 container: [ICl] falls from 1.40 to 1.00 mol dm^{-3} and then stays constant.'],
 ['Calculate the concentrations of I_2 and Cl_2 at equilibrium.',['ICl that reacted: 1.40 − 1.00 = 0.40 mol dm^{-3}','2 ICl give 1 I_2 and 1 Cl_2','[I_2] = [Cl_2] = {0.40//2} = 0.20 mol dm^{-3}']],
 ['Calculate K_c.',['K_c = {0.20 × 0.20//1.00^2} = 0.040']],
 ['1.40 mol ICl is added. How does [I_2] change? Explain.',['It increases.','ICl is a reactant, so the equilibrium shifts right to use some of it up.']],
 ['Calculate the new [ICl] at equilibrium.',['New start: [ICl] = 1.00 + 1.40 = 2.40, [I_2] = [Cl_2] = 0.20. Row E: 2.40 − 2x, 0.20 + x, 0.20 + x','{(0.20 + x)^2//(2.40 − 2x)^2} = 0.040, so {0.20 + x//2.40 − 2x} = 0.20','0.20 + x = 0.48 − 0.40x, x = 0.20, so [ICl] = 2.00 mol dm^{-3}'],,'Start the ICE table from what is in the container after the addition. Both sides are squares.']]);

BAC('x-b25b','2025 · B1','Alcohols, cyanide and Tollens','This set uses ethanol, propanal, pentanedial and a few acids.',[
 ['Give the structure and name of an isomer of butan-1-ol that is a secondary alcohol.',['CH_3CH(OH)CH_2CH_3','Butan-2-ol'],,'Same formula C_4H_{10}O. Move the OH.'],
 ['Order methanol, ethanol and hydroxyethanoic acid, HOCH_2COOH, by increasing boiling point. Explain.',['methanol < ethanol < hydroxyethanoic acid','Ethanol has one more CH_2 than methanol, so stronger London forces.','Hydroxyethanoic acid has –OH and –COOH, so it forms more hydrogen bonds.']],
 ['Write the half-equation for the oxidation of ethanol to ethanal.',['CH_3CH_2OH -> CH_3CHO','+ 2H^+ + 2e^- on the right'],,'Two H are lost, as 2H^+ and 2e^-.'],
 ['Chloroethanoic acid has pK_a 2.86, ethanoic acid 4.74. Explain the difference.',['Cl is electronegative: −I effect.','It pulls electrons away from the carboxyl group.','The O–H bond is weaker and the anion more stable, so H^+ is released more easily.'],,'Name the effect, what it does, and the result.'],
 ['Describe the mechanism of propanal with HCN.',['Arrow from the lone pair on C of CN^- to the C=O carbon.','Arrow from the C=O bond to O, giving O^-.','O^- takes H^+ from HCN: the product is CH_3CH_2CH(OH)CN.']],
 ['Why is it called nucleophilic addition?',['Nucleophilic: CN^- donates an electron pair to the δ+ carbon.','Addition: H and CN are added to C=O and nothing leaves.']],
 ['Pentanedial, OHC(CH_2)_3CHO, reacts with Tollens’ reagent. Pentane-2,4-dione does not. Explain.',['Pentanedial has aldehyde groups.','Ag^+ oxidises them to carboxylate groups.','The dione has only ketone groups, which this mild agent cannot oxidise.']],
 ['What do you see in the tube with pentanedial?',['A silver mirror.']],
 ['How many electrons does one molecule of pentanedial lose?',['4: each of the two CHO groups goes from +I to +III.']],
 ['Write the full equation with Ag^+ in alkaline solution.',['OHC(CH_2)_3CHO + 4Ag^+ + 6OH^- -> ^-OOC(CH_2)_3COO^- + 4Ag + 4H_2O'],,'Multiply Ag^+ + e^- -> Ag by 4. Check the charge: −2 on both sides.']]);

BAC('x-b26a','2026 · A1','A hand warmer with sodium ethanoate','2.00 g of a hand warmer is dissolved in water to make 250 cm^3 of solution. Its pH is 8.71. 25.0 cm^3 of it is titrated with 0.100 mol dm^{-3} HCl. V_E = 12.0 cm^3. M(CH_3COONa) = 82.04 g mol^{-1}.',[
 ['CH_3COO^- + H_2O <=> CH_3COOH + OH^-. Give both conjugate pairs.',['CH_3COOH/CH_3COO^-','H_2O/OH^-'],,'Write the acid first in each pair.'],
 ['Calculate [H_3O^+] and [OH^-] in the solution.',['[H_3O^+] = 10^{-8.71} = 1.95 × 10^{-9} mol dm^{-3}','[OH^-] = {1.0 × 10^{-14}//1.95 × 10^{-9}} = 5.1 × 10^{-6} mol dm^{-3}']],
 ['Write the expression for K_b of CH_3COO^-.',['K_b = {[CH_3COOH][OH^-]//[CH_3COO^-]}'],,'Leave out water, the solvent.'],
 ['HCl is added. Use Le Chatelier’s principle to explain what happens to this equilibrium.',['H_3O^+ from HCl removes OH^-, so [OH^-] decreases.','The equilibrium shifts right to replace OH^-, so [CH_3COO^-] decreases.']],
 ['Write the equation of the titration.',['CH_3COO^- + H_3O^+ -> CH_3COOH + H_2O']],
 ['Between 2 and 10 cm^3 the pH changes slowly. Explain.',['The flask holds both CH_3COOH and CH_3COO^-,','so it is a buffer solution.']],
 ['What is the pH at 6.0 cm^3? pK_a(CH_3COOH) = 4.74.',['Half-equivalence: pH = pK_a = 4.74']],
 ['Is the pH at equivalence above or below 7? Explain.',['Below 7.','The flask holds CH_3COOH, a weak acid.']],
 ['The pH at equivalence is 3.1. Choose from methyl yellow (2.9 to 4.0), methyl red (4.4 to 6.2) and phenolphthalein (8.2 to 9.8). Justify.',['Methyl yellow.','Its range contains 3.1.']],
 ['Calculate [CH_3COO^-] in the solution, then K_b.',['[CH_3COO^-] = {0.100 × 12.0//25.0} = 0.0480 mol dm^{-3}','K_b = {(5.1 × 10^{-6})^2//0.0480} = 5.4 × 10^{-10}'],,'[CH_3COOH] = [OH^-].'],
 ['Calculate the percentage by mass of CH_3COONa in the hand warmer.',['n in 250 cm^3 = 0.0480 × 0.250 = 0.0120 mol','m = 0.0120 × 82.04 = 0.984 g','{0.984//2.00} × 100 % = 49.2 %'],,'Moles in the whole 250 cm^3, then mass, then percentage of 2.00 g.']]);

BAC('x-b26b','2026 · B1','2-Bromobutane, oxidation and yield','2-Bromobutane, CH_3CHBrC_2H_5, reacts with OH^- and gives butan-2-ol.',[
 ['What class of alcohol is butan-2-ol? Explain.',['Secondary: the C–OH carbon is bonded to two other carbons.']],
 ['Name the type of mechanism.',['Nucleophilic substitution.']],
 ['Describe the S_N2 mechanism for this reaction.',['A curly arrow goes from a lone pair on OH^- to the carbon, from the side opposite to Br.','Transition state in square brackets with a − charge: HO and Br on dashed bonds, on opposite sides.']],
 ['Describe how to draw the two enantiomers of butan-2-ol.',['Central C with H, OH, CH_3 and C_2H_5 on two normal bonds, one wedge and one dashed bond.','Its mirror image: left and right swapped, the wedge still a wedge.']],
 ['Give the structure of the carbocation in S_N1.',['CH_3–C^+H–C_2H_5, a flat secondary carbocation.']],
 ['Why does S_N1 give both enantiomers in equal amounts?',['The carbocation is flat, so OH^- can attack from both sides.','Both sides are equally likely, so the ratio is 50 : 50.']],
 ['Experiment gives the enantiomers in the ratio 75 : 25. What does this show?',['Both S_N1 and S_N2 take place.','S_N2 alone gives one enantiomer, S_N1 alone gives 50 : 50. This is between the two.']],
 ['Butan-1-ol and hexan-2-ol react with a limited amount of acidified dichromate. Give the structure and name of each product.',['C_3H_7CHO','Butanal','CH_3COC_4H_9','Hexan-2-one'],,'Primary with a limited oxidising agent: aldehyde. Secondary: ketone.'],
 ['Write the equation of butanal with Fehling’s solution. Reduction: 2Cu^{2+} + 2OH^- + 2e^- -> Cu_2O + H_2O.',['C_3H_7CHO + 3OH^- -> C_3H_7COO^- + 2H_2O + 2e^-','C_3H_7CHO + 2Cu^{2+} + 5OH^- -> C_3H_7COO^- + Cu_2O + 3H_2O'],,'Write the oxidation in alkali, then add the two half-equations.'],
 ['What do you see with butanal? And with hexan-2-one?',['Butanal: a brick-red precipitate.','Hexan-2-one: the solution stays blue.','A ketone cannot be oxidised by Fehling’s solution.']],
 ['Write the dehydration of ethanol above 170 °C.',['CH_3CH_2OH -> CH_2=CH_2','+ H_2O']],
 ['6.10 g of benzoic acid (M = 122.13) gives 5.25 g of ethyl benzoate (M = 150.18), ratio 1 : 1. Calculate the percentage yield.',['n(acid) = {6.10//122.13} = 0.0499 mol, n(ester) = {5.25//150.18} = 0.0350 mol','{0.0350//0.0499} × 100 % = 70 %'],,'Compare moles, not grams.']]);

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
Learn these. A number is the marks it is usually worth.
| Term | Say this |
${CARDS.filter(c=>c.kind==='Definition').map(c=>`| ${c.q} | ${c.a} |`).join('\n')}`},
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
