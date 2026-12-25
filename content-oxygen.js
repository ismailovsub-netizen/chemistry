unit('o','Compounds with oxygen','From alcohols to esters',[

lesson('o-names','Families and names',[
T('Functional groups',`The functional group tells you the family and the ending of the name.`,'groups'),
T('Endings',`| Family | Group | Example |
| alcohol | –OH | ethan**ol** |
| ether | C–O–C | **methoxy**ethane |
| aldehyde | –CHO | ethan**al** |
| ketone | C–CO–C | propan**one** |
| carboxylic acid | –COOH | ethan**oic acid** |
| ester | –COO–C | ethyl ethan**oate** |`),
Q('a','Which family does CH_3CH_2CHO belong to?',['Aldehyde','Ketone','Alcohol','Carboxylic acid'],'–CHO is a C=O at the end of the chain, with an H on it. This is propanal.'),
T('Worked solution: find the groups',`~ Bac 2021, B1 a)
Name the oxygen-containing groups in OHC–CH(OH)–CH_2–COOH.
1. –CHO at the end: C=O with an H on the same carbon: **aldehyde group**
2. –OH on a carbon with single bonds: **hydroxyl group**
3. –COOH: C=O and –OH on the same carbon: **carboxyl group**
! Calling the –OH inside –COOH an alcohol.`),
T('Primary, secondary, tertiary',`Find the carbon that carries the –OH. Count the **carbon atoms** bonded to it.
- One: **primary** (1°)
- Two: **secondary** (2°)
- Three: **tertiary** (3°)
Methanol is counted as primary.`,'classes'),
Q('b','What class of alcohol is butan-2-ol, CH_3CH_2CH(OH)CH_3?',['Secondary','Primary','Tertiary','It has no class'],'The C–OH carbon is joined to two other carbons.'),
T('Naming: the method',`1. Find the longest carbon chain that contains the functional group.
2. Number it from the end that gives the group the lowest number.
3. Name the side chains, each with its number.
4. Add the ending with its number: pentan-2-ol.
! Writing “propanol”. It can be propan-1-ol or propan-2-ol.`),
T('Worked example: name a molecule',`CH_3CH(CH_3)CH(OH)CH_3
1. Longest chain with the C–OH: 4 carbons, so butan-
2. Number from the right: OH on carbon 2
3. A CH_3 group on carbon 3
4. Name: **3-methylbutan-2-ol**`),
Q('c','What is the name of (CH_3)_2CHCH_2CH_2OH?',['3-methylbutan-1-ol','2-methylbutan-4-ol','pentan-1-ol','3-methylbutan-2-ol'],'Number from the OH end: OH on carbon 1, CH_3 on carbon 3, four carbons in the longest chain.'),
T('Worked solution: is a number needed?',`~ Bac 2024, B1 b)
Why does propanone need no number?
1. The C=O of a ketone must be between two carbons.
2. In a chain of 3 carbons only carbon 2 fits.
3. There is only one possibility, so no number is needed.
An aldehyde also needs none: –CHO is always carbon 1.`),
T('Ethers and esters',`- **Ether**: the shorter chain becomes “alkoxy”. CH_3–O–CH_2CH_3 is methoxyethane.
- **Ester**: first the chain from the alcohol (-yl), then the acid (-oate). CH_3COOCH_2CH_3 is ethyl ethanoate.`),
Q('d','Which ester forms from methanol and propanoic acid?',['Methyl propanoate','Propyl methanoate','Methyl propanoic acid','Propyl methanol'],'Alcohol part first (methyl), then the acid part (propanoate).')]),

lesson('o-phys','Boiling points and solubility',[
T('Order of the families',`For the same number of carbons:
**alkane < aldehyde, ketone < alcohol < carboxylic acid**`,'bpchart'),
T('Reason: the forces',`| Family | Strongest force |
| alkane | London only |
| aldehyde, ketone | dipole–dipole (polar C=O, no O–H) |
| alcohol | hydrogen bonds |
| carboxylic acid | stronger hydrogen bonds, in pairs |
> Dimer :: Two acid molecules held together by two hydrogen bonds.`,'dimer'),
Q('a','Why does ethanal (21 °C) boil lower than ethanol (78 °C)?',['Ethanal molecules cannot hydrogen bond to each other','Ethanal is non-polar','Ethanal has weaker covalent bonds','Ethanal has no London forces'],'There is no O–H in ethanal: its H atoms are all on carbon.'),
T('Chain length and branching',`- Longer chain: more electrons, stronger London forces, higher boiling point.
- More branching: smaller contact surface, and the –OH is harder to reach. Lower boiling point.
| Alcohol | Boiling point |
| butan-1-ol (1°) | 118 °C |
| butan-2-ol (2°) | 100 °C |
| 2-methylpropan-2-ol (3°) | 82 °C |`),
T('Worked solution: order by boiling point',`~ Bac 2023, B1 f)
Order propanone, propan-1-ol and propane-1,2-diol by increasing boiling point.
1. Order: **propanone < propan-1-ol < propane-1,2-diol** (1)
2. Propan-1-ol and propane-1,2-diol form hydrogen bonds. (1)
3. The diol has two –OH groups, so it forms more of them. (1)
4. Propanone has no O–H: only dipole–dipole forces, which are weaker. (1)`),
W('c','Explain why ethanoic acid boils higher than ethanol.',['Both form hydrogen bonds between their molecules.','In ethanoic acid they are stronger: the O–H is more polar because of the C=O, and the molecules pair up as dimers.','More energy is needed to separate the molecules.']),
Q('d','Propane-1,2,3-triol (glycerol) is very viscous. Why?',['Three OH groups give many hydrogen bonds between molecules','It has a very long chain','It is ionic','Its molecules are non-polar'],'The molecules hold on to each other and cannot slide past easily.'),
T('Solubility in water',`- The –OH group is **hydrophilic**: it forms hydrogen bonds with water.
- The carbon chain is **hydrophobic**: it does not.
- Alcohols with 1 to 3 carbons mix with water in any proportion.
- Longer chain: less soluble.
- Small aldehydes and ketones dissolve: their O accepts hydrogen bonds from water.`),
Q('b','Which is most soluble in water?',['Ethanol','Octan-1-ol','Hexane','Pentan-1-ol'],'Short chain and an OH group. Octan-1-ol has a long hydrophobic chain, so it is almost insoluble.'),
T('Worked solution: compare solubility',`~ Bac 2023, B1 e)
Which is less soluble in water, butanal or decanal?
1. Both have one polar C=O group.
2. Decanal has a longer hydrophobic chain (10 carbons against 4).
3. So **decanal** is less soluble in water, a polar solvent.`),
T('Worked solution: a good solvent',`~ Bac 2024, B1 a)
Why does propan-1-ol dissolve both polar and non-polar substances?
1. It has a polar part (–OH) and a non-polar part (the C_3 chain).
2. The –OH attracts polar substances. The chain attracts non-polar substances.`)]),

lesson('o-acidbase','Alcohols as acids and bases',[
T('Three places that react',`- **O–H breaks**: the alcohol acts as an acid.
- **Lone pair on O takes H^+**: it acts as a base.
- **C–O breaks**: –OH is replaced or removed.`,'sites'),
T('As an acid',`= CH_3CH_2OH <=> CH_3CH_2O^- + H^+
> Alkoxide ion :: R–O^-, the conjugate base of an alcohol. CH_3CH_2O^- is ethoxide.
The ethyl group pushes electrons (+I) towards the negative O. This makes ethoxide less stable, so ethanol is a **weaker acid than water**.`),
T('Reaction with sodium',`= 2Na + 2CH_3CH_2OH -> 2CH_3CH_2ONa + H_2
You see slow bubbles of H_2, slower than with water.
With NaOH there is no reaction, because ethoxide is a stronger base than OH^-.`),
Q('a','A solution of sodium ethoxide in water is',['strongly basic','neutral','acidic','a buffer'],'Ethoxide takes H^+ from water: CH_3CH_2O^- + H_2O -> CH_3CH_2OH + OH^-.'),
T('Rule for acid strength',`**The more stable the anion, the stronger the acid.**
| In the anion | Stability | Acid |
| +I group (alkyl) | lower | weaker |
| −I group (Cl, F) | higher | stronger |
| charge spread over several atoms | much higher | much stronger |
= carboxylic acid > water > alcohol
! Explaining with the acid molecule only. Write about the **anion**.`),
Q('b','Which is the strongest acid?',['CH_3COOH','H_2O','CH_3CH_2OH','(CH_3)_3COH'],'The ethanoate ion spreads its charge over two oxygen atoms.'),
T('As a base: protonation',`> Protonation :: A lone pair on O forms a bond with H^+.
= R–OH + H^+ <=> R–OH_2^+
It needs a strong acid. It is the first step of the reactions with HBr and with H_2SO_4.`),
T('Why protonation is needed',`> Leaving group :: The group that leaves and takes the electron pair of the bond with it. A good leaving group is stable on its own.
- OH^- is a strong base, so it is a **poor** leaving group.
- H_2O is a stable molecule, so it is a **good** leaving group.
Protonation changes –OH into –OH_2^+, which leaves as H_2O.`),
Q('c','Why does an alcohol need an acid before its OH can be replaced?',['OH^- is a poor leaving group, but water is a good one','The acid makes it dissolve','The acid is the nucleophile','The acid removes the carbon'],'After protonation the group leaves as a neutral water molecule.')]),

lesson('o-optical','Optical isomers',[
T('Chiral carbon',`> Chiral (asymmetric) carbon :: A carbon atom bonded to **four different groups**.
> Enantiomers :: Two molecules that are mirror images and cannot be superimposed.
Same atoms, same bonds, different arrangement in space.`,'mirror'),
T('Find a chiral carbon',`1. Look only at carbons with four single bonds.
2. List the four groups. Compare each **whole** group, not only its first atom.
3. All four different: chiral.
CH_2 and CH_3 carbons are never chiral. A carbon of a C=C or C=O is never chiral.`),
T('Worked solution: mark the chiral carbons',`~ Bac 2021, B1 a)
Which carbons of OHC–CH(OH)–CH(OH)–CH_2OH are chiral?
1. Carbon 1 (CHO) has a C=O: not chiral.
2. Carbon 2: H, OH, CHO and CH(OH)CH_2OH: **chiral**
3. Carbon 3: H, OH, CH_2OH and CH(OH)CHO: **chiral**
4. Carbon 4 has two H: not chiral.`),
Q('a','Which alcohol has a chiral carbon?',['Butan-2-ol','Propan-2-ol','Butan-1-ol','2-Methylpropan-2-ol'],'Carbon 2 of butan-2-ol carries H, OH, CH_3 and C_2H_5. In propan-2-ol two of the groups are the same (CH_3).'),
T('Effect on light',`> Plane-polarised light :: Light that vibrates in one direction only.
- One enantiomer rotates it clockwise (+), the other by the same angle anticlockwise (−).
- All their other physical properties are the same.
> Racemic mixture :: 50 % of each enantiomer. The two rotations cancel, so it does not rotate the light.`),
T('Draw enantiomers',`~ Bac 2026, B1 a)
1. Put the chiral carbon in the centre.
2. Draw two bonds in the plane, one wedge (towards you) and one dashed bond (away from you).
3. Add the four groups.
4. Draw the mirror image: swap left and right. The wedge stays a wedge, the dashed bond stays dashed.`),
T('What a reaction gives',`- **Attack on a flat carbon** (C^+ or C=O): both sides are equally likely, so a **racemic mixture** forms.
- **S_N2**: attack only from the side opposite to the leaving group, so **one** enantiomer forms, inverted.`,'faces'),
Q('b','A compound with one chiral carbon does not rotate plane-polarised light. Why?',['It is a racemic mixture','It has no enantiomers','It is ionic','It contains only one enantiomer'],'Equal amounts of the two enantiomers rotate the light by equal angles in opposite directions. The total rotation is zero.'),
W('c','Explain why propan-2-ol has no optical isomers.',['Carbon 2 carries two identical CH_3 groups.','No carbon atom has four different groups, so there is no chiral centre.'])]),

lesson('o-sn1','Substitution: S_N1',[
T('Replace –OH by a halogen',`= R–OH + HBr -> R–Br + H_2O
> Nucleophile :: A negative ion or neutral molecule that donates an electron pair to form a covalent bond. Examples: Br^-, OH^-, CN^-, H_2O.
> Electrophile :: A positive ion or neutral molecule that accepts an electron pair. Examples: H^+, C^+, a δ+ carbon.`),
Q('a','Which one is a nucleophile?',['Br^-','H^+','A carbocation','Na^+'],'Br^- has lone pairs to give. The others have none and are positive.'),
T('Curly arrows',`A curly arrow shows an **electron pair** moving.
- It starts at a lone pair or a bond.
- It ends at an atom, or where the new bond forms.
! Starting the arrow at H^+. H^+ has no electrons.`),
T('S_N1 in one line',`> S_N1 :: The leaving group leaves **first**. The nucleophile attacks **after**. One species is in the slow step, so the reaction is first order.
The next screens show 2-methylpropan-2-ol with HBr.`),
T('Step 1: protonation (fast)',`A lone pair on O takes H^+ from HBr.`,'sn1a'),
T('Step 2: water leaves (slow)',`The C–O bond breaks. A **carbocation** forms.
> Carbocation :: An ion with a positive carbon that has three bonds. It is flat: sp^2, 120°.
This is the rate-determining step.`,'sn1b'),
T('Step 3: Br^- attacks (fast)',`Br^- donates a lone pair to C^+. The carbocation is flat, so attack is possible from both sides.`,'sn1c'),
Q('b','Which step decides the rate in S_N1?',['Water leaving to form the carbocation','Protonation of the OH','Br^- attacking the carbocation','All of them equally'],'It is the slowest step. The concentration of Br^- does not matter.'),
T('Which alcohols react by S_N1?',`**Tertiary alcohols**, for two reasons:
1. Three alkyl groups (+I) push electrons towards C^+. The charge is spread, so the carbocation is stable.
2. Three groups block the back of the carbon, so S_N2 is not possible.
= stability of carbocations: 3° > 2° > 1°`),
T('Result at a chiral carbon',`Both faces of the flat carbocation are attacked equally. The two enantiomers form 50 : 50, a **racemic mixture**.`),
T('Worked solution: explain 50 : 50',`~ Bac 2026, B1 a)
A chiral halogenoalkane reacts with OH^- by S_N1 only. Explain why two enantiomers form in equal amounts.
1. The halide leaves first and gives a **flat carbocation**. (1)
2. OH^- attacks from either side of the plane with **equal probability**. (1)`),
W('c','2-Methylpropan-2-ol reacts with HBr by S_N1. Explain why it takes this mechanism.',['It is a tertiary alcohol, so losing water gives a tertiary carbocation.','The three alkyl groups (+I) stabilise this carbocation.'])]),

lesson('o-sn2','Substitution: S_N2',[
T('S_N2 in one line',`> S_N2 :: The nucleophile attacks and the leaving group leaves **at the same time**. Two species are in the slow step, so the reaction is second order.
After protonation, Br^- attacks the δ+ carbon while water leaves.`,'sn2a'),
T('Transition state',`> Transition state :: The arrangement with the highest energy. One bond is partly formed, the other partly broken.
Draw it in square brackets with dashed bonds and ‡.
! Drawing a carbocation. S_N2 has none.`,'sn2b'),
T('Inversion',`Br^- attacks from the side **opposite** to the leaving group, because the leaving group blocks the other side.
The three other groups then point the other way. This is called **inversion**.`,'sn2c'),
Q('a','A single enantiomer reacts by S_N2 at its chiral centre. What do you get?',['One product, with inverted configuration','A racemic mixture','No reaction','The same configuration'],'The attack always comes from the back, so only one enantiomer forms.'),
T('Which alcohols react by S_N2?',`**Primary alcohols**, for two reasons:
1. A primary carbocation is too unstable to form.
2. There is little steric hindrance, so the nucleophile can reach the carbon.
A **secondary** alcohol can react by both mechanisms.`),
Q('b','Which mechanism does butan-1-ol follow with HBr?',['S_N2','S_N1','E1','No reaction'],'It is primary: no stable carbocation, and little steric hindrance for an attack from the back.'),
T('Compare',`| | S_N1 | S_N2 |
| Alcohol | 3° | 1° |
| Steps after protonation | 2 | 1 |
| Between start and product | carbocation | transition state |
| Order | first | second |
| Chiral centre | racemic mixture | inversion |`),
Q('c','Doubling the concentration of the nucleophile doubles the rate. Which mechanism?',['S_N2','S_N1','Neither','Both'],'The nucleophile is in the rate-determining step, so it must be S_N2.'),
T('Which acid reacts fastest?',`= HI > HBr > HCl
HI is the strongest acid and I^- is the best nucleophile. HCl needs a ZnCl_2 catalyst.
**Lucas test**, HCl with ZnCl_2 at room temperature:
| Alcohol | Turns cloudy |
| 3° | at once |
| 2° | within about 5 minutes |
| 1° | no change |`),
Q('d','An alcohol goes cloudy at once in the Lucas test. It is',['tertiary','secondary','primary','methanol'],'It forms the most stable carbocation, so it reacts fastest.'),
T('Worked solution: which mechanism?',`~ Bac 2026, B1 a)
One enantiomer of a secondary halide gives the two enantiomers of the product in the ratio 70 : 30. Which mechanism?
1. S_N2 only would give one enantiomer: 100 : 0
2. S_N1 only would give equal amounts: 50 : 50
3. 70 : 30 is between the two, so **both** S_N1 and S_N2 take place.`)]),

lesson('o-halo','Halogenoalkanes with OH^-',[
T('The reverse substitution',`> Halogenoalkane :: An alkane with a halogen atom in place of an H.
OH^- replaces the halogen and an alcohol forms:
= R–Br + OH^- -> R–OH + Br^-
No protonation is needed: Br^- is already a good leaving group.`),
T('Why OH^- is the nucleophile',`1. OH^- has lone pairs and a negative charge.
2. Br is more electronegative than C, so the C–Br carbon is δ+.
3. OH^- donates an electron pair to this carbon and a C–O bond forms.`),
T('Worked solution: equation and mechanism',`~ Bac 2024, B1 a)
1-Bromopropane reacts with NaOH(aq).
1. Equation:
= CH_3CH_2CH_2Br + OH^- -> CH_3CH_2CH_2OH + Br^-
2. The C–Br carbon is **primary**. A primary carbocation is too unstable, so it is **S_N2**.
3. Arrow 1: from a lone pair on O of OH^- to the carbon.
4. Arrow 2: from the C–Br bond to Br.
5. Transition state in square brackets, charge −: HO and Br on dashed bonds, on opposite sides.`,'sn2oh'),
Q('a','Where does the first curly arrow start when OH^- attacks bromoethane?',['At a lone pair on the O of OH^-','At the H of OH^-','At the C bonded to Br','At the Br'],'A curly arrow starts at the electrons. The lone pair on O forms the new bond to C.'),
T('Worked solution: primary or secondary',`~ Bac 2024, B1 a)
Why can 2-bromopropane also react by S_N1, but 1-bromopropane not?
1. 2-Bromopropane is secondary. Two alkyl groups (+I) stabilise its carbocation.
2. 1-Bromopropane would need a primary carbocation, which is too unstable.`),
Q('b','Which halogenoalkane reacts with OH^- mainly by S_N1?',['2-Bromo-2-methylpropane','1-Bromobutane','Bromoethane','Bromomethane'],'It is tertiary: its carbocation is stable, and three groups block the back of the carbon.'),
W('c','1-Bromobutane reacts with OH^-. Name the mechanism and justify your choice.',['S_N2 (nucleophilic substitution).','The carbon with the Br is primary, and a primary carbocation is too unstable for S_N1.','The slow step is a collision of two species: OH^- bonds while Br^- leaves.'])]),

lesson('o-dehyd','Ethers and alkenes',[
T('Dehydration of ethanol',`> Dehydration :: A reaction in which water is removed.
The acid is **concentrated H_2SO_4**. The temperature decides the product.
! Writing only “H_2SO_4”. Give “concentrated”, the temperature and what is in excess.`,'temps'),
T('At 140 °C: an ether',`= 2CH_3CH_2OH -> CH_3CH_2OCH_2CH_3 + H_2O
> Intermolecular :: Between two molecules.
Ethanol is in excess. The O of one molecule attacks the δ+ carbon of a protonated one. It is a substitution.`),
Q('b','What are the conditions for making ethoxyethane from ethanol?',['Conc. H_2SO_4, about 140 °C, ethanol in excess','Conc. H_2SO_4, 170 °C, acid in excess','Acidified K_2Cr_2O_7, reflux','NaOH, room temperature'],'With plenty of ethanol, a second molecule is there to act as the nucleophile.'),
T('At 170 °C: an alkene',`= CH_3CH_2OH -> CH_2=CH_2 + H_2O
> Intramolecular :: Within one molecule.
The acid is in excess. It is an elimination. Hot Al_2O_3 also works.`),
Q('a','What does ethanol give with excess concentrated H_2SO_4 at 170 °C?',['Ethene','Ethoxyethane','Ethanal','Ethanoic acid'],'High temperature and excess acid: elimination.'),
T('Mechanism E2',`1. **Protonation**: a lone pair on O takes H^+, giving –OH_2^+.
2. **Elimination, in one step**: a base takes an H from the carbon next to the C–O carbon, the C=C forms and water leaves.
H^+ is given back at the end, so the acid is a catalyst.`,'e2'),
Q('c','Which H is removed when ethanol becomes ethene?',['One on the carbon next to the C–OH carbon','The one on the oxygen','One on the C–OH carbon','Any of them'],'The C=C forms between the β-carbon, which loses H, and the carbon that loses water.'),
T('E1 or E2?',`| | E1 | E2 |
| Alcohol | 3° | 1° |
| Order of events | water leaves first, then H^+ | both at the same time |
| Carbocation | yes | no |`),
T('Worked solution: why E2 and not E1?',`~ Bac 2023, B1 f)
Explain why propan-1-ol is dehydrated by E2.
1. E1 needs a carbocation. Propan-1-ol would give a **primary** one, which is very unstable. (1)
2. In E2 the H is lost, the C=C forms and water leaves **in one step**, so no carbocation forms. (1)`),
T('Test for an alkene',`Shake with bromine water: **orange to colourless**. Br_2 adds to the C=C.`),
T('Worked solution: equation',`~ Bac 2026, B1 b)
Write the dehydration of butan-1-ol above 170 °C.
1. Remove OH from carbon 1 and H from carbon 2.
2. Put a C=C between them.
= CH_3CH_2CH_2CH_2OH -> CH_3CH_2CH=CH_2 + H_2O
The product is but-1-ene.`),
W('d','Give the reagent, conditions and equation for making propene from propan-1-ol.',['Concentrated H_2SO_4 in excess','170 °C','CH_3CH_2CH_2OH -> CH_3CH=CH_2 + H_2O'])]),

lesson('o-oxid','Oxidising alcohols',[
T('Products by class',`> Oxidation :: Loss of electrons. Here the C–OH carbon loses H or gains a bond to O.
Each step removes one H from the C–OH carbon.
- 1°: aldehyde, then carboxylic acid
- 2°: ketone, then no further reaction
- 3°: no reaction, because there is no H on that carbon`,'oxmap'),
Q('a','What does propan-2-ol give with acidified dichromate?',['Propanone','Propanal','Propanoic acid','Nothing'],'A secondary alcohol gives a ketone, and there it stops.'),
T('Oxidising agents',`Both must be **acidified**.
| Reagent | Colour change |
| K_2Cr_2O_7 | orange to green |
| KMnO_4 | purple to colourless |
Give the colour before **and** after.`,'colours'),
Q('b','2-Methylpropan-2-ol is warmed with acidified dichromate. What do you see?',['It stays orange','Orange turns green','Purple turns colourless','A silver mirror'],'It is tertiary: no H on the C–OH carbon, so no reaction.'),
T('Aldehyde or carboxylic acid?',`| Product | Oxidising agent | Method |
| aldehyde | limited | **distil** it off as it forms |
| carboxylic acid | excess | heat under **reflux** |
> Reflux :: Heating with a vertical condenser, so that vapour condenses and returns to the flask.
> Distillation :: The product with the lowest boiling point is boiled off and collected.`),
Q('c','How do you make ethanal and not ethanoic acid from ethanol?',['Distil it off as it forms','Heat under reflux with excess oxidant','Use concentrated H_2SO_4 at 170 °C','Add NaOH'],'Once it has left the flask it cannot be oxidised further.'),
T('Worked solution: identify the products',`~ Bac 2026, B1 b)
Butan-1-ol and pentan-2-ol react with a **limited** amount of acidified dichromate. Name the products.
1. Butan-1-ol is primary. Limited oxidising agent: it stops at the aldehyde, **butanal**.
2. Pentan-2-ol is secondary: it gives the ketone **pentan-2-one**.`),
T('Write a half-equation (in acid)',`1. Write the alcohol and its product.
2. Balance O with H_2O.
3. Balance H with H^+.
4. Balance the charge with e^-.
= CH_3CH_2OH -> CH_3CHO + 2H^+ + 2e^-
In an oxidation the electrons are on the right.`),
T('Combine two half-equations',`1. CH_3CH_2OH -> CH_3CHO + 2H^+ + 2e^-
2. Cr_2O_7^{2-} + 14H^+ + 6e^- -> 2Cr^{3+} + 7H_2O
3. Multiply the first by 3, so both have 6e^-.
4. Add them. Cancel 6e^- and 6H^+.
= 3CH_3CH_2OH + Cr_2O_7^{2-} + 8H^+ -> 3CH_3CHO + 2Cr^{3+} + 7H_2O
Check the charge: 6+ on both sides.`),
T('Oxidation number of an ion',`O is −2 and H is +1. The sum equals the charge of the ion.
Cr in Cr_2O_7^{2-}:
1. 2x + 7(−2) = −2
2. 2x = 12
3. x = **+6**`),
N('d','What is the oxidation number of Mn in MnO_4^-?',7,0,'','x + 4(−2) = −1, so x = +7.'),
W('e','Write the half-equation for ethanol being oxidised to ethanoic acid.',['CH_3CH_2OH + H_2O -> CH_3COOH (add water to balance the O)','+ 4H^+ + 4e^- on the right'])]),

lesson('o-carbonyl','Aldehydes and ketones',[
T('The C=O group',`- **Aldehyde**: at least one H on the C=O carbon.
- **Ketone**: two carbons on the C=O carbon.
O attracts the electrons more strongly, so C is δ+ and O is δ−. The group is flat (sp^2). A nucleophile attacks the δ+ carbon.`),
T('Tests',`An aldehyde is oxidised easily. A ketone is not, because it has no H on the C=O carbon.
| Test, warm | Aldehyde | Ketone |
| Fehling | blue to brick-red solid | stays blue |
| Tollens | silver mirror | no change |
| acidified dichromate | orange to green | stays orange |
| 2,4-DNPH | yellow-orange solid | yellow-orange solid |
! Using 2,4-DNPH to tell them apart. It only shows a C=O.`),
Q('a','A liquid gives an orange precipitate with 2,4-DNPH and no silver mirror with Tollens\u2019 reagent. It is',['a ketone','an aldehyde','an alcohol','a carboxylic acid'],'It has a C=O, but it is not oxidised: a ketone.'),
Q('b','What is the brick-red precipitate in Fehling\u2019s test?',['Cu_2O','Cu','CuO','Ag'],'Cu^{2+} is reduced to Cu^+ in Cu_2O while the aldehyde is oxidised.'),
T('Worked solution: explain a test',`~ Bac 2025, B1 c)
Pentanal gives a silver mirror with Tollens’ reagent. Pentan-2-one does not. Explain.
1. Pentanal has an aldehyde group. Ag^+ oxidises it to a carboxylate ion, and Ag^+ becomes solid silver.
2. Pentan-2-one is a ketone: no H on the C=O carbon, so this mild oxidising agent cannot oxidise it.`),
T('Nucleophilic addition of HCN',`= CH_3CHO + HCN -> CH_3CH(OH)CN
> Nucleophilic :: CN^- donates an electron pair to the δ+ carbon.
> Addition :: H and CN are added to C=O. Nothing leaves.
The carbon chain becomes one carbon longer.`),
T('Step 1',`The lone pair on the **C of CN^-** attacks the δ+ carbon. The π electrons of C=O move onto O.`,'hcna'),
T('Step 2',`O^- takes H^+ from HCN. CN^- forms again. Product: 2-hydroxypropanenitrile.`,'hcnb'),
T('Worked solution: a ketone with HCN',`~ Bac 2025, B1 b)
Describe the mechanism for propanone.
1. Arrow from the lone pair on C of CN^- to the C=O carbon.
2. Arrow from the C=O bond to O. This gives (CH_3)_2C(O^-)CN.
3. Arrow from a lone pair on O^- to H of HCN, and arrow from the H–C bond to C.
4. Product: **(CH_3)_2C(OH)CN**. It has two identical CH_3 groups, so it is not chiral.`),
Q('c','Ethanal + HCN gives a racemic mixture. Why?',['CN^- attacks the flat C=O equally from both sides','The product has no chiral centre','HCN is a weak acid','Ethanal is already a racemic mixture'],'The new carbon has four different groups (H, CH_3, OH, CN), and both mirror images form 50 : 50.'),
W('d','Describe a test that tells propanal from propanone, with the result for each.',['Warm with Tollens\u2019 reagent (or Fehling\u2019s solution).','Propanal: silver mirror (or brick-red precipitate).','Propanone: no change.'])]),

lesson('o-redox','Fehling and Tollens equations',[
T('Oxidation number of one carbon',`Add up its bonds:
| Bond | Count |
| to H | −1 |
| to O or a halogen | +1 |
| double bond to O | +2 |
| to C | 0 |`),
T('Worked solution: from aldehyde to acid',`~ Bac 2022, B1 a)
Find the oxidation number of the functional carbon in R–CH_2OH, R–CHO and R–COOH.
1. –CH_2OH: 2(−1) + 1 = **−I**
2. –CHO: −1 + 2 = **+I**
3. –COOH: 2 + 1 = **+III**
It rises by 2 in each step, so **2 electrons** are lost per molecule in each step.`),
N('a','What is the oxidation number of the C=O carbon in propanone?',2,0,'','Two bonds to C count 0. The double bond to O counts +2. Total: +2, written +II.'),
T('Half-equation in alkali: the method',`Fehling and Tollens work in alkaline solution. Use OH^- and H_2O, not H^+. The acid appears as its ion R–COO^-.
1. Write R–CHO -> R–COO^- + 2e^-
2. Balance the charge with OH^-: 3 negative on the right, so 3OH^- on the left.
3. Balance H and O with H_2O.
= R–CHO + 3OH^- -> R–COO^- + 2H_2O + 2e^-`),
T('Worked solution: Fehling, full equation',`~ Bac 2026, B1 b)
Ethanal with Cu^{2+} in alkali.
1. CH_3CHO + 3OH^- -> CH_3COO^- + 2H_2O + 2e^-
2. 2Cu^{2+} + 2OH^- + 2e^- -> Cu_2O + H_2O
3. Both have 2e^-, so add them.
= CH_3CHO + 2Cu^{2+} + 5OH^- -> CH_3COO^- + Cu_2O + 3H_2O
Check the charge: 4 − 5 = −1 on the left, −1 on the right.
You see a **brick-red** solid, Cu_2O.
! Writing CH_3COOH or H^+ in alkaline solution.`),
Q('b','What forms when propanal reacts with Fehling\u2019s solution?',['CH_3CH_2COO^- and Cu_2O','CH_3CH_2COOH and Cu','CH_3CH_2CH_2OH and Cu_2O','CH_3COCH_3 and CuO'],'The aldehyde is oxidised. In alkali the acid is present as propanoate, and Cu^{2+} is reduced to Cu^+ in Cu_2O.'),
T('Worked solution: a dialdehyde with Ag^+',`~ Bac 2025, B1 c)
Ethanedial, OHC–CHO, reacts with Ag^+ in alkali. Write the equation.
1. Each CHO loses 2e^-. Two groups lose 4e^-.
2. OHC–CHO + 6OH^- -> ^-OOC–COO^- + 4H_2O + 4e^-
3. Ag^+ + e^- -> Ag, multiplied by 4
= OHC–CHO + 4Ag^+ + 6OH^- -> ^-OOC–COO^- + 4Ag + 4H_2O
Check the charge: 4 − 6 = −2 on the left, −2 on the right.`),
W('c','Write the half-equation for the oxidation of butanal in alkaline solution.',['C_3H_7CHO + 3OH^- -> C_3H_7COO^- + 2H_2O + 2e^-: correct formulae','Correct numbers: 3 OH^-, 2 H_2O, 2 e^-'])]),

lesson('o-acids','Carboxylic acids and esters',[
T('Why carboxylic acids are acids',`= RCOOH + H_2O <=> RCOO^- + H_3O^+
> Carboxylate ion :: RCOO^-. Its negative charge is shared equally by two O atoms.
The charge is spread out, so the ion is stable. In an alkoxide the charge stays on one O. So carboxylic acids are stronger acids than alcohols.
They give CO_2 with carbonates. Alcohols do not.`,'carboxylate'),
T('Groups that change the strength',`- Alkyl group (+I): pushes electrons towards COO^-. The ion is less stable: **weaker** acid.
- Halogen (−I): pulls electrons away. The charge is spread: **stronger** acid.
The −I effect is larger with a more electronegative atom, with more of them, and closer to the COOH.`,'acidbars'),
Q('a','Why is chloroethanoic acid stronger than ethanoic acid?',['Cl pulls electrons away and stabilises the anion','Cl pushes electrons onto the anion','It has more H atoms','Its molar mass is bigger'],'Always argue through the anion: a more stable anion means a stronger acid.'),
T('How to write the explanation',`1. Name the effect: +I or −I.
2. Say what it does to the charge on COO^-.
3. Say whether the ion is more or less stable.
4. Conclude: K_a larger or smaller, acid stronger or weaker.`),
T('Worked solution: compare two acids',`~ Bac 2025, B1 a)
Why is hydroxyethanoic acid, HOCH_2COOH (3.83), stronger than ethanoic acid (4.74)?
1. The O of the –OH group is electronegative: it has a **−I effect**. (1)
2. It **pulls electrons away** from the carboxyl group. (1)
3. This weakens the O–H bond of the –COOH, so H^+ leaves more easily. (1)`),
T('Worked solution: distance matters',`~ Bac 2021, A1 e)
Which is stronger: 2-chlorobutanoic or 4-chlorobutanoic acid?
1. Cl has a −I effect in both.
2. In 2-chlorobutanoic acid Cl is on the carbon next to COOH, so the effect is strong.
3. In 4-chlorobutanoic acid Cl is far away, so the effect is weak.
4. **2-Chlorobutanoic acid** is stronger.`),
W('d','Explain why methanoic acid is a stronger acid than ethanoic acid.',['In ethanoate the CH_3 group pushes electrons (+I) onto the carboxylate group. Methanoate has no such group.','So methanoate is more stable, the equilibrium lies further to the right and K_a is larger.']),
T('Lactic acid',`2-Hydroxypropanoic acid, CH_3CH(OH)COOH.
- Groups: hydroxyl and carboxyl
- Its middle carbon carries H, OH, CH_3 and COOH, so it is chiral.
- It forms more hydrogen bonds than propan-1-ol, so it boils higher.`),
T('Making an ester',`> Esterification :: Carboxylic acid + alcohol give ester + water. Slow, reversible, a condensation.
= CH_3COOH + CH_3CH_2OH <=> CH_3COOCH_2CH_3 + H_2O
Conditions: heat and concentrated H_2SO_4. The H_2SO_4 has two roles:
1. It is a **catalyst**.
2. It **absorbs water**, so the equilibrium shifts right.
! Forgetting the water or the <=> arrow.`),
Q('b','Which change raises the yield of an ester?',['Using an excess of the alcohol','Adding water','Using less acid and less alcohol','Adding the ester at the start'],'Extra reactant shifts the equilibrium to the right.'),
Q('c','What is the reverse of esterification called?',['Hydrolysis','Oxidation','Elimination','Neutralisation'],'Water splits the ester back into acid and alcohol.')]),

lesson('o-esters','Esters: structure, hydrolysis, polymers',[
T('Which part comes from where',`The acid loses –OH. The alcohol loses only H. So the single-bonded O of the ester comes from the **alcohol**.`,'ester'),
T('Worked solution: draw the ester',`~ Bac 2023, B1 g)
Write the equation for ethanoic acid with butan-2-ol.
1. The –OH of butan-2-ol is on carbon 2, so the ester O is bonded to carbon 2.
2. Remove H_2O: OH from the acid, H from the alcohol.
= CH_3COOH + CH_3CH(OH)CH_2CH_3 <=> CH_3COOCH(CH_3)CH_2CH_3 + H_2O
! Drawing a straight chain. The CH_3 branch stays on the carbon next to O.`),
T('Worked solution: name the ester',`~ Bac 2024, B1 d)
Name the ester from C_2H_5OH and C_3H_7COOH.
1. The alcohol gives the first word: ethanol, **ethyl**.
2. Count the carbons of the acid **with** the COOH: 3 + 1 = 4, butanoic acid, **butanoate**.
3. Name: **ethyl butanoate**`),
Q('a','Which ester forms from propan-1-ol and C_4H_9COOH?',['Propyl pentanoate','Propyl butanoate','Pentyl propanoate','Butyl propanoate'],'The alcohol gives propyl. C_4H_9COOH has 5 carbons with the COOH, so it is pentanoic acid.'),
T('Hydrolysis',`> Hydrolysis :: Water splits the ester into the acid and the alcohol. It is the reverse of esterification.
1. Break the bond between C=O and the single O.
2. Add –OH to the C=O: carboxylic acid.
3. Add –H to the O: alcohol.`),
T('Polyesters',`> Polymer :: A very long molecule made from many small molecules (**monomers**).
> Condensation polymerisation :: Monomers join and lose a small molecule, such as H_2O, at each new bond.
A **diacid** (two –COOH) and a **diol** (two –OH) can react at both ends, so the chain keeps growing.`,'pet'),
T('Worked solution: find the monomers',`~ Bac 2021, B1 c)
A polyester has the repeating unit –CO–CH_2–CH_2–CO–O–CH_2–CH_2–O–. Give the monomers.
1. Break each bond between C=O and O.
2. Add –OH to each C=O: HOOC–CH_2–CH_2–COOH, **butanedioic acid**
3. Add –H to each O: HO–CH_2–CH_2–OH, **ethane-1,2-diol**
Both single-bonded O atoms stay with the diol.`),
Q('b','Which pair can form a polyester?',['HOOC–CH_2–COOH and HO–CH_2CH_2–OH','CH_3COOH and CH_3OH','CH_3COOH and HO–CH_2CH_2–OH','HOOC–CH_2–COOH and CH_3OH'],'Both monomers need two reactive groups. Otherwise the chain stops after one or two bonds.'),
T('Worked solution: a good method',`~ Bac 2024, B1 d)
A student writes: “Add some acid to the alcohol, add sulfuric acid and heat.” Make it reproducible.
1. Give exact volumes of acid and alcohol, in a 1 : 1 mole ratio.
2. Give the volume of **concentrated** H_2SO_4.
3. Give the temperature of the water bath.
4. Give the heating time.`),
W('c','Give two ways to increase the yield of an ester. Explain each one.',['Use an excess of the acid or the alcohol: the equilibrium shifts right to use some of it up.','Remove the water or the ester as it forms: the equilibrium shifts right to replace it.'])])
]);
