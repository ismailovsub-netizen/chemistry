unit('f','Foundations','Atoms, moles and equations',[

lesson('f-ions','Atoms, ions and formulae',[
T('Atom and ion',`> Atom :: Protons (+) and neutrons in a nucleus, with electrons (−) around it. Number of electrons = number of protons, so the charge is 0.
> Ion :: An atom, or a group of atoms, that has lost or gained electrons.
- Lose electrons: positive ion (**cation**)
- Gain electrons: negative ion (**anion**)`,'ion'),
T('Charge from the group number',`Atoms lose or gain electrons until their outer shell is full.
| Group | 1 | 2 | 13 | 16 | 17 |
| Ion | Na^+ | Mg^{2+} | Al^{3+} | O^{2-} | Cl^- |`),
Q('a','Calcium is in group 2. What is the charge on a calcium ion?',['2+','2−','1+','4+'],'A group 2 atom loses its two outer electrons, so it becomes Ca^{2+}.'),
T('Molecule or ionic compound',`> Covalent bond :: A pair of electrons shared by two atoms.
> Molecule :: A group of atoms joined by covalent bonds, such as H_2O.
> Ionic compound :: Positive and negative ions held together by the attraction between opposite charges, such as NaCl. It contains no molecules.`),
T('Ions to learn: 1+ and 1−',`| Name | Formula |
| ammonium | NH_4^+ |
| oxonium (hydronium) | H_3O^+ |
| hydroxide | OH^- |
| nitrate | NO_3^- |
| cyanide | CN^- |
| hydrogencarbonate | HCO_3^- |
| hydrogensulfate | HSO_4^- |
| methanoate | HCOO^- |
| ethanoate | CH_3COO^- |
| manganate(VII) | MnO_4^- |`),
T('Ions to learn: 2− and 3−',`| Name | Formula |
| sulfate | SO_4^{2-} |
| carbonate | CO_3^{2-} |
| dichromate(VI) | Cr_2O_7^{2-} |
| phosphate | PO_4^{3-} |`),
T('Write the formula of a salt',`1. Write both ions with their charges.
2. Choose the smallest numbers that make the total charge 0.
3. Put a group ion in brackets if you need more than one.
= Ca^{2+} + 2OH^- -> Ca(OH)_2
= 2NH_4^+ + SO_4^{2-} -> (NH_4)_2SO_4
! Leaving out the brackets. NH_42SO_4 means something else.`),
Q('b','What is the formula of aluminium sulfate?',['Al_2(SO_4)_3','AlSO_4','Al_3(SO_4)_2','Al(SO_4)_3'],'2 × (3+) cancels 3 × (2−): two Al^{3+} for every three SO_4^{2-}.'),
T('State symbols',`| Symbol | Meaning |
| (s) | solid |
| (l) | pure liquid |
| (g) | gas |
| (aq) | dissolved in water |`),
T('Ionic equation',`> Spectator ion :: An ion that is the same before and after the reaction.
1. Split every dissolved ionic compound into its ions.
2. Remove the spectator ions from both sides.
= AgNO_3(aq) + NaCl(aq) -> AgCl(s) + NaNO_3(aq)
= Ag^+(aq) + Cl^-(aq) -> AgCl(s)`),
Q('c','Which ions are spectators when HCl(aq) reacts with NaOH(aq)?',['Na^+ and Cl^-','H_3O^+ and OH^-','Na^+ and OH^-','H_3O^+ and Cl^-'],'H_3O^+ and OH^- react to make water. Na^+ and Cl^- are the same before and after.'),
T('Worked solution: a salt dissolves',`~ Bac 2024, A1 c)
Write the equation for solid sodium carbonate dissolving in water.
1. Ions in Na_2CO_3: two Na^+ and one CO_3^{2-}
2. CO_3^{2-} stays in one piece.
= Na_2CO_3(s) -> 2Na^+(aq) + CO_3^{2-}(aq)
3. Check the charge: 0 on the left, 2(+1) − 2 = 0 on the right.`),
W('d','Write the formulae of ammonium nitrate, sodium carbonate and potassium dichromate.',['NH_4NO_3','Na_2CO_3','K_2Cr_2O_7'])]),

lesson('f-moles','Moles and concentration',[
T('The mole',`> Mole (mol) :: The amount of substance that contains 6.02 × 10^{23} particles.
> Molar mass, M :: The mass of 1 mol, in g mol^{-1}. Add the atomic masses of all atoms in the formula.
= M(H_2O) = 2(1.01) + 16.00 = 18.02 g mol^{-1}`),
T('Three formulas for n',`n is the amount in mol. Pick the formula that fits the data.`,'molemap'),
T('From a mass',`= n = {m//M}
m in g, M in g mol^{-1}.
What amount is 36.0 g of water?
1. M = 18.02 g mol^{-1}
2. n = {36.0//18.02} = **2.00 mol**`),
N('a','How many moles are in 9.01 g of water? (M = 18.02 g mol^{-1})',.5,.005,'mol','n = {9.01//18.02} = 0.500 mol.'),
T('From a solution',`> Concentration, c :: The amount of solute in 1 dm^3 of solution, in mol dm^{-3}.
= n = c × V
V must be in **dm^3**. Divide cm^3 by 1000.
= 25.0 cm^3 = 0.0250 dm^3
! Using 25.0 cm^3 directly. The answer is then 1000 times too big.`),
N('b','How many moles of NaOH are in 25.0 cm^3 of 0.100 mol dm^{-3} solution? Answer in ×10^{-3} mol.',2.5,.02,'× 10^{-3} mol','n = 0.100 × 0.0250 = 2.50 × 10^{-3} mol.'),
T('From a gas',`> Molar volume, V_m :: The volume of 1 mol of any gas at a given temperature and pressure.
= n = {V//V_m}
24.0 dm^3 mol^{-1} at 298 K, 22.4 dm^3 mol^{-1} at 273 K. Use the value in the question.`),
T('Worked solution: gas from sea salt',`~ Bac 2022, A1 d)
2.00 dm^3 of a solution contains 8.00 g dm^{-3} of Cl^-. All of it becomes HCl gas, V_m = 60.0 dm^3 mol^{-1}. Find the volume.
1. m(Cl^-) = 8.00 × 2.00 = 16.0 g
2. n(Cl^-) = {16.0//35.45} = 0.451 mol
3. 1 Cl^- gives 1 HCl, so n(HCl) = 0.451 mol
4. V = n × V_m = 0.451 × 60.0 = **27.1 dm^3**`),
T('Dilution',`Adding water does not change the amount of solute.
= c_1V_1 = c_2V_2
Use the same volume unit on both sides.`,'dilute'),
N('c','25.0 cm^3 of 0.200 mol dm^{-3} HCl is made up to 250.0 cm^3 with water. What is the new concentration?',.02,.0002,'mol dm^{-3}','c_2 = {0.200 × 25.0//250.0} = 0.0200 mol dm^{-3}. Ten times the volume, one tenth the concentration.'),
T('Density',`= ρ = {m//V}   m = ρ × V
Water: ρ = 1.00 g cm^{-3}, so 1 dm^3 has a mass of 1000 g.`),
N('d','What is the concentration of water in pure water? Use 1 dm^3 = 1000 g and M = 18.02 g mol^{-1}.',55.5,.15,'mol dm^{-3}','n = {1000//18.02} = 55.5 mol in 1 dm^3. It is so large that a reaction barely changes it. That is why water as the solvent is left out of equilibrium constants.'),
T('Worked solution: mass in 1 kg',`~ Bac 2024, A1 d)
12.0 g of fertiliser makes 100 cm^3 of solution with [K_2SO_4] = 0.25 mol dm^{-3} (M = 174.3). Find the mass of K_2SO_4 in 1.00 kg.
1. n = c × V = 0.25 × 0.100 = 0.025 mol
2. m = n × M = 0.025 × 174.3 = 4.36 g, in 12.0 g
3. In 1000 g: {4.36 × 1000//12.0} = **363 g**
! Stopping at step 2. The question asks for 1.00 kg.`)]),

lesson('f-equations','Equations and calculations',[
T('Balanced equation',`Both sides have the same number of each atom and the same total charge.
- Change only the numbers in front (**coefficients**), never a formula.
- Coefficients give the ratio in **moles**.
= C_2H_5OH + 3O_2 -> 2CO_2 + 3H_2O
1 mol ethanol : 3 mol O_2 : 2 mol CO_2 : 3 mol H_2O`),
T('Balance a combustion',`Products of complete combustion: CO_2 and H_2O.
1. Balance C.
2. Balance H.
3. Balance O last. Count the O already in the fuel.`),
Q('a','Which equation for burning propane is balanced?',['C_3H_8 + 5O_2 -> 3CO_2 + 4H_2O','C_3H_8 + 10O_2 -> 3CO_2 + 4H_2O','C_3H_8 + 5O_2 -> 3CO_2 + 8H_2O','2C_3H_8 + 5O_2 -> 3CO_2 + 4H_2O'],'3 C and 8 H on each side. O: 10 on the left and 6 + 4 = 10 on the right.'),
T('The method for every calculation',`1. Write the balanced equation.
2. Find n of the substance you know.
3. Use the coefficients to find n of the substance you want.
4. Convert n to a mass, volume or concentration.
! Using the ratio on grams. Coefficients compare moles only.`,'chain'),
T('Worked example: mass to mass',`What mass of CO_2 forms when 11.0 g of propane burns? (M = 44.11 and 44.01 g mol^{-1})
1. C_3H_8 + 5O_2 -> 3CO_2 + 4H_2O
2. n(C_3H_8) = {11.0//44.11} = 0.2494 mol
3. Ratio 1 : 3, so n(CO_2) = 0.7481 mol
4. m = 0.7481 × 44.01 = **32.9 g**`),
N('b','What volume of CO_2 forms when 6.90 g of ethanol burns? (M = 46.08 g mol^{-1}, V_m = 25.0 dm^3 mol^{-1})',7.49,.05,'dm^3','n = {6.90//46.08} = 0.1497 mol. Ratio 1 : 2 gives 0.2995 mol CO_2. V = 0.2995 × 25.0 = 7.49 dm^3.'),
T('When the ratio is not 1 : 1',`= 2NH_3 + H_2SO_4 -> (NH_4)_2SO_4
2 mol NH_3 react with 1 mol H_2SO_4, so
= n(H_2SO_4) = {n(NH_3)//2}`),
N('c','What volume of 0.20 mol dm^{-3} H_2SO_4 neutralises 30.0 cm^3 of 0.10 mol dm^{-3} NH_3?',7.5,.08,'cm^3','n(NH_3) = 0.10 × 0.0300 = 0.0030 mol, so n(H_2SO_4) = 0.0015 mol. V = {0.0015//0.20} = 0.0075 dm^3 = 7.5 cm^3.'),
T('Limiting reactant',`> Limiting reactant :: The reactant that is used up first. It decides how much product forms.
1. Divide the moles of each reactant by its coefficient.
2. The smallest result belongs to the limiting reactant.
2.0 mol N_2 and 3.0 mol H_2, N_2 + 3H_2 -> 2NH_3:`,'limiting'),
Q('d','0.30 mol N_2 and 0.60 mol H_2 react: N_2 + 3H_2 -> 2NH_3. Which is limiting?',['H_2','N_2','Neither, they run out together','NH_3'],'N_2: {0.30//1} = 0.30. H_2: {0.60//3} = 0.20. The smaller one is H_2.'),
T('Percentage yield',`> Theoretical yield :: The amount of product if all of the limiting reactant reacts.
> Actual yield :: The amount you really obtain.
= % yield = {actual yield//theoretical yield} × 100 %`),
T('Worked solution: percentage yield',`~ Bac 2026, B1 c)
5.00 g of benzoic acid (M = 122.13) gives 4.20 g of methyl benzoate (M = 136.16). The ratio is 1 : 1.
1. n(acid) = {5.00//122.13} = 0.0409 mol, so at most 0.0409 mol of ester
2. n(ester) = {4.20//136.16} = 0.0308 mol
3. Yield = {0.0308//0.0409} × 100 % = **75 %**
! Dividing the two masses. The molar masses are different.`),
T('Worked solution: hydrogen for C=C bonds',`~ Bac 2022, B1 c)
Limonene (M = 136.26) has two C=C bonds. What mass of H_2 saturates 3.40 g?
1. Each C=C takes 1 H_2, so the ratio is 1 : 2.
2. n(limonene) = {3.40//136.26} = 0.02495 mol
3. n(H_2) = 2 × 0.02495 = 0.0499 mol
4. m(H_2) = 0.0499 × 2.02 = **0.101 g**`)]),

lesson('f-maths','Logs and powers of ten',[
T('Standard form',`> Standard form :: A number from 1 to 10, multiplied by a power of ten.
= 0.00054 = 5.4 × 10^{-4}
The power is the number of places the decimal point moves. Small numbers have a negative power.
On a calculator use the ×10^x or EXP key.`),
Q('a','Write 0.0000180 in standard form.',['1.80 × 10^{-5}','1.80 × 10^{-4}','1.80 × 10^5','18.0 × 10^{-5}'],'The point moves 5 places to the right, and the first number must be between 1 and 10.'),
T('What log means',`> log x :: The power to which 10 must be raised to give x.
= log 1000 = 3   because 10^3 = 1000
= log 0.01 = −2   because 10^{-2} = 0.01
So log(10^n) = n.`,'logline'),
T('Rules for logs',`= log(a × b) = log a + log b
= log {a//b} = log a − log b
- x becomes 10 times bigger: log x rises by 1
- x doubles: log x rises by 0.30, because log 2 = 0.30`),
N('b','What is −log(2.0 × 10^{-5})? Give 2 decimal places.',4.7,.005,'','−log(2.0 × 10^{-5}) = 5 − log 2.0 = 5 − 0.30 = 4.70.'),
T('From a log back to the number',`= If −log x = 4.74, then x = 10^{-4.74}
= x = 1.8 × 10^{-5}
Use the 10^x key (SHIFT log) and type the minus sign.
! Leaving out the minus sign. 10^{4.74} = 55 000 is impossible as a concentration.`),
N('c','If −log x = 3.40, what is x? Answer in ×10^{-4}.',3.98,.03,'× 10^{-4}','x = 10^{-3.40} = 3.98 × 10^{-4}.'),
T('Worked solution: compare two pH values',`~ Bac 2022, A1 a)
The pH of a lake falls from 7.40 to 7.10. How many times higher is [H_3O^+]?
1. Before: 10^{-7.40} = 3.98 × 10^{-8} mol dm^{-3}
2. After: 10^{-7.10} = 7.94 × 10^{-8} mol dm^{-3}
3. Ratio = {7.94 × 10^{-8}//3.98 × 10^{-8}} = **2.0**
Shorter: 10^{7.40 − 7.10} = 10^{0.30} = 2.0.`),
T('Quadratic equation',`For ax^2 + bx + c = 0:
= x = {−b ± √{b^2 − 4ac}//2a}
Reject the root that is negative or bigger than the starting amount. Write the reason.
If both sides are squares, take the square root of both sides instead.`),
Q('d','An equilibrium gives x = 0.50 or x = −1.07, and you started with 1.5 mol. Which is right?',['0.50, because an amount cannot be negative','−1.07, because it is smaller','Both are right','Neither is right'],'x is an amount that reacted, so it must be positive and at most what you started with.'),
T('Rounding',`- Keep all digits in the calculator. Round only the last answer.
- Give 3 significant figures, unless the data has fewer.
- 0.0250 has three significant figures: 2, 5 and 0.
- Give a pH to 2 decimal places.`)]),

lesson('f-bonds','Polar bonds and forces',[
T('Electronegativity',`> Electronegativity :: How strongly an atom attracts the shared electrons of a covalent bond.
> Polar bond :: A bond between atoms of different electronegativity. The atom with the higher value is δ−, the other is δ+.
O–H, N–H, C–O and C=O are polar. C–H counts as non-polar.`,'en'),
Q('a','In a C–O bond, which atom is δ+?',['C','O','Both','Neither'],'Oxygen is more electronegative, so it takes the δ− and leaves carbon δ+. Most organic reactions in this course start at that δ+ carbon.'),
T('Polar molecule',`> Dipole :: A δ+ and a δ− separated by a distance.
A molecule is polar if its bonds are polar **and** the dipoles do not cancel.
- CO_2, linear: the dipoles cancel, so it is non-polar.
- H_2O, bent: they do not cancel, so it is polar.
- CCl_4, regular tetrahedron: they cancel, so it is non-polar.`,'dipoles'),
T('Forces between molecules',`From weakest to strongest, for molecules of similar size:
1. **London dispersion forces**: between all molecules. Stronger with more electrons and a longer chain.
2. **Dipole–dipole forces**: between polar molecules.
3. **Hydrogen bonds**: between an H bonded to N, O or F and a lone pair on N, O or F of another molecule.
! Saying that covalent bonds break on boiling. Only the forces between molecules are overcome.`),
T('Hydrogen bond',`You need both parts:
- an H bonded to **N, O or F**
- a **lone pair** on N, O or F of another molecule`,'hbond'),
Q('c','What does a hydrogen bond need?',['An H bonded to N, O or F, and a lone pair on N, O or F','Any H atom next to an O atom','Two H atoms close together','An ionic bond'],'An H bonded to carbon does not count: C–H is not polar enough.'),
T('Effect on the boiling point',`These molecules have almost the same molar mass, so their London forces are similar. The extra force makes the difference.`,'bp3'),
Q('b','Why does propan-1-ol boil higher than propanone?',['Its molecules hydrogen bond to each other','It has a much bigger molar mass','Its covalent bonds are stronger','It is non-polar'],'Propan-1-ol has an O–H group, so it hydrogen bonds. Propanone has only dipole–dipole and London forces.'),
T('Solubility',`- **Hydrophilic** part: forms hydrogen bonds with water, such as –OH.
- **Hydrophobic** part: a non-polar carbon chain. It cannot form hydrogen bonds with water.
- Polar and ionic substances dissolve in polar solvents.
- Non-polar substances dissolve in non-polar solvents.`),
T('Worked solution: explain a boiling point',`~ Bac 2021, A1 a)
Water boils at 100 °C and H_2S at −60 °C. Explain.
1. O is much more electronegative than S, so O–H is more polar than S–H.
2. Water molecules form **hydrogen bonds**.
3. H_2S has only dipole–dipole and London forces, which are weaker.
4. More energy is needed to separate water molecules, so water boils higher.
Name the forces in **both** substances, compare them, then conclude.`),
W('d','Butane boils at 0 °C and propan-1-ol at 97 °C. Their molar masses are almost equal. Explain the difference.',['Both have similar London dispersion forces, because the molar masses are close.','Propan-1-ol also forms hydrogen bonds between its O–H groups. Butane cannot.','Stronger forces need more energy to separate the molecules, so propan-1-ol boils higher.']),
T('Hybridisation and shape',`> Hybridisation :: The mixing of s and p orbitals of an atom into equal orbitals. It fixes the shape around the atom.
| Type | Bonded atoms on C | Shape |
| sp^3 | 4 | tetrahedron, 109.5° |
| sp^2 | 3 | flat triangle, 120° |
| sp | 2 | straight line, 180° |
Single bond: one σ bond. Double bond: one σ and one π bond.`,'hybrid'),
Q('e','What is the hybridisation of the carbon in C=O of propanone?',['sp^2','sp^3','sp','It has none'],'It is bonded to three atoms: O and two C. Three bonded atoms and no lone pair give a flat triangle, sp^2.')]),

lesson('f-energy','Energy and rate',[
T('Exothermic and endothermic',`> ΔH :: The heat taken in or given out by a reaction, in kJ mol^{-1}.
- **Exothermic**, ΔH < 0: gives out heat. Products have less energy than reactants.
- **Endothermic**, ΔH > 0: takes in heat. Products have more energy than reactants.
For the reverse reaction, change the sign of ΔH.`,'energy'),
Q('a','N_2 + 3H_2 -> 2NH_3 has ΔH = −92 kJ mol^{-1}. What is ΔH for the reverse reaction?',['+92 kJ mol^{-1}','−92 kJ mol^{-1}','0','+46 kJ mol^{-1}'],'The reverse reaction has the same value with the opposite sign: it is endothermic.'),
T('Activation energy',`> Activation energy, E_a :: The minimum energy that colliding particles need to react.
On the graph it is the height from the reactants to the top of the curve.`),
T('What makes a reaction faster',`| Change | Why |
| higher concentration or gas pressure | more collisions per second |
| higher temperature | more particles have at least E_a |
| larger surface of a solid | more particles can be hit |
| catalyst | E_a is lower |`),
T('Catalyst',`> Catalyst :: A substance that speeds up a reaction by giving it a path with a lower activation energy. It is not used up.
- Forward and reverse reactions speed up equally.
- ΔH, K_c and the yield at equilibrium do not change.
! Saying that a catalyst gives more product.`),
Q('b','What does a catalyst change?',['The activation energy','ΔH','The energy of the products','The amount of product at equilibrium'],'Only E_a changes. The start and end energies stay where they were.'),
T('Rate-determining step',`> Rate-determining step :: The slowest step of a reaction with several steps.
Only the species in this step (and in steps before it) affect the rate.
You use this for S_N1 and S_N2.`),
Q('c','A reaction goes in two steps: a slow one with only A, then a fast one with B. What happens to the rate if you double the concentration of B?',['Nothing','It doubles','It halves','It becomes four times bigger'],'B is not in the slow step, so it does not affect the rate.')]),

lesson('f-organic','The language of organic chemistry',[
T('Organic molecules',`Carbon makes 4 bonds, oxygen 2, hydrogen 1. Use this to check every structure.
> Functional group :: The atoms that decide how the molecule reacts, such as –OH.
> Homologous series :: Compounds with the same functional group and general formula. Each member has one more CH_2 than the one before.`),
T('Names of the chains',`| Carbons | Stem | Alkane |
| 1 | meth- | methane |
| 2 | eth- | ethane |
| 3 | prop- | propane |
| 4 | but- | butane |
| 5 | pent- | pentane |
| 6 | hex- | hexane |
| 7 | hept- | heptane |
| 8 | oct- | octane |`),
Q('a','How many carbon atoms are in butan-1-ol?',['4','3','5','1'],'“But-” means four carbons. The 1 says where the OH sits.'),
T('Formulas of butan-1-ol',`- Molecular: C_4H_{10}O
- Structural: CH_3CH_2CH_2CH_2OH
- Displayed and skeletal: see below
In a **skeletal** formula each corner and each line end is a carbon. H atoms on carbon are not drawn.
! Forgetting the carbon at the end of a line.`,'butanol'),
T('Worked solution: formula from a skeleton',`~ Bac 2023, B1 a)
A skeleton shows a straight chain with 7 carbons including a –CHO, and one CH_3 branch. Give the molecular formula.
1. Carbons: 7 + 1 = 8
2. One C=O and no ring, so the general formula is C_nH_{2n}O.
3. n = 8, so the formula is **C_8H_{16}O**.`),
T('Isomers',`> Isomers :: Different compounds with the same molecular formula.
| Type | Difference | Example |
| chain | carbon chain | butane, methylpropane |
| position | place of the group | propan-1-ol, propan-2-ol |
| functional group | family | propanal, propanone |
| cis–trans | side of the C=C | but-2-enes |
| optical | mirror images | lactic acids |`),
Q('b','Propan-1-ol and propan-2-ol are',['position isomers','functional group isomers','optical isomers','the same molecule'],'Same formula and same group, in a different place on the chain.'),
T('Cis and trans',`- **cis**: groups on the same side of the C=C
- **trans**: groups on opposite sides
They are different molecules because a C=C cannot rotate. Rotation would break the π bond, the sideways overlap of two p orbitals.`,'cistrans'),
T('Types of reaction',`| Name | What happens |
| substitution | one group replaces another |
| elimination | a small molecule leaves, a C=C forms |
| addition | two molecules join, a double bond becomes single |
| condensation | two molecules join and lose water |
| hydrolysis | water splits a molecule |`),
Q('c','Ethanol -> ethene + water. What type of reaction is it?',['Elimination','Addition','Substitution','Hydrolysis'],'Water leaves and a C=C double bond is left behind.'),
T('How bonds break',`> Homolytic :: Each atom keeps one electron of the bond. Two radicals form.
> Heterolytic :: One atom keeps both electrons. Two ions form.
The mechanisms in this course are heterolytic.
> Curly arrow :: Shows an electron **pair** moving, from a lone pair or bond to where it goes.`),
T('Effects of groups',`- **+I effect**: alkyl groups such as CH_3 push electrons away from themselves.
- **−I effect**: electronegative atoms such as Cl, F and O pull electrons towards themselves.
- **Mesomeric effect**: a charge is shared by several atoms through π bonds.
- **Steric hindrance**: large groups block access to an atom.
Rule: an ion is more stable when its charge is spread out.`),
Q('d','Why is a carbocation with three alkyl groups (3°) more stable than one with only one (1°)?',['The alkyl groups push electrons towards C^+ and spread the charge','The alkyl groups pull electrons away from C^+','It is lighter','It has no charge'],'More +I groups means more electron density pushed onto the positive carbon.')])
]);
