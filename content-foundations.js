unit('f','Foundations','Atoms, moles, equations, logs, forces and the words of organic chemistry.',[

lesson('f-ions','Atoms, ions and formulae',[
T('Everything is made of atoms',`An **atom** has a tiny nucleus of positive protons and neutral neutrons, with negative electrons around it. It has as many electrons as protons, so it is neutral.
Chemistry is about the outer electrons: atoms lose them, gain them or share them.`),
T('Lose or gain electrons: an ion',`- Losing electrons gives a positive ion, a **cation**: Na -> Na^+ + e^-
- Gaining electrons gives a negative ion, an **anion**: Cl + e^- -> Cl^-
The group in the periodic table tells you the charge.
| Group | 1 | 2 | 13 | 16 | 17 |
| Ion | Na^+ | Mg^{2+} | Al^{3+} | O^{2-} | Cl^- |`),
Q('a','Calcium is in group 2. What is the charge on a calcium ion?',['2+','2−','1+','4+'],'A group 2 atom loses its two outer electrons, so it becomes Ca^{2+}.'),
T('Share electrons: a molecule',`Two atoms that share a pair of electrons are joined by a **covalent bond**. Atoms joined this way form a **molecule**, such as H_2O.
An **ionic compound** such as NaCl has no molecules. It is a lattice of ions in the ratio that makes the total charge zero.`),
T('Ions to know on sight',`| Name | Formula |
| ammonium | NH_4^+ |
| oxonium (acid in water) | H_3O^+ |
| hydroxide | OH^- |
| nitrate | NO_3^- |
| hydrogencarbonate | HCO_3^- |
| ethanoate | CH_3COO^- |
| manganate(VII) | MnO_4^- |
| sulfate | SO_4^{2-} |
| carbonate | CO_3^{2-} |
| dichromate(VI) | Cr_2O_7^{2-} |
| phosphate | PO_4^{3-} |`),
T('Writing a formula',`Use the smallest numbers that cancel the charges. Put a group ion in brackets when you need more than one.
= Ca^{2+} + 2OH^- -> Ca(OH)_2
= 2NH_4^+ + SO_4^{2-} -> (NH_4)_2SO_4
! Writing NH_42SO_4. The brackets show that the 2 counts the whole ion.`),
Q('b','What is the formula of aluminium sulfate?',['Al_2(SO_4)_3','AlSO_4','Al_3(SO_4)_2','Al(SO_4)_3'],'2 × (3+) cancels 3 × (2−): two Al^{3+} for every three SO_4^{2-}.'),
T('State symbols and ionic equations',`(s) solid, (l) pure liquid, (g) gas, (aq) dissolved in water.
In an **ionic equation** you split the dissolved ionic compounds into ions, then cross out the ions that do not change. Those are **spectator ions**.
= AgNO_3(aq) + NaCl(aq) -> AgCl(s) + NaNO_3(aq)
= Ag^+(aq) + Cl^-(aq) -> AgCl(s)`),
Q('c','Which ions are spectators when HCl(aq) reacts with NaOH(aq)?',['Na^+ and Cl^-','H_3O^+ and OH^-','Na^+ and OH^-','H_3O^+ and Cl^-'],'H_3O^+ and OH^- react to make water. Na^+ and Cl^- are the same before and after.'),
W('d','Write the formulae of ammonium nitrate, sodium carbonate and potassium dichromate.',['NH_4NO_3','Na_2CO_3','K_2Cr_2O_7'])]),

lesson('f-moles','Moles and concentration',[
T('A mole is a counting word',`Atoms are too small to count, so we count them in **moles**. One mole is 6.02 × 10^{23} particles.
The **molar mass** M is the mass of one mole in g mol^{-1}. Add up the atomic masses:
= M(H_2O) = 2(1.01) + 16.00 = 18.02 g mol^{-1}`),
T('Three ways to find moles',`Every calculation goes through the amount n, in mol.
| You know | Use |
| a mass m in g | n = {m//M} |
| a solution, V in dm^3 | n = c × V |
| a gas volume, V in dm^3 | n = {V//V_m} |
V_m is the volume of one mole of any gas: 24.0 dm^3 mol^{-1} at 298 K. The question gives it to you.`),
N('a','How many moles are in 9.01 g of water? (M = 18.02 g mol^{-1})',.5,.005,'mol','n = {9.01//18.02} = 0.500 mol.'),
T('Convert the volume first',`Concentration c is in mol dm^{-3}, so the volume must be in dm^3.
= 1 dm^3 = 1 L = 1000 cm^3
= 25.0 cm^3 = 0.0250 dm^3
! Putting 25.0 cm^3 straight into n = c × V. The answer comes out 1000 times too big.`),
N('b','How many moles of NaOH are in 25.0 cm^3 of 0.100 mol dm^{-3} solution? Answer in ×10^{-3} mol.',2.5,.02,'× 10^{-3} mol','n = 0.100 × 0.0250 = 2.50 × 10^{-3} mol.'),
T('Dilution',`Adding water changes the volume but not the moles of solute, so
= c_1V_1 = c_2V_2
Any volume unit works here, as long as both sides use the same one.`),
N('c','25.0 cm^3 of 0.200 mol dm^{-3} HCl is made up to 250.0 cm^3 with water. What is the new concentration?',.02,.0002,'mol dm^{-3}','c_2 = {0.200 × 25.0//250.0} = 0.0200 mol dm^{-3}. Ten times the volume, one tenth the concentration.'),
T('Density',`= ρ = {m//V}
Keep the units matched: g with cm^3. Water is about 1.00 g cm^{-3}, so 1 dm^3 of water has a mass of 1000 g.`),
N('d','What is the concentration of water in pure water? Use 1 dm^3 = 1000 g and M = 18.02 g mol^{-1}.',55.5,.15,'mol dm^{-3}','n = {1000//18.02} = 55.5 mol in 1 dm^3. It is so large that a reaction barely changes it. That is why water as the solvent is left out of equilibrium constants.')]),

lesson('f-equations','Equations and calculations',[
T('An equation is a recipe',`A balanced equation has the same atoms on both sides. Change only the numbers in front, never a formula.
For burning, balance C first, then H, then O.
= C_2H_5OH + 3O_2 -> 2CO_2 + 3H_2O
Read it in moles: 1 mol of ethanol needs 3 mol of oxygen and makes 2 mol of carbon dioxide.`),
Q('a','Which equation for burning propane is balanced?',['C_3H_8 + 5O_2 -> 3CO_2 + 4H_2O','C_3H_8 + 10O_2 -> 3CO_2 + 4H_2O','C_3H_8 + 5O_2 -> 3CO_2 + 8H_2O','2C_3H_8 + 5O_2 -> 3CO_2 + 4H_2O'],'3 C and 8 H on each side. O: 10 on the left and 6 + 4 = 10 on the right.'),
T('Four steps for every calculation',`1. Write the balanced equation.
2. Find the moles of what you know.
3. Use the ratio in the equation to get the moles of what you want.
4. Convert to the unit asked for.
! Using the ratio on masses. The numbers in an equation count moles, never grams.`),
T('Worked example: mass to mass',`What mass of CO_2 forms when 11.0 g of propane burns? (M = 44.11 and 44.01 g mol^{-1})
1. C_3H_8 + 5O_2 -> 3CO_2 + 4H_2O
2. n = {11.0//44.11} = 0.2494 mol
3. Ratio 1 : 3, so n(CO_2) = 0.7481 mol
4. m = 0.7481 × 44.01 = **32.9 g**`),
N('b','What volume of CO_2 forms when 6.90 g of ethanol burns? (M = 46.08 g mol^{-1}, V_m = 25.0 dm^3 mol^{-1})',7.49,.05,'dm^3','n = {6.90//46.08} = 0.1497 mol. Ratio 1 : 2 gives 0.2995 mol CO_2. V = 0.2995 × 25.0 = 7.49 dm^3.'),
T('Watch the ratio',`It is not always 1 : 1. Sulfuric acid neutralises twice as much ammonia:
= 2NH_3 + H_2SO_4 -> (NH_4)_2SO_4
So the moles of acid needed are **half** the moles of ammonia.`),
N('c','What volume of 0.20 mol dm^{-3} H_2SO_4 neutralises 30.0 cm^3 of 0.10 mol dm^{-3} NH_3?',7.5,.08,'cm^3','n(NH_3) = 0.10 × 0.0300 = 0.0030 mol, so n(H_2SO_4) = 0.0015 mol. V = {0.0015//0.20} = 0.0075 dm^3 = 7.5 cm^3.'),
T('Limiting reactant',`The reactant that runs out first is the **limiting reactant**. It decides how much product you can make.
To find it, divide each reactant's moles by its number in the equation. The smallest result is limiting.`),
Q('d','0.30 mol N_2 and 0.60 mol H_2 react: N_2 + 3H_2 -> 2NH_3. Which is limiting?',['H_2','N_2','Neither, they run out together','NH_3'],'N_2: {0.30//1} = 0.30. H_2: {0.60//3} = 0.20. The smaller one is H_2.')]),

lesson('f-maths','Logs and powers of ten',[
T('Standard form',`Chemists use very small numbers, so we write them as a number from 1 to 10 times a power of ten.
= 0.00054 = 5.4 × 10^{-4}
The power counts how many places the decimal point moved.`),
Q('a','Write 0.0000180 in standard form.',['1.80 × 10^{-5}','1.80 × 10^{-4}','1.80 × 10^5','18.0 × 10^{-5}'],'The point moves 5 places to the right, and the first number must be between 1 and 10.'),
T('A log finds the power of ten',`= log 1000 = log 10^3 = 3
= log 10^{-7} = −7
pH uses −log, which turns tiny concentrations into easy numbers: a concentration of 10^{-3} becomes 3.`),
T('Two rules worth knowing',`- log(a × b) = log a + log b
- log {a//b} = log a − log b
Since log 10 = 1 and log 2 = 0.30, making a concentration 10 times bigger changes its log by 1. Doubling it changes the log by 0.30.`),
N('b','What is −log(2.0 × 10^{-5})? Give 2 decimal places.',4.7,.005,'','−log(2.0 × 10^{-5}) = 5 − log 2.0 = 5 − 0.30 = 4.70.'),
T('Going back: 10 to the power',`If −log x = 4.74, then x = 10^{-4.74} = 1.8 × 10^{-5}.
On the calculator use 10^x (often SHIFT log), and type the minus sign.
Keep the full number in the calculator until the last line. Round once, at the end.
! Losing the minus sign. 10^{4.74} is about 55 000, which cannot be a concentration.`),
N('c','If −log x = 3.40, what is x? Answer in ×10^{-4}.',3.98,.03,'× 10^{-4}','x = 10^{-3.40} = 3.98 × 10^{-4}.'),
T('Quadratics',`Some equilibrium questions end in ax^2 + bx + c = 0. Then
= x = {−b ± √{b^2 − 4ac}//2a}
Keep the answer that is positive and smaller than the amount you started with.
If both sides are perfect squares, take the square root of both sides instead. It is faster.`),
Q('d','An equilibrium gives x = 0.50 or x = −1.07, and you started with 1.5 mol. Which is right?',['0.50, because an amount cannot be negative','−1.07, because it is smaller','Both are right','Neither is right'],'x is an amount that reacted, so it must be positive and at most what you started with.')]),

lesson('f-bonds','Polar bonds and forces',[
T('Electronegativity',`**Electronegativity** is how strongly an atom pulls the shared electrons in a covalent bond. Fluorine pulls hardest, then oxygen.
In a bond between different atoms the stronger one becomes slightly negative (δ−) and the other slightly positive (δ+). That is a **polar bond**.
C–H counts as non-polar. C–O, C=O and O–H are polar.`,'en'),
Q('a','In a C–O bond, which atom is δ+?',['C','O','Both','Neither'],'Oxygen is more electronegative, so it takes the δ− and leaves carbon δ+. Most organic reactions in this course start at that δ+ carbon.'),
T('Polar bonds, non-polar molecule',`A molecule is polar only if its bond dipoles do not cancel.
- CO_2 is linear: two equal dipoles point opposite ways and cancel. **Non-polar.**
- H_2O is bent: they do not cancel. **Polar.**
- CCl_4 is a symmetrical tetrahedron: they cancel. **Non-polar.**`),
T('Three forces between molecules',`From weakest to strongest:
1. **London dispersion forces**: between all molecules. Stronger when a molecule has more electrons.
2. **Dipole–dipole forces**: between polar molecules.
3. **Hydrogen bonds**: an H bonded to N, O or F is attracted to a lone pair on N, O or F of a neighbouring molecule.
To boil a liquid you break these forces, not the bonds inside the molecules.
! Saying that covalent bonds break when a liquid boils. Only the forces between the molecules do.`),
T('Same mass, different force',`These three have almost the same molar mass, so their London forces are similar. The extra force makes the difference.`,'bp3'),
Q('b','Why does propan-1-ol boil higher than propanone?',['Its molecules hydrogen bond to each other','It has a much bigger molar mass','Its covalent bonds are stronger','It is non-polar'],'Propan-1-ol has an O–H group, so it hydrogen bonds. Propanone has only dipole–dipole and London forces.'),
Q('c','What does a hydrogen bond need?',['An H bonded to N, O or F, and a lone pair on N, O or F','Any H atom next to an O atom','Two H atoms close together','An ionic bond'],'An H bonded to carbon does not count: C–H is not polar enough.'),
T('Like dissolves like',`- A molecule that can hydrogen bond with water dissolves in water.
- A long carbon chain is **hydrophobic** (water-hating), so it lowers the solubility.
- Non-polar substances dissolve in non-polar solvents.`),
T('Worked example: explain a boiling point',`Water boils at 100 °C and H_2S at −60 °C. Explain why.
1. Forces in water: hydrogen bonds between the O–H groups.
2. Forces in H_2S: only dipole–dipole and London forces.
3. Hydrogen bonds are stronger, so more energy is needed to separate water molecules.
Name the forces in both, compare them, then say what follows. That order earns every mark.`),
W('d','Butane boils at 0 °C and propan-1-ol at 97 °C. Their molar masses are almost equal. Explain the difference.',['Both have similar London dispersion forces, because the molar masses are close.','Propan-1-ol also forms hydrogen bonds between its O–H groups. Butane cannot.','Stronger forces need more energy to separate the molecules, so propan-1-ol boils higher.'])]),

lesson('f-energy','Energy and rate',[
T('Heat out, heat in',`**Exothermic**, ΔH < 0: heat is given out and the products are lower in energy.
**Endothermic**, ΔH > 0: heat is taken in and the products are higher in energy.`,'energy'),
Q('a','N_2 + 3H_2 -> 2NH_3 has ΔH = −92 kJ mol^{-1}. What is ΔH for the reverse reaction?',['+92 kJ mol^{-1}','−92 kJ mol^{-1}','0','+46 kJ mol^{-1}'],'The reverse reaction has the same value with the opposite sign: it is endothermic.'),
T('Activation energy',`Particles must collide with a minimum energy to react. That minimum is the **activation energy**, E_a.
A reaction goes faster with
- a higher concentration or gas pressure
- a higher temperature
- a bigger surface area
- a catalyst.`),
T('What a catalyst does',`A **catalyst** gives another route with a lower E_a. It is not used up, and ΔH stays the same.
It lowers E_a for the forward **and** the reverse reaction, so both speed up equally.
! Saying that a catalyst gives more product. It only saves time.`),
Q('b','What does a catalyst change?',['The activation energy','ΔH','The energy of the products','The amount of product at equilibrium'],'Only E_a changes. The start and end energies stay where they were.'),
T('The slowest step decides',`Many reactions happen in steps. The slowest one is the **rate-determining step**. Only the species in it affect the rate.
You will meet this again with S_N1 and S_N2.`),
Q('c','A reaction goes in two steps: a slow one with only A, then a fast one with B. What happens to the rate if you double the concentration of B?',['Nothing','It doubles','It halves','It becomes four times bigger'],'B is not in the slow step, so it does not affect the rate.')]),

lesson('f-organic','The language of organic chemistry',[
T('Carbon chains and functional groups',`Organic molecules are carbon chains carrying a reactive part, the **functional group**.
A family with the same functional group, where each member has one more CH_2, is a **homologous series**.
| Carbons | Stem | Example |
| 1 | meth- | methane |
| 2 | eth- | ethane |
| 3 | prop- | propane |
| 4 | but- | butane |
| 5 | pent- | pentane |`),
Q('a','How many carbon atoms are in butan-1-ol?',['4','3','5','1'],'“But-” means four carbons. The 1 says where the OH sits.'),
T('One molecule, three drawings',`Butan-1-ol, C_4H_{10}O, or CH_3CH_2CH_2CH_2OH.
In the **skeletal formula** each corner and each line end is a carbon. The H atoms on carbon are not drawn.
! Forgetting the carbon at each end of a line. A zigzag of three lines has four carbons.`,'butanol'),
T('Isomers',`**Isomers** have the same molecular formula but a different arrangement.
| Type | What differs | Example |
| Chain | the carbon skeleton | butane and methylpropane |
| Position | where the group sits | propan-1-ol and propan-2-ol |
| Functional group | the family | ethanol and methoxymethane |
| Optical | mirror images | the two lactic acids |`),
Q('b','Propan-1-ol and propan-2-ol are',['position isomers','functional group isomers','optical isomers','the same molecule'],'Same formula and same group, in a different place on the chain.'),
T('Names for reactions',`| Name | What happens |
| Substitution | one group replaces another |
| Elimination | a small molecule leaves, a C=C forms |
| Addition | two molecules join, a double bond opens |
| Condensation | two molecules join and lose water |
| Hydrolysis | water splits a molecule |`),
Q('c','Ethanol -> ethene + water. What type of reaction is it?',['Elimination','Addition','Substitution','Hydrolysis'],'Water leaves and a C=C double bond is left behind.'),
T('Electrons get pushed and pulled',`- **+I effect**: alkyl groups such as CH_3 push electrons towards the rest of the molecule.
- **−I effect**: electronegative atoms such as Cl pull electrons away.
- **Mesomeric effect**: charge spreads over several atoms.
- **Steric hindrance**: bulky groups get in the way.
Spreading out a charge makes an ion more stable. That one idea explains most of the organic topic.`),
Q('d','Why is a carbocation with three alkyl groups (3°) more stable than one with only one (1°)?',['The alkyl groups push electrons towards C^+ and spread the charge','The alkyl groups pull electrons away from C^+','It is lighter','It has no charge'],'More +I groups means more electron density pushed onto the positive carbon.')])
]);
