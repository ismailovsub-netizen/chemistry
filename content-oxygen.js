unit('o','Compounds with oxygen','Alcohols, ethers, aldehydes, ketones, carboxylic acids and esters.',[

lesson('o-names','Families and names',[
T('The functional group names the family',`| Family | Group | Example |
| Alcohol | –OH | ethan**ol** |
| Ether | C–O–C | **methoxy**ethane |
| Aldehyde | –CHO | ethan**al** |
| Ketone | C–CO–C | propan**one** |
| Carboxylic acid | –COOH | ethan**oic acid** |
| Ester | –COO–C | ethyl ethan**oate** |
The part of the name in bold tells you the family.`),
Q('a','Which family does CH_3CH_2CHO belong to?',['Aldehyde','Ketone','Alcohol','Carboxylic acid'],'–CHO is a C=O at the end of the chain, with an H on it. This is propanal.'),
T('Primary, secondary, tertiary',`Look at the carbon that carries the OH. Count the **carbons** joined to it.
- One: **primary** (1°), such as propan-1-ol
- Two: **secondary** (2°), such as propan-2-ol
- Three: **tertiary** (3°), such as 2-methylpropan-2-ol
The class decides how the alcohol reacts, so check it first in every question.`),
Q('b','What class of alcohol is butan-2-ol, CH_3CH_2CH(OH)CH_3?',['Secondary','Primary','Tertiary','It has no class'],'The C–OH carbon is joined to two other carbons.'),
T('Naming in four steps',`1. Find the longest chain that contains the C–OH carbon.
2. Number it from the end nearest the OH.
3. Name the branches, with numbers.
4. End with the position of the group: pentan-2-ol.
! Writing “propanol”. It could be propan-1-ol or propan-2-ol, so the number is needed.`),
T('Worked example',`Name CH_3CH(CH_3)CH(OH)CH_3.
1. Longest chain with the C–OH carbon: 4 carbons, so butan-
2. Number from the right, nearest the OH: OH on carbon 2
3. A CH_3 branch on carbon 3
The name is **3-methylbutan-2-ol**.`),
Q('c','What is the name of (CH_3)_2CHCH_2CH_2OH?',['3-methylbutan-1-ol','2-methylbutan-4-ol','pentan-1-ol','3-methylbutan-2-ol'],'Number from the OH end: OH on carbon 1, CH_3 on carbon 3, four carbons in the longest chain.'),
T('Ethers and esters',`- **Ether**: the smaller group becomes “alkoxy”. CH_3–O–CH_2CH_3 is methoxyethane.
- **Ester**: first the group from the alcohol, then the acid part with -oate. CH_3COOCH_2CH_3 is ethyl ethanoate.`),
Q('d','Which ester forms from methanol and propanoic acid?',['Methyl propanoate','Propyl methanoate','Methyl propanoic acid','Propyl methanol'],'Alcohol part first (methyl), then the acid part (propanoate).')]),

lesson('o-phys','Boiling points and solubility',[
T('Which family boils highest?',`At the same chain length:
**alkane < aldehyde and ketone < alcohol < carboxylic acid**`,'bpchart'),
T('Because of the forces',`- **Alkanes**: only London forces.
- **Aldehydes, ketones**: also dipole–dipole forces, from the polar C=O. They have no O–H, so no hydrogen bonds between their own molecules.
- **Alcohols**: hydrogen bonds between O–H groups.
- **Carboxylic acids**: stronger hydrogen bonds, and two molecules hold together as a **dimer**.
! Naming the force in one substance only. Name the forces in **both**, then compare them.`),
Q('a','Why does ethanal (21 °C) boil lower than ethanol (78 °C)?',['Ethanal molecules cannot hydrogen bond to each other','Ethanal is non-polar','Ethanal has weaker covalent bonds','Ethanal has no London forces'],'There is no O–H in ethanal: its H atoms are all on carbon.'),
T('Down one family',`A longer chain has more electrons, so stronger London forces and a higher boiling point.
Branching makes a molecule more compact: less contact, weaker forces.
butan-1-ol 118 °C, butan-2-ol 100 °C, 2-methylpropan-2-ol 82 °C.`),
T('Solubility in water',`The OH end likes water (**hydrophilic**), the carbon chain does not (**hydrophobic**).
- Up to 3 carbons, alcohols mix with water completely.
- The longer the chain, the less soluble.
- Small aldehydes and ketones dissolve too: their O accepts hydrogen bonds from water.`),
Q('b','Which is most soluble in water?',['Ethanol','Octan-1-ol','Hexane','Pentan-1-ol'],'Short chain and an OH group. In octan-1-ol the long hydrophobic chain wins.'),
W('c','Explain why ethanoic acid boils higher than ethanol.',['Both form hydrogen bonds between their molecules.','In ethanoic acid they are stronger: the O–H is more polar because of the C=O, and the molecules pair up as dimers.','More energy is needed to separate the molecules.']),
Q('d','Propane-1,2,3-triol (glycerol) is very viscous. Why?',['Three OH groups give many hydrogen bonds between molecules','It has a very long chain','It is ionic','Its molecules are non-polar'],'The molecules hold on to each other and cannot slide past easily.')]),

lesson('o-acidbase','Alcohols as acids and bases',[
T('A very weak acid',`An alcohol can lose the H of its O–H, but only just.
= CH_3CH_2OH <=> CH_3CH_2O^- + H^+
The ethyl group pushes electrons (+I) onto the oxygen. That makes the **ethoxide ion** less stable, so ethanol is a **weaker acid than water**.`),
T('With sodium',`= 2Na + 2CH_3CH_2OH -> 2CH_3CH_2O^-Na^+ + H_2
Sodium sinks and fizzes gently, much slower than in water. The product is sodium ethoxide.
With NaOH there is no reaction: ethoxide is a stronger base than OH^-.`),
Q('a','A solution of sodium ethoxide in water is',['strongly basic','neutral','acidic','a buffer'],'Ethoxide takes H^+ from water: CH_3CH_2O^- + H_2O -> CH_3CH_2OH + OH^-.'),
T('One rule for acid strength',`**The more stable the anion, the stronger the acid.**
- +I groups (alkyl) push electrons onto the anion: less stable, weaker acid.
- −I groups (Cl, F) pull electrons away: more stable, stronger acid.
- Charge spread over several atoms: much more stable, much stronger acid.
= carboxylic acid ≫ water > alcohol
! Explaining with the acid molecule. The marks are for how stable the **anion** is.`),
Q('b','Which is the strongest acid?',['CH_3COOH','H_2O','CH_3CH_2OH','(CH_3)_3COH'],'The ethanoate ion spreads its charge over two oxygen atoms.'),
T('And a very weak base',`The oxygen has lone pairs, so a **strong acid** can protonate it:
= R–OH + H^+ -> R–OH_2^+
This is step 1 of nearly every reaction of alcohols. It turns the bad leaving group OH^- into a good one, H_2O.`),
Q('c','Why does an alcohol need an acid before its OH can be replaced?',['OH^- is a poor leaving group, but water is a good one','The acid makes it dissolve','The acid is the nucleophile','The acid removes the carbon'],'After protonation the group leaves as a neutral water molecule.')]),

lesson('o-sn1','Substitution: S_N1',[
T('Swapping OH for a halogen',`= R–OH + HBr -> R–Br + H_2O
Two kinds of particle meet:
- A **nucleophile** gives an electron pair to form a bond: Br^-, OH^-, CN^-, H_2O.
- An **electrophile** accepts an electron pair: H^+, a carbocation, a δ+ carbon.`),
Q('a','Which one is a nucleophile?',['Br^-','H^+','A carbocation','Na^+'],'Br^- has lone pairs to give. The others have none and are positive.'),
T('Curly arrows',`A curly arrow shows an **electron pair** moving. It starts at a lone pair or a bond, and ends at an atom or where the new bond forms.
! Drawing the arrow from H^+ to the oxygen. H^+ has no electrons to give. Start at the lone pair.`),
T('Step 1: protonation (fast)',`The oxygen's lone pair takes H^+ from HBr.`,'sn1a'),
T('Step 2: water leaves (slow)',`The C–O bond breaks and leaves a flat **carbocation**: sp^2, 120°.
This is the rate-determining step. Only one species is in it, so the reaction is **first order**. That is the 1 in S_N1.`,'sn1b'),
T('Step 3: the nucleophile attacks (fast)',`The carbocation is flat, so Br^- can attack from **either face**.`,'sn1c'),
Q('b','Which step decides the rate in S_N1?',['Water leaving to form the carbocation','Protonation of the OH','Br^- attacking the carbocation','All of them equally'],'It is the slowest step. The concentration of Br^- does not matter.'),
T('Who takes this path?',`**Tertiary alcohols.** Three +I groups stabilise the carbocation, and they crowd the carbon so that nothing can attack from behind.
= stability: 3° > 2° > 1°`),
T('Mirror images',`A carbon with four different groups is a **chiral centre**. The molecule and its mirror image are **enantiomers**. They rotate plane-polarised light in opposite directions.
In S_N1 both faces are attacked equally, so you get a 50 : 50 mix, a **racemic mixture**. It shows no rotation, because the two effects cancel.`),
W('c','2-Methylpropan-2-ol reacts with HBr by S_N1. Explain why it takes this mechanism.',['It is a tertiary alcohol, so losing water gives a tertiary carbocation.','The three alkyl groups (+I) stabilise this carbocation.'])]),

lesson('o-sn2','Substitution: S_N2',[
T('One step instead of two',`A primary carbocation is too unstable to form. So after protonation the nucleophile attacks **while** water leaves.`,'sn2a'),
T('The transition state',`For a moment the carbon is partly bonded to both. Draw it in square brackets with ‡ and dotted bonds.
Two species are in this step, so the reaction is **second order**. That is the 2 in S_N2.
! Drawing a carbocation in S_N2. There is only a transition state.`,'sn2b'),
T('Inversion',`Br^- comes from the side **opposite** the leaving group. The other three groups flip over like an umbrella in the wind: **inversion**.`,'sn2c'),
Q('a','A single enantiomer reacts by S_N2 at its chiral centre. What do you get?',['One product, with inverted configuration','A racemic mixture','No reaction','The same configuration'],'The attack always comes from the back, so only one enantiomer forms.'),
T('Compare them',`| | S_N1 | S_N2 |
| Alcohol | 3° | 1° |
| Steps after protonation | two | one |
| In between | carbocation | transition state |
| Order | first | second |
| Chiral centre | racemic mixture | inversion |
A 2° alcohol can take either path.`),
Q('b','Which mechanism does butan-1-ol follow with HBr?',['S_N2','S_N1','E1','No reaction'],'It is primary: no stable carbocation, and little in the way of an attack from behind.'),
Q('c','Doubling the concentration of the nucleophile doubles the rate. Which mechanism?',['S_N2','S_N1','Neither','Both'],'The nucleophile is in the rate-determining step, so it must be S_N2.'),
T('Which acid is fastest?',`= HI > HBr > HCl
The H–I bond is the weakest and I^- is the best nucleophile. HCl needs a ZnCl_2 catalyst.
**Lucas test** (HCl + ZnCl_2): a 3° alcohol goes cloudy at once, 2° within about 5 minutes, 1° not at room temperature.`),
Q('d','An alcohol goes cloudy at once in the Lucas test. It is',['tertiary','secondary','primary','methanol'],'It forms the most stable carbocation, so it reacts fastest.')]),

lesson('o-dehyd','Ethers and alkenes',[
T('Same acid, two products',`Ethanol with **concentrated H_2SO_4** loses water in two ways:
| Conditions | Product |
| about 140 °C, alcohol in excess | ethoxyethane (an ether) |
| 170 °C, acid in excess | ethene (an alkene) |
Higher temperature favours the alkene.
! Writing only “H_2SO_4”. Say **concentrated**, and give the temperature.`),
T('The ether: two molecules',`= 2CH_3CH_2OH -> CH_3CH_2OCH_2CH_3 + H_2O
**Intermolecular** dehydration. A second alcohol molecule is the nucleophile, so this is a substitution.`),
T('The alkene: one molecule',`= CH_3CH_2OH -> CH_2=CH_2 + H_2O
**Intramolecular** dehydration, an elimination. A base takes an H from the carbon **next to** the C–O carbon (the β-carbon) while water leaves. All in one step: **E2**.`,'e2'),
Q('a','What does ethanol give with excess concentrated H_2SO_4 at 170 °C?',['Ethene','Ethoxyethane','Ethanal','Ethanoic acid'],'High temperature and excess acid: elimination.'),
Q('b','What are the conditions for making ethoxyethane from ethanol?',['Conc. H_2SO_4, about 140 °C, ethanol in excess','Conc. H_2SO_4, 170 °C, acid in excess','Acidified K_2Cr_2O_7, reflux','NaOH, room temperature'],'With plenty of ethanol, a second molecule is there to act as the nucleophile.'),
T('E1 or E2?',`The same idea as S_N1 and S_N2.
- **3° alcohol: E1.** Water leaves first and gives a stable carbocation, then the β-H is lost.
- **1° alcohol: E2.** Everything happens in one step.
Test for the alkene: bromine water goes from orange to colourless.`),
Q('c','Which H is removed when ethanol becomes ethene?',['One on the carbon next to the C–OH carbon','The one on the oxygen','One on the C–OH carbon','Any of them'],'The C=C forms between the β-carbon, which loses H, and the carbon that loses water.'),
W('d','Give the reagent, conditions and equation for making propene from propan-1-ol.',['Concentrated H_2SO_4 in excess','170 °C','CH_3CH_2CH_2OH -> CH_3CH=CH_2 + H_2O'])]),

lesson('o-oxid','Oxidising alcohols',[
T('Count the H on the C–OH carbon',`Each oxidation step removes one of them.`,'oxmap'),
Q('a','What does propan-2-ol give with acidified dichromate?',['Propanone','Propanal','Propanoic acid','Nothing'],'A secondary alcohol gives a ketone, and there it stops.'),
Q('b','2-Methylpropan-2-ol is warmed with acidified dichromate. What do you see?',['It stays orange','Orange turns green','Purple turns colourless','A silver mirror'],'It is tertiary: no H on the C–OH carbon, so no reaction.'),
T('The two oxidising agents',`| Reagent (acidified) | Colour change |
| K_2Cr_2O_7 | orange -> green |
| KMnO_4 | purple -> colourless |
Always give **both** colours, and say “acidified”.
! Writing “dichromate” alone. Say “acidified dichromate”.`),
T('Stop at the aldehyde, or not',`- **Aldehyde**: limited oxidant, and **distil** the aldehyde off as it forms. It boils lower than the alcohol.
- **Carboxylic acid**: excess oxidant, heat under **reflux**, so nothing escapes.`),
Q('c','How do you make ethanal and not ethanoic acid from ethanol?',['Distil it off as it forms','Heat under reflux with excess oxidant','Use concentrated H_2SO_4 at 170 °C','Add NaOH'],'Once it has left the flask it cannot be oxidised further.'),
T('Building the equation',`1. Oxidation: CH_3CH_2OH -> CH_3CHO + 2H^+ + 2e^-
2. Reduction: Cr_2O_7^{2-} + 14H^+ + 6e^- -> 2Cr^{3+} + 7H_2O
3. Make the electrons equal: the first × 3.
4. Add them and cancel H^+:
= 3CH_3CH_2OH + Cr_2O_7^{2-} + 8H^+ -> 3CH_3CHO + 2Cr^{3+} + 7H_2O
Check the charge: 6+ on each side.`),
T('Oxidation numbers',`Oxidation means the oxidation number goes up.
In a compound O is usually −2 and H is +1. The numbers add up to the charge.
= Cr_2O_7^{2-}: 2x + 7(−2) = −2, so x = +6`),
N('d','What is the oxidation number of Mn in MnO_4^-?',7,0,'','x + 4(−2) = −1, so x = +7.'),
W('e','Write the half-equation for ethanol being oxidised to ethanoic acid.',['CH_3CH_2OH + H_2O -> CH_3COOH (add water to balance the O)','+ 4H^+ + 4e^- on the right'])]),

lesson('o-carbonyl','Aldehydes and ketones',[
T('A polar C=O',`Oxygen pulls the electrons of the double bond towards itself: C^{δ+}=O^{δ−}.
The carbon is flat (sp^2) and δ+, so nucleophiles attack it. The typical reaction is **nucleophilic addition**.
- **Aldehyde**: at least one H on the C=O carbon.
- **Ketone**: two carbons on the C=O carbon.`),
T('Tell them apart',`An aldehyde can be oxidised easily, a ketone cannot.
| Test (warm) | Aldehyde | Ketone |
| Fehling's | blue -> brick-red precipitate | stays blue |
| Tollens' | silver mirror | no change |
| Acidified dichromate | orange -> green | stays orange |
2,4-DNPH gives a yellow-orange precipitate with **both**. It only shows that there is a C=O.
! Using 2,4-DNPH to tell an aldehyde from a ketone. It reacts with both.`),
Q('a','A liquid gives an orange precipitate with 2,4-DNPH and no silver mirror with Tollens\u2019 reagent. It is',['a ketone','an aldehyde','an alcohol','a carboxylic acid'],'It has a C=O, but it is not oxidised: a ketone.'),
Q('b','What is the brick-red precipitate in Fehling\u2019s test?',['Cu_2O','Cu','CuO','Ag'],'Cu^{2+} is reduced to Cu^+ in Cu_2O while the aldehyde is oxidised.'),
T('Adding cyanide: step 1',`CN^- attacks the δ+ carbon. The electrons of the double bond move onto the oxygen.`,'hcna'),
T('Adding cyanide: step 2',`The O^- takes a proton.
= CH_3CHO + HCN -> CH_3CH(OH)CN
The product is 2-hydroxypropanenitrile. The chain is now one carbon longer.`,'hcnb'),
Q('c','Ethanal + HCN gives a racemic mixture. Why?',['CN^- attacks the flat C=O equally from both sides','The product has no chiral centre','HCN is a weak acid','Ethanal is already a racemic mixture'],'The new carbon has four different groups (H, CH_3, OH, CN), and both mirror images form 50 : 50.'),
W('d','Describe a test that tells propanal from propanone, with the result for each.',['Warm with Tollens\u2019 reagent (or Fehling\u2019s solution).','Propanal: silver mirror (or brick-red precipitate).','Propanone: no change.'])]),

lesson('o-acids','Carboxylic acids and esters',[
T('Why they are acids',`= RCOOH + H_2O <=> RCOO^- + H_3O^+
In the **carboxylate ion** the negative charge is spread over both oxygen atoms. That makes it stable, so carboxylic acids are much stronger than alcohols. They are still weak acids.
They fizz with carbonates. Alcohols do not.`),
T('Neighbours change the strength',`- An alkyl group (+I) pushes electrons onto the anion: **weaker** acid.
- A halogen (−I) pulls electrons away: **stronger** acid.
| Acid | pK_a |
| CH_3CH_2COOH | 4.87 |
| CH_3COOH | 4.74 |
| HCOOH | 3.75 |
| ClCH_2COOH | 2.86 |
| Cl_3CCOOH | 0.7 |`),
Q('a','Why is chloroethanoic acid stronger than ethanoic acid?',['Cl pulls electrons away and stabilises the anion','Cl pushes electrons onto the anion','It has more H atoms','Its molar mass is bigger'],'Always argue through the anion: a more stable anion means a stronger acid.'),
T('Making an ester',`= CH_3COOH + CH_3CH_2OH <=> CH_3COOCH_2CH_3 + H_2O
Acid + alcohol, heated with concentrated H_2SO_4. It is slow, reversible, and a **condensation**.
The sulfuric acid has two jobs: it is the **catalyst**, and it **removes water**, which shifts the equilibrium to the right.
! Leaving out the water, or writing -> instead of <=>.`),
Q('b','Which change raises the yield of an ester?',['Using an excess of the alcohol','Adding water','Using less acid and less alcohol','Adding the ester at the start'],'Extra reactant shifts the equilibrium to the right.'),
Q('c','What is the reverse of esterification called?',['Hydrolysis','Oxidation','Elimination','Neutralisation'],'Water splits the ester back into acid and alcohol.'),
T('Polyesters',`A molecule with two COOH groups and one with two OH groups can join again and again. Each link loses one H_2O: **condensation polymerisation**.
PET (bottles, fibres) is made from benzene-1,4-dicarboxylic acid and ethane-1,2-diol.`),
T('Lactic acid is chiral',`2-Hydroxypropanoic acid, CH_3CH(OH)COOH, has a carbon with four different groups: H, OH, CH_3 and COOH.
Its two enantiomers have the same chemical properties and rotate plane-polarised light in opposite directions.`),
W('d','Explain why methanoic acid is a stronger acid than ethanoic acid.',['In ethanoate the CH_3 group pushes electrons (+I) onto the carboxylate group. Methanoate has no such group.','So methanoate is more stable, the equilibrium lies further to the right and K_a is larger.'])])
]);
