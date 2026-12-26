/* Local, deterministic NTPC drills. Original questions and linked past-paper references stay separate. */
(function(){
'use strict';
const D=window.CGL_DATA, topics=[], chapters=[], fields=['Reasoning','General Awareness','Mathematics'];
let ch;
const chapter=(id,name,subject=2)=>{ch={id,name,subject,topics:[]};chapters.push(ch)};
function topic(id,name,make){
 const t={id,name,chapter:ch.id,subject:ch.subject,make,refs:[]};
 ch.topics.push(t);topics.push(t)
}
function shuffle(a,s){
 a=a.slice();let x=s+12345;
 for(let i=a.length-1;i>0;i--){x=(Math.imul(x,1664525)+1013904223)>>>0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const ratio=(a,b)=>a/gcd(a,b)+' : '+b/gcd(a,b);
const fmt=x=>typeof x==='number'?String(+x.toFixed(4)):String(x);
function question(t,i,stem,key,why,choices,figure){
 const y=fmt(key), seed=Array.from(t.id).reduce((n,c)=>n*31+c.charCodeAt(0)|0,17)+i*851;
 if(!choices){
   const step=key>=2000?100:key>=300?20:key>=50?5:Number.isInteger(key)?1:.25;
   choices=shuffle([step,-step,step*2,-step*2,step*3,step*4,-step*4,step*5,step*6,step*7],seed).map(v=>key+v).filter(v=>key<0||v>=0)
 }
 let pool=[...new Set(choices.map(fmt).filter(v=>v!==y))];
 if(pool.length<3)throw Error(t.id+' options '+i+' '+stem);
 const options=shuffle(pool,seed+11).slice(0,3);
 // Each block of four has one correct answer per position.
 const answer=shuffle([0,1,2,3],seed-i*851+Math.floor(i/4)*947)[i%4];
 options.splice(answer,0,y);
 return {id:'rrb1-'+t.id+'-'+i,subject:D.subjects[t.subject],topic:t.name,question:stem,options,answer,explanation:why+' Answer: '+y+'.',diagram:figure}
}
function drills(id,name,patterns){
 topic(id,name,(t,i)=>{
  const j=i%patterns.length,n=Math.floor(i/patterns.length),k=n+2;
  return question(t,i,...patterns[j](k,n,i))
 })
}
const trip=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[12,35,37],[9,40,41],[28,45,53]];
function shape(id,name,patterns){
 drills(id,name,patterns.map(fn=>(k,n,i)=>{const v=fn(k,n,i);v[4]=id;return v}))
}
chapter('plane','Mensuration 2D');
shape('triangle','Triangle',[
 k=>['A triangle has a base of '+(4*k)+' cm and a perpendicular height of '+(k+3)+' cm. Find its area in cm².',2*k*(k+3),'Halve the product of base and height.'],
 k=>['A triangle covers '+(6*k*k)+' cm². Its base is '+(3*k)+' cm. Find the altitude in cm.',4*k,'Altitude = twice the area divided by the base.'],
 k=>['Find the area in cm² of a triangle with sides '+[3*k,4*k,5*k].join(', ')+' cm.',6*k*k,'The sides are in the 3 to 4 to 5 ratio. The two shorter sides meet at 90°. Halve their product.'],
 k=>['An isosceles triangle has equal sides of '+5*k+' cm and a base of '+6*k+' cm. Find its area in cm².',12*k*k,'The altitude halves the base. Use the 3-4-5 triangle to get a height of '+4*k+' cm.'],
 k=>['The sides of a triangle are '+[13*k,14*k,15*k].join(', ')+' cm. What is its area in cm²?',84*k*k,'Use Heron’s formula. The semiperimeter is '+21*k+' and the three differences are '+[8*k,7*k,6*k].join(', ')+'. Take the square root of their product with the semiperimeter.'],
 k=>['An equilateral triangle has side '+2*k+' cm. Its area is m√3 cm². Find m.',k*k,'Divide the squared side by 4 to find the coefficient of √3.'],
 k=>['Two triangles share a base. Their heights are in the ratio '+k+' to '+(k+1)+'. If the first has area '+(15*k)+' cm², find the second area in cm².',15*(k+1),'Areas on the same base are proportional to heights.'],
 k=>['A right triangle has legs '+(3*k)+' and '+(4*k)+' cm. Find its inradius in cm.',k,'For a right triangle the inradius is half the sum of the legs minus half the hypotenuse.']
]);
shape('square','Square',[
 k=>['A square has perimeter '+8*k+' m. Find its area in m².',4*k*k,'Divide the perimeter by four, then square the side.'],
 k=>['The diagonal of a square is '+2*k+' cm. What is the area in cm²?',2*k*k,'Area = diagonal squared divided by two.'],
 k=>['What is the perimeter in metres of a square plot of area '+(k+10)**2+' m²?',4*(k+10),'Take the square root, then multiply by four.'],
 k=>['Each side of a square grows by '+k*5+'%. Find the percentage increase in area.',10*k+k*k/4,'For a side increase of p%, the area increases by (2p + p²/100)%.'],
 k=>['A path '+k+' m wide is laid inside a square of side '+10*k+' m along all four edges. Find the path area in m².',36*k*k,'Subtract the inner square with side '+8*k+' m from the outer square.'],
 k=>['How many square tiles with side 25 cm will cover a square floor with side '+k+' m without gaps?',16*k*k,'Each edge takes '+4*k+' tiles. Square this count.']
]);
shape('rectangle','Rectangle',[
 k=>['A rectangle is '+(k+9)+' m by '+k+' m. Find the fencing cost at ₹15 per metre.',30*(2*k+9),'Fencing uses the perimeter, twice the sum of length and breadth.'],
 k=>['A rectangle has perimeter '+14*k+' cm. Its sides are in the ratio 4 to 3. Find the area in cm².',12*k*k,'The semiperimeter represents 7 parts. Multiply 4 parts by 3 parts.'],
 (k,n)=>{let [a,b,c]=trip[n];return ['A rectangular field has diagonal '+c+' m and width '+a+' m. Find its length in metres.',b,'Find the square root of the difference between the diagonal squared and the width squared.']},
 k=>['A rectangle of area '+(9*k*(k+3))+' cm² has breadth '+3*k+' cm. Find its perimeter in cm.',2*(6*k+9),'Divide area by breadth for length, then double the sum of the sides.'],
 k=>['Length rises by '+10*k+'% and width falls by 10%. Find the percentage increase in area.',9*k-10,'Multiply the two change factors (1 + '+k+'/10) and 0.9, then compare with 1.'],
 k=>['A '+9*k+' m by '+5*k+' m lawn has a uniform outer path of width '+k+' m. Find the path area in m².',32*k*k,'Add twice the width to each dimension and subtract the lawn area.']
]);
shape('parallelogram','Parallelogram',[
 k=>['Adjacent angles differ by '+(10*k+6)+'°. Find the smaller angle in degrees.',87-5*k,'Adjacent angles sum to 180°. Subtract the difference, then halve.'],
 k=>['One angle equals four fifths of its adjacent angle, less '+9*k+'°. Find the larger angle in degrees.',100+5*k,'Add the offset back to 180°, then take 5/9 of that sum.'],
 k=>['A parallelogram has base '+(20+k)+' cm, side '+(10+k)+' cm and height '+(7+k)+' cm perpendicular to the base. Find its area in cm².',(20+k)*(7+k),'Use base times perpendicular height. The sloping side is unnecessary.'],
 k=>['A parallelogram has area '+(3*(k+6)**2)+' cm². Its base is three times its height. Find the height in cm.',k+6,'Divide the area by 3 and take the square root.'],
 k=>['The diagonals AC and BD intersect at O. If AO = '+(k+7)+' cm and BO = '+(k+3)+' cm, find AC + BD in cm.',4*k+20,'The diagonals bisect each other. Double AO + BO.'],
 k=>['A parallelogram with sides '+4*k+' and '+5*k+' cm has an included angle of 30°. Find the area in cm².',10*k*k,'Use ab sin 30°. The sine of 30° is one half.'],
 k=>['The side lengths are '+3*k+' cm and '+5*k+' cm. The height on the longer base is '+(3*k-3)+' cm. Find the height on the shorter base in cm.',5*(k-1),'Both base-height products equal the same area.'],
 k=>['Opposite angles measure (7x − '+(2*k+16)+')° and 5x°. Find x.',k+8,'Set the opposite angles equal, then divide the constant by 2.']
]);
shape('rhombus','Rhombus',[
 k=>['The diagonals of a rhombus are '+6*k+' and '+8*k+' cm. Find its area in cm².',24*k*k,'Area is half the product of the diagonals.'],
 k=>['A rhombus has diagonals '+6*k+' and '+8*k+' cm. Find its perimeter in cm.',20*k,'The half diagonals form perpendicular legs. Each side is '+5*k+' cm.'],
 k=>['A rhombus has side '+13*k+' cm and one diagonal '+10*k+' cm. Find the other diagonal in cm.',24*k,'Half diagonals give a right triangle proportional to 5, 12, 13. Double the missing leg.'],
 k=>['A rhombus has area '+20*k*k+' cm² and one diagonal '+4*k+' cm. Find the other diagonal in cm.',10*k,'Double the area and divide by the given diagonal.'],
 k=>['Find the area in cm² of a rhombus with side '+4*k+' cm and an acute angle of 30°.',8*k*k,'Multiply the squared side by sin 30°, which is 0.5.'],
 k=>['The perimeter is '+20*k+' m and the perpendicular height is '+3*k+' m. What is the area of this rhombus in m²?',15*k*k,'Divide the perimeter by four to get the base. Multiply by the height.']
]);
shape('trapezium','Trapezium',[
 k=>['Parallel sides of a trapezium are '+(k+6)+' and '+(k+12)+' cm. Their separation is '+k+' cm. Find its area in cm².',(k+9)*k,'Multiply the average of the parallel sides by their separation.'],
 k=>['A trapezium covers '+(12*k)+' m². Its parallel sides are 10 m and 14 m. Find its height in m.',k,'Divide the area by the average of the bases, 12.'],
 k=>['The area of a trapezium is '+10*k*k+' cm², height '+2*k+' cm and shorter base '+3*k+' cm. Find the longer base in cm.',7*k,'Double the area, divide by height, then subtract the short base.'],
 k=>['An isosceles trapezium has bases '+6*k+' and '+12*k+' m. Each leg is '+5*k+' m. Find its area in m².',36*k*k,'Half the difference of bases and the leg give a 3-4-5 triangle. Height is '+4*k+' m.']
]);
shape('circle','Circle',[
 k=>['Find the area in cm² of a circle of diameter '+14*k+' cm. Use π = 22/7.',154*k*k,'Halve the diameter before using πr².'],
 k=>['A wheel has radius '+7*k+' cm. How far in cm does it travel in 15 complete rotations? Use π = 22/7.',660*k,'One turn covers 2πr. Multiply by 15.'],
 k=>['A circle has circumference '+44*k+' m. Find its area in m². Use π = 22/7.',154*k*k,'Divide the circumference by 2π and use πr².'],
 k=>['The area of a circle is '+154*k*k+' cm². Find its diameter in cm. Use π = 22/7.',14*k,'Divide the area by π, take the square root and double it.'],
 k=>['A circular ring has radii '+(k+1)*7+' cm and '+7*k+' cm. Find its area in cm². Use π = 22/7.',154*(2*k+1),'Multiply the difference of the squared radii by π.']
]);
shape('sector','Sectors & semicircles',[
 k=>['A semicircle has radius '+7*k+' cm. Find the perimeter including the diameter in cm. Use π = 22/7.',36*k,'Add πr and 2r.'],
 k=>['Find the area in cm² of a quadrant of radius '+14*k+' cm. Use π = 22/7.',154*k*k,'Take one quarter of πr².'],
 k=>['A sector has central angle 60° and radius '+21*k+' m. Find its arc length in metres. Use π = 22/7.',22*k,'Take one sixth of the circumference.'],
 k=>['A sector of radius '+21*k+' cm subtends 120°. Find its area in cm². Use π = 22/7.',462*k*k,'Take one third of πr².']
]);
chapter('solid','Mensuration 3D');
function solids(id,name,formulas){
 drills(id,name,formulas.map(([ask,desc,fn,hint])=>k=>['For a '+name.toLowerCase()+' with '+desc(k)+', find '+ask+'.'+(['cube','cuboid'].includes(id)?'':' Use π = 22/7.'),fn(k),hint]))
}
const edge=k=>'edge '+k+' cm',box=k=>'dimensions '+[k,2*k,3*k].join(' × ')+' cm',cy=k=>'radius '+7*k+' cm and height '+3*k+' cm',co=k=>'radius '+7*k+' cm and height '+24*k+' cm',ra=k=>'radius '+21*k+' cm';
solids('cube','Cube',[['volume in cm³',edge,k=>k**3,'Cube the edge.'],['total surface area in cm²',edge,k=>6*k*k,'There are six square faces.'],['lateral area in cm²',edge,k=>4*k*k,'Sum four square faces.'],['the sum of all edge lengths in cm',edge,k=>12*k,'There are 12 equal edges.']]);
solids('cuboid','Cuboid',[['volume in cm³',box,k=>6*k**3,'Multiply the three dimensions.'],['total surface area in cm²',box,k=>22*k*k,'Double the sum of the three pairwise products.'],['the sum of all edge lengths in cm',box,k=>24*k,'Each dimension occurs four times.'],['the square of the space diagonal in cm²',box,k=>14*k*k,'Add the squares of all three dimensions.']]);
solids('cylinder','Cylinder',[['volume in cm³',cy,k=>462*k**3,'Use πr²h.'],['curved area in cm²',cy,k=>132*k*k,'Use 2πrh.'],['total surface area in cm²',cy,k=>440*k*k,'Use 2πr(r + h).'],['height in cm',k=>'volume '+154*k**3+' cm³ and radius '+7*k+' cm',k=>k,'Divide volume by πr².']]);
solids('cone','Cone',[['volume in cm³',co,k=>1232*k**3,'Use πr²h/3.'],['slant height in cm',co,k=>25*k,'Radius, height and slant height are proportional to 7, 24 and 25.'],['curved area in cm²',co,k=>550*k*k,'Use πrl with slant height '+ 'equal to 25/7 of the radius.'],['total surface area in cm²',co,k=>704*k*k,'Use πr(l + r). The slant height is 25/7 of the radius.']]);
for(const half of [false,true])solids(half?'hemisphere':'sphere',half?'Hemisphere':'Sphere',[
 ['volume in cm³',ra,k=>(half?19404:38808)*k**3,half?'Use 2πr³/3.':'Use 4πr³/3.'],
 ['total area in cm²',ra,k=>(half?4158:5544)*k*k,half?'Include the base. Use 3πr².':'Use 4πr².'],
 ['radius in cm',k=>'volume '+(half?19404:38808)*k**3+' cm³',k=>21*k,half?'Take the cube root of 3V/(2π).':'Take the cube root of 3V/(4π).'],
 ['the area in cm² of its largest circular cross section',ra,k=>1386*k*k,'The largest section passes through the centre. Use πr².']
]);
chapter('numbers','Number system');
drills('divisibility','Divisibility & remainders',[
 k=>[`Find the least number to add to ${45*k+4} to obtain a multiple of 9.`,5,'The remainder is 4. Subtract it from 9.'],
 k=>[`Find the largest three-digit number that gives remainder ${k} on division by both 12 and 18.`,972+k,'The LCM is 36. Take the largest multiple of 36 below 1000 minus the remainder, then add the remainder.'],
 k=>[`What is the remainder when ${17*k+3} × ${17*k+5} is divided by 17?`,15,'Reduce each factor first. The product of the two remainders is 3 × 5.'],
 k=>[`Find the smallest digit x such that 4${k}x3 is divisible by 9.`,(18-7-k)%9,'Choose x to make the digit sum a multiple of 9.']
]);
drills('hcf','HCF & LCM',[
 k=>[`What is the largest length in metres that divides both ${14*k} m and ${35*k} m exactly?`,7*k,'Find the HCF. After removing the common factor the ratio is 2 to 5.'],
 k=>[`Bells ring together now and every ${4*k}, ${6*k} and ${9*k} seconds respectively. After how many seconds will they next coincide?`,36*k,'Take the LCM. After removing the common factor the periods are 4, 6 and 9.'],
 k=>[`Two positive integers have HCF ${k} and LCM ${35*k}. One is ${5*k}. Find the other.`,7*k,'Product of the two integers equals HCF × LCM.'],
 k=>[`A divisor leaves the same remainder for ${4*k+1}, ${7*k+1} and ${12*k+1}. Find the greatest such divisor.`,k,'Take the HCF of successive differences.']
]);
drills('factors','Factors, squares & cubes',[
 k=>[`How many positive factors does ${2**k*9} have?`,3*(k+1),`Prime powers are 2^${k} and 3². Multiply their exponents after adding one to each.`],
 k=>[`Find the least positive multiplier that makes ${6*k*k} a perfect square.`,6,'Remove the square factor. Both 2 and 3 still have odd exponents.'],
 k=>[`What is the smallest positive integer that should multiply ${12*k**3} to make a perfect cube?`,18,'Ignore the cube factor. For 2² × 3, supply another 2 and two factors of 3.'],
 k=>[`How much must be subtracted from ${(20+k)**2+2*k} to reach the nearest smaller perfect square?`,2*k,`The next lower square is ${20+k}². Subtract it.`]
]);
drills('units','Unit digits & trailing zeros',[
 k=>[`Find the units digit of 7^${31+k}.`,[1,7,9,3][(31+k)%4],'Powers of 7 end in 7, 9, 3, 1 in a repeating cycle.',[0,1,3,7,9]],
 k=>[`How many trailing zeros does (${15*k})! have?`,3*k+Math.floor(15*k/25)+Math.floor(15*k/125),'Count multiples of 5, then additional factors from multiples of 25 and 125.'],
 k=>[`Find the units digit of 3^${k+12} + 5^${k}.`,([1,3,9,7][k%4]+5)%10,'Powers of 3 cycle through 3, 9, 7, 1. Every positive power of 5 ends in 5.',[0,2,4,6,8]],
 k=>[`How many zeros appear at the end of 2^${k+4} × 5^${k+1} × 3³?`,k+1,'One 2 and one 5 make a ten. Count pairs using the smaller exponent.']
]);
chapter('simplify','Simplification');
drills('bodmas','BODMAS',[
 k=>[`Evaluate ${k*24} ÷ 6 × 3 − (15 − ${k}).`,13*k-15,'Solve the brackets, then carry out division and multiplication from left to right.'],
 k=>[`Simplify ${k*16} − [24 ÷ (7 − 3) + ${k}²].`,16*k-6-k*k,'The bracket contains 6 plus the square. Subtract both terms.'],
 k=>[`Evaluate √${(k*7)**2} + ∛${(k+1)**3} × 4.`,11*k+4,'Take the roots first. Multiply only the cube root by 4.'],
 k=>[`Find x if 3 × [x + ${k+3}] − 4 = ${12*k+5}.`,3*k,'Add 4, divide by 3, then subtract the constant inside the bracket.']
]);
drills('fractions','Fractions',[
 k=>[`If 3/5 of a number is ${15*k}, find 7/10 of the number.`,17.5*k,'Recover the whole by multiplying by 5/3. Then multiply by 7/10.'],
 k=>[`After spending 1/4 of a sum and then 1/3 of the rest, ₹${240*k} remains. Find the initial sum in rupees.`,480*k,'The remaining fraction is 3/4 × 2/3 = 1/2.'],
 k=>[`Find the numerator of ${3*k+1}/${3*k} − 1/${3*k} + 1/${k+1} in lowest terms.`,k+2,'The first difference equals one. Add the unit fraction.'],
 k=>[`How many pieces of length 3/8 m can be cut from a ribbon ${9*k} m long?`,24*k,'Divide by 3/8 by multiplying by 8/3.']
]);
drills('decimals','Decimals',[
 k=>[`Evaluate ${fmt(k*0.72)} ÷ 0.03 + 0.5.`,24*k+.5,'Multiply dividend and divisor by 100 first.'],
 k=>[`Find the positive square root of ${fmt((k+12)**2/100)}.`,(k+12)/10,'Write the decimal as a fraction with denominator 100 and take both roots.'],
 k=>[`How many 0.125 L bottles can be completely filled with ${fmt(1.5*k)} litres?`,12*k,'Each bottle holds 1/8 litre. Multiply litres by 8.'],
 k=>[`Find 0.25 × ${k*8} + 0.04 × ${25*k}.`,3*k,'Use 0.25 = 1/4 and 0.04 = 1/25.']
]);
drills('indices','Surds & indices',[
 k=>[`Find x if 2^x × 8 = ${2**(k+3)}.`,k,'Write both sides as powers of 2 and equate exponents.'],
 k=>[`If √${3*k*k} + √${3*(k+1)**2} = a√3, find a.`,2*k+1,'Take square factors out of the radicals and add the coefficients.'],
 k=>[`Evaluate (√${k+11} + √${k}) × (√${k+11} − √${k}).`,11,'Conjugates multiply to the difference of the squares.'],
 k=>[`If 9^${k} ÷ 3³ = 3^x, find x.`,2*k-3,'Rewrite 9 as 3², then subtract the denominator exponent.']
]);
chapter('ratios','Ratio & proportion');
drills('ratio','Sharing & combined ratios',[
 k=>[`₹${14*k*20} is divided in the ratio 3 : 5 : 6. How many rupees MORE does the largest share receive than the smallest?`,60*k,'Divide by 14 to get one part. The difference is three parts.'],
 k=>[`A : B = ${k} : 3 and B : C = 2 : 5. If C = 45, find A.`,6*k,'C gives B = 18. Then multiply 18 by the first ratio.'],
 k=>[`Two numbers in the ratio 5 : 8 differ by ${9*k}. Find their sum.`,39*k,'The difference is three parts and the sum is thirteen parts.'],
 k=>[`Boys and girls are in the ratio 4 : 3. After ${k} more girls join it becomes 1 : 1. Find the initial total.`,7*k,'The gap of one part equals the number who joined. The original total was seven parts.']
]);
drills('proportion','Direct & inverse proportion',[
 k=>[`Find the fourth proportional to ${2*k}, ${5*k} and ${6*k}.`,15*k,'Multiply the second term by the third and divide by the first.'],
 k=>[`Find the mean proportional between ${4*k} and ${9*k}.`,6*k,'Take the positive square root of the product.'],
 k=>[`If ${3*k} identical pumps empty a tank in 20 hours, how many pumps will do it in 12 hours?`,5*k,'Pump count × hours is constant.'],
 k=>[`Printing ${7*k} copies costs ₹${21*k*k}. At the same rate what will 12 copies cost in rupees?`,36*k,'Divide cost by copies and multiply by 12.']
]);
drills('mixture','Mixtures & alligation',[
 k=>[`A ${8*k} L mixture contains milk and water in the ratio 5 : 3. How many litres of water should be added for equal quantities?`,2*k,'Water must increase by two of the eight original parts.'],
 k=>[`A solution of ${50*k} L is 30% salt by volume. How many litres of water must be added to reduce it to 20%?`,25*k,'Salt stays fixed. Divide the salt volume by 0.2 and subtract the initial volume.'],
 k=>[`Rice at ₹40/kg and ₹60/kg is blended to get ${5*k} kg at ₹48/kg. Find the weight of the dearer rice in kg.`,2*k,'The dearer fraction is (48 − 40)/(60 − 40).'],
 k=>[`A vessel has ${25*k} litres of pure juice. Replace one fifth with water twice, mixing each time. How much juice remains in litres?`,16*k,'The remaining juice fraction is (4/5)².']
]);
drills('partnership','Partnership',[
 k=>[`A invests ₹${500*k} and B invests ₹1500 for equal periods. Their profit is ₹${400*(k+3)}. Find A’s share in rupees.`,400*k,'Divide the profit in the capital ratio.'],
 k=>[`Two partners invest for 12 and ${k} months respectively at equal capital. Their total profit is ₹${250*(12+k)}. Find the second share in rupees.`,250*k,'With equal capital the shares are proportional to time.'],
 k=>[`A invests ₹3000 for ${2*k} months and B ₹2000 for ${3*k} months. What is B’s share of ₹${1200*k} profit?`,600*k,'Both products of capital and time are equal. Halve the profit.'],
 k=>[`A gets 10% of ₹${1000*k} profit as a fee. The rest is split equally between A and B. How much does A receive in all, in rupees?`,550*k,'A receives 10% plus half of the remaining 90%.']
]);
chapter('commercial','Percentages, profit & loss');
drills('percent','Percentages',[
 k=>[`A price increases by ${5*k}% then falls by the same percentage. Find the net decrease in percent.`,k*k/4,'Successive equal and opposite changes give a loss of p²/100 percent.'],
 k=>[`${5*k}% of a number is ${15*k*k}. Find the number.`,300*k,'Divide by the percentage as a decimal.'],
 k=>[`After a 20% cut, a salary is ₹${2400*k}. Find the original salary.`,3000*k,'The new value is 80% of the original. Divide by 0.8.'],
 k=>[`A candidate gets 55% of ${2000*k} valid votes in a two-person election. Find the winning margin.`,200*k,'The other candidate has 45%. The difference is 10% of all valid votes.']
]);
drills('profit','Profit & loss',[
 k=>[`An article sold for ₹${125*k} gives a gain of 25%. Find its cost price in rupees.`,100*k,'Selling price is 125% of cost price.'],
 k=>[`A trader sells two items at ₹${240*k} each, gaining 20% on one and losing 20% on the other. Find the net loss in rupees.`,20*k,'Find the costs separately by dividing by 1.2 and 0.8. Compare their sum with total sales.'],
 k=>[`Selling at ₹${80*k} gives a 20% loss. Find the selling price in rupees for a 15% gain.`,115*k,'Divide by 0.8 for cost, then multiply by 1.15.'],
 k=>[`An item costs ₹${400*k} with extra transport of ₹${20*k}. It sells for ₹${504*k}. Find the gain percent.`,20,'Add transport to cost before computing gain divided by total cost.']
]);
drills('discount','Marked price & discounts',[
 k=>[`A shop offers successive discounts of 10% and ${5*k}%. Find the equivalent single discount in percent.`,10+4.5*k,'Add the rates and subtract their product divided by 100.'],
 k=>[`After a 25% discount an item sells for ₹${150*k}. Find the marked price in rupees.`,200*k,'The selling price represents three quarters of the marked price.'],
 k=>[`A shop marks an item costing ₹${250*k} up by 40% and gives 20% off. Find its profit in rupees.`,30*k,'The selling price factor is 1.4 × 0.8 = 1.12.'],
 k=>[`At a price of ₹${500*k}, a buyer gets 10% off and then pays 12% tax. Find the final bill in rupees.`,504*k,'Multiply by 0.90, then 1.12.']
]);
chapter('interest','Interest');
drills('si','Simple interest',[
 k=>[`Find simple interest in rupees on ₹${2500*k} at 8% per year for 18 months.`,300*k,'Use PRT/100 with T = 1.5 years.'],
 k=>[`A principal earns ₹${120*k} simple interest at 6% annually in 4 years. Find it in rupees.`,500*k,'Total interest is 24% of the principal.'],
 k=>[`₹4000 becomes ₹${4000+120*k} in 3 years at simple interest. Find the annual rate in percent.`,k,'Subtract the principal, then divide the interest by three times the principal and multiply by 100.'],
 k=>[`Find the years needed for ₹3000 to earn ₹${150*k} at 5% simple interest per year.`,k,'Each year earns ₹150. Divide total interest by 150.']
]);
drills('ci','Compound interest',[
 k=>[`Find the compound interest on ₹${1000*k} at 10% annually for two years with annual compounding.`,210*k,'Two years give a multiplier of 1.21. Subtract the original principal.'],
 k=>[`Find the difference in rupees between annual compound and simple interest on ₹${2500*k} at 8% per year for two years.`,16*k,'Interest on interest is P × 0.08².'],
 k=>[`A town has ${4000*k} people and grows 5% annually. Find its population after two years.`,4410*k,'Multiply the original by 1.05 twice.'],
 k=>[`Find the amount in rupees on ₹${10000*k} at 12% per annum compounded half-yearly for one year.`,11236*k,'Use two periods at 6% each. Multiply by 1.06².']
]);

chapter('work','Time & work');
drills('workrate','Work rates & efficiency',[
 k=>[`A and B finish a job separately in ${3*k} and ${6*k} days. How many days together?`,2*k,'Add the daily fractions and take the reciprocal.'],
 k=>[`Together two people take ${2*k} days. A alone needs ${3*k} days. How many days would B take alone?`,6*k,'Subtract A’s daily fraction from the combined fraction and invert.'],
 k=>[`A works twice as fast as B. They finish together in ${2*k} days. How many days would A alone take?`,3*k,'A contributes two thirds of the combined rate, so multiply the time by 3/2.'],
 k=>[`A can finish a job in ${4*k} days. After A works alone for ${k} days, B finishes the rest in 9 days. How many days for B to do the entire job?`,12,'A completes one quarter. Divide B’s 9 days by three quarters.']
]);
drills('workers','Workers, wages & man-days',[
 k=>[`${5*k} workers finish a road in 18 days. After 6 days, ${k} leave. How many further days are needed at equal rates?`,15,'The remaining work equals the original team’s 12 days. Multiply by 5/4.'],
 k=>[`8 workers working 6 hours per day take ${5*k} days. How many days for 10 similar workers at 8 hours per day?`,3*k,'Total worker-hours stay constant. Divide by 80.'],
 k=>[`A and B finish a contract for ₹${700*k}. Their efficiencies are in the ratio 4 : 3. For equal working time, how many rupees should B get?`,300*k,'B does three sevenths of the work.'],
 k=>[`${3*k} workers make ${24*k} chairs in four days. How many chairs can ${5*k} such workers make in three days?`,30*k,'Output per worker per day is two chairs.']
]);
drills('pipes','Pipes & cisterns',[
 k=>[`A tap fills a tank in ${2*k} hours and a drain empties it in ${3*k}. Find the filling time in hours with both open.`,6*k,'Subtract the drain’s hourly fraction from the tap’s.'],
 k=>[`Two inlets take ${4*k} and ${12*k} minutes alone. Find their combined filling time in minutes.`,3*k,'Add the rates using the larger time as common denominator.'],
 k=>[`A tank fills in ${3*k} hours but a leak increases this to ${4*k} hours. In how many hours would the leak alone empty it?`,12*k,'Subtract the slower net rate from the inlet rate, then invert.'],
 k=>[`A tap fills ${30*k} L per minute and a drain removes ${10*k} L per minute. How many minutes to fill an empty ${100*k*k} L tank?`,5*k,'Divide capacity by the net flow per minute.']
]);
chapter('motion','Time, speed & distance');
drills('speed','Speed & average speed',[
 k=>[`Convert ${18*k} km/h to m/s.`,5*k,'Multiply by 5/18.'],
 k=>[`A car travels equal distances at ${4*k} and ${12*k} km/h. Find average speed in km/h.`,6*k,'For equal distances use twice the product divided by the sum of speeds.'],
 k=>[`Going at 60 instead of 40 km/h saves ${10*k} minutes. Find the distance in km.`,20*k,'Each kilometre saves half a minute.'],
 k=>[`Two riders start ${35*k} km apart and travel towards each other at 15 and 20 km/h. How many hours until they meet?`,k,'Use the sum of the speeds as the closing speed.']
]);
drills('trains','Trains',[
 k=>[`A train at 72 km/h crosses a pole in ${k+8} seconds. Find its length in m.`,20*(k+8),'Convert to 20 m/s and multiply by seconds.'],
 k=>[`A ${20*k} m train at 54 km/h passes a ${40*k} m bridge in how many seconds?`,4*k,'Divide the sum of lengths by 15 m/s.'],
 k=>[`Two trains of lengths ${20*k} m and ${30*k} m approach at 36 and 54 km/h. Find crossing time in seconds.`,2*k,'Divide total length by their relative speed of 25 m/s.'],
 k=>[`Two trains move in the same direction at 90 and 54 km/h. Their lengths are ${15*k} m and ${25*k} m. How many seconds to completely overtake from first contact?`,4*k,'The speed difference is 10 m/s. Use both lengths.']
]);
drills('boats','Boats & streams',[
 k=>[`The downstream and upstream speeds are ${6*k} and ${4*k} km/h. Find the current speed in km/h.`,k,'Halve the difference in speeds.'],
 k=>[`A boat covers ${24*k} km downstream in 3 hours and the same distance upstream in 6 hours. Find its still-water speed in km/h.`,6*k,'Average the downstream and upstream speeds.'],
 k=>[`A boat travels at ${3*k} km/h in still water against a current of ${k} km/h. Find the upstream time in hours for ${6*k*k} km.`,3*k,'Divide the distance by the difference in speeds.'],
 k=>[`A boat travels at 15 km/h in still water and the current is 3 km/h. How many hours for ${36*k} km out downstream and back?`,5*k,'Add time at 18 km/h to time at 12 km/h.']
]);
chapter('stats','Averages & statistics');
drills('average','Averages',[
 k=>[`The average of 12 scores is ${25+k}. Replacing one score of 18 with 42 changes it to what value?`,27+k,'Add the change in sum divided by 12 to the old average.'],
 k=>[`${2*k} pupils average 40 marks and ${k} others average 70. Find the pooled mean.`,50,'Weight the means in the ratio 2 to 1.'],
 k=>[`The average of five consecutive odd integers is ${2*k+11}. Find the largest.`,2*k+15,'The middle term equals the average. Add two steps of 2.'],
 k=>[`The average of 9 numbers is ${k+15}. Adding one number increases the average by 2. Find that number.`,k+35,'Subtract the original total from ten times the new mean.']
]);
drills('median','Median, mode & range',[
 k=>[`Find the median of ${[k+7,k,k+10,k+2,k+5].join(', ')}.`,k+5,'Sort the five observations and select the third.'],
 k=>[`Find the median of ${[k+3,k+10,k+4,k,k+9,k+1].join(', ')}.`,k+3.5,'After sorting, average the third and fourth values.'],
 k=>[`Which value is the mode of ${[k,k+1,k+2,k,k+3,k+1,k+1].join(', ')}?`,k+1,'Find the observation with the greatest frequency.'],
 k=>[`Find the range of ${[k+4,2*k+10,k+1,k+7].join(', ')}.`,k+9,'Subtract the smallest observation from the largest.']
]);
drills('variance','Variance & standard deviation',[
 k=>[`Find the population variance of ${k}, ${3*k}, ${k}, ${3*k}.`,k*k,'The mean is the midpoint. Each squared deviation equals the square of half the gap.'],
 k=>[`The standard deviation is ${k}. Each value is tripled and then increased by 5. Find the new standard deviation.`,3*k,'An additive shift has no effect. Scaling multiplies the standard deviation.'],
 k=>[`If the variance is ${(k+7)**2}, what is the standard deviation?`,k+7,'Take the nonnegative square root of the variance.'],
 k=>[`A data set has variance ${k}. Each observation is multiplied by 4. Find the new variance.`,16*k,'Variance scales by the square of the multiplier.']
]);
drills('di','Data interpretation',[
 k=>[`A pie chart represents ${360*k} tickets. How many tickets belong to a 72° sector?`,72*k,'Multiply the total by 72/360.'],
 k=>[`Visitors on Mon, Tue and Wed were ${[20*k,30*k,50*k].join(', ')} respectively. How many more visitors came on Wed than the daily average of Mon and Tue?`,25*k,'First average the first two days. Subtract from Wednesday.'],
 k=>[`A table shows 400 units produced in April and ${400+20*k} in May. Find the percent increase.`,5*k,'Divide the increase by April’s production and multiply by 100.'],
 k=>[`Sales in four zones were ${[50*k,20*k,10*k,40*k].join(', ')} units. Find the central angle in degrees for the largest zone on a pie chart.`,150,'Multiply the largest share of the total by 360°.']
]);
chapter('algebra','Algebra & ages');
drills('linear','Linear equations',[
 k=>[`If 5x − ${k+7} = ${4*k+3}, find x.`,k+2,'Add the constant to both sides and divide by 5.'],
 k=>[`If x + y = ${5*k+6} and x − y = ${k+2}, find x.`,3*k+4,'Add both equations, then halve the result.'],
 k=>[`If 3 pens and 2 books cost ₹${16*k} and 1 pen and 2 books cost ₹${12*k}, find one book’s price in rupees.`,5*k,'The difference buys two pens. Subtract the cost of one pen from the second bill and halve it.'],
 k=>[`Solve (x + 3)/4 = (x − ${k})/3 for x.`,9+4*k,'Cross multiply and collect the x terms.']
]);
drills('identities','Algebraic identities',[
 k=>[`If x + 1/x = ${k+1}, find x² + 1/x².`,(k+1)**2-2,'Square the given expression and subtract 2.'],
 k=>[`If a − b = ${k} and ab = 6, find a² + b².`,k*k+12,'Square the difference and add twice the product.'],
 k=>[`Find ${100+k}² − ${100-k}².`,400*k,'Multiply the difference of the numbers by their sum.'],
 k=>[`If a + b = ${k+4} and ab = 5, find a³ + b³.`,(k+4)**3-15*(k+4),'Use (a + b)³ − 3ab(a + b).']
]);
drills('quadratic','Quadratics',[
 k=>[`Find the larger root of x² − ${2*k+3}x + ${k*(k+3)} = 0.`,k+3,'Find two factors of the constant whose sum equals the middle coefficient in magnitude.'],
 k=>[`Find the sum of roots of 2x² − ${4*k+2}x + 1 = 0.`,2*k+1,'The sum of roots is −b/a.'],
 k=>[`Find the product of roots of 3x² − ${6*k+3}x + ${3*k} = 0.`,k,'The product of roots is c/a.'],
 k=>[`For x² − ${2*k}x + c = 0 to have equal roots, what must c be?`,k*k,'Set the discriminant b² − 4ac to zero.']
]);
drills('ages','Problems on ages',[
 k=>[`A mother is three times her daughter’s age. Their ages total ${4*(k+8)} years. How old is the daughter?`,k+8,'Divide the sum by four parts.'],
 k=>[`Two people are now in the age ratio 3 : 5. In ${k} years the ratio will be 2 : 3. Find the younger age today.`,3*k,'Write the ages as 3x and 5x. Add the same interval to each and cross multiply.'],
 k=>[`The average age of four people is ${20+k}. A fifth joins, raising the average by 3. Find the fifth age.`,35+k,'Subtract four times the old average from five times the new one.'],
 k=>[`${k} years ago, a father was four times as old as his son. Their age difference is 30. Find the son’s present age.`,10+k,'The gap remains 30. This was three times the son’s age then.']
]);
chapter('geometry','Geometry');
drills('lines','Lines, angles & polygons',[
 k=>[`Find the supplement in degrees of an angle of ${7*k}°.`,180-7*k,'Supplementary angles add to 180°.'],
 k=>[`Find the interior angle sum in degrees of a convex ${k+3}-sided polygon.`,180*(k+1),'An n-sided polygon divides into n − 2 triangles.'],
 k=>[`A regular polygon has exterior angle ${[120,90,72,60,45,40,36,30][k-2]}°. How many sides does it have?`,[3,4,5,6,8,9,10,12][k-2],'Divide 360 by one exterior angle.'],
 k=>[`How many diagonals does a convex polygon with ${k+4} vertices have?`,(k+4)*(k+1)/2,'Use n(n − 3)/2 because each diagonal has two endpoints.']
]);
drills('similar','Triangles & similarity',[
 k=>[`An exterior angle of a triangle is ${110+k}°. One remote interior angle is 43°. Find the other in degrees.`,67+k,'The exterior angle equals the sum of the remote interior angles.'],
 k=>[`An isosceles triangle has vertex angle ${10*k}°. Find one base angle in degrees.`,90-5*k,'Halve the remaining angle sum.'],
 k=>[`Similar triangles have corresponding sides in ratio 2 : 3. The smaller has area ${4*k} cm². Find the larger area in cm².`,9*k,'Square the side ratio to get the area ratio.'],
 (k,n)=>{const [a,b,c]=trip[n];return [`A right triangle has hypotenuse ${c} and one leg ${b}. Find its other leg.`,a,'Use the positive square root of the difference of the two squares.']}
]);
drills('chords','Chords, tangents & cyclic figures',[
 k=>[`Two tangents from the same point have lengths 3x + 1 and ${3*k+1} cm. Find x.`,k,'Tangents from the same external point have equal lengths.'],
 k=>[`A circle of radius ${5*k} cm has a chord ${8*k} cm long. How far in cm is it from the centre?`,3*k,'Bisect the chord and use the Pythagorean theorem.'],
 k=>[`A cyclic quadrilateral has one angle of ${k+70}°. Find the opposite angle in degrees.`,110-k,'Opposite angles in a cyclic quadrilateral sum to 180°.'],
 k=>[`An arc subtends ${12*k}° at the centre. What angle in degrees does it subtend at a point on the other arc?`,6*k,'The angle at the circumference is half the central angle.']
]);
chapter('trig','Trigonometry');
drills('trigratio','Ratios & standard angles',[
 (k,n)=>{let [a,b,c]=trip[n];return [`For acute A, sin A = ${a}/${c}. Find ${c} cos A.`,b,'Recover the adjacent leg using the Pythagorean theorem.']},
 k=>[`Evaluate ${4*k} sin²30° + ${2*k} tan 45°.`,3*k,'Use sin 30° = 1/2 and tan 45° = 1.'],
 k=>[`Evaluate ${2*k} cos 60° + ${k} sec 60°.`,3*k,'Use cos 60° = 1/2 and sec 60° = 2.'],
 k=>[`For acute θ, tan θ = ${k}/3. Find 3 tan θ + ${k} cot θ.`,k+3,'Use the reciprocal for cotangent.']
]);
drills('trigid','Trigonometric identities',[
 k=>[`If tan A = ${k}, find sec² A.`,1+k*k,'Use sec² A = 1 + tan² A.'],
 k=>[`If cosec A = ${k+1}, find cot² A.`,(k+1)**2-1,'Use cosec² A − cot² A = 1.'],
 k=>[`Evaluate ${2*k} sin² A + ${2*k} cos² A − ${k-1}.`,k+1,'Factor out the common coefficient. The two squares sum to one.'],
 k=>[`For acute A, sin A + cos A = ${fmt(1+k/25)}. Find 2 sin A cos A.`,(1+k/25)**2-1,'Square both sides and subtract 1.']
]);
drills('heights','Heights & distances',[
 k=>[`From ground level ${12*k} m away, a tower subtends 45° at the observer. Find its height in m.`,12*k,'At 45° the height equals horizontal distance.'],
 k=>[`A pole casts a ${k}√3 m shadow on level ground. At solar elevation 30°, find its height in m.`,k,'Multiply shadow length by tan 30° = 1/√3.'],
 k=>[`The angle of elevation of a tower top is 60° at a horizontal distance of ${k}√3 m from the base. Find the height in m.`,3*k,'Multiply the distance by √3.'],
 k=>[`A straight ladder of length ${4*k} m makes 30° with level ground. How high up the wall does it reach in m?`,2*k,'Multiply the ladder length by sin 30°.']
]);

const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ',L=n=>letters[(n%26+26)%26], word=(a,d=1,n=3)=>Array.from({length:n},(_,i)=>L(a+i*d)).join('');
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const four=(f,y=0)=>[f(y),range(7,i=>f(i-3))];
const directions=['North','East','South','West'];
chapter('series','Series & classification',0);
drills('seriesnum','Number series',[
 k=>[`Continue the pattern. ${range(5,j=>k+j*(j+1)).join(', ')}, ?`,k+30,'Add consecutive even numbers, ending with 10.'],
 k=>[`Which number comes next? ${range(4,j=>(k+1)*2**j-1).join(', ')}, ?`,(k+1)*16-1,'Double each previous term and add one.'],
 k=>[`Continue the pattern. ${range(4,j=>(j+k)**2+1).join(', ')}, ?`,(k+4)**2+1,'Add one to each consecutive square.'],
 k=>[`Find the missing term. ${k}, ${k+7}, ${2*k}, ${2*k+7}, ${4*k}, ?, ${8*k}`,4*k+7,'Read the terms in pairs. The first number doubles from pair to pair, and the second is seven greater.']
]);
drills('seriesalpha','Letter & symbol series',[
 k=>[`Complete the series with wraparound. ${range(4,j=>word(k+2*j)).join(', ')}, ?`,word(k+8),'Each letter advances two places.',range(7,i=>word(k+5+i))],
 k=>[`What follows ${range(4,j=>L(k+j)+String(k+j*3)).join(', ')}?`,L(k+4)+(k+12),'Advance the letter by one and the number by three.',range(6,i=>L(k+2+i)+(k+11+i))],
 k=>[`Complete the sequence. ${range(4,j=>L(k+j*(j+1)/2)).join(' • ')}, ?`,L(k+10),'Use jumps of 1, 2, 3, then 4 letters.',range(7,i=>L(k+7+i))],
 k=>[`In ${word(k)}#${word(k+4)}%${word(k+9)}, which character lies three places right of #?`,L(k+6),'Count from the next character. The third is just before %. ',range(7,i=>L(k+1+i))]
]);
drills('odd','Odd one out',[
 k=>[`Three entries are perfect squares. Identify the exception for the group starting at ${(k+1)**2}.`,(k+2)**2+1,'Check each against adjacent squares.',range(4,i=>(k+1+i)**2)],
 k=>[`Find the group without a uniform alphabetical gap of two, starting from the set containing ${word(k,2)}.`,word(k+1,3),'Compare successive letter positions.',range(5,i=>word(k+i,2))],
 k=>[`Which option is not divisible by ${k+2}?`,7*(k+2)+1,'Divide each option by the stated divisor. One leaves remainder one.',range(5,i=>(k+2)*(i+4))],
 k=>[`Three pairs use the rule n → n². Which breaks it in this set with first numbers from ${k} to ${k+4}?`,`${k+2} → ${(k+2)**2+2}`,'Square the first member in each pair.',[0,1,3,4].map(i=>`${k+i} → ${(k+i)**2}`)]
]);
drills('analogy','Analogies',[
 k=>[`Use the same operation. ${k} : ${k*k+1} :: ${k+3} : ?`,(k+3)**2+1,'Square the input and add one.',[(k+3)**2,(k+3)**2+2,(k+3)**2-1]],
 k=>[`Apply the same letter shift. ${word(k)} → ${word(k+4)}. ${word(k+7)} → ?`,word(k+11),'Advance every letter by four.',range(6,i=>word(k+8+i))],
 k=>[`Apply the same rule to both examples. 2 → 6, 4 → 20, ${k+6} → ?`,(k+6)*(k+7),'Multiply each number by its successor.'],
 k=>[`Use the same reversal. ${word(k,3)} : ${word(k+6,-3)} :: ${word(k+2,2)} : ?`,word(k+6,-2),'Reverse the three letters.',range(5,i=>word(k+4+i,-2))]
]);
chapter('codes','Coding & operations',0);
drills('coding','Coding & decoding',[
 k=>[`If CAT becomes DBU, apply the same uniform shift to ${word(k,4,4)}.`,word(k+1,4,4),'Advance all four letters by one.',range(6,i=>word(k-2+i,4,4))],
 k=>[`A code replaces each letter by its opposite (A ↔ Z). Encode ${word(k,3,4)}.`,word(25-k,-3,4),'Opposite letter ranks sum to 27.',range(5,i=>word(23-k+i,-3,4))],
 k=>[`A = 1 through Z = 26. If the code is the sum of ranks, find the code for ${word(k,2,4)}.`,4*(k+1)+12,'Add the four ranks, separated by 2.'],
 k=>[`A code reverses the word and then shifts each letter one place forward. Decode ${word(k+7,-2,4)}.`,word(k,2,4),'Undo the forward shift and reverse.',range(6,i=>word(k-2+i,2,4))]
]);
drills('alpha','Alphabet positions & ordering',[
 k=>[`Which letter is ${k+2} places to the right of ${L(k)}?`,L(2*k+2),'Add the shift to the starting rank.',range(5,i=>L(2*k+i))],
 k=>[`How many letters lie strictly between ${L(k)} and ${L(2*k+4)}?`,k+3,'Subtract the ranks and then subtract one.'],
 k=>[`Which letter stands at position ${k+8} from the right in the alphabet?`,L(18-k),'The rank from the left equals 27 minus that from the right.',range(5,i=>L(16-k+i))],
 k=>[`In the letters of ${word(k+10,-2,5)}, rearranged alphabetically, what comes second?`,L(k+4),'The given sequence is descending. Take its second-last character.',range(5,i=>L(k+2+2*i))]
]);
drills('ops','Mathematical operations',[
 k=>[`If + means × and − means +, evaluate ${k+2} + 4 − 9.`,4*k+17,'Substitute the signs first. Multiply before adding.'],
 k=>[`Swap × and ÷. What is ${12*k} × 3 ÷ 2 + 5?`,8*k+5,'Divide by 3, then multiply by 2 and add 5.'],
 k=>[`A means −, B means × and C means +. Evaluate ${15*k} A 3 B ${k+1} C 2.`,12*k-1,'Perform the product before subtraction and addition.'],
 k=>[`For a ★ b = a² − 2b, what is (${k+5} ★ ${k})?`,(k+5)**2-2*k,'Square only the first input. Subtract twice the second.']
]);
drills('digit','Digit arrangements',[
 k=>[`Arrange the digits of ${k}410873 in ascending order, keeping any leading zero. What is the sum of the first two and last two digits?`,9+Math.max(7,k),'The smallest two are 0 and 1. Add the largest two as well.'],
 k=>[`Reverse the digits in ${k}53 and subtract the smaller of the two numbers from the larger.`,99*Math.abs(k-3),'The middle digits cancel. Multiply the outer digit difference by 99.'],
 k=>[`Increase each digit of ${k}653 by one, replacing 9 by 0. What is the sum of the new digits?`,(k+1)%10+17,'Add the transformed leading digit to 7 + 6 + 4.'],
 k=>[`From ${k}8371, exchange the first and fourth digits from the left. What is the sum of the last two digits now?`,k+1,'The first digit becomes the fourth. The last digit stays 1.']
]);
chapter('relations','Spatial & family reasoning',0);
drills('direction','Directions & maps',[
 k=>[`Travel ${3*k} km north, then ${4*k} km west. Find straight-line distance from the start in km.`,5*k,'Use the 3-4-5 right triangle.'],
 k=>[`A walker faces ${directions[k%4]} and makes ${k+1} right turns of 90° each. Which way now?`,directions[(2*k+1)%4],'Four right turns restore the initial direction.',directions],
 k=>[`Walk ${7*k} m east, 8 m south, ${3*k} m west and 8 m north. How many metres separate you from the start?`,4*k,'North and south cancel. Subtract the westward distance from the eastward distance.'],
 k=>[`Start facing west. Turn left through ${90*k}°. Which direction are you facing?`,directions[(15-k)%4],'Reduce the turn modulo 360 degrees and count anticlockwise.',directions]
]);
drills('rank','Order & ranking',[
 k=>[`A student is ${k+3}th from the top and ${k+10}th from the bottom. How many students are there, with no ties?`.replace('21th','21st'),2*k+12,'Add the two positions and subtract one for the shared student.'],
 k=>[`A queue contains ${30+k} people. Jay stands at position ${2*k} from the left. What is his position from the right?`,31-k,'Subtract the known rank from one more than the total.'],
 k=>[`A and B stand at positions ${k} and ${k+12+k} from the left. How many people are between them?`,k+11,'Subtract one from the rank difference.'],
 k=>[`In a line of ${2*k+17} people, how many are ahead of the person exactly in the middle?`,k+8,'Exclude the central person and halve the rest.']
]);
const family=[
 ['brother','mother','Son','The brother is also a male child of the mother.'],
 ['sister','father','Daughter','The sister is a female child of the father.'],
 ['mother','son','Grandmother','A parent’s mother is a grandmother.'],
 ['father','daughter','Grandfather','A parent’s father is a grandfather.'],
 ['brother','daughter','Uncle','A parent’s brother is an uncle.'],
 ['sister','son','Aunt','A parent’s sister is an aunt.'],
 ['son','sister','Nephew','A sibling’s son is a nephew.'],
 ['daughter','brother','Niece','A sibling’s daughter is a niece.']
];
topic('blood','Blood relations',(t,i)=>{
 const [u,v,y,h]=family[(i+Math.floor(i/8)*3)%8],a=L(i),b=L(i+3),c=L(i+14);
 const stem=[`${a} is ${b}’s ${u}. ${c} is ${b}’s ${v}. How is ${a} related to ${c}?`,`${c} says “${b} is my ${v} and ${a} is ${b}’s ${u}.” Who is ${a} to ${c}?`,`X + Y means X is Y’s ${u}. X * Y means X is Y’s ${v}. Given ${a} + ${b} and ${c} * ${b}, how is ${a} related to ${c}?`,`${b} has a ${u}, ${a}, and a ${v}, ${c}. What relation is ${a} to ${c}?`][Math.floor(i/8)];
 return question(t,i,stem,y,h,family.map(x=>x[2]))
});
chapter('puzzles','Puzzles & arrangements',0);
drills('seating','Seating arrangements',[
 k=>[`In a north-facing row, J is ${k} places right of K. K sits at position ${k+1} from the left. Find J’s position from the left.`,2*k+1,'Add the rightward displacement.'],
 k=>[`${2*k+6} people are equally spaced around a table. How many seat-to-seat steps clockwise lead to the opposite chair?`,k+3,'The opposite seat is half a circle away.'],
 k=>[`In a circle of ${k+8} numbered seats, starting at seat 7 count ${k+4} steps clockwise in increasing order. Which seat is reached?`,3,'Add the steps and subtract the seat count when wrapping around.'],
 k=>[`In a row of ${4*k+5} people, A is at rank ${k} from the left and B at rank ${k+1} from the right. How many sit strictly between them?`,2*k+4,'Subtract both outside ranks from the total.']
]);
drills('floors','Floor & schedule puzzles',[
 k=>[`A lives on floor ${k+8}. B is three floors lower. C is two floors above B. Which floor is C on?`,k+7,'Move down three, then up two.'],
 k=>[`A building has floors 1 through ${3*k+5}. R lives on floor ${k+2}. How many floors are strictly above R?`,2*k+3,'Subtract the floor number from the total.'],
 k=>[`An exam takes place on day ${k+3}. The interview follows after ${k} complete intervening days. On which day is the interview?`,2*k+4,'Add the intervening days and one for the interview.'],
 k=>[`Of ${3*k+1} consecutive slots, P gets slot ${k}. Q is in the last slot. How many slots lie between P and Q?`,2*k,'Subtract one from the difference of their positions.']
]);
drills('clock','Clocks & calendars',[
 k=>[`What is the smaller angle in degrees between the hands at ${k}:00?`,30*Math.min(k,12-k),'Adjacent hour marks are 30° apart. Choose the shorter arc.'],
 k=>[`What is the smaller angle in degrees at ${k}:30?`,Math.abs(30*k+15-180),'The hour hand advances 15° in half an hour. Compare with 180°.'],
 k=>[`Today is Tuesday. What day will it be after ${15*k+3} days?`,['Friday','Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday'][k%7],'Remove full weeks, then move forward through the remaining days.',['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']],
 k=>[`How many leap years occur from 2001 through ${2000+4*k}, inclusive?`,k,'Within this interval all multiples of four are leap years.']
]);
chapter('logic','Logic & data',0);
drills('venn','Venn diagrams',[
 k=>[`${4*k} pupils play chess, ${5*k} play cricket and ${2*k} play both. How many play at least one?`,7*k,'Add both groups and subtract the overlap once.'],
 k=>[`Of ${12*k} students, ${6*k} take art, ${5*k} take music and ${k} take both. How many take neither?`,2*k,'Subtract the union of the two sets from the class.'],
 k=>[`${9*k} applicants know Hindi or English or both. ${7*k} know Hindi and ${6*k} know English. How many know both?`,4*k,'The sum of the two group sizes exceeds the union by the overlap.'],
 k=>[`Of ${8*k} staff, ${3*k} use only bus, ${k} only train and ${2*k} both. How many use exactly one of these modes?`,4*k,'Add only the two exclusive groups.']
]);
const verdict=['Only I','Only II','Both I and II','Neither'];
const sets=['pens','coins','cups','books','rings','mats','toys','pins','boxes','keys','lamps','balls','bags','cards','plates','drums'];
topic('syllogism','Syllogisms',(t,i)=>{
 const a=sets[i%16],b=sets[(i+3)%16],c=sets[(i+7)%16],j=(i+Math.floor(i/4))%4;
 const [st,yes,no,why]=i<16?[`All ${a} are ${b}. Some ${c} are ${a}.`, [`Some ${c} are ${b}`,`Some ${b} are ${a}`],[`All ${b} are ${a}`,`All ${a} are ${c}`],`The shared ${c} and ${a} are also ${b}. Neither converse inclusion is guaranteed.`]:[`No ${b} are ${a}. Some ${c} are ${b}.`,[`Some ${c} are not ${a}`,`No ${a} are ${b}`],[`No ${c} are ${a}`,`All ${c} are ${b}`],`The shared ${c} and ${b} cannot be ${a}. Other ${c} are unrestricted.`];
 return question(t,i,`${st} Which conclusions must follow? I. ${[0,2].includes(j)?yes[0]:no[0]}. II. ${[1,2].includes(j)?yes[1]:no[1]}.`,verdict[j],why,verdict)
});
const suff=['I alone','II alone','Both together, neither alone','Even both are insufficient'];
topic('sufficiency','Data sufficiency',(t,i)=>{
 let k=i+3,j=(i+Math.floor(i/4))%4;
 let [a,b]=[[`x = ${k}`,`x + y = ${k+2}`],[`x − y = ${k}`,`2x = ${4*k}`],[`x + y = ${2*k}`,`x − y = 2`],[`x + y = ${k}`,`2x + 2y = ${2*k}`]][j];
 return question(t,i,`For real x and y, which statements suffice to find x? I. ${a}. II. ${b}.`,suff[j],['I gives x directly. II still contains unknown y.','II fixes x after division by two. I leaves y free.','Add both equations to eliminate y.','II simply doubles I, leaving two unknowns.'][j],suff)
});
topic('decisions','Decision making & inference',(t,i)=>{
 const k=45+i,r=5+i%7,j=(i+Math.floor(i/4))%4,marks=k+(j%2?-1:2),tasks=r+(j>1?-1:0);
 const opts=['Qualifies','Fails the score rule only','Fails the task rule only','Fails both rules'];
 return question(t,i,`A certificate requires at least ${k} marks AND at least ${r} tasks. A candidate scores ${marks} and finishes ${tasks} tasks. What follows?`,opts[j],`Check each minimum separately. Marks ${marks>=k?'meet':'miss'} the threshold and the task count ${tasks>=r?'meets':'misses'} it.`,opts)
});
drills('graph','Graphs & tables',[
 k=>[`A line graph has readings ${3*k}, ${5*k}, ${4*k}, ${8*k} on four successive days. Find the largest day-to-day increase.`,4*k,'Compare consecutive differences. The last increase is the largest.'],
 k=>[`A bar chart uses 1 cm for ${k+2} units. Two bars are 5 cm and 8 cm high. How many units separate them?`,3*(k+2),'Multiply the difference in heights by the scale.'],
 k=>[`Visitors to a museum in three months total ${20*k}. The first two bars represent ${7*k} and ${5*k}. Find the missing bar’s value.`,8*k,'Subtract the two known bars from the total.'],
 k=>[`Train arrivals are at 08:10, 08:${10+k*2} and 09:10. What is the longer gap in minutes?`,60-2*k,'Split the 60 minutes at the middle arrival.']
]);

/* Single-valued recall prompts, grouped by the kind of answer. */
// Preserve study pairs before shuffling the quiz. Map selections never rebuild the tests.
const revisionPairs=new Map();
function facts(id,name,...groups){
 const pairsForMap=[];
 const items=groups.flatMap(([ask,list])=>{
   const pairs=list.split('|').map(v=>v.split('='));
   pairsForMap.push(...pairs);
   const pool=ask.startsWith('How many years')?['3','4','5','6','7']:pairs.map(p=>p[1]);
   return pairs.map(([cue,y])=>[ask.replace('_',cue),y,cue+' → '+y+'.',pool])
 });
 if(items.length!==32||items.some(i=>!i[1]))throw Error('Check facts for '+id+' '+items.length);
 revisionPairs.set(id,pairsForMap);
 const queue=shuffle(items,id.length*61);
 topic(id,name,(t,i)=>question(t,i,...queue[i]))
}
chapter('history','Indian history',1);
facts('ancient','Ancient India',
 ['Which present-day state or province contains _?','Lothal=Gujarat|Kalibangan=Rajasthan|Dholavira=Gujarat|Rakhigarhi=Haryana|Mohenjo-daro=Sindh|Sanchi=Madhya Pradesh|Nalanda=Bihar|Sarnath=Uttar Pradesh'],
 ['Which figure is associated with _?','the traditional authorship of the Arthashastra=Kautilya|the conquest of Kalinga followed by a policy of Dhamma=Ashoka|founding the Mauryan Empire=Chandragupta Maurya|the Prayaga Prashasti as its composer=Harisena|the Prayaga Prashasti as its celebrated ruler=Samudragupta|the court of Harsha as his biographer=Banabhatta|the grammatical work Ashtadhyayi=Panini|the Sanskrit drama Abhijnanashakuntalam=Kalidasa|the work Indica on Mauryan India=Megasthenes|royal patronage of the Buddhist council in Kashmir under the Kushanas=Kanishka|the 24th Jain Tirthankara=Mahavira|the 23rd Jain Tirthankara=Parshvanatha|the Aryabhatiya=Aryabhata|the Sanskrit play Mudrarakshasa=Vishakhadatta|the Chinese pilgrimage during Harsha’s reign=Xuanzang|the Chinese pilgrimage during Chandragupta II’s reign=Faxian'],
 ['Which location is associated with _?','Buddha’s birth=Lumbini|Buddha’s enlightenment=Bodh Gaya|Buddha’s first sermon=Sarnath|Buddha’s Mahaparinirvana=Kushinagar|the first Buddhist council=Rajagriha|the second Buddhist council=Vaishali|the Mauryan imperial capital=Pataliputra|the Great Bath=Mohenjo-daro']);
facts('medieval','Medieval India',
 ['Identify the ruler associated with _.','the First Battle of Panipat as victor=Babur|the Battle of Khanwa as victor=Babur|Din-i Ilahi=Akbar|the Mansabdari system’s introduction under the Mughals=Akbar|the Peacock Throne’s commissioning=Shah Jahan|the memoir Tuzuk-i-Jahangiri=Jahangir|the Mughal reimposition of jizya in 1679=Aurangzeb|the Battle of Chausa as victor=Sher Shah Suri|founding the Slave dynasty at Delhi=Qutb al-Din Aibak|completion of the early Qutb Minar after Aibak=Iltutmish|Delhi Sultanate market controls under the Khaljis=Alauddin Khalji|the attempted capital transfer to Daulatabad=Muhammad bin Tughlaq|founding Tughlaq rule=Ghiyasuddin Tughlaq|the last Lodi sultan=Ibrahim Lodi|the 1674 coronation at Raigad=Shivaji|the Telugu work Amuktamalyada=Krishnadevaraya'],
 ['Which year is associated with _?','the Second Battle of Tarain=1192|the start of the Delhi Sultanate=1206|Babur’s victory at Panipat=1526|the Battle of Khanwa=1527|the Second Battle of Panipat=1556|the Battle of Talikota=1565|the Battle of Haldighati=1576|Aurangzeb’s death=1707'],
 ['Which individual is associated with _?','the Akbarnama=Abul Fazl|the Mughal revenue reforms under Akbar as his finance minister=Todar Mal|the music of Akbar’s court as a celebrated vocalist=Tansen|the founding of Sikhism=Guru Nanak|the founding of the Khalsa=Guru Gobind Singh|the Ramcharitmanas=Tulsidas|the Bijak as its saint-poet=Kabir|the Delhi Chishti order as Amir Khusrau’s spiritual guide=Nizamuddin Auliya']);
facts('modern','Freedom movement',
 ['In which year did _ occur?','the Battle of Plassey=1757|the Battle of Buxar=1764|the introduction of the Permanent Settlement in Bengal=1793|the start of the uprising at Meerut against Company rule=1857|the transfer of Company rule to the British Crown=1858|the foundation of the Indian National Congress=1885|Curzon’s partition of Bengal=1905|the foundation of the Muslim League in Dhaka=1906|the Surat split in the Congress=1907|the Lucknow Pact=1916|the Champaran Satyagraha=1917|the Jallianwala Bagh massacre=1919|the launch of the Non-Cooperation Movement=1920|the Chauri Chaura incident=1922|the arrival of the Simon Commission in India=1928|the Congress Lahore session declaring Purna Swaraj=1929|the Dandi March=1930|the Gandhi–Irwin Pact=1931|the Poona Pact=1932|the launch of Quit India=1942|the Cabinet Mission’s arrival=1946|the enactment of the Indian Independence Act=1947|the execution of Bhagat Singh, Rajguru and Sukhdev=1931|the founding of the Swaraj Party=1923'],
 ['Who is linked to _?','the first INC presidency=W. C. Bonnerjee|the first woman president of the INC=Annie Besant|the first Indian woman president of the INC=Sarojini Naidu|the call “Do or Die” in 1942=M. K. Gandhi|the formation of the Forward Bloc=Subhas Chandra Bose|the founding of Brahmo Sabha=Raja Ram Mohan Roy|the founding of Arya Samaj=Dayanand Saraswati|the founding of the Ramakrishna Mission=Swami Vivekananda']);
chapter('polity','Polity & governance',1);
facts('articles','Constitutional articles',
 ['Which Article of the Indian Constitution covers _?','equality before law=14|prohibition of discrimination on listed grounds=15|equal opportunity in public employment=16|abolition of untouchability=17|abolition of titles=18|freedom of speech and expression=19|protection in respect of conviction for offences=20|protection of life and personal liberty=21|the right to education for ages 6 to 14=21A|protection against arrest and detention in certain cases=22|prohibition of trafficking and forced labour=23|the ban on factory employment of children below 14=24|freedom of conscience=25|constitutional remedies in the Supreme Court=32|organisation of village panchayats as a Directive Principle=40|a uniform civil code as a Directive Principle=44|protection of the environment as a Directive Principle=48A|fundamental duties=51A|the office of President of India=52|the election of the President=54|impeachment procedure for the President=61|the office of Vice-President=63|the President’s power to grant pardons=72|the definition of Money Bills=110|the annual financial statement of the Union=112|the President’s ordinance power=123|the establishment and constitution of the Supreme Court=124|the Comptroller and Auditor General=148|the Finance Commission=280|the Election Commission’s superintendence of elections=324|proclamation of national emergency=352|the procedure for amending the Constitution=368']);
facts('governance','Parliament, schedules & amendments',
 ['Which constitutional amendment is associated with _?','adding Fundamental Duties=42nd|lowering voting age to 18=61st|constitutional status for Panchayats=73rd|constitutional status for municipalities=74th|introducing Article 21A=86th|the Goods and Services Tax framework=101st|introducing the anti-defection schedule=52nd|removing property from Fundamental Rights=44th'],
 ['Which schedule of the Constitution deals with _?','the list of states and Union territories=First|oath and affirmation forms=Third|allocation of Rajya Sabha seats=Fourth|the Union, State and Concurrent Lists=Seventh|recognised languages=Eighth|defection of legislators=Tenth|subjects for Panchayats=Eleventh|subjects for municipalities=Twelfth'],
 ['Identify the office or body that _.','chairs the Rajya Sabha ex officio=Vice-President|presides over the Lok Sabha in the ordinary course=Speaker|appoints the Prime Minister=President|ordinarily presides over a joint sitting of Parliament=Lok Sabha Speaker|appoints a state’s Chief Minister=Governor|is the Union’s highest law officer=Attorney General of India|audits Union and state government accounts=CAG|conducts elections to Parliament=Election Commission of India'.replace('=Speaker|','=Lok Sabha Speaker|')],
 ['How many years is the ordinary term of _?','a Lok Sabha before dissolution unless extended in an emergency=5|a Rajya Sabha member=6|the President of India=5|the Vice-President of India=5|a Panchayat unless dissolved earlier=5|a municipality unless dissolved earlier=5|a state legislative council member=6|the Governor subject to presidential pleasure=5']);
chapter('geo','Geography & environment',1);
facts('india','Indian geography',
 ['Which river is linked with _?','the Hirakud Dam=Mahanadi|the Sardar Sarovar Dam=Narmada|the Bhakra Dam=Sutlej|the Tehri Dam=Bhagirathi|the Nagarjuna Sagar Dam=Krishna|the Mettur Dam=Kaveri|the Farakka Barrage=Ganga|the Ukai Dam=Tapi|Delhi’s riverfront=Yamuna|Guwahati’s riverfront=Brahmaputra|Nashik’s riverfront=Godavari|Lucknow’s riverfront=Gomti|Kota’s riverfront=Chambal|Srinagar’s principal river=Jhelum|Ahmedabad’s riverfront=Sabarmati|the Jog Falls=Sharavathi'],
 ['Which Indian state contains _?','Loktak Lake=Manipur|Chilika Lake=Odisha|Sambhar Lake=Rajasthan|Vembanad Lake=Kerala|Kolleru Lake=Andhra Pradesh|Lonar Lake=Maharashtra|Gurudongmar Lake=Sikkim|Nainital Lake=Uttarakhand|the Palani Hills=Tamil Nadu|the Garo Hills=Meghalaya|the Kutch region=Gujarat|the highest peak of the Western Ghats, Anamudi=Kerala|the Sundarbans delta on the Indian side=West Bengal|the city of Bhilai=Chhattisgarh|the Kolar Gold Fields=Karnataka|the steel city of Bokaro=Jharkhand']);
facts('world','World & physical geography',
 ['Which country has _ as its capital?','Thimphu=Bhutan|Kathmandu=Nepal|Dhaka=Bangladesh|Naypyidaw=Myanmar|Malé=Maldives|Canberra=Australia|Ottawa=Canada|Brasília=Brazil|Ankara=Türkiye|Tokyo=Japan|Wellington=New Zealand|Cairo=Egypt|Ulaanbaatar=Mongolia|Hanoi=Vietnam|Bangkok=Thailand|Seoul=South Korea'],
 ['Identify the geographical term for _.','a line joining points of equal pressure=Isobar|a line joining places of equal temperature=Isotherm|a line joining points of equal elevation=Contour|the 0° latitude line=Equator|the 0° longitude reference=Prime meridian|molten rock beneath Earth’s surface=Magma|molten rock flowing on Earth’s surface=Lava|the point inside Earth where an earthquake starts=Focus|the surface point directly above an earthquake’s focus=Epicentre|a crescent-shaped sand dune=Barchan|a cut-off river meander lake=Oxbow lake|an inlet formed by glacial erosion and marine flooding=Fjord|the lowest atmospheric layer=Troposphere|the layer containing most atmospheric ozone=Stratosphere|the breakdown of rock in place=Weathering|the daily rise and fall of ocean level caused largely by gravitational attraction=Tides']);
facts('ecology','Ecology & national parks',
 ['Which state contains _ National Park?','Kaziranga=Assam|Manas=Assam|Gir=Gujarat|Jim Corbett=Uttarakhand|Ranthambore=Rajasthan|Keoladeo=Rajasthan|Kanha=Madhya Pradesh|Bandhavgarh=Madhya Pradesh|Periyar=Kerala|Silent Valley=Kerala|Bandipur=Karnataka|Sundarbans=West Bengal|Similipal=Odisha|Keibul Lamjao=Manipur|Khangchendzonga=Sikkim|Valley of Flowers=Uttarakhand'],
 ['Name the environmental term or agreement associated with _.','conservation of wetlands=Ramsar Convention|trade in endangered species=CITES|phasing out ozone-depleting substances=Montreal Protocol|international control of hazardous waste movements=Basel Convention|the 2015 global climate accord=Paris Agreement|the 1997 climate protocol=Kyoto Protocol|increasing toxin concentrations up food chains=Biomagnification|nutrient enrichment of water causing algal growth=Eutrophication|organisms that make their own food=Autotrophs|the feeding level in a food chain=Trophic level|species restricted to one geographic region=Endemic species|conservation within natural habitats=In situ conservation|conservation in seed banks=Ex situ conservation|the variety of living organisms=Biodiversity|the first colonisers in succession=Pioneer species|organisms breaking down dead organic matter=Decomposers']);
chapter('economics','Economy & public programmes',1);
facts('economy','Economy & banking',
 ['Which term fits this definition — _?','a sustained rise in the general price level=Inflation|a sustained fall in the general price level=Deflation|a fall in the rate of inflation=Disinflation|value of final output produced within national borders=GDP|GDP at constant prices=Real GDP|GDP less depreciation=NDP|goods exports minus goods imports=Balance of trade|record of transactions between residents and the rest of the world=Balance of payments|tax levied directly on a person’s income=Income tax|destination-based tax on supplies of goods and services=GST|revenue expenditure minus revenue receipts=Revenue deficit|fiscal deficit less interest payments=Primary deficit|tax whose average rate rises with income=Progressive tax|market with a single seller=Monopoly|market dominated by a few sellers=Oligopoly|inflation combined with stagnation=Stagflation'],
 ['Which institution or instrument is associated with _?','India’s monetary policy implementation=RBI|regulating India’s securities market=SEBI|insurance regulation in India=IRDAI|India’s pension sector regulator=PFRDA|apex agricultural and rural development finance=NABARD|India’s apex institution for development of small industries=SIDBI|India’s retail payment systems including UPI=NPCI|deposit insurance for Indian bank deposits=DICGC|minimum cash reserve kept by banks with RBI as a fraction of NDTL=CRR|prescribed liquid asset ratio for banks in India=SLR|RBI’s policy lending rate against eligible collateral=Repo rate|a short-term zero-coupon government security in India=Treasury bill|international balance of payments support=IMF|multilateral rules of international trade=WTO|India’s official national income estimates=NSO|replacing the Planning Commission in 2015=NITI Aayog']);
facts('schemes','Schemes & flagship missions',
 ['Which Indian initiative has the following focus — _?','bank accounts for financial inclusion=PM Jan Dhan Yojana|LPG connections for women in poor households=PM Ujjwala Yojana|rural household tap water=Jal Jeevan Mission|direct income support to eligible landholding farmer families=PM-KISAN|crop insurance=PM Fasal Bima Yojana|housing assistance under PMAY’s rural component=PMAY-Gramin|hospitalisation cover under Ayushman Bharat=PM-JAY|nutritional outcomes for children and mothers=POSHAN Abhiyaan|rural wage employment guarantee under the 2005 Act=MGNREGA|protection and education of the girl child=Beti Bachao Beti Padhao|urban street vendor working capital=PM SVANidhi|loans for non-corporate microenterprises under Shishu and Kishor=PM Mudra Yojana|affordable accident insurance through bank accounts=PMSBY|low-cost life cover for one year renewable annually through bank accounts=PMJJBY|a guaranteed minimum pension for eligible subscribers from age 60=Atal Pension Yojana|savings accounts for a girl child under the Sukanya scheme=Sukanya Samriddhi Yojana'],
 ['Identify the programme linked to _.','cleanliness and elimination of open defecation=Swachh Bharat Mission|bringing digital services to citizens under the 2015 national digital programme=Digital India|domestic manufacturing promotion under the 2014 lion-logo campaign=Make in India|regional air connectivity at affordable fares=UDAN|port-led development=Sagarmala|national highway corridor development under a 2017 umbrella programme=Bharatmala Pariyojana|cleaning and rejuvenation of the Ganga=Namami Gange|all-weather rural road connectivity=PM Gram Sadak Yojana|free food grains under the Garib Kalyan food programme=PM Garib Kalyan Anna Yojana|school meals under the renamed Mid-Day Meal scheme=PM POSHAN|recognition and support of innovative new ventures=Startup India|multimodal infrastructure master planning=PM Gati Shakti|rooftop solar under the 2024 household scheme=PM Surya Ghar|electricity connections for unelectrified households under the 2017 scheme=Saubhagya|recognition of traditional artisans and craftspeople under the 2023 scheme=PM Vishwakarma|training and certification under the Kaushal Vikas scheme=PMKVY']);


chapter('science','General science',1);
facts('physics','Physics',
 ['What is the named SI unit for _?','force=Newton|energy=Joule|power=Watt|pressure=Pascal|electric charge=Coulomb|electric current=Ampere|electric potential difference=Volt|electrical resistance=Ohm|frequency=Hertz|thermodynamic temperature=Kelvin|luminous intensity=Candela|amount of substance=Mole|magnetic flux=Weber|magnetic flux density=Tesla|capacitance=Farad|inductance=Henry'],
 ['Identify the principle or phenomenon illustrated by _.','a hydraulic lift=Pascal’s law|buoyant force equalling the weight of displaced liquid=Archimedes’ principle|a passenger lurching forward as a bus brakes=Inertia|the recoil of a gun=Conservation of momentum|current proportional to voltage at fixed physical conditions=Ohm’s law|an emf induced by changing magnetic flux=Faraday’s law|the apparent bending of a pencil in water=Refraction|white light splitting into colours in a prism=Dispersion|the blue sky due to molecular scattering=Rayleigh scattering|light guided along a conventional optical fibre=Total internal reflection|an echo=Reflection of sound|a change in pitch as an ambulance passes=Doppler effect|heat transfer from the Sun through space=Radiation|heat flow along a solid metal rod=Conduction|heat transport by bulk movement in a liquid=Convection|conversion of a solid directly to vapour=Sublimation']);
facts('chemistry','Chemistry',
 ['Which element has the chemical symbol _?','Na=Sodium|K=Potassium|Fe=Iron|Cu=Copper|Ag=Silver|Au=Gold|Hg=Mercury|Sn=Tin|Pb=Lead|W=Tungsten|Sb=Antimony|Al=Aluminium|Zn=Zinc|Si=Silicon|Ca=Calcium|Mg=Magnesium'],
 ['Which formula represents _?','baking soda=NaHCO₃|washing soda crystals=Na₂CO₃·10H₂O|common salt=NaCl|quicklime=CaO|slaked lime=Ca(OH)₂|calcium carbonate=CaCO₃|gypsum=CaSO₄·2H₂O|caustic soda=NaOH|sulphuric acid=H₂SO₄|nitric acid=HNO₃|acetic acid=CH₃COOH|methane=CH₄|ammonia=NH₃|ozone=O₃|hydrogen peroxide=H₂O₂|ethanol=C₂H₅OH']);
facts('biology','Biology & life science',
 ['Identify the cell structure or plant tissue responsible for _.','most aerobic ATP production in animal cells=Mitochondrion|protein assembly from amino acids=Ribosome|photosynthesis in green plant cells=Chloroplast|containing most DNA of a typical plant cell=Nucleus|modifying and packaging proteins for export=Golgi apparatus|intracellular digestion in animal cells=Lysosome|selective exchange at the cell boundary=Plasma membrane|rigid cellulose support around a plant cell=Cell wall|water transport from roots=Xylem|sugar transport from leaves=Phloem|gas exchange through leaf pores=Stomata|controlling the opening of stomata=Guard cells|primary growth near root and shoot tips=Apical meristem|increase in girth in woody stems=Lateral meristem|storage of most cell sap in a mature plant cell=Central vacuole|synthesis of lipids in the endoplasmic reticulum=Smooth ER'],
 ['Which structure is most directly responsible for _ in humans?','pumping blood=Heart|producing bile=Liver|storing bile=Gallbladder|secreting insulin=Pancreas|filtering blood to form urine=Kidneys|exchanging gases in the lungs=Alveoli|most nutrient absorption=Small intestine|coordinating balance and posture=Cerebellum|carrying oxygen using haemoglobin=Red blood cells|forming the initial plug after blood vessel injury=Platelets|producing thyroxine=Thyroid gland|focusing light by changing shape in the eye=Lens|converting light into nerve signals in the eye=Retina|vibrating at the outer boundary of the middle ear=Eardrum|separating the thorax from the abdomen=Diaphragm|carrying urine from kidney to bladder=Ureter']);
chapter('tech','Computers & technology',1);
facts('computers','Hardware, memory & internet',
 ['Identify the component, unit or device described by _.','executes program instructions=CPU|performs arithmetic and logic within the CPU=ALU|volatile main memory=RAM|non-volatile read-only memory=ROM|fast memory holding frequently used data near the processor=Cache|eight bits=Byte|smallest binary digit=Bit|1024 bytes in IEC notation=Kibibyte|converts hard copy to a digital image=Scanner|produces a physical copy on paper=Printer|converts sound to an electrical signal for input=Microphone|provides backup power during outages=UPS|forwards packets between networks=Router|forwards frames using MAC addresses within a LAN=Switch|stores files on rotating magnetic platters=HDD|stores files on flash memory with no moving parts=SSD'],
 ['Which computing term fits _?','domain-name resolution=DNS|outgoing email transfer=SMTP|remote mailbox synchronisation=IMAP|web transfer protected by TLS=HTTPS|the classic File Transfer Protocol=FTP|a resource address on the web=URL|a network within a building=LAN|a network spanning large geographic areas=WAN|a network centred on a single hub=Star topology|a network whose nodes form a closed loop=Ring topology|fraudulent messages designed to trick users into disclosing information=Phishing|network filtering according to traffic rules=Firewall|malware disguised as useful software=Trojan|self-replicating malware that spreads independently across networks=Worm|the software managing hardware and applications=Operating system|a program used to display web pages=Browser']);
facts('office','MS Office & shortcuts',
 ['Which common Windows keyboard shortcut performs _?','copy=Ctrl+C|paste=Ctrl+V|cut=Ctrl+X|undo=Ctrl+Z|select all=Ctrl+A|save in Word=Ctrl+S|print in Word=Ctrl+P|find text in Word=Ctrl+F|bold in Word=Ctrl+B|italic in Word=Ctrl+I|underline in Word=Ctrl+U|open Task Manager directly=Ctrl+Shift+Esc|switch between open applications=Alt+Tab|lock the PC=Windows+L|open File Explorer=Windows+E|start a PowerPoint slide show from the beginning=F5'],
 ['Which Excel function is designed to _?','total numeric values=SUM|return the arithmetic mean=AVERAGE|return the largest value=MAX|return the smallest value=MIN|count cells containing numbers=COUNT|count nonempty cells=COUNTA|count cells meeting a single criterion=COUNTIF|sum values meeting a single criterion=SUMIF|choose between two results using a logical test=IF|return text length=LEN|return the current date without time=TODAY|return the current date and time=NOW|return the middle value of an ordered data set=MEDIAN|return a positive square root=SQRT|return a division remainder=MOD|return an absolute numerical value=ABS']);
facts('space','Space, inventions & research',
 ['Identify the mission, satellite or programme associated with _.','India’s first satellite=Aryabhata|India’s first lunar mission=Chandrayaan-1|India’s first successful lunar soft landing=Chandrayaan-3|India’s first Mars mission=Mangalyaan|India’s first dedicated solar observatory mission=Aditya-L1|India’s regional satellite navigation system=NavIC|India’s human spaceflight programme=Gaganyaan|India’s first dedicated multi-wavelength space observatory=AstroSat|India’s space docking experiment=SpaDeX|the first artificial Earth satellite=Sputnik 1|the first crewed lunar landing=Apollo 11|Yuri Gagarin’s first human spaceflight=Vostok 1|NASA’s mission that carried the rover Perseverance=Mars 2020|NASA’s spacecraft that first flew past Pluto=New Horizons|India’s first dedicated X-ray polarimetry mission=XPoSat|the joint NASA–ISRO dual-frequency radar satellite=NISAR'],
 ['Which scientist is closely associated with _?','the Raman effect=C. V. Raman|the Indian space programme as its founding figure=Vikram Sarabhai|the early Indian atomic energy programme as its founding figure=Homi J. Bhabha|the uncertainty principle=Werner Heisenberg|the periodic table published in 1869=Dmitri Mendeleev|the discovery of the electron=J. J. Thomson|the discovery of the neutron=James Chadwick|the nuclear model from gold foil scattering=Ernest Rutherford|the discovery of X-rays=Wilhelm Röntgen|the discovery of penicillin=Alexander Fleming|the laws of inheritance using peas=Gregor Mendel|the theory of relativity=Albert Einstein|the laws of planetary motion=Johannes Kepler|the three laws of motion=Isaac Newton|the process of pasteurisation=Louis Pasteur|the creation of the World Wide Web=Tim Berners-Lee']);
chapter('culture','Arts, books & heritage',1);
facts('arts','Dances, festivals & monuments',
 ['Which state is traditionally associated with _?','Bharatanatyam=Tamil Nadu|Kuchipudi=Andhra Pradesh|Kathakali=Kerala|Odissi=Odisha|Sattriya=Assam|Manipuri dance=Manipur|Mohiniyattam=Kerala|Garba=Gujarat|Ghoomar=Rajasthan|Bhangra=Punjab|Lavani=Maharashtra|Bihu=Assam|Hornbill Festival=Nagaland|Wangala Festival=Meghalaya|Chapchar Kut=Mizoram|Yakshagana=Karnataka'],
 ['Where is _ located?','the Taj Mahal=Agra|the Charminar=Hyderabad|the Hawa Mahal=Jaipur|the Gateway of India=Mumbai|the India Gate war memorial=New Delhi|the Victoria Memorial in West Bengal=Kolkata|the Shore Temple=Mamallapuram|the Brihadisvara Temple built by Rajaraja I=Thanjavur|the Sun Temple designed as a stone chariot=Konark|the Golden Temple of Punjab=Amritsar|the Gol Gumbaz=Vijayapura|the Bara Imambara=Lucknow|the Sidi Saiyyed Mosque=Ahmedabad|the Virupaksha Temple at the Vijayanagara capital=Hampi|the Mahabodhi Temple=Bodh Gaya|the Cellular Jail=Sri Vijaya Puram (Port Blair)']);
facts('books','Books & authors',
 ['Who wrote _?','Gitanjali=Rabindranath Tagore|Anandamath=Bankim Chandra Chattopadhyay|Godaan=Munshi Premchand|The Discovery of India=Jawaharlal Nehru|Hind Swaraj=M. K. Gandhi|India Wins Freedom=Maulana Abul Kalam Azad|The Story of My Experiments with Truth=M. K. Gandhi|The Guide=R. K. Narayan|Malgudi Days=R. K. Narayan|Train to Pakistan=Khushwant Singh|The God of Small Things=Arundhati Roy|Midnight’s Children=Salman Rushdie|A Suitable Boy=Vikram Seth|The White Tiger=Aravind Adiga|The Namesake=Jhumpa Lahiri|The Inheritance of Loss=Kiran Desai|The Argumentative Indian=Amartya Sen|A Passage to India=E. M. Forster|Introduction to the Constitution of India=D. D. Basu|Unhappy India=Lala Lajpat Rai|Poverty and Un-British Rule in India=Dadabhai Naoroji|Gita Rahasya=Bal Gangadhar Tilak|The Indian Struggle=Subhas Chandra Bose|Annihilation of Caste=B. R. Ambedkar|The Golden Threshold=Sarojini Naidu|The Village by the Sea=Anita Desai|The Blue Umbrella=Ruskin Bond|The Palace of Illusions=Chitra Banerjee Divakaruni|A Fine Balance=Rohinton Mistry|The Shadow Lines=Amitav Ghosh|Untouchable, the 1935 novel=Mulk Raj Anand|Clear Light of Day=Anita Desai']);
chapter('general','Sports, organisations & transport',1);
facts('sports','Sports & trophies',
 ['Which sport is associated with _?','the Ranji Trophy=Cricket|the Durand Cup=Football|the Santosh Trophy=Football|the Thomas Cup=Badminton|the Uber Cup=Badminton|the Davis Cup=Tennis|the Billie Jean King Cup=Tennis|the Ryder Cup=Golf|the Sultan Azlan Shah Cup=Field hockey|the Ashes=Cricket|the Sudirman Cup=Badminton|the Stanley Cup=Ice hockey|the Webb Ellis Cup=Rugby union|the Beighton Cup=Field hockey|the Wimbledon Championships=Tennis|the FIFA World Cup=Football'],
 ['For which event or sport is _ best known?','Neeraj Chopra=Javelin throw|P. V. Sindhu=Badminton|Abhinav Bindra=Shooting|Mary Kom=Boxing|Mirabai Chanu=Weightlifting|Viswanathan Anand=Chess|Dipa Karmakar=Gymnastics|Sunil Chhetri=Football|Sania Mirza=Tennis|Sakshi Malik=Wrestling|Manika Batra=Table tennis|Pankaj Advani=Billiards and snooker|Bhaichung Bhutia=Football|Dhyan Chand=Field hockey|Anju Bobby George=Long jump|Hima Das=Sprinting']);
facts('org','UN & international organisations',
 ['Which city hosts the headquarters of _?','the United Nations=New York|WHO=Geneva|UNESCO=Paris|FAO=Rome|ILO=Geneva|IMF=Washington, D.C.|the World Bank=Washington, D.C.|WTO=Geneva|the International Court of Justice=The Hague|IAEA=Vienna|the African Union=Addis Ababa|the ASEAN Secretariat=Jakarta|the SAARC Secretariat=Kathmandu|OPEC=Vienna|the International Olympic Committee=Lausanne|Interpol=Lyon'],
 ['Which body has the following core function — _?','international public health coordination=WHO|UN work on education, science and culture=UNESCO|UN children’s welfare programmes=UNICEF|international labour standards=ILO|civil aviation standards=ICAO|international maritime safety standards=IMO|coordination of international postal services=UPU|UN assistance to refugees=UNHCR|international agricultural and food policy=FAO|emergency food assistance as a UN programme=WFP|international atomic energy safeguards=IAEA|international telecommunications coordination=ITU|UN environmental coordination=UNEP|international meteorological cooperation=WMO|development of global intellectual property cooperation=WIPO|principal judicial organ of the UN=ICJ']);
facts('rail','Indian Railways & transport',
 ['Where is the headquarters of India’s _ zone?','South Western Railway=Hubballi|South Eastern Railway=Kolkata|Southern Railway=Chennai|Central Railway=Mumbai|Western Railway=Mumbai|Eastern Railway=Kolkata|Northern Railway=New Delhi|North Central Railway=Prayagraj|North Eastern Railway=Gorakhpur|North Western Railway=Jaipur|Northeast Frontier Railway=Maligaon, Guwahati|East Central Railway=Hajipur|East Coast Railway=Bhubaneswar|South East Central Railway=Bilaspur|West Central Railway=Jabalpur|South Central Railway=Secunderabad'],
 ['Which location is associated with _?','Integral Coach Factory=Chennai|Rail Coach Factory in Punjab=Kapurthala|Modern Coach Factory=Raebareli|Rail Wheel Factory at Yelahanka=Bengaluru|Banaras Locomotive Works=Varanasi|Chittaranjan Locomotive Works=Chittaranjan|the Indian Railways research organisation RDSO=Lucknow|India’s first metro service=Kolkata|the western terminus of the 1853 passenger train at Bori Bunder=Mumbai|the destination of the first Bori Bunder passenger train=Thane|Konkan Railway Corporation’s headquarters=Navi Mumbai|the Pamban rail bridge island terminus region=Rameswaram|the National Rail Museum=New Delhi|the Nilgiri Mountain Railway’s uphill terminus=Udhagamandalam|the hill station served by the Kalka–Shimla Railway=Shimla|the hill station served by the Darjeeling Himalayan Railway=Darjeeling']);


chapter('news','Dated current affairs',1);
const events=[
 [0,5,'Which team lost the 2025 Champions Trophy final to India?','New Zealand','Australia|Pakistan|South Africa'],
 [0,7,'Which fiscal framework did the Union Finance Minister cite when discussing state borrowing limits in December 2025?','FRBM','GST|FEMA|IBC'],
 [0,9,'What new ceiling on insurance FDI was proposed in the 2025–26 Union Budget?','100%','49%|74%|90%'],
 [0,12,'Who issued the December 2025 policy report on internationalising higher education in India?','NITI Aayog','RBI|SEBI|ICMR'],
 [0,23,'When was India’s trade pact with EFTA signed, before taking effect in October 2025?','March 2024','March 2023|May 2025|June 2024'],
 [0,27,'Which High Court introduced the 2025 district judiciary policy on AI use cited in the paper?','Kerala','Patna|Allahabad|Gujarat'],
 [1,3,'Which Bhutanese hydro project was inaugurated during the November 2025 visit by India’s Prime Minister?','Punatsangchhu-II','Tala|Chukha|Mangdechhu'],
 [1,13,'What was the maximum first-time employee benefit under the ELI plan approved in July 2025?','₹15,000','₹5,000|₹20,000|₹25,000'],
 [1,28,'Which UN department produced the 2025 World Urbanization Prospects?','UN DESA','UNICEF|UNESCO|UNDP'],
 [1,35,'Which Pacific country became IUCN’s 90th state member in 2025?','Tuvalu','Fiji|Tonga|Samoa'],
 [2,21,'Which space centre was chosen for India’s third launch pad approved in 2025?','Satish Dhawan Space Centre','Vikram Sarabhai Space Centre|Space Applications Centre|U R Rao Satellite Centre'],
 [2,24,'Where was the second WHO summit on traditional medicine held in December 2025?','New Delhi','Mumbai|Gandhinagar|Hyderabad'],
 [2,29,'What was the Blue Skies 2025 campaign aimed at reducing?','Urban air pollution','Water loss|Soil erosion|Road congestion'],
 [3,2,'What was the eligible Jan Dhan overdraft limit in December 2025?','₹10,000','₹1,000|₹5,000|₹20,000'],
 [3,10,'Who won the women’s 100 m hurdles world title in Tokyo in 2025?','Ditaji Kambundji','Tobi Amusan|Keni Harrison|Jasmine Camacho-Quinn'],
 [3,21,'Which country joined Australia and India in the ACITI partnership announced in November 2025?','Canada','Japan|France|Italy'],
 [3,28,'Which Union territory contains Barren Island, in the news for volcanic activity in 2025?','Andaman and Nicobar Islands','Lakshadweep|Puducherry|Ladakh'],
 [4,7,'Who received the Nobel Peace Prize in 2025?','María Corina Machado','Narges Mohammadi|Malala Yousafzai|Maria Ressa'],
 [4,21,'Which 2025 Panchayat tool creates minutes from recorded meetings?','SabhaSaar','DigiLocker|BHIM|GeM'],
 [4,24,'Which country hosted Exercise Talisman Sabre 2025?','Australia','Spain|Brazil|South Africa'],
 [4,40,'Which city hosted MONDIACULT in 2025?','Barcelona','Paris|Madrid|Rome'],
 [5,1,'Who received The Best FIFA Men’s Player award for 2025?','Ousmane Dembélé','Lionel Messi|Kylian Mbappé|Erling Haaland'],
 [6,22,'Which English fast bowler received a knighthood in 2025?','James Anderson','Stuart Broad|Mark Wood|Jofra Archer'],
 [7,15,'Which period did the Turkish T-shaped pillar discussed in October 2025 belong to?','Neolithic','Iron Age|Bronze Age|Medieval'],
 [8,11,'Approximately what capital outlay did India budget for 2025–26?','₹11.21 lakh crore','₹8.1 lakh crore|₹6.5 lakh crore|₹15.4 lakh crore'],
 [8,28,'Which country agreed terms with India in November 2025 for talks on a comprehensive free trade agreement?','Israel','Argentina|Egypt|Iceland'],
 [8,37,'On what date was International Migrants Day observed in 2025?','18 December','1 May|5 June|10 October'],
 [9,3,'Which disease cost the Americas their regional elimination status in November 2025?','Measles','Polio|Malaria|Cholera'],
 [9,36,'Which traditional stitched vessel was set to sail from Porbandar toward Muscat in December 2025?','INSV Kaundinya','INSV Tarini|INSV Mhadei|INS Vikrant'],
 [11,6,'What was India’s rank in annual net forest area gain in the FAO 2025 assessment?','Third','First|Second|Fifth'],
 [11,13,'Which island nation hosted the underwater interview on marine conservation in 2025?','Palau','Maldives|Sri Lanka|Mauritius'],
 [12,14,'Which area did the January 2025 US–Algeria memorandum cited in the exam cover?','Military cooperation','Food processing|School education|Marine tourism']
];
topic('current','2025 events in 2026 papers',(t,i)=>{
 const [p,n,q,a,opts]=events[i];
 return {...question(t,i,q,a,'The linked shift key identifies '+a+' for this event.',opts.split('|')),source:[p,n]}
});
const planeTest=[
 ['parallelogram',42,48,'In a parallelogram, one angle is 27° below 80% of its neighbour. What is the smaller angle in degrees?',65,'If the larger is x then 1.8x − 27 = 180. Thus x = 115. Subtract from 180.'],
 ['rhombus',19,49,'A 17 cm side and a 30 cm diagonal define a rhombus. How many cm² does it cover?',240,'The half diagonals form an 8-15-17 triangle. Multiply 30 by 16 and halve.'],
 ['triangle',0,41,'A quadrilateral has double the area of a triangle of perimeter 90 cm and sides in ratio 4 : 5 : 6. Use √7 ≈ 2.6. What is its approximate area in cm²?',702,'Sides are 24, 30, 36. Heron gives √(45 × 21 × 15 × 9) = 135√7. Double and substitute.'],
 ['square',8,49,'A regular hexagon and a square enclosing 8649 cm² have equal boundaries. If the hexagon covers k√3 cm², find k.',5766,'The square side is 93. The hexagon side is 62. Six equilateral triangles give 3 × 62²/2 for k.'],
 ['sector',15,49,'A sector has a 24 cm boundary including two radii of 8 cm each. Find its area in cm².',32,'The arc measures 8 cm. Area is arc length × radius ÷ 2.'],
 ['parallelogram',43,66,'A parallelogram has perpendicular height 43 cm above a 97 cm base. Find its area in cm².',4171,'Compute 43 × (100 − 3).'],
 ['trapezium',9,63,'PQRS is a cyclic trapezium with PS ∥ QR. Angle P measures 85°. Find angle R in degrees.',95,'Opposite angles of a cyclic quadrilateral are supplementary.'],
 ['rectangle',17,59,'A rectangle measures 10 cm by √5 cm. Give its area in cm² to two decimal places.',22.36,'Multiply 10 by 2.2360679 and round only at the end.',[22.35,22.37,20.36,22.63]],
 ['rhombus',17,49,'In rhombus ABCD, angle ACB is 50°. Find angle ADB in degrees.',40,'AC bisects angle C, so C is 100° and D is 80°. BD halves D.'],
 ['parallelogram',46,50,'A parallelogram has base 4x² − 7xy + y² and altitude x + y in metres. Evaluate the area in m² at x = 3 and y = −2.',82,'The base becomes 36 + 42 + 4 and the height becomes 1.'],
 ['trapezium',27,57,'In trapezium ABCD, BC ∥ AD and AC = CD. Given angles ABC = 69° and BAC = 23°, calculate ACD in degrees.',4,'ACB = 88° and CAD = 88° by parallelism. Triangle ACD has two angles of 88°.'],
 ['rhombus',53,44,'For x = 2 and y = 1 a rhombus has diagonals y + xy + 5 and y − xy + 7 in metres. Find its area in m².',24,'The diagonals evaluate to 8 and 6. Halve their product.'],
 ['square',23,46,'A square of area 5184 cm² and a regular hexagon have the same perimeter. What is the coefficient of √3 in the hexagon’s area in cm²?',3456,'The new side is 72 × 4/6 = 48. Use 3 × 48²/2.'],
 ['rectangle',34,64,'From P inside rectangle ABCD the distances to A, B and C are 69, 27 and 38 cm respectively. Find PD in cm.',74,'Opposite squared distances have equal sums. PD² = 69² + 38² − 27² = 5476.'],
 ['rhombus',56,49,'A rhombus has perimeter 102 cm. Its diagonals are in the ratio 8 : 15. Find the area in cm².',540,'Side = 25.5. Scale the 8-15-17 right triangle by 1.5 for half diagonals. Area = 24 × 45 ÷ 2.'],
 ['parallelogram',50,62,'A parallelogram has base 3x − 5y + 4 and altitude x − 5y. Which polynomial gives its area?','3x² − 20xy + 25y² + 4x − 20y','Expand the product. Combine −15xy with −5xy.',['3x² − 10xy + 25y² + 4x − 20y','3x² − 20xy − 25y² + 4x − 20y','3x² − 20xy + 25y² + 4x + 20y']]
];
const originalTopics=topics.slice();

chapter('verbal','Verbal reasoning',0);
const puzzles='TRAIN BRICK CHAIR CROWN BREAD PLANT MANGO WATER TABLE HOUSE HORSE TIGER SHINE NORTH SOUTH EARTH CLOUD LIGHT SUGAR RIVER PLANE TRACK FIELD HEART WATCH SOUND METAL BEACH GRAPE SMILE DANCE STONE'.replace('CLOCK','CROWN').split(' ');
topic('jumble','Word jumbling',(t,i)=>{
 const a=puzzles[i],b=shuffle([...a],352+i).join('');
 const code=Array.from(a,x=>b.indexOf(x)+1);
 const swaps=[[0,1],[2,3],[1,4],[3,4],[0,3]].map(([x,y])=>{const c=code.slice();[c[x],c[y]]=[c[y],c[x]];return c.join('')});
 return question(t,i,`Number the letters of ${b} from 1 to 5. Which order produces ${a}?`,code.join(''),`Locate the letters of ${a} one at a time. Their original positions are ${code.join(', ')}.`,swaps)
});
const issues=[
 ['A display shows an old train schedule','verify the current timetable','update the display','remove the station clock','repaint the waiting room'],
 ['A library has a growing exam-season queue','check peak-hour demand','add a temporary issue desk','reduce the opening hours','remove the returns desk'],
 ['A classroom projector fails before a lesson','check the projector connections','prepare a board-based lesson','replace all the chairs','delete the lesson notes'],
 ['Books are being shelved under the wrong headings','audit the affected shelves','add clear category labels','change the library logo','replace the window curtains'],
 ['A new bus route is missing from the city map','confirm the route with the operator','publish a corrected map','remove all bus stops','increase parking fees'],
 ['A school garden is drying out during holidays','check soil moisture','arrange watering when needed','remove the watering cans','paint the gate'],
 ['An online timetable has two periods in the same room at the same time','verify the booking records','move one class to a free room','change the school emblem','print extra copies of the clash'],
 ['A printer produces faint copies','check the toner level','run the printer quality test','change the wall colour','increase the number of copies'],
 ['A study hall is noisy due to phone calls','remind visitors of the quiet rule','designate a call area outside','remove the wall clock','replace the stationery'],
 ['A help desk receives the same registration query repeatedly','improve the instructions','publish a short FAQ','remove the help page','change the desk colour'],
 ['A class finds a suspected typo in the test key','check the original solution','ask a teacher to verify the key','discard all answer sheets','cancel unrelated classes'],
 ['Seats are double-booked for a concert','audit the duplicate tickets','arrange alternate seats where available','replace the stage curtains','redesign the programme cover'],
 ['Several sports club members report missing a rescheduled session','check who received the notice','send future updates through agreed channels','change the uniform','reduce practice time'],
 ['A public reading room has several broken lights','report the fault for repair','move readers to well-lit seats','buy extra magazines','rearrange the catalogue'],
 ['A museum map has an incorrect room label','verify the room numbering','correct the printed legend','rename the gift shop','change the ticket colour'],
 ['An exam room has fewer desks than registered candidates','verify the headcount','arrange the additional desks','remove more desks','change the examination subject']
];
topic('actions','Statements & courses of action',(t,i)=>{
 const [s,a,b,c,d]=issues[i%16],j=(i+Math.floor(i/16)*2)%4,x=[a,c,a,c][j],y=[d,b,b,d][j];
 return question(t,i,`${s}. Which actions directly help address this situation? I. ${x}. II. ${y}.`,verdict[j],`Useful measures would be to ${a} and ${b}. Evaluate each action independently.`,verdict)
});
chapter('public','Abbreviations & institutions',1);
facts('abbrev','Common abbreviations',
 ['What does _ stand for in its standard Indian institutional or computing context?','RBI=Reserve Bank of India|SEBI=Securities and Exchange Board of India|UPI=Unified Payments Interface|IFSC=Indian Financial System Code|NEFT=National Electronic Funds Transfer|RTGS=Real Time Gross Settlement|GST=Goods and Services Tax|GDP=Gross Domestic Product|UIDAI=Unique Identification Authority of India|NHAI=National Highways Authority of India|FSSAI=Food Safety and Standards Authority of India|ISRO=Indian Space Research Organisation|DRDO=Defence Research and Development Organisation|CAG=Comptroller and Auditor General|UPSC=Union Public Service Commission|IRCTC=Indian Railway Catering and Tourism Corporation|PNR=Passenger Name Record|RRB in a railway recruitment notice=Railway Recruitment Board|CPU=Central Processing Unit|RAM=Random Access Memory|ROM=Read Only Memory|BIOS=Basic Input Output System|ASCII=American Standard Code for Information Interchange|LAN=Local Area Network|WAN=Wide Area Network|USB=Universal Serial Bus|URL=Uniform Resource Locator|HTTP=Hypertext Transfer Protocol|PDF=Portable Document Format|HTML=Hypertext Markup Language|OCR=Optical Character Recognition|GPS=Global Positioning System']);
facts('institutions','Government & public sector bodies',
 ['Identify the Indian body associated with _.','issuing Aadhaar numbers=UIDAI|administering the civil services exam at Union level=UPSC|publishing national crime statistics through Crime in India=NCRB|issues of human rights at the national commission level=NHRC|supervision of competition and prevention of anti-competitive practices=CCI|national food safety standards=FSSAI|telecom regulation=TRAI|national standards and the ISI mark=BIS|operating the Indian postal system=Department of Posts|national highway development and maintenance under its mandate=NHAI|national space research=ISRO|defence technology research=DRDO|India’s central bank=RBI|atomic research at Trombay=BARC|national school curriculum frameworks and school textbooks=NCERT|coordination of university education under the 1956 Act=UGC'],
 ['Which public sector organisation is best described by _?','a power producer established as National Thermal Power Corporation=NTPC Limited|the state-owned steel producer with plants at Bhilai and Bokaro=SAIL|the coal mining group headquartered in Kolkata=Coal India Limited|the upstream oil company formerly known as the Oil and Natural Gas Commission=ONGC|the heavy electrical equipment manufacturer formed in 1964=BHEL|the aerospace manufacturer headquartered in Bengaluru whose name begins with Hindustan=HAL|the rail travel catering and online ticketing corporation=IRCTC|the dedicated railway freight corridor corporation=DFCCIL|operating many Indian civil airports as a statutory authority=Airports Authority of India|the public foodgrain procurement and distribution corporation=FCI|the state life insurer created in 1956=LIC|the insurer of Indian bank deposits=DICGC|the government development bank for exports and imports=EXIM Bank|the public telecommunications company formed in 2000 to take over DoT service operations=BSNL|the state-owned power transmission utility commonly called POWERGRID=Power Grid Corporation of India|the public shipyard in Kochi that built INS Vikrant=Cochin Shipyard Limited']);
chapter('people','Personalities & honours',1);
facts('peopleknown','Famous personalities',
 ['Identify the person associated with _.','the White Revolution in India=Verghese Kurien|the Green Revolution in India as a prominent agricultural geneticist=M. S. Swaminathan|the Chipko movement as the woman who led the Reni protest=Gaura Devi|the Bhoodan movement=Vinoba Bhave|the founding of the Missionaries of Charity=Mother Teresa|the popular title Missile Man of India=A. P. J. Abdul Kalam|the first Indian journey into space=Rakesh Sharma|the first Indian woman to summit Everest=Bachendri Pal|the role of India’s first woman IPS officer=Kiran Bedi|the post of India’s first woman Prime Minister=Indira Gandhi|the post of India’s first woman President=Pratibha Patil|the post of India’s first President=Rajendra Prasad|the post of India’s first Vice-President=S. Radhakrishnan|the chair of the Constitution’s Drafting Committee=B. R. Ambedkar|the title Iron Man of India=Vallabhbhai Patel|the title Frontier Gandhi=Khan Abdul Ghaffar Khan'],
 ['Who is linked with _?','the first human journey into space=Yuri Gagarin|the first woman in space=Valentina Tereshkova|the first human footsteps on the Moon=Neil Armstrong|the first woman to climb Everest=Junko Tabei|the first successful Everest ascent alongside Tenzing Norgay=Edmund Hillary|the first female Nobel laureate=Marie Curie|the presidency of post-apartheid South Africa as its first Black president=Nelson Mandela|the founding of the Red Cross as a Swiss humanitarian=Henry Dunant|the founding of modern nursing and the Crimean War=Florence Nightingale|the publication of On the Origin of Species=Charles Darwin|the invention of the Braille writing system=Louis Braille|the first Secretary-General of the United Nations=Trygve Lie|the first woman Prime Minister of any country=Sirimavo Bandaranaike|the title Lady with the Lamp=Florence Nightingale|the creation of the Nobel Prizes by his will=Alfred Nobel|the painting of the Mona Lisa=Leonardo da Vinci']);
facts('honours','Awards & recognition',
 ['What field is most closely linked to _?','the Dadasaheb Phalke Award=Cinema|the Arjuna Award=Sports|the Dronacharya Award=Sports coaching|the Jnanpith Award=Literature|the Sahitya Akademi Award=Literature|the Booker Prize=Literature|the Fields Medal=Mathematics|the Abel Prize=Mathematics|the Pritzker Prize=Architecture|the Grammy Awards=Music|the Academy Awards in Hollywood=Cinema|the Turing Award=Computing|the Ballon d’Or=Football|the B. C. Roy Award in India=Medicine|the Sangeet Natak Akademi Awards=Performing arts|the Major Dhyan Chand Khel Ratna=Sports'],
 ['Identify the recipient of _.','the first Nobel Prize awarded to an Indian=Rabindranath Tagore|the 1930 Nobel Prize in Physics for work on light scattering=C. V. Raman|the 1979 Nobel Peace Prize=Mother Teresa|the 1998 economics Nobel memorial prize for welfare economics=Amartya Sen|the 2014 Peace Nobel shared with Malala Yousafzai=Kailash Satyarthi|the 1997 Booker for The God of Small Things=Arundhati Roy|the 2008 Booker for The White Tiger=Aravind Adiga|the 1981 Booker for Midnight’s Children=Salman Rushdie|the 2006 Booker for The Inheritance of Loss=Kiran Desai|India’s first individual Olympic gold medal=Abhinav Bindra|India’s first Olympic gold in athletics=Neeraj Chopra|India’s first Olympic medal won by a woman=Karnam Malleswari|the first Bharat Ratna given to a sportsperson=Sachin Tendulkar|the first Bharat Ratna awarded to a woman=Indira Gandhi|the first Oscar won by an Indian, for costume design=Bhanu Athaiya|the first Dadasaheb Phalke Award=Devika Rani']);
chapter('life','Life science & biodiversity',1);
facts('flora','Flora & fauna of India',
 ['Identify the species or plant group associated with _.','the single-horned flagship mammal at Kaziranga=Indian rhinoceros|the big cat native to Gir=Asiatic lion|the threatened deer of Keibul Lamjao=Sangai|the endemic wild goat of the southern Western Ghats=Nilgiri tahr|the long, narrow-snouted river crocodilian=Gharial|the wild equid in Gujarat’s Little Rann=Indian wild ass|the native red-and-white arboreal mammal of the eastern Himalayas=Red panda|India’s national aquatic animal=Ganges river dolphin|India’s national bird=Indian peafowl|India’s national tree=Banyan|India’s national animal=Tiger|the Sundarbans tree that gives the region its commonly attributed name=Sundari|salt-tolerant intertidal forests=Mangroves|conifers with needle-like leaves commonly used for resin production in Himalayan forests=Chir pine|the timber tree with botanical name Tectona grandis=Teak|the tree with botanical name Shorea robusta=Sal'],
 ['Which state is associated with _?','the wild Asiatic lions of Gir=Gujarat|the protected one-horned rhinos of Pobitora=Assam|the Sangai’s floating habitat=Manipur|the Nilgiri tahr population in Eravikulam=Kerala|the Olive Ridley nesting beach at Gahirmatha=Odisha|the great Indian bustard habitat of Desert National Park=Rajasthan|the lion conservation site of Barda=Gujarat|the red panda habitat of Singalila National Park=West Bengal|the tiger habitat of Bandipur=Karnataka|the mangroves of Pichavaram=Tamil Nadu|the golden langur habitat at Chakrashila=Assam|the hard-ground barasingha conservation effort at Kanha=Madhya Pradesh|the clouded leopard habitat in Nokrek=Meghalaya|the birds of Ranganathittu sanctuary=Karnataka|the elephant habitat of Wayanad Wildlife Sanctuary=Kerala|the birds of Harike wetland=Punjab']);
facts('lifeforms','Plant & animal classification',
 ['Which class includes _?','the blue whale=Mammalia|the bat=Mammalia|the platypus=Mammalia|the dolphin=Mammalia|the penguin=Aves|the ostrich=Aves|the kiwi bird=Aves|the kingfisher=Aves|the crocodile in traditional school classification=Reptilia|the cobra in traditional school classification=Reptilia|the tortoise in traditional school classification=Reptilia|the frog=Amphibia|the salamander=Amphibia|the toad=Amphibia|the butterfly=Insecta|the spider=Arachnida'],
 ['Identify the biological group or process described by _.','flowering plants with seeds enclosed in fruits=Angiosperms|seed plants with naked seeds=Gymnosperms|nonvascular land plants including mosses=Bryophytes|vascular spore-bearing plants including ferns in traditional classification=Pteridophytes|seedlings with one cotyledon=Monocots|seedlings with two cotyledons in traditional classification=Dicots|the transfer of pollen to the stigma=Pollination|fusion of male and female gametes=Fertilisation|loss of water as vapour from aerial plant surfaces=Transpiration|the emergence of a seedling from a seed=Germination|the growth response of shoots toward light=Phototropism|root growth in response to gravity=Gravitropism|animals that consume only plants=Herbivores|animals that feed on plants and animals=Omnivores|animals that prey on other animals for food=Carnivores|animals lacking a vertebral column=Invertebrates']);

const generators=new Map(),prefix='rrb-1-';
function register(slug,name,count,mins,sub,back,make,adapted=false){
 const id=prefix+slug;
 const test={id,name:'NTPC · '+name,type:'ntpc',level:'Mixed',questionCount:count,marks:count,minutes:mins,pointsPerCorrect:1,penaltyPerWrong:1/3,subject:D.subjects[sub]||'NTPC',subjectIndex:sub,back,adapted,
 sourceNote:adapted?'Adapted PYQs. These questions are reworded and may use different choices or ask for a shorter calculation. Each has a link to its original shift in the answer review.':'Extra practice written for NTPC revision. These questions are separate from the previous-year papers. Timings are practice targets.'};
 generators.set(id,make);D.catalog.push(test);return id
}
const seconds=[50,24,80],build=(t,i)=>t.make(t,i);
// Preserve the membership and order of existing mixed tests and saved attempts.
const sectionPool=topics.slice(), historyUnits=[];
for(const u of window.RRB_HISTORY||[]){
 const {items,...meta}=u;
 const queue=shuffle(items,Array.from(u.id).reduce((v,c)=>31*v+c.charCodeAt(0)|0,71));
 const t={...meta,subject:1,chapter:'history',refs:[],make:(t,i)=>{
  const [stem,key,why,choices,clues]=queue[i];
  const q=question(t,i,stem,key,why,choices);
  const alt=q.options.find(o=>o!==key);
  if(clues?.[alt])q.explanation=why+' Compare with '+alt+' → '+clues[alt]+'.';
  return q
 }};
 historyUnits.push(t);topics.push(t)
}
for(const t of topics){
 const back=t.era?'history/'+t.id:t.chapter;
 t.full=register(t.id,t.name,32,Math.ceil(32*seconds[t.subject]/60),t.subject,back,()=>range(32,i=>build(t,i)),t.id==='current');
 t.fast=register(t.id+'-10',t.name+' · Sprint',10,Math.ceil(10*seconds[t.subject]/60),t.subject,back,()=>shuffle(range(32,i=>i),619).slice(0,10).map(i=>build(t,i)),t.id==='current')
}
// Version the new practice sets so old attempts and paused exams retain their exact questions.
const normalized=s=>String(s).toLowerCase().replace(/\([^)]*\)/g,'').replace(/[^a-z0-9]/g,'').replace('rajarammohanroy','rajarammohanroy');
for(const t of historyUnits){
 const entries=window.RRB_HISTORY_PYQS?.[t.id]||[];
 if(!entries.length)continue;
 const past=entries.map(([ref,stem,key,why,choices],i)=>{
  const q=question(t,1000+i,stem,key,why,choices);
  if(ref){q.source=ref;if(!t.past.some(([p,n])=>p===ref[0]&&n===ref[1]))t.past.push(ref)}
  else q.externalSource=t.external;
  q.historyPyq=true;return q
 });
 const norm=s=>normalized(s).replace(/(?:the|battleof|king|emperor)/g,'').replace('rajarammohunroy','rajarammohanroy').replace('rajarammohanroy','rajarammohanroy');
 const excluded=new Set(past.map(q=>norm(q.options[q.answer])));
 const original=range(32,i=>build(t,i));
 const remaining=original.filter(q=>!excluded.has(norm(q.options[q.answer])));
 // Retain at least 30 items and at least ten distinct extra questions wherever possible.
 // If a concept overlaps, use a different original fact instead of a repeat.
 const size=Math.min(Math.max(32,past.length+10),past.length+remaining.length);
 const full=shuffle([...past,...remaining.slice(0,size-past.length)],1733);
 const sprint=shuffle([...shuffle(past,831).slice(0,10),...remaining.slice(0,Math.max(0,10-past.length))],582);
 t.legacyFull=t.full;t.legacyFast=t.fast;t.pyqCount=past.length;t.practiceCount=full.length-past.length;
 const back='history/'+t.id;
 t.full=register(t.id+'-pyq',t.name+' · PYQs + practice',full.length,Math.ceil(full.length*24/60),1,back,()=>full.map(q=>({...q})));
 t.fast=register(t.id+'-pyq-10',t.name+' · PYQ sprint',sprint.length,Math.ceil(sprint.length*24/60),1,back,()=>sprint.map(q=>({...q})));
 for(const [id,qs] of [[t.full,full],[t.fast,sprint]]){
  const test=D.catalog.find(x=>x.id===id),n=qs.filter(q=>q.historyPyq).length;
  test.mixedSources=true;test.sourceNote=n+' reworded, source-linked PYQs + '+(qs.length-n)+' extra practice questions. Each PYQ is marked with its exam date and shift where published. The original reference is available in answer review.';
 }
}
function mix(pool,count,seed){
 const order=shuffle(pool,seed);
 return range(count,i=>{const t=order[i%order.length],j=Math.floor(i/order.length);return build(t,shuffle(range(32,x=>x),seed+i%order.length)[j])})
}
for(const c of chapters)c.test=register('mix-'+c.id,c.name+' · Mixed',30,Math.ceil(30*seconds[c.subject]/60),c.subject,c.id,()=>mix(c.topics,30,917),c.id==='news');
const mock=register('mock','Graduate CBT 1 · Mixed practice',100,90,-1,'',()=>[1,2,0].flatMap(s=>mix(originalTopics.filter(t=>t.subject===s&&t.id!=='current'),s===1?40:30,426+s)));
const planes=register('plane-past','Mensuration 2D · Adapted PYQs',16,22,2,'plane',()=>planeTest.map(([slug,p,n,...args],i)=>({...question(topics.find(t=>t.id===slug),32+i,...args),source:[p,n]})),true);
const sections=[0,1,2].map(s=>register('section-'+s,fields[s]+' · Section drill',s===1?40:30,[25,16,40][s],s,['reasoning','ga','maths'][s],()=>mix(sectionPool.filter(t=>t.subject===s&&t.id!=='current'),s===1?40:30,210+s)));
const oldGet=D.getQuestions;
D.getQuestions=t=>generators.has(t.id)?generators.get(t.id)():oldGet(t);
window.NTPC={topics,historyUnits,chapters,fields,planes,mock,sections,prefix,revisionPairs};
})();
