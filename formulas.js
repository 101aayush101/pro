/* Original exam revision notes keyed to the existing NTPC topic IDs.
   Each entry has a compact reference, a caution, and a worked check. */
(function(N){
'use strict';
const notes={};
function add(id,table,tip,problem,solution){
 notes[id]={rules:table.split('|').map(r=>r.split('~')),tip,problem,solution}
}
add('parallelogram',
'Area~A = bh = ab sin θ|Perimeter~P = 2(a + b)|Adjacent angles~∠A + ∠B = 180°|Opposite angles~∠A = ∠C and ∠B = ∠D|Diagonals meet at O~AO = OC and BO = OD|Diagonal squares~AC² + BD² = 2(a² + b²)',
'Use the perpendicular height to base b. The sloping side a is only a height when θ = 90°. The diagonals bisect one another but can have different lengths.',
'One angle is 27° less than 4/5 of the next angle. Find the smaller angle.',
'Let the larger angle be x. Then x + 0.8x − 27° = 180°, so x = 115°. The smaller angle is 180° − 115° = 65°.');
add('triangle',
'Area~A = bh/2 = ½ab sin C|Semiperimeter~s = (a + b + c)/2|Heron’s formula~A = √[s(s − a)(s − b)(s − c)]|Equilateral side a~A = √3 a²/4 and h = √3 a/2|Inradius r, circumradius R~A = rs = abc/(4R)|Right triangle, hypotenuse c~r = (a + b − c)/2 and R = c/2',
'For a right triangle, the two perpendicular legs are the base and height. Look for sides proportional to 3–4–5, 5–12–13, 7–24–25 or 8–15–17.',
'Find the area of a triangle with sides 13, 14 and 15 cm.',
's = 21 cm. Heron gives √(21 × 8 × 7 × 6) = √7056 = 84 cm².');
add('square',
'Side a~P = 4a and A = a²|Diagonal d~d = a√2 and A = d²/2|From perimeter~A = P²/16|Inner path of width w~Path area = a² − (a − 2w)²|Side increases by x%~Area rises by (2x + x²/100)%',
'A path along all four sides changes each dimension twice. For an outside path, subtract the old area from (a + 2w)².',
'A square has a 14 cm diagonal. What is its area?',
'A = 14²/2 = 98 cm². No need to find the side.');
add('rectangle',
'Area~A = lb|Perimeter~P = 2(l + b)|Diagonal~d = √(l² + b²)|Outside path of width w~(l + 2w)(b + 2w) − lb|Point X inside ABCD~XA² + XC² = XB² + XD²',
'Fencing uses perimeter. Covering or tiling uses area. Convert every length to the same unit before multiplying.',
'The diagonal is 25 m and the breadth is 7 m. Find the perimeter.',
'l = √(625 − 49) = 24 m. P = 2(24 + 7) = 62 m.');
add('rhombus',
'Area~A = d₁d₂/2 = ah = a² sin θ|Side a~a = ½√(d₁² + d₂²)|Perimeter~P = 4a|Diagonal relation~d₁² + d₂² = 4a²',
'The diagonals bisect each other at 90° and bisect the vertex angles. Use half of each diagonal with the side in Pythagoras.',
'Side = 17 cm and one diagonal = 30 cm. Find the area.',
'Half the other diagonal = √(17² − 15²) = 8 cm. A = 30 × 16/2 = 240 cm².');
add('trapezium',
'Parallel sides a and b~A = (a + b)h/2|Midsegment~m = (a + b)/2|Height~h = 2A/(a + b)|Isosceles, equal legs c~h = √[c² − ((b − a)/2)²]',
'Use the perpendicular separation of the two parallel edges. Each pair of angles along the same non-parallel leg sums to 180°.',
'The parallel edges are 10 and 16 m. Both legs are 5 m. Find the area.',
'Each overhang is 3 m. Height = √(25 − 9) = 4 m. Area = 13 × 4 = 52 m².');
add('circle',
'Diameter~d = 2r|Circumference~C = 2πr = πd|Area~A = πr² = C²/(4π)|Ring, outer R and inner r~A = π(R² − r²)|Rolling distance~Distance = turns × 2πr',
'Check whether the given length is a radius or diameter. Keep π exact until the question gives a value or asks for rounding.',
'A wheel of diameter 70 cm rolls for 20 turns. Use π = 22/7. Find the distance in metres.',
'One turn covers 220 cm. The distance is 4400 cm = 44 m.');
add('sector',
'Central angle θ in degrees~Arc L = (θ/360°) × 2πr|Sector area~A = (θ/360°) × πr² = rL/2|Sector perimeter~P = L + 2r|Semicircle~A = πr²/2 and P = πr + 2r|Quadrant~A = πr²/4 and P = πr/2 + 2r|Minor segment~A = sector area − ½r² sin θ',
'A sector boundary includes two straight radii. An arc has no straight edges.',
'A sector has perimeter 24 cm and radius 8 cm. Find its area.',
'Arc = 24 − 16 = 8 cm. Area = 8 × 8/2 = 32 cm².');
add('cube',
'Volume~V = a³|Total surface area~TSA = 6a²|Lateral surface area~LSA = 4a²|Face diagonal~d = a√2|Space diagonal~D = a√3|Total edge length~12a',
'Doubling the side multiplies each area by 4 and the volume by 8. A space diagonal joins opposite corners through the solid.',
'A cube has total surface area 216 cm². Find its volume.',
'One face has area 216/6 = 36 cm². The side is 6 cm, so V = 216 cm³.');
add('cuboid',
'Volume~V = lbh|Total surface area~TSA = 2(lb + bh + hl)|Four walls~LSA = 2h(l + b)|Space diagonal~D = √(l² + b² + h²)|Open top~Area = lb + 2h(l + b)',
'For painting a room, start with the four walls and subtract windows and doors. Add the ceiling only if requested. 1000 cm³ = 1 L.',
'A tank measures 50 cm × 40 cm × 30 cm inside. How many litres can it hold?',
'V = 60,000 cm³. Divide by 1000 to get 60 L.');
add('cylinder',
'Volume~V = πr²h|Curved surface area~CSA = 2πrh|Closed cylinder~TSA = 2πr(h + r)|One end open~Area = 2πrh + πr²|Hollow cylinder~V of material = πh(R² − r²)',
'Unroll the curved wall to get a rectangle of width 2πr and height h. Add one circle per closed end.',
'A cylinder has radius 7 cm and height 10 cm. Use π = 22/7. Find the curved area.',
'CSA = 2 × (22/7) × 7 × 10 = 440 cm². The two bases are excluded.');
add('cone',
'Slant height~ℓ = √(r² + h²)|Volume~V = πr²h/3|Curved surface area~CSA = πrℓ|Total surface area~TSA = πr(ℓ + r)|When unrolled~Sector radius = ℓ and arc = 2πr',
'Use vertical height h for volume and slant height ℓ for curved area. A cone has one third the volume of a cylinder of the same base and height.',
'Radius = 3 cm and height = 4 cm. Find the total surface area.',
'ℓ = √(9 + 16) = 5 cm. TSA = π × 3 × (5 + 3) = 24π cm².');
add('sphere',
'Volume~V = 4πr³/3 = πd³/6|Surface area~A = 4πr² = πd²|Largest cross section~A = πr²|Recasting equal small spheres~Count = (R/r)³',
'When a solid is melted and recast without loss, volume stays constant. Surface area can change.',
'A sphere of radius 6 cm is recast into identical spheres of radius 2 cm. How many?',
'The radius ratio is 3. The volume ratio is 3³ = 27, so 27 spheres can be made.');
add('hemisphere',
'Volume~V = 2πr³/3|Curved surface area~CSA = 2πr²|Circular base~A = πr²|Total surface area~TSA = 3πr²',
'A hemispherical bowl has an open mouth. Count the flat base only for a closed solid or an exposed cut face.',
'A sphere of radius 7 cm is cut into equal halves. Use π = 22/7. How much new surface area appears?',
'Two circular faces are exposed. Increase = 2π × 7² = 308 cm².');
add('divisibility',
'Division algorithm~N = dq + r, with 0 ≤ r < d|Divisible by 3 or 9~Digit sum is divisible by 3 or 9 respectively|Divisible by 4 or 8~Check the last 2 or 3 digits respectively|Divisible by 11~Alternating digit sum is a multiple of 11|Common remainder r~N = k × LCM + r|Largest N at most M~N = LCM × ⌊(M − r)/LCM⌋ + r',
'Circle “largest” or “smallest” first. Several options may give the right remainder. For the largest four-digit answer use M = 9999. The floor brackets mean round down.',
'Find the largest four-digit number leaving remainder 5 on division by 12, 18 and 30.',
'LCM = 180. The largest multiple below 9999 − 5 is 180 × 55 = 9900. Add 5 to get 9905.');
add('hcf',
'Two positive integers~HCF × LCM = a × b|Prime factors~HCF takes minimum exponents, LCM takes maximum|Largest divisor, same remainder~HCF of the nonzero pairwise differences|Specified remainders~HCF of (number − remainder) values|Fractions in lowest terms~HCF = HCF of numerators / LCM of denominators|Fractional LCM~LCM of numerators / HCF of denominators',
'For repeating events use the LCM. For equal pieces with no waste use the HCF. The product shortcut only applies to two numbers. Each remainder must be smaller than the divisor.',
'Bells ring every 12, 18 and 30 seconds. When do they next ring together?',
'LCM = 2² × 3² × 5 = 180 seconds = 3 minutes.');
add('factors',
'Prime form~N = pᵃqᵇ… with distinct primes|Positive divisor count~(a + 1)(b + 1)…|Perfect square~Every prime exponent is even|Perfect cube~Every exponent is a multiple of 3|Sum of divisors~(1 + p + … + pᵃ)(1 + q + … + qᵇ)…',
'For the least multiplier, supply only missing prime powers. For the least divisor, remove the excess powers.',
'What is the smallest positive multiplier that makes 540 a square?',
'540 = 2² × 3³ × 5. Pair the unpaired 3 and 5 by multiplying by 15. The result is 8100 = 90².');
add('units',
'Last digits, powers from 1~2 → 2, 4, 8, 6 and 3 → 3, 9, 7, 1|Four-term cycles~7 → 7, 9, 3, 1 and 8 → 8, 4, 2, 6|Two-term cycles~4 → 4, 6 and 9 → 9, 1|Fixed final digits~0, 1, 5, 6 for positive powers|Trailing zeros of n!~⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + …',
'For a positive power, remainder 0 after dividing the exponent by cycle length means the last term. In a general product count pairs of factors 2 and 5.',
'What is the units digit of 7⁷²? How many trailing zeros does 100! have?',
'72 is divisible by 4, so take the last digit of the cycle, 1. For 100! the count is 20 + 4 = 24.');
add('bodmas',
'Order~Brackets → powers and roots → × or ÷ → + or −|Same priority~Work from left to right|Minus before a bracket~a − (b − c) = a − b + c|Fraction bar~Evaluate numerator and denominator separately',
'Multiplication and division have the same priority. Check whether a negative sign is inside the brackets before squaring.',
'Simplify 48 ÷ 6 × 2 − (7 − 4)².',
'48 ÷ 6 × 2 = 16. The bracket gives 3² = 9. Result = 7.');
add('fractions',
'Add or subtract~a/b ± c/d = (ad ± bc)/(bd)|Multiply~(a/b)(c/d) = ac/(bd)|Divide by a nonzero fraction~(a/b) ÷ (c/d) = ad/(bc)|Compare, b and d positive~a/b > c/d if ad > bc|Successive spending~Remaining fraction = (1 − x)(1 − y)',
'Cancel common factors across products. Never cancel individual terms across a plus or minus sign.',
'Spend 1/4 of a sum, then 1/3 of what is left. If ₹600 remains, find the original amount.',
'The fraction left is (3/4)(2/3) = 1/2, so the original amount is ₹1200.');
add('decimals',
'Terminating decimal~Reduced denominator has only factors 2 and 5|Pure recurring block~0.272727… = 27/99|Mixed recurring block~0.1666… = (16 − 1)/90|Common conversions~0.125 = 1/8, 0.375 = 3/8, 0.625 = 5/8|Decimal division~Scale both numbers by the same power of 10',
'To convert a repeating decimal, use one 9 for each repeating digit and one 0 for each non-repeating decimal digit.',
'Convert 0.23333… into a fraction.',
'Subtract the part before the repeat. (23 − 2)/90 = 21/90 = 7/30.');
add('indices',
'Multiply and divide~aᵐ × aⁿ = aᵐ⁺ⁿ and aᵐ/aⁿ = aᵐ⁻ⁿ|Power of a power~(aᵐ)ⁿ = aᵐⁿ|Negative and zero powers~a⁻ⁿ = 1/aⁿ and a⁰ = 1 for a ≠ 0|Square roots~√(a²) = abs(a) and √(ab) = √a × √b for a,b ≥ 0|Conjugates~(√a + √b)(√a − √b) = a − b',
'Use positive bases for general fractional exponent rules. A square root does not distribute over a sum.',
'Simplify √75 + √12 − √27.',
'Take out the square factors. (5 + 2 − 3)√3 = 4√3.');

add('ratio',
'Split a total T in a ∶ b~Shares = Ta/(a + b) and Tb/(a + b)|From a difference D, a > b~One part = D/(a − b)|A ∶ B = a ∶ b and B ∶ C = c ∶ d~A ∶ B ∶ C = ac ∶ bc ∶ bd|Change in a ratio~Write the original values as ax and bx',
'For “how much more”, multiply the difference in parts by the value of one part. Do not report the larger share itself.',
'Divide ₹1680 in 3 ∶ 5 ∶ 6. How much more does the largest share receive than the smallest?',
'One part = ₹1680/14 = ₹120. The gap is 6 − 3 = 3 parts, so the answer is ₹360.');
add('proportion',
'Proportion~a ∶ b = c ∶ d implies ad = bc|Fourth proportional~d = bc/a|Third proportional to a, b~c = b²/a|Mean proportional~x = √(ab) for positive a, b|Direct variation~y/x is constant|Inverse variation~xy is constant',
'Decide whether doubling the first quantity doubles or halves the second. Hold other quantities fixed.',
'12 equal pumps take 15 hours to drain a tank. How long do 20 pumps take?',
'The work is fixed. 12 × 15 = 20 × t, so t = 9 hours.');
add('mixture',
'Weighted mean~m = (ax + by)/(x + y)|Alligation when a < m < b~Cheaper ∶ dearer = (b − m) ∶ (m − a)|Remove x from volume V and refill n times~Original component left = initial amount × (1 − x/V)ⁿ|Dilution with water~Initial concentration × V₁ = final concentration × V₂',
'In alligation, the quantity of the cheaper item uses the gap on the dearer side. Repeated replacement assumes thorough mixing each time.',
'Mix rice at ₹40 and ₹60 per kg to average ₹48. Find the cheaper-to-dearer ratio.',
'(60 − 48) ∶ (48 − 40) = 12 ∶ 8 = 3 ∶ 2.');
add('partnership',
'Investment weight~w = capital × time|Profit ratio~A ∶ B = C₁t₁ ∶ C₂t₂|Individual profit~Share = distributable profit × w / total weight|Changing capital~Add capital × time for each interval',
'Deduct a working partner’s agreed salary or commission before splitting the remaining profit. Add that payment back to their share.',
'A invests ₹6000 for 8 months. B invests ₹4000 for 9 months. Split a ₹7000 profit.',
'Weights are 48,000 and 36,000, a 4 ∶ 3 ratio. A receives ₹4000 and B ₹3000.');
add('percent',
'Percentage change~100 × (new − old)/old|Successive signed rates x, y~Net % = x + y + xy/100|Equal rise and fall x%~Loss % = x²/100|Original after a rise of x%~Old = new × 100/(100 + x)|Price up x%, spending fixed~Consumption cut % = 100x/(100 + x)|Useful equivalents~1/6 = 16⅔%, 1/8 = 12½%, 1/12 = 8⅓%',
'Use the original value as the denominator. A is 25% more than B means B is 20% less than A.',
'A price rises by 20% and then falls by 10%. What is the net change?',
'Start at 100. It becomes 120, then 108. Net increase = 8%.');
add('profit',
'Profit or loss~Profit = SP − CP and loss = CP − SP|Profit percentage~100 × profit/CP|Selling price~SP = CP × (1 ± rate/100)|Recover cost~CP = 100 × SP/(100 ± rate)|Equal SP, equal gain and loss rates x~Overall loss % = x²/100|False weight, cost price charged~Gain % = 100 × (correct weight − given weight)/given weight',
'CP includes applicable transport and repair costs. Profit and loss rates are normally based on CP. The equal-rate shortcut needs equal selling prices.',
'Two items sell for ₹960 each. One gains 20%, the other loses 20%. What is the overall result?',
'Equal selling prices give a 20²/100 = 4% loss. Costs are ₹800 and ₹1200. The loss is ₹80 on ₹2000.');
add('discount',
'Discount~D = MP − SP|Discount rate~d = 100 × D/MP|Selling price~SP = MP × (1 − d/100)|Two discounts x%, y%~Equivalent % = x + y − xy/100|Markup m%, discount d%~SP/CP = (1 + m/100)(1 − d/100)',
'Discount is calculated on marked price (MP). Apply a second discount to the already reduced price.',
'Marked price is ₹2000. The shop gives 20% off, then 10% off. Find the final price.',
'₹2000 × 0.80 × 0.90 = ₹1440. The combined discount is 28%.');
add('si',
'Simple interest~SI = Prt/100|Amount~A = P + SI = P(1 + rt/100)|Principal~P = 100 × SI/(rt)|Rate per year~r = 100 × SI/(Pt)|Time to become k times the principal~t = 100(k − 1)/r years',
'Use years when r is an annual percentage. Convert months by dividing by 12. If the final amount is given, subtract P first to get interest.',
'Find simple interest on ₹5000 at 8% per year for 18 months.',
't = 18/12 = 1.5 years. SI = 5000 × 8 × 1.5/100 = ₹600.');
add('ci',
'Annual compounding~A = P(1 + r/100)ⁿ|Compound interest~CI = A − P|m equal periods per year~A = P(1 + r/(100m))ᵐⁿ|Two years, annual compounding~CI − SI = P(r/100)²|Three years, annual compounding~CI − SI = P(r/100)²(3 + r/100)|Depreciation~A = P(1 − r/100)ⁿ',
'For a nominal annual rate compounded half-yearly, halve the rate and double the number of years to get the period count. For varying rates, multiply the yearly factors.',
'Find CI on ₹10,000 at 10% per annum for one year, compounded half-yearly.',
'There are two periods of 5%. Amount = 10,000 × 1.05² = ₹11,025. Interest = ₹1025.');
add('workrate',
'One person takes a days~Daily work = 1/a|Two people together~Days = ab/(a + b)|Combined time t, A alone a~B alone = at/(a − t), when a > t|Efficiency ratio a ∶ b~Time ratio = b ∶ a|Fraction completed~Work = rate × time',
'Choose total work as the LCM of the individual times to remove fractions. When someone leaves, subtract completed work before recalculating time.',
'A takes 12 days and B takes 18. How long together?',
'Take 36 units. A does 3 per day and B does 2, so together they take 36/5 = 7.2 days.');
add('workers',
'Output W~W ∝ workers × days × hours/day × efficiency|Same total work~M₁D₁H₁E₁ = M₂D₂H₂E₂|Different outputs~MDHE/W is constant for comparable jobs|Wage share~Total wage × individual work/total work',
'Workers and days are inversely proportional only when the total task, hours and efficiency stay fixed.',
'8 workers labour 6 hours daily for 10 days. How many days for 12 equal workers at 8 hours per day?',
'Total work = 8 × 6 × 10 = 480 worker-hours. The new team does 96 per day, so it needs 5 days.');
add('pipes',
'Inlet fills in a hours~Rate = +1/a|Outlet empties in b hours~Rate = −1/b|Two inlets~Time = ab/(a + b)|One inlet and one drain, b > a~Time to fill = ab/(b − a)|Leak slows filling from a to t~Leak alone empties in at/(t − a)',
'Treat outlets as negative. An empty tank cannot fill if the net rate is zero or negative.',
'A tap fills a tank in 6 hours. A drain empties it in 9. How long with both open?',
'In 18 units the tap adds 3 per hour and the drain removes 2. Net rate is 1, so it takes 18 hours.');
add('speed',
'Speed, distance and time~v = d/t and d = vt|Units~km/h × 5/18 = m/s, m/s × 18/5 = km/h|Average speed~Total distance / total time|Two equal distances~Average = 2uv/(u + v)|Two equal times~Average = (u + v)/2|Same distance, faster speed v > u~Distance = uv × time saved/(v − u)',
'Do not average two speeds directly unless the travel times are equal. Include stops when the question asks for the whole journey.',
'Travel the same distance at 40 km/h and then 60 km/h. Find the average speed.',
'2 × 40 × 60/(40 + 60) = 48 km/h.');
add('trains',
'Pole or stationary person~t = L/v|Bridge or platform of length b~t = (L + b)/v|Opposite directions~t = (L₁ + L₂)/(v₁ + v₂)|Same direction, faster v₁~t = (L₁ + L₂)/(v₁ − v₂)|Moving person~t = train length / relative speed',
'Add both lengths when two trains completely cross. Convert km/h to m/s before using lengths in metres and time in seconds.',
'A 180 m train crosses a 120 m platform at 54 km/h. Find the time.',
'54 km/h = 15 m/s. The train travels 300 m, so t = 300/15 = 20 s.');
add('boats',
'Still-water speed b, current c~Downstream D = b + c|Against the current~Upstream U = b − c|Still-water speed~b = (D + U)/2|Stream speed~c = (D − U)/2|Equal distance d each way~Total time = d/D + d/U',
'Convert distances and times to speeds before taking the half-sum or half-difference. Upstream travel requires b > c.',
'A boat covers 24 km in 2 h downstream and 3 h upstream. Find the current.',
'D = 12 km/h and U = 8 km/h. Current = (12 − 8)/2 = 2 km/h.');
add('average',
'Mean~x̄ = sum/n|Combined mean~(n₁x̄₁ + n₂x̄₂)/(n₁ + n₂)|Replace a by b~New mean = old mean + (b − a)/n|One person joins~New value = (n + 1) × new mean − n × old mean|Arithmetic sequence~Mean = (first + last)/2',
'If the number of observations changes, rebuild the totals. A simple average of group averages only works for equal group sizes.',
'The average of 12 scores is 28. Replace 18 by 42. Find the new mean.',
'The total rises by 24. The mean rises by 24/12 = 2, so the new mean is 30.');
add('median',
'Odd n, ordered data~Median = observation at position (n + 1)/2|Even n, ordered data~Average the values at positions n/2 and n/2 + 1|Mode~Value with highest frequency|Range~Maximum − minimum|Approximate empirical relation~Mode ≈ 3 median − 2 mean',
'Sort before finding the median. The empirical relation is only an approximation for moderately skewed, single-peaked data. Use actual counts when given.',
'Find the median and mode of 9, 4, 7, 4, 3, 12.',
'Sorted values are 3, 4, 4, 7, 9, 12. Median = (4 + 7)/2 = 5.5. Mode = 4.');
add('variance',
'Population variance~σ² = Σ(x − x̄)²/n|Shortcut~σ² = Σx²/n − x̄²|Standard deviation~σ = √variance|Shift every observation by a~Variance and SD stay unchanged|Scale every observation by k~Variance × k² and SD × abs(k)',
'Use n for a population. Use n − 1 when the question asks for unbiased sample variance. Do not confuse mean of squares with square of the mean.',
'Find the population variance of 2, 4, 6.',
'Mean = 4. Squared deviations are 4, 0, 4. Variance = 8/3 and standard deviation = √(8/3).');
add('di',
'Pie chart angle~θ = 360° × part/total|From an angle~Part = total × θ/360°|Pie chart shortcut~1% = 3.6°|Percent more than B~100 × (A − B)/B|Ratio from a chart~Value A ∶ value B',
'Read the axis multiplier first. A higher percentage can represent a smaller count when totals differ.',
'A 72° sector represents how many people out of 1250?',
'72/360 = 1/5, so 1250/5 = 250 people.');
add('linear',
'One unknown~ax + b = c ⇒ x = (c − b)/a, a ≠ 0|Sum S and difference D~Larger = (S + D)/2, smaller = (S − D)/2|Two equations~Make one coefficient equal, then subtract|Proportion~a/b = c/d ⇒ ad = bc',
'Multiply every term when clearing a denominator. Substitute the result in the original equation to catch a sign error.',
'3 pens and 2 books cost ₹70. A pen and 2 books cost ₹50. Find the book price.',
'Subtract to get 2 pens = ₹20. One pen is ₹10, leaving ₹40 for two books. Each book costs ₹20.');
add('identities',
'Square of a sum or difference~(a ± b)² = a² ± 2ab + b²|Difference of squares~a² − b² = (a + b)(a − b)|Sum of cubes~a³ + b³ = (a + b)(a² − ab + b²)|Difference of cubes~a³ − b³ = (a − b)(a² + ab + b²)|If t = x + 1/x~x² + 1/x² = t² − 2 and x³ + 1/x³ = t³ − 3t|If a + b + c = 0~a³ + b³ + c³ = 3abc',
'For t = x − 1/x the square shortcut changes to x² + 1/x² = t² + 2. In either case x must be nonzero.',
'If x + 1/x = 5, find x³ + 1/x³.',
'Use 5³ − 3 × 5 = 125 − 15 = 110.');
add('quadratic',
'Standard form~ax² + bx + c = 0, a ≠ 0|Discriminant~D = b² − 4ac|Roots~x = (−b ± √D)/(2a)|Sum and product~α + β = −b/a and αβ = c/a|From roots~x² − (α + β)x + αβ = 0',
'D > 0 gives two distinct real roots, D = 0 gives equal roots and D < 0 gives no real roots. Watch the minus sign in the sum.',
'Find the larger root of x² − 11x + 24 = 0.',
'Find factors of 24 adding to 11. They are 3 and 8. The larger root is 8.');
add('ages',
'Present ratio a ∶ b~Ages = ax and bx|After t years~(ax + t) ∶ (bx + t)|t years ago~(ax − t) ∶ (bx − t)|Group of n people~Sum rises by nt in t years',
'The difference between two ages never changes. Apply a time shift to every person referenced in that year.',
'Ages are in the ratio 3 ∶ 5. After 6 years the ratio is 2 ∶ 3. Find the younger age now.',
'3(3x + 6) = 2(5x + 6), so x = 6. The younger age is 3x = 18 years.');

add('lines',
'On a straight line~Angles sum to 180°|Around a point~Angles sum to 360°|Parallel lines cut by a transversal~Corresponding and alternate interior angles are equal|Interior sum of an n-gon~(n − 2) × 180°|Regular polygon~Each exterior angle = 360°/n|Diagonals~n(n − 3)/2',
'For a regular polygon, interior angle = 180° − exterior angle. The exterior angle formula for a single angle requires a regular or equiangular polygon.',
'Each interior angle of a regular polygon is 150°. Find its number of sides.',
'Exterior angle = 30°. Number of sides = 360/30 = 12.');
add('similar',
'Triangle angles~A + B + C = 180°|Exterior angle~Sum of the two remote interior angles|Right triangle~a² + b² = c² for hypotenuse c|For DE parallel to BC~AD/AB = AE/AC = DE/BC|Side ratio m ∶ n~Perimeter ratio m ∶ n and area ratio m² ∶ n²|Centroid~Divides each median 2 ∶ 1 from the vertex',
'Match corresponding sides first. If the question asks for the remaining trapezium, subtract the smaller triangle’s area from the larger one.',
'DE is parallel to BC in triangle ABC and AD/AB = 2/5. Find area ADE to area DECB.',
'Area ADE is 4/25 of ABC. The remaining area is 21/25, so the required ratio is 4 ∶ 21.');
add('chords',
'Chord at distance d from centre~Length = 2√(r² − d²)|Tangent at T~OT ⟂ PT and PT² = OP² − r²|Two tangents from P~PT₁ = PT₂|Intersecting chords at X~AX × XB = CX × XD|Cyclic quadrilateral~Opposite angles sum to 180°|Angles on the same arc~Central angle = 2 × inscribed angle',
'The perpendicular from the centre bisects a chord. A triangle inscribed on a diameter has a right angle opposite that diameter.',
'A circle has radius 13 cm. The chord is 10 cm long. Find the distance from the centre.',
'Half the chord is 5 cm. Distance = √(13² − 5²) = 12 cm.');
add('trigratio',
'Right triangle~sin θ = opposite/hypotenuse|Adjacent leg~cos θ = adjacent/hypotenuse|Slope~tan θ = opposite/adjacent = sin θ/cos θ|Reciprocals~cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = cos θ/sin θ',
'For sin at 0°, 30°, 45°, 60°, 90°, take √0, √1, √2, √3, √4 and divide each by 2. Reverse this order for cos. A zero denominator is undefined.',
'If θ is acute and sin θ = 5/13, find tan θ.',
'The adjacent side is √(13² − 5²) = 12. Hence tan θ = 5/12.');
add('trigid',
'Basic identity~sin²θ + cos²θ = 1|Divide by cos²θ~1 + tan²θ = sec²θ|Divide by sin²θ~1 + cot²θ = cosec²θ|Complements~sin(90° − θ) = cos θ and tan(90° − θ) = cot θ|Square shortcut~(sin θ ± cos θ)² = 1 ± 2 sin θ cos θ|Useful products~(sec θ + tan θ)(sec θ − tan θ) = 1',
'Apply an identity only where both sides are defined. For acute angles all six ratios are positive.',
'If sec θ + tan θ = 4, find sec θ − tan θ.',
'Their product is 1. Divide 1 by 4 to get 1/4.');
add('heights',
'Horizontal distance d~Height above eye level = d tan θ|From a known height h~d = h/tan θ|Line of sight L~h = L sin θ and d = L cos θ|Observer height e~Total height = e + d tan θ|Two positions on one side, level ground~h = s tan α tan β/(tan β − tan α), β > α',
'Measure elevation from the horizontal. In the two-position formula, s is the distance walked toward the tower and h is measured above eye level.',
'From 20 m away, a person sees a tower top at 45°. Eye level is 1.6 m. Find the height.',
'Above the eye, 20 × tan 45° = 20 m. Total height = 21.6 m.');
const path='#/ntpc/formulas/', all=N.topics.filter(t=>t.subject===2), chapters=N.chapters.filter(c=>c.subject===2);
const topics=new Map(all.map(t=>[t.id,t])), chOf=t=>chapters.find(c=>c.id===t.chapter);
const escape=str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const aliases={ci:'compound interest ci',si:'simple interest si',divisibility:'largest smallest multiples',hcf:'gcd lcm',trigratio:'trigonometry table values',ratio:'sharing proportion',indices:'surd exponent powers',average:'mean',profit:'cp sp gain loss',di:'pie chart graph',rhombus:'diagonals',workrate:'efficiency',trains:'relative speed',sector:'quadrant',variance:'sd sigma'};
const trigTable=`<table class="fm-trig"><caption>Standard angles</caption><thead><tr><th>θ</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr></thead><tbody>
<tr><th>sin</th><td>0</td><td>½</td><td>1/√2</td><td>√3/2</td><td>1</td></tr>
<tr><th>cos</th><td>1</td><td>√3/2</td><td>1/√2</td><td>½</td><td>0</td></tr>
<tr><th>tan</th><td>0</td><td>1/√3</td><td>1</td><td>√3</td><td>Undefined</td></tr></tbody></table>`;

/* Exact plane constructions. Labels stay horizontal on narrow screens. */
const seg=(x1,y1,x2,y2,kind='')=>`<line class="${kind}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const label=(x,y,v,cls='')=>`<text class="${cls}" x="${x}" y="${y}">${v}</text>`;
const poly=pts=>`<polygon class="fm-face" points="${pts}"/>`;
const disc=(x,y,r)=>`<circle class="fm-face" cx="${x}" cy="${y}" r="${r}"/>`;
const right=(x,y)=>`<path d="M${x} ${y-11}h11v11" class="fm-aux"/>`;
const plane={
 parallelogram:()=>poly('34,182 244,182 316,52 106,52')+seg(106,52,106,182,'fm-aux')+right(106,182)+label(139,204,'b')+label(123,121,'h','fm-hot')+label(56,111,'a')+label(21,193,'A')+label(253,197,'B')+label(329,49,'C')+label(101,36,'D')+'<path d="M63 182 A29 29 0 0 0 48 157"/>'+label(75,164,'θ'),
 triangle:()=>poly('45,185 311,185 135,41')+seg(135,41,135,185,'fm-aux')+right(135,185)+label(178,206,'b')+label(152,117,'h','fm-hot')+label(73,105,'a')+label(241,109,'c')+label(31,199,'C'),
 square:()=>poly('100,35 250,35 250,185 100,185')+seg(100,35,250,185,'fm-aux')+label(175,204,'a')+label(191,98,'d','fm-hot')+right(100,185),
 rectangle:()=>poly('47,42 303,42 303,178 47,178')+seg(47,42,303,178,'fm-aux')+label(176,201,'l')+label(29,115,'b')+label(191,99,'d','fm-hot')+right(47,178),
 rhombus:()=>poly('30,112 175,30 320,112 175,194')+seg(30,112,320,112,'fm-aux')+seg(175,30,175,194,'fm-aux')+right(175,112)+label(240,97,'d₁/2')+label(149,71,'d₂/2')+label(263,61,'a'),
 trapezium:()=>poly('32,182 318,182 243,50 107,50')+seg(107,50,107,182,'fm-aux')+right(107,182)+seg(69.5,116,280.5,116,'fm-guide')+label(175,103,'m')+label(175,202,'b')+label(175,33,'a')+label(91,139,'h','fm-hot')+label(295,111,'c'),
 circle:()=>disc(175,111,86)+seg(89,111,261,111,'fm-guide')+seg(175,111,235.81,50.19,'fm-aux')+label(175,131,'d')+label(196,69,'r','fm-hot')+'<circle cx="175" cy="111" r="3"/>',
 sector:()=>disc(175,111,86)+'<path class="fm-sector" d="M175 111L132 36.52A86 86 0 0 1 261 111Z"/><path d="M203 111A28 28 0 0 0 161 86.75"/>'+label(198,74,'θ')+label(225,130,'r')+label(232,28,'L','fm-hot'),
 chords:()=>disc(175,111,87)+seg(102.54,159.16,247.46,159.16)+seg(175,111,175,159.16,'fm-aux')+seg(175,111,247.46,159.16)+right(175,159.16)+label(175,96,'O')+label(158,136,'d','fm-hot')+label(221,128,'r')+label(175,180,'chord'),
 similar:()=>poly('55,184 295,184 175,34')+seg(115,109,235,109,'fm-aux')+label(175,19,'A')+label(42,195,'B')+label(307,195,'C')+label(100,104,'D')+label(252,104,'E'),
 lines:()=>poly('101,33 249,33 309,110 249,187 101,187 41,110')+seg(249,187,332,187,'fm-aux')+label(179,107,'n = 6')+label(179,133,'sum = 720°'),
 heights:()=>poly('40,183 291,183 291,42')+seg(291,42,291,183,'fm-aux')+'<path d="M280 183v-11h11M83 183A43 43 0 0 0 77.5 161.9"/>'+label(157,205,'d')+label(310,116,'h','fm-hot')+label(98,167,'θ')+label(151,103,'L'),
 trigratio:()=>poly('44,177 275,177 275,50')+'<path d="M264 177v-11h11M87 177A43 43 0 0 0 81.7 156.3"/>'+label(160,200,'Adjacent')+label(312,116,'Opposite','fm-mini')+label(101,91,'Hypotenuse','fm-mini')+label(101,161,'θ'),
 di:()=>disc(175,111,86)+'<path class="fm-sector" d="M175 111V25A86 86 0 0 1 256.79 84.42Z"/>'+label(205,66,'72°')+label(151,143,'80%'),
};
plane.trigid=plane.trigratio;
const definitions={
 cube:[['a','Edge',6]],cuboid:[['l','Length',8],['b','Width',4],['h','Height',5]],
 cylinder:[['r','Radius',3],['h','Height',7]],cone:[['r','Radius',3],['h','Height',4]],
 sphere:[['r','Radius',4]],hemisphere:[['r','Radius',5]]
};
const number=x=>+x.toFixed(2);
function measures(id,[a,b,h]){
 const π=Math.PI,sl=Math.hypot(a,b||0);
 switch(id){
  case 'cube':return [a**3,6*a*a,'Space diagonal',Math.sqrt(3)*a,'cm'];
  case 'cuboid':return [a*b*h,2*(a*b+b*h+a*h),'Space diagonal',Math.hypot(a,b,h),'cm'];
  case 'cone':return [π*a*a*b/3,π*a*(sl+a),'Slant ℓ',sl,'cm'];
  case 'cylinder':return [π*a*a*b,2*π*a*(a+b),'Curved area',2*π*a*b,'cm²'];
  case 'sphere':return [4*π*a**3/3,4*π*a*a,'Diameter',2*a,'cm'];
  case 'hemisphere':return [2*π*a**3/3,3*π*a*a,'Curved area',2*π*a*a,'cm²']
 }
}
const radians=Math.PI/180;
const hull=pts=>{
 const sorted=pts.slice().sort((u,v)=>u[0]-v[0]||u[1]-v[1]);
 function chain(arr){
  const out=[];
  for(const p of arr){
   while(out.length>=2){
    const a=out[out.length-2],b=out[out.length-1];
    if((b[0]-a[0])*(p[1]-a[1])>(b[1]-a[1])*(p[0]-a[0]))break;
    out.pop()
   }out.push(p)
  }
  out.pop();return out
 }
 return chain(sorted).concat(chain(sorted.reverse()))
};
/* Orthographic camera, convex silhouette, projected edges and section lines. */
function project(id,v,yaw,tilt){
 const a=yaw*radians,e=tilt*radians,sa=Math.sin(a),ca=Math.cos(a),se=Math.sin(e),ce=Math.cos(e);
 const box=id==='cube'||id==='cuboid',ball=id==='sphere'||id==='hemisphere',r=v[0],H=box?(v[2]||r):ball?(id==='sphere'?2*r:r):v[1],Y=H/2,B=v[1]||r;
 const raw=([x,y,z])=>[ca*x-sa*z,(sa*x+ca*z)*se-y*ce,(sa*x+ca*z)*ce+y*se];
 const ring=(height,ax=1,az=1)=>Array.from({length:96},(_,i)=>{const t=i*Math.PI/48;return [r*ax*Math.cos(t),height,r*az*Math.sin(t)]});
 const bottom=ring(-Y),top=ring(Y),apex=[0,Y,0],base=[0,-Y,0];
 let vs=box?Array.from({length:8},(_,i)=>[i&1?r/2:-r/2,i&2?Y:-Y,i&4?B/2:-B/2]):bottom.concat(id==='cone'?[apex]:top);
 let cloud=vs.map(raw);
 if(ball)cloud=[[-r,-r],[r,id==='sphere'?r:r*se]];
 const xs=cloud.map(p=>p[0]),ys=cloud.map(p=>p[1]);
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 const zoom=(ball||id==='cube')?Math.min(1,0.54+r*0.085):1;
 const s=zoom*Math.min(244/(x1-x0),171/(y1-y0)),cx=178-s*(x1+x0)/2,cy=105-s*(y1+y0)/2;
 const point=p=>{let [x,y]=raw(p);return [number(cx+s*x),number(cy+s*y)]};
 const points=p=>p.map(x=>x.join(',')).join(' ');
 const line=(p,q,cl='fm-aux')=>seg(...point(p),...point(q),cl);
 const polygon=(p,cl)=>`<polygon points="${points(p)}" class="${cl}"/>`;
 const axis=(p,q,txt,dx,dy,cl='fm-aux')=>{
  const [x,y]=point(p),[u,w]=point(q);
  return line(p,q,cl)+label((x+u)/2+dx,(y+w)/2+dy,txt,'fm-letter')
 };
 let drawing=`<defs>
 <linearGradient id="fm-shade"><stop stop-color="#2456c9"/><stop offset=".38" stop-color="#84d5fc"/><stop offset="1" stop-color="#3b62ce"/></linearGradient>
 <radialGradient id="fm-orb" cx=".32" cy=".24" r=".78"><stop stop-color="#cbf7ff"/><stop offset=".45" stop-color="#6bbffb"/><stop offset="1" stop-color="#355bc5"/></radialGradient>
 </defs><ellipse cx="178" cy="205" rx="86" ry="7" fill="#163a88" opacity=".10" stroke="none"/>`;
 if(box){
  const faces=[[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5],[0,1,3,2],[4,5,7,6]];
  const depth=f=>f.reduce((n,i)=>n+raw(vs[i])[2],0);
  faces.forEach((f,k)=>{if(depth(f)>0)drawing+=polygon(f.map(i=>point(vs[i])),'fm-box fm-box'+Math.floor(k/2))});
  for(let i=0;i<8;i++)for(const j of [1,2,4])if(!(i&j)&&!faces.some(f=>f.includes(i)&&f.includes(i+j)&&depth(f)>0))drawing+=line(vs[i],vs[i+j],'fm-guide');
  const near=(sa>=0?1:0)+(ca>=0?4:0);
  const L=near^1,W=near^4;
  drawing+=line(vs[0],vs[7],'fm-aux');
  drawing+=label(178,112,'D','fm-letter');
  drawing+=axis(vs[near],vs[L],id==='cube'?'a':'l',0,15,'fm-bold');
  if(id==='cuboid')drawing+=axis(vs[near],vs[W],'b',0,15,'fm-bold')+axis(vs[L],vs[L+2],'h',point(vs[L])[0]<178?-14:14,0,'fm-bold')
 }else if(ball){
  const R=r*s,o=[0,0,0],edge=[r,0,0],equator=ring(0).map(point);
  const half=id==='hemisphere';
  const arc=Array.from({length:49},(_,i)=>[cx+R*Math.cos(i*Math.PI/48),cy-R*Math.sin(i*Math.PI/48)]);
  drawing+=half?polygon(hull(arc.concat(equator)),'fm-orb'):`<circle cx="${cx}" cy="${cy}" r="${R}" class="fm-orb"/>`;
  drawing+=`<polygon class="fm-guide" points="${points(equator)}"/>`;
  const meridian=Array.from({length:half?49:97},(_,i)=>point([r*Math.cos(i*Math.PI/48),r*Math.sin(i*Math.PI/48),0]));
  drawing+=`<polyline points="${points(meridian)}" class="fm-wire"/>`+axis(o,edge,'r',0,-13);
  drawing+=`<circle cx="${cx}" cy="${cy}" r="3" class="fm-origin"/>`
 }else{
  const cone=id==='cone',end=[r,0,0];end[1]=-Y;
  drawing+=polygon(hull(vs.map(point)),'fm-round');
  drawing+=polygon(bottom.map(point),'fm-base');
  if(!cone)drawing+=polygon(top.map(point),'fm-cap');
  drawing+=axis(base,apex,'h',-14,0);
  drawing+=axis(base,end,'r',0,14,'fm-bold');
  if(cone)drawing+=axis(end,apex,'ℓ',point(end)[0]>=cx?13:-13,-5,'fm-bold');
  drawing+=`<circle cx="${point(base)[0]}" cy="${point(base)[1]}" r="3" class="fm-origin"/>`
 }
 return drawing
}

function figure(t){
 const spec=definitions[t.id],svg=`<svg viewBox="0 0 356 224" class="fm-sketch" role="img" aria-label="${t.name} diagram" id="fm-scene">${plane[t.id]?.()||''}</svg>`;
 if(!spec&&!plane[t.id])return '';
 if(!spec)return `<figure class="fm-figure"><figcaption>Figure <span>Illustrative</span></figcaption>${svg}</figure>`;
 return `<figure class="fm-figure fm-model"><figcaption><span>3D model · cm</span><button type="button" id="fm-reset">↺ Reset</button></figcaption>
 ${svg}
 <div class="fm-controls"><button id="fm-left" aria-label="Rotate left">↶</button><button id="fm-up" aria-label="Tilt up">↑</button><span>Drag to rotate</span><button id="fm-down" aria-label="Tilt down">↓</button><button id="fm-right" aria-label="Rotate right">↷</button></div>
 <div class="fm-sliders">${spec.map(([sym,name,n],i)=>`<label><span>${name} (${sym})</span><input type="range" id="fm-d${i}" min="1" max="12" value="${n}" step="1"><output id="fm-o${i}" for="fm-d${i}">${n}</output></label>`).join('')}</div>
 <div id="fm-values" class="fm-values" aria-live="polite"></div><small>Rounded to 2 decimal places where needed.</small></figure>`
}
const get=id=>document.getElementById('fm-'+id);
function interactive(t){
 const spec=definitions[t.id];if(!spec)return;
 let yaw=t.id==='cuboid'||t.id==='cube'?35:24,tilt=23,drag=null;
 const svg=get('scene'),initial=yaw,inputs=spec.map((_,i)=>get('d'+i));
 function draw(){
  const vals=inputs.map((x,i)=>Number(x.value)||spec[i][2]);
  svg.innerHTML=project(t.id,vals,yaw,tilt);
  const [V,S,k,m,u]=measures(t.id,vals);
  vals.forEach((v,i)=>get('o'+i).textContent=v);
  get('values').innerHTML=[['Volume',V,'cm³'],['Total area',S,'cm²'],[k,m,u]].map(([label,v,unit])=>`<div><span>${label}</span><b>${number(v)} <small>${unit}</small></b></div>`).join('');
  svg.setAttribute('aria-label',t.name+' in 3D. '+spec.map(([s,n],i)=>n+' '+vals[i]+' cm').join(', '))
 }
 const orbit=(a,b)=>{yaw=a%360;tilt=Math.max(10,Math.min(66,b));draw()};
 inputs.forEach(x=>x.oninput=draw);
 for(const [id,x,y] of [['left',-15,0],['right',15,0],['up',0,8],['down',0,-8]])get(id).onclick=()=>orbit(yaw+x,tilt+y);
 get('reset').onclick=()=>{inputs.forEach((x,i)=>x.value=spec[i][2]);orbit(initial,23)};
 svg.onpointerdown=e=>{
  if(e.button!==0||drag)return;
  drag=[e.clientX,e.clientY,yaw,tilt,e.pointerId];svg.setPointerCapture(e.pointerId)
 };
 svg.onpointermove=e=>{if(drag&&drag[4]===e.pointerId)orbit(drag[2]+(e.clientX-drag[0])*.65,drag[3]+(drag[1]-e.clientY)*.45)};
 svg.onpointerup=svg.onpointercancel=svg.onlostpointercapture=()=>{drag=null};
 draw()
}
const rules=t=>`<dl class="fm-rules">${notes[t.id].rules.map(([k,v])=>`<div><dt>${escape(k)}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>`;
const warn=t=>`<div class="fm-tip"><b>Exam tip</b> ${escape(notes[t.id].tip)}</div>`;
const check=t=>`<details class="fm-example"><summary><b>Quick check</b><span>${escape(notes[t.id].problem)}</span><i>Show steps</i></summary><p>${escape(notes[t.id].solution)}</p></details>`;
const jump=(t,cls='')=>`<a class="${cls}" href="${path+t.id}">${escape(t.name)}</a>`;
const drills=(t,data)=>`<div class="fm-practice"><a class="rr-btn" href="#/test/${t.fast}">${data.drafts[t.fast]?'Resume sprint':'Practise 10'} →</a><a class="rr-btn quiet" href="#/ntpc/${t.chapter}">All drills</a></div>`;
const listRows=ts=>ts.map(t=>`<a href="${path+t.id}"><b>${escape(t.name)}</b><span>${escape(chOf(t).name)} ↗</span></a>`).join('');
function sheet(ts){
 return `<div class="fm-sheet">${ts.map(t=>`<article><h3>${jump(t)} <a class="fm-detail" href="${path+t.id}">Open topic ↗</a></h3>${rules(t)}${t.id==='trigratio'?trigTable:''}${warn(t)}</article>`).join('')}</div>`
}
function star(id,saved){
 const on=saved.includes(id);
 return `<button id="fm-star" aria-pressed="${on}" title="Save or remove this topic">${on?'★ Saved':'☆ Save'}</button>`
}
function topicView(t,data,saved){
 const hasPicture=definitions[t.id]||plane[t.id],c=chOf(t);
 return `<section class="fm-main"><div class="fm-title"><div><span>${escape(c.name)}</span><h2>${escape(t.name)}</h2></div>${star(t.id,saved)}</div>
 <div class="fm-content ${hasPicture?'has-art':'plain'}"><div class="fm-maths">${rules(t)}${t.id==='trigratio'?trigTable:''}${warn(t)}</div>
 ${hasPicture?figure(t):`<div class="fm-aside">${check(t)}${drills(t,data)}</div>`}</div>
 ${hasPicture?`<div class="fm-bottom">${check(t)}${drills(t,data)}</div>`:''}</section>`
}
function open({page,data,save},slug){
 const current=topics.get(slug)||topics.get('cone'),c=chOf(current);
 const saved=(Array.isArray(data.personal.formulas)?data.personal.formulas:[]).filter(id=>topics.has(id));
 const bookmarks=slug==='saved',quick=slug==='sheet',collection=bookmarks?saved.map(id=>topics.get(id)):c.topics;
 const bar=`<div class="fm-bar">
 <a href="#/ntpc/maths">← Maths</a>
 <div class="fm-search"><input type="search" id="fm-query" aria-label="Search maths formulas" placeholder="Search formulas or topics" autocomplete="off"><div id="fm-results" hidden></div></div>
 <a class="${bookmarks?'fm-on':''}" id="fm-saved" href="${path}saved">★ Saved (${saved.length})</a>
 <a class="${quick?'fm-on':''}" href="${path}sheet">Quick sheet</a></div>`;
 const tabs=`<div class="fm-picker"><select aria-label="Choose a maths chapter" id="fm-picker">${chapters.map(k=>`<option value="${k.topics[0].id}" ${k===c?'selected':''}>${escape(k.name)}</option>`).join('')}</select>
 <div class="fm-tabs">${c.topics.map(x=>jump(x,x===current?'fm-on':'')).join('')}</div></div>`;
 const index=all.indexOf(current),prev=all[(index-1+all.length)%all.length],next=all[(index+1)%all.length];
 const detail=()=>tabs+topicView(current,data,saved)+`<nav class="fm-line" aria-label="Formula navigation"><a href="${path+prev.id}">← ${escape(prev.name)}</a><a href="${path+'sheet/'+c.id}">Chapter sheet</a><a href="${path+next.id}">${escape(next.name)} →</a></nav>`;
 function printView(){
  const section=chapters.find(k=>k.id===location.hash.split('/')[4]),chosen=bookmarks?collection:section?.topics||all;
  return `<div class="fm-line"><a href="${path+current.id}">← Interactive topics</a>${bookmarks?'':`<select aria-label="Quick sheet chapter" id="fm-sheet-filter"><option value="">All chapters</option>${chapters.map(k=>`<option value="${k.id}" ${section===k?'selected':''}>${escape(k.name)}</option>`).join('')}</select>`}${chosen.length?'<button id="fm-print">Print / Save PDF</button>':''}</div>
  <h2>${bookmarks?'Saved formulas':section?escape(section.name):'All maths formulas'} · ${chosen.length}</h2>
  ${chosen.length?sheet(chosen):`<div class="fm-empty">Choose ☆ Save on a topic to build your own revision list. <a href="${path}parallelogram">Start with parallelograms →</a></div>`}`
 }
 page(`<div class="fm">${bar}${quick||bookmarks?printView():detail()}</div>`,'Maths formulas','13 chapters · 51 topics · Worked examples and timed practice');
 if(!bookmarks&&!quick){
  get('picker').onchange=e=>location.hash=path+e.target.value;
  get('star').onclick=()=>{
   const i=saved.indexOf(current.id);
   if(i<0)saved.push(current.id);else saved.splice(i,1);
   data.personal.formulas=saved;save();
   const btn=get('star');
   btn.textContent=i<0?'★ Saved':'☆ Save';btn.setAttribute('aria-pressed',String(i<0));
   get('saved').textContent='★ Saved ('+saved.length+')'
  };
  interactive(current)
 }else{
  if(get('sheet-filter'))get('sheet-filter').onchange=e=>location.hash=path+'sheet/'+e.target.value;
  if(get('print'))get('print').onclick=()=>window.print()
 }
 const search=get('query'),results=get('results');
 const normalize=s=>s.toLowerCase().replaceAll('π','pi').replaceAll('²','2').replaceAll('³','3').replaceAll('√','sqrt').replace(/[^a-z0-9]+/g,'');
 const rank=t=>normalize(t.name+' '+t.id+' '+(aliases[t.id]||''));
 const show=()=>{
  const query=normalize(search.value);results.hidden=!query;
  if(!query)return;
  const ts=all.filter(t=>normalize([rank(t),chOf(t).name,notes[t.id].rules.flat().join(' '),notes[t.id].tip].join(' ')).includes(query)).sort((a,b)=>Number(rank(b).includes(query))-Number(rank(a).includes(query)));
  results.innerHTML=listRows(ts)||'<p>Try “cone”, “LCM” or “interest”.</p>';
  results.scrollTop=0
 };
 search.oninput=search.onfocus=show;
 search.onkeydown=e=>{if(e.key==='Escape'){results.hidden=true;search.value=''}if(e.key==='Enter'&&!results.hidden)results.querySelector('a')?.click()};
 results.onclick=()=>{results.hidden=true;search.value=''};
 search.parentElement.onfocusout=e=>{if(!search.parentElement.contains(e.relatedTarget))results.hidden=true}
}
N.formulas=open;
})(window.NTPC);
