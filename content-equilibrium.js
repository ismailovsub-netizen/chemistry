unit('e','Equilibrium','Reactions that go both ways, and how to predict where they settle.',[

lesson('e-dynamic','What equilibrium means',[
T('Some reactions go both ways',`- **Irreversible**: goes forward only, until a reactant runs out. Arrow ->
- **Reversible**: goes forward and backward. The reactants are never used up completely. Arrow <=>
= N_2O_4(g) <=> 2NO_2(g)`),
T('Two rates that meet',`At the start only reactants are present: the forward rate is high and the reverse rate is zero.
As reactants are used up, the forward rate falls. As products build up, the reverse rate rises.
When the two rates are **equal**, nothing seems to change any more. That is **dynamic equilibrium**.`,'rates'),
Q('a','Why is it called dynamic?',['Both reactions still happen, at the same rate','The concentrations keep changing','The reaction has stopped','The temperature keeps changing'],'Every product molecule made is matched by one that breaks down.'),
T('Constant, not equal',`At equilibrium the **rates** are equal and the **concentrations** are constant. The concentrations are almost never equal to each other.
You get the same equilibrium from either side:
! Writing “the concentrations are equal”. The rates are equal, the concentrations are constant.`,'conc'),
Q('b','At equilibrium, the concentrations of reactants and products are',['constant','equal','zero','rising slowly'],'Equal rates, constant concentrations. Mixing these two up is the classic lost mark.'),
T('Closed system',`Equilibrium needs a **closed system**: no matter goes in or out. If a gas product escapes, the reverse reaction cannot happen and the reaction runs to the end.`),
T('Position and phases',`The **position** says how far the reaction has gone. To the right means mostly products, to the left mostly reactants.
**Homogeneous**: all species in one phase. **Heterogeneous**: more than one phase, such as
= CaCO_3(s) <=> CaO(s) + CO_2(g)`),
Q('c','Limestone is heated in an open kiln: CaCO_3(s) <=> CaO(s) + CO_2(g). What happens?',['CO_2 escapes, so the reaction goes on until the CaCO_3 is used up','It reaches equilibrium quickly','Nothing, because CaCO_3 is a solid','It goes in reverse'],'An open kiln is not a closed system, so no equilibrium is reached.'),
W('d','Explain what is meant by dynamic equilibrium.',['The forward and reverse reactions both continue, at equal rates.','So the concentrations of reactants and products stay constant (in a closed system).'])]),

lesson('e-kc','The equilibrium constant',[
T('One number for how far',`For a reversible reaction at a fixed temperature, this ratio always comes out the same at equilibrium:
= aA + bB <=> cC + dD
= K_c = {[C]^c [D]^d//[A]^a [B]^b}
Square brackets mean concentration in mol dm^{-3}. **Products over reactants, each to the power of its number in the equation.**
! Adding the terms, or leaving out the powers. The terms are multiplied.`),
Q('a','What is K_c for N_2(g) + 3H_2(g) <=> 2NH_3(g)?',['{[NH_3]^2//[N_2][H_2]^3}','{[N_2][H_2]^3//[NH_3]^2}','{2[NH_3]//[N_2] + 3[H_2]}','{[NH_3]//[N_2][H_2]}'],'Products on top, numbers become powers, and the terms are multiplied, never added.'),
T('What to leave out',`- Gases (g) and dissolved species (aq): **in**.
- Solids (s) and pure liquids (l): **out**. Their concentration cannot change, so it counts as 1.
- Water as the solvent: **out**.
- Water as a reactant or product when it is not the solvent, as in making an ester: **in**.`),
T('Worked example',`= N_2O_4(g) <=> 2NO_2(g)
At equilibrium [N_2O_4] = 0.80 and [NO_2] = 0.40 mol dm^{-3}.
1. Both are gases, so both go in.
2. NO_2 has a 2 in front, so it is squared.
= K_c = {[NO_2]^2//[N_2O_4]} = {0.40^2//0.80} = **0.20**`),
Q('b','What is K_c for CaCO_3(s) <=> CaO(s) + CO_2(g)?',['[CO_2]','{[CaO][CO_2]//[CaCO_3]}','{1//[CO_2]}','{[CO_2]//[CaCO_3]}'],'The two solids are left out, so only CO_2 remains.'),
T('Reading the size of K_c',`| K_c | Position |
| above about 10^3 | far right, mostly products |
| about 1 | in the middle |
| below about 10^{-3} | far left, mostly reactants |
In this course K_c has **no unit**.`),
T('Only temperature changes K_c',`Changing a concentration or the pressure moves the position, but K_c stays the same. A catalyst changes neither.
So a K_c value always comes with its temperature.`),
Q('c','Which change gives a different value of K_c?',['Raising the temperature','Adding more reactant','Raising the pressure','Adding a catalyst'],'Temperature is the only one. The others can move the position, not the constant.'),
T('If you change the equation',`| You do this | New constant |
| reverse the equation | {1//K} |
| multiply it by n | K^n |
| add two equations | K_1 × K_2 |`),
N('d','N_2O_4 <=> 2NO_2 has K_c = 0.20 at 100 °C. What is K_c for 2NO_2 <=> N_2O_4?',5,.05,'','Reversing turns K upside down: {1//0.20} = 5.0.'),
N('e','A <=> B has K = 2.0 × 10^{-3} and B <=> C has K = 50. What is K for A <=> C?',.1,.001,'','Adding the equations multiplies the constants: 2.0 × 10^{-3} × 50 = 0.10.')]),

lesson('e-q','Which way will it go?',[
T('Q: the same ratio, right now',`The **reaction quotient** Q has the same form as K_c, but you put in the concentrations at this moment, at equilibrium or not.
= Q = {[C]^c [D]^d//[A]^a [B]^b}`),
T('Compare Q with K_c',`| | Meaning | It goes |
| Q < K_c | too little product | forward -> |
| Q = K_c | at equilibrium | no net change |
| Q > K_c | too much product | in reverse ← |
The reaction always moves so that Q becomes K_c.
! Calling every ratio K_c. Unless the question says the mixture is at equilibrium, you are calculating Q.`),
Q('a','Q is smaller than K_c. What happens?',['The reaction goes forward and makes more product','The reaction goes in reverse','Nothing','K_c falls until it equals Q'],'Q is too small, so the top of the fraction (products) must grow.'),
T('Worked example',`At 100 °C a flask holds [N_2O_4] = 0.50 and [NO_2] = 0.50 mol dm^{-3}. K_c = 0.20.
= Q = {[NO_2]^2//[N_2O_4]} = {0.50^2//0.50} = 0.50
Q > K_c, so there is too much product. The reaction goes in reverse and the brown colour of NO_2 fades.`),
N('b','For H_2 + I_2 <=> 2HI a flask holds [H_2] = 0.10, [I_2] = 0.20 and [HI] = 0.40 mol dm^{-3}. Calculate Q.',8,.05,'','Q = {[HI]^2//[H_2][I_2]} = {0.40^2//0.10 × 0.20} = {0.16//0.020} = 8.0.'),
Q('c','In that flask Q = 8.0 and K_c = 49. Which way does it go?',['Forward: more HI forms','In reverse: HI breaks down','It is at equilibrium','You cannot tell'],'8.0 < 49, so there is too little product.')]),

lesson('e-ice','ICE tables',[
T('From one number to all of them',`An ICE table has three rows: **I**nitial, **C**hange, **E**quilibrium.
| mol | H_2 | I_2 | 2HI |
| I | 1.5 | 2.5 | 0 |
| C | −x | −x | +2x |
| E | 1.5 − x | 2.5 − x | 2x |
The change row follows the numbers in the equation: HI changes by 2x.`),
Q('a','For 2SO_2 + O_2 <=> 2SO_3 you write −2x under SO_2. What goes under O_2 and SO_3?',['−x and +2x','−2x and +2x','−x and +x','+x and −2x'],'The changes are in the ratio 2 : 1 : 2, and SO_3 is made, so it is +2x.'),
T('The steps',`1. Write the balanced equation and the ICE table in moles.
2. Divide the E row by the volume to get concentrations.
3. Put them into K_c and find what is asked.
4. Check: put your answers back into K_c.
If both sides have the same number of gas moles, V cancels. Say so and use moles.`),
T('When one amount is given',`0.80 mol COCl_2 is heated in 2.0 dm^3. At equilibrium 25 % has broken down: COCl_2(g) <=> CO(g) + Cl_2(g).
1. x = 0.25 × 0.80 = 0.20 mol
2. E row: 0.60, 0.20 and 0.20 mol
3. Divide by 2.0: 0.30, 0.10 and 0.10 mol dm^{-3}
4. K_c = {0.10 × 0.10//0.30} = **0.033**
! Forgetting to divide by the volume. Here there are more gas moles on the right, so V does not cancel.`),
N('b','2.00 mol of HI in 1.0 dm^3 reaches equilibrium with 1.56 mol HI left: 2HI <=> H_2 + I_2. How many moles of H_2 have formed?',.22,.002,'mol','0.44 mol HI reacted, and 2 HI make 1 H_2, so 0.22 mol H_2.'),
N('c','Now calculate K_c for that mixture. Answer in ×10^{-2}.',1.99,.05,'× 10^{-2}','K_c = {[H_2][I_2]//[HI]^2} = {0.22 × 0.22//1.56^2} = 1.99 × 10^{-2}.'),
T('Perfect square: take the root',`0.90 mol H_2 and 0.90 mol I_2 in 1 dm^3, K_c = 49.
= {(2x)^2//(0.90 − x)^2} = 49
Take the square root of both sides:
= {2x//0.90 − x} = 7, so 2x = 6.3 − 7x and x = **0.70**`),
N('d','2.0 mol ethanoic acid and 2.0 mol ethanol react, K_c = 4.0, equal moles on both sides. How many moles of ester form?',1.33,.014,'mol','{x^2//(2.0 − x)^2} = 4.0, so {x//2.0 − x} = 2.0 and x = {4.0//3} = 1.33 mol.'),
T('Otherwise: a quadratic',`1.5 mol H_2 and 2.5 mol I_2 in 1 dm^3, K_c = 0.50.
= {4x^2//(1.5 − x)(2.5 − x)} = 0.50
= 3.5x^2 + 2.0x − 1.875 = 0
x = 0.50 or −1.07. Reject the negative root and **say why**.
[H_2] = 1.0, [I_2] = 2.0, [HI] = 1.0 mol dm^{-3}. Check: {1.0^2//1.0 × 2.0} = 0.50.`)]),

lesson('e-chat','Le Chatelier\u2019s principle',[
T('Learn this sentence',`**When a system at equilibrium is disturbed, the position of equilibrium shifts so as to counteract the effect of the disturbance.**
It is worth 2 marks: one for “the position shifts”, one for “counteracts the disturbance”.`),
T('Change a concentration',`Add a substance and the equilibrium shifts to use it up. Remove a substance and it shifts to replace it.
= Fe^{3+}(aq) + SCN^-(aq) <=> FeSCN^{2+}(aq)
Add SCN^-: it shifts right and the solution turns a deeper red.`),
Q('a','Fe^{3+} + SCN^- <=> FeSCN^{2+} (red). You remove Fe^{3+}. What do you see?',['The red fades, because it shifts left','The red gets deeper, because it shifts right','No change','A gas forms'],'It shifts left to replace the Fe^{3+}, so red FeSCN^{2+} breaks up.'),
T('Change the pressure',`Count the moles of **gas** on each side. Higher pressure shifts the equilibrium to the side with **fewer** gas moles.
= N_2(g) + 3H_2(g) <=> 2NH_3(g)
4 mol of gas on the left, 2 on the right: higher pressure makes more NH_3.
If both sides have the same number, pressure has no effect on the position.`),
Q('b','H_2(g) + I_2(g) <=> 2HI(g). What does higher pressure do to the position?',['Nothing: 2 mol of gas on each side','Shifts it right','Shifts it left','Raises K_c'],'With equal gas moles, neither side lowers the pressure.'),
T('Change the temperature',`Heating favours the **endothermic** direction, cooling the **exothermic** one. ΔH is given for the forward reaction.
This is the only change that alters K_c:
- Forward exothermic: heating lowers K_c.
- Forward endothermic: heating raises K_c.
! Saying that pressure or concentration changes K_c. Only temperature does.`),
Q('c','N_2 + 3H_2 <=> 2NH_3, ΔH = −92 kJ mol^{-1}. You raise the temperature. What happens?',['It shifts left and K_c falls','It shifts right and K_c rises','It shifts left and K_c stays the same','It shifts right and K_c stays the same'],'Forward is exothermic, so heating favours the reverse reaction. Less product means a smaller K_c.'),
T('Try it yourself',`Pick a change and watch the mixture settle again.
= N_2O_4(g) colourless <=> 2NO_2(g) brown
ΔH = +54 kJ mol^{-1}. The two temperatures are 100 °C and 142 °C.`,'explore'),
Q('d','What does a catalyst do to an equilibrium?',['It is reached sooner, but the position is the same','It shifts right','K_c rises','It shifts to the side with fewer moles'],'Both directions speed up equally.'),
W('e','2SO_2(g) + O_2(g) <=> 2SO_3(g). Predict and explain the effect of raising the pressure on the yield of SO_3.',['There are 3 mol of gas on the left and 2 mol on the right.','The equilibrium shifts to the side with fewer gas moles, to counteract the rise in pressure.','So it shifts to the right and the yield of SO_3 increases.'])]),

lesson('e-yield','Yield and best conditions',[
T('Percentage yield',`= % yield = {actual yield//theoretical yield} × 100 %
- **Theoretical yield**: what you would get if all the limiting reactant turned into product.
- **Actual yield**: what you really get.
A reversible reaction never gives 100 %, because some reactant is always left.`),
T('Worked example',`6.0 g of ethanoic acid (M = 60.06 g mol^{-1}) with excess ethanol gives 5.3 g of ethyl ethanoate (M = 88.12 g mol^{-1}).
1. n(acid) = {6.0//60.06} = 0.0999 mol
2. Ratio 1 : 1, so the theoretical yield is 0.0999 × 88.12 = 8.80 g
3. {5.3//8.80} × 100 % = **60 %**`),
N('a','A synthesis should give 12.5 g of ester but gives 8.0 g. What is the percentage yield?',64,.5,'%','{8.0//12.5} × 100 % = 64 %.'),
T('How to raise the yield',`1. **Temperature**: low if making the product is exothermic, high if it is endothermic.
2. **Pressure**: high if the product side has fewer gas moles, low if it has more.
3. **Concentration**: use an excess of a cheap reactant, or remove the product as it forms.
4. **Catalyst**: does not change the yield. It only saves time.`),
Q('b','2SO_2(g) + O_2(g) <=> 2SO_3(g), ΔH = −196 kJ mol^{-1}. Which conditions give the best yield?',['Low temperature, high pressure','High temperature, high pressure','Low temperature, low pressure','High temperature, low pressure'],'Forward is exothermic (low temperature) and goes from 3 to 2 mol of gas (high pressure).'),
Q('c','Why do factories still use a fairly high temperature for this reaction?',['At a low temperature the reaction is too slow','It gives a better yield','It raises K_c','It removes the SO_3'],'It is a compromise: a lower yield, but reached in a useful time. A catalyst helps to keep the temperature down.'),
T('Watch the direction',`= 2NH_3(g) <=> N_2(g) + 3H_2(g)   ΔH = +92 kJ mol^{-1}
Here NH_3 is on the **left**. Making more NH_3 means favouring the reverse reaction: exothermic, fewer gas moles, so low temperature and high pressure.
! Reading “forward” as “the direction I want”. Check which side the product is on.`)]),

lesson('e-prac','Equilibrium in the lab',[
T('Brown gas in a tube',`= N_2O_4(g) colourless <=> 2NO_2(g) brown   ΔH > 0
| You do | You see | Why |
| Heat | darker brown | endothermic direction, right |
| Cool in ice | paler | exothermic direction, left |
| Compress | darker at once, then a little paler | first everything is closer together, then it shifts to fewer gas moles |`),
Q('a','A sealed tube of NO_2 and N_2O_4 goes into ice. What do you see?',['It gets paler','It gets darker brown','No change','A white solid forms'],'Cooling favours the exothermic direction, back to colourless N_2O_4.'),
T('Measuring K_c by colour',`FeSCN^{2+} is blood red, so its colour shows its concentration. Two solutions look the same from above when
= c_1h_1 = c_2h_2
where h is the height of liquid the light passes through. Compare each tube with a reference of known concentration.`),
N('b','The reference has [FeSCN^{2+}] = 2.0 × 10^{-4} mol dm^{-3} and matches a tube when h(reference) = 3.0 cm and h(tube) = 5.0 cm. What is [FeSCN^{2+}] in the tube? Answer in ×10^{-4} mol dm^{-3}.',1.2,.02,'× 10^{-4} mol dm^{-3}','c = {2.0 × 10^{-4} × 3.0//5.0} = 1.2 × 10^{-4} mol dm^{-3}.'),
T('Then subtract',`In the tubes the reaction is **not** complete, so find what is left:
= [Fe^{3+}]_{eq} = [Fe^{3+}]_{start} − [FeSCN^{2+}]_{eq}
and the same for SCN^-. Then
= K_c = {[FeSCN^{2+}]//[Fe^{3+}][SCN^-]}
Different tubes give about the same K_c, even though they started differently. That is the point of the experiment.
! Putting the starting concentrations into K_c. Subtract what has reacted first.`),
Q('c','Why is SCN^- in large excess in the reference solution?',['So that practically all the Fe^{3+} becomes FeSCN^{2+}','To make the solution colourless','To raise K_c','To keep it cold'],'Then [FeSCN^{2+}] in the reference is simply the starting [Fe^{3+}].')])
]);
