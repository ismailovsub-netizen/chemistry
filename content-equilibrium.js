unit('e','Equilibrium','Reactions that go both ways',[

lesson('e-dynamic','What equilibrium means',[
T('Reversible reaction',`> Irreversible :: Goes in one direction until a reactant is used up. Arrow ->
> Reversible :: Goes in both directions. The products react to form the reactants again. Arrow <=>
= N_2O_4(g) <=> 2NO_2(g)
In a reversible reaction no reactant is ever completely used up.`),
T('How equilibrium is reached',`1. At the start only reactants are present. The forward rate is high, the reverse rate is 0.
2. Reactants are used up: the forward rate falls.
3. Products form: the reverse rate rises.
4. The two rates become **equal**.`,'rates'),
T('Dynamic equilibrium',`> Dynamic equilibrium :: In a closed system, the forward and reverse reactions continue at **equal rates**, so the concentrations stay **constant**.
“Dynamic” means that both reactions are still happening.`),
Q('a','Why is it called dynamic?',['Both reactions still happen, at the same rate','The concentrations keep changing','The reaction has stopped','The temperature keeps changing'],'Every product molecule made is matched by one that breaks down.'),
T('Constant is not equal',`The same mixture forms from either side. The concentrations are constant, but not equal to each other.
! Writing “the concentrations are equal”. The **rates** are equal. The concentrations are **constant**.`,'conc'),
Q('b','At equilibrium, the concentrations of reactants and products are',['constant','equal','zero','rising slowly'],'Equal rates, constant concentrations. Mixing these two up is the classic lost mark.'),
T('Closed system',`> Closed system :: No substance can enter or leave.
Equilibrium needs a closed system. If a gas product escapes, the reverse reaction cannot happen, so the reaction continues until a reactant is used up.`),
Q('c','Limestone is heated in an open kiln: CaCO_3(s) <=> CaO(s) + CO_2(g). What happens?',['CO_2 escapes, so the reaction goes on until the CaCO_3 is used up','It reaches equilibrium quickly','Nothing, because CaCO_3 is a solid','It goes in reverse'],'An open kiln is not a closed system, so no equilibrium is reached.'),
T('Position and phases',`> Position of equilibrium :: How much product there is compared with reactant. Right: mostly products. Left: mostly reactants.
> Homogeneous :: All substances are in the same phase.
> Heterogeneous :: The substances are in different phases.
= CaCO_3(s) <=> CaO(s) + CO_2(g)   (heterogeneous)`),
W('d','Explain what is meant by dynamic equilibrium.',['The forward and reverse reactions both continue, at equal rates.','So the concentrations of reactants and products stay constant (in a closed system).'])]),

lesson('e-kc','The equilibrium constant',[
T('Definition of K_c',`= aA + bB <=> cC + dD
= K_c = {[C]^c [D]^d//[A]^a [B]^b}
[A] is the concentration of A **at equilibrium**, in mol dm^{-3}.
1. Products on top, reactants below.
2. Each coefficient becomes a power.
3. Multiply the terms. Never add them.
In this course K_c has no unit.`),
Q('a','What is K_c for N_2(g) + 3H_2(g) <=> 2NH_3(g)?',['{[NH_3]^2//[N_2][H_2]^3}','{[N_2][H_2]^3//[NH_3]^2}','{2[NH_3]//[N_2] + 3[H_2]}','{[NH_3]//[N_2][H_2]}'],'Products on top, numbers become powers, and the terms are multiplied, never added.'),
T('What to leave out',`| Leave out | Keep |
| solids (s) | gases (g) |
| pure liquids (l) | dissolved substances (aq) |
| water as the solvent | water when it is not the solvent, as in making an ester |
The concentration of a solid, a pure liquid or the solvent does not change, so it is not written.`),
Q('b','What is K_c for CaCO_3(s) <=> CaO(s) + CO_2(g)?',['[CO_2]','{[CaO][CO_2]//[CaCO_3]}','{1//[CO_2]}','{[CO_2]//[CaCO_3]}'],'The two solids are left out, so only CO_2 remains.'),
T('Worked example',`N_2O_4(g) <=> 2NO_2(g). At equilibrium [N_2O_4] = 0.80 and [NO_2] = 0.40 mol dm^{-3}.
1. K_c = {[NO_2]^2//[N_2O_4]}
2. K_c = {0.40^2//0.80}
3. K_c = **0.20**`),
T('Worked solution: a solid that dissolves',`~ Bac 2024, A1 a)
Cu(OH)_2(s) <=> Cu^{2+}(aq) + 2OH^-(aq), K_c = 2.2 × 10^{-20}. Find [Cu^{2+}] at pH 8.00.
1. Leave out the solid: K_c = [Cu^{2+}][OH^-]^2
2. pOH = 14.00 − 8.00 = 6.00, so [OH^-] = 1.0 × 10^{-6}
3. [Cu^{2+}] = {K_c//[OH^-]^2} = {2.2 × 10^{-20}//(1.0 × 10^{-6})^2}
4. [Cu^{2+}] = **2.2 × 10^{-8} mol dm^{-3}**
! Forgetting to square: (10^{-6})^2 = 10^{-12}.`),
T('Size of K_c',`A large K_c means mostly products at equilibrium. A small K_c means mostly reactants.
K_c says nothing about the speed.`,'kscale'),
T('Only temperature changes K_c',`| Change | Position | K_c |
| concentration | shifts | same |
| pressure | can shift | same |
| catalyst | same | same |
| temperature | shifts | **changes** |
Always give the temperature with a K_c value.`),
Q('c','Which change gives a different value of K_c?',['Raising the temperature','Adding more reactant','Raising the pressure','Adding a catalyst'],'Temperature is the only one. The others can move the position, not the constant.'),
T('Change the equation, change K',`| Change | New constant |
| reverse the equation | {1//K} |
| multiply it by n | K^n |
| add two equations | K_1 × K_2 |`),
N('d','N_2O_4 <=> 2NO_2 has K_c = 0.20 at 100 °C. What is K_c for 2NO_2 <=> N_2O_4?',5,.05,'','Reversing turns K upside down: {1//0.20} = 5.0.'),
N('e','A <=> B has K = 2.0 × 10^{-3} and B <=> C has K = 50. What is K for A <=> C?',.1,.001,'','Adding the equations multiplies the constants: 2.0 × 10^{-3} × 50 = 0.10.'),
T('Worked solution: add equations',`~ Bac 2024, A1 b)
(1) MgCO_3(s) <=> Mg^{2+} + CO_3^{2-}, K_1 = 6.8 × 10^{-6}
(2) CO_3^{2-} + H_2O <=> HCO_3^- + OH^-, K_2 = 1.8 × 10^{-4}
Find K for MgCO_3(s) + H_2O <=> Mg^{2+} + HCO_3^- + OH^-.
1. Add (1) and (2). CO_3^{2-} is on both sides, so it cancels.
2. The sum is the equation asked for.
3. K = K_1 × K_2 = 6.8 × 10^{-6} × 1.8 × 10^{-4} = **1.2 × 10^{-9}**`)]),

lesson('e-q','Which way will it go?',[
T('Reaction quotient Q',`> Reaction quotient, Q :: The same fraction as K_c, but with the concentrations at this moment.
= Q = {[C]^c [D]^d//[A]^a [B]^b}
Q can be calculated at any time. It equals K_c only at equilibrium.`),
T('Compare Q with K_c',`- **Q < K_c**: too little product. The reaction goes forward.
- **Q = K_c**: equilibrium.
- **Q > K_c**: too much product. The reaction goes in reverse.
The reaction continues until Q = K_c.`,'qaxis'),
Q('a','Q is smaller than K_c. What happens?',['The reaction goes forward and makes more product','The reaction goes in reverse','Nothing','K_c falls until it equals Q'],'Q is too small, so the top of the fraction (products) must grow.'),
T('Worked example',`N_2O_4 <=> 2NO_2, K_c = 0.20 at 100 °C. Now [N_2O_4] = 0.50 and [NO_2] = 0.50 mol dm^{-3}.
1. Q = {[NO_2]^2//[N_2O_4]} = {0.50^2//0.50} = 0.50
2. 0.50 > 0.20, so Q > K_c
3. The reaction goes in **reverse**. NO_2 is brown, so the colour gets paler.`),
N('b','For H_2 + I_2 <=> 2HI a flask holds [H_2] = 0.10, [I_2] = 0.20 and [HI] = 0.40 mol dm^{-3}. Calculate Q.',8,.05,'','Q = {[HI]^2//[H_2][I_2]} = {0.40^2//0.10 × 0.20} = {0.16//0.020} = 8.0.'),
Q('c','In that flask Q = 8.0 and K_c = 49. Which way does it go?',['Forward: more HI forms','In reverse: HI breaks down','It is at equilibrium','You cannot tell'],'8.0 < 49, so there is too little product.')]),

lesson('e-ice','ICE tables',[
T('What the table is',`> ICE table :: **I**nitial, **C**hange, **E**quilibrium: three rows that write every amount with one unknown, x.
| mol | H_2 | I_2 | 2HI |
| I | 1.5 | 2.5 | 0 |
| C | −x | −x | +2x |
| E | 1.5 − x | 2.5 − x | 2x |
In row C, multiply x by the coefficient. Reactants −, products +.`),
Q('a','For 2SO_2 + O_2 <=> 2SO_3 you write −2x under SO_2. What goes under O_2 and SO_3?',['−x and +2x','−2x and +2x','−x and +x','+x and −2x'],'The changes are in the ratio 2 : 1 : 2, and SO_3 is made, so it is +2x.'),
T('The method',`1. Write the balanced equation.
2. Fill in rows I, C and E in moles.
3. Divide row E by the volume.
4. Put the concentrations into K_c and solve.
5. Check: put your answers back into K_c.
If both sides have the same number of moles, V cancels. Write this and use moles.`),
T('Case 1: x can be read from the data',`0.80 mol COCl_2 in 2.0 dm^3. At equilibrium 25 % has decomposed: COCl_2(g) <=> CO(g) + Cl_2(g).
1. x = 0.25 × 0.80 = 0.20 mol
2. Row E: 0.60, 0.20 and 0.20 mol
3. Divide by 2.0: 0.30, 0.10 and 0.10 mol dm^{-3}
4. K_c = {0.10 × 0.10//0.30} = **0.033**
! Forgetting to divide by the volume.`),
N('b','2.00 mol of HI in 1.0 dm^3 reaches equilibrium with 1.56 mol HI left: 2HI <=> H_2 + I_2. How many moles of H_2 have formed?',.22,.002,'mol','0.44 mol HI reacted, and 2 HI make 1 H_2, so 0.22 mol H_2.'),
N('c','Now calculate K_c for that mixture. Answer in ×10^{-2}.',1.99,.05,'× 10^{-2}','K_c = {[H_2][I_2]//[HI]^2} = {0.22 × 0.22//1.56^2} = 1.99 × 10^{-2}.'),
T('Case 2: both sides are squares',`0.90 mol H_2 and 0.90 mol I_2 in 1 dm^3, K_c = 49.
1. {(2x)^2//(0.90 − x)^2} = 49
2. Take the square root: {2x//0.90 − x} = 7
3. 2x = 6.3 − 7x, so 9x = 6.3
4. x = **0.70 mol**`),
N('d','2.0 mol ethanoic acid and 2.0 mol ethanol react, K_c = 4.0, equal moles on both sides. How many moles of ester form?',1.33,.014,'mol','{x^2//(2.0 − x)^2} = 4.0, so {x//2.0 − x} = 2.0 and x = {4.0//3} = 1.33 mol.'),
T('Case 3: a quadratic',`1.5 mol H_2 and 2.5 mol I_2 in 1 dm^3, K_c = 0.50.
1. {(2x)^2//(1.5 − x)(2.5 − x)} = 0.50
2. 3.5x^2 + 2.0x − 1.875 = 0
3. x = 0.50 or x = −1.07
4. Reject −1.07: an amount cannot be negative.
5. [H_2] = 1.0, [I_2] = 2.0, [HI] = 1.0 mol dm^{-3}
Check: {1.0^2//1.0 × 2.0} = 0.50`),
T('Worked solution, part 1: find K_c',`~ Bac 2025, A1 b)
2HI(g) <=> H_2(g) + I_2(g) in 1.00 dm^3. [HI] falls from 1.50 to 1.00 mol dm^{-3}.
1. HI that reacted: 1.50 − 1.00 = 0.50
2. 2 HI give 1 H_2 and 1 I_2, so [H_2] = [I_2] = {0.50//2} = 0.25
3. K_c = {[H_2][I_2]//[HI]^2} = {0.25 × 0.25//1.00^2}
4. K_c = **0.0625**`),
T('Worked solution, part 2: add more HI',`~ Bac 2025, A1 b)
1.50 mol HI is added to that mixture. Find the new [HI].
1. New start: [HI] = 1.00 + 1.50 = 2.50, [H_2] = [I_2] = 0.25
| | 2HI | H_2 | I_2 |
| I | 2.50 | 0.25 | 0.25 |
| C | −2x | +x | +x |
| E | 2.50 − 2x | 0.25 + x | 0.25 + x |
2. {(0.25 + x)^2//(2.50 − 2x)^2} = 0.0625
3. Square root: {0.25 + x//2.50 − 2x} = 0.25
4. 0.25 + x = 0.625 − 0.5x, so x = 0.25
5. [HI] = 2.50 − 2(0.25) = **2.00 mol dm^{-3}**
! Using x instead of 2x for HI, or starting H_2 and I_2 from 0.`)]),

lesson('e-chat','Le Chatelier\u2019s principle',[
T('The statement: 2 marks',`**When a system at equilibrium is disturbed, the position of equilibrium shifts (1) so as to counteract the effect of the disturbance (1).**
> Disturbance :: A change in concentration, pressure or temperature.
> Shifts right :: More product forms.
> Shifts left :: More reactant forms.`),
T('Change a concentration',`| Change | Shift |
| add a reactant | right |
| remove a reactant | left |
| add a product | left |
| remove a product | right |
Reason: an added substance is partly used up, a removed substance is partly replaced. K_c does not change.
= Fe^{3+} + SCN^- <=> FeSCN^{2+} (red)
Add SCN^-: shifts right, the red gets darker.`),
Q('a','Fe^{3+} + SCN^- <=> FeSCN^{2+} (red). You remove Fe^{3+}. What do you see?',['The red fades, because it shifts left','The red gets deeper, because it shifts right','No change','A gas forms'],'It shifts left to replace the Fe^{3+}, so red FeSCN^{2+} breaks up.'),
T('Change the pressure',`Count only the moles of **gas** on each side.
- Higher pressure: shifts to the side with **fewer** gas moles.
- Lower pressure: shifts to the side with **more** gas moles.
- Equal gas moles: no shift.
K_c does not change.`,'gasmoles'),
Q('b','H_2(g) + I_2(g) <=> 2HI(g). What does higher pressure do to the position?',['Nothing: 2 mol of gas on each side','Shifts it right','Shifts it left','Raises K_c'],'With equal gas moles, neither side lowers the pressure.'),
T('Change the temperature',`- Heating: shifts in the **endothermic** direction, which absorbs heat.
- Cooling: shifts in the **exothermic** direction, which gives out heat.
ΔH is given for the forward reaction.
| Forward | Heating | K_c |
| endothermic, ΔH > 0 | right | rises |
| exothermic, ΔH < 0 | left | falls |`),
Q('c','N_2 + 3H_2 <=> 2NH_3, ΔH = −92 kJ mol^{-1}. You raise the temperature. What happens?',['It shifts left and K_c falls','It shifts right and K_c rises','It shifts left and K_c stays the same','It shifts right and K_c stays the same'],'Forward is exothermic, so heating favours the reverse reaction. Less product means a smaller K_c.'),
T('Try each change',`= N_2O_4(g) colourless <=> 2NO_2(g) brown
ΔH = +54 kJ mol^{-1}. Tap a change and read the graph.`,'explore'),
Q('d','What does a catalyst do to an equilibrium?',['It is reached sooner, but the position is the same','It shifts right','K_c rises','It shifts to the side with fewer moles'],'Both directions speed up equally.'),
T('How to write the answer',`1. Name the change: “[SCN^-] increases”.
2. Give the direction: “the equilibrium shifts to the right”.
3. Give the reason: “to counteract the change”, plus “fewer moles of gas” or “endothermic direction”.
4. Give the result: colour, amount, yield or pH.`),
T('Worked solution: change the pH',`~ Bac 2024, A1 a)
Mg(OH)_2(s) <=> Mg^{2+}(aq) + 2OH^-(aq). What happens to [Mg^{2+}] when the pH rises?
1. A higher pH means that [OH^-] **increases**.
2. OH^- is a product, so the equilibrium shifts to the **left** to counteract this.
3. More solid Mg(OH)_2 forms, so [Mg^{2+}] **decreases**.`),
T('Worked solution: remove a product',`~ Bac 2023, A1 a)
A + B <=> C + D. C is distilled off as it forms. Explain the effect on the yield of D.
1. Removing C lowers its concentration.
2. The equilibrium shifts to the **right** to form more C.
3. D forms at the same time, so the yield of D **increases**.`),
W('e','2SO_2(g) + O_2(g) <=> 2SO_3(g). Predict and explain the effect of raising the pressure on the yield of SO_3.',['There are 3 mol of gas on the left and 2 mol on the right.','The equilibrium shifts to the side with fewer gas moles, to counteract the rise in pressure.','So it shifts to the right and the yield of SO_3 increases.'])]),

lesson('e-yield','Yield and best conditions',[
T('Yield of a reversible reaction',`= % yield = {actual yield//theoretical yield} × 100 %
A reversible reaction never gives 100 %, because some reactant is left at equilibrium.`),
T('Worked solution: percentage yield',`~ Bac 2026, B1 c)
6.0 g of ethanoic acid (M = 60.06) with excess ethanol gives 5.3 g of ethyl ethanoate (M = 88.12).
1. n(acid) = {6.0//60.06} = 0.0999 mol
2. Ratio 1 : 1, so the maximum is 0.0999 mol of ester
3. Theoretical yield = 0.0999 × 88.12 = 8.80 g
4. {5.3//8.80} × 100 % = **60 %**`),
N('a','A synthesis should give 12.5 g of ester but gives 8.0 g. What is the percentage yield?',64,.5,'%','{8.0//12.5} × 100 % = 64 %.'),
T('Choose the conditions',`| Condition | For a high yield |
| temperature | low if making the product is exothermic, high if endothermic |
| pressure | high if the product side has fewer gas moles, low if it has more |
| concentration | excess of one reactant, or remove the product |
| catalyst | no effect on the yield, only faster |`),
Q('b','2SO_2(g) + O_2(g) <=> 2SO_3(g), ΔH = −196 kJ mol^{-1}. Which conditions give the best yield?',['Low temperature, high pressure','High temperature, high pressure','Low temperature, low pressure','High temperature, low pressure'],'Forward is exothermic (low temperature) and goes from 3 to 2 mol of gas (high pressure).'),
T('Yield against rate',`A low temperature gives a better yield for an exothermic reaction, but the reaction is slower.
Industry uses a medium temperature and a catalyst: a lower yield, but much faster.`),
Q('c','Why do factories still use a fairly high temperature for this reaction?',['At a low temperature the reaction is too slow','It gives a better yield','It raises K_c','It removes the SO_3'],'It is a compromise: a lower yield, but reached in a useful time. A catalyst helps to keep the temperature down.'),
T('Read the direction first',`= 2NH_3(g) <=> N_2(g) + 3H_2(g)   ΔH = +92 kJ mol^{-1}
How do you make more NH_3?
1. NH_3 is on the **left**, so you want the reverse reaction.
2. The reverse reaction is exothermic: use a **low temperature**.
3. The left side has fewer gas moles (2 against 4): use a **high pressure**.`)]),

lesson('e-prac','Equilibrium in the lab',[
T('NO_2 and N_2O_4 in a tube',`= N_2O_4(g) colourless <=> 2NO_2(g) brown   ΔH > 0
| Change | You see | Reason |
| heat | darker brown | shifts right, endothermic |
| cool | paler | shifts left, exothermic |
| compress | darker at once, then slightly paler | concentrations rise, then it shifts left to fewer gas moles |`),
Q('a','A sealed tube of NO_2 and N_2O_4 goes into ice. What do you see?',['It gets paler','It gets darker brown','No change','A white solid forms'],'Cooling favours the exothermic direction, back to colourless N_2O_4.'),
T('Find a concentration from a colour',`FeSCN^{2+} is red. Two solutions have the same colour seen from above when
= c_1h_1 = c_2h_2
c is the concentration, h the height of the liquid.
Compare each tube with a **reference** of known concentration.`,'tubes'),
N('b','The reference has [FeSCN^{2+}] = 2.0 × 10^{-4} mol dm^{-3} and matches a tube when h(reference) = 3.0 cm and h(tube) = 5.0 cm. What is [FeSCN^{2+}] in the tube? Answer in ×10^{-4} mol dm^{-3}.',1.2,.02,'× 10^{-4} mol dm^{-3}','c = {2.0 × 10^{-4} × 3.0//5.0} = 1.2 × 10^{-4} mol dm^{-3}.'),
T('Reference tube',`SCN^- is in large excess, so almost all Fe^{3+} reacts.
= [FeSCN^{2+}] = starting [Fe^{3+}]
This is true only in the reference tube.`),
Q('c','Why is SCN^- in large excess in the reference solution?',['So that practically all the Fe^{3+} becomes FeSCN^{2+}','To make the solution colourless','To raise K_c','To keep it cold'],'Then [FeSCN^{2+}] in the reference is simply the starting [Fe^{3+}].'),
T('Calculate K_c',`= Fe^{3+} + SCN^- <=> FeSCN^{2+}
1. Find [FeSCN^{2+}] from the heights.
2. [Fe^{3+}] = starting value − [FeSCN^{2+}]
3. [SCN^-] = starting value − [FeSCN^{2+}]
4. K_c = {[FeSCN^{2+}]//[Fe^{3+}][SCN^-]}
Tubes with different starting mixtures give the same K_c.
! Using the starting concentrations in K_c.`)])
]);
