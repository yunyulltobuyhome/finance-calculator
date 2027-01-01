// Illustrative worked cases added to articles. They are hypothetical and are
// labelled as such on the page: no names, no claim that any of this happened
// to a real reader. Every figure is worked out with the engines in src/lib
// (or the plain arithmetic shown) at 2026/27 rates.
export const SCENARIOS = {
  'how-much-is-a-tv-licence-uk': {
    h2: 'Three households and the licence fee',
    cases: [
      { title: 'A 78-year-old who starts getting Pension Credit', body: 'They can apply for a free licence instead of paying £180 a year, £900 over 5 years at the current fee.' },
      { title: 'Four friends renting a house on one joint tenancy', body: 'One licence covers the household, so at £180 each pays £45. On four separate tenancies with a TV in each room, the same house would need four licences, £720 in all.' },
      { title: 'A student in halls who only watches live TV on a battery-powered laptop, unplugged', body: 'If their family home outside term time has a licence, that licence covers this use, saving the £180 a separate licence would cost.' },
    ],
  },
  'do-i-pay-tax-on-uk-savings-if-i-live-abroad': {
    h2: 'Three savers living outside the UK',
    cases: [
      { title: 'A British retiree in Spain with £8,000 of UK bank interest and no other UK income', body: 'With the Personal Allowance claimed, the first £12,570 of UK income is covered, so the £8,000 carries no UK tax. Whether Spain taxes it is a matter for the double taxation agreement.' },
      { title: 'A British citizen abroad letting a UK flat for £15,000 profit, with £6,000 of interest', body: 'The rent uses the Personal Allowance and £2,430 of the starting rate, leaving £2,570 of it plus the £1,000 Personal Savings Allowance. That covers £3,570 of the interest; the other £2,430 is taxed at 20%, £486.' },
      { title: 'A British expat with a £30,000 UK workplace pension and £2,000 of UK interest', body: 'The pension uses the Personal Allowance and all of the starting rate, so only the £1,000 Personal Savings Allowance is left. The other £1,000 of interest is taxed at 20%, £200, unless a double taxation agreement says otherwise.' },
    ],
  },
  'how-much-is-the-national-minimum-wage-uk': {
    h2: 'Three workers checking their pay',
    cases: [
      { title: 'A 22-year-old on 40 hours who rents a uniform for £15 a week', body: 'At £12.71 an hour the week should pay at least £508.40. The £15 uniform charge does not count, so pay of £508.40 with the charge taken off works out at £12.34 an hour, £15 a week short of the minimum.' },
      { title: 'A 21-year-old apprentice finishing the first year', body: 'On 37.5 hours, the apprentice rate of £8 pays £300 a week. Once the first year is done the rate becomes £12.71, so the week rises to £476.63, £176.63 more.' },
      { title: 'A 19-year-old on 30 hours at £10.85', body: 'That is £16,926 a year. Income Tax of £871 and National Insurance of £348 leave £15,707. Turning 21 moves the same hours to £19,827.60 before tax.' },
    ],
  },
  'is-it-worth-deferring-the-state-pension-uk': {
    h2: 'Three people at State Pension age',
    cases: [
      { title: 'Still working on £60,000 and deferring for a year', body: 'Claiming now would leave about £7,528.56 after 40% tax. Deferring 52 weeks adds £13.94 a week, £724.97 a year, which is about £584.46 after tax once retired on the State Pension alone. That wins back the £7,528.56 in about 12.9 years.' },
      { title: 'Retired, no other income, unsure whether to claim', body: 'Deferring 27 weeks and then backdating brings a one-off £6,515.10, with no interest. Turning those 27 weeks into a bigger pension would instead add 3% of £241.30, about £7.24 a week.' },
      { title: 'On Pension Credit with a partner', body: 'No extra State Pension builds up in any week the household gets Pension Credit, so deferring only delays income. Claiming straight away loses nothing.' },
    ],
  },
  'how-much-is-shared-parental-pay-uk': {
    h2: 'Three couples planning the year',
    cases: [
      { title: 'A mother on £600 a week who switches after 22 weeks', body: 'She gets £3,240 for the first 6 weeks and £3,109.12 for the next 16, £6,349.12 in all. Her partner takes the remaining 17 weeks of ShPP at £194.32, which is £3,303.44.' },
      { title: 'The same couple splitting the last 17 weeks between them', body: 'If she takes 9 of the weeks and the partner 8, the ShPP is £1,748.88 and £1,554.56. The household total stays at £9,652.56; only who is at home changes.' },
      { title: 'A partner on £200 a week taking the 17 weeks', body: 'Their ShPP is 90% of £200, £180 a week, so the 17 weeks bring £3,060, £243.44 less than a partner earning more than £215.91 a week would get.' },
    ],
  },
  'how-much-is-the-cold-weather-payment-uk': {
    h2: 'Three households over one winter',
    cases: [
      { title: 'A pensioner on Pension Credit in an area with three cold spells', body: 'Three Cold Weather Payments of £25 make £75, each arriving within 14 working days of the spell. With a £300 Winter Fuel Payment and the £150 Warm Home Discount, winter help totals £525.' },
      { title: 'A parent on Universal Credit who is not working, with a 3-year-old', body: 'The child under 5 makes them eligible. Four spells bring £100, provided the child is on the Universal Credit claim.' },
      { title: 'A working family on Universal Credit with a disabled child', body: 'A disabled child amount in the claim qualifies them whatever their work. In a mild winter with no cold spells they get nothing; with two they get £50.' },
    ],
  },
  'can-i-get-tax-free-childcare-uk': {
    h2: 'Three families, worked through',
    cases: [
      { title: 'Two working parents with a £500 a month nursery bill', body: 'Over 3 months the bill is £1,500. Paying £1,200 into the account brings a £300 top-up, £1,200 a year off the cost of one child.' },
      { title: 'Two children at an after-school club costing £400 a month each', body: 'Each child has its own £500 quarterly limit. A £1,200 quarterly bill per child brings a £240 top-up each, so the parents pay £960 per child: £480 of top-ups a quarter and £1,920 a year for the family.' },
      { title: 'A self-employed parent with uneven income', body: 'With £12,000 of expected profit for the year, the average of £3,000 a quarter is over the £2,643.68 minimum, so a quiet quarter does not stop the claim.' },
    ],
  },
  'can-i-get-pension-credit-with-full-state-pension-uk': {
    h2: 'Three pensioners checking a claim',
    cases: [
      { title: 'A single pensioner with £200 a week and £15,000 saved', body: 'The savings count as £10 a week, so income is treated as £210 and Pension Credit is £28 a week, £1,456 a year, along with the extra help it unlocks.' },
      { title: 'A single pensioner on the full State Pension who gets Attendance Allowance', body: 'Attendance Allowance is not counted as income and can add £86.05 to the limit, taking it to £324.05. Pension Credit of £82.75 a week follows, £4,303 a year.' },
      { title: 'A single pensioner on the full State Pension caring for a neighbour', body: 'If they claimed Carer\'s Allowance but it is not paid because the State Pension is higher, the £48.15 carer amount can still apply: the limit becomes £286.15 and Pension Credit £44.85 a week.' },
    ],
  },
  'do-i-pay-tax-on-my-uk-pension-if-i-live-abroad': {
    h2: 'Three retirements abroad',
    cases: [
      { title: 'Retiring to an EEA country on the full State Pension', body: 'The pension keeps rising each year as it would in the UK. If that country has a double taxation agreement with the UK, the pension is taxed once, in whichever country the agreement names.' },
      { title: 'Retiring to Canada', body: 'Canada has a social security agreement with the UK but is one of the exceptions, so the £241.30 a week stays frozen. If increases ran at the 2.5% minimum, the gap would be £31.71 a week after 5 years and £108.17 after 15.' },
      { title: 'Returning to the UK after 10 years in a frozen-pension country', body: 'The pension goes up to the current UK rate on return. The roughly £18,614 not received over those 10 years, at a 2.5% rate of increase, is not paid back.' },
    ],
  },
  'can-i-transfer-my-isa-to-another-provider-uk': {
    h2: 'Three savers moving an ISA',
    cases: [
      { title: 'Moving £50,000 of cash ISA savings to a better rate', body: 'Through the new provider\'s transfer form, all £50,000 stays tax-free and the move should take no more than 15 working days. Withdrawn and re-deposited, only £20,000 could go back in this year.' },
      { title: 'A higher rate taxpayer who withdrew £50,000 by mistake', body: 'After putting £20,000 back, £30,000 earning 4% produces £1,200 of interest. Above the £500 allowance, £700 is taxed at 40%: £280 a year that a transfer would have avoided.' },
      { title: 'Switching part of a cash ISA into a stocks and shares ISA', body: 'Moving £10,000 of a £25,000 cash ISA is allowed and does not touch this year\'s £20,000 allowance; transfers between different types should take no more than 30 calendar days.' },
    ],
  },
  'do-i-pay-tax-on-a-car-allowance-uk': {
    h2: 'Three drivers on a £6,000 car allowance',
    cases: [
      { title: 'An office-based manager who rarely drives for work', body: 'With almost no business miles, nearly all £6,000 is taxable: £1,200 at 20% or £2,400 at 40%, plus NI on the excess, so the allowance is worth much less than its headline.' },
      { title: 'A sales role covering 8,000 business miles a year', body: 'The approved amount is £4,400, so only £1,600 is taxable: £320 at 20%. If payroll taxes the whole allowance, a Mileage Allowance Relief claim on £4,400 brings tax back to the same figure.' },
      { title: 'An engineer driving 12,000 business miles', body: 'The approved amount is exactly £6,000, so the allowance is tax-free. For NI the qualifying amount is 12,000 × 55p, £6,600, which also covers it if the miles are spread through the year.' },
    ],
  },
  'how-much-is-jobseekers-allowance-uk': {
    h2: 'Three claimants, worked through',
    cases: [
      { title: 'A 23-year-old made redundant after two years in work', body: 'With Class 1 contributions in both tax years, they can get up to £75.65 a week, £151.30 a fortnight, for up to 182 days: £1,966.90 at most.' },
      { title: 'A 40-year-old with £20,000 in savings', body: 'Savings make no difference to New Style JSA, so the full £95.55 a week is available. Universal Credit, which is means tested, would be a separate question.' },
      { title: 'Someone who earned £12,000 before losing their job in October', body: 'Six months of JSA at the higher rate adds £2,484.30, taking income for the year to £14,484.30 and leaving £382.86 of income tax due on the year.' },
    ],
  },
  'how-much-is-winter-fuel-payment-uk': {
    h2: 'Three households, worked through',
    cases: [
      { title: 'A widow born in 1944 living alone on the State Pension', body: 'Born before 28 September 1946, she gets £300. With income well under £35,000, nothing is taken back, and it arrives automatically because she gets the State Pension.' },
      { title: 'A couple born in 1955 and 1958, one with £40,000 of income', body: 'With no qualifying benefits they get £100 each. The partner over £35,000 has their £100 taken back through their tax code; the other keeps theirs.' },
      { title: 'A pensioner on the full State Pension with a £22,500 private pension', body: 'Total income is £35,047.60, £47.60 over the limit, so the whole £200 payment is taken back. With £22,452.40 or less of private pension it would have been kept.' },
    ],
  },
  'do-i-pay-tax-on-premium-bonds-uk': {
    h2: 'Three savers weighing it up',
    cases: [
      { title: 'A basic rate taxpayer with £15,000 saved at 4%', body: 'The £600 of interest is inside the £1,000 allowance, so the account is effectively tax-free already. Tax-free prizes add nothing here unless they beat 4%.' },
      { title: 'A higher rate taxpayer with £40,000 at 4%', body: '£1,600 of interest, £440 of tax, £1,160 kept: a net 2.90%. A tax-free return above 2.90% on the same money would come out ahead.' },
      { title: 'An additional rate taxpayer comparing a 4% tax-free return', body: 'With no allowance, a taxable account would need to pay 7.27% to leave the same amount after 45% tax.' },
    ],
  },
  'do-i-pay-tax-on-lottery-or-gambling-winnings-uk': {
    h2: 'Three winners, worked through',
    cases: [
      { title: 'A £100,000 win for someone on a £30,000 salary', body: 'Nothing is due on the prize. In a 4% savings account it earns £4,000 a year; after the £1,000 allowance, £3,000 is taxed at 20%, £600 a year, collected through the tax code.' },
      { title: 'A pensioner with £12,000 of pension income and the same win', body: 'The £4,000 of interest is covered by the £570 of unused personal allowance and the starting rate for savings, so no tax is due.' },
      { title: 'Giving £50,000 of a win to an adult child', body: 'No tax is due when it is given. £3,000 is covered by the annual exemption; the rest only counts for Inheritance Tax if the giver dies within 7 years, when it uses part of their £325,000 threshold.' },
    ],
  },
  'is-pip-taxable-and-means-tested-uk': {
    h2: 'Three PIP awards, worked through',
    cases: [
      { title: 'A full-time worker on £45,000 with a long-term condition', body: 'Awarded the lower daily living rate only, they get £76.70 a week, £3,988.40 a year. Their salary has no effect on it, and none of it is added to their taxable income.' },
      { title: 'Lower daily living and higher mobility', body: '£76.70 plus £80 is £156.70 a week, paid as £626.80 every 4 weeks, £8,148.40 a year. The higher mobility rate can also open the Motability Scheme.' },
      { title: 'Both parts at the higher rate, with £30,000 in savings', body: 'The award is £194.60 a week, £10,119.20 a year, and the savings make no difference to it.' },
    ],
  },
  'attendance-allowance-rates-uk': {
    h2: 'Three claims, worked through',
    cases: [
      { title: 'A pensioner on the full State Pension who needs help washing and dressing', body: 'The lower rate adds £76.70 a week. If the £86.05 severe disability amount applies, Pension Credit of £82.75 a week follows as well: £159.45 a week, £8,291.40 a year, all of it tax-free.' },
      { title: 'A pensioner with £40,000 of savings and a good private pension', body: 'Savings and income make no difference to Attendance Allowance, so the lower rate is still £3,988.40 a year. Pension Credit is a separate, means-tested question.' },
      { title: 'Help needed both day and night', body: 'The higher rate is £114.60 a week, £5,959.20 a year. A partner or relative caring at least 35 hours a week may then be able to claim Carer\'s Allowance.' },
    ],
  },
  'how-much-is-carers-allowance-uk': {
    h2: 'Three carers, worked through',
    cases: [
      { title: 'Caring full time with no paid work', body: 'Carer\'s Allowance of £4,495.40 a year is under the £12,570 personal allowance, so no tax is due, and every week brings a Class 1 National Insurance credit.' },
      { title: 'A part-time job paying £214 a week after tax', body: 'On its own that is over the £204 limit, so nothing is paid. Paying £20 a week into a workplace pension lets £10 count as an expense, bringing counted earnings to £204 and the full £86.45 back.' },
      { title: 'Paying for childcare while at work', body: 'GOV.UK\'s example: earnings of £100 a week and £60 a week of childcare. Care costs of up to half the earnings count, so £50 comes off, and only £50 of earnings is counted.' },
    ],
  },
  'do-i-need-to-file-a-self-assessment-tax-return-uk': {
    h2: 'Three people checking whether they need a return',
    cases: [
      { title: 'An employee who made £1,800 selling handmade goods online', body: 'That is self-employment income over the £1,000 trading allowance, so a return is needed. If it is the first one, they register by 5 October after the tax year and file online by 31 January.' },
      { title: 'A homeowner renting out a parking space', body: 'At £900 a year the income is within the £1,000 property allowance and nothing needs doing. At £1,800 it falls between £1,000 and £2,500, where GOV.UK says to contact the Income Tax helpline rather than file automatically.' },
      { title: 'A return with £2,000 of tax due, filed seven months late', body: 'The filing penalties come to £1,300: £100 at once, £900 of daily penalties after 3 months, and £300 at 6 months because 5% of £2,000 is only £100. Late payment penalties and interest come on top if the tax was also paid late.' },
    ],
  },
  'how-much-tax-on-dividends-from-shares-uk': {
    h2: 'Three investors, worked through',
    cases: [
      { title: '£2,000 of dividends on a £40,000 salary', body: 'The first £500 is covered by the allowance and the other £1,500 is taxed at 10.75%: £161.25. With no tax return, this is reported between 6 April and 5 October and usually collected through the tax code.' },
      { title: 'A couple deciding whose name the shares go in', body: 'Held by the partner on £60,000, £4,000 of dividends costs £1,251.25. Held by the partner on £20,000, it costs £376.25, all at 10.75%: £875 a year less, and the gift between them does not usually trigger Capital Gains Tax.' },
      { title: '£12,000 of dividends on a £30,000 salary', body: 'All of it stays within the basic rate band, so £11,500 is taxed at 10.75%: £1,236.25. Being over £10,000, it has to go on a Self Assessment return, with registration by 5 October if this is the first one.' },
    ],
  },
  'how-much-tax-do-i-pay-on-a-company-car-uk': {
    h2: 'Three company car drivers, worked through',
    cases: [
      { title: 'A basic rate taxpayer offered an electric car or a 120g/km petrol car, both £35,000', body: 'The electric car is taxed on £1,400 a year, £280 of tax. The petrol car is taxed on £10,500, £2,100 of tax, £1,820 a year more for the same price.' },
      { title: 'A higher rate taxpayer with a plug-in hybrid that manages 25 miles on electric', body: 'Under 30 miles of range puts it at 16%: £5,600 of benefit and £2,240 of tax a year at 40%, four times the £560 an electric car at the same price would cost them.' },
      { title: 'Choosing a hybrid with 70 miles of range instead', body: 'A range of 70 to 129 miles is taxed at 7%, so on £35,000 the benefit falls to £2,450 and the tax at 40% to £980 a year.' },
    ],
  },
  'is-universal-credit-taxable-and-means-tested-uk': {
    h2: 'Three claims, worked through',
    cases: [
      { title: 'A single person aged 30 earning £500 a month, no children', body: 'With no work allowance, the £424.90 standard allowance falls by 55p for every £1 earned, £275, leaving £149.90 of Universal Credit. None of it is taxed.' },
      { title: 'The same single parent taking extra hours, from £1,000 to £1,500 a month', body: 'Universal Credit falls from £569.34 to £294.34. The extra £500 of earnings raises total monthly income by £225.' },
      { title: 'A claimant with £10,000 saved', body: 'That is £4,000 over £6,000, sixteen blocks of £250, so £69.60 a month comes off the payment. Savings of more than £16,000 would end the claim.' },
    ],
  },
  'how-much-is-the-state-pension-uk': {
    h2: 'Three retirements, worked through',
    cases: [
      { title: 'Reaching State Pension age with a full record', body: 'The pension is £241.30 a week, paid as £965.20 every 4 weeks, £12,547.60 over a year. It has to be claimed; the first payment arrives within 5 weeks of the chosen start date.' },
      { title: 'Deferring for a year while still working', body: 'Waiting 52 weeks adds 5.8%, £13.99 a week or £727.48 a year for life. Taking it as a one-off arrears payment instead would give £12,547.60 with no interest.' },
      { title: 'Deferring for 78 weeks and taking both', body: 'GOV.UK\'s example: the claim can be backdated 12 months for an arrears payment of £12,547.60, and the other 26 weeks add 2.9%, £6.99 a week, to the regular pension.' },
    ],
  },
  'how-much-tax-on-a-pension-lump-sum-uk': {
    h2: 'Three ways to take a pension, worked through',
    cases: [
      { title: 'An £8,000 workplace pension taken as a small pot', body: '£2,000 is tax-free and £6,000 is taxable. Next to the full State Pension, which leaves £22.40 of personal allowance, the tax is £1,195.52, leaving £6,804.48.' },
      { title: 'A £100,000 pot cashed in one tax year', body: '£25,000 comes tax-free. The other £75,000 takes income to £87,547.60, so £37,277.60 of it is taxed at 40%. The bill is £22,451.04, against £14,982.08 if the same pot were drawn evenly over four years at today\'s rates.' },
      { title: 'Taking just the tax-free quarter of a £60,000 pot', body: 'GOV.UK\'s own example: £15,000 can be taken tax-free, and the provider taxes the remaining £45,000 only when it is drawn.' },
    ],
  },
  'can-i-claim-tax-back-for-travelling-to-work-uk': {
    h2: 'Three journeys, worked through',
    cases: [
      { title: 'An 18-month posting to a branch 30 miles away, five days a week', body: 'The posting is expected to last less than 24 months, so the branch is a temporary workplace. 13,800 miles a year gives an approved amount of £6,450; with no mileage paid by the employer, relief is £1,290 at 20%.' },
      { title: 'A teacher driving to a fortnightly meeting at the education authority', body: 'Each meeting is self-contained, so the trips qualify even though they are regular. At 23 round trips of 40 miles, 920 miles at 55p is £506, worth £101.20 at 20%.' },
      { title: 'Coming in at weekends to the usual office', body: 'Extra bus fares and meals are still ordinary commuting, because the office is a permanent workplace. Nothing can be claimed, whoever asked for the visit.' },
    ],
  },
  'how-much-capital-gains-tax-on-shares-uk': {
    h2: 'Three ways to sell the same shares',
    cases: [
      { title: 'Selling all 2,000 shares in one tax year on a £60,000 salary', body: 'The gain is £16,000. After the £3,000 allowance, £13,000 is taxed at 24%: £3,120.' },
      { title: 'Selling 1,000 in March and 1,000 in April', body: 'Each tax year has an £8,000 gain and its own allowance, so each year\'s tax is £1,200: £2,400 in total, £720 less, if the allowance and rates are the same next year.' },
      { title: 'Moving half to a spouse who earns £20,000 before selling', body: 'The transfer itself is free of Capital Gains Tax. Each then sells 1,000 shares with an £8,000 gain: £1,200 at 24% for the higher earner and £900 at 18% for the other, £2,100 between them.' },
    ],
  },
  'is-salary-sacrifice-for-an-electric-car-worth-it-uk': {
    h2: 'Three drivers, worked through',
    cases: [
      { title: 'A £32,000 electric car on a £35,000 salary', body: 'Giving up £400 a month, £4,800 a year, saves £960 of income tax and £384 of NI. The benefit is 4% of £32,000, £1,280, taxed at 20%: £256. The car really costs £3,712 a year, about £309 a month.' },
      { title: 'A £40,000 electric car on a £60,000 salary', body: 'After the £6,000 sacrifice, income is £54,000, still in the 40% band. The tax and NI saved, less £640 of tax on the benefit, leave a real cost of £4,120 a year, £343 a month.' },
      { title: 'A £30,000 petrol car emitting 140g/km on a £40,000 salary', body: 'Above 75g/km the benefit is taxed on the higher of the £6,000 given up and the normal value, 34% of £30,000 or £10,200. Tax on that is £2,040, so the real cost is £6,360 a year, more than paying the £6,000 from take-home pay.' },
    ],
  },
  'do-i-pay-tax-on-a-gift-of-money-from-parents-uk': {
    h2: 'Three family gifts, worked through',
    cases: [
      { title: '£20,000 from two parents towards a first home', body: 'With nothing given last year, each parent has £6,000 of annual exemption, so £12,000 is exempt straight away. The other £8,000 only matters if a parent dies within 7 years, and even then it simply uses £8,000 of their £325,000 threshold.' },
      { title: 'A wedding gift from both parents', body: 'Each parent can give £5,000 for the wedding plus their £3,000 annual exemption in the same tax year: £16,000 between them, exempt whatever happens later.' },
      { title: 'A £425,000 gift and a death four and a half years later', body: 'After both years\' annual exemptions, £94,000 of the gift is over the threshold. Taper relief sets the rate at 24%, so the child pays £22,560 and keeps £402,440.' },
    ],
  },
  'do-pensioners-pay-council-tax-uk': {
    h2: 'Three households, worked through',
    cases: [
      { title: 'A pensioner left living alone in an average Band D home', body: 'Applying for the single person discount takes the £2,392 bill to £1,794, a saving of £598 a year, or £179.40 a month over 10 instalments instead of £239.20.' },
      { title: 'A couple on Pension Credit', body: 'Getting Pension Credit can make them eligible for Council Tax Reduction. If their council\'s scheme gives a full reduction, the whole £2,392 average bill goes; the amount depends on the council and their income and savings.' },
      { title: 'A pensioner living with a partner certified as severely mentally impaired', body: 'If the partner is certified as severely mentally impaired and meets the council\'s benefit conditions, the partner is disregarded and the bill falls by 25%, to £1,794 on an average Band D.' },
    ],
  },
  'how-much-tax-is-on-a-litre-of-petrol-uk': {
    h2: 'Three drivers, worked through',
    cases: [
      { title: 'A driver who buys 1,000 litres a year at 140p', body: 'The fuel costs £1,400, of which £762.83 is fuel duty and VAT: £529.50 of duty and £233.33 of VAT.' },
      { title: 'Filling a 55-litre tank before and after 1 March 2027', body: 'At 140p now the fill costs £77.00. If duty reaches 57.95p and the pre-tax price is unchanged, the same fill costs £80.30, £3.30 more, all of it tax.' },
      { title: 'Petrol falling from 160p to 130p', body: 'The tax in each litre falls only from 79.62p to 74.62p, because the 52.95p duty does not move. The share of the price that is tax rises from 49.8% to 57.4%.' },
    ],
  },
  'can-i-pay-into-someone-elses-pension-uk': {
    h2: 'Three ways someone else pays in',
    cases: [
      { title: '£100 a month into a partner\'s pension while they are at home', body: '£1,200 a year paid in becomes £1,500 with the 20% relief, within the £2,880 limit for someone with no earnings.' },
      { title: 'A grandparent paying £2,880 a year from birth', body: 'Eighteen years of payments total £51,840. Relief adds £12,960, so £64,800 is in the pension before any growth, all of it belonging to the grandchild.' },
      { title: 'Topping up a partner who earns £30,000 and already pays £3,000 in', body: 'Their limit is £24,000 a year paid in, £30,000 with relief. With £3,000 already paid, up to £21,000 more could go in from someone else in the same tax year.' },
    ],
  },
  'how-long-does-a-tax-refund-take-uk': {
    h2: 'Three refunds, worked through',
    cases: [
      { title: 'Going back to full-time study after six months on £30,000', body: 'Pay of £15,000 with £1,743 of tax taken, against £486 due on that pay. A P50 claim made after the final payslip can return £1,257 without waiting for April, with a reply that may take 14 days.' },
      { title: 'A P800 in August showing £420 owed back', body: 'Claimed online by bank transfer, the money arrives within 5 working days. Asking for a cheque instead stretches that to up to 6 weeks.' },
      { title: 'A P800 showing £600 underpaid', body: 'With enough PAYE income and under £3,000 owed, HMRC changes the tax code to collect it over 12 months from the next April: £50 a month extra, unless it is paid off sooner.' },
    ],
  },
  'is-a-lifetime-isa-worth-it-uk': {
    h2: 'Three savers, worked through',
    cases: [
      { title: 'Three years of saving for a £300,000 first flat', body: '£4,000 a year for three years is £12,000, with £3,000 of bonus on top: £15,000 towards the deposit before any interest. The price is under £450,000 and the purchase is more than 12 months after the first payment, so there is no charge.' },
      { title: 'Needing £2,000 back for a car repair', body: 'The £2,000 paid in became £2,500 with the bonus. An early withdrawal is charged 25%, £625, leaving £1,875: £125 less than was saved.' },
      { title: 'Opening one at 39 for retirement', body: 'Paying £4,000 a year from 39 to 49 means 11 years and £44,000 of savings. The bonus adds £11,000, giving £55,000 before growth, which can be taken without charge from 60.' },
    ],
  },
  'how-much-can-i-earn-before-paying-national-insurance-uk': {
    h2: 'Three pay patterns, worked through',
    cases: [
      { title: 'Two part-time jobs paying £200 a week each', body: 'Each job is under £242, so neither deducts NI, and both weeks count towards the record because each is over £129. If the same £400 came from one job, NI would be £12.64 a week, £657.28 a year.' },
      { title: 'A £2,500 monthly salary with a £2,500 bonus in December', body: 'A normal month costs £116.16 in NI. December\'s £5,000 costs £267.50, so the bonus itself attracts £151.34: 8% up to £4,189 and 2% on the rest.' },
      { title: 'A Saturday job paying £100 a week', body: 'No NI is deducted, but at under £129 the weeks do not count towards the State Pension. Voluntary Class 3 contributions are one way to fill the gap later.' },
    ],
  },
  'can-i-claim-tax-back-on-work-expenses-uk': {
    h2: 'Three claims, worked through',
    cases: [
      { title: 'A healthcare assistant washing their own uniform', body: 'The flat rate expense is £125 a year, with no receipts needed. At 20% that is £25 of tax a year. Claiming for the current year and the four before, at the same amount, comes to £125.' },
      { title: 'A higher rate taxpayer whose employer had no office from 2022 to 2026', body: 'Having to work from home, they can claim £6 a week for 2022/23 to 2025/26: £312 a year, £124.80 of tax at 40%, £499.20 over the four years with evidence of the requirement. There is nothing to claim for 2026/27.' },
      { title: '4,000 business miles with an employer paying 30p a mile', body: 'The approved rate for 2026/27 is 55p, so the gap is 25p a mile, £1,000 in all. A basic rate taxpayer gets £200 of relief, backed by a log of every journey.' },
    ],
  },
  'how-much-inheritance-tax-on-a-house-uk': {
    h2: 'Three estates, worked through',
    cases: [
      { title: 'A £150,000 flat and £100,000 of savings, left to two children', body: 'The £250,000 estate is under the £325,000 basic threshold on its own, so there is no Inheritance Tax and the residence band is not needed.' },
      { title: 'A £400,000 house and £150,000 of savings', body: 'Left to a nephew, only the £325,000 threshold applies: 40% of £225,000 is £90,000. Left to the person\'s own children, the £175,000 residence band also applies, the taxable amount falls to £50,000 and the tax to £20,000.' },
      { title: 'A single person\'s £2.2 million estate including the home', body: 'The estate is £200,000 over £2 million, so the £175,000 residence band is cut by £100,000 to £75,000. Taxable value is £2.2 million less £75,000 and £325,000, £1.8 million, and the tax is £720,000.' },
    ],
  },
  'high-income-child-benefit-charge-explained-uk': {
    h2: 'Three families, worked through',
    cases: [
      { title: 'Two parents each earning £55,000, two children', body: 'Neither has adjusted net income over £60,000, so there is no charge and the family keeps all £2,337.40, even though household income is £110,000.' },
      { title: 'One parent on £70,000, two children', body: 'The charge is 50% of £2,337.40: £1,168.70. A £10,000 gross pension contribution would take adjusted net income to £60,000 and the charge to £0.' },
      { title: 'One parent on £85,000, partner at home, one child', body: 'Income is over £80,000, so the charge is the full £1,406.60 and the family ends up with nothing from the payments. Opting out of payments while staying registered avoids the charge and keeps the National Insurance credits for the partner at home.' },
    ],
  },
  'do-i-pay-tax-on-my-state-pension-uk': {
    h2: 'Three retirement incomes, worked through',
    cases: [
      { title: 'The full State Pension and nothing else', body: '£12,547.60 a year is under the £12,570 personal allowance, so there is no tax and no bill from HMRC.' },
      { title: 'The full State Pension and an £8,000 workplace pension', body: 'Total income is £20,547.60, so £7,977.60 is taxable at 20%: £1,595.52 a year. HMRC collects it through the workplace pension\'s tax code, about £132.96 a month, even though part of the tax relates to the State Pension.' },
      { title: 'Drawing £50,000 of taxable pension at once or over five years', body: 'On top of the full State Pension, £50,000 in a single tax year costs £12,451.04, because £12,277.60 lands in the 40% band. Taken as £10,000 a year for five years it costs £1,995.52 a year, £9,977.60 in all, if rates and allowances stay the same.' },
    ],
  },
  'do-i-pay-capital-gains-tax-when-selling-a-house-uk': {
    h2: 'Three property sales, worked through',
    cases: [
      { title: 'A holiday cottage that was never anyone\'s main home', body: 'A £80,000 gain with no Private Residence Relief. On a £30,000 salary, £20,270 of the gain after the allowance fits in the basic rate band at 18% and the rest is taxed at 24%: £17,263.80, reported and paid within 60 days of completion.' },
      { title: 'Four years working abroad, then back home before selling', body: 'GOV.UK treats any period working outside the UK as time in the home, provided it was the main home before and after. The whole gain is covered and there is no tax to pay.' },
      { title: 'A couple selling the former home in the 7.5-year example', body: 'Owned jointly in equal shares, each owner works out tax on half of the £54,000 chargeable gain and uses their own £3,000 allowance. On £60,000 salaries each pays £5,760, £11,520 together, against £12,240 if one person owned it all.' },
    ],
  },
  'do-i-pay-tax-on-crypto-uk': {
    h2: 'Three crypto situations, worked through',
    cases: [
      { title: 'Swapping one token for another', body: 'Tokens that cost £4,000 are exchanged for a different token worth £9,000. No pounds change hands, but it is a disposal with a £5,000 gain. With no other gains and a £45,000 salary, £2,000 is taxable after the allowance, at 18%: £360.' },
      { title: 'Staking rewards of £1,800 alongside a £30,000 job', body: 'The rewards are miscellaneous income. The £1,000 allowance leaves £800, taxed at 20%: £160. Because the total is between £1,000 and £2,500, GOV.UK says to contact HMRC rather than register for Self Assessment.' },
      { title: 'A £10,000 gain on a £60,000 salary, sold in one go or across April', body: 'Sold in one tax year, the tax is £1,680. Sold as two £5,000 gains either side of 5 April, each year uses its own £3,000 allowance and the tax is £480 twice, £960, if the allowance and rates stay the same.' },
    ],
  },
  'self-assessment-payments-on-account-explained-uk': {
    h2: 'Three ways the January bill plays out',
    cases: [
      { title: 'A first year as a sole trader on £30,000 profit', body: 'The 2026/27 bill is £4,532 of income tax and Class 4 NI. Nothing has been paid in advance, so 31 January 2028 brings the £4,532 plus a first payment on account of £2,266: £6,798. Another £2,266 follows on 31 July 2028.' },
      { title: 'Profit falling from £40,000 to £20,000', body: 'At unchanged rates, payments on account based on the £40,000 year would be £3,566 each. A £20,000 year produces a bill of £1,932, so asking HMRC to reduce them to £966 each keeps £5,200 in hand across the two dates, provided the estimate holds.' },
      { title: 'Paying a £4,532 bill two months late', body: 'At 30 days the 5% late payment penalty is £226.60, plus interest from 31 January. If it were still unpaid at six months, a further 5% of the unpaid tax would be added.' },
    ],
  },
  'is-statutory-sick-pay-and-maternity-pay-taxed-uk': {
    h2: 'Three situations, worked through',
    cases: [
      { title: 'Four weeks off sick on £500 a week', body: 'With no company sick pay scheme, SSP is £123.25 a week, £493 for the four weeks, against £2,000 of normal pay. In those weeks no NI comes off, because £123.25 is under the £242 weekly threshold.' },
      { title: 'Maternity leave on a £35,000 salary', body: 'The first six weeks pay £605.77 a week with £29.10 of NI each week. From week seven SMP drops to £194.32 with no NI. Over 39 weeks the statutory total is £10,047.18, compared with £26,250 of salary over the same 39 weeks.' },
      { title: 'A self-employed parent', body: 'There is no employer to pay SMP, so Maternity Allowance applies instead. With enough Class 2 contributions it is £194.32 a week, up to £7,578.48 over 39 weeks, and none of it is taxed.' },
    ],
  },
  'do-i-pay-tax-and-ni-on-redundancy-pay-uk': {
    h2: 'Three leaving packages, worked through',
    cases: [
      { title: 'A £45,000 package after earning £30,000 since April', body: 'The first £30,000 is tax-free. The other £15,000 is added to the year\'s £30,000 of pay, taking income to £45,000, still inside the basic rate band, so the tax on it is £3,000 and there is no employee NI on it at all.' },
      { title: 'Eight weeks of notice paid off on £700 a week', body: 'Statutory redundancy of £10,000 plus £6,000 of severance. The unworked notice is worth £5,600, so £5,600 of the severance is taxed as earnings, £1,120 at 20%, with NI on top. The remaining £10,400 is tax-free because the total is under £30,000.' },
      { title: 'A senior role with £90,000 of earnings before leaving', body: 'A £50,000 package is £20,000 over the limit, which takes income for the year to £110,000. The first £10,000 of that is taxed at 40% and the next £10,000 also loses £5,000 of personal allowance, so the excess costs £10,000 in tax, half of it. If the employer agreed to pay the £20,000 into a pension instead, that charge would not apply, subject to the annual allowance.' },
    ],
  },
  'how-is-rental-income-taxed-uk': {
    h2: 'Three ways people end up with rental income',
    cases: [
      { title: 'A lodger paying £600 a month', body: 'That is £7,200 a year for a room in your own home, under the £7,500 Rent a Room limit, so it is tax-free. If two of you share the income, the limit is £3,750 each.' },
      { title: 'Letting out a driveway for £75 a month', body: '£900 a year is within the £1,000 property allowance, so there is nothing to report and no tax to pay, as long as it is your only property income.' },
      { title: 'Keeping an old flat after moving in with a partner', body: 'Rent of £10,800, running costs of £1,800 and £4,800 of mortgage interest, on top of a £55,000 salary. The £9,000 profit is taxed at 40%, £3,600, less a £960 interest credit: £2,640 a year. Under the old rules it would have been £1,680.' },
    ],
  },
  'do-i-pay-tax-on-side-hustle-income-uk': {
    h2: 'Three people selling online',
    cases: [
      { title: 'Clearing out a wardrobe for £1,400', body: 'Selling your own used clothes is selling personal possessions, and none of them is worth anywhere near £6,000. GOV.UK says it is unlikely you need to tell HMRC or pay any tax, however many items you sell.' },
      { title: 'Buying from charity shops to resell', body: 'Sales of £1,400 from stock that cost £600 is trading, and it is over £1,000, so it goes on a tax return. With the trading allowance the taxable profit is £400 and the tax £80 for a basic rate taxpayer; claiming the £600 of costs instead would leave £800 taxable and £160 to pay.' },
      { title: 'Weekend dog walking alongside a £45,000 job', body: 'Takings of £9,000 with small costs, so the allowance leaves £8,000 taxable. The first £5,270 fills the rest of the basic rate band and the remaining £2,730 is taxed at 40%: £2,146 in total. The profit is under £12,570, so there is no Class 4 NI.' },
    ],
  },
  'do-i-pay-tax-on-savings-interest-uk': {
    h2: 'Three savers, worked through',
    cases: [
      { title: 'A pensioner with the full State Pension and £5,000 of interest', body: 'The State Pension of about £12,548 leaves £22 of personal allowance. Other income is below £12,570, so the full £5,000 starting rate is available, plus the £1,000 allowance: up to £6,022 of interest is tax-free. The £5,000 costs nothing.' },
      { title: 'Wages of £49,800 and £1,500 of interest', body: 'Added together that is £51,300, which makes this person a higher rate taxpayer for savings purposes, so the allowance is £500, not £1,000. The tax on the interest is £400. With £470 of interest or less, total income would stay within the basic rate band and the interest would be tax-free.' },
      { title: 'A higher rate taxpayer with £50,000 at 4.5%', body: 'Interest of £2,250 is taxed at 40% above £500: £700 a year. Moving £20,000 into a cash ISA leaves £1,350 of taxable interest and a bill of £340, saving £360 a year at the same rate.' },
    ],
  },
  'how-much-can-i-earn-before-40-percent-tax-uk': {
    h2: 'Three situations where the line matters',
    cases: [
      { title: 'A £4,000 pay rise from £48,000', body: 'The rise takes pay to £52,000. The first £2,270 of it stays below £50,270 and keeps 72p in the pound; the remaining £1,730 keeps 58p. Take-home pay goes up by about £2,637 a year, not the £2,880 the same rise would leave someone further down the band.' },
      { title: 'Earning £56,000 and wanting to stay under', body: 'Salary sacrifice of £5,730 brings taxed pay back to exactly £50,270. Take-home pay falls by about £3,323, while £5,730 goes into the pension. Every pound of that sacrifice came out of the 40% band.' },
      { title: 'One parent on £62,000 with two children', body: 'Child Benefit for two children is about £2,337 a year. At £62,000 of adjusted net income the charge is 10% of it, about £234. A pension contribution that brings adjusted net income down to £60,000 removes the charge as well as saving 40% tax on the amount contributed.' },
    ],
  },
  'do-i-pay-national-insurance-on-my-pension': {
    h2: 'Two examples',
    cases: [
      { title: 'Stopping work at 58 and drawing a pension', body: 'With no earnings and £15,000 a year taken as taxable pension income, there is no National Insurance at all. Income tax is 20% of the £2,430 above the personal allowance: £486 a year.' },
      { title: 'Working part-time at 62 while drawing a pension', body: 'The wages are assessed for NI exactly as before, job by job. The pension income sits outside NI entirely, even though the person is still five years from State Pension age. Income tax looks at both incomes added together.' },
    ],
  },
  'is-marriage-allowance-worth-it-uk': {
    h2: 'How it works out for three couples',
    cases: [
      { title: 'One partner at home, the other on £32,000', body: 'The full £1,260 transfers and the couple saves £252 this year. If they qualified every year since April 2022 and claim the backdated years too, the first claim is worth up to £1,260 in total.' },
      { title: 'One partner working part-time on £11,800', body: 'After giving away £1,260 of allowance the lower earner pays 20% on £490 of their own income, so the couple\'s saving shrinks to about £154.' },
      { title: 'One partner with no income, the other on £52,000', body: 'Not eligible. The higher earner has to be a basic rate taxpayer, and £52,000 is above £50,270. Having one partner on nothing does not change that.' },
    ],
  },
  'why-is-my-tax-code-br-0t-or-lower-than-1257l': {
    h2: 'Three situations that change a code',
    cases: [
      { title: 'Starting a new £30,000 job without a P45', body: 'Payroll may use 0T until HMRC has your details, taking £500 of tax a month instead of £290.50, about £209.50 too much. Once the code is corrected the overpayment normally comes back through the following payslips.' },
      { title: 'Getting a company car worth £3,000 a year as a benefit', body: 'HMRC takes £3,000 off the allowance, giving 957L. On a basic rate salary that is £600 more tax a year, about £50 a month, collected through pay rather than a bill.' },
      { title: 'Owing £150 from last year', body: 'To collect £150 at 20%, HMRC removes £750 of allowance for one year: 1257L becomes 1182L, then returns to normal the April after.' },
    ],
  },
  'how-much-tax-on-a-second-job-uk': {
    h2: 'Two more cases',
    cases: [
      { title: 'Two part-time jobs paying £9,000 and £8,000', body: 'Total pay is £17,000, so £4,430 is above the allowance and the tax for the year is £886 once the allowance is split correctly. Neither job reaches the NI threshold on its own, so there is no employee NI. One job paying £17,000 would have cost about £354 in NI.' },
      { title: 'A £48,000 salary plus a £6,000 weekend job', body: 'Together that is £54,000, and £3,730 of it falls in the 40% band. The true tax on the weekend job is £1,946, but a BR code takes £1,200, leaving about £746 to be collected later unless HMRC adjusts a code during the year.' },
    ],
  },
  'student-loan-repayments-explained': {
    h2: 'What it looks like for three graduates',
    cases: [
      { title: 'Starting on £28,000 on Plan 2', body: 'Nothing is repaid while pay stays below £29,385. Interest still builds at 4.1%, which is why the balance on the statement keeps rising in the first years.' },
      { title: 'Earning £45,000 on Plan 2', body: 'Repayments are 9% of £15,615, about £117 a month. On the projection in the table above, this graduate is still paying when the loan is written off.' },
      { title: 'Earning £75,000 and thinking about overpaying', body: 'On the same projection the loan is cleared in about 15 years anyway, so an overpayment saves interest at up to 6%. That is the group for whom overpaying can make sense.' },
    ],
  },
  'do-i-pay-tax-on-a-bonus-uk': {
    h2: 'Two bonuses, worked through',
    cases: [
      { title: 'A £3,000 bonus on a £49,000 salary', body: 'The first £1,270 stays below £50,270 and the rest falls into the 40% band. Of the £3,000, about £1,917 reaches the bank account.' },
      { title: 'A £5,000 bonus on a £98,000 salary', body: 'The first £2,000 is taxed at 40% plus 2% NI; the last £3,000 lands between £100,000 and £125,140, where the real rate is 62%. About £2,300 is kept. Putting that top £3,000 into a pension by bonus sacrifice costs only £1,140 of take-home pay.' },
    ],
  },
  'stamp-duty-on-every-house-price-uk-2026': {
    h2: 'Two buyers near the edges',
    cases: [
      { title: 'A first-time buyer choosing between £495,000 and £505,000', body: 'At £495,000 the bill is £9,750. At £505,000 first-time buyer relief disappears and the bill is £15,250. The more expensive home costs £10,000 more and £5,500 more in tax.' },
      { title: 'Buying a £400,000 home before the old one sells', body: 'Owning two homes on completion day means the additional property rate: £30,000 instead of £10,000. If the old home is sold within three years, the £20,000 difference can be reclaimed from HMRC.' },
    ],
  },
}
