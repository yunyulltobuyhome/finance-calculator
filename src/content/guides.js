// Guide registry — informational content that funnels organic search traffic
// into the matching calculator. Add a new guide by appending one object here
// (and add its slug to public/sitemap.xml). Rates mirror the calculators exactly
// so the content stays accurate and internally consistent.
//
// Section shapes supported by ArticlePage:
//   { h2, body: ['paragraph', ...] }
//   { h2, list: ['item', ...] }
//   { h2, body: [...], table: { headers: [...], rows: [[...], ...], note: '' } }

export const GUIDES = [
  {
    slug: 'how-much-is-a-tv-licence-uk',
    title: 'How Much Is a TV Licence? £180 a Year, and Who Pays Less (2026/27) | JoinCalc',
    h1: 'How Much Is a TV Licence?',
    description: 'A colour TV Licence costs £180 a year from April 2026, £15 a month or about £3.46 a week. Over-75s on Pension Credit get it free, and a joint tenancy shares one licence.',
    keywords: 'how much is uk tv licence, tv licence cost 2026, tv licence price, do i need a tv licence, tv licence over 75 pension credit, tv licence shared house, tv licence students',
    updated: 'January 2027',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/pension-credit', label: 'Pension Credit Calculator', cta: 'Check whether Pension Credit could make your licence free' },
    intro: 'A TV Licence costs £180 a year for a colour set in 2026/27, and £60.50 for black and white, for homes and businesses alike. That is £5.50 more than the year before, a 3.14% rise in line with inflation, and it works out at £15 a month. The government puts the rise at the equivalent of an extra 46p a month.',
    sections: [
      {
        h2: 'The fee in smaller pieces',
        body: [
          'The government set the 2026/27 fee by raising it with the Consumer Price Index, and says it will rise with CPI again in April 2027, the last year of the current BBC Charter, which ends on 31 December 2027. The April 2027 figure has not been published on GOV.UK yet.',
        ],
        table: {
          headers: ['Licence', 'A year', 'A month', 'A week', 'A day'],
          rows: [
            ['Colour, 2026/27', '£180.00', '£15.00', '£3.46', '£0.49'],
            ['Colour, 2025/26', '£174.50', '£14.54', '£3.36', '£0.48'],
            ['Black and white, 2026/27', '£60.50', '£5.04', '£1.16', '£0.17'],
          ],
          note: 'Straight division of the annual fee for comparison. The 2025/26 colour fee is the 2026/27 fee less the £5.50 rise. Paying in instalments has its own schedule set by TV Licensing.',
        },
      },
      {
        h2: 'What needs a licence and what does not',
        body: [
          'You need one to watch or record live TV on any channel or service, or to use BBC iPlayer. You do not need one for streaming services like Netflix and Disney Plus, on-demand TV on services like All 4 and Amazon Prime Video, YouTube videos, or DVDs. Watching or recording live TV without a licence can bring a fine of up to £1,000.',
        ],
      },
      {
        h2: 'Shared houses and students',
        body: [
          'Sharers need their own licence each if they have separate tenancy agreements and watch TV in their own rooms. One licence covers the whole household if everyone watches in a single shared area or the tenancy is joint, so the way the tenancy is written can multiply the cost.',
          'Students in university accommodation need a licence to watch in their own room. Shared areas in halls may already be covered by a licence. If they live at another address outside term time, they can use that address\'s licence while at university on a device that is battery powered, not plugged in and not connected to an aerial.',
        ],
        table: {
          headers: ['People in the house', 'Joint tenancy, one licence, each pays', 'Separate tenancies, all watching in own rooms, household total'],
          rows: [
            ['2', '£90', '£360'],
            ['3', '£60', '£540'],
            ['4', '£45', '£720'],
            ['5', '£36', '£900'],
            ['6', '£30', '£1,080'],
          ],
          note: 'Colour licence at £180, split equally under a joint tenancy.',
        },
      },
      {
        h2: 'Who can pay less or nothing',
        body: [
          'People aged 75 or over who get Pension Credit can get a free licence, worth £180 a year. Reduced fees exist for people who are blind and for care home residents. At today\'s fee the free licence is worth £900 over 5 years and £1,800 over 10, before any future rises, so for someone over 75 who might qualify, checking a Pension Credit claim can pay off on the licence alone.',
          'For households in financial difficulty, the government points to the Simple Payment Plan, which spreads the fee across smaller instalments. A hotel or other business offering overnight stays needs a licence for guests to watch in their rooms, and one licence covers up to 15 rooms or units.',
        ],
      },
      {
        h2: 'Moving, cancelling and refunds',
        body: [
          'When you move home, update the address on the TV Licensing website. The same site handles cancelling a licence you no longer need and applying for a refund, or you can call TV Licensing on 0300 790 6071.',
        ],
      },
    ],
    related: ['can-i-get-pension-credit-with-full-state-pension-uk', 'do-pensioners-pay-council-tax-uk'],
  },
  {
    slug: 'do-i-pay-tax-on-uk-savings-if-i-live-abroad',
    title: 'Do I Pay UK Tax on Savings Interest If I Live Abroad? Worked Figures (2026/27) | JoinCalc',
    h1: 'Do I Pay Tax on UK Savings If I Live Abroad?',
    description: 'Usually yes: UK bank interest stays taxable in the UK after you move abroad. A British expat with no other UK income can have up to £18,570 of interest tax-free.',
    keywords: 'do i pay tax on uk savings if i live abroad, uk savings interest non resident, expat uk bank interest tax, non resident personal allowance, form r43, uk savings tax living abroad',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/compound', label: 'Compound Interest Calculator', cta: 'See how much interest your savings could earn' },
    intro: 'Usually yes. Interest from UK banks and building societies is UK income, and GOV.UK says you usually pay UK tax on it even when you are not UK resident. How much depends on whether you can claim the Personal Allowance and on your other UK income, and for a British citizen abroad with no other UK income the first £18,570 of interest a year is normally tax-free.',
    sections: [
      {
        h2: 'What stays taxable after you leave',
        body: [
          'Non-residents usually pay UK tax on UK income such as savings interest, rent, wages and pensions. Two things are normally left out for non-residents: the State Pension and interest from UK government securities, or gilts. Banks no longer take tax off interest automatically, so any tax due is settled with HMRC afterwards.',
          'The country you now live in may also tax the same interest. If it has a double taxation agreement with the UK, you can claim relief so you are not taxed twice, either before tax is taken or as a refund afterwards, depending on the agreement.',
        ],
      },
      {
        h2: 'Whether you get the Personal Allowance',
        body: [
          'A non-resident gets the £12,570 Personal Allowance if they are a British citizen, a citizen of a European Economic Area country, or have worked for the UK government at any time in the tax year. It can also come from the double taxation agreement with the country you live in. Otherwise GOV.UK says you pay tax on all your UK income.',
          'The allowance is not given automatically. A non-resident claims it at the end of each tax year in which they have UK income, on form R43.',
        ],
      },
      {
        h2: 'How much interest stays tax-free',
        body: [
          'With the Personal Allowance, savings interest gets three layers before tax. Any unused Personal Allowance comes first. Then the £5,000 starting rate for savings, which shrinks by £1 for every £1 of other income above £12,570. Then the Personal Savings Allowance of £1,000 for a basic rate taxpayer or £500 for a higher rate one.',
          'For someone abroad whose only UK income is interest, that adds up to £18,570. UK rent or a UK private pension uses up the Personal Allowance and the starting rate first, which is why the same interest can cost hundreds of pounds more.',
        ],
        table: {
          headers: ['Other UK income', 'UK savings interest', 'Tax-free part', 'Taxed part', 'UK tax'],
          rows: [
            ['£0', '£6,000', '£6,000', '£0', '£0'],
            ['£0', '£12,000', '£12,000', '£0', '£0'],
            ['£0', '£20,000', '£18,570', '£1,430', '£286'],
            ['£15,000', '£2,000', '£2,000', '£0', '£0'],
            ['£15,000', '£6,000', '£3,570', '£2,430', '£486'],
            ['£15,000', '£12,000', '£3,570', '£8,430', '£1,686'],
            ['£30,000', '£2,000', '£1,000', '£1,000', '£200'],
            ['£30,000', '£6,000', '£1,000', '£5,000', '£1,000'],
          ],
          note: 'Assumes the Personal Allowance is claimed, all income is within the basic rate band, 2026/27 rates for England, Wales and Northern Ireland on non-savings income, and no relief under a double taxation agreement. Other UK income means rent, a UK private pension or similar.',
        },
      },
      {
        h2: 'Telling HMRC',
        body: [
          'You usually have to send a Self Assessment tax return if you live abroad and have taxable savings interest from UK banks or building societies. Non-residents cannot use HMRC\'s online service for this. The return goes by post with the SA109 residence form, through commercial software that supports SA109, or through a tax professional, and the paper deadline is 31 October.',
          'You do not need to report the income if you have already claimed relief under a double taxation agreement. If tax has been taken and your UK income is under the Personal Allowance, form R43 claims it back, and HMRC usually pays refunds by cheque unless bank details are on the return.',
        ],
      },
      {
        h2: 'When the UK still treats you as resident',
        body: [
          'Living abroad does not always make you non-resident. Spending more than 183 days in the UK in a tax year, for example, keeps you UK resident, and then you pay tax on your income in the normal way, usually including income from outside the UK.',
        ],
      },
    ],
    related: ['do-i-pay-tax-on-savings-interest-uk', 'do-i-pay-tax-on-my-uk-pension-if-i-live-abroad'],
  },
  {
    slug: 'how-much-is-the-national-minimum-wage-uk',
    title: 'How Much Is the Minimum Wage? £12.71 an Hour and What It Pays a Year (2026/27) | JoinCalc',
    h1: 'How Much Is the National Minimum Wage?',
    description: 'The National Living Wage is £12.71 an hour from April 2026 for 21 and over, £10.85 for 18 to 20 and £8 for under 18s. Full time at 37.5 hours is £24,784.50 a year, £21,364.50 after tax.',
    keywords: 'how much is uk minimum wage, national minimum wage 2026, national living wage 2026, minimum wage per year uk, minimum wage after tax uk, minimum wage april 2027, apprentice minimum wage',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Work out take-home pay for your hours' },
    intro: 'From 1 April 2026 the National Living Wage for workers aged 21 and over is £12.71 an hour. The National Minimum Wage is £10.85 for 18 to 20 year olds and £8 for under 18s and apprentices, and the rates are already set to rise to £13.21, £11.27 and £8.31 in April 2027.',
    sections: [
      {
        h2: 'The hourly rates',
        body: [
          'Rates change every 1 April. Apprentices get the apprentice rate if they are under 19, or 19 or over and in the first year of the apprenticeship. After that first year, an apprentice aged 19 or over gets the rate for their age, so a 21-year-old moves from £8 to £12.71.',
        ],
        table: {
          headers: ['Age or status', 'April 2025 to March 2026', 'From April 2026', 'From April 2027'],
          rows: [
            ['21 and over (National Living Wage)', '£12.21', '£12.71', '£13.21'],
            ['18 to 20', '£10.00', '£10.85', '£11.27'],
            ['Under 18', '£7.55', '£8.00', '£8.31'],
            ['Apprentice', '£7.55', '£8.00', '£8.31'],
          ],
        },
      },
      {
        h2: 'What it comes to in a week and a year',
        body: [
          'At the National Living Wage, a 37.5-hour week pays £476.63 and a year £24,784.50 before tax. After Income Tax and National Insurance at 2026/27 rates, that leaves £21,364.50, about £1,780 a month. Part-time pay of 16 hours a week stays inside the £12,570 Personal Allowance and the National Insurance threshold, so nothing is taken off.',
          'With two jobs, the second is usually given tax code BR, which taxes all of its pay at the basic rate of 20%, so a small second minimum wage job can lose tax from the first pound even when total pay is under £12,570. A code that looks wrong is worth raising with HMRC. A workplace pension or student loan will also come out of pay once earnings pass their own thresholds, which the take-home figures leave out.',
        ],
        table: {
          headers: ['Hours a week', 'Rate', 'Weekly pay', 'Yearly pay', 'Income Tax', 'National Insurance', 'Take-home a year'],
          rows: [
            ['16', '£12.71', '£203.36', '£10,574.72', '£0', '£0', '£10,574.72'],
            ['30', '£12.71', '£381.30', '£19,827.60', '£1,452', '£581', '£17,794.60'],
            ['37.5', '£12.71', '£476.63', '£24,784.50', '£2,443', '£977', '£21,364.50'],
            ['40', '£12.71', '£508.40', '£26,436.80', '£2,773', '£1,109', '£22,554.80'],
            ['37.5', '£10.85', '£406.88', '£21,157.50', '£1,718', '£687', '£18,752.50'],
            ['37.5', '£8.00', '£300.00', '£15,600.00', '£606', '£242', '£14,752.00'],
          ],
          note: 'Paid for 52 weeks, tax code 1257L, England, Wales and Northern Ireland, employee Class 1 National Insurance, before any pension or student loan deductions. Tax and National Insurance rounded to the pound.',
        },
      },
      {
        h2: 'The April 2027 rise in pounds',
        body: [
          'The 50p rise to £13.21 is worth £975 a year before tax on 37.5 hours a week and £1,040 on 40 hours. Most of it is taxed at 20% plus 8% National Insurance, so a full-time worker on 37.5 hours keeps about £702 of the £975 if 2026/27 tax thresholds still applied. For an 18 to 20 year old the 42p rise adds £819 a year on 37.5 hours.',
        ],
      },
      {
        h2: 'Who is entitled and what counts',
        body: [
          'Anyone classed as a worker and over school leaving age is entitled, however small the employer, including part-time, casual, agency and probationary workers, apprentices and au pairs. The self-employed running their own business, company directors and volunteers are not. A contract that pays less is not legally binding.',
          'Tips, service charges, extra pay for unsocial hours and money the worker spends on things needed for the job, such as a uniform, do not count towards the minimum. Accommodation from the employer can be counted only up to £11.10 a day or £77.70 a week.',
        ],
      },
      {
        h2: 'If the pay looks short',
        body: [
          'Talk to the employer first, then ask in writing to see your pay records. Acas runs a confidential helpline, and HMRC takes complaints, can order arrears plus a fine and can take an employer to court. A worker can also go to an employment tribunal.',
        ],
      },
    ],
    related: ['take-home-pay-on-30k-40k-50k-60k-uk-2026', 'how-much-can-i-earn-before-paying-national-insurance-uk'],
  },
  {
    slug: 'is-it-worth-deferring-the-state-pension-uk',
    title: 'Is It Worth Deferring the State Pension? The 17-Year Break-Even, Worked Out (2026/27) | JoinCalc',
    h1: 'Is It Worth Deferring the State Pension?',
    description: 'Deferring the new State Pension adds 1% for every 9 weeks, so a year\'s delay adds £13.94 a week to the full £241.30. It takes about 17 years of claiming to win back what you gave up.',
    keywords: 'is it worth deferring uk state pension, deferring state pension, state pension deferral calculator, extra state pension deferral, deferring state pension tax, state pension arrears payment',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/retirement', label: 'Retirement Calculator', cta: 'See how your retirement income adds up' },
    intro: 'Deferring is worth it only if you expect to keep claiming for a long time, or if you would pay a lot of tax on the State Pension now and much less later. For anyone reaching State Pension age on or after 6 April 2016, every 9 weeks of delay adds 1% to the weekly pension for life, and on the full £241.30 a week a year\'s delay adds £13.94 a week but costs £12,547.60 of payments you never get.',
    sections: [
      {
        h2: 'What a delay buys',
        body: [
          'The extra builds up at one ninth of 1% for each week you defer, and you must defer for at least 9 weeks before any of it counts. GOV.UK rounds a year\'s worth to 5.8% and quotes £13.99 a week; the exact one ninth of a percent per week gives £13.94. The extra then rises each year with the Consumer Price Index.',
          'Because the extra is always the weekly pension times the weeks deferred divided by 900, the payments you gave up take 900 weeks of claiming to come back, however long you deferred. That is about 17.3 years, before tax and before any difference between how the pension and the extra go up. GOV.UK describes it as over 15 years for a year\'s delay.',
        ],
        table: {
          headers: ['Weeks deferred', 'Increase', 'Extra a week', 'Extra a year', 'Payments given up', 'Years of claiming to break even'],
          rows: [
            ['9', '1.00%', '£2.41', '£125.48', '£2,171.70', '17.3'],
            ['26', '2.89%', '£6.97', '£362.49', '£6,273.80', '17.3'],
            ['52', '5.78%', '£13.94', '£724.97', '£12,547.60', '17.3'],
            ['104', '11.56%', '£27.88', '£1,449.94', '£25,095.20', '17.3'],
            ['156', '17.33%', '£41.83', '£2,174.92', '£37,642.80', '17.3'],
            ['260', '28.89%', '£69.71', '£3,624.86', '£62,738.00', '17.3'],
          ],
          note: 'Full new State Pension of £241.30 a week, no backdating, figures before tax and ignoring annual increases.',
        },
      },
      {
        h2: 'Taking it as a lump instead',
        body: [
          'You do not have to turn the delay into a bigger pension. You can claim up to 52 weeks of what you deferred as a one-off arrears payment, which for the full new State Pension is £12,547.60 for 52 weeks or £6,515.10 for 27. No interest is added. If you deferred for longer than 52 weeks, the extra weeks can only come as a higher weekly pension, and you can mix the two.',
          'This makes a short delay close to free if you are unsure. Someone who has not claimed for a few months can backdate and lose nothing except the wait.',
        ],
      },
      {
        h2: 'Where tax changes the answer',
        body: [
          'The State Pension is taxable income, paid without tax taken off, and the extra from deferring is taxed too. If you are still working when you reach State Pension age, the pension is added on top of your pay and taxed at your highest rate.',
          'On a salary of £60,000, a year of the full State Pension would cost about £5,019 in Income Tax, leaving about £7,529. On £30,000 the tax would be about £2,510. Deferring until you stop work moves the pension into years when it is taxed at 20% or not at all, so the trade looks better for higher earners than the 17-year figure suggests.',
        ],
        table: {
          headers: ['Other taxable income while you defer', 'Tax on a year of State Pension', 'What you actually give up', 'Extra a year after tax, once retired on the State Pension alone', 'Years to break even after tax'],
          rows: [
            ['£0', '£0', '£12,547.60', '£584.46', '21.5'],
            ['£30,000', '£2,509.52', '£10,038.08', '£584.46', '17.2'],
            ['£60,000', '£5,019.04', '£7,528.56', '£584.46', '12.9'],
          ],
          note: 'A year\'s deferral of £241.30 a week, 2026/27 Income Tax rates for England, Wales and Northern Ireland. Once retired, the full State Pension uses all but £22.40 of the £12,570 Personal Allowance, so most of the £724.97 extra is taxed at 20%.',
        },
      },
      {
        h2: 'When deferring gains nothing',
        body: [
          'You cannot build up extra State Pension in any week you get Pension Credit, income-related Employment and Support Allowance, Universal Credit, Carer\'s Allowance or Carer Support Payment, among others, or in any week your partner gets Pension Credit, Universal Credit or income-related ESA. Those weeks do not count towards the 9-week minimum either.',
          'Taking the extra as a higher weekly amount can also reduce Pension Credit, Universal Credit, Housing Benefit and Council Tax Reduction. If you defer, you need to claim the Winter Fuel Payment yourself, once. And if you move to a country outside the EEA, Switzerland and most social security agreement countries, the extra is frozen at the amount it reached.',
        ],
      },
    ],
    related: ['how-much-is-the-state-pension-uk', 'do-i-pay-tax-on-my-state-pension-uk'],
  },
  {
    slug: 'how-much-is-shared-parental-pay-uk',
    title: 'How Much Is Shared Parental Pay? £194.32 a Week and How to Split It (2026/27) | JoinCalc',
    h1: 'How Much Is Shared Parental Pay?',
    description: 'Statutory Shared Parental Pay is £194.32 a week or 90% of average earnings if lower, for up to 37 weeks shared between two parents, with up to 50 weeks of leave.',
    keywords: 'how much is shared parental pay, shared parental pay 2026, statutory shared parental pay rate, shared parental leave explained, how does shared parental leave work, shared parental pay calculator',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'See what your normal pay comes to after tax' },
    intro: 'Statutory Shared Parental Pay (ShPP) is £194.32 a week, or 90% of your average weekly earnings if that is lower. Parents can share up to 37 weeks of it and up to 50 weeks of Shared Parental Leave in the first year after a birth or adoption. The weeks come out of the mother\'s or adopter\'s own allowance, so the pay is a way of moving weeks to the other parent, not a top-up on top of maternity pay.',
    sections: [
      {
        h2: 'Where the 37 weeks come from',
        body: [
          'Statutory Maternity Pay and Statutory Adoption Pay run for 39 weeks, and maternity or adoption leave for 52. The mother or adopter ends their own pay and leave early, and what is left becomes ShPP and Shared Parental Leave. The first 2 weeks after a birth are compulsory maternity leave (4 if the mother works in a factory), which is why the shared amounts top out at 37 weeks of pay and 50 of leave.',
          'GOV.UK gives the example of a mother who takes 22 weeks of maternity leave and pay. That leaves 30 weeks of leave and 17 weeks of pay to share with her partner.',
        ],
        table: {
          headers: ['Weeks of maternity pay taken', 'Weeks of ShPP left to share', 'Weeks of maternity leave taken', 'Weeks of Shared Parental Leave left'],
          rows: [
            ['2', '37', '2', '50'],
            ['6', '33', '6', '46'],
            ['12', '27', '12', '40'],
            ['22', '17', '22', '30'],
            ['39', '0', '39', '13'],
          ],
          note: 'Pay and leave are reduced separately, so a mother can, for example, stop maternity pay after 22 weeks but keep more of the leave. Any leave left after week 39 is unpaid unless an employer pays more.',
        },
      },
      {
        h2: 'Why the split rarely changes the total',
        body: [
          'ShPP is paid at the same flat rate as the later weeks of maternity pay, so for most couples moving weeks from one parent to the other does not change how much statutory pay the family gets. The exception is the first 6 weeks of maternity pay, which are 90% of the mother\'s average earnings with no cap. ShPP never has that higher rate, so ending maternity pay inside the first 6 weeks costs money.',
          'Take a mother on £600 a week. Her first 6 weeks are worth £540 a week. If she stops after 2 weeks and her partner takes the other 37 as ShPP, the household gets £8,269.84 in statutory pay. If she takes at least 6 weeks before switching, it gets £9,652.56 however the rest is split, £1,382.72 more.',
        ],
        table: {
          headers: ['Maternity pay weeks before switching', 'Statutory Maternity Pay', 'Shared Parental Pay', 'Household total'],
          rows: [
            ['2', '£1,080.00', '£7,189.84', '£8,269.84'],
            ['6', '£3,240.00', '£6,412.56', '£9,652.56'],
            ['22', '£6,349.12', '£3,303.44', '£9,652.56'],
            ['39', '£9,652.56', '£0.00', '£9,652.56'],
          ],
          note: 'Mother earning £600 a week, partner earning more than £215.91 a week, so both are paid the full £194.32 rate after week 6. Statutory figures only, before tax and National Insurance.',
        },
      },
      {
        h2: 'When a lower earner gets less',
        body: [
          'The 90% rule bites for anyone earning under £215.91 a week, because 90% of that is £194.32. A partner on £200 a week gets £180 a week of ShPP, so 17 weeks bring £3,060 instead of £3,303.44 at the full rate. To get any ShPP at all, the parent taking it must earn at least £129 a week on average.',
          'Enhanced pay from an employer can change the picture more than anything statutory. Some employers top up maternity pay but not shared parental pay, or the other way round, so the employer\'s policy is worth reading before giving notice.',
        ],
      },
      {
        h2: 'Who qualifies',
        body: [
          'If both parents want to share, each must have worked for the same employer continuously for at least 26 weeks by the end of the 15th week before the due date, stay with that employer until the week before their leave starts, and earn at least £129 a week on average. Leave is only for employees; a worker might be able to get the pay but not the leave.',
          'If only the partner wants to take it, the mother does not need to be employed by the same firm, but she must have worked for at least 26 of the 66 weeks before the due week and earned at least £390 in total across any 13 of them. Adopters and parents using a surrogate have similar rules counted from the match or due date.',
        ],
      },
      {
        h2: 'Booking the weeks and giving notice',
        body: [
          'Each parent can book up to 3 separate blocks of leave, and more if the employer agrees. Parents can be off at the same time or take turns. At least 8 weeks of written notice is needed before each block, and the mother or adopter gives binding notice of when their own leave and pay will end. Once maternity pay, adoption pay or Maternity Allowance has stopped, it cannot be restarted.',
          'Each parent can also work up to 20 Shared Parental Leave in touch days during their leave without losing it, if the employer agrees. ShPP goes through payroll like wages, so Income Tax and National Insurance come off it in the usual way.',
        ],
      },
    ],
    related: ['is-statutory-sick-pay-and-maternity-pay-taxed-uk', 'can-i-get-tax-free-childcare-uk'],
  },
  {
    slug: 'how-much-is-the-cold-weather-payment-uk',
    title: 'How Much Is the Cold Weather Payment? £25 a Cold Spell, and Who Gets It (2026/27) | JoinCalc',
    h1: 'How Much Is the Cold Weather Payment?',
    description: '£25 for each 7-day spell averaging 0°C or colder in your area, 1 November 2026 to 31 March 2027, paid automatically on Pension Credit and some other benefits. Four spells make £100.',
    keywords: 'how much is the cold weather payment, cold weather payment 2026, cold weather payment pensioners, cold weather payment universal credit, cold weather payment postcode, cold weather payment eligibility',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/pension-credit', label: 'Pension Credit Calculator', cta: 'Check whether you qualify for Pension Credit' },
    intro: 'The Cold Weather Payment is £25 for each 7-day period when the average temperature in your area is recorded or forecast at zero degrees or lower, between 1 November 2026 and 31 March 2027. It is paid automatically, within 14 working days of each cold spell, to people on Pension Credit and to some people on Universal Credit, income-related Employment and Support Allowance or Support for Mortgage Interest. It does not affect other benefits.',
    sections: [
      {
        h2: 'Who qualifies',
        list: [
          'People getting Pension Credit will usually get it.',
          'On income-related ESA you usually get it if you are in the work-related activity group or the support group, or otherwise if you have a severe or enhanced disability premium, a pensioner premium, a disabled child or a child under 5 living with you.',
          'On Universal Credit you get it if neither you nor a partner is employed or gainfully self-employed, and either one of you has limited capability for work or you have a child under 5; or, whatever your work, if your claim includes a disabled child amount.',
          'With Support for Mortgage Interest you get it if you are treated as getting a qualifying benefit with one of the premiums or children above.',
        ],
        body: ['It is not paid in Scotland, where an annual Winter Heating Payment is made regardless of the weather instead.'],
      },
      {
        h2: 'What a winter could bring',
        body: [
          'Each qualifying 7-day spell is worth £25. Whether a spell counts is checked area by area, and GOV.UK has a postcode checker for England and Wales and another for Northern Ireland, so two places not far apart can get different numbers of payments in the same winter. For an older person on Pension Credit, the payment sits alongside the Winter Fuel Payment and the £150 Warm Home Discount that Pension Credit also unlocks.',
        ],
        table: {
          headers: ['Cold spells in your area', 'Cold Weather Payments', 'With £200 Winter Fuel and £150 Warm Home Discount', 'With £300 Winter Fuel and £150 Warm Home Discount'],
          rows: [
            ['1', '£25', '£375', '£475'],
            ['2', '£50', '£400', '£500'],
            ['4', '£100', '£450', '£550'],
            ['6', '£150', '£500', '£600'],
            ['8', '£200', '£550', '£650'],
          ],
          note: 'The £200 Winter Fuel Payment is for someone born between 28 September 1946 and 27 June 1960 living alone, and £300 for someone born earlier. Eligibility for each payment is separate.',
        },
      },
      {
        h2: 'When you need to act',
        body: [
          'You do not need to apply. But if you get Universal Credit or income-related ESA and have a baby, or a child under 5 comes to live with you, you must report it, through your Universal Credit online account or to Jobcentre Plus, or the payments will not start automatically.',
          'If a cold spell has been recorded in your area and nothing arrives within 14 working days, contact the Pension Service or Jobcentre Plus; Universal Credit claimants add a note to their online journal. A hospital stay should also be reported, because it can affect payment.',
        ],
      },
      {
        h2: 'How it differs from the Winter Fuel Payment',
        body: [
          'The Winter Fuel Payment goes to most people born on or before 27 June 1960, whatever the weather, and is taken back from anyone with income over £35,000. The Cold Weather Payment depends on both the weather and being on a qualifying benefit, so it can be nothing in a mild winter and several payments in a hard one. Both are paid into the account your benefits already go to.',
        ],
      },
    ],
    related: ['how-much-is-winter-fuel-payment-uk', 'can-i-get-pension-credit-with-full-state-pension-uk'],
  },
  {
    slug: 'can-i-get-tax-free-childcare-uk',
    title: 'Can I Get Tax-Free Childcare? Who Qualifies and What the 20% Top-Up Is Worth | JoinCalc',
    h1: 'Can I Get Tax-Free Childcare?',
    description: 'Yes if you work and earn at least £2,643.68 every 3 months, each under £100,000, with a child of 11 or under. The government adds £2 for every £8, up to £2,000 a year per child.',
    keywords: 'can i get tax free childcare, tax free childcare eligibility, tax free childcare universal credit, tax free childcare self employed, tax free childcare 2000 limit, tax free childcare 100000',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check your income against the limits' },
    intro: 'You can if you, and any partner you live with, are working and each expect to earn at least £2,643.68 before tax over the next 3 months, neither of you has adjusted net income over £100,000, and your child is 11 or under. For every £8 you pay into a childcare account the government adds £2, up to £500 every 3 months per child, or £1,000 if the child is disabled. It cannot be claimed at the same time as Universal Credit or childcare vouchers.',
    sections: [
      {
        h2: 'The earnings test and the upper limit',
        list: [
          'Each parent must expect to earn at least £2,643.68 before tax over the next 3 months if aged 21 or over, which is £203.36 a week; £2,256.80 for those aged 18 to 20, and £1,664 for under-18s and apprentices.',
          'Neither parent can expect adjusted net income over £100,000 in the current tax year.',
          'A parent who is not working may still qualify if the other works and they are eligible for Carer\'s Allowance, Incapacity Benefit, Severe Disablement Allowance, contribution-based Employment and Support Allowance or National Insurance credits.',
          'Sick leave, annual leave and maternity, paternity, shared parental and adoption leave all count as working.',
        ],
        body: ['Self-employed parents and those with irregular pay can use their expected earnings averaged over the tax year: GOV.UK\'s example is £10,574.72 a year, the same as £2,643.68 every 3 months.'],
      },
      {
        h2: 'What the top-up is worth',
        body: ['The government pays 20% of whatever goes to the provider through the account, so £2 for every £8 you pay in, until the £500 quarterly limit for that child is reached. That limit is hit at £2,500 of childcare in 3 months, about £833 a month.'],
        table: {
          headers: ['Childcare bill a month', 'Bill every 3 months', 'Government top-up', 'You pay', 'Top-up a year'],
          rows: [
            ['£300', '£900', '£180', '£720', '£720'],
            ['£500', '£1,500', '£300', '£1,200', '£1,200'],
            ['£800', '£2,400', '£480', '£1,920', '£1,920'],
            ['£833.33', '£2,500', '£500', '£2,000', '£2,000'],
            ['£1,200', '£3,600', '£500', '£3,100', '£2,000'],
          ],
          note: 'Per child. For a disabled child the limit doubles to £1,000 every 3 months, £4,000 a year, and the child qualifies until the September after turning 16.',
        },
      },
      {
        h2: 'Universal Credit or Tax-Free Childcare',
        body: [
          'You cannot have both. Universal Credit can pay back up to 85% of childcare costs for working parents on a low income, while Tax-Free Childcare adds 20% with no means test under £100,000. Which is better depends on income and the size of the bill, so GOV.UK says to wait for a decision on a Tax-Free Childcare application before cancelling Universal Credit.',
          'If you have childcare vouchers through work, you must ask your employer to stop them within 90 days of applying for Tax-Free Childcare, and a partner with vouchers must do the same.',
        ],
      },
      {
        h2: 'Running the account',
        body: [
          'The provider has to be registered and signed up to the scheme: nurseries, registered childminders and nannies, after-school, breakfast and holiday clubs, and extras such as meals and trips that the provider supplies. You must sign in every 3 months to confirm your details or the top-ups stop. In England, applying also checks whether you qualify for free childcare hours for working parents. Children who do not usually live with you, and foster children, are not covered.',
        ],
      },
    ],
    related: ['high-income-child-benefit-charge-explained-uk', 'is-universal-credit-taxable-and-means-tested-uk'],
  },
  {
    slug: 'can-i-get-pension-credit-with-full-state-pension-uk',
    title: 'Can I Get Pension Credit If I Get the Full State Pension or Have Savings? (2026/27) | JoinCalc',
    h1: 'Can I Get Pension Credit If I Get the Full State Pension?',
    description: 'Not on its own: the full State Pension of £241.30 a week is above the £238 single limit. Disability, caring, children or housing costs raise the limit, and £10,000 of savings is ignored.',
    keywords: 'can i get pension credit if i get full state pension, pension credit savings limit, pension credit 238 a week, pension credit with attendance allowance, pension credit private pension, pension credit couple 363.25',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/pension-credit', label: 'Pension Credit Calculator', cta: 'Check your own Pension Credit' },
    intro: 'Often not, on the State Pension alone. Pension Credit tops weekly income up to £238 for a single person and £363.25 for a couple, and the full new State Pension is £241.30 a week, just above the single amount. But the limit rises if you are severely disabled, care for someone, are responsible for children or have certain housing costs, and savings up to £10,000 are ignored, so plenty of people on a full State Pension still qualify.',
    sections: [
      {
        h2: 'How the top-up is worked out',
        body: [
          'Pension Credit compares your weekly income with a set amount and pays the difference as Guarantee Credit. Income includes the State Pension, other pensions, earnings and most benefits; Attendance Allowance, Personal Independence Payment, Disability Living Allowance, Child Benefit, Housing Benefit and Council Tax Reduction do not count. A partner\'s income is added to yours.',
          'Extra amounts raise the limit: £86.05 a week for severe disability if you get a qualifying disability benefit such as Attendance Allowance, £48.15 for a carer getting Carer\'s Allowance, and £69.98 for each child, or £81.07 for a first child born before 6 April 2017. Housing costs such as ground rent or some service charges can add a further amount.',
          'For couples the set amount is £363.25 a week between them. Two full new State Pensions come to £482.60, well over it, but a couple where one partner has a smaller pension, or who qualify for extra amounts, can still be eligible.',
        ],
      },
      {
        h2: 'What a single pensioner could get',
        body: ['Guarantee Credit for a single person by other weekly income, with no housing costs.'],
        table: {
          headers: ['Weekly income', 'Pension Credit a week', 'With £15,000 savings', 'With the severe disability amount', 'A year, severe disability'],
          rows: [
            ['£200.00', '£38.00', '£28.00', '£124.05', '£6,450.60'],
            ['£220.00', '£18.00', '£8.00', '£104.05', '£5,410.60'],
            ['£238.00', '£0', '£0', '£86.05', '£4,474.60'],
            ['£241.30 (full new State Pension)', '£0', '£0', '£82.75', '£4,303.00'],
          ],
          note: '£15,000 of savings is £5,000 over £10,000, counted as £10 a week of income. The severe disability column assumes the £86.05 extra amount applies, as GOV.UK says it could with Attendance Allowance or similar.',
        },
      },
      {
        h2: 'Savings and private pensions',
        body: [
          'Savings and investments of £10,000 or less do not affect Pension Credit at all. Above that, every £500 counts as £1 a week of income: GOV.UK\'s example is £11,000 counting as £2 a week. Owning your home does not stop a claim either.',
          'A private or workplace pension counts as income in full, and one you have not yet claimed still counts at the amount you would expect to get. If you have deferred your State Pension, the amount you would get is counted too, and you cannot build up extra deferred State Pension while getting Pension Credit.',
        ],
      },
      {
        h2: 'Why even a few pounds matter',
        body: [
          'A small award brings much more with it: Housing Benefit for renters, Council Tax Reduction, Cold Weather Payments, help through the Warm Home Discount Scheme, and a free TV licence from age 75. Guarantee Credit also opens help with NHS dental treatment, glasses and travel to hospital appointments.',
          'You can apply up to 4 months before State Pension age, and a claim can be backdated by 3 months, online if you have already claimed your State Pension, by phone or by post. Couples claim together, and both partners normally need to be over State Pension age.',
        ],
      },
    ],
    related: ['attendance-allowance-rates-uk', 'how-much-is-the-state-pension-uk'],
  },
  {
    slug: 'do-i-pay-tax-on-my-uk-pension-if-i-live-abroad',
    title: 'Do I Pay Tax on My UK Pension If I Live Abroad? Tax, Treaties and the Frozen State Pension | JoinCalc',
    h1: 'Do I Pay Tax on My UK Pension If I Live Abroad?',
    description: 'Often yes: a pension from a UK provider can be taxed in the UK and where you live, though a double taxation agreement means you pay once. Outside treaty countries the State Pension is frozen.',
    keywords: 'do i pay tax on my uk pension if i live abroad, uk pension tax non resident, double taxation agreement pension, state pension abroad frozen, state pension living in spain tax, claim state pension abroad',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check UK income tax on a given income' },
    intro: 'Possibly in both countries. GOV.UK says you pay UK tax on a pension if it comes from a UK provider or if you are still UK resident for tax, and the country you live in may tax it too. Where that country has a double taxation agreement with the UK you pay tax on the pension only once, in whichever country the agreement says. Moving abroad can also stop the State Pension rising each year, depending on where you go.',
    sections: [
      {
        h2: 'Which country taxes it',
        list: [
          'If you are still UK resident for tax purposes, you may pay UK tax on your pension and State Pension, based on your income.',
          'If you are resident abroad, you may be taxed by the UK and by your new country.',
          'With a double taxation agreement, you pay tax on the pension only once. The agreement decides whether that is the UK or the country where you live.',
          'Without one, if you are taxed twice you can usually claim relief to get all or some of it back.',
        ],
        body: ['You need to tell HMRC when you move abroad, and HMRC when you return.'],
      },
      {
        h2: 'Where the State Pension keeps rising',
        body: [
          'In the UK the new State Pension rises every year by the highest of earnings growth, prices or 2.5%. Abroad it only rises if you live in the European Economic Area, Gibraltar, Switzerland, or a country with a social security agreement with the UK, though not Canada or New Zealand even though they have one. Anywhere else it stays at the amount you first got abroad, and goes up to the current rate only if you return to live in the UK.',
          'The table shows the gap between a frozen full new State Pension of £241.30 a week and one rising by the 2.5% minimum each year. Actual increases have often been higher, which would widen it.',
        ],
        table: {
          headers: ['Years abroad', 'Rising pension a week', 'Frozen pension a week', 'Gap a week', 'Gap that year', 'Total lost so far'],
          rows: [
            ['5', '£273.01', '£241.30', '£31.71', '£1,648.86', '£4,865.17'],
            ['10', '£308.88', '£241.30', '£67.58', '£3,514.39', '£18,613.94'],
            ['15', '£349.47', '£241.30', '£108.17', '£5,625.07', '£42,413.71'],
          ],
          note: 'Illustrative: 2.5% a year compounded from the 2026/27 rate, with no rounding of each year\'s increase.',
        },
      },
      {
        h2: 'Claiming and being paid abroad',
        body: [
          'You claim through the International Pension Centre, by contacting it or sending the international claim form, within 4 months of State Pension age. It can be paid into a bank in your new country or a UK account, but if you split the year between countries you must choose one to be paid in.',
          'Expect a life certificate from the Department for Work and Pensions from time to time: it has to be signed by a witness and returned, or payments may be suspended. Changes of address or bank details go to the International Pension Centre by phone or in writing, not by email.',
        ],
      },
      {
        h2: 'Private and workplace pensions',
        body: [
          'A pension paid by a UK provider can still be taxed in the UK, so look up the agreement between the UK and your new country before you move, since it decides where the tax is paid.',
          'Residence for tax is what counts, not just where you live. GOV.UK points out that someone living abroad who is still classed as UK resident for tax may pay UK tax on their State Pension, so check your residence status as well as the treaty.',
        ],
      },
    ],
    related: ['do-i-pay-tax-on-my-state-pension-uk', 'how-much-is-the-state-pension-uk'],
  },
  {
    slug: 'can-i-transfer-my-isa-to-another-provider-uk',
    title: 'Can I Transfer My ISA to Another Provider? How to Move It Without Losing the Allowance | JoinCalc',
    h1: 'Can I Transfer My ISA to Another Provider?',
    description: 'Yes, any time, all or part of it, including money from earlier years. Use a transfer form: withdraw £50,000 instead and only £20,000 can go back in this year.',
    keywords: 'can i transfer my isa to another bank, isa transfer rules, how long does an isa transfer take, transfer previous years isa, cash isa to stocks and shares isa transfer, isa transfer form',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/compound', label: 'Compound Interest Calculator', cta: 'Compare growth at a better rate' },
    intro: 'Yes. You can move all or part of your ISA savings to another provider at any time, into the same type of ISA or a different one, and that includes money paid in during earlier tax years. The one thing not to do is take the money out yourself: an ISA transfer has to be arranged through the new provider\'s transfer form, or the tax-free status of savings beyond this year\'s allowance is lost.',
    sections: [
      {
        h2: 'How a transfer works',
        list: [
          'Contact the provider you want to move to and fill in its ISA transfer form. It deals with the old provider.',
          'Cash ISA to cash ISA transfers should take no more than 15 working days; other types should take no more than 30 calendar days.',
          'You can move between types, for example from a cash ISA to a stocks and shares ISA, or the other way.',
          'The old provider may charge, and innovative finance ISAs may only be able to transfer cash, so check both providers\' terms.',
          'Lifetime ISAs and Junior ISAs have their own restrictions.',
        ],
        body: ['If a transfer takes longer than it should, complain to the provider first, then to the Financial Ombudsman Service.'],
      },
      {
        h2: 'What withdrawing instead would cost',
        body: [
          'Money you withdraw can only go back in against this year\'s £20,000 allowance, unless the ISA is flexible and you replace it in the same tax year. Anything over that stays outside ISAs and its interest becomes taxable once your Personal Savings Allowance is used: £1,000 for basic rate taxpayers and £500 for higher rate taxpayers.',
          'The table assumes a non-flexible ISA, this year\'s allowance unused, the rest held in an ordinary account at an illustrative 4%, and no other savings interest.',
        ],
        table: {
          headers: ['ISA withdrawn', 'Back into an ISA this year', 'Left outside', 'Interest a year at 4%', 'Tax, basic rate', 'Tax, higher rate'],
          rows: [
            ['£30,000', '£20,000', '£10,000', '£400', '£0', '£0'],
            ['£50,000', '£20,000', '£30,000', '£1,200', '£40', '£280'],
            ['£100,000', '£20,000', '£80,000', '£3,200', '£440', '£1,080'],
          ],
          note: 'Tax for one year at 2026/27 savings allowances. The loss repeats every year the money stays outside, and investments outside an ISA can also face Capital Gains Tax and dividend tax.',
        },
      },
      {
        h2: 'The rules around it',
        body: [
          'The £20,000 allowance for 2026/27 can be split across several ISAs, with no more than £4,000 into a Lifetime ISA. Transferring existing money does not use any of it. Interest, income and gains inside an ISA are tax-free, and you do not need to declare them on a tax return.',
          'If you move abroad and stop being UK resident you cannot pay in any more, but you can keep the ISA, keep its tax-free status and still transfer it between providers. You cannot move shares you already hold outside an ISA into one, except from an employee share scheme.',
        ],
      },
      {
        h2: 'When an ISA holder dies',
        body: [
          'A husband, wife or civil partner can inherit an extra ISA allowance equal to the value of the ISA when its holder died, or when it closes, on top of their own. For deaths on or after 6 April 2018 the account becomes a continuing account of a deceased investor and stays tax-free until it is closed, for up to 3 years, though it still counts for Inheritance Tax.',
        ],
      },
    ],
    related: ['is-a-lifetime-isa-worth-it-uk', 'do-i-pay-tax-on-savings-interest-uk'],
  },
  {
    slug: 'do-i-pay-tax-on-a-car-allowance-uk',
    title: 'Do I Pay Tax on a Car Allowance? How Business Miles Cut the Bill (2026/27) | JoinCalc',
    h1: 'Do I Pay Tax on a Car Allowance?',
    description: 'Yes, on the part above what your business miles justify. At 55p a mile for the first 10,000, a £6,000 car allowance is fully covered by 12,000 business miles, and fully taxed with none.',
    keywords: 'do i pay tax on a car allowance, car allowance tax uk, mileage allowance relief, car allowance national insurance, 55p per mile 2026, car allowance vs company car',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'See your take-home pay with the allowance' },
    intro: 'Yes, unless you drive enough business miles in your own car to cover it. HMRC sets an approved amount for business travel in your own vehicle, 55p a mile for the first 10,000 miles in 2026/27 and 25p after that, and only payments above that amount are taxed. A flat car allowance paid whatever you drive is therefore taxed on whatever your business mileage does not account for, and National Insurance follows a similar rule.',
    sections: [
      {
        h2: 'The approved amount',
        body: [
          'Multiply your business miles for the tax year by the rate for your vehicle: 55p a mile for the first 10,000 in a car or van from 6 April 2026, up from 45p, and 25p for every mile after that. Motorcycles are 24p and bicycles 20p. GOV.UK\'s example is 12,000 business miles, giving an approved amount of £6,000: 10,000 at 55p plus 2,000 at 25p.',
          'Anything an employer pays up to that amount is tax-free and is not reported. If you are paid more, the excess is taxed, through payroll or on form P11D. If you are paid less, or your whole allowance is taxed as pay, you can claim Mileage Allowance Relief on the shortfall, which gives the same overall result.',
        ],
      },
      {
        h2: 'Tax on a £500 a month car allowance',
        body: ['A £6,000 yearly allowance, no separate pence-per-mile payment, by business miles driven in your own car.'],
        table: {
          headers: ['Business miles', 'Approved amount', 'Taxable part', 'Tax at 20%', 'Tax at 40%', 'NI at 8% on the excess'],
          rows: [
            ['0', '£0', '£6,000', '£1,200', '£2,400', '£480'],
            ['4,000', '£2,200', '£3,800', '£760', '£1,520', '£304'],
            ['8,000', '£4,400', '£1,600', '£320', '£640', '£128'],
            ['12,000', '£6,000', '£0', '£0', '£0', '£0'],
          ],
          note: 'NI assumes the allowance and miles are spread evenly over the year and that pay is in the 8% band; above £967 a week the rate is 2%. Commuting miles do not count as business miles.',
        },
      },
      {
        h2: 'Why NI works slightly differently',
        body: [
          'For National Insurance, HMRC treats mileage payments and other cash towards the use of your vehicle as relevant motoring expenditure. It is free of NI up to a qualifying amount of 55p for every business mile, with no lower rate after 10,000 miles, worked out for each pay period. The excess is added to earnings for Class 1 NI that period.',
          'Unlike income tax, there is no relief to claim back afterwards, and an unused qualifying amount cannot be carried into a later pay period. Someone who drives most of their business miles in a few months of the year can therefore pay NI in quiet months even if the yearly miles would cover the allowance.',
        ],
      },
      {
        h2: 'Claiming the relief and keeping records',
        body: [
          'Mileage Allowance Relief is claimed through HMRC\'s online service for job expenses, or on a Self Assessment return if you file one. You need a log of business journeys with the reason for each and the start and end postcodes, and you can claim for the current tax year and the 4 before it.',
          'The approved rate covers fuel, electricity, servicing, tyres, vehicle tax, insurance and depreciation, so none of these can be claimed separately. Parking, tolls and hotels on business trips are separate and can be claimed under the normal rules. If an employer also pays you up to 5p a mile for carrying a work colleague as a passenger, that is tax-free too.',
        ],
      },
    ],
    related: ['can-i-claim-tax-back-for-travelling-to-work-uk', 'how-much-tax-do-i-pay-on-a-company-car-uk'],
  },
  {
    slug: 'how-much-is-jobseekers-allowance-uk',
    title: 'How Much Is Jobseeker\'s Allowance? New Style JSA Rates and How Long It Lasts | JoinCalc',
    h1: 'How Much Is Jobseeker\'s Allowance?',
    description: 'New Style JSA pays up to £75.65 a week under 25 and £95.55 from 25, for up to 182 days: at most £2,484.30. Savings do not matter, but it is taxable and reduces Universal Credit.',
    keywords: 'how much is jobseekers allowance, new style jsa rates, jsa per week 2026, how long can you get jsa, is jsa taxable, jsa and universal credit',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Compare it with take-home pay from a new job' },
    intro: 'New Style Jobseeker\'s Allowance pays up to £75.65 a week if you are 24 or under and up to £95.55 if you are 25 or over. It lasts for up to 182 days, about 6 months, and is paid every 2 weeks. It depends on the National Insurance you paid as an employee in the last two tax years rather than on savings, but it counts as taxable income and is deducted in full from any Universal Credit.',
    sections: [
      {
        h2: 'The rates over a claim',
        table: {
          headers: ['Age', 'A week', 'Every 2 weeks', 'Over 26 weeks (182 days)'],
          rows: [
            ['24 or under', '£75.65', '£151.30', '£1,966.90'],
            ['25 or over', '£95.55', '£191.10', '£2,484.30'],
          ],
          note: 'Maximum amounts. Earnings from work of under 16 hours a week can reduce the amount, and the first payment may not be for the full amount.',
        },
      },
      {
        h2: 'Who can claim',
        list: [
          'You worked as an employee and paid Class 1 National Insurance, usually in the last 2 to 3 years. Self-employment with only Class 2 contributions does not count, with narrow exceptions.',
          'For a claim made on or after 3 January 2027, contributions or credits are needed in the 2025/26 and 2024/25 tax years; claims up to 2 January 2027 look at 2024/25 and 2023/24.',
          'You are 18 or over, under State Pension age, in Great Britain and working fewer than 16 hours a week.',
          'You are not prevented from working by illness or disability; Employment and Support Allowance covers that.',
        ],
        body: ['Your savings and your partner\'s savings do not affect the claim. Income-based JSA has closed to new claims; Universal Credit has replaced it.', 'Part-time students may be eligible. Full-time students can be too, if the course is at Level 4 or lower, there is no maintenance loan, grant or bursary for it, and the work-related requirements agreed with a work coach can still be met. A new claim within 12 weeks of an earlier one, in the same benefit year, can be treated differently, so it is worth asking.'],
      },
      {
        h2: 'Tax and Universal Credit',
        body: [
          'GOV.UK lists Jobseeker\'s Allowance among the taxable state benefits. It is added to earnings from the same tax year. Someone who earned £12,000 before losing their job and then received the full £2,484.30 has total income of £14,484.30, so £1,914.30 is over the personal allowance and £382.86 of tax is due on the year. Someone who had earned £15,000 owes £982.86 on the same basis.',
          'Bring your P45 to the Jobcentre interview and say if you have already claimed a tax refund for the year. If you also get Universal Credit, it is reduced by the full amount of your New Style JSA, so the two together are not more than Universal Credit alone would be at that level.',
        ],
      },
      {
        h2: 'Keeping the payments',
        body: [
          'At the first interview you agree a Claimant Commitment setting out how you will look for work, and you then see a work coach every 1 to 2 weeks to show what you have done. Missing appointments, turning down a suitable job, not applying for jobs you are told about, or choosing to take a pay cut without good reason can lead to a sanction, which reduces or stops payments for a period.',
          'Expect up to 7 days before the claim starts and up to 2 more weeks before the first payment. Claims can be backdated up to 3 months in certain circumstances, and after 182 days your work coach will discuss what comes next.',
        ],
      },
    ],
    related: ['is-universal-credit-taxable-and-means-tested-uk', 'how-much-can-i-earn-before-paying-national-insurance-uk'],
  },
  {
    slug: 'how-much-is-winter-fuel-payment-uk',
    title: 'How Much Is the Winter Fuel Payment for 2026/27? £100 to £300 and the £35,000 Limit | JoinCalc',
    h1: 'How Much Is the Winter Fuel Payment?',
    description: 'Winter Fuel Payment for 2026/27 is £100 to £300 if born on or before 27 June 1960. Over £35,000 of income and HMRC takes it all back. Each partner\'s income is tested separately.',
    keywords: 'how much is winter fuel payment 2026, winter fuel payment amount, winter fuel payment 35000, winter fuel payment couples, winter fuel payment tax code, do i need to claim winter fuel payment',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/pension-credit', label: 'Pension Credit Calculator', cta: 'Check whether you could get Pension Credit too' },
    intro: 'The Winter Fuel Payment for winter 2026/27 is between £100 and £300, for people born on or before 27 June 1960 who live in England, Wales or Northern Ireland. Most people get it automatically in November or December. If your own total income is over £35,000, HMRC takes the whole payment back through your tax code or tax return; a partner\'s income does not count towards yours.',
    sections: [
      {
        h2: 'How much each household gets',
        body: ['The amount depends on your date of birth and who you lived with in the qualifying week, 21 to 27 September 2026.'],
        table: {
          headers: ['Household', 'Payment for you', 'Household total'],
          rows: [
            ['Living alone, born 28 Sep 1946 to 27 Jun 1960', '£200', '£200'],
            ['Living alone, born before 28 Sep 1946', '£300', '£300'],
            ['Couple, both born 28 Sep 1946 to 27 Jun 1960, no qualifying benefits', '£100 each', '£200'],
            ['Couple, one born before 28 Sep 1946 and one after, no qualifying benefits', '£200 for the older, £100 for the younger', '£300'],
            ['Couple, both born before 28 Sep 1946, no qualifying benefits', '£150 each', '£300'],
            ['Couple on a joint Pension Credit, Universal Credit or income-related ESA claim', 'Paid to one of you', '£200, or £300 if either was born before 28 Sep 1946'],
          ],
          note: 'Winter 2026/27, England, Wales and Northern Ireland. In Scotland the equivalent is Pension Age Winter Heating Payment. The payment does not affect other benefits.',
        },
      },
      {
        h2: 'The £35,000 limit is a cliff',
        body: [
          'If your total income is over £35,000, HMRC takes back the whole payment, not part of it. Each person is tested on their own income, so in a couple one partner can keep their payment while the other repays.',
          'For someone receiving the full new State Pension of £241.30 a week, £12,547.60 a year, the limit is reached with £22,452.40 of other income, such as a private pension or savings interest. One pound more and a £200 or £300 payment is taken back in full.',
          'HMRC usually collects it through your tax code, raising the tax on your pension or wages, or adds it to your Self Assessment bill as the Winter Fuel Payment charge. If it is collecting two years\' payments at once, GOV.UK gives an example of roughly £30 to £33 more tax a month on two £200 payments. You can opt out of receiving it instead.',
        ],
      },
      {
        h2: 'Do you need to claim?',
        body: [
          'No, if you get the State Pension, Pension Credit, Universal Credit, Attendance Allowance, Personal Independence Payment, Carer\'s Allowance, Disability Living Allowance or one of several other listed benefits. You get a letter in October or November and the money follows.',
          'You do need to claim if you get none of those and either have never had the payment or have deferred your State Pension since your last one. Claims open by post from 21 September 2026 and by phone from 19 October 2026, and the deadline is 31 March 2027. If nothing has arrived by 27 January 2027, contact the Winter Fuel Payment Centre.',
        ],
      },
      {
        h2: 'Who is left out',
        body: [
          'People who usually live outside England, Wales or Northern Ireland, people in hospital for free treatment for the whole qualifying week and the year before, and people in prison for the whole qualifying week are not eligible. Care home residents usually can get it, unless they get Pension Credit, Universal Credit or income-related ESA and have lived in the care home since 29 June 2026 or earlier.',
          'Other help with heating includes Cold Weather Payments for people on certain benefits and the £150 Warm Home Discount for those on Pension Credit or in low-income households.',
        ],
      },
    ],
    related: ['how-much-is-the-state-pension-uk', 'attendance-allowance-rates-uk'],
  },
  {
    slug: 'do-i-pay-tax-on-premium-bonds-uk',
    title: 'Do I Pay Tax on Premium Bonds? Prizes Compared With Taxable Savings (2026/27) | JoinCalc',
    h1: 'Do I Pay Tax on Premium Bond Prizes?',
    description: 'No. Premium Bond prizes are free of Income Tax and Capital Gains Tax. A tax-free 4% is worth the same as 5% taxable at 20%, 6.67% at 40% and 7.27% at 45%, once savings allowances are used.',
    keywords: 'do i pay tax on premium bonds, are premium bond prizes taxable, premium bonds vs savings account tax, premium bonds higher rate taxpayer, personal savings allowance premium bonds, premium bond winnings tax',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/compound', label: 'Compound Interest Calculator', cta: 'Compare savings growth at different rates' },
    intro: 'No. GOV.UK lists Premium Bond wins among the income you do not pay Income Tax on, and Premium Bonds are outside Capital Gains Tax. Because prizes are not savings interest, they do not use up your Personal Savings Allowance. Whether that makes them better than a savings account depends on your tax band and on how much interest you already earn, because ordinary interest is also tax-free up to your allowances.',
    sections: [
      {
        h2: 'When the tax-free status matters',
        body: [
          'Ordinary savings interest is taxed only above your allowances: a £1,000 Personal Savings Allowance for basic rate taxpayers, £500 for higher rate taxpayers and nothing for additional rate taxpayers, plus up to £5,000 under the starting rate for savings if your other income is low. Until your interest passes those amounts, a savings account is effectively tax-free too.',
          'The table shows how much you could hold in a taxable account before the Personal Savings Allowance runs out, at three interest rates.',
        ],
        table: {
          headers: ['Interest rate', 'Basic rate taxpayer (£1,000)', 'Higher rate taxpayer (£500)', 'Additional rate taxpayer (£0)'],
          rows: [
            ['3%', '£33,333', '£16,667', '£0'],
            ['4%', '£25,000', '£12,500', '£0'],
            ['5%', '£20,000', '£10,000', '£0'],
          ],
          note: 'Savings that earn exactly the allowance in a year, ignoring the starting rate for savings. Interest from all accounts is added together.',
        },
      },
      {
        h2: 'What a tax-free return is worth',
        body: ['Once interest is over your allowance, every extra pound is taxed at your top rate. To match a tax-free return, a taxable account has to pay more.'],
        table: {
          headers: ['Tax-free return', 'Taxable rate needed at 20%', 'At 40%', 'At 45%'],
          rows: [
            ['3.0%', '3.75%', '5.00%', '5.45%'],
            ['3.5%', '4.38%', '5.83%', '6.36%'],
            ['4.0%', '5.00%', '6.67%', '7.27%'],
          ],
          note: 'Applies only to savings whose interest is already above the allowances. Premium Bond returns are prizes, not interest, so what any one holder receives varies.',
        },
      },
      {
        h2: 'Who benefits most',
        list: [
          'Additional rate taxpayers, who have no Personal Savings Allowance, so every pound of ordinary interest is taxed at 45%.',
          'Higher rate taxpayers with more than a few thousand pounds already earning interest above the £500 allowance.',
          'Basic rate taxpayers only once their interest passes £1,000 a year; under that, a savings account paying more is simply better.',
        ],
        body: ['ISAs offer another route to tax-free interest, and interest in some National Savings and Investments products is also not taxed.'],
      },
      {
        h2: '£40,000 in a 4% account, by tax band',
        body: ['To see the effect in pounds, take £40,000 in an ordinary account paying 4%, £1,600 of interest a year, with no other savings income. The net figure is the tax-free return a Premium Bond holding would need to deliver to match it.'],
        table: {
          headers: ['Tax band', 'Personal Savings Allowance', 'Tax on £1,600 of interest', 'Interest kept', 'Net return'],
          rows: [
            ['Basic rate', '£1,000', '£120', '£1,480', '3.70%'],
            ['Higher rate', '£500', '£440', '£1,160', '2.90%'],
            ['Additional rate', '£0', '£720', '£880', '2.20%'],
          ],
          note: '2026/27 allowances and rates. Interest also counts towards total income, so a basic rate taxpayer near £50,270 could be pushed into the higher rate band by it.',
        },
      },
    ],
    related: ['do-i-pay-tax-on-savings-interest-uk', 'do-i-pay-tax-on-lottery-or-gambling-winnings-uk'],
  },
  {
    slug: 'do-i-pay-tax-on-lottery-or-gambling-winnings-uk',
    title: 'Do I Pay Tax on Lottery or Gambling Winnings in the UK? The Win, the Interest and Gifts | JoinCalc',
    h1: 'Do I Pay Tax on Lottery or Gambling Winnings?',
    description: 'No tax on the win itself: National Lottery wins are not taxed and betting gains are outside CGT. The interest it then earns is taxed: on £500,000 at 4% with a £30,000 salary, £3,800 a year.',
    keywords: 'do i pay tax on lottery winnings uk, tax on gambling winnings uk, are betting winnings taxable uk, tax on interest from lottery win, gifting lottery winnings inheritance tax, premium bond winnings tax',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/compound', label: 'Compound Interest Calculator', cta: 'See what a win could earn in savings' },
    intro: 'No. GOV.UK lists National Lottery wins among the income you do not pay Income Tax on, and betting, lottery or pools winnings are outside Capital Gains Tax. The tax arrives afterwards: interest the money earns in a bank account is taxable once it passes your allowances, and gifts made from it can count for Inheritance Tax if you die within 7 years.',
    sections: [
      {
        h2: 'What is and is not taxed',
        list: [
          'The win itself, whether a National Lottery prize, a bet or a pools win, is not taxed.',
          'Premium Bond prizes are also tax-free, and so is interest in ISAs.',
          'Interest from bank and building society accounts holding the money is taxable above the starting rate for savings and the Personal Savings Allowance.',
          'Shares or property bought with the money are taxed in the normal way when they produce income or are sold at a gain.',
          'Money given away can be a gift for Inheritance Tax purposes.',
        ],
      },
      {
        h2: 'Tax on the interest a win earns',
        body: [
          'Interest is added to your other income for the year. A basic rate taxpayer gets a £1,000 Personal Savings Allowance, a higher rate taxpayer £500 and an additional rate taxpayer nothing, and interest itself can push you into a higher band. The table assumes the whole win sits in an ordinary savings account paying 4%, an illustrative rate, alongside a £30,000 salary.',
          'People with little other income keep more. If your other taxable income is under £17,570, the starting rate for savings lets up to £5,000 of interest go untaxed, reduced £1 for every £1 of other income over the personal allowance, with the Personal Savings Allowance on top. A pensioner with £12,000 of pension income and a £100,000 win earning £4,000 of interest would pay no tax on it at all.',
        ],
        table: {
          headers: ['Win', 'Interest a year at 4%', 'Savings allowance', 'Tax on the interest', 'Interest kept'],
          rows: [
            ['£50,000', '£2,000', '£1,000', '£200', '£1,800'],
            ['£100,000', '£4,000', '£1,000', '£600', '£3,400'],
            ['£250,000', '£10,000', '£1,000', '£1,800', '£8,200'],
            ['£500,000', '£20,000', '£1,000', '£3,800', '£16,200'],
            ['£1,000,000', '£40,000', '£500', '£11,846', '£28,154'],
          ],
          note: '2026/27 rates for England, Wales and Northern Ireland. At £1,000,000 the interest takes total income to £70,000, so the allowance falls to £500 and £19,730 of interest is taxed at 40%.',
        },
      },
      {
        h2: 'Reporting the interest',
        body: [
          'Banks tell HMRC after 5 April how much interest they paid you. If the interest is £10,000 or less and you are employed or get a pension, HMRC sends a tax calculation, usually between June and the end of November, and collects the tax through your tax code. Interest over £10,000 means a Self Assessment return.',
          'Money held in ISAs and some National Savings and Investments products earns interest that is not taxed, which matters more the larger the sum.',
        ],
      },
      {
        h2: 'Sharing a win with family',
        body: [
          'Giving part of a win away is not taxed when the gift is made. But if you die within 7 years, gifts above your exemptions count against the £325,000 Inheritance Tax threshold, and gifts made 3 to 7 years before death are taxed on a sliding scale if the total in those 7 years is over the threshold. Each year you can give £3,000 under the annual exemption, any number of gifts up to £250 per person, and wedding gifts of up to £5,000 to a child.',
          'Gifts to a husband, wife or civil partner, or to a charity, are free of Inheritance Tax whatever the amount.',
        ],
      },
    ],
    related: ['do-i-pay-tax-on-savings-interest-uk', 'do-i-pay-tax-on-a-gift-of-money-from-parents-uk'],
  },
  {
    slug: 'is-pip-taxable-and-means-tested-uk',
    title: 'Is PIP Taxable or Means Tested? 2026/27 Rates and Every Combination | JoinCalc',
    h1: 'Is PIP Taxable or Means Tested?',
    description: 'Neither. PIP is tax-free and not affected by income or savings, and you can work while getting it. In 2026/27 it pays £30.30 to £194.60 a week, up to £10,119.20 a year.',
    keywords: 'is pip taxable, is pip means tested, pip rates 2026/27, pip daily living rate, pip mobility rate, can you work and get pip',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Work out your pay alongside PIP' },
    intro: 'No on both counts. Personal Independence Payment is tax-free, and the amount is not affected by your income or savings, so you can get it while working and with money in the bank. What decides it is how difficult you find everyday tasks and getting around because of a long-term condition, which sets the rate of each of its two parts.',
    sections: [
      {
        h2: 'The two parts and their rates',
        body: ['PIP has a daily living part, for help with things like preparing food, washing, dressing, managing medicines or money, and a mobility part, for planning and following a route or physically moving around. Each has a lower and a higher weekly rate in 2026/27, and you can get one part or both.'],
        table: {
          headers: ['Daily living', 'Mobility', 'A week', 'Every 4 weeks', 'A year'],
          rows: [
            ['None', 'Lower', '£30.30', '£121.20', '£1,575.60'],
            ['None', 'Higher', '£80.00', '£320.00', '£4,160.00'],
            ['Lower', 'None', '£76.70', '£306.80', '£3,988.40'],
            ['Lower', 'Lower', '£107.00', '£428.00', '£5,564.00'],
            ['Lower', 'Higher', '£156.70', '£626.80', '£8,148.40'],
            ['Higher', 'None', '£114.60', '£458.40', '£5,959.20'],
            ['Higher', 'Lower', '£144.90', '£579.60', '£7,534.80'],
            ['Higher', 'Higher', '£194.60', '£778.40', '£10,119.20'],
          ],
          note: 'PIP is usually paid every 4 weeks. The daily living rates are £76.70 and £114.60; the mobility rates are £30.30 and £80.',
        },
      },
      {
        h2: 'Why it is neither taxed nor means tested',
        body: [
          'GOV.UK lists Personal Independence Payment among the state benefits that are not subject to Income Tax, and states that the amount you get is not affected by your income or savings. PIP can be paid alongside every other benefit except Armed Forces Independence Payment, although Constant Attendance Allowance reduces the daily living part and War Pensioners\' Mobility Supplement replaces the mobility part.',
          'Because income and savings are ignored, a pay rise or a large savings balance does not reduce it. Changes in how your condition affects you do have to be reported straight away.',
        ],
      },
      {
        h2: 'Who can claim',
        list: [
          'You are 16 or over with a long-term physical or mental health condition or disability.',
          'You have difficulty with everyday tasks or getting around, and expect that to last at least 12 months from when it started.',
          'You are usually under State Pension age for a new claim; older people claim Attendance Allowance instead, unless they had PIP in the last 12 months.',
          'You live in England or Wales; in Scotland the equivalent is Adult Disability Payment.',
        ],
        body: ['A physical disability is not needed for the mobility part: difficulty getting around because of a cognitive or mental health condition can qualify.', 'A claim starts with a call to the PIP new claims line, followed by a form about how the condition affects you, online or by post. If more information is needed there is an assessment with a health professional, at a centre, at home, by phone or by video, which usually takes about an hour and is recorded unless you ask otherwise. You can bring someone with you, and a decision letter then sets out the rate, the first payment date and when the claim will be reviewed.'],
      },
      {
        h2: 'What PIP can lead to',
        body: [
          'The mobility part can bring a Blue Badge and a vehicle tax discount or exemption, and the higher mobility rate can give access to the Motability Scheme. Either part qualifies for a Disabled Persons Railcard, and councils may offer Council Tax and bus discounts. Someone who cares for you may be able to claim Carer\'s Allowance or Carer\'s Credit. First awards last between 9 months and 10 years, depending on whether your needs are likely to change.',
        ],
      },
    ],
    related: ['attendance-allowance-rates-uk', 'how-much-is-carers-allowance-uk'],
  },
  {
    slug: 'attendance-allowance-rates-uk',
    title: 'Attendance Allowance Rates 2026/27: £76.70 or £114.60 a Week, and What It Unlocks | JoinCalc',
    h1: 'How Much Is Attendance Allowance?',
    description: 'Attendance Allowance is £76.70 or £114.60 a week, tax-free and not means tested. It can also add £86.05 a week to Pension Credit, worth up to £8,463 a year combined for a single pensioner.',
    keywords: 'attendance allowance rates 2026, how much is attendance allowance, is attendance allowance means tested, attendance allowance pension credit, attendance allowance higher rate, attendance allowance taxable',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/pension-credit', label: 'Pension Credit Calculator', cta: 'Check whether Attendance Allowance brings Pension Credit' },
    intro: 'Attendance Allowance is £76.70 a week at the lower rate and £114.60 at the higher rate in 2026/27. It is for people over State Pension age whose disability or health condition means they need help with personal care or supervision, and it is not means tested: earnings and savings make no difference. It is also tax-free, and for many pensioners its biggest value is what it unlocks, including an extra £86.05 a week in Pension Credit.',
    sections: [
      {
        h2: 'The two rates',
        table: {
          headers: ['Rate', 'Level of help needed', 'A week', 'Every 4 weeks', 'A year'],
          rows: [
            ['Lower', 'Frequent help or constant supervision during the day, or supervision at night', '£76.70', '£306.80', '£3,988.40'],
            ['Higher', 'Help or supervision both day and night, or nearing the end of life', '£114.60', '£458.40', '£5,959.20'],
          ],
          note: 'It does not cover mobility needs, and you do not need a carer to claim. If you also get Constant Attendance Allowance, Attendance Allowance is reduced by that amount.',
        },
      },
      {
        h2: 'Who qualifies',
        list: [
          'You have reached State Pension age.',
          'You have a physical disability, including sensory disability such as blindness, a mental disability including learning difficulties, or a health condition.',
          'It is severe enough that you need help caring for yourself, or supervision for your own or someone else\'s safety.',
          'You have needed that help for at least 6 months, unless you are nearing the end of life, where claims are faster and paid at the higher rate.',
          'You do not already get Disability Living Allowance, Personal Independence Payment or a similar benefit, and you live in England or Wales; Scotland has Pension Age Disability Payment instead.',
        ],
      },
      {
        h2: 'The Pension Credit effect',
        body: [
          'Pension Credit tops up weekly income to £238 for a single person. Someone who gets Attendance Allowance could get an extra £86.05 a week added to that amount for severe disability, and Attendance Allowance itself does not count as income. For a single pensioner, the combined gain can be far larger than the allowance alone.',
          'Take someone whose only income is the full new State Pension of £241.30 a week. That is just over the £238 Pension Credit level, so on its own it brings no Pension Credit. With Attendance Allowance at the lower rate, the threshold rises to £324.05, giving £82.75 a week of Pension Credit on top of the £76.70 allowance. At the higher rate the combined gain is £197.35 a week, £10,262.20 a year.',
        ],
        table: {
          headers: ['Other weekly income', 'Pension Credit before', 'Pension Credit after', 'Gain a week with lower-rate Attendance Allowance', 'Gain a year'],
          rows: [
            ['£180.00', '£58.00', '£144.05', '£162.75', '£8,463.00'],
            ['£241.30 (full new State Pension)', '£0', '£82.75', '£159.45', '£8,291.40'],
            ['£280.00', '£0', '£44.05', '£120.75', '£6,279.00'],
            ['£324.05', '£0', '£0', '£76.70', '£3,988.40'],
          ],
          note: 'Guarantee Credit only, single person, assuming the £86.05 severe disability amount applies. GOV.UK says it could be paid; other conditions can apply, and savings and housing costs change the figures.',
        },
      },
      {
        h2: 'Other help it can bring',
        body: [
          'Getting Attendance Allowance can also mean more Housing Benefit or Council Tax Reduction, and a carer who looks after you for at least 35 hours a week may be able to claim Carer\'s Allowance. Your circumstances must be reported if the help you need changes, if you go into hospital or a care home, or if a doctor says you may have 12 months or less to live.',
          'You can apply online or by post, with your National Insurance number, details of your condition and your GP surgery. Because the allowance is not means tested, having savings, a private pension or a working partner is no reason not to claim, and it is not taxed.',
        ],
      },
    ],
    related: ['how-much-is-carers-allowance-uk', 'do-pensioners-pay-council-tax-uk'],
  },
  {
    slug: 'how-much-is-carers-allowance-uk',
    title: 'How Much Is Carer\'s Allowance? £86.45 a Week and the £204 Earnings Limit (2026/27) | JoinCalc',
    h1: 'How Much Is Carer\'s Allowance?',
    description: 'Carer\'s Allowance is £86.45 a week, £4,495.40 a year, for 35+ hours of care. Earn over £204 a week after tax and expenses and it stops entirely. It is taxable.',
    keywords: 'how much is carers allowance, carers allowance per week 2026, carers allowance earnings limit, is carers allowance taxable, carers allowance and state pension, carers allowance a month',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check your weekly pay after tax and NI' },
    intro: 'Carer\'s Allowance is £86.45 a week, £345.80 every 4 weeks or £4,495.40 over a year. You can get it if you care for someone for at least 35 hours a week and they get a qualifying disability benefit, and you do not have to be related to them or live with them. It is taxable if your total income is over the personal allowance, and it stops altogether if your earnings go over £204 a week.',
    sections: [
      {
        h2: 'Who can claim',
        list: [
          'You are 16 or over and care for someone at least 35 hours a week.',
          'They get a qualifying benefit, such as the daily living part of Personal Independence Payment, the middle or highest care rate of Disability Living Allowance, or Attendance Allowance.',
          'You are not in full-time education or studying 21 hours a week or more.',
          'Your earnings are £204 or less a week after tax, National Insurance and expenses.',
          'You normally live in England or Wales; in Scotland the equivalent is Carer Support Payment.',
        ],
        body: ['Only one person can claim for the same cared-for person, and caring for two people does not double it. A claim can be backdated up to 3 months.'],
      },
      {
        h2: 'The earnings limit is a cliff',
        body: [
          'The £204 test is all or nothing: earnings even £1 over the limit mean no Carer\'s Allowance, not a smaller amount. But earnings are measured after tax, National Insurance and allowable expenses, and the expenses include half of your pension contributions, work equipment, travel between workplaces your employer does not pay for, and paid care for the disabled person or your children of up to half your earnings.',
        ],
        table: {
          headers: ['Weekly earnings after tax and NI', 'Pension contributions', 'Earnings counted', 'Eligible', 'Carer\'s Allowance a year'],
          rows: [
            ['£180', '£0', '£180', 'Yes', '£4,495.40'],
            ['£204', '£0', '£204', 'Yes', '£4,495.40'],
            ['£214', '£0', '£214', 'No', '£0'],
            ['£214', '£20', '£204', 'Yes', '£4,495.40'],
          ],
          note: 'Half of the £20 pension contribution, £10, counts as an expense. Pension income, and money from someone you live with towards living costs, do not count as earnings.',
        },
      },
      {
        h2: 'Tax and the State Pension',
        body: [
          'Carer\'s Allowance counts as taxable income. Someone earning £204 a week, £10,608 a year, plus £4,495.40 of Carer\'s Allowance has total income of £15,103.40, so £2,533.40 is over the £12,570 personal allowance and £506.68 of tax is due at 20%. On £150 a week of earnings the total is £12,295.40, under the allowance, and no tax is due.',
          'You cannot get the full amount of both Carer\'s Allowance and the State Pension. If your State Pension is £86.45 a week or more, no Carer\'s Allowance is paid.',
        ],
      },
      {
        h2: 'What else comes with it',
        body: [
          'Each week of Carer\'s Allowance brings a Class 1 National Insurance credit, which protects the State Pension record and helps with some other benefits. On Universal Credit, the payment is deducted pound for pound, though a carer element may be added. The person being cared for may lose a severe disability premium or an extra amount in Pension Credit when someone claims Carer\'s Allowance for them, so it is worth checking first.',
          'Payments can be weekly in advance or every 4 weeks. Carers may also be able to get help from their local council, a Council Tax Reduction, Universal Credit on a low income, or Pension Credit if over working age, alongside or instead of Carer\'s Allowance.',
        ],
      },
    ],
    related: ['is-universal-credit-taxable-and-means-tested-uk', 'how-much-is-the-state-pension-uk'],
  },
  {
    slug: 'do-i-need-to-file-a-self-assessment-tax-return-uk',
    title: 'Do I Need to File a Self Assessment Tax Return? Who Must, and What Late Costs | JoinCalc',
    h1: 'Do I Need to File a Self Assessment Tax Return?',
    description: 'Yes if you earned over £1,000 self-employed, had over £2,500 of other untaxed income, owed CGT or the Child Benefit charge. Six months late costs at least £1,300, even with no tax due.',
    keywords: 'do i need to file a self assessment tax return, who needs to do a tax return uk, self assessment 1000 trading allowance, 2500 untaxed income tax return, register for self assessment 5 october, late tax return penalty',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/self-employed', label: 'Self-Employed Tax Calculator', cta: 'Estimate the tax a return would show' },
    intro: 'Tax on wages and pensions is usually taken automatically, so many people never need a tax return. You must file one if, in the tax year, you earned more than £1,000 as a sole trader, received more than £2,500 of other untaxed income, had Capital Gains Tax to pay, or owe the High Income Child Benefit Charge and do not pay it through your tax code. If you have never filed before, you must tell HMRC by 5 October after the tax year ends.',
    sections: [
      {
        h2: 'The situations that mean a return',
        list: [
          'Self-employed income over £1,000 before expenses, the trading allowance.',
          'More than £2,500 of other untaxed income, such as rent or tips. Rental income between £1,000 and £2,500 means calling the Income Tax helpline instead.',
          'A partner in a business partnership.',
          'Capital Gains Tax to pay on something you sold or gave away.',
          'The High Income Child Benefit Charge, unless you pay it through PAYE.',
          'An off-payroll worker repaying a student or postgraduate loan.',
          'HMRC has asked you to send one.',
        ],
        body: ['Untaxed savings interest, dividends and foreign income can also mean a return, depending on the amounts. Dividends over £10,000, for example, always need one, and taxable dividends under that can instead be reported to HMRC by 5 October so they are collected through your tax code. Non-UK residents with taxable UK income, and anyone claiming relief on community investments or some venture capital schemes, may also need to file.'],
      },
      {
        h2: 'The dates for 2025/26 income',
        body: [
          'For the tax year that ended on 5 April 2026, first-time filers had to register by 5 October 2026. Paper returns were due by 31 October 2026. Online returns and the tax owed are due by 11:59pm on 31 January 2027, and filing online by 30 December 2026 lets a bill be collected through your tax code instead. Register after 5 October and HMRC gives you 3 months from its letter to file, but the payment date stays 31 January.',
        ],
      },
      {
        h2: 'What a late return costs',
        body: ['Late filing penalties apply even when no tax is due. The daily penalty runs from 3 months late at £10 a day, up to £900. At 6 and 12 months a further 5% of the tax due or £300 is added each time, whichever is greater.'],
        table: {
          headers: ['Tax due on the return', 'Up to 3 months late', '6 months late, before the 6-month charge', 'Just over 6 months', 'Just over 12 months'],
          rows: [
            ['£0', '£100', '£1,000', '£1,300', '£1,600'],
            ['£400', '£100', '£1,000', '£1,300', '£1,600'],
            ['£2,000', '£100', '£1,000', '£1,300', '£1,600'],
            ['£10,000', '£100', '£1,000', '£1,500', '£2,000'],
          ],
          note: 'Filing penalties only, assuming the full 90 days of daily penalties. Paying late adds separate penalties of 5% of the unpaid tax at 30 days, 6 months and 12 months, plus interest. An appeal is possible with a reasonable excuse.',
        },
      },
      {
        h2: 'Reasons to file when you do not have to',
        body: [
          'A return can still be useful. It can prove self-employment, for example for Tax-Free Childcare or Maternity Allowance, let you pay voluntary National Insurance, or claim relief on maintenance payments. If you stop needing to file, tell HMRC as soon as possible: it needs time to review the request before the 31 January deadline, and you may get a penalty if you do not tell it early enough.',
          'Sole traders and landlords should also check Making Tax Digital for Income Tax: it applies where self-employment and property income before expenses may be over £20,000 for 2026/27, after thresholds of £50,000 and £30,000 in the two years before.',
        ],
      },
    ],
    related: ['self-assessment-payments-on-account-explained-uk', 'do-i-pay-tax-on-side-hustle-income-uk'],
  },
  {
    slug: 'how-much-tax-on-dividends-from-shares-uk',
    title: 'How Much Tax Do I Pay on Dividends From Shares? By Salary (2026/27) | JoinCalc',
    h1: 'How Much Tax Do I Pay on Dividends From Shares?',
    description: 'The first £500 is tax-free, then 10.75%, 35.75% or 39.35% by band. £5,000 of dividends costs £483.75 on a £45,000 salary and £1,608.75 on £60,000. ISA dividends are tax-free.',
    keywords: 'how much tax do i pay on dividends uk, dividend tax rates 2026/27, dividend allowance 500, tax on dividends from shares, do i need to tell hmrc about dividends, dividend tax calculator',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/dividend', label: 'Dividend Income Calculator', cta: 'Work out the tax on your own dividends' },
    intro: 'Dividends from shares outside an ISA are tax-free up to the £500 dividend allowance, and any that fall within an unused personal allowance are also tax-free. Above that, the rate in 2026/27 is 10.75% in the basic rate band, 35.75% in the higher rate band and 39.35% in the additional rate band. Dividends are added on top of your other income to decide which band they land in, so the same payout can be taxed at two rates.',
    sections: [
      {
        h2: 'How the bands are applied',
        body: [
          'Work out your other income first, then add dividends on top. The £500 allowance covers the first £500 of dividends but still uses up that much of the band it sits in. GOV.UK\'s own example: wages of £29,570 and £3,000 of dividends give total income of £32,570, all in the basic rate band. The wages are taxed at 20%, £500 of the dividends at nothing, and £2,500 at 10.75%, which is £268.75.',
          'At the top end, income over £125,140 is in the additional rate band, so a director or investor already earning £150,000 pays 39.35% on every dividend pound after the allowance: £10,000 of dividends costs £3,738.25. Between £100,000 and £125,140 the personal allowance is also being withdrawn, which makes dividends in that range more expensive than the headline rate suggests.',
          'Dividends from shares held in an ISA are not taxed at all and do not use the allowance.',
        ],
      },
      {
        h2: 'Tax on dividends at three salaries',
        body: ['Dividends received outside an ISA in 2026/27, on top of a salary, England, Wales and Northern Ireland, no savings interest.'],
        table: {
          headers: ['Dividends in the year', 'Salary £30,000', 'Salary £45,000', 'Salary £60,000'],
          rows: [
            ['£1,000', '£53.75', '£53.75', '£178.75'],
            ['£2,000', '£161.25', '£161.25', '£536.25'],
            ['£5,000', '£483.75', '£483.75', '£1,608.75'],
            ['£10,000', '£1,021.25', '£2,203.75', '£3,396.25'],
          ],
          note: 'At £45,000 only £5,270 of the basic rate band is left, so £10,000 of dividends crosses into the 35.75% rate. Income tax on the salary itself is not included.',
        },
      },
      {
        h2: 'When you need to tell HMRC',
        list: [
          'Dividends within the £500 allowance, or covered by an unused personal allowance, do not need reporting.',
          'Taxable dividends up to £10,000, if you do not file a return, must be reported after 5 April and before 5 October, by asking HMRC to change your tax code or by calling the helpline.',
          'Over £10,000 of dividends means a Self Assessment return. If you do not normally file one, register by 5 October after the tax year.',
          'If you already file Self Assessment, dividends go on the return whatever the amount.',
        ],
      },
      {
        h2: 'Ways the bill gets smaller',
        body: [
          'Moving shares into an ISA takes future dividends out of tax entirely. Spouses and civil partners do not usually pay Capital Gains Tax on shares given to each other, which lets a couple hold shares in the name of whoever has more of the £500 allowance and the 10.75% band left.',
          'A lower earner also benefits from any personal allowance left over. On a £10,000 salary, £2,570 of personal allowance is unused, so £6,000 of dividends is taxed only on £3,430: £500 at nothing and £2,930 at 10.75%, £314.98 in all. The same £6,000 on top of a £60,000 salary would cost £1,966.25, because every pound above the allowance is in the higher rate band.',
        ],
      },
    ],
    related: ['do-i-pay-tax-on-dividends-from-my-own-company', 'how-much-capital-gains-tax-on-shares-uk'],
  },
  {
    slug: 'how-much-tax-do-i-pay-on-a-company-car-uk',
    title: 'How Much Tax Do I Pay on a Company Car? Petrol, Hybrid and Electric (2026/27) | JoinCalc',
    h1: 'How Much Tax Do I Pay on a Company Car?',
    description: 'You pay income tax on 4% to 37% of the car\'s price in 2026/27, set by CO2 and electric range. On a £35,000 car that is £280 a year for an electric car at 20%, up to £5,180 for a petrol car at 40%.',
    keywords: 'how much tax do i pay on a company car, company car tax 2026/27, benefit in kind company car, company car tax petrol, plug in hybrid company car tax, company car tax calculator uk',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check which tax band your salary is in' },
    intro: 'If you or your family use a company car privately, including for commuting, you pay income tax on its value to you. That value is a percentage of what the car would cost to buy, from 4% for an electric car to 37% for a high-emission petrol car in 2026/27, and it is taxed at your normal rate. Your employer pays Class 1A National Insurance on the benefit; you do not pay National Insurance on it.',
    sections: [
      {
        h2: 'How the taxable value is set',
        body: [
          'HMRC sets an appropriate percentage for each car by its CO2 emissions and, for plug-in hybrids with 1 to 50g/km, by how far it can run on electric power alone. That percentage is applied to the car\'s price to give the yearly taxable benefit. The value is reduced if you only have the car part of the year, if it is unavailable for a time, or if you pay something towards its cost.',
          'Fuel your employer pays for private journeys is taxed separately on top of the car itself.',
        ],
      },
      {
        h2: 'Tax on a £35,000 company car',
        body: ['Appropriate percentages for 2026/27 from HMRC\'s tables, applied to a car costing £35,000.'],
        table: {
          headers: ['Car', 'Percentage', 'Taxable benefit', 'Tax at 20%', 'Tax at 40%', 'A month at 40%'],
          rows: [
            ['Electric, 0g/km', '4%', '£1,400', '£280', '£560', '£46.67'],
            ['Plug-in hybrid, 130+ miles electric range', '4%', '£1,400', '£280', '£560', '£46.67'],
            ['Plug-in hybrid, 40 to 69 miles', '10%', '£3,500', '£700', '£1,400', '£116.67'],
            ['Plug-in hybrid, under 30 miles', '16%', '£5,600', '£1,120', '£2,240', '£186.67'],
            ['Petrol, 100 to 104g/km', '26%', '£9,100', '£1,820', '£3,640', '£303.33'],
            ['Petrol, 120 to 124g/km', '30%', '£10,500', '£2,100', '£4,200', '£350.00'],
            ['Petrol, 150 to 154g/km', '36%', '£12,600', '£2,520', '£5,040', '£420.00'],
            ['Petrol, 170g/km or more', '37%', '£12,950', '£2,590', '£5,180', '£431.67'],
          ],
          note: 'WLTP figures, full-year use, no contribution from the employee and no free fuel. Diesel cars use separate fuel-type rules in HMRC\'s calculator.',
        },
      },
      {
        h2: 'What changed from last year',
        body: ['For 2026/27 HMRC raised the percentages for the lowest-emission cars by one point, while cars from 75g/km upwards stayed where they were. On the same £35,000 car the change adds £350 to the taxable benefit in the bands that moved, which is £70 more tax a year at 20% and £140 at 40%. For an electric car the benefit is still only £1,400 a year, so the rise is small in pounds even though it is a third more in percentage terms.'],
        table: {
          headers: ['Car', '2025/26', '2026/27', 'Extra tax at 20%', 'Extra tax at 40%'],
          rows: [
            ['Electric, 0g/km', '3%', '4%', '£70', '£140'],
            ['Plug-in hybrid, 40 to 69 miles', '9%', '10%', '£70', '£140'],
            ['Plug-in hybrid, under 30 miles', '15%', '16%', '£70', '£140'],
            ['51 to 54g/km', '16%', '17%', '£70', '£140'],
            ['70 to 74g/km', '20%', '21%', '£70', '£140'],
            ['75 to 79g/km', '21%', '21%', '£0', '£0'],
          ],
          note: 'Petrol and hybrid tables, WLTP, on a car costing £35,000.',
        },
      },
      {
        h2: 'A catch for new plug-in hybrids',
        body: [
          'Some plug-in hybrids registered from 1 January 2025 to 5 April 2028 are taxed as if they emit 1g/km. That applies when the registration certificate shows 51g/km or more, the car has at least 1 mile of electric range, and the certificate does not show Euro 6d-ISC-FCM or Euro 6e in its Euro status. Ask your employer for the electric range, since it decides the percentage.',
        ],
      },
      {
        h2: 'How the tax is collected and what to tell HMRC',
        body: [
          'HMRC normally collects company car tax through your tax code, so it comes off each payslip rather than as a bill. If you get a company car or hand one back, or your employer starts or stops paying for private fuel, you can update the details online and HMRC adjusts your code.',
          'At the same price, the gap between an electric car and a petrol one is large: on a £35,000 car a higher rate taxpayer pays £46.67 a month for the electric version and £350 for a 120g/km petrol car. Salary sacrifice arrangements follow their own rules, set out in the article on electric car salary sacrifice.',
        ],
      },
    ],
    related: ['is-salary-sacrifice-for-an-electric-car-worth-it-uk', 'how-much-car-can-i-afford'],
  },
  {
    slug: 'is-universal-credit-taxable-and-means-tested-uk',
    title: 'Is Universal Credit Taxable? How Earnings and Savings Reduce It (2026/27) | JoinCalc',
    h1: 'Is Universal Credit Taxable or Means Tested?',
    description: 'Universal Credit is tax-free but means tested: it falls 55p for every £1 earned, and by £4.35 for every £250 of savings over £6,000. Over £16,000 in savings, you cannot claim.',
    keywords: 'is universal credit taxable, is universal credit means tested, universal credit 55p taper, universal credit work allowance 2026, universal credit savings limit, universal credit standard allowance 2026',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Work out the wages side of the sum' },
    intro: 'Universal Credit is not taxable: GOV.UK lists it among the state benefits you do not pay Income Tax on. It is means tested, though. Your payment goes down by 55p for every £1 you earn, beyond a work allowance for some households, and savings over £6,000 cut it further. With more than £16,000 in money, savings and investments, you cannot claim at all.',
    sections: [
      {
        h2: 'What a household starts from',
        body: ['Each household gets one monthly standard allowance, with extra amounts added for children, disability, caring and housing costs where they apply.'],
        list: [
          'A single person under 25 gets £338.58 a month, and one aged 25 or over £424.90.',
          'A couple gets £528.34 between them if both are under 25, or £666.97 if either is 25 or over.',
          'Each child adds £303.94 a month, with £47.94 more for a first child born before 6 April 2017.',
          'Working parents can claim back up to 85% of registered childcare costs, up to £1,071.09 a month for one child and £1,836.16 for two or more.',
        ],
      },
      {
        h2: 'How earnings reduce it',
        body: [
          'There is no limit on hours. For every £1 you earn your payment goes down by 55p, so each extra £100 of earnings leaves you £45 better off. Households with children, or where someone has a health condition that affects their ability to work, get a work allowance first: £710 a month, or £427 if Universal Credit also helps with housing costs.',
          'Take a single parent aged 25 or over with one child, no housing costs in the claim and so the £710 work allowance. The maximum award is £424.90 plus £303.94, £728.84 a month.',
        ],
        table: {
          headers: ['Monthly earnings', 'Universal Credit', 'Earnings plus Universal Credit'],
          rows: [
            ['£0', '£728.84', '£728.84'],
            ['£500', '£728.84', '£1,228.84'],
            ['£1,000', '£569.34', '£1,569.34'],
            ['£1,500', '£294.34', '£1,794.34'],
            ['£2,000', '£19.34', '£2,019.34'],
          ],
          note: 'Uses GOV.UK\'s 55p in every £1 rule on the earnings figure shown. The award is recalculated each monthly assessment period.',
        },
      },
      {
        h2: 'How savings reduce it',
        body: ['Up to £6,000 in money, savings and investments has no effect. Between £6,000 and £16,000, the payment falls by £4.35 a month for every £250, with a further £4.35 for any part of £250 left over.'],
        table: {
          headers: ['Savings', 'Blocks of £250 over £6,000', 'Monthly reduction'],
          rows: [
            ['£6,000', '0', '£0'],
            ['£7,100', '5 (4 full and 1 part)', '£21.75'],
            ['£8,000', '8', '£34.80'],
            ['£10,000', '16', '£69.60'],
            ['£12,500', '26', '£113.10'],
            ['£16,000', '40', '£174.00'],
          ],
          note: 'Over £16,000 a household cannot claim. A couple\'s savings are counted together.',
        },
      },
      {
        h2: 'Other income and what else it brings',
        body: [
          'Some benefits come off Universal Credit pound for pound, including Carer\'s Allowance and Maternity Allowance, and pension income also reduces it. A couple must claim jointly, and the partner\'s income and savings count. Universal Credit does bring Class 3 National Insurance credits, which count towards the State Pension.',
          'Payments come monthly and are worked out for each monthly assessment period. Most employers report wages automatically, so the award adjusts on its own when pay changes; self-employed claimants normally report their own monthly earnings.',
        ],
      },
    ],
    related: ['how-much-can-i-earn-before-paying-national-insurance-uk', 'do-pensioners-pay-council-tax-uk'],
  },
  {
    slug: 'how-much-is-the-state-pension-uk',
    title: 'How Much Is the State Pension in 2026/27? Full Rate, Payments and Deferring | JoinCalc',
    h1: 'How Much Is the State Pension?',
    description: 'The full new State Pension is £241.30 a week in 2026/27: £965.20 every 4 weeks, £12,547.60 a year. The full basic State Pension is £184.90. Deferring a year adds £13.99 a week.',
    keywords: 'how much is the state pension, state pension 2026/27, full new state pension amount, state pension per month, basic state pension 2026, deferring state pension',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/pension-credit', label: 'Pension Credit Calculator', cta: 'Check whether Pension Credit would top up a lower State Pension' },
    intro: 'The full new State Pension is £241.30 a week in 2026/27, which is £12,547.60 over a year. It is paid every 4 weeks, so a full payment is £965.20. People who reached State Pension age before April 2016 are on the older basic State Pension, where the full rate is £184.90 a week. What you actually get depends on your National Insurance record, and it does not arrive automatically: you have to claim it.',
    sections: [
      {
        h2: 'Full rates in weeks, payments and years',
        table: {
          headers: ['Pension', 'Who gets it', 'A week', 'Every 4 weeks', 'A year'],
          rows: [
            ['New State Pension, full rate', 'Men born on or after 6 April 1951, women on or after 6 April 1953', '£241.30', '£965.20', '£12,547.60'],
            ['Basic State Pension, full rate', 'Those born before those dates', '£184.90', '£739.60', '£9,614.80'],
          ],
          note: '2026/27 rates. The new State Pension rises each year by the highest of earnings growth, prices (CPI) or 2.5%.',
        },
      },
      {
        h2: 'Why many people get a different amount',
        body: [
          'You need at least 10 qualifying years on your National Insurance record to get any new State Pension. Anyone whose record started after April 2016 needs 35 qualifying years for the full rate. A qualifying year can come from working and paying contributions, from National Insurance credits while unemployed, ill, a parent or a carer, or from voluntary contributions.',
          'People who were contracted out before 2016, paying less into the State Pension and more into a workplace or private pension, usually need more than 35 years for the full rate. Others get more than £241.30 because of a protected payment for Additional State Pension built up under the old rules. A State Pension forecast shows your own figure.',
        ],
      },
      {
        h2: 'What deferring adds',
        body: [
          'Claiming later increases the pension, as long as you defer for at least 9 weeks. Under the new State Pension each 9 weeks adds 1%, just under 5.8% a year, paid for life. Alternatively, up to 52 weeks can be taken as a one-off arrears payment with no interest.',
        ],
        table: {
          headers: ['Weeks deferred', 'Increase', 'Extra a week', 'Extra a year', 'Pension given up'],
          rows: [
            ['26', '2.9%', '£6.99', '£363.48', '£6,273.80'],
            ['52', '5.8%', '£13.99', '£727.48', '£12,547.60'],
            ['104', '11.6%', '£27.99', '£1,455.48', '£25,095.20'],
            ['156', '17.4%', '£41.98', '£2,182.96', '£37,642.80'],
          ],
          note: 'On the full new State Pension at 2026/27 rates. GOV.UK says it takes over 15 years to get back 52 weeks of deferred full pension, and about a year longer for each further 52 weeks.',
        },
      },
      {
        h2: 'Getting paid',
        body: [
          'The pension is paid every 4 weeks into your account, on a weekday set by the last two digits of your National Insurance number, from Monday for 00 to 19 through to Friday for 80 to 99. The first payment comes no later than 5 weeks after the date you choose. You can claim online with the invitation code from the letter sent before State Pension age, or by phone within 4 months of it.',
          'You can keep working after claiming, and once over State Pension age you stop paying National Insurance on earnings. Each qualifying year added after 6 April 2016 raises the pension towards the full rate, so a gap found in a forecast is worth looking at before you reach State Pension age.',
        ],
      },
    ],
    related: ['do-i-pay-tax-on-my-state-pension-uk', 'how-much-tax-on-a-pension-lump-sum-uk'],
  },
  {
    slug: 'how-much-tax-on-a-pension-lump-sum-uk',
    title: 'How Much Tax Will I Pay on My Pension Lump Sum? By Pot Size (2026/27) | JoinCalc',
    h1: 'How Much Tax Will I Pay on a Pension Lump Sum?',
    description: 'The first 25% is tax-free, up to £268,275. The rest is income in the year you take it. Cashing a £100,000 pot in one go costs £22,451 next to a full State Pension; over four years, £14,982.',
    keywords: 'how much tax will i pay on my pension lump sum, pension lump sum tax uk, 25 tax free lump sum, cashing in pension tax, taking whole pension tax, small pot lump sum',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check the tax on your total income for the year' },
    intro: 'Usually 25% of a pension pot can be taken tax-free, up to a maximum of £268,275 in total. The other 75% is added to your income for the tax year you take it and taxed at your normal rates, so a large withdrawal can push most of it into the 40% or 45% band. How much you lose therefore depends less on the pot than on how many tax years you spread it over.',
    sections: [
      {
        h2: 'How a lump sum is taxed',
        list: [
          'Up to 25% of any pension can be taken tax-free, and that tax-free part does not use up your personal allowance.',
          'Tax on the rest is taken off by the pension provider before you receive it.',
          'Pots worth up to £10,000 can usually be taken in one go as a small pot lump sum, 25% of it tax-free if the pension has not been accessed before.',
          'If all your private pensions are worth £30,000 or less, some schemes, usually defined benefit ones, let you take everything as one lump sum, again 25% tax-free if not already accessed.',
          'Pensions can usually be taken from 55 at the earliest, depending on the scheme\'s rules.',
        ],
      },
      {
        h2: 'Tax on cashing in a whole pot',
        body: ['Someone receiving the full new State Pension of £241.30 a week, £12,547.60 a year, takes a whole pot in one tax year, or spreads it evenly over four tax years with 25% tax-free each time.'],
        table: {
          headers: ['Pot', 'Tax-free 25%', 'Taxable 75%', 'Tax if taken in one year', 'Effective rate', 'Tax spread over four years', 'Difference'],
          rows: [
            ['£20,000', '£5,000', '£15,000', '£2,995.52', '15.0%', '£2,982.08', '£13.44'],
            ['£50,000', '£12,500', '£37,500', '£7,495.52', '15.0%', '£7,482.08', '£13.44'],
            ['£100,000', '£25,000', '£75,000', '£22,451.04', '22.5%', '£14,982.08', '£7,468.96'],
            ['£200,000', '£50,000', '£150,000', '£59,349.42', '29.7%', '£29,982.08', '£29,367.34'],
          ],
          note: '2026/27 rates for England, Wales and Northern Ireland, held level for the four-year column. Effective rate is the tax as a share of the whole pot.',
        },
      },
      {
        h2: 'Why bigger pots lose so much more',
        body: [
          'Up to about £50,000, the taxable three-quarters fits inside the basic rate band on top of a State Pension, so the tax works out at 15% of the pot whether it is taken at once or spread. Beyond that, the extra is taxed at 40%, and once total income passes £100,000 the personal allowance is withdrawn at £1 for every £2, then 45% applies above £125,140. On a £200,000 pot, spreading over four years halves the bill.',
        ],
      },
      {
        h2: 'Emergency tax and getting it back',
        body: [
          'GOV.UK warns that taking a large amount can mean paying tax at a higher rate, and that you could owe extra tax at the end of the tax year. The reverse also happens: if too much tax comes off a flexible withdrawal, HMRC\'s refund route is form P55, for a flexibly accessed pension overpayment, rather than the P50 used by people who stop working.',
          'Arrears of a pension paid in one go are treated differently: you can ask HMRC to recalculate the tax year by year using a written payment schedule from the provider.',
        ],
      },
    ],
    related: ['do-i-pay-tax-on-my-state-pension-uk', 'what-does-1000-in-your-pension-really-cost-uk'],
  },
  {
    slug: 'can-i-claim-tax-back-for-travelling-to-work-uk',
    title: 'Can I Claim Tax Back for Travelling to Work? Commuting, Temporary Workplaces and the 24-Month Rule | JoinCalc',
    h1: 'Can I Claim Tax Back for Travelling to Work?',
    description: 'Not for your normal commute. Trips to a temporary workplace qualify, at 55p a mile in 2026/27. Driving 60 miles twice a week to one for a year can be worth £607 at 20%.',
    keywords: 'can i claim tax rebate for travelling to work, temporary workplace tax relief, 24 month rule travel, ordinary commuting hmrc, mileage tax relief 55p, claim travel expenses employee',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check which tax rate your relief is worth' },
    intro: 'Not for the journey between home and your normal place of work: HMRC calls that ordinary commuting, and no tax relief is given for it, even if your employer asks you to come in at weekends. Journeys to a temporary workplace are different. You can claim relief on mileage in your own car, at the approved rate of 55p a mile for the first 10,000 miles in 2026/27, or on fares, parking and similar costs, less anything your employer pays you back.',
    sections: [
      {
        h2: 'Permanent and temporary workplaces',
        body: [
          'A permanent workplace is somewhere you attend regularly to do your job and that is not temporary. A temporary workplace is somewhere you go only for a task of limited duration or for a temporary purpose, even if you go there regularly. HMRC\'s examples include a weekly safety check at another site and a fortnightly meeting at a regional office: each visit is self-contained, so the travel qualifies.',
          'Making a stop on the way to work does not turn a commute into a business journey, and neither does an employer asking you to make calls during it. The journey has to be needed to do the job, not arranged for convenience.',
        ],
      },
      {
        h2: 'The 24-month rule',
        body: [
          'A secondment stops being temporary if you spend, or are expected to spend, 40% or more of your working time at that place over a period that lasts or is likely to last more than 24 months. In HMRC\'s examples, an 18-month posting to a branch office qualifies for full relief on home-to-workplace travel, while a posting known from the start to last 28 months does not, because the branch counts as a permanent workplace from day one.',
          'The test looks at what has happened and what is expected. The 24-month rule only applies where 40% or more of working time is spent at the site; other visits are judged on whether they are for a task of limited duration or a temporary purpose.',
        ],
      },
      {
        h2: 'What a temporary workplace claim is worth',
        body: ['A temporary workplace 30 miles from home, 60 miles a round trip, in your own car for 46 weeks of the year. Relief is on the approved mileage amount, less anything the employer pays.'],
        table: {
          headers: ['Days a week there', 'Business miles a year', 'Approved amount', 'Relief at 20%', 'Relief at 40%', 'Relief at 20% if employer pays 25p'],
          rows: [
            ['1', '2,760', '£1,518.00', '£303.60', '£607.20', '£165.60'],
            ['2', '5,520', '£3,036.00', '£607.20', '£1,214.40', '£331.20'],
            ['3', '8,280', '£4,554.00', '£910.80', '£1,821.60', '£496.80'],
            ['5', '13,800', '£6,450.00', '£1,290.00', '£2,580.00', '£600.00'],
          ],
          note: '2026/27 approved rates: 55p a mile for the first 10,000 business miles in a car and 25p after. Five days a week passes 10,000 miles, so 3,800 miles are at 25p.',
        },
      },
      {
        h2: 'Making the claim',
        body: [
          'The mileage rate covers fuel, electricity, vehicle tax, MOT and repairs, so those cannot be claimed on top. HMRC asks for a mileage log with the reason for each journey and the start and end postcodes. For public transport, hotels and meals on work trips, claims need receipts showing the date and the name of the hotel or restaurant.',
          'Claims can cover the current tax year and the 4 before it, through HMRC\'s online service, or on your Self Assessment return if you file one. If your employer already reimburses travel to your normal workplace, that payment is taxable pay.',
          'One exception helps commuters: under an employer travel plan, a works bus available to all employees for getting to and from work, or cycles and cycling safety equipment, can be provided without a tax charge.',
        ],
      },
    ],
    related: ['can-i-claim-tax-back-on-work-expenses-uk', 'how-much-car-can-i-afford'],
  },
  {
    slug: 'how-much-capital-gains-tax-on-shares-uk',
    title: 'How Much Capital Gains Tax Do You Pay on Shares in the UK? Pooling, Allowance and Rates | JoinCalc',
    h1: 'How Much Capital Gains Tax Do You Pay on Shares?',
    description: 'Gains on shares outside an ISA are taxed at 18% or 24% above a £3,000 allowance. An £8,000 gain costs £900 on a £30,000 salary and £1,200 on £60,000. Cost is the pooled average.',
    keywords: 'how much is capital gains tax on shares uk, capital gains tax shares 2026, share pooling average cost, selling shares tax uk, cgt on shares calculator, 30 day rule shares',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/capital-gains', label: 'Capital Gains Tax Calculator', cta: 'Work out the tax on your own gain' },
    intro: 'You pay Capital Gains Tax on the profit from selling shares that are not in an ISA, once your total gains for the tax year pass the £3,000 allowance. The rate is 24% for higher and additional rate taxpayers, and 18% for basic rate taxpayers on the part of the gain that fits in their unused basic rate band. The profit is worked out against the average cost of all the shares you hold in that company, not the price of the particular ones you think you sold.',
    sections: [
      {
        h2: 'What is taxed and what is not',
        body: [
          'Shares outside an ISA or PEP, units in unit trusts and certain bonds are covered. Shares held in an ISA, shares in an employer Share Incentive Plan, UK government gilts, Premium Bonds and Qualifying Corporate Bonds are not. Giving shares to a husband, wife, civil partner or charity does not usually trigger the tax; giving them to anyone else is treated as a sale at market value.',
          'Broker fees and the Stamp Duty Reserve Tax paid when buying come off the gain.',
        ],
      },
      {
        h2: 'How the cost is averaged',
        body: [
          'Shares of the same type in one company are pooled, and each sale takes the average cost. GOV.UK\'s example: 100 shares at 80p and 300 at £1.20 make a pool of 400 costing £440, an average of £1.10, so selling 150 uses a cost of £165. New shares bought in the same company within 30 days of a sale follow special matching rules instead.',
          'Take an investor who bought 1,000 shares at £10 and later another 1,000 at £14. The pool is 2,000 shares costing £24,000, an average of £12. Selling at £20 a share:',
        ],
        table: {
          headers: ['Shares sold', 'Proceeds', 'Pooled cost', 'Gain', 'Tax, £30,000 salary', 'Tax, £60,000 salary'],
          rows: [
            ['500', '£10,000', '£6,000', '£4,000', '£180', '£240'],
            ['1,000', '£20,000', '£12,000', '£8,000', '£900', '£1,200'],
            ['1,500', '£30,000', '£18,000', '£12,000', '£1,620', '£2,160'],
            ['2,000', '£40,000', '£24,000', '£16,000', '£2,340', '£3,120'],
          ],
          note: '2026/27 rates and £3,000 allowance, no other gains, no fees. At £30,000 every gain shown fits in the basic rate band, so 18% applies throughout.',
        },
      },
      {
        h2: 'Using the allowance well',
        body: [
          'The £3,000 allowance is per person per tax year. Selling a large holding in two parts either side of 5 April uses two allowances. A married couple or civil partners can move shares between them without Capital Gains Tax, so each can use their own allowance and, if one pays basic rate tax, their 18% band.',
          'Shares held inside an ISA are outside Capital Gains Tax altogether, whatever the gain.',
        ],
      },
      {
        h2: 'Reporting the gain',
        body: [
          'HMRC does not send a bill. Gains above the allowance are reported either on a Self Assessment return for the tax year after the sale, or through the real time Capital Gains Tax service, which can be used to report by 31 December in the tax year after the sale. Keep contract notes for every purchase and sale, since the pooled cost has to be rebuilt from them.',
          'Business Asset Disposal Relief can lower the rate on shares in a trading company you work for with at least 5% of the shares and votes, and the Enterprise Investment Scheme and Seed Enterprise Investment Scheme can delay or remove tax where a gain is reinvested in qualifying companies.',
        ],
      },
    ],
    related: ['how-much-capital-gains-tax-uk', 'do-i-pay-tax-on-crypto-uk'],
  },
  {
    slug: 'is-salary-sacrifice-for-an-electric-car-worth-it-uk',
    title: 'Is Salary Sacrifice for an Electric Car Worth It? Tax Saved by Salary (2026/27) | JoinCalc',
    h1: 'Is Salary Sacrifice for an Electric Car Worth It?',
    description: 'An electric car through salary sacrifice is taxed on just 4% of its list price in 2026/27. Giving up £500 a month for a £40,000 car really costs £387 at £40,000, £343 at £70,000.',
    keywords: 'salary sacrifice electric car, is salary sacrifice electric car worth it, electric car benefit in kind 2026, ev salary sacrifice calculator, company car tax electric 4%, salary sacrifice car higher rate',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'See your take-home pay with a lower salary' },
    intro: 'For most taxpayers it saves a fifth to a third of the cost, and more for those earning between £100,000 and £125,140. You give up part of your salary, so you pay no income tax or employee National Insurance on that slice. In return you are taxed on the car as a benefit, and for a fully electric car that benefit is only 4% of its list price in 2026/27. GOV.UK keeps this treatment for cars with CO2 emissions of 75g/km or less; for other cars, salary sacrifice loses most of its advantage.',
    sections: [
      {
        h2: 'Why electric cars are treated differently',
        body: [
          'Under a salary sacrifice arrangement, a non-cash benefit is normally taxed on the higher of the salary given up and its usual benefit-in-kind value. GOV.UK makes an exception for cars with CO2 emissions of no more than 75g/km: they are always taxed on the normal benefit-in-kind value, which is what keeps an electric car cheap.',
          'For 2026/27 the appropriate percentage for a zero-emission car is 4% of the list price. Plug-in hybrids with 1 to 50g/km start at 4% with an electric range of 130 miles or more and rise to 16% with a range under 30 miles. Petrol cars reach 37%.',
        ],
      },
      {
        h2: 'What a £500 a month car really costs',
        body: ['A £40,000 electric car, with £6,000 a year of salary given up. The benefit is 4% of £40,000, £1,600 a year, taxed at your top rate. Employees pay no National Insurance on the benefit; employers pay Class 1A.'],
        table: {
          headers: ['Salary before sacrifice', 'Income tax saved', 'NI saved', 'Tax on the £1,600 benefit', 'Real cost a year', 'A month', 'Saving'],
          rows: [
            ['£30,000', '£1,200', '£480', '£320', '£4,640', '£386.67', '22.7%'],
            ['£40,000', '£1,200', '£480', '£320', '£4,640', '£386.67', '22.7%'],
            ['£70,000', '£2,400', '£120', '£640', '£4,120', '£343.33', '31.3%'],
            ['£110,000', '£3,600', '£120', '£960', '£3,240', '£270.00', '46.0%'],
          ],
          note: '2026/27 rates for England, Wales and Northern Ireland, standard tax code. At £110,000 the sacrifice also restores personal allowance withdrawn above £100,000.',
        },
      },
      {
        h2: 'Where the saving comes from',
        list: [
          'Basic rate taxpayers save 20% income tax and 8% NI on the salary given up, then pay 20% on the small benefit value.',
          'Higher rate taxpayers save 40% income tax but only 2% NI, and pay 40% on the benefit.',
          'Between £100,000 and £125,140, every £2 of salary given up wins back £1 of personal allowance, so the effective saving is much larger.',
        ],
        body: ['The figures compare the deal with paying £500 a month from take-home pay. Whether the lease itself is good value, and what insurance, maintenance and charging it includes, is a separate question.'],
      },
      {
        h2: 'Limits on how far it can go',
        body: [
          'Salary sacrifice cannot take cash pay under the National Minimum Wage, and employers have to cap deductions to protect it. Arrangements are a change to the employment contract, so switching in and out at will can remove the tax and NI advantage, although GOV.UK allows changes for life events such as marriage, divorce or a partner\'s redundancy or pregnancy.',
        ],
      },
    ],
    related: ['how-much-car-can-i-afford', 'what-does-1000-in-your-pension-really-cost-uk'],
  },
  {
    slug: 'do-i-pay-tax-on-a-gift-of-money-from-parents-uk',
    title: 'Do I Pay Tax on a Gift of Money From My Parents? The 7-Year Rule Explained | JoinCalc',
    h1: 'Do I Pay Tax on a Gift of Money From My Parents?',
    description: 'Usually not. Inheritance Tax only arises if a parent dies within 7 years and gifts pass £325,000. Two parents can give £6,000 a year, £10,000 more for a wedding, with no tax at all.',
    keywords: 'do i have to pay tax on a gift of money from my parents uk, gift of money tax uk, 7 year rule inheritance tax, annual gift allowance 3000, taper relief gifts, wedding gift allowance',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/inheritance-tax', label: 'Inheritance Tax Calculator', cta: 'See how gifts affect an estate\'s tax' },
    intro: 'Usually not. There is no Inheritance Tax to pay when you receive a gift, and it only comes into it if the parent dies within 7 years. Even then, small and regular gifts are exempt, and tax on the gift itself is only due once the parent\'s gifts in those 7 years add up to more than the £325,000 threshold. What a large gift mostly does is use up some of the threshold that would otherwise protect the parent\'s estate.',
    sections: [
      {
        h2: 'Gifts that are exempt however soon the parent dies',
        list: [
          'Up to £3,000 a year in total from each parent, the annual exemption. Unused exemption can be carried forward one tax year.',
          'Any number of gifts of up to £250 per person a year, as long as no other allowance is used on the same person.',
          'Wedding or civil partnership gifts of up to £5,000 from each parent to a child, £2,500 to a grandchild and £1,000 to anyone else.',
          'Regular payments from income, such as paying a child\'s rent, if the parent can still meet their usual living costs.',
          'Birthday and Christmas presents paid out of regular income.',
        ],
        body: ['With two parents the allowances double. A couple who used nothing last year can give £12,000 this tax year under the annual exemption alone, and £6,000 a year after that.'],
      },
      {
        h2: 'Larger gifts and the 7-year rule',
        body: [
          'A gift outside the exemptions is free of Inheritance Tax if the parent lives another 7 years, unless it goes into a trust. If they die sooner, the gift is counted against the £325,000 threshold first, before the estate. Only the part of the gifts over the threshold is taxed on the gift itself, and the person who received it pays that tax once total gifts pass £325,000.',
          'Gifts made 3 to 7 years before death get taper relief, which lowers the rate from 40% in steps of 8 points. GOV.UK notes it only applies when gifts in the 7 years exceed £325,000.',
        ],
      },
      {
        h2: 'Tax on a £425,000 gift by years before death',
        body: ['One parent gives a child £425,000, with no other gifts and both years\' £3,000 annual exemptions unused, so £419,000 counts and £94,000 is over the threshold.'],
        table: {
          headers: ['Years between gift and death', 'Rate on the gift', 'Tax on the £94,000', 'Child keeps of the gift'],
          rows: [
            ['Under 3', '40%', '£37,600', '£387,400'],
            ['3 to 4', '32%', '£30,080', '£394,920'],
            ['4 to 5', '24%', '£22,560', '£402,440'],
            ['5 to 6', '16%', '£15,040', '£409,960'],
            ['6 to 7', '8%', '£7,520', '£417,480'],
            ['7 or more', '0%', '£0', '£425,000'],
          ],
          note: 'The whole £325,000 threshold is used by the gift, so the rest of the estate is taxed at 40% with no threshold left, unless other allowances apply.',
        },
      },
      {
        h2: 'Gifts that do not count as given away',
        body: [
          'A gift the parent keeps benefiting from, such as a home they carry on living in rent-free, is a gift with reservation and stays in the estate whatever the date. Selling something to a child for less than it is worth counts as a gift of the difference.',
          'The executor has to work out every gift made in the 7 years before death, so parents should keep a note of what they gave, to whom, its value and the date.',
        ],
      },
    ],
    related: ['how-much-inheritance-tax-on-a-house-uk', 'do-i-pay-tax-on-savings-interest-uk'],
  },
  {
    slug: 'do-pensioners-pay-council-tax-uk',
    title: 'Do Pensioners Pay Council Tax? Discounts and Reductions That Apply (2026/27) | JoinCalc',
    h1: 'Do Pensioners Pay Council Tax?',
    description: 'Yes, age alone does not cut the bill. Living alone takes 25% off: £598 on the £2,392 average Band D in England for 2026/27. Council Tax Reduction can cut it by up to 100%.',
    keywords: 'do pensioners pay council tax, council tax discount for pensioners, council tax single person discount, council tax reduction pension credit, council tax over 65, disabled band reduction',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/pension-credit', label: 'Pension Credit Calculator', cta: 'Check whether Pension Credit could open the door to Council Tax Reduction' },
    intro: 'Yes. Reaching State Pension age does not by itself reduce Council Tax: anyone 18 or over who lives in a home usually has to pay. What changes the bill for many older people is who they live with and how much income they have. Living alone brings a 25% discount, and Council Tax Reduction, which councils run for people on low incomes, can cut the bill by up to 100%.',
    sections: [
      {
        h2: 'What a typical bill looks like',
        body: [
          'GOV.UK statistics put the average Band D Council Tax set by councils in England for 2026/27 at £2,392, up £111 or 4.9% on the year before. Band D is the benchmark for a home with at least two adults; other bands are set as a proportion of it, and your own council and band decide the real figure. Bills are usually split into 10 monthly payments, and a council can spread them over 12 if you are having trouble paying.',
        ],
        table: {
          headers: ['Household on an average Band D bill', 'Discount', 'Bill for the year', 'Saving', '10 instalments', '12 instalments'],
          rows: [
            ['Two or more adults counted', 'None', '£2,392.00', '£0', '£239.20', '£199.33'],
            ['One adult living alone', '25%', '£1,794.00', '£598.00', '£179.40', '£149.50'],
            ['Everyone in the home disregarded', '50%', '£1,196.00', '£1,196.00', '£119.60', '£99.67'],
            ['Severely mentally impaired, living alone', '100%', '£0', '£2,392.00', '£0', '£0'],
          ],
          note: 'England average for 2026/27. Discounts have to be applied for, even where they clearly apply.',
        },
      },
      {
        h2: 'The single person discount',
        body: [
          'A full bill assumes two adults. If you pay Council Tax and live on your own, or everyone else in the home is disregarded, you get 25% off. People who are disregarded include full-time students, live-in carers looking after someone who is not their partner or young child, and people who are severely mentally impaired. A pensioner whose partner has died and who now lives alone is one example, and the discount has to be applied for.',
        ],
      },
      {
        h2: 'Council Tax Reduction on a low income',
        body: [
          'Each council runs its own Council Tax Reduction scheme, which can reduce a bill by up to 100%. What you get depends on where you live and on household income, including savings, pensions and a partner\'s income, and on who else lives with you. Homeowners and tenants can both apply.',
          'Pension Credit is a common route in: GOV.UK lists Council Tax Reduction among the extra help people who get Pension Credit can be eligible for, and Council Tax Reduction does not count as income when Pension Credit is worked out.',
        ],
      },
      {
        h2: 'Disability and dementia',
        body: [
          'Under the Disabled Band Reduction Scheme, a home that is larger because of a disabled resident, for example with an extra bathroom or room for a wheelchair, is charged at the next band down: a Band D home pays the Band C rate. A Band A home gets 17% off instead.',
          'Someone certified as severely mentally impaired by a medical professional such as a GP, and who meets benefit conditions set by the council, is disregarded. Living alone, or only with others who are severely mentally impaired or full-time students, they pay no Council Tax at all. If you live with someone who is severely mentally impaired and pay the bill yourself, you get 25% off.',
        ],
      },
    ],
    related: ['do-i-pay-tax-on-my-state-pension-uk', 'do-i-pay-tax-on-savings-interest-uk'],
  },
  {
    slug: 'how-much-tax-is-on-a-litre-of-petrol-uk',
    title: 'How Much Tax Is on a Litre of Petrol in the UK? Fuel Duty and VAT (2026/27) | JoinCalc',
    h1: 'How Much Tax Is on a Litre of Petrol in the UK?',
    description: 'Fuel duty of 52.95p plus 20% VAT on top. At 140p a litre that is 76.28p of tax, 54.5%. Duty is due to rise to 55.95p in January 2027 and 57.95p in March.',
    keywords: 'how much tax on a litre of petrol uk, fuel duty rate 2026, how much of petrol price is tax, fuel duty january 2027, vat on petrol uk, diesel fuel duty',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/vat', label: 'VAT Calculator', cta: 'Split VAT out of any price' },
    intro: 'Two taxes are built into the pump price: fuel duty, a fixed 52.95p a litre on petrol and diesel until 31 December 2026, and VAT at 20%, which is charged on the price including the duty. At a pump price of 140p, 76.28p of each litre is tax. Because duty is a fixed amount, the tax share is higher when fuel is cheap.',
    sections: [
      {
        h2: 'Tax in a litre at different pump prices',
        body: ['VAT is one sixth of a VAT-inclusive price. The rest of the tax is the fixed duty. Unleaded petrol and diesel pay the same duty rate.'],
        table: {
          headers: ['Pump price a litre', 'VAT', 'Fuel duty', 'Total tax', 'Left for fuel and retail', 'Tax share'],
          rows: [
            ['130p', '21.67p', '52.95p', '74.62p', '55.38p', '57.4%'],
            ['140p', '23.33p', '52.95p', '76.28p', '63.72p', '54.5%'],
            ['150p', '25.00p', '52.95p', '77.95p', '72.05p', '52.0%'],
            ['160p', '26.67p', '52.95p', '79.62p', '80.38p', '49.8%'],
          ],
          note: 'Duty rate in force to 31 December 2026. HMRC\'s VAT notice on fuel says VAT is due on the total value including the excise duty.',
        },
      },
      {
        h2: 'Why VAT is charged on the duty',
        body: [
          'Duty is paid by producers and importers and passed on in the price, so by the time fuel reaches the forecourt it is part of the value being sold. VAT at 20% then applies to that whole value. Every 1p of duty therefore adds 1.2p at the pump, assuming retailers pass it through.',
          'At today\'s 52.95p duty, the VAT charged on the duty alone is 10.59p a litre, so the duty costs drivers 63.54p a litre once VAT is added. Only the remainder of the VAT, which depends on the price of the fuel itself and the retailer\'s margin, moves with oil prices.',
        ],
      },
      {
        h2: 'What the planned rises would add',
        body: [
          'The 5p cut made in March 2022 has been extended to 31 December 2026. Under the legislation, duty then rises to 55.95p on 1 January 2027 and back to the pre-2022 57.95p on 1 March 2027, though the government has said it will confirm final rates at Budget 2026. Holding everything else at a 140p starting price:',
        ],
        table: {
          headers: ['Duty rate', 'From', 'Pump price', 'Rise a litre', '55-litre fill', 'Extra a fill'],
          rows: [
            ['52.95p', 'Now to 31 December 2026', '140.00p', '0p', '£77.00', '£0'],
            ['55.95p', '1 January 2027', '143.60p', '3.60p', '£78.98', '£1.98'],
            ['57.95p', '1 March 2027', '146.00p', '6.00p', '£80.30', '£3.30'],
          ],
          note: 'Assumes the pre-tax price of fuel does not change and the duty rise is passed on in full with VAT.',
        },
      },
      {
        h2: 'A year of fuel',
        body: ['Annual tax depends on how many litres you buy rather than the price, because most of it is the fixed duty. At 140p now, and at 146p if duty reaches 57.95p with the pre-tax price unchanged:'],
        table: {
          headers: ['Litres a year', 'Cost at 140p', 'Tax at 140p', 'Cost at 146p', 'Tax at 146p', 'Extra tax'],
          rows: [
            ['500', '£700.00', '£381.42', '£730.00', '£411.42', '£30.00'],
            ['1,000', '£1,400.00', '£762.83', '£1,460.00', '£822.83', '£60.00'],
            ['1,500', '£2,100.00', '£1,144.25', '£2,190.00', '£1,234.25', '£90.00'],
          ],
          note: 'Same litres in both columns. Most of the extra is duty, the rest the VAT charged on it.',
        },
      },
      {
        h2: 'Other fuels',
        body: [
          'Duty is set per litre for most liquid fuels and per kilogram for road fuel gases. LPG for road vehicles is £0.2888 a kilogram until the end of 2026. Red diesel used in excepted machines such as tractors pays a much lower rebated rate, cut further to £0.0648 a litre from 15 June 2026, and gets the 5% reduced rate of VAT where it qualifies. Electricity and gas for the home pay no fuel duty.',
        ],
      },
    ],
    related: ['uk-vat-rates-explained', 'how-much-car-can-i-afford'],
  },
  {
    slug: 'can-i-pay-into-someone-elses-pension-uk',
    title: 'Can I Pay Into Someone Else\'s Pension? A Partner, Child or Grandchild (2026/27) | JoinCalc',
    h1: 'Can I Pay Into Someone Else\'s Pension?',
    description: 'Yes. With a relief at source pension, 20% tax relief is added as if they paid it. Someone with no earnings can receive £2,880 a year, which becomes £3,600 in the pot.',
    keywords: 'can i pay into someone elses pension, pay into my wifes pension, pension for non working spouse, 2880 pension 3600, pension for a child uk, third party pension contribution tax relief',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/compound', label: 'Compound Interest Calculator', cta: 'See how yearly contributions could grow' },
    intro: 'Yes, you can pay into another person\'s private pension, such as a partner\'s, a child\'s or a grandchild\'s. If the pension uses relief at source, which all personal and stakeholder pensions do, the provider claims 20% tax relief and adds it as though the owner had paid it themselves. The limits that apply are the owner\'s, not yours: up to £2,880 a year if they have no earnings, or up to their earnings if they work.',
    sections: [
      {
        h2: 'How the 20% top-up works',
        body: [
          'With relief at source, the amount paid in is treated as a contribution after basic rate tax. The provider claims 20% from the government and adds it, so every £80 paid becomes £100 in the pension. GOV.UK says this applies automatically when someone else, for example a partner, pays in.',
          'The relief belongs to the pension owner and is based on their position. Someone who pays no Income Tax still gets 20% added, on contributions up to 80% of their earnings in the tax year, or £2,880 if they have no earnings.',
        ],
      },
      {
        h2: 'How much can go in each year',
        body: ['Limits depend on the earnings of the person whose pension it is, with an overall annual allowance of £60,000 across all their pensions.'],
        table: {
          headers: ['Pension owner', 'Most you can pay in a year', 'Tax relief added', 'Total in the pension'],
          rows: [
            ['No earnings, such as a partner at home or a child', '£2,880', '£720', '£3,600'],
            ['Partner earning £10,000, under the personal allowance', '£8,000', '£2,000', '£10,000'],
            ['Partner earning £30,000', '£24,000', '£6,000', '£30,000'],
          ],
          note: 'Relief at source pensions, 2026/27. Any contributions the owner or an employer makes count towards the same limits.',
        },
      },
      {
        h2: 'Paying for a child over many years',
        body: [
          'A child has no earnings, so the £2,880 limit applies each year. Personal pension providers ask for employment status when an account is opened, and under-16 is one of the categories GOV.UK lists. Kept up every year, before any investment growth:',
        ],
        table: {
          headers: ['Years of payments', 'Paid in', 'Tax relief added', 'In the pension'],
          rows: [
            ['5', '£14,400', '£3,600', '£18,000'],
            ['10', '£28,800', '£7,200', '£36,000'],
            ['18', '£51,840', '£12,960', '£64,800'],
          ],
          note: 'The money stays in the pension until the scheme\'s rules allow it to be taken, decades later.',
        },
      },
      {
        h2: 'Workplace pensions and higher rate relief',
        body: [
          'Workplace pensions that take contributions from pay before tax do not use relief at source, so a payment made by someone else into one of those is handled differently, and GOV.UK points to a separate claim process. Check which method the scheme uses before paying.',
          'Extra relief above 20% is claimed by a pension owner who pays 40% or 45% tax, through Self Assessment, on contributions up to the income they paid those rates on. Paying into the pension of a partner who pays no tax still earns the 20%.',
        ],
      },
      {
        h2: 'What does not change',
        body: [
          'The pension belongs to the owner, and withdrawals are taxed as their income. 25% can usually be taken tax-free, up to £268,275 in total. If contributions from everyone go over the owner\'s annual allowance, the owner or the provider pays a tax charge, and the owner reports it on a Self Assessment return.',
        ],
      },
    ],
    related: ['what-does-1000-in-your-pension-really-cost-uk', 'is-a-lifetime-isa-worth-it-uk'],
  },
  {
    slug: 'how-long-does-a-tax-refund-take-uk',
    title: 'How Long Does a Tax Refund Take From HMRC? P800, P50 and Payslip Refunds | JoinCalc',
    h1: 'How Long Does a Tax Refund Take in the UK?',
    description: 'Up to 5 working days for a P800 refund claimed online, 6 weeks for a cheque you ask for, 14 days for an automatic cheque. Leaving a £30,000 job after six months can mean £1,257 back.',
    keywords: 'how long does a tax refund take uk, hmrc tax refund how long, p800 refund how long, p50 tax refund, tax refund after leaving job, when are p800 letters sent',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check what tax your pay should have had' },
    intro: 'If HMRC has sent a tax calculation letter, known as a P800, saying you are owed money, a refund claimed online arrives within 5 working days. A cheque you request takes up to 6 weeks, and where the letter says a cheque is coming automatically it arrives within 14 days of the letter\'s date. The wait before that is usually the longer part: P800 letters go out between June and the end of November after the tax year ends on 5 April.',
    sections: [
      {
        h2: 'Timings for each route',
        table: {
          headers: ['Situation', 'What you do', 'How long GOV.UK says it takes'],
          rows: [
            ['P800 says you can claim online', 'Claim by bank transfer online, in your personal tax account or in the HMRC app', 'Within 5 working days'],
            ['P800 says you can claim online, but you want a cheque', 'Request a cheque online', 'Within 6 weeks'],
            ['P800 says a cheque will be sent', 'Nothing', 'Within 14 days of the letter\'s date'],
            ['Stopped working during the tax year', 'Claim on form P50, online or by post', 'A reply may take 14 days'],
            ['Overpaid through Self Assessment', 'Nothing separate', 'Your bill is adjusted; no P800 is sent'],
          ],
          note: 'P800 letters are only sent to people who are employed or get a pension. For other queries HMRC publishes current reply times in its weekly-updated checker.',
        },
      },
      {
        h2: 'Why the letters arrive months after April',
        body: [
          'HMRC compares the tax taken through PAYE with what was due for the whole tax year, then writes between June and the end of November. Common reasons for a refund are being on the wrong tax code, being paid by an old and a new employer in the same month, starting a workplace pension, or receiving Employment and Support Allowance or Jobseeker\'s Allowance.',
          'Owed tax works the other way. If it is under £3,000 and you have enough PAYE income, HMRC usually collects it by changing your tax code, spread over 12 months from the next April, unless you choose to pay it sooner.',
        ],
      },
      {
        h2: 'Leaving work part-way through the year',
        body: [
          'GOV.UK lets you claim back Income Tax straight away after you stop working, rather than waiting for the end of the tax year. If you have been out of work for 4 weeks or more and are not claiming taxable benefits, retired with no pension from that employer, returned to full-time study, or do not expect to work again, you can claim the difference now on form P50 instead of waiting for April.',
          'The amounts can be large. The table assumes tax code 1257L applied evenly through the year and no other income after leaving.',
        ],
        table: {
          headers: ['Salary', 'Left after', 'Pay received', 'Tax taken', 'Tax due on that pay', 'Refund'],
          rows: [
            ['£30,000', '3 months', '£7,500', '£871.50', '£0', '£871.50'],
            ['£30,000', '6 months', '£15,000', '£1,743.00', '£486.00', '£1,257.00'],
            ['£30,000', '9 months', '£22,500', '£2,614.50', '£1,986.00', '£628.50'],
            ['£45,000', '3 months', '£11,250', '£1,621.50', '£0', '£1,621.50'],
            ['£45,000', '6 months', '£22,500', '£3,243.00', '£1,986.00', '£1,257.00'],
            ['£45,000', '9 months', '£33,750', '£4,864.50', '£4,236.00', '£628.50'],
          ],
          note: '2026/27 income tax rates for England, Wales and Northern Ireland. Income tax only.',
        },
      },
      {
        h2: 'When P50 is the wrong form',
        list: [
          'Starting a new job within 4 weeks: the new employer repays any overpayment through your salary.',
          'Getting a pension from your old employer: the pension provider makes the repayment, or HMRC does after 5 April.',
          'Still registered with an employment agency: the agency has to send HMRC your final pay first.',
          'Tax taken from a flexible pension withdrawal or a small pension lump sum: these have their own forms, P55, P53 or P53Z.',
        ],
        body: ['You need your final pay before claiming, and parts 2 and 3 of your P45, or a reason why you do not have them.'],
      },
    ],
    related: ['why-is-my-tax-code-br-0t-or-lower-than-1257l', 'can-i-claim-tax-back-on-work-expenses-uk'],
  },
  {
    slug: 'is-a-lifetime-isa-worth-it-uk',
    title: 'Is a Lifetime ISA Worth It? The 25% Bonus, the 25% Charge and Who Gains (2026/27) | JoinCalc',
    h1: 'Is a Lifetime ISA Worth It?',
    description: 'For a first home under £450,000 or money left until 60, yes: £4,000 a year gets a £1,000 bonus. Taken out early, the 25% charge leaves £3,750 of every £4,000 you paid in.',
    keywords: 'is a lifetime isa worth it, lifetime isa bonus, lifetime isa withdrawal charge, lifetime isa 450000, lifetime isa first home, lifetime isa age limit',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/compound', label: 'Compound Interest Calculator', cta: 'See how savings and the bonus could grow' },
    intro: 'A Lifetime ISA is worth it if you will use the money for a first home costing £450,000 or less, or leave it until you are 60. The government adds 25% to what you pay in, up to £1,000 a year on £4,000. Take money out for anything else and a 25% charge applies to the whole withdrawal, which takes back the bonus and a slice of your own savings too.',
    sections: [
      {
        h2: 'The rules that decide whether it pays',
        list: [
          'You must be 18 or over and under 40 to open one, and you can pay in until you are 50.',
          'Up to £4,000 a year goes in, and counts towards the £20,000 overall ISA limit for 2026/27.',
          'The 25% bonus is paid on what you put in, so £4,000 earns £1,000.',
          'Withdrawals are free of charge for a first home, at 60 or over, or if you are terminally ill with less than 12 months to live.',
          'For a home, the purchase has to be at least 12 months after your first payment, with a mortgage and through a conveyancer or solicitor.',
        ],
      },
      {
        h2: 'Why a 25% charge costs more than the bonus',
        body: ['The bonus is 25% of what you paid in, but the charge is 25% of the larger pot that includes the bonus. That gap is the cost of changing your mind.'],
        table: {
          headers: ['What happens to £4,000 paid in', 'Pot with bonus', 'Charge', 'You get back', 'Against what you paid'],
          rows: [
            ['Used for a first home of £450,000 or less', '£5,000', '£0', '£5,000', '+£1,000'],
            ['Taken out at 60 or over', '£5,000', '£0', '£5,000', '+£1,000'],
            ['Used for a home costing over £450,000', '£5,000', '20%, £1,000', '£4,000', '£0'],
            ['Taken out early for anything else', '£5,000', '25%, £1,250', '£3,750', '−£250'],
          ],
          note: 'Ignores interest or investment growth, which the charge also applies to. GOV.UK sets a 20% charge for homes over £450,000.',
        },
      },
      {
        h2: 'How much bonus depends on when you start',
        body: ['Because payments stop at 50, the age you open the account caps the bonus. Assuming the full £4,000 every tax year from the opening age up to 49, and no growth:'],
        table: {
          headers: ['Age at opening', 'Years of payments', 'You pay in', 'Bonus', 'Pot before growth'],
          rows: [
            ['18', '32', '£128,000', '£32,000', '£160,000'],
            ['25', '25', '£100,000', '£25,000', '£125,000'],
            ['30', '20', '£80,000', '£20,000', '£100,000'],
            ['35', '15', '£60,000', '£15,000', '£75,000'],
            ['39', '11', '£44,000', '£11,000', '£55,000'],
          ],
          note: 'Exact years depend on birthdays and tax years. The account stays open after 50 and keeps earning interest or returns.',
        },
      },
      {
        h2: 'Buying with someone else, and other accounts',
        body: [
          'Two first-time buyers purchasing together can each use their own Lifetime ISA and bonus, provided both meet the conditions. Someone who also holds a Help to Buy ISA can use the bonus from only one of them on the purchase. Money can move from a Help to Buy ISA into a Lifetime ISA, but moving it the other way counts as a withdrawal and is charged at 25%.',
          'The account cannot be used with a private mortgage from a relative or a spouse or civil partner. Cash, stocks and shares, or a mix can be held inside it.',
        ],
      },
      {
        h2: 'When it is probably not the right home for money',
        body: [
          'Savings you might need before 60 that are not for a first home sit uneasily in a Lifetime ISA, because the charge turns a 25% gain into a 6.25% loss on the original money. The same applies to anyone likely to buy above £450,000, where the 20% charge cancels the bonus. In both cases the rest of the £20,000 ISA allowance can go into other types of ISA instead.',
        ],
      },
    ],
    related: ['do-i-pay-tax-on-savings-interest-uk', 'how-compound-interest-works'],
  },
  {
    slug: 'how-much-can-i-earn-before-paying-national-insurance-uk',
    title: 'How Much Can I Earn Before Paying National Insurance? £242 a Week, £1,048 a Month (2026/27) | JoinCalc',
    h1: 'How Much Can I Earn Before Paying National Insurance?',
    description: 'Employees pay nothing up to £242 a week or £1,048 a month from one job, checked each payday. From £129 a week the year still counts for the State Pension. £300 a week costs £4.64.',
    keywords: 'how much can i earn before paying national insurance, national insurance threshold weekly 2026, ni threshold monthly 1048, lower earnings limit 129, two jobs national insurance, national insurance part time',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/national-insurance', label: 'National Insurance Calculator', cta: 'Work out the NI on your own pay' },
    intro: 'As an employee you pay no National Insurance on earnings up to £242 a week, or £1,048 a month, from one job in 2026/27. Above that you pay 8% up to £967 a week and 2% beyond. The test is applied to each pay period and each job separately, not to your income for the year, which is why part-time workers, people with two jobs and anyone with an uneven month can see results that an annual figure would not predict.',
    sections: [
      {
        h2: 'The three weekly limits',
        list: [
          'Under £129 a week (£559 a month), you pay nothing and the week does not count towards your National Insurance record.',
          'From £129 to £242 a week (£559 to £1,048 a month), you pay nothing, but contributions are treated as paid, so the time still counts for the State Pension and some benefits.',
          'Over £242 a week (£1,048 a month), you pay 8% on the part between £242 and £967, and 2% on anything over £967.',
        ],
        body: ['Self-employed people work on yearly profit instead: Class 4 at 6% above £12,570, and nothing at all under £7,105, where voluntary Class 2 at £3.65 a week can fill the gap in the record.'],
      },
      {
        h2: 'What you pay at different weekly earnings',
        body: ['Category A, the letter most employees have, for one job paid weekly.'],
        table: {
          headers: ['Weekly pay', 'NI a week', 'A year at the same pay', 'Counts for State Pension'],
          rows: [
            ['£100', '£0', '£0', 'No'],
            ['£200', '£0', '£0', 'Yes'],
            ['£242', '£0', '£0', 'Yes'],
            ['£300', '£4.64', '£241.28', 'Yes'],
            ['£500', '£20.64', '£1,073.28', 'Yes'],
            ['£1,000', '£58.66', '£3,050.32', 'Yes'],
          ],
          note: 'The £1,000 row matches GOV.UK\'s own example. Category letters B, D, E, I, J, L and Z pay reduced rates.',
        },
      },
      {
        h2: 'The same thing paid monthly',
        body: ['Monthly pay is tested against the monthly limits. A month that is higher than usual, because of a bonus or overtime, pays more NI that month, and the lower rate above £4,189 a month applies only to the part over it.'],
        table: {
          headers: ['Monthly pay', 'NI that month', 'A year at the same pay'],
          rows: [
            ['£500', '£0', '£0'],
            ['£1,000', '£0', '£0'],
            ['£1,500', '£36.16', '£433.92'],
            ['£3,000', '£156.16', '£1,873.92'],
            ['£5,000', '£267.50', '£3,210.00'],
          ],
        },
      },
      {
        h2: 'Two jobs, two separate tests',
        body: [
          'GOV.UK sets the thresholds per job, so two jobs each paying under £242 a week mean no NI at all, even though the same total from one employer would be charged.',
          'Someone already paying NI in one job can sometimes defer it on another, which shows on the payslip as category letter J, or Z for under-21s.',
        ],
      },
      {
        h2: 'When the record matters more than the deduction',
        body: [
          'Paying no NI is not always good news. Weeks under £129 leave a gap in the record, and the new State Pension needs 35 qualifying years for the full amount. Credits can cover periods of illness or caring, and voluntary Class 3 contributions can fill other gaps. Employees stop paying Class 1 altogether at State Pension age.',
        ],
      },
    ],
    related: ['how-is-national-insurance-calculated-uk', 'how-much-tax-on-a-second-job-uk'],
  },
  {
    slug: 'can-i-claim-tax-back-on-work-expenses-uk',
    title: 'Can I Claim Tax Back for Working From Home, Uniforms or Mileage? (2026/27) | JoinCalc',
    h1: 'Can I Claim Tax Back for Working From Home, a Uniform or Mileage?',
    description: 'Uniforms and mileage, yes. Working from home, not for 2026/27, but £6 a week can still be claimed for the four years before. A £60 flat rate expense is worth £12 a year at 20%.',
    keywords: 'can i claim tax back for working from home, working from home tax relief 2026, flat rate expenses uniform, claim tax back for washing uniform, mileage allowance relief 55p, claim tax relief job expenses',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check which tax rate your salary pays' },
    intro: 'You can claim tax relief for uniforms, work clothing, small tools, professional fees and work mileage, as long as you paid for them yourself and your employer has not paid you back. Working from home is different: from the 2026/27 tax year there is no relief for it, though you can still claim for the four tax years before if you had to work at home. Relief is given at your tax rate, so a claim is worth 20% or 40% of the amount, not the amount itself.',
    sections: [
      {
        h2: 'What a claim is actually worth',
        body: [
          'Relief reduces the income you are taxed on. GOV.UK\'s example is a £60 claim by a basic rate taxpayer, which is worth £12. You must have paid tax in the year, and the relief cannot be more than the tax you paid. For the current year HMRC usually changes your tax code; for earlier years it either changes the code or sends a refund.',
        ],
      },
      {
        h2: 'Flat rate expenses for uniforms and clothing',
        body: [
          'If you clean, repair or replace a uniform or specialist clothing yourself, such as overalls or safety boots, you can claim an agreed flat amount for your job with no receipts. Jobs not on HMRC\'s list get £60. You cannot claim for the first purchase of work clothes, for everyday clothes even if they must be a set colour, for PPE, or for laundry if your employer offers a free laundry service you choose not to use.',
          'Claims can go back four tax years as well as the current one. The table shows a selection of the listed amounts and what they are worth.',
        ],
        table: {
          headers: ['Job', 'Flat rate expense', 'Worth a year at 20%', 'Worth a year at 40%', 'Five years at 20%'],
          rows: [
            ['Any job not on the list', '£60', '£12.00', '£24.00', '£60.00'],
            ['Agriculture, all workers', '£100', '£20.00', '£40.00', '£100.00'],
            ['Nurses, midwives, healthcare assistants and other listed health and care roles', '£125', '£25.00', '£50.00', '£125.00'],
            ['Joiners and carpenters', '£140', '£28.00', '£56.00', '£140.00'],
            ['Ambulance staff on active service', '£185', '£37.00', '£74.00', '£185.00'],
            ['Airline cabin crew', '£720', '£144.00', '£288.00', '£720.00'],
            ['Airline pilots and flight deck crew', '£1,022', '£204.40', '£408.80', '£1,022.00'],
          ],
          note: 'Five years means the current tax year plus the four before, at 20% throughout and assuming the same amount applied in each year. If your employer pays part of the cost, take that off first.',
        },
      },
      {
        h2: 'Working from home after April 2026',
        body: [
          'GOV.UK states that from 6 April 2026 you cannot claim tax relief for working from home. For the four earlier tax years you can, but only if you had to work at home, for example because your employer has no office or the job requires you to live far from it. Choosing to work from home does not count, and that includes a contract that simply allows home working or an office that is sometimes full.',
          'Those years were claimable at £6 a week without working out actual costs, which is £312 over a full year: £62.40 of tax at 20% or £124.80 at 40%. Four full years come to £249.60 or £499.20. You need to send evidence that you had to work from home.',
        ],
      },
      {
        h2: 'Mileage in your own car',
        body: [
          'For work journeys in your own vehicle, not your commute unless it is to a temporary workplace, the approved rate for 2026/27 is 55p a mile for the first 10,000 miles in a car or goods vehicle and 25p after that, up from 45p for the first 10,000 before 6 April 2026. Motorcycles are 24p and bicycles 20p.',
          'If your employer pays less than the approved rate, you can claim relief on the gap, with a mileage log showing the reason and the start and end postcodes of every journey. The rate covers fuel, tax, MOT and repairs, so those cannot be claimed separately.',
        ],
      },
      {
        h2: 'Other costs and how to claim',
        body: [
          'Professional fees and subscriptions to HMRC-approved bodies, travel and overnight costs on work trips, and substantial equipment you have to buy can also qualify. Claims go through HMRC\'s online service, or on your tax return if you file Self Assessment. If you claimed an estimated amount and spent something different, you must tell HMRC.',
        ],
      },
    ],
    related: ['why-is-my-tax-code-br-0t-or-lower-than-1257l', 'how-to-calculate-take-home-pay-uk'],
  },
  {
    slug: 'how-much-inheritance-tax-on-a-house-uk',
    title: 'How Much Inheritance Tax Is There on a House in the UK? The £500,000 and £1 Million Thresholds | JoinCalc',
    h1: 'How Much Inheritance Tax Is There on a House?',
    description: 'None up to £500,000 when a home goes to children, or £1 million for a widowed parent. 40% above. A £650,000 estate left to a nephew pays £130,000; to children, £60,000.',
    keywords: 'how much is inheritance tax on a house uk, inheritance tax on property uk, residence nil rate band, inheritance tax threshold 500000, inheritance tax 1 million married couple, giving house to children inheritance tax',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 7,
    tool: { path: '/inheritance-tax', label: 'Inheritance Tax Calculator', cta: 'Work out the tax on a whole estate' },
    intro: 'Inheritance Tax is charged at 40% on the part of an estate above the tax-free threshold, and a house counts towards the estate like everything else. The basic threshold is £325,000. When a home goes to children or grandchildren it can rise to £500,000, and a married couple or civil partners can pass on up to £1 million between them. Anything left to a spouse or civil partner is free of the tax.',
    sections: [
      {
        h2: 'The two allowances that apply to a home',
        list: [
          'The basic threshold, or nil-rate band, of £325,000 applies to every estate.',
          'The residence nil-rate band adds up to £175,000 when a home, or a share of one, goes to direct descendants: children, including adopted, foster and stepchildren, and grandchildren. It is limited to the value of the home, and it is reduced by £1 for every £2 the estate is worth over £2 million.',
          'Unused allowance from a husband, wife or civil partner who died first can be added to the survivor\'s, which is how a couple reaches £650,000 of basic threshold plus £350,000 of residence band.',
        ],
        body: ['The residence band is not a separate allowance for the house alone. It comes off the whole estate, so savings and other assets share the benefit.'],
      },
      {
        h2: 'The tax on a house plus £50,000 of savings',
        body: ['Each estate is a home of the value shown plus £50,000 in other assets, no debts, no gifts in the previous 7 years.'],
        table: {
          headers: ['Home', 'Estate', 'Single, to children', 'Widowed, full transfer, to children', 'Left to a niece or nephew'],
          rows: [
            ['£250,000', '£300,000', '£0', '£0', '£0'],
            ['£350,000', '£400,000', '£0', '£0', '£30,000'],
            ['£450,000', '£500,000', '£0', '£0', '£70,000'],
            ['£600,000', '£650,000', '£60,000', '£0', '£130,000'],
            ['£800,000', '£850,000', '£140,000', '£0', '£210,000'],
            ['£1,150,000', '£1,200,000', '£280,000', '£80,000', '£350,000'],
          ],
          note: 'A niece or nephew is not a direct descendant, so only the £325,000 basic threshold applies. The widowed column assumes the first partner left everything to the survivor and used none of either allowance.',
        },
      },
      {
        h2: 'When the home is worth less than £175,000',
        body: [
          'The residence band is capped at the value of the home passed on. In one of GOV.UK\'s examples a flat worth £100,000 goes to a son, so only £100,000 of residence band applies, and the unused £75,000 cannot be set against other assets. It can, however, pass to a surviving spouse or civil partner for use on their death.',
          'The cap is on the home\'s value, not the estate\'s. A modest flat with substantial savings still gets the residence band only up to the flat\'s value.',
        ],
      },
      {
        h2: 'Giving the house away before death',
        body: [
          'A home given away is a gift, and gifts made in the 7 years before death can still be taxed. There is normally nothing to pay if the person moves out and lives another 7 years. Staying on after giving it away only works if they pay the going market rent and their share of the bills; otherwise it is a gift with reservation and counts as part of the estate whatever the date.',
          'Selling a house to a child for less than it is worth counts too: the difference between the price and the market value is a gift. The residence band does not apply to lifetime gifts at all, only to a home passed on at death.',
        ],
      },
      {
        h2: 'Who pays, and when the estate is over £2 million',
        body: [
          'The executor pays the tax from the estate, so beneficiaries do not normally pay Inheritance Tax on what they inherit, though they may pay other taxes later, such as income tax on rent from a house they are left.',
          'Large estates lose the residence band gradually. At £2.2 million the £175,000 falls by £100,000 to £75,000, and at £2.35 million it is gone for a single person.',
        ],
      },
    ],
    related: ['do-i-pay-capital-gains-tax-when-selling-a-house-uk', 'how-is-stamp-duty-calculated-uk'],
  },
  {
    slug: 'high-income-child-benefit-charge-explained-uk',
    title: 'Is Child Benefit Taxable? The High Income Child Benefit Charge From £60,000 | JoinCalc',
    h1: 'Is Child Benefit Taxable?',
    description: 'Not under £60,000. Above it, the higher earner repays 1% for every £200, and all of it at £80,000. With two children, £70,000 of income means repaying £1,168.70 of £2,337.40.',
    keywords: 'is child benefit taxable, high income child benefit charge, child benefit 60000 80000, child benefit charge calculator, adjusted net income child benefit, child benefit pension contribution',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'See your tax at incomes between £60,000 and £80,000' },
    intro: 'Child Benefit itself is not taxed, and it is not means tested in the usual sense: any family can claim it. If you or your partner has adjusted net income over £60,000, though, the higher earner pays some of it back through the High Income Child Benefit Charge, 1% for every £200 over the threshold. At £80,000 the charge equals the whole benefit.',
    sections: [
      {
        h2: 'Whose income counts',
        body: [
          'The test is on each person\'s own income, not the household\'s. A couple each earning £55,000 keeps all of its Child Benefit, while a family with one earner on £80,000 repays all of it. If both partners are over £60,000, the one with the higher adjusted net income pays.',
          'Adjusted net income is total taxable income, including savings interest and dividends, before personal allowances, less certain reliefs such as pension contributions and Gift Aid. Partner means someone you are married to, in a civil partnership with or living with as a couple, and the charge can apply even if the child is not yours.',
        ],
      },
      {
        h2: 'The charge at each income',
        body: ['Child Benefit for 2026/27 is £27.05 a week for the eldest or only child and £17.90 for each other child: £1,406.60 a year for one child, £2,337.40 for two and £3,268.20 for three.'],
        table: {
          headers: ['Adjusted net income', 'Share repaid', 'One child', 'Two children', 'Three children'],
          rows: [
            ['£60,000', '0%', '£0', '£0', '£0'],
            ['£62,000', '10%', '£140.66', '£233.74', '£326.82'],
            ['£65,000', '25%', '£351.65', '£584.35', '£817.05'],
            ['£70,000', '50%', '£703.30', '£1,168.70', '£1,634.10'],
            ['£75,000', '75%', '£1,054.95', '£1,753.05', '£2,451.15'],
            ['£80,000 or more', '100%', '£1,406.60', '£2,337.40', '£3,268.20'],
          ],
          note: 'Child Benefit received for a full 52 weeks of 2026/27. The charge is never more than the Child Benefit paid.',
        },
      },
      {
        h2: 'What it does to a pay rise',
        body: [
          'Between £60,000 and £80,000 every extra £200 of income adds 1% of the benefit to the charge, on top of 40% income tax. With one child that is about 7p in every extra pound, with two about 11.7p and with three about 16.3p. A higher rate taxpayer with three children keeps roughly 44p of each pound earned in that band before National Insurance.',
          'Because pension contributions come off adjusted net income, paying more into a pension is one way to bring income back towards £60,000. A £10,000 gross contribution on £70,000 of income takes adjusted net income to £60,000 and the charge to nothing.',
        ],
      },
      {
        h2: 'Paying it, or opting out',
        body: [
          'You can pay the charge through your tax code under PAYE, as long as you do not need a tax return for another reason and you register by 31 January after the tax year. Otherwise it goes through Self Assessment, and if you do not normally file a return you must register by 5 October after the tax year. Not registering or not declaring Child Benefit can mean a penalty.',
          'The alternative is to opt out of payments while staying registered. That keeps the National Insurance credits that count towards the State Pension, which matters for a parent at home with no earnings, and it means your child gets a National Insurance number automatically before turning 16. You can restart payments if income falls.',
        ],
      },
    ],
    related: ['how-much-can-i-earn-before-40-percent-tax-uk', 'uk-marginal-tax-rate-by-income-2026'],
  },
  {
    slug: 'do-i-pay-tax-on-my-state-pension-uk',
    title: 'Do I Pay Tax on My State Pension? Tax With a Private Pension on Top (2026/27) | JoinCalc',
    h1: 'Do I Pay Tax on My State Pension?',
    description: 'The State Pension is taxable but paid without tax taken off. The full £241.30 a week uses all but £22.40 of the allowance, so a £10,000 private pension on top costs £1,995.52.',
    keywords: 'do i pay tax on my state pension, is state pension taxable, how much tax on my pension uk, state pension and private pension tax, simple assessment state pension, tax on pension income 2026',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check the income tax on your total income' },
    intro: 'Yes, the State Pension counts as taxable income, but nothing is taken off it before it reaches your account. Whether you owe tax depends on your total income for the year: if it stays under the £12,570 personal allowance there is nothing to pay. The full new State Pension is so close to that allowance that almost any other income on top is taxed from the first pound.',
    sections: [
      {
        h2: 'How close the full State Pension is to the allowance',
        body: [
          'The full rate of the new State Pension is £241.30 a week. Over 52 weeks that is £12,547.60, leaving £22.40 of the £12,570 personal allowance unused. A private or workplace pension, wages, rent or savings interest beyond the savings allowances are then taxed at 20% almost straight away.',
          'Someone on less than the full rate, for example with fewer qualifying years, has more of the allowance left. The tax-free 25% lump sum from a private pension does not use any of it.',
        ],
      },
      {
        h2: 'Tax with a private pension on top',
        body: ['Full new State Pension plus a taxable private pension, 2026/27 rates in England, Wales and Northern Ireland, standard personal allowance and no other income.'],
        table: {
          headers: ['Taxable private pension', 'Total income', 'Income tax a year', 'A month', 'Private pension kept'],
          rows: [
            ['£0', '£12,547.60', '£0', '£0', '£0'],
            ['£5,000', '£17,547.60', '£995.52', '£82.96', '£4,004.48'],
            ['£10,000', '£22,547.60', '£1,995.52', '£166.29', '£8,004.48'],
            ['£15,000', '£27,547.60', '£2,995.52', '£249.63', '£12,004.48'],
            ['£20,000', '£32,547.60', '£3,995.52', '£332.96', '£16,004.48'],
            ['£40,000', '£52,547.60', '£8,451.04', '£704.25', '£31,548.96'],
          ],
          note: 'The 40% rate starts at £50,270 of total income, so at £40,000 of private pension £2,277.60 is taxed at 40%. There is no National Insurance once you reach State Pension age.',
        },
      },
      {
        h2: 'Who collects the tax, and how',
        body: [
          'Because the State Pension is paid gross, the tax due on it is collected through your other income. If you have a workplace or personal pension, or a job, HMRC changes the tax code so that provider takes the extra. With more than one pension provider, only one collects the tax for the State Pension.',
          'If the State Pension is your only income and it takes you over your personal allowance, for example with a protected payment from the old Additional State Pension, HMRC sends a Simple Assessment bill instead. People who fill in a Self Assessment return include the State Pension there.',
        ],
      },
      {
        h2: 'Large withdrawals and back payments',
        body: [
          'Taking a big taxable sum from a private pension in one tax year can push part of it into the 40% band, and GOV.UK warns that you could also owe extra tax at the end of the tax year. Spreading withdrawals across tax years keeps more of it at 20%.',
          'If a pension provider pays several years of arrears in one go and that pushes you into a higher band, GOV.UK says you can ask HMRC to recalculate the tax year by year, using a written breakdown from the provider.',
        ],
      },
    ],
    related: ['do-i-pay-national-insurance-on-my-pension', 'do-i-pay-tax-on-savings-interest-uk'],
  },
  {
    slug: 'do-i-pay-capital-gains-tax-when-selling-a-house-uk',
    title: 'Do I Pay Capital Gains Tax When I Sell a House? Main Home, Former Home or Second Home | JoinCalc',
    h1: 'Do I Pay Capital Gains Tax When I Sell a House?',
    description: 'Not on your own home if you always lived in it. A former home you let out is taxed in proportion: on a £120,000 gain after 15 years, tax runs from £0 to over £28,000. Report within 60 days.',
    keywords: 'do i pay capital gains tax when selling a house, private residence relief, capital gains tax second home uk, cgt on house i used to live in, 60 day cgt property, final 9 months relief',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 7,
    tool: { path: '/capital-gains', label: 'Capital Gains Tax Calculator', cta: 'Work out the tax on your chargeable gain' },
    intro: 'If the house was your only home and you lived in it for the whole time you owned it, you pay no Capital Gains Tax when you sell it. Private Residence Relief applies automatically. Tax comes in when the property was a second home, a buy-to-let, or a home you moved out of and let, and then it is due within 60 days of completion, not at the end of the tax year.',
    sections: [
      {
        h2: 'When the sale is completely tax-free',
        body: ['GOV.UK sets out the conditions for full relief. All of them have to apply.'],
        list: [
          'You have one home and lived in it as your main home for all the time you owned it.',
          'You have not let part of it out. A lodger does not count as letting.',
          'No part of it was used only for business. A room used now and then as an office does not count.',
          'The grounds, including buildings, are under 5,000 square metres, just over an acre.',
          'You did not buy it just to make a gain.',
        ],
      },
      {
        h2: 'A former home you later let out',
        body: [
          'Relief is shared out by time. You get it for the years you lived there, plus the last 9 months of ownership whether or not you lived there then. The rest of the gain is chargeable. GOV.UK\'s own example is a £120,000 gain on a house owned for 15 years, lived in for 7.5 and let for 7.5: relief covers 8.25 years, 55%, leaving £54,000 chargeable.',
          'The table runs the same house through different lengths of occupation, then the tax after the £3,000 allowance at two salaries.',
        ],
        table: {
          headers: ['Years lived in, of 15', 'Share relieved', 'Chargeable gain', 'Tax, £40,000 salary', 'Tax, £60,000 salary'],
          rows: [
            ['15', '100%', '£0', '£0', '£0'],
            ['10', '71.7%', '£34,000', '£6,823.80', '£7,440'],
            ['7.5', '55%', '£54,000', '£11,623.80', '£12,240'],
            ['5', '38.3%', '£74,000', '£16,423.80', '£17,040'],
            ['2', '18.3%', '£98,000', '£22,183.80', '£22,800'],
            ['Never lived there', '0%', '£120,000', '£27,463.80', '£28,080'],
          ],
          note: '2026/27 rates: 18% on gains inside the unused basic rate band, 24% above. Assumes no other gains in the year and no Letting Relief.',
        },
      },
      {
        h2: 'Time away that still counts',
        body: [
          'Some absences are treated as if you lived there, as long as it was your main home before and after: any reason for up to 3 years in total, up to 4 years working elsewhere in the UK, and any length of time working abroad. The first 2 years can also qualify if the home was being built or renovated, or you could not sell your old one, and you moved in within 2 years.',
          'If you own two homes at once, only one can be your main home for any period, and a married couple or civil partners have one between them. You can nominate which one by writing to HMRC within 2 years of the combination of homes changing.',
        ],
      },
      {
        h2: 'Letting a room while you live there',
        body: [
          'If you let part of the home to a tenant while living there yourself, relief covers only the part you occupied, but Letting Relief can cover the let part. It is the lowest of the Private Residence Relief you get, £40,000, or the gain on the let part. In GOV.UK\'s example a bedroom that is 10% of the house leaves £7,500 of a £75,000 gain outside the main relief, and Letting Relief covers all of it.',
        ],
      },
      {
        h2: 'Working out the gain and reporting it',
        body: [
          'The gain is the sale price minus what you paid, less estate agent and solicitor fees and the cost of improvements such as an extension. Decorating and mortgage interest do not come off.',
          'When there is tax to pay on a UK residential sale, you report it and pay within 60 days of completion, using a Capital Gains Tax on UK property account. Waiting for the Self Assessment return can mean interest and a penalty.',
        ],
      },
    ],
    related: ['how-much-capital-gains-tax-uk', 'how-is-rental-income-taxed-uk'],
  },
  {
    slug: 'do-i-pay-tax-on-crypto-uk',
    title: 'Do I Pay Tax on Crypto in the UK? Gains, Swaps and Staking (2026/27) | JoinCalc',
    h1: 'Do I Pay Tax on Crypto in the UK?',
    description: 'Yes, once gains in a tax year pass £3,000. Selling, swapping or spending crypto counts. A £10,000 gain costs £1,260 to £1,680 in Capital Gains Tax, depending on salary.',
    keywords: 'do i pay tax on crypto uk, crypto capital gains tax uk, is swapping crypto taxable uk, staking rewards tax uk, crypto tax allowance 3000, hmrc crypto pooling',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/capital-gains', label: 'Capital Gains Tax Calculator', cta: 'Work out the tax on your own gain' },
    intro: 'You pay Capital Gains Tax on crypto when your total gains from selling or otherwise disposing of assets in a tax year come to more than the £3,000 allowance. Buying and holding is not taxed. Tokens you receive as pay, or from staking, mining or lending, are a different matter: GOV.UK treats those as income, taxed when you receive them.',
    sections: [
      {
        h2: 'What counts as disposing of crypto',
        list: [
          'Selling tokens for pounds or any other currency.',
          'Exchanging one cryptoasset for another, even though no money reaches your bank account.',
          'Using tokens to pay for goods or services.',
          'Giving tokens to someone, unless the gift is to your spouse, civil partner or a charity.',
        ],
        body: ['Moving tokens between wallets you own is not on the list. Every disposal needs its own gain worked out in pounds sterling, and all of them, along with gains on shares or property, are added up for the tax year running 6 April to 5 April.'],
      },
      {
        h2: 'How the gain is worked out',
        body: [
          'HMRC does not let you pick which tokens you sold. Each type of token goes into a pool with an average cost, and a sale takes a proportional slice of that cost. Buy 0.1 of a coin for £5,000 and later another 0.1 for £7,000, and the pool is 0.2 coins costing £12,000. Sell 0.1 for £8,000, and the cost is £6,000, so the gain is £2,000.',
          'Two exceptions stop people selling and quickly buying back to reset the cost. Tokens bought on the same day as a sale, or within 30 days of it, stay out of the pool and follow the share-matching rules in HMRC helpsheet HS284. Transaction fees and valuation costs come off the gain; mining equipment and electricity do not.',
        ],
      },
      {
        h2: 'The tax on a gain at three salaries',
        body: ['After the £3,000 allowance, gains are taxed at 18% where they fit in the unused basic rate band and 24% above it. That makes the bill depend on your income as well as the gain.'],
        table: {
          headers: ['Total gains in the year', 'Salary £25,000', 'Salary £45,000', 'Salary £60,000'],
          rows: [
            ['£2,000', '£0', '£0', '£0'],
            ['£5,000', '£360', '£360', '£480'],
            ['£10,000', '£1,260', '£1,363.80', '£1,680'],
            ['£20,000', '£3,060', '£3,763.80', '£4,080'],
          ],
          note: '2026/27 rates, standard personal allowance, no losses or other gains. At £45,000 only £5,270 of basic rate band is left, so most of a larger gain is taxed at 24%.',
        },
      },
      {
        h2: 'Staking, mining and being paid in tokens',
        body: [
          'Rewards from staking, mining, lending or DeFi, where you are not running a trade, are taxed as miscellaneous income at your normal income tax rate, valued when you receive them. The £1,000 trading and miscellaneous income allowance covers small amounts. Between £1,000 and £2,500 of such income in total, GOV.UK says to contact HMRC; above £2,500 you register for Self Assessment.',
          'Tokens from an employer count as pay, with income tax and National Insurance. When you later sell any tokens you were taxed on as income, Capital Gains Tax applies only to the rise in value since you received them.',
        ],
      },
      {
        h2: 'Reporting, losses and records',
        body: [
          'There is no bill from HMRC for Capital Gains Tax. Gains over the allowance go on a Self Assessment return, which has had a cryptoasset section since 2024/25, or through the real time Capital Gains Tax service. If you already file a return, you report gains even under the allowance when total sale proceeds were more than £50,000.',
          'A loss on crypto can reduce gains, but only once you have reported it to HMRC. Exchange reports help, but GOV.UK points out that they are not tax calculations and do not track pooled costs, so you need your own record of each transaction, its date, the number of tokens and their value in pounds. For tax owed on earlier years, HMRC runs a Cryptoasset Disclosure Service.',
        ],
      },
    ],
    related: ['how-much-capital-gains-tax-uk', 'self-assessment-payments-on-account-explained-uk'],
  },
  {
    slug: 'self-assessment-payments-on-account-explained-uk',
    title: 'When Do I Pay Self Assessment Tax? Payments on Account and the January Double Bill | JoinCalc',
    h1: 'When Do I Pay Self Assessment Tax, and What Are Payments on Account?',
    description: 'Tax is due 31 January, plus half next year\'s bill in advance on 31 January and 31 July. A first-year sole trader on £30,000 profit pays £6,798 in January and £2,266 in July.',
    keywords: 'when do i pay self assessment tax, payments on account explained, self assessment january double payment, first year self employed tax bill, reduce payments on account sa303, 31 july payment on account',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/self-employed', label: 'Self-Employed Tax Calculator', cta: 'Estimate this year\'s tax and Class 4 NI' },
    intro: 'Self Assessment tax for a tax year is due by 31 January after it ends, so tax on 2026/27 income is due by 31 January 2028. If the bill is £1,000 or more, HMRC also asks for two advance payments towards the following year, each half of this year\'s bill, due on 31 January and 31 July. Those advance payments are why a first bill can be half as big again as people expect.',
    sections: [
      {
        h2: 'The two dates and what falls on each',
        list: [
          'By 31 January you pay any balance left for the tax year that ended the previous April, and the first payment on account for the current year.',
          'By 31 July you pay the second payment on account.',
          'Each payment on account is half of the previous year\'s bill, and covers income tax and Class 4 National Insurance. Capital Gains Tax and student loan repayments are not included in payments on account; they go in the January balancing payment.',
        ],
        body: ['Payments on account are not needed if last year\'s bill was under £1,000, or if more than 80% of your tax was already collected another way, for example through a tax code on a salary.'],
      },
      {
        h2: 'What the first year costs in cash',
        body: [
          'In your first year of Self Assessment nothing has been paid in advance, so January brings the whole bill plus the first payment on account. GOV.UK gives the example of a £3,000 bill turning into £4,500 due in January. For a sole trader whose only income is 2026/27 profit, at 2026/27 rates in England, Wales and Northern Ireland, that works out as follows.',
        ],
        table: {
          headers: ['Profit', 'Income tax', 'Class 4 NI', 'Bill for the year', 'Due 31 January 2028', 'Due 31 July 2028'],
          rows: [
            ['£15,000', '£486', '£146', '£632', '£632', '£0'],
            ['£20,000', '£1,486', '£446', '£1,932', '£2,898', '£966'],
            ['£30,000', '£3,486', '£1,046', '£4,532', '£6,798', '£2,266'],
            ['£40,000', '£5,486', '£1,646', '£7,132', '£10,698', '£3,566'],
            ['£60,000', '£11,432', '£2,457', '£13,889', '£20,833.50', '£6,944.50'],
          ],
          note: 'At £15,000 the bill is under £1,000, so there are no payments on account. Class 4 is 6% of profit between £12,570 and £50,270 and 2% above.',
        },
      },
      {
        h2: 'The second January and after',
        body: [
          'Once payments on account are running, January only brings the difference. If profit and rates stayed the same, the two payments on account would cover the whole bill and the January payment would just be the next first payment on account. If profit rises, the January balancing payment covers the gap. If it falls, you may be due a refund.',
          'Putting money aside each month for the January and July dates is the usual way to avoid being caught out, and GOV.UK lets you set up weekly or monthly payments towards the bill once you are registered.',
        ],
      },
      {
        h2: 'Lowering payments on account',
        body: [
          'If you expect this year\'s bill to be lower, you can ask HMRC to reduce your payments on account, online through your account or by post on form SA303. You give the income you expect, and HMRC works out new amounts.',
          'Reducing them too far has a cost. If the final bill turns out higher, HMRC charges interest on the difference from the original due dates.',
        ],
      },
      {
        h2: 'Late returns and late payment',
        table: {
          headers: ['What happens', 'Late filing', 'Late payment'],
          rows: [
            ['Straight away or at 30 days', '£100 as soon as the return is late', '5% of the unpaid tax at 30 days'],
            ['After 3 months', '£10 a day, up to £900', 'Interest keeps running'],
            ['After 6 months', '5% of the tax due or £300, whichever is greater', 'Another 5% of the tax still unpaid'],
            ['After 12 months', 'Another 5% or £300, whichever is greater', 'Another 5% of the tax still unpaid'],
          ],
          note: 'Filing and payment penalties are separate, so a return that is both late and unpaid collects both. An appeal is possible with a reasonable excuse.',
        },
      },
    ],
    related: ['do-i-pay-tax-on-side-hustle-income-uk', 'how-is-rental-income-taxed-uk'],
  },
  {
    slug: 'is-statutory-sick-pay-and-maternity-pay-taxed-uk',
    title: 'Is Statutory Sick Pay, Maternity Pay or Holiday Pay Taxed? (2026/27) | JoinCalc',
    h1: 'Is Statutory Sick Pay, Maternity Pay or Holiday Pay Taxed?',
    description: 'Yes. SSP (£123.25 a week), SMP, paternity pay and holiday pay are taxed and NI\'d like wages. Maternity Allowance is tax-free. A week of flat-rate SSP or SMP is under the £242 NI threshold.',
    keywords: 'is statutory sick pay taxed, is maternity pay taxable, do you pay national insurance on maternity pay, is holiday pay taxed, is maternity allowance taxable, ssp 2026',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Compare it with your normal take-home pay' },
    intro: 'Statutory Sick Pay, Statutory Maternity Pay, Paternity Pay and holiday pay are all taxable, and your employer takes income tax and National Insurance off them through payroll as it does with wages. Maternity Allowance, paid by the government to people who cannot get SMP, is tax-free. What surprises people is how little actually comes off the statutory payments, because the flat weekly rates sit under the point where NI starts.',
    sections: [
      {
        h2: 'The payments side by side',
        table: {
          headers: ['Payment', 'Weekly amount, 2026/27', 'Income tax', 'Employee NI'],
          rows: [
            ['Statutory Sick Pay', '£123.25 or 80% of average earnings, if lower, for up to 28 weeks', 'Yes', 'Yes'],
            ['Statutory Maternity Pay', '90% of average earnings for 6 weeks, then £194.32 or 90% if lower, for 33 weeks', 'Yes', 'Yes'],
            ['Statutory Paternity Pay', '£194.32 or 90% of average earnings, if lower', 'Yes', 'Yes'],
            ['Holiday pay', 'A normal week\'s pay for each week of leave', 'Yes', 'Yes'],
            ['Maternity Allowance', '£194.32 or 90% of average earnings, if lower, for up to 39 weeks', 'No', 'No'],
          ],
          note: 'Taxed means the payment counts as income for the year and goes through PAYE. Whether any tax or NI is actually deducted depends on the rest of your pay.',
        },
      },
      {
        h2: 'Sick pay and the NI threshold',
        body: [
          'Employee National Insurance at 8% starts at £242 a week in 2026/27. SSP is capped at £123.25, so in a week when SSP is your only pay, no NI is deducted. The 80% rule only bites for people on low weekly earnings: anyone averaging £154.06 a week or more gets the full £123.25.',
        ],
        table: {
          headers: ['Average weekly earnings', 'SSP a week', 'SSP over 28 weeks', 'NI in an SSP-only week'],
          rows: [
            ['£100', '£80.00', '£2,240.00', '£0'],
            ['£150', '£120.00', '£3,360.00', '£0'],
            ['£250', '£123.25', '£3,451.00', '£0'],
            ['£500', '£123.25', '£3,451.00', '£0'],
          ],
          note: 'Income tax depends on your tax code and what you have already been paid in the tax year. SSP is added to your other income for the year.',
        },
      },
      {
        h2: 'Maternity pay at four salaries',
        body: [
          'For the first six weeks SMP is 90% of average weekly earnings, with no cap, so NI is deducted in those weeks for most people. For the remaining 33 weeks the £194.32 rate is again under the £242 NI threshold. Figures assume a steady salary, so average weekly earnings are the salary divided by 52.',
        ],
        table: {
          headers: ['Salary', 'SMP weeks 1 to 6', 'NI a week, weeks 1 to 6', 'SMP weeks 7 to 39', 'Total SMP, 39 weeks'],
          rows: [
            ['£25,000', '£432.69', '£15.26', '£194.32', '£9,008.70'],
            ['£35,000', '£605.77', '£29.10', '£194.32', '£10,047.18'],
            ['£50,000', '£865.38', '£49.87', '£194.32', '£11,604.84'],
            ['£70,000', '£1,211.54', '£62.89', '£194.32', '£13,681.80'],
          ],
          note: 'Statutory amounts only. Your employer may pay more under a company maternity scheme.',
        },
      },
      {
        h2: 'Why the income tax is often small',
        body: [
          'SMP and SSP count towards your income for the tax year like wages, and the standard personal allowance is £12,570. Total SMP at each of the four salaries is under £14,000. If the 39 weeks were your only pay in a tax year, there would be no income tax at £25,000, £35,000 or £50,000, and £222 at £70,000.',
          'In practice maternity leave usually spans two tax years and sits alongside months of normal salary, so the tax depends on how the year splits. Your employer\'s payroll handles it through your tax code.',
        ],
      },
      {
        h2: 'Maternity Allowance and holiday pay',
        body: [
          'GOV.UK lists Maternity Allowance among the state benefits that are not taxed. It is for people who cannot get SMP, including the self-employed, and pays £194.32 a week or 90% of average earnings, whichever is less, for up to 39 weeks. The self-employed can get between £27 and £194.32 depending on their Class 2 contributions.',
          'Holiday pay is a normal week\'s pay for each week of statutory leave, and most workers get 5.6 weeks a year. It is taxed and has NI deducted like any other week, and the same applies to holiday you have not taken that is paid out when you leave a job.',
        ],
      },
    ],
    related: ['do-i-pay-tax-and-ni-on-redundancy-pay-uk', 'how-to-calculate-take-home-pay-uk'],
  },
  {
    slug: 'do-i-pay-tax-and-ni-on-redundancy-pay-uk',
    title: 'Do I Pay Tax and National Insurance on Redundancy Pay? PILON and the £30,000 Rule (2026/27) | JoinCalc',
    h1: 'Do I Pay Tax and National Insurance on Redundancy Pay?',
    description: 'No NI on redundancy pay, and no tax on the first £30,000. Notice pay, holiday pay and wages are taxed as normal. £10,000 over the limit costs £2,000 to £5,000 in tax.',
    keywords: 'do i pay tax on redundancy pay, national insurance on redundancy pay, is pilon taxable, payment in lieu of notice tax, post employment notice pay, redundancy over 30000 tax',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/redundancy', label: 'Redundancy Pay Calculator', cta: 'Work out your statutory redundancy pay first' },
    intro: 'You pay no National Insurance on redundancy pay, and no income tax on the first £30,000 of it. The parts of a leaving package that count as earnings are different: unpaid wages, holiday pay, bonuses and pay for notice you did not work are taxed and have NI taken off like any other payslip. Most of the questions people have about a redundancy letter come down to which line falls on which side of that split.',
    sections: [
      {
        h2: 'Which parts of a package are taxed',
        body: ['GOV.UK sorts a termination payment into three groups. Your employer applies the rules through payroll, so the job on your side is checking that each line has been put in the right group.'],
        list: [
          'Unpaid wages, holiday pay, bonuses, payment for agreeing to a restrictive covenant and pay in lieu of notice are taxed and have NI deducted, including notice pay that sits inside a severance sum.',
          'Statutory redundancy pay, enhanced or extra severance pay and non-cash benefits, such as a company laptop or car you keep, are tax-free up to a combined £30,000, with no employee NI.',
          'Employer contributions to a registered pension as part of the deal (up to your annual allowance), legal fees your employer pays straight to your solicitor, and payments made because injury, illness or disability stops you doing the job carry neither tax nor NI.',
        ],
      },
      {
        h2: 'Over £30,000, the tax depends on the rest of your year',
        body: [
          'Anything above the combined £30,000 is added to your income for the tax year you leave in and taxed at your normal rates. You still pay no employee NI on it; GOV.UK says your employer pays Class 1A National Insurance on the excess instead.',
          'So the same excess costs very different amounts depending on what else you earned between 6 April and the day you left. The table takes a package £10,000 over the limit.',
        ],
        table: {
          headers: ['Other income in the tax year', 'Tax on the £10,000 excess', 'Effective rate', 'You keep'],
          rows: [
            ['£20,000', '£2,000', '20%', '£8,000'],
            ['£35,000', '£2,000', '20%', '£8,000'],
            ['£45,000', '£2,946', '29%', '£7,054'],
            ['£60,000', '£4,000', '40%', '£6,000'],
            ['£95,000', '£5,000', '50%', '£5,000'],
          ],
          note: '2026/27 rates for England, Wales and Northern Ireland, standard personal allowance. At £95,000 the excess pushes income past £100,000, where the personal allowance starts to be withdrawn.',
        },
      },
      {
        h2: 'Notice you did not work',
        body: [
          'Pay in lieu of notice (PILON) and pay for gardening leave are earnings, so they are taxed and have NI taken off in full, even when the letter calls them part of a severance payment. GOV.UK calls the amount you would have earned over the unworked notice post-employment notice pay (PENP). It is taken out of any severance or enhanced redundancy, never out of statutory redundancy pay, and the amount taxed this way cannot be more than the severance you actually get.',
          'Following GOV.UK\'s worked examples, take statutory redundancy pay of £10,000, an extra £8,000 of severance and a weekly wage of £700, with the notice paid off rather than worked.',
        ],
        table: {
          headers: ['Weeks of notice not worked', 'Notice pay (PENP)', 'Taxed as earnings', 'Tax-free', 'Tax at 20%'],
          rows: [
            ['None (notice worked)', '£0', '£0', '£18,000', '£0'],
            ['4 weeks', '£2,800', '£2,800', '£15,200', '£560'],
            ['8 weeks', '£5,600', '£5,600', '£12,400', '£1,120'],
            ['12 weeks', '£8,400', '£8,000', '£10,000', '£1,600'],
          ],
          note: 'At 12 weeks the notice pay is more than the £8,000 severance, so only the £8,000 is taxed. National Insurance is also due on the taxed part. Your employer works out the exact PENP figure from your pay and contract.',
        },
      },
      {
        h2: 'Why the last payslip can look wrong',
        body: [
          'If the taxable part of a package is paid after you have been given your P45, the employer has to use a 0T code. That treats you as having no personal allowance left, so more tax can come off than the year as a whole turns out to need.',
          'GOV.UK says to contact HMRC if you think you have paid too much tax on a termination payment, or that it was taxed the wrong way. A large leaving payment can also make the year\'s total income higher than usual, so it is worth checking the estimate in your personal tax account.',
        ],
      },
      {
        h2: 'Putting part of it into a pension',
        body: ['If your employer agrees to pay part of a severance sum into your workplace pension, it is treated differently. GOV.UK lists employer pension contributions made as part of a termination payment as free of both tax and NI, up to the annual allowance. For someone whose package is well over £30,000, moving the excess into a pension means it goes in without the 40% or more that would otherwise come off.'],
      },
    ],
    related: ['how-much-redundancy-pay-uk', 'is-redundancy-pay-taxed-if-i-get-a-new-job'],
  },
  {
    slug: 'how-is-rental-income-taxed-uk',
    title: 'How Is Rental Income Taxed in the UK? Buy-to-Let Tax by Salary (2026/27) | JoinCalc',
    h1: 'How Is Rental Income Taxed in the UK?',
    description: 'Rental profit is added to your other income and taxed at 20%, 40% or 45%. Mortgage interest only earns a 20% tax credit, so a £12,000 buy-to-let profit costs £1,200 to £4,200 depending on salary.',
    keywords: 'how is rental income taxed uk, buy to let tax calculator, mortgage interest tax relief landlords, do i pay national insurance on rental income, property allowance 1000',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 7,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check the tax band your salary puts you in' },
    intro: 'Rental profit is added to your salary and any other income, and taxed at your normal income tax rates. The first £1,000 of rental income is tax-free under the property allowance, and a lodger in your own home can bring in up to £7,500 tax-free under the Rent a Room Scheme. For a buy-to-let with a mortgage, the rule that matters most is that mortgage interest is not deducted from the rent: it earns a tax credit at 20%, whatever rate you pay.',
    sections: [
      {
        h2: 'From rent to taxable profit',
        list: [
          'Start with all the rent you received in the tax year, from every UK property you let, treated as one business.',
          'Take off allowable running costs, such as letting agent fees, insurance, repairs that restore the property, and costs between lets. Improvements, such as an extension or putting a run-down property into a fit state to let, are capital costs and are not deducted.',
          'Do not take off mortgage interest. Since April 2020 it is handled separately as a 20% tax reduction.',
        ],
        body: ['GOV.UK\'s rule for the reduction is 20% of the lowest of three figures: your finance costs, your property profit, or your income above the personal allowance. Any unused part carries forward to the next year, but it cannot create a refund.'],
      },
      {
        h2: 'What one buy-to-let costs at different salaries',
        body: ['A flat let at £1,200 a month, £14,400 a year, with £2,400 of running costs and £6,000 of mortgage interest. Property profit is £12,000; the interest earns a £1,200 tax credit. Figures for 2026/27, England, Wales and Northern Ireland.'],
        table: {
          headers: ['Salary', 'Tax on the £12,000 profit', 'Less 20% interest credit', 'Tax to pay', 'If interest were simply deducted'],
          rows: [
            ['£30,000', '£2,400', '£1,200', '£1,200', '£1,200'],
            ['£45,000', '£3,746', '£1,200', '£2,546', '£1,346'],
            ['£60,000', '£4,800', '£1,200', '£3,600', '£2,400'],
            ['£130,000', '£5,400', '£1,200', '£4,200', '£2,700'],
          ],
          note: 'The last column is how the bill would look under the pre-2017 rules, when interest came straight off the rent. The restriction was phased in from 2017 and fully applies from 2020/21.',
        },
      },
      {
        h2: 'Why basic rate landlords barely notice, and higher rate landlords do',
        body: [
          'For a basic rate taxpayer a 20% credit is worth the same as deducting the interest, so the two right-hand columns match. A higher rate taxpayer gets 20% back on interest that would otherwise have saved 40%, which costs £1,200 a year here.',
          'The £45,000 row shows a second effect. Because the interest is no longer deducted, the full £12,000 profit is added to salary, pushing £6,730 of it into the 40% band. A landlord who thinks of themselves as basic rate can end up paying higher rate tax because of the rent.',
        ],
      },
      {
        h2: 'When you need to tell HMRC',
        list: [
          'Rental income of £1,000 or less in a year is covered by the property allowance and does not need reporting.',
          'Between £1,000 and £2,500, GOV.UK says to contact HMRC.',
          'You must file a Self Assessment return if rental income is more than £2,500 after allowable expenses or £10,000 before them.',
          'If you do not usually file a return, register by 5 October after the end of the tax year in which you had the income.',
        ],
      },
      {
        h2: 'National Insurance on rent',
        body: ['Renting out property is not normally treated as self-employment, so there is usually no Class 4 National Insurance on rental profit. GOV.UK says landlords who count as gainfully employed, for example where letting is their main job or they let several properties, can choose to pay voluntary Class 2 contributions to protect their State Pension; others may be able to pay voluntary Class 3.'],
      },
    ],
    related: ['how-much-capital-gains-tax-uk', 'how-much-can-i-earn-before-40-percent-tax-uk'],
  },

  {
    slug: 'do-i-pay-tax-on-side-hustle-income-uk',
    title: 'Do I Pay Tax on a Side Hustle, Vinted or eBay Sales? The £1,000 Rule (2026/27) | JoinCalc',
    h1: 'Do I Pay Tax on Side Hustle Income, Vinted or eBay Sales?',
    description: 'Selling your own used things is usually tax-free. Selling for profit or doing paid work is trading: the first £1,000 a year is tax-free, above that you register for Self Assessment. Worked figures.',
    keywords: 'do i pay tax on side hustle uk, do i pay tax on vinted sales, ebay selling tax uk, trading allowance 1000, do i need to tell hmrc about side income',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/self-employed', label: 'Self-Employed Tax Calculator', cta: 'Work out tax on your side income' },
    intro: 'It depends on what you are selling. GOV.UK says that if you are selling personal possessions, such as clothes or furniture you no longer want, you probably do not have to pay income tax, however many items you sell. If you buy things to resell, make things to sell, or are paid for a service, that is trading: the first £1,000 of it each tax year is covered by the trading allowance, and above that you need to tell HMRC through Self Assessment.',
    sections: [
      {
        h2: 'Clearing out or trading?',
        list: [
          'Selling your own used possessions online or at a car boot sale usually means no income tax. A single item, or a set, sold for more than £6,000 may bring Capital Gains Tax.',
          'Selling goods you bought to sell at a profit, or made to sell, including hobby crafts, counts as trading.',
          'Being paid for services such as dog walking, tutoring, cleaning, delivery driving or hiring out equipment is trading.',
          'Income from online content such as videos or podcasts is trading too, and is added to any other trading income.',
        ],
        body: ['GOV.UK adds that online platforms may have to collect your details and report your sales to HMRC, so trading income on them is visible whether or not you declare it.'],
      },
      {
        h2: 'The £1,000 trading allowance',
        body: [
          'If your total gross trading income for the tax year is £1,000 or less, GOV.UK says you usually do not need to tell HMRC. Gross means what customers paid you, before any costs.',
          'Above £1,000 you register for Self Assessment and choose one of two methods: deduct the £1,000 allowance from your income, or deduct your actual expenses. You cannot do both. The allowance is better when your costs are under £1,000; real expenses are better when they are over it.',
        ],
      },
      {
        h2: 'What a side income costs on a £30,000 salary',
        body: ['Income tax at 20% for a basic rate employee, plus Class 4 National Insurance. Class 4 is charged at 6% on self-employed profits above £12,570, worked out on the side income alone, so most side hustles pay none.'],
        table: {
          headers: ['Gross side income', 'Costs', 'Tax using the £1,000 allowance', 'Tax using real expenses', 'Better choice'],
          rows: [
            ['£800', '£200', '£0, nothing to report', 'Not needed', 'Allowance'],
            ['£2,500', '£300', '£300', '£440', 'Allowance'],
            ['£6,000', '£2,500', '£1,000', '£700', 'Expenses'],
            ['£15,000', '£1,500', '£2,800 + £86 NI', '£2,700 + £56 NI', 'Expenses'],
          ],
          note: 'A higher rate taxpayer pays 40% instead: £2,000 of taxable side profit on top of a £55,000 salary costs £800.',
        },
      },
      {
        h2: 'Records, payment and your State Pension',
        list: [
          'GOV.UK says you must keep records of trading income even when it is under £1,000.',
          'Keep receipts for costs if you might claim real expenses.',
          'Most people pay the tax and any Class 4 NI through Self Assessment after the tax year ends.',
          'Profits of £7,105 or more protect your State Pension record without any Class 2 payment; below that you can choose to pay voluntary Class 2 at £3.65 a week.',
        ],
      },
    ],
    related: ['how-much-tax-on-a-second-job-uk', 'why-is-my-tax-code-br-0t-or-lower-than-1257l'],
  },

  {
    slug: 'do-i-pay-tax-on-savings-interest-uk',
    title: 'Do I Pay Tax on Savings Interest? How Much You Can Save Tax-Free (2026/27) | JoinCalc',
    h1: 'Do I Pay Tax on Savings Interest?',
    description: 'Basic rate taxpayers get £1,000 of interest tax-free, higher rate £500, additional rate nothing. At 4% that is £25,000 or £12,500 of savings. ISAs are tax-free, and low earners can get £5,000 more.',
    keywords: 'do i pay tax on savings interest, personal savings allowance 2026, how much savings before tax uk, starting rate for savings, tax on isa interest',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/compound', label: 'Compound Interest Calculator', cta: 'See what your savings earn' },
    intro: 'Only if your interest goes over your allowances. GOV.UK sets a Personal Savings Allowance of £1,000 a year for basic rate taxpayers, £500 for higher rate and nothing for additional rate, and interest inside an ISA is not taxed at all. At a 4% rate, the basic rate allowance runs out at £25,000 of savings and the higher rate allowance at £12,500.',
    sections: [
      {
        h2: 'The three allowances, in the order HMRC uses them',
        list: [
          'Your personal allowance, if wages or pension have not used all £12,570 of it.',
          'The starting rate for savings: up to £5,000 of interest tax-free if your other income is under £17,570. Each £1 of other income above £12,570 reduces it by £1.',
          'The Personal Savings Allowance: £1,000, £500 or £0 depending on your tax band, worked out with the interest added to your other income.',
        ],
        body: ['Interest above all of these is taxed at your normal income tax rate: 20%, 40% or 45%.'],
      },
      {
        h2: 'How much you can have saved before tax is due',
        body: ['The balance at which interest reaches the Personal Savings Allowance, at different rates, outside an ISA. Rates are illustrative; use your own account\'s rate.'],
        table: {
          headers: ['Interest rate', 'Basic rate taxpayer (£1,000)', 'Higher rate taxpayer (£500)'],
          rows: [
            ['3%', '£33,333', '£16,667'],
            ['4%', '£25,000', '£12,500'],
            ['4.5%', '£22,222', '£11,111'],
            ['5%', '£20,000', '£10,000'],
          ],
          note: 'Additional rate taxpayers have no Personal Savings Allowance, so all interest outside an ISA is taxable.',
        },
      },
      {
        h2: 'Tax on £1,800 of interest',
        body: ['£40,000 earning 4.5% pays £1,800 a year. What that costs depends entirely on your other income.'],
        table: {
          headers: ['Other income', 'Allowances that apply', 'Tax on the interest'],
          rows: [
            ['£14,000 wages', 'Starting rate £3,570 left, plus £1,000', '£0'],
            ['£35,000 wages', '£1,000 Personal Savings Allowance', '£160'],
            ['£60,000 wages', '£500 Personal Savings Allowance', '£520'],
            ['£130,000 wages', 'None', '£810'],
          ],
          note: 'GOV.UK\'s own example: a basic rate taxpayer with £1,300 of interest pays 20% on the £300 above £1,000, which is £60.',
        },
      },
      {
        h2: 'How HMRC collects it',
        body: [
          'You usually do not have to do anything. After 5 April your bank tells HMRC how much interest you earned. If tax is due and you are employed or get a pension, GOV.UK says HMRC sends a tax calculation, usually between June and the end of November, and collects the tax through your tax code. Your code may also include an estimate of this year\'s interest, based on last year\'s.',
          'If you already file Self Assessment, interest goes on your return. If your interest is over £10,000, you must report it through Self Assessment. If you owe tax and have not heard from HMRC by the end of November, GOV.UK says you must contact them.',
        ],
      },
      {
        h2: 'Keeping interest out of tax',
        list: [
          'Cash ISAs and stocks and shares ISAs: interest and growth are not taxed, up to £20,000 paid in each tax year.',
          'Joint accounts: HMRC splits the interest equally, so each holder uses their own allowance on half.',
          'Couples can hold savings in the name of the partner with the larger unused allowance.',
          'If HMRC\'s estimate of your interest is too high, you can ask them to update it and get a new tax code.',
        ],
      },
    ],
    related: ['how-much-can-i-earn-before-40-percent-tax-uk', 'how-compound-interest-works'],
  },

  {
    slug: 'how-much-tax-on-a-second-job-uk',
    title: 'How Much Tax Will I Pay on a Second Job? BR, D0 and the NI Saving (2026/27) | JoinCalc',
    h1: 'How Much Tax Will I Pay on a Second Job?',
    description: 'A second job is usually taxed at 20% from the first pound under code BR, or 40% under D0. But NI is worked out per job, so £10,000 on the side can cost £800 less NI than the same pay in one job.',
    keywords: 'how much tax on second job uk, second job tax code br, do i pay national insurance on second job, second job tax calculator, two jobs personal allowance',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check your main job' },
    intro: 'You pay the same income tax on a second job as on any other pay, but it usually feels higher because your £12,570 personal allowance is already used by your main job. HMRC\'s guidance says the second job then normally gets code BR, taxed at 20% from the first pound, or D0 at 40% if your total income puts you in the higher rate band. National Insurance works the other way round: each job is assessed on its own, so a second job often carries little or no NI at all.',
    sections: [
      {
        h2: 'Why the second job has no tax-free pay',
        body: [
          'GOV.UK is explicit that you only get one personal allowance a year, however many jobs you have, and that it is usually allocated to the job that pays the most. Everything from the other job is then taxable. If your main job pays less than £12,570, the unused part can be moved to the second job; GOV.UK\'s own example has jobs paying £8,000 and £7,000, where £4,570 of allowance moves across and the second job pays £486 a year.',
          'When you start a second job you will not have a P45 from your first one. GOV.UK says you fill in a starter checklist instead, and ticking that you already have another job is what lets payroll use the right code from your first payday.',
        ],
      },
      {
        h2: 'What a second job actually costs',
        body: ['Income tax and employee National Insurance on the second job for a year, 2026/27, England, Wales and Northern Ireland. "NI if it were one job" is the extra NI the same pay would cost if your main employer paid it instead.'],
        table: {
          headers: ['Main job', 'Second job', 'Code on second job', 'Tax on second job', 'NI on second job', 'NI if it were one job'],
          rows: [
            ['£30,000', '£5,000', 'BR', '£1,000', '£0', '£400'],
            ['£30,000', '£10,000', 'BR', '£2,000', '£0', '£800'],
            ['£30,000', '£15,000', 'BR', '£3,000', '£194', '£1,200'],
            ['£45,000', '£10,000', 'BR', '£2,000 through payroll, £2,946 due', '£0', '£516'],
            ['£55,000', '£10,000', 'D0', '£4,000', '£0', '£200'],
          ],
          note: 'NI on a job is 8% of its pay between £12,570 and £50,270 a year, worked out for that job alone. A second job paying under £12,570 a year, about £242 a week, has no employee NI.',
        },
      },
      {
        h2: 'The £45,000 row: when BR is not enough',
        body: [
          'A £45,000 salary leaves £5,270 of the basic rate band. A £10,000 second job fills that and runs £4,730 into the 40% band, so the true extra tax is £2,946. A BR code only takes 20% of all of it, £2,000, leaving about £946 unpaid.',
          'GOV.UK says HMRC checks the total tax across all your jobs after the tax year ends. Underpaid tax like this is normally collected by lowering your tax-free amount the following year, or HMRC may change a code to D0 or adjust your main job\'s code during the year. If your combined pay is close to £50,270, setting aside the difference avoids a surprise.',
        ],
      },
      {
        h2: 'The NI advantage, and its limits',
        body: [
          'Because each job has its own NI threshold, splitting the same total pay across two employers can mean less NI. £30,000 plus £10,000 costs £800 less NI than £40,000 from one employer. It is a side effect of the rules, not a reason to take a job, and it applies to employment only: self-employed side income is assessed separately for Class 4 NI on its own profits.',
          'GOV.UK says pay between £129 and £242 a week from one job is treated as if NI had been paid, so it still counts towards your State Pension. Below £129 a week it does not, and the test is applied job by job.',
        ],
      },
      {
        h2: 'If you think the code is wrong',
        list: [
          'Check each job\'s code in your personal tax account or the HMRC app.',
          'If your main job pays less than £12,570 and your hours vary, GOV.UK suggests contacting HMRC to see if your allowance can be split between jobs.',
          'When you leave one of the jobs, tell HMRC through the same account so the remaining job gets your allowance back.',
        ],
      },
    ],
    related: ['why-is-my-tax-code-br-0t-or-lower-than-1257l', 'how-is-national-insurance-calculated-uk'],
  },

  {
    slug: 'why-is-my-tax-code-br-0t-or-lower-than-1257l',
    title: 'Why Is My Tax Code BR, 0T, K or Not 1257L? What Each Costs a Month | JoinCalc',
    h1: 'Why Is My Tax Code BR, 0T, K, or Not 1257L?',
    description: 'On a £30,000 job, 1257L takes £290.50 a month in tax. BR or 0T takes £500 and D0 takes £1,000. What each code means, why HMRC gave it to you, and what to do if it is wrong.',
    keywords: 'why is my tax code br, why is my tax code 0t, why is my tax code not 1257l, why is my tax code so low, tax code k meaning, tax code 1263l',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check what your pay should be' },
    intro: 'Most people with one job have the tax code 1257L, which gives them the standard £12,570 tax-free. Anything else on your payslip means HMRC or your employer has applied a different rule to that job. Some codes are right and cost you nothing extra over the year. Others are wrong and can take hundreds of pounds a month too much. The difference is easy to see once you know what each one does to a normal payslip.',
    sections: [
      {
        h2: 'What each code does to a £30,000 job',
        body: ['Income tax a month on steady pay of £2,500, England, Wales or Northern Ireland, 2026/27. National Insurance is not affected by your tax code.'],
        table: {
          headers: ['Code', 'What GOV.UK says it means', 'Tax a month'],
          rows: [
            ['1257L', 'Standard personal allowance', '£290.50'],
            ['1383M', 'You received Marriage Allowance from your partner', '£269.50'],
            ['1263L', 'Allowance slightly above standard, usually an allowed job expense', '£289.50'],
            ['1231L', 'Allowance cut by £260, for example to collect tax you underpaid last year', '£294.83'],
            ['1100L', 'Allowance cut by £1,570, for example for a company benefit', '£316.67'],
            ['BR', 'All pay from this job taxed at 20%, normally a second job or pension', '£500.00'],
            ['0T', 'No tax-free pay on this job, or a new job without your details yet', '£500.00'],
            ['D0', 'All pay from this job taxed at 40%, for a second job of a higher-rate taxpayer', '£1,000.00'],
            ['K475', 'You owe tax on £4,750 more than your allowance covers', '£579.17'],
          ],
          note: 'BR and 0T give the same answer here only because £30,000 sits inside the basic rate band. On a higher salary 0T pushes part of the pay into 40%; BR never does.',
        },
      },
      {
        h2: 'Why the number is lower than 1257',
        body: [
          'The number is your tax-free pay for this job with the last digit dropped. HMRC starts at £12,570 and takes off anything it wants to tax through your wages: taxable benefits such as a company car or medical insurance, untaxed income such as some savings interest or rental profit, and tax you underpaid in an earlier year.',
          'Underpaid tax is collected by shrinking the allowance. To collect £52 from a basic rate taxpayer, HMRC removes £260 of allowance, because 20% of £260 is £52. That is how you end up with an odd code like 1231L. It goes back to normal the next April.',
        ],
      },
      {
        h2: 'Why the number is higher than 1257',
        body: ['A higher number means extra tax-free pay. M is the most common reason: your partner transferred £1,260 of their allowance to you under Marriage Allowance. Small increases, such as 1263L, usually mean HMRC has allowed a work expense you claimed, for example for tools or a uniform you have to clean yourself.'],
      },
      {
        h2: 'BR and 0T: right on a second job, wrong on your main one',
        body: [
          'If you have two jobs, your £12,570 can only be used once, so the second job usually gets BR and is taxed at 20% from the first pound. That is correct and costs you nothing over the year.',
          'The same code on your only or main job is a mistake that costs about £210 a month on £30,000. It usually happens when you start a job without a P45 or switch which job is your main one. GOV.UK says HMRC usually updates a new starter\'s code within 35 days. If it has not, change it in your personal tax account or the HMRC app, and the overpaid tax comes back through payroll.',
        ],
      },
      {
        h2: 'K codes',
        body: ['A K code means the things HMRC is taxing through your pay are worth more than your whole allowance, so instead of tax-free pay you get extra taxable pay. GOV.UK lists the usual causes: tax owed from an earlier year, the State Pension or taxable benefits being collected through a job or private pension, company benefits, and savings interest above your Personal Savings Allowance. By law an employer cannot take more than half your pre-tax pay in tax under a K code.'],
      },
      {
        h2: 'Checking yours',
        list: [
          'Look at your latest payslip and find the code. Note whether it ends in W1, M1, X or says NONCUM: those are emergency codes.',
          'Sign in to your personal tax account on GOV.UK or the HMRC app. It shows each job\'s code and how HMRC worked it out.',
          'If a benefit has ended or the wrong job has your allowance, update it there. Corrections on a normal cumulative code are refunded through your next payslips.',
        ],
      },
    ],
    related: ['how-to-calculate-take-home-pay-uk', 'is-marriage-allowance-worth-it-uk'],
  },

  {
    slug: 'is-marriage-allowance-worth-it-uk',
    title: 'Is Marriage Allowance Worth It? £252 a Year, Up to £1,260 Backdated (2026/27) | JoinCalc',
    h1: 'Is Marriage Allowance Worth It?',
    description: 'Marriage Allowance saves a couple up to £252 a year, and you can backdate it to April 2022, so a first claim can be worth £1,260. When it pays the full amount, when it pays less, and when it is worth nothing.',
    keywords: 'is marriage allowance worth it, how much does marriage allowance save, marriage allowance backdated, how does marriage allowance work uk, marriage tax allowance 2026',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check each partner\'s tax' },
    intro: 'Marriage Allowance lets the lower earner in a married couple or civil partnership hand £1,260 of their personal allowance to the other. GOV.UK puts the saving at up to £252 a year. For couples where one earns little or nothing and the other is a basic rate taxpayer, it is close to free money, and HMRC will pay the missed years too. It stops being worth anything at two specific income levels.',
    sections: [
      {
        h2: 'Who qualifies',
        list: [
          'You are married or in a civil partnership. Living together is not enough.',
          'The lower earner has income below their personal allowance, normally £12,570.',
          'The higher earner pays income tax at the basic rate only, which usually means income between £12,571 and £50,270. In Scotland the limit is £43,662.',
          'Either of you can be receiving a pension or living abroad, as long as you get a personal allowance.',
        ],
      },
      {
        h2: 'How much you save depends on the lower earner\'s income',
        body: ['Giving away £1,260 of allowance leaves the lower earner with £11,310. If their income is above that, they start paying 20% on the excess, which eats into the couple\'s saving. GOV.UK\'s own example is a lower earner on £11,500, where the couple saves £214 instead of £252.'],
        table: {
          headers: ['Lower earner\'s income', 'Couple saves a year'],
          rows: [
            ['Up to £11,310', '£252'],
            ['£11,500', '£214'],
            ['£11,800', '£154'],
            ['£12,000', '£114'],
            ['£12,300', '£54'],
            ['£12,570 or more', 'Nothing'],
          ],
          note: 'Assumes the higher earner has at least £13,830 of income, so the full £1,260 reduces their tax.',
        },
      },
      {
        h2: 'The other edge: a higher earner on a low income',
        body: ['The transfer only helps if the higher earner has £1,260 of taxable income for it to cover. On £13,000 they pay tax on £430, so the saving is £86. The full £252 needs at least £13,830. Above £50,270 the claim is not allowed at all.'],
      },
      {
        h2: 'Backdating is where most of the money is',
        body: [
          'GOV.UK says you can backdate a claim to 6 April 2022 for any year you were eligible. The transfer was £1,260 in each of those years, so a couple who qualified throughout can get up to £1,008 for 2022/23 to 2025/26, plus £252 for 2026/27: £1,260 in all.',
          'Each year that passes, the oldest year falls out of the window. Waiting a year to claim costs one year of backdating.',
        ],
      },
      {
        h2: 'Things that catch people out',
        list: [
          'The lower earner should make the claim, online on GOV.UK. It renews each year automatically until you cancel it or stop qualifying.',
          'If the lower earner has savings interest or dividends, check their total income, not just wages, before claiming.',
          'If either of you was born before 6 April 1935, Married Couple\'s Allowance is usually worth more, and you cannot have both.',
          'Divorce, separation or bereavement ends it; tell HMRC.',
        ],
      },
    ],
    related: ['how-much-can-i-earn-before-40-percent-tax-uk', 'how-to-calculate-take-home-pay-uk'],
  },

  {
    slug: 'stamp-duty-on-every-house-price-uk-2026',
    title: 'How Much Stamp Duty on £300k, £350k, £400k? Every Price, 2026 | JoinCalc',
    h1: 'How Much Stamp Duty Will I Pay? Every Common Price From £100k to £2m',
    description: 'Stamp duty on £300,000 is £5,000, on £350,000 £7,500, on £400,000 £10,000. A full table for home movers, first-time buyers and second homes in England and Northern Ireland.',
    keywords: 'how much stamp duty on 300k, stamp duty on 350000, how much stamp duty on 400k, stamp duty on 500k, stamp duty table 2026',
    updated: 'December 2026',
    source: 'HMRC',
    readMins: 6,
    tool: { path: '/stamp-duty', label: 'Stamp Duty Calculator', cta: 'Price not in the table? Enter it here' },
    intro: 'Most people searching for stamp duty want one number: the bill on the price they are looking at. So the table comes first: twenty-seven prices, three kinds of buyer. After it are the three places where the rules make the bill jump. All figures are for England and Northern Ireland at the rates in force since 1 April 2025. Scotland and Wales have their own taxes and are not covered.',
    sections: [
      {
        h2: 'Stamp duty by price',
        body: ['Home mover means you are buying your only home and have owned one before. First-time buyer means neither you nor anyone buying with you has ever owned a home anywhere. Additional property covers second homes and buy-to-let, where a 5% surcharge applies to the whole price.'],
        table: {
          headers: ['Price', 'Home mover', 'First-time buyer', 'Additional property'],
          rows: [
            ['£100,000', '£0', '£0', '£5,000'],
            ['£130,000', '£100', '£0', '£6,600'],
            ['£160,000', '£700', '£0', '£8,700'],
            ['£180,000', '£1,100', '£0', '£10,100'],
            ['£220,000', '£1,900', '£0', '£12,900'],
            ['£250,000', '£2,500', '£0', '£15,000'],
            ['£270,000', '£3,500', '£0', '£17,000'],
            ['£275,000', '£3,750', '£0', '£17,500'],
            ['£285,000', '£4,250', '£0', '£18,500'],
            ['£300,000', '£5,000', '£0', '£20,000'],
            ['£310,000', '£5,500', '£500', '£21,000'],
            ['£320,000', '£6,000', '£1,000', '£22,000'],
            ['£325,000', '£6,250', '£1,250', '£22,500'],
            ['£350,000', '£7,500', '£2,500', '£25,000'],
            ['£400,000', '£10,000', '£5,000', '£30,000'],
            ['£425,000', '£11,250', '£6,250', '£32,500'],
            ['£450,000', '£12,500', '£7,500', '£35,000'],
            ['£500,000', '£15,000', '£10,000', '£40,000'],
            ['£550,000', '£17,500', '£17,500', '£45,000'],
            ['£600,000', '£20,000', '£20,000', '£50,000'],
            ['£750,000', '£27,500', '£27,500', '£65,000'],
            ['£800,000', '£30,000', '£30,000', '£70,000'],
            ['£900,000', '£35,000', '£35,000', '£80,000'],
            ['£1,000,000', '£43,750', '£43,750', '£93,750'],
            ['£1,100,000', '£53,750', '£53,750', '£108,750'],
            ['£1,500,000', '£93,750', '£93,750', '£168,750'],
            ['£2,000,000', '£153,750', '£153,750', '£253,750'],
          ],
          note: 'Buyers who are not UK resident pay a further 2% of the price on top of every column.',
        },
      },
      {
        h2: 'How the home mover figure is worked out',
        body: [
          'Stamp duty is charged in slices. Nothing on the first £125,000, 2% on the part from £125,001 to £250,000, 5% from £250,001 to £925,000, 10% from £925,001 to £1.5 million and 12% above that.',
          'Take £350,000. The first £125,000 is free. The next £125,000 at 2% is £2,500. The last £100,000 at 5% is £5,000. Total £7,500. That is 2.1% of the price, not 5%, which is why multiplying the price by the top rate always gives too high an answer.',
        ],
      },
      {
        h2: 'The £500,000 cliff for first-time buyers',
        body: [
          'First-time buyers pay nothing up to £300,000 and 5% on the part between £300,000 and £500,000. Above £500,000 the relief is not reduced, it is removed completely, and the normal home mover rates apply to the whole price.',
          'So a first-time buyer at £500,000 pays £10,000, and at £500,001 pays £15,000. One extra pound costs £5,000. If you are a first-time buyer negotiating just above £500,000, getting the price to £500,000 exactly is worth more than the price cut itself. It is also why the first-time buyer and home mover columns are identical from £550,000 up.',
        ],
      },
      {
        h2: 'Where the rate jumps',
        list: [
          'At £125,000 home movers start paying, at 2% on the excess. A £130,000 home costs £100.',
          'At £250,000 the rate on each extra pound rises from 2% to 5%. Between £250,000 and £300,000 the bill doubles from £2,500 to £5,000.',
          'At £925,000 the marginal rate becomes 10%, so the bill rises £10,000 between £1,000,000 and £1,100,000, twice the £5,000 rise between £800,000 and £900,000.',
          'The 5% additional-property surcharge applies from the first pound, so even a £100,000 buy-to-let pays £5,000.',
        ],
      },
      {
        h2: 'Things that change the bill',
        list: [
          'Buying with someone who has owned a home before means neither of you gets first-time buyer relief.',
          'If you buy a new home before selling your old one, you usually pay the additional property rate and can claim the surcharge back if you sell the old home within three years.',
          'Stamp duty is due within 14 days of completion. Your solicitor normally files the return and pays it from your funds.',
          'Scotland charges Land and Buildings Transaction Tax and Wales charges Land Transaction Tax, with different bands.',
        ],
      },
    ],
    faq: [
      { q: 'How much stamp duty will I pay on £300,000?', a: '£5,000 if you are a home mover, nothing if you are a first-time buyer, and £20,000 if it is an additional property. That is for England and Northern Ireland.' },
      { q: 'How much stamp duty on £400,000?', a: '£10,000 for a home mover, £5,000 for a first-time buyer and £30,000 for an additional property.' },
      { q: 'How much stamp duty on £500,000?', a: '£15,000 for a home mover and £10,000 for a first-time buyer. One pound more and the first-time buyer bill becomes £15,000, because relief stops above £500,000.' },
      { q: 'Is stamp duty paid on the whole price?', a: 'No. Except for the additional property surcharge, each rate applies only to the slice of the price inside its band.' },
    ],
    related: ['how-is-stamp-duty-calculated-uk', 'how-much-can-i-borrow-for-a-mortgage'],
  },

  {
    slug: 'uk-marginal-tax-rate-by-income-2026',
    title: 'Your Real Marginal Tax Rate in the UK, 2026/27 | JoinCalc',
    h1: 'What Is Your Real Marginal Tax Rate in the UK? (2026/27)',
    description: 'On a pay rise you keep 72p in the pound on most salaries, 58p above £50,270, 38p between £100,000 and £125,140, and less with a student loan. The full table, worked out.',
    keywords: 'marginal tax rate uk 2026, 62% tax trap, how much of a pay rise do i keep, 60% tax band uk, marginal rate student loan',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 7,
    tool: { path: '/pay-rise', label: 'Pay Rise Calculator', cta: 'Check how much of your own pay rise you would keep' },
    intro: 'The headline rates, 20%, 40% and 45%, are not what the next pound you earn is taxed at. National Insurance sits on top, the personal allowance disappears between £100,000 and £125,140, and a student loan adds another 9%. Put together, the rate on your next pound ranges from 0% to 71% depending on where you sit.',
    sections: [
      {
        h2: 'The table',
        body: ['Each figure is the share of an extra £1,000 of gross pay that goes to income tax, employee National Insurance and, where marked, a Plan 2 student loan. I worked them out by running the same engine the salary calculator uses, adding £1,000 at each income and comparing take-home pay. They assume a standard 1257L tax code and England, Wales or Northern Ireland rates. Scottish bands differ and are not modelled here.'],
        table: {
          headers: ['Income band', 'No student loan', 'With Plan 2 loan'],
          rows: [
            ['Up to £12,570', '0%', '0% (loan starts at £29,385)'],
            ['£12,570 to £29,385', '28%', '28%'],
            ['£29,385 to £50,270', '28%', '37%'],
            ['£50,270 to £100,000', '42%', '51%'],
            ['£100,000 to £125,140', '62%', '71%'],
            ['Above £125,140', '47%', '56%'],
          ],
          note: '28% is 20% income tax plus 8% NI. 42% is 40% plus 2% NI. Plan 2 adds 9% of earnings above £29,385.',
        },
      },
      {
        h2: 'Why it jumps at £50,270',
        body: [
          'Two things change at once at £50,270. Income tax steps from 20% to 40%, which adds 20 points. Employee National Insurance falls from 8% to 2%, which takes six off. The net move is 14 points, from 28% to 42%. That is why a person on £49,500 who gets a £1,000 rise keeps £720, and someone on £52,000 who gets the same £1,000 keeps £580.',
          'Inside the £50,270 band itself the change is gradual in practice, because the first rise only partly crosses the line. Moving from £50,000 to £51,000, for example, puts £270 of the extra money below the line and £730 above it, so the blended rate is 38.3%, not 42%.',
        ],
      },
      {
        h2: 'The £100,000 to £125,140 band',
        body: [
          'GOV.UK states the rule plainly: the personal allowance goes down by £1 for every £2 of adjusted net income above £100,000, and is zero from £125,140. So each extra £2 you earn costs you £1 of allowance. That £1 would have been tax-free and now is taxed at 40%.',
          'The arithmetic: you pay 40% on the extra £2, which is 80p, and 40% on the £1 of allowance you lose, which is 40p. Together that is £1.20 of tax on £2, or 60%. Add 2% National Insurance and you reach 62%. With a Plan 2 loan it is 71%.',
          'At £110,000 the allowance has shrunk to £7,570 and the income tax bill is £33,432. At £125,140 the allowance is gone, and from there each extra pound is taxed at 45% plus 2%, so the rate drops back to 47%. This is the only place on the curve where earning more makes the next pound cheaper.',
        ],
      },
      {
        h2: 'What it means in pounds',
        list: [
          'A £2,000 rise at £45,000 leaves you £1,440 better off, or £1,260 with a Plan 2 loan.',
          'The same rise at £60,000 leaves £1,160, or £980 with the loan.',
          'At £110,000 it leaves £760, or £580 with the loan.',
          'A pay rise from £100,000 to £125,140 raises take-home pay by about £9,500 on £25,140 of extra gross pay.',
        ],
      },
      {
        h2: 'Getting out of the 62% band',
        body: [
          'Pension contributions reduce the income the allowance is measured against. If you earn £110,000 and pay £10,000 into a pension through salary sacrifice, your income for these purposes is £100,000, the full allowance is restored, and your take-home pay falls from £72,357 to £68,557. That is a drop of £3,800 for £10,000 going into your pension, a cost of 38p per pound. The article on what a pension contribution really costs has the full comparison.',
          'Charitable donations under Gift Aid and some other reliefs also reduce adjusted net income. Which one suits you depends on whether you want the money in a pension, with the access limits that come with it, or given away.',
        ],
      },
      {
        h2: 'Limits of these numbers',
        body: ['These are marginal rates on pay from a single employment. Rental income, savings interest, dividends and capital gains have their own rates and stack on top. Employer National Insurance is not included because it is paid by the employer, though it is part of the true cost of your pay to them. Check your own tax code on your payslip before relying on any figure here.'],
      },
    ],
    faq: [
      { q: 'Why is the tax rate between £100,000 and £125,140 effectively 62%?', a: 'Your personal allowance falls by £1 for every £2 you earn above £100,000. Losing that £1 of allowance means paying 40% on it, on top of 40% on the £2 itself. That is 60% before 2% employee National Insurance.' },
      { q: 'Does a student loan really add 9% to my marginal rate?', a: 'Yes, on earnings above your plan threshold. For Plan 2 the threshold is £29,385 in 2026/27, so every extra pound above it carries a further 9p of repayment. It stops when the loan is cleared or written off.' },
      { q: 'Is it worth turning down a pay rise to avoid the 60% trap?', a: 'Almost never. Even in the 62% band you keep 38p of each extra pound. A better move is to redirect some of the rise into a pension or salary sacrifice, which can bring income back under £100,000.' },
    ],
    related: ['how-much-can-i-earn-before-40-percent-tax-uk', 'what-does-1000-in-your-pension-really-cost-uk'],
  },

  {
    slug: 'what-does-1000-in-your-pension-really-cost-uk',
    title: 'What Does £1,000 Into Your Pension Really Cost You? (UK 2026/27) | JoinCalc',
    h1: 'What Does £1,000 Into Your Pension Really Cost You?',
    description: 'A £1,000 pension contribution costs a basic-rate taxpayer £720 through salary sacrifice, £580 above £50,270 and as little as £380 between £100,000 and £125,140.',
    keywords: 'pension contribution cost uk, salary sacrifice vs relief at source, pension tax relief 40% claim, how much does 1000 pension cost take home',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 7,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Enter a pension contribution and see your take-home pay change' },
    intro: 'When you put £1,000 into your pension, your pay packet does not fall by £1,000. It falls by less, and how much less depends on your income and on how the pension is set up. It depends on your income and on how your pension is set up, and the spread is wider than most people assume: from £800 down to £380 for the same £1,000.',
    sections: [
      {
        h2: 'The three ways relief works',
        body: [
          'GOV.UK describes two automatic routes. In a net pay arrangement your employer takes the contribution from your pay before deducting income tax. In relief at source, you pay from your take-home pay and your pension provider claims 20% basic-rate relief from the government and adds it to the pot. Higher-rate relief on top of that is not automatic under relief at source: GOV.UK says you claim the extra through a Self Assessment return or by contacting HMRC.',
          'Salary sacrifice is a third route, and it is a change to your contract rather than a tax rule. You agree to be paid less and your employer pays the difference into the pension. Because your pay is lower, both income tax and National Insurance are calculated on less. GOV.UK says such arrangements can reduce the cash earnings on which National Insurance contributions are charged, and notes that HMRC treats arrangements where staff can swap back and forth as not qualifying for the advantage.',
        ],
      },
      {
        h2: 'What £1,000 costs in take-home pay',
        body: ['Figures are for 2026/27, England, Wales and Northern Ireland, standard tax code, no student loan. The salary sacrifice column saves income tax and employee NI. The relief at source and net pay column saves income tax only; NI is still charged on the full pay.'],
        table: {
          headers: ['Salary', 'Salary sacrifice', 'Relief at source or net pay'],
          rows: [
            ['£25,000', '£720', '£800'],
            ['£40,000', '£720', '£800'],
            ['£50,000', '£720', '£800'],
            ['£60,000', '£580', '£600'],
            ['£80,000', '£580', '£600'],
            ['£100,000', '£580', '£600'],
            ['£105,000', '£380', '£400'],
            ['£120,000', '£380', '£400'],
          ],
          note: 'Relief at source assumes the higher-rate relief is claimed. Without the claim, the cost at £60,000 and above is £800, not £600.',
        },
      },
      {
        h2: 'Reading the table',
        list: [
          'Up to £50,270 the cost is £720 by salary sacrifice. You save 20% income tax and 8% NI, so £280 of the £1,000 never leaves the system.',
          'Between £50,270 and £100,000 the saving is 40% income tax plus 2% NI, which leaves £580.',
          'Between £100,000 and £125,140 the contribution also pulls your income back toward £100,000, restoring allowance. That stacks another 20 points on top of 42, and the cost drops to £380 per £1,000.',
          'The difference between the two columns is the NI. It is £20 per £1,000 above £50,270 and £80 below it, which is why salary sacrifice matters more for basic-rate earners than most people expect.',
        ],
      },
      {
        h2: 'A worked example at £110,000',
        body: [
          'With no pension contribution, take-home pay after income tax and NI is £72,357. Pay £10,000 into a pension by salary sacrifice and take-home pay is £68,557. That is a fall of £3,800 for £10,000 going in, so the pension gets £10,000 and your pay packet loses 38%. The rest is tax you no longer pay because your adjusted income is £100,000 and your full personal allowance is back.',
        ],
      },
      {
        h2: 'Things to check before you sacrifice',
        list: [
          'Lower contractual pay can affect things calculated from salary, such as some mortgage affordability checks, life cover multiples and statutory pay. GOV.UK notes employers often use a notional pay figure so workers are not disadvantaged, but not all do. Ask yours.',
          'Salary sacrifice cannot take your pay below the National Minimum Wage. GOV.UK covers this in its salary sacrifice guidance for employers.',
          'The money is locked until minimum pension age. A cost of 58p per pound sounds cheap, but it is not available for a deposit.',
          'A student loan repayment is calculated on earnings, so salary sacrifice also reduces it. A personal pension under relief at source does not.',
        ],
      },
    ],
    faq: [
      { q: 'Is salary sacrifice always better than a normal pension contribution?', a: 'It saves National Insurance as well as income tax, so it costs you less. The trade-off is a lower contractual salary, which can affect borrowing, some employee benefits and statutory pay. It also needs your employer to offer it.' },
      { q: 'Do I get higher-rate pension relief automatically?', a: 'It depends on the scheme. A net pay arrangement gives you relief at your top rate through payroll. In relief at source the provider claims 20% only, and GOV.UK says higher earners claim the rest through Self Assessment or by contacting HMRC.' },
      { q: 'How much can I pay into a pension and still get tax relief?', a: 'GOV.UK says you can get tax relief on contributions worth up to 100% of your annual earnings, subject to the annual allowance. Check the current allowance on GOV.UK before contributing a large sum.' },
    ],
    related: ['uk-marginal-tax-rate-by-income-2026', 'how-to-calculate-take-home-pay-uk'],
  },

  {
    slug: 'take-home-pay-on-30k-40k-50k-60k-uk-2026',
    title: 'Take-Home Pay on £30k to £100k in the UK, 2026/27 | JoinCalc',
    h1: 'Take-Home Pay on £30,000 to £100,000 in the UK (2026/27)',
    description: 'Annual and monthly take-home pay after income tax and National Insurance at ten salaries from £25,000 to £100,000, with and without a Plan 2 student loan.',
    keywords: 'take home pay 30000 uk, take home pay 50000 uk 2026, 60k after tax uk, monthly take home pay uk table, salary after tax 2026/27',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Work out take-home pay for your own salary' },
    intro: 'What lands in your bank account at ten common salaries in 2026/27, with income tax and National Insurance split out. The interesting part is not any single row but how fast the share you keep falls as pay goes up.',
    sections: [
      {
        h2: 'Take-home pay by salary',
        body: ['Employee deductions only: income tax and Class 1 National Insurance, with a standard 1257L code, England, Wales and Northern Ireland bands, no pension and no benefits in kind. The right-hand columns repeat the calculation with a Plan 2 student loan.'],
        table: {
          headers: ['Salary', 'Income tax', 'NI', 'Take-home a year', 'A month', 'A month with Plan 2'],
          rows: [
            ['£25,000', '£2,486', '£994', '£21,520', '£1,793', '£1,793'],
            ['£30,000', '£3,486', '£1,394', '£25,120', '£2,093', '£2,089'],
            ['£35,000', '£4,486', '£1,794', '£28,720', '£2,393', '£2,351'],
            ['£40,000', '£5,486', '£2,194', '£32,320', '£2,693', '£2,614'],
            ['£45,000', '£6,486', '£2,594', '£35,920', '£2,993', '£2,876'],
            ['£50,000', '£7,486', '£2,994', '£39,520', '£3,293', '£3,139'],
            ['£60,000', '£11,432', '£3,211', '£45,357', '£3,780', '£3,550'],
            ['£70,000', '£15,432', '£3,411', '£51,157', '£4,263', '£3,959'],
            ['£80,000', '£19,432', '£3,611', '£56,957', '£4,746', '£4,367'],
            ['£100,000', '£27,432', '£4,011', '£68,557', '£5,713', '£5,184'],
          ],
        },
      },
      {
        h2: 'Three things the table shows',
        body: [
          'First, take-home pay as a share of gross falls steadily: 86% at £25,000, 81% at £40,000, 76% at £60,000, 69% at £100,000. The tax system is progressive, but the fall is steeper than the headline rates suggest because of the effects covered in the article on marginal rates.',
          'Second, the step from £50,000 to £60,000 is worth £5,837 after tax, or 58% of the extra £10,000. The same £10,000 between £30,000 and £40,000 is worth £7,200, or 72%. A rise through the £50,270 line is worth about a fifth less than the same rise below it.',
          'Third, the last £20,000 between £80,000 and £100,000 yields £11,600 after tax. That is also 58%, the same as the £50,000 to £60,000 step, because the rate sits at 42% across the whole range.',
        ],
      },
      {
        h2: 'How the figures were produced',
        body: [
          'Each row comes from the same calculation engine as the salary calculator, which applies the 2026/27 rates and thresholds from GOV.UK: personal allowance £12,570, basic rate 20% up to £50,270, higher rate 40% to £125,140, and employee National Insurance of 8% between £12,570 and £50,270 and 2% above. Plan 2 repayments are 9% of earnings above £29,385.',
          'The engine has automated tests that compare its results with figures worked out by hand from those published rules. That is no guarantee it matches your payslip, which is why the next section lists what can differ.',
        ],
      },
      {
        h2: 'Why your payslip may not match',
        list: [
          'A different tax code: if HMRC has adjusted your code for a benefit or underpaid tax, your tax will differ.',
          'Scotland: income tax bands and rates are different, and the table does not use them.',
          'Workplace pension: contributions reduce take-home pay, as the pension article explains.',
          'Pay periods: PAYE calculates tax cumulatively, so a single month can be higher or lower than one twelfth of the annual figure.',
          'Other loans: Plans 1, 4 and 5 and Postgraduate loans have different thresholds. The student loan calculator covers them.',
        ],
      },
    ],
    faq: [
      { q: 'How much is £50,000 a year after tax in the UK?', a: 'For 2026/27, with a standard tax code and no pension or student loan, £39,520 a year, or £3,293 a month. A Plan 2 student loan reduces that to £3,139 a month.' },
      { q: 'How much is £30,000 a year after tax?', a: 'About £25,120 a year, or £2,093 a month, after income tax of £3,486 and National Insurance of £1,394.' },
      { q: 'Why is the monthly figure on my payslip slightly different?', a: 'PAYE works cumulatively across the tax year and rounds in different places, and your tax code or pension scheme may differ from the assumptions here.' },
    ],
    related: ['how-to-calculate-take-home-pay-uk', 'uk-marginal-tax-rate-by-income-2026'],
  },

  {
    slug: 'how-is-stamp-duty-calculated-uk',
    title: 'How Is Stamp Duty Calculated in the UK? 2026 | JoinCalc',
    h1: 'How Is Stamp Duty Calculated in the UK?',
    description: 'A plain-English 2026 guide to how UK Stamp Duty Land Tax (SDLT) is worked out, the bands, first-time buyer relief, the second-home surcharge, and worked examples.',
    keywords: 'how is stamp duty calculated, stamp duty bands 2026, sdlt calculation, first time buyer stamp duty, second home stamp duty surcharge',
    updated: 'June 2026',
    source: "HMRC",
    readMins: 6,
    tool: { path: '/stamp-duty', label: 'Stamp Duty Calculator', cta: 'Calculate your exact stamp duty in seconds' },
    intro: 'Stamp Duty Land Tax (SDLT) is the tax you pay when you buy a home or land in England or Northern Ireland above a certain price. It is not one flat percentage. It is charged in slices, like income tax, which is why multiplying the price by a single rate always overstates it.',
    sections: [
      {
        h2: 'Stamp duty is charged in bands, not all at once',
        body: [
          'Each slice of the price falls into a band, and that band\'s rate applies only to the part of the price inside it.',
          'So if you buy a £300,000 home as a standard buyer, you pay 0% on the first £125,000, 2% on the next £125,000, and 5% only on the final £50,000, not 5% on the whole £300,000.',
        ],
      },
      {
        h2: 'Standard residential stamp duty rates (2026)',
        body: ['These rates apply if you are buying your only home and are not a first-time buyer.'],
        table: {
          headers: ['Portion of price', 'Rate'],
          rows: [
            ['Up to £125,000', '0%'],
            ['£125,001 – £250,000', '2%'],
            ['£250,001 – £925,000', '5%'],
            ['£925,001 – £1,500,000', '10%'],
            ['Above £1,500,000', '12%'],
          ],
          note: 'Rates for England & Northern Ireland. Scotland (LBTT) and Wales (LTT) use different systems.',
        },
      },
      {
        h2: 'Worked example: a £350,000 home',
        list: [
          'First £125,000 at 0% = £0',
          'Next £125,000 (£125k–£250k) at 2% = £2,500',
          'Final £100,000 (£250k–£350k) at 5% = £5,000',
          'Total SDLT = £7,500 (an effective rate of about 2.1%)',
        ],
      },
      {
        h2: 'First-time buyer relief',
        body: [
          'First-time buyers pay no stamp duty on the first £300,000 and 5% on the portion between £300,000 and £500,000. If the property costs more than £500,000 you get no first-time buyer relief at all and pay the standard rates.',
          'For example, a first-time buyer purchasing at £400,000 pays 0% on the first £300,000 and 5% on the remaining £100,000, a total of £5,000.',
        ],
      },
      {
        h2: 'The additional property surcharge',
        body: [
          'If you are buying a second home, a buy-to-let, or any additional residential property, a surcharge of 5 percentage points is added to every band. So the first £125,000 is taxed at 5% (instead of 0%), the next band at 7%, and so on.',
          'If you buy your next home before selling the old one, you pay the surcharge at first and can reclaim it if the old home is sold within three years.',
        ],
      },
    ],
    faq: [
      { q: 'Do first-time buyers pay any stamp duty?', a: 'Not on the first £300,000. Above that you pay 5% on the portion up to £500,000. If the home costs more than £500,000, first-time buyer relief does not apply and standard rates are used.' },
      { q: 'When do I have to pay stamp duty?', a: 'SDLT must be paid to HMRC within 14 days of completion. In practice your solicitor or conveyancer usually files the return and pays it on your behalf from the funds at completion.' },
      { q: 'Is stamp duty different in Scotland and Wales?', a: 'Yes. Scotland uses Land and Buildings Transaction Tax (LBTT) and Wales uses Land Transaction Tax (LTT), each with their own bands. SDLT only applies in England and Northern Ireland.' },
      { q: 'Can I add stamp duty to my mortgage?', a: 'SDLT itself is normally paid in cash at completion, but some buyers borrow slightly more to cover it. Doing so increases your loan-to-value and the total interest you pay over the mortgage term.' },
    ],
    related: ['how-is-national-insurance-calculated-uk', 'how-much-capital-gains-tax-uk'],
  },

  {
    slug: 'how-much-capital-gains-tax-uk',
    title: 'How Much Capital Gains Tax Will I Pay? UK Rates 2025/26 and 2026/27 | JoinCalc',
    h1: 'How Much Capital Gains Tax Will I Pay in the UK?',
    description: 'UK CGT is 18% or 24% after a £3,000 allowance, in both 2025/26 and 2026/27. A £20,000 gain costs £3,060 to £4,080 depending on income. Tables, worked examples and four legal ways to pay less.',
    keywords: 'how much capital gains tax uk, uk cgt rates 2026, capital gains tax rate 2025, cgt allowance 2026/27, capital gains tax on shares uk, cgt on property',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 8,
    tool: { path: '/capital-gains', label: 'Capital Gains Tax Calculator', cta: 'Work out the tax on your own gain' },
    intro: 'Capital Gains Tax is charged on the profit when you sell something that has gone up in value: shares outside an ISA, a second home, crypto, a business. The rates are the same in 2025/26 and 2026/27, 18% and 24%, with a £3,000 tax-free allowance. Which rate you pay depends on your income, and the bill on a given gain can vary by a third between two people.',
    sections: [
      {
        h2: 'The rules in four lines',
        list: [
          'Allowance: the first £3,000 of gains in a tax year is tax-free (£1,500 for most trusts).',
          'Rate: 18% on the part of your gain that fits inside the basic rate band once it is added to your taxable income, 24% on the rest. Residential property and other assets use the same rates.',
          'Business Asset Disposal Relief: qualifying business sales are taxed at 18% from 6 April 2026, up from 14% in 2025/26 and 10% before that.',
          'Your gain is the sale price minus what you paid, and minus costs of buying, selling and improving the asset, such as agent and legal fees or an extension.',
        ],
      },
      {
        h2: 'CGT on common gains, by income',
        body: ['Each cell is the 2026/27 tax on a gain, with the effective rate on the whole gain in brackets. Income means salary or other taxable income before the personal allowance. The 2025/26 figures are identical because the rates and allowance did not change.'],
        table: {
          headers: ['Your income', '£5,000 gain', '£10,000 gain', '£20,000 gain', '£50,000 gain', '£100,000 gain'],
          rows: [
            ['£25,000', '£360 (7.2%)', '£1,260 (12.6%)', '£3,060 (15.3%)', '£9,764 (19.5%)', '£21,764 (21.8%)'],
            ['£40,000', '£360 (7.2%)', '£1,260 (12.6%)', '£3,464 (17.3%)', '£10,664 (21.3%)', '£22,664 (22.7%)'],
            ['£50,000', '£464 (9.3%)', '£1,664 (16.6%)', '£4,064 (20.3%)', '£11,264 (22.5%)', '£23,264 (23.3%)'],
            ['£60,000', '£480 (9.6%)', '£1,680 (16.8%)', '£4,080 (20.4%)', '£11,280 (22.6%)', '£23,280 (23.3%)'],
          ],
          note: 'Assumes the standard personal allowance and no losses or reliefs. Above £100,000 of income the allowance tapers, which this table does not model.',
        },
      },
      {
        h2: 'How the 18% and 24% split works',
        body: [
          'GOV.UK gives its own example: taxable income of £20,000 and gains of £12,600. Take off the £3,000 allowance and £9,600 is taxable. Added to the £20,000 it comes to £29,600, which is inside the £37,700 basic rate band, so all of it is taxed at 18%: £1,728. The calculator on this site returns the same £1,728.',
          'Now someone earning £40,000 with a £20,000 gain. Their taxable income after the personal allowance is £27,430, leaving £10,270 of basic rate band. Of the £17,000 taxable gain, £10,270 is taxed at 18% (£1,849) and £6,730 at 24% (£1,615). Total £3,464.',
          'Once your income is above the higher rate threshold, all gains above the allowance are taxed at 24%, which is why the £50,000 and £60,000 rows are almost the same.',
        ],
      },
      {
        h2: 'Four legal ways to pay less',
        list: [
          'Split a sale across two tax years. Selling half of a £20,000 gain before 5 April and half after uses two allowances. On £40,000 of income that cuts the bill from £3,464 to £2,520.',
          'Use your spouse or civil partner. Transfers between spouses are treated as no gain, no loss, so assets can be moved before sale. If a £60,000 earner splits a £20,000 gain with a partner earning £20,000, the household bill falls from £4,080 to £2,940.',
          'Pay into a personal pension. Contributions to a relief at source pension extend your basic rate band by the gross amount, moving that slice of gain from 24% to 18%. £5,000 gross saves £300 of CGT on top of the income tax relief, if you have gains in that band.',
          'Use an ISA every year. Gains inside a stocks and shares ISA are not taxable at all. Moving investments in (a "Bed and ISA") crystallises gains, so do it in years when you are under the allowance.',
        ],
      },
      {
        h2: 'Selling property: the 60-day rule',
        body: [
          'If you sell UK residential property and there is CGT to pay, for example on a buy-to-let or second home, you must report and pay within 60 days of completion through a UK property account on GOV.UK. This is separate from Self Assessment, and missing the deadline triggers penalties. Your main home is normally exempt under Private Residence Relief.',
        ],
      },
    ],
    faq: [
      { q: 'What is the capital gains tax rate for 2025/26?', a: '18% for gains within the basic rate band and 24% above it, after a £3,000 allowance. The same rates apply in 2026/27.' },
      { q: 'How much CGT will I pay on a £20,000 gain?', a: 'Between £3,060 and £4,080 for most people in 2026/27: £3,060 on £25,000 of income, £3,464 on £40,000 and £4,080 for a higher rate taxpayer.' },
      { q: 'Do I pay CGT when I sell my home?', a: 'Usually not. Private Residence Relief covers your main home for the period you lived in it. Second homes and rental property are taxable.' },
      { q: 'Is CGT on property higher than on shares?', a: 'Not any more. Since 30 October 2024 both have been taxed at 18% and 24%. Property does have the 60-day reporting deadline.' },
    ],
    related: ['uk-marginal-tax-rate-by-income-2026', 'what-does-1000-in-your-pension-really-cost-uk'],
  },

  {
    slug: 'how-is-national-insurance-calculated-uk',
    title: 'How Is National Insurance Calculated? UK 2026/27 | JoinCalc',
    h1: 'How Is National Insurance Calculated in the UK?',
    description: 'A clear 2026/27 guide to UK National Insurance: the £12,570 threshold, the 8% and 2% employee rates, what employers pay, and worked examples of your monthly deduction.',
    keywords: 'how is national insurance calculated, national insurance rates 2026, how much national insurance do i pay, class 1 ni 2026, ni threshold 2026',
    updated: 'December 2026',
    source: "HMRC",
    readMins: 6,
    tool: { path: '/national-insurance', label: 'National Insurance Calculator', cta: 'See your exact National Insurance for 2026/27' },
    intro: 'National Insurance (NI) is a deduction from your pay that builds up your entitlement to the State Pension and certain benefits. Most employees pay Class 1 NI through PAYE. Unlike income tax it is worked out one pay period at a time, which is why a bonus month can cost less NI than you would expect.',
    sections: [
      {
        h2: 'National Insurance is banded, like income tax',
        body: [
          'You pay nothing on earnings below the primary threshold of £12,570 a year. Between £12,570 and the upper earnings limit of £50,270 you pay the main rate of 8%. On anything above £50,270 you pay 2%.',
          'Like income tax, this is sliced: a higher earner pays 8% on the middle band and only 2% on the part above £50,270, not 8% on everything.',
        ],
      },
      {
        h2: 'Employee National Insurance rates (2026/27)',
        table: {
          headers: ['Annual earnings', 'Employee NI rate'],
          rows: [
            ['Up to £12,570', '0%'],
            ['£12,570 – £50,270', '8%'],
            ['Above £50,270', '2%'],
          ],
          note: 'Class 1 (Category A) employee rates. NI is normally calculated per pay period, not annually.',
        },
      },
      {
        h2: 'Worked example: a £35,000 salary',
        list: [
          'Earnings below £12,570 → £0 NI.',
          'Earnings between £12,570 and £35,000 = £22,430, taxed at 8% = about £1,794 per year.',
          'That is roughly £150 a month in National Insurance.',
        ],
      },
      {
        h2: 'National Insurance at common salaries',
        body: ['Employee NI is what comes off your pay. Employer NI is the 15% your employer pays on earnings above £5,000, before any Employment Allowance. Both are 2026/27 annual figures for a steady salary.'],
        table: {
          headers: ['Salary', 'Your NI a year', 'Your NI a month', 'Employer NI', 'Total NI on the job'],
          rows: [
            ['£20,000', '£594', '£50', '£2,250', '£2,844'],
            ['£30,000', '£1,394', '£116', '£3,750', '£5,144'],
            ['£40,000', '£2,194', '£183', '£5,250', '£7,444'],
            ['£50,000', '£2,994', '£250', '£6,750', '£9,744'],
            ['£60,000', '£3,211', '£268', '£8,250', '£11,461'],
            ['£80,000', '£3,611', '£301', '£11,250', '£14,861'],
            ['£100,000', '£4,011', '£334', '£14,250', '£18,261'],
          ],
          note: 'At every salary in the table, your employer pays more NI on your job than you do.',
        },
      },
      {
        h2: 'Why a bonus month can cut your NI',
        body: [
          'Income tax is worked out cumulatively across the tax year. Employee NI is not: each pay period stands alone, with monthly thresholds of £1,048 and £4,189. That changes the answer when pay is uneven.',
          'Take a £36,000 salary, £3,000 a month, plus a £10,000 bonus paid in one month. Worked out over the year, NI on £46,000 would be £2,674. Worked out month by month, as payroll actually does it, the eleven normal months cost £156 each and the bonus month £428, because most of the bonus falls above £4,189 and is charged at 2%. Total £2,145, about £530 less.',
          'It cuts the other way too. A month paid below £1,048 does not let you use the unused part of the threshold later, so irregular low earnings can mean slightly more NI than the annual sum suggests.',
        ],
      },
      {
        h2: 'What your employer pays on top',
        body: [
          'Separately from your own deduction, your employer pays Class 1 NI on your earnings above the secondary threshold of £5,000 at a rate of 15% for 2026/27. This is an employment cost to them and does not come out of your take-home pay, but it is worth knowing about when negotiating salary or working out the true cost of hiring.',
        ],
      },
      {
        h2: 'National Insurance vs income tax',
        body: [
          'NI and income tax are separate deductions with different thresholds, so your payslip shows both. Income tax uses the £12,570 personal allowance and 20% / 40% / 45% bands, while NI uses the 8% / 2% structure above. Your take-home pay is your salary minus both.',
        ],
      },
    ],
    faq: [
      { q: 'How much National Insurance do I pay on £30,000?', a: 'On a £30,000 salary you pay 8% on earnings between £12,570 and £30,000, about £1,394 a year, or roughly £116 a month, for 2026/27.' },
      { q: 'At what salary do you start paying National Insurance?', a: 'You start paying employee National Insurance once your earnings exceed the primary threshold of £12,570 a year (calculated per pay period in practice).' },
      { q: 'Do I pay National Insurance after State Pension age?', a: 'Generally no. Employees stop paying Class 1 NI once they reach State Pension age, even if they keep working, though their employer may still pay employer NI.' },
      { q: 'Does National Insurance count towards my pension?', a: 'Yes. Your NI record determines your entitlement to the State Pension. You typically need around 35 qualifying years for the full new State Pension and at least 10 to get any.' },
    ],
    related: ['how-much-redundancy-pay-uk', 'how-is-stamp-duty-calculated-uk'],
  },

  {
    slug: 'how-much-redundancy-pay-uk',
    title: 'How Much Redundancy Pay Am I Entitled To? Weeks by Age and Service, 2026 | JoinCalc',
    h1: 'How Much Redundancy Pay Am I Entitled To?',
    description: 'A 2026 guide to UK statutory redundancy pay: who qualifies, the age-based formula, the £751 weekly cap, the 20-year limit, and how the first £30,000 is tax-free.',
    keywords: 'how much redundancy pay, statutory redundancy pay 2026, redundancy pay calculator uk, redundancy weekly cap 2026, is redundancy pay taxed',
    updated: 'December 2026',
    source: "GOV.UK",
    readMins: 6,
    tool: { path: '/redundancy', label: 'Redundancy Pay Calculator', cta: 'Work out your statutory redundancy entitlement' },
    intro: 'If you are made redundant after at least two years with an employer, you are usually entitled to statutory redundancy pay. The amount depends on your age, your length of service and your weekly pay, which is capped at £751 for the calculation.',
    sections: [
      {
        h2: 'Who qualifies for statutory redundancy pay',
        body: [
          'You generally qualify if you are an employee with at least two years\' continuous service and you are being genuinely made redundant, that is, your role is no longer needed. Agency workers, the genuinely self-employed and some other groups are treated differently.',
        ],
      },
      {
        h2: 'The age-based formula',
        body: ['Statutory redundancy pay gives you a number of weeks\' pay for each full year of service, based on your age during that year:'],
        table: {
          headers: ['Age during the year of service', "Weeks' pay per year"],
          rows: [
            ['Under 22', 'Half a week'],
            ['22 to 40', 'One week'],
            ['41 and over', 'One and a half weeks'],
          ],
          note: 'A maximum of 20 years of service can be counted.',
        },
      },
      {
        h2: 'The weekly pay cap',
        body: [
          'Your weekly pay is capped for the statutory calculation. For 2026 the cap is £751 a week in England, Wales and Scotland (£749 in Northern Ireland). If you earn more than the cap, the calculation still only uses the capped figure, although your employer may pay more under a contractual or enhanced scheme.',
        ],
      },
      {
        h2: 'Weeks of pay by age and service',
        body: ['Find your age when made redundant and your full years of service. Multiply the weeks by your weekly pay, or by £751 if you earn more than that. The table assumes continuous service up to the redundancy date.'],
        table: {
          headers: ['Age at redundancy', '2 years', '5 years', '10 years', '15 years', '20 years'],
          rows: [
            ['25', '2', '4', '-', '-', '-'],
            ['30', '2', '5', '9', '-', '-'],
            ['35', '2', '5', '10', '14', '-'],
            ['40', '2', '5', '10', '15', '19'],
            ['45', '3', '7', '12', '17', '22'],
            ['50', '3', '7.5', '14.5', '19.5', '24.5'],
            ['55', '3', '7.5', '15', '22', '27'],
            ['60', '3', '7.5', '15', '22.5', '29.5'],
          ],
          note: 'At the £751 cap the most anyone can get is 30 weeks, £22,530, which needs 20 years all aged 41 or over, so age 61 or older.',
        },
      },
      {
        h2: 'Worked example',
        list: [
          'You are 45, with 10 full years of service, earning £900 a week.',
          'Weekly pay is capped at £751.',
          'The years you were 41, 42, 43 and 44 count at 1.5 weeks each, which is 6 weeks. The six years from 35 to 40 count at one week each, another 6. Total 12 weeks.',
          'Statutory redundancy: 12 × £751 = £9,012.',
        ],
      },
      {
        h2: 'How redundancy pay is taxed',
        body: [
          'Genuine statutory and contractual redundancy payments are tax-free up to £30,000. Anything above £30,000 is taxed as income in the normal way. Note that pay in lieu of notice and any outstanding holiday pay are taxed and do not benefit from the £30,000 exemption.',
        ],
      },
    ],
    faq: [
      { q: 'How many years do I need to get redundancy pay?', a: 'You normally need at least two years of continuous employment with the same employer to qualify for statutory redundancy pay.' },
      { q: 'Is redundancy pay taxed in the UK?', a: 'Genuine redundancy payments are tax-free up to £30,000. Any amount above £30,000 is subject to income tax, and items like pay in lieu of notice are taxed separately.' },
      { q: 'What is the maximum statutory redundancy pay?', a: 'With the 2026 cap of £751 a week, 20 years of service and the 1.5-week rate, statutory redundancy is capped at around £22,530, though enhanced employer schemes can pay more.' },
      { q: 'Does my employer have to pay enhanced redundancy?', a: 'No. Enhanced redundancy is only required if it is in your contract or an agreed policy. Otherwise the statutory minimum applies.' },
    ],
    related: ['how-is-national-insurance-calculated-uk', 'how-much-capital-gains-tax-uk'],
  },

  {
    slug: 'how-to-calculate-take-home-pay-uk',
    title: 'How to Calculate Your Take-Home Pay and Check Your Payslip (UK 2026/27) | JoinCalc',
    h1: 'How to Calculate Your Take-Home Pay, and Check Your Payslip Is Right',
    description: 'Work out take-home pay in four steps, with a £35,000 example. Then the tax codes that change it: 1257L, BR, 0T and the emergency codes, and what a wrong code costs a month.',
    keywords: 'how to calculate take home pay uk, check my payslip, tax code 1257L meaning, 0T tax code, emergency tax code M1, why is my tax so high',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 7,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Check your own pay' },
    intro: 'Take-home pay is gross pay minus income tax, National Insurance and anything else your employer deducts, such as a pension or student loan. The sums are simple once you know the bands. The part that catches people out is the tax code, a short string on your payslip that tells payroll how much tax-free pay you get. If it is wrong, every payslip is wrong.',
    sections: [
      {
        h2: 'Four steps, on a £35,000 salary',
        list: [
          'Income tax. Take off the £12,570 personal allowance: £22,430 is taxable. All of it is within the basic rate band, so 20% is £4,486.',
          'National Insurance. 8% of pay between £12,570 and £50,270: £22,430 × 8% = £1,794.',
          'Student loan, if any. On Plan 2, 9% of pay above £29,385: £5,615 × 9% = £505.',
          'Pension, if any. A 5% workplace contribution under a net pay arrangement is £1,750, which also reduces the income tax in step one by £350.',
        ],
        body: ['Without a loan or pension, take-home pay is £35,000 − £4,486 − £1,794 = £28,720 a year, or £2,393 a month. The take-home pay table covers ten common salaries worked out the same way.'],
      },
      {
        h2: 'Reading your tax code',
        body: [
          'GOV.UK explains that the number in your tax code is your tax-free pay with the last digit dropped, and the letter describes your situation. 1257L means £12,570 of tax-free pay, the standard personal allowance, and is the code most people with one job or pension have.',
          'Taxable benefits reduce the number. GOV.UK\'s own example: medical insurance worth £1,570 takes the allowance to £11,000 and the code to 1100L. On £35,000 that adds £314 of tax a year.',
        ],
        table: {
          headers: ['Code', 'What it means', 'Effect on £35,000 a year'],
          rows: [
            ['1257L', 'Standard personal allowance', 'Tax £4,486 a year'],
            ['1100L', 'Allowance cut by £1,570 of benefits', '£314 more tax a year'],
            ['BR', 'All pay from this job taxed at 20%, usual for a second job', '£7,000 if used on your main job, £2,514 too much'],
            ['0T', 'No tax-free pay from this job', 'Also £7,000, £210 a month too much on a main job'],
            ['W1, M1, X or NONCUM', 'Emergency code: each pay period taxed on its own', 'Can over- or under-tax; usually fixed within weeks'],
          ],
          note: 'Codes starting with S use Scottish rates and C the Welsh rates. A K code means you owe tax on benefits worth more than your allowance.',
        },
      },
      {
        h2: 'When a code is likely to be wrong',
        list: [
          'You started a new job without giving your employer a P45. GOV.UK says HMRC usually updates the code within 35 days of your start.',
          'You have two jobs and the allowance is on the wrong one, so your main job is on BR.',
          'A company car or medical insurance has ended but is still in your code.',
          'You started drawing the State Pension or a private pension, which often brings a temporary emergency code.',
        ],
        body: ['You can check and correct your tax code in your personal tax account on GOV.UK. If you have overpaid, the correction normally flows back through payroll over the following months on a cumulative code.'],
      },
    ],
    faq: [
      { q: 'What does tax code 1257L mean?', a: 'That you get the standard £12,570 personal allowance from this job or pension, taxed on the normal cumulative basis. It is the most common code.' },
      { q: 'Why am I on an emergency tax code?', a: 'Usually because your employer did not have your previous pay details when you started, or you started getting benefits or a pension. GOV.UK says it is usually temporary.' },
      { q: 'How much is £35,000 after tax?', a: '£28,720 a year or £2,393 a month in 2026/27, with a 1257L code and no pension or student loan.' },
    ],
    related: ['take-home-pay-on-30k-40k-50k-60k-uk-2026', 'how-is-national-insurance-calculated-uk'],
  },

  {
    slug: 'uk-vat-rates-explained',
    title: 'UK VAT Rates 2026: The 3 Rates, What They Cover and the £90,000 Threshold | JoinCalc',
    h1: 'UK VAT Rates: The Three Rates, the Maths, and the £90,000 Cliff',
    description: 'UK VAT is 20% standard, 5% reduced and 0% zero rate. VAT inside a 20% price is one sixth of it, not 20%. Plus what crossing the £90,000 registration threshold does to a small business.',
    keywords: 'uk vat rate, 3 vat rates uk, what is the vat rate in the uk, how to remove vat uk, vat registration threshold 2026, vat fraction 1/6',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/vat', label: 'VAT Calculator', cta: 'Add or remove VAT from any amount' },
    intro: 'The UK has three VAT rates. Most things are 20%, a short list is 5%, and a longer list is 0%. The 20% rate has applied since 4 January 2011, when it rose from 17.5%. Most people get the arithmetic of removing it wrong, and small businesses near the registration threshold can end up worse off for growing.',
    sections: [
      {
        h2: 'The three rates',
        table: {
          headers: ['Rate', 'VAT', 'Examples from GOV.UK'],
          rows: [
            ['Standard', '20%', 'Most goods and services'],
            ['Reduced', '5%', 'Home energy, children\'s car seats'],
            ['Zero', '0%', 'Most food, children\'s clothes'],
            ['Exempt', 'No VAT', 'Postage stamps, financial and property transactions'],
          ],
          note: 'Zero-rated and exempt are different. A business selling zero-rated goods can still reclaim VAT on its costs; one selling only exempt supplies cannot.',
        },
        body: ['Food is the category with the most exceptions. Basic groceries are zero-rated, but hot takeaway food, restaurant meals, confectionery, crisps and most soft drinks are standard-rated.'],
      },
      {
        h2: 'Removing VAT: divide, do not subtract',
        body: [
          'To find the price before VAT, divide by 1.2. To find the VAT inside a price that includes it, divide by 6. Taking 20% off a VAT-inclusive price gives the wrong answer, because the 20% was added to the smaller net figure.',
          'For the 5% rate the VAT inside a gross price is one twenty-first of it.',
        ],
        table: {
          headers: ['Price including VAT', 'Price before 20% VAT', 'VAT inside it', 'VAT if the rate were 5%'],
          rows: [
            ['£12', '£10.00', '£2.00', '£0.57'],
            ['£60', '£50.00', '£10.00', '£2.86'],
            ['£100', '£83.33', '£16.67', '£4.76'],
            ['£120', '£100.00', '£20.00', '£5.71'],
            ['£250', '£208.33', '£41.67', '£11.90'],
            ['£1,000', '£833.33', '£166.67', '£47.62'],
            ['£5,000', '£4,166.67', '£833.33', '£238.10'],
          ],
          note: 'On £100 including VAT, subtracting 20% gives £80, which is £3.33 short of the right answer.',
        },
      },
      {
        h2: 'When a business must register',
        body: ['GOV.UK sets two tests. You must register if your taxable turnover for the last 12 months goes over £90,000, or if you expect it to go over £90,000 in the next 30 days on its own. Taxable turnover includes zero-rated and reduced-rate sales, not only standard-rated ones. Below the threshold you can register voluntarily, which makes sense if most of your customers are VAT-registered businesses that can reclaim it.'],
      },
      {
        h2: 'The £90,000 cliff for businesses selling to the public',
        body: [
          'A plumber, hairdresser or market trader whose customers are mostly households cannot usually add 20% to their prices without losing work. If prices stay the same, VAT comes out of the business\'s own takings.',
          'A sole trader turning over £89,999 unregistered keeps all of it before costs. Registered and charging the same prices on £100,000 of takings, one sixth, £16,667, is VAT, leaving £83,333. Takings have to reach about £108,000 before the registered business is back to £89,999.',
          'Reclaiming VAT on costs narrows the gap. £10,000 of standard-rated costs, VAT included, carries £1,667 of VAT the business can recover, though a labour-heavy business has little to reclaim. The VAT Flat Rate Scheme can also help some small businesses.',
        ],
      },
    ],
    faq: [
      { q: 'What are the 3 VAT rates in the UK?', a: '20% standard rate for most goods and services, 5% reduced rate for things such as home energy and children\'s car seats, and 0% zero rate for most food and children\'s clothes.' },
      { q: 'How do I take VAT off a price?', a: 'Divide by 1.2 to get the price before VAT. The VAT is the difference, or simply the gross price divided by 6. For £120 that is £100 and £20.' },
      { q: 'What is the VAT threshold for 2026/27?', a: '£90,000 of taxable turnover in any rolling 12 months, or expected within the next 30 days.' },
      { q: 'Has UK VAT always been 20%?', a: 'No. It rose from 17.5% to 20% on 4 January 2011 and has stayed there since.' },
    ],
    related: ['how-much-capital-gains-tax-uk', 'how-to-calculate-take-home-pay-uk'],
  },

  {
    slug: 'how-compound-interest-works',
    title: 'How Does Compound Interest Work? Examples, Tables and the Cost of Fees | JoinCalc',
    h1: 'How Compound Interest Works, With the Numbers',
    description: '£200 a month at 6% grows to about £201,000 in 30 years from £72,000 paid in. Tables at 4%, 6% and 8%, the Rule of 72 checked, and why a 1% fee costs a third of that growth.',
    keywords: 'how does compound interest work, compound interest examples, how to calculate compound interest, rule of 72, compound interest monthly contributions',
    updated: 'December 2026',
    source: 'standard compound-interest formula',
    readMins: 7,
    tool: { path: '/compound', label: 'Compound Interest Calculator', cta: 'Try your own amount, rate and term' },
    intro: 'Compound interest means you earn a return on your earlier returns, not only on what you put in. In the first few years that makes little difference. Over decades it becomes most of the result.',
    sections: [
      {
        h2: 'The formula',
        body: [
          'A lump sum grows to P × (1 + r/n)^(n × t), where P is the amount, r the annual rate, n the number of times a year interest is added and t the number of years.',
          '£10,000 at 5% compounded once a year becomes £16,289 after 10 years, £26,533 after 20 and £43,219 after 30. Compounded monthly instead, the 30-year figure is £44,677. How often interest is added matters much less than the rate and the time.',
        ],
      },
      {
        h2: '£200 a month: what you pay in and what you end up with',
        body: ['Monthly contributions at the end of each month, growth compounded monthly, no fees or tax. The return is an assumption, not a forecast: cash savings have recently paid around 4%, and long-run stock market returns have been higher but with large swings.'],
        table: {
          headers: ['Years', 'Paid in', 'At 4%', 'At 6%', 'At 8%'],
          rows: [
            ['10', '£24,000', '£29,450', '£32,776', '£36,589'],
            ['20', '£48,000', '£73,355', '£92,408', '£117,804'],
            ['30', '£72,000', '£138,810', '£200,903', '£298,072'],
            ['40', '£96,000', '£236,392', '£398,298', '£698,202'],
          ],
          note: 'At 6%, growth overtakes contributions a little before year 20. At 8% over 40 years, more than 86% of the pot is growth.',
        },
      },
      {
        h2: 'What the table says',
        list: [
          'Time beats rate. Starting ten years earlier at 6% (40 years instead of 30) adds about £197,000. Getting 8% instead of 6% over 30 years adds about £97,000.',
          'The early years look disappointing. After 10 years at 6% you have only £8,776 more than you put in. Most people who give up do so here.',
          'Rates compound too. The gap between 4% and 8% is small at 10 years (£7,000) and huge at 40 (£462,000).',
        ],
      },
      {
        h2: 'The Rule of 72',
        body: ['Divide 72 by the annual rate to estimate how many years money takes to double. At 6% the rule says 12 years and the exact answer is 11.9. At 9% it says 8 and the exact answer is 8.0. It works well between about 4% and 12% and drifts outside that range.'],
      },
      {
        h2: 'Fees compound against you',
        body: [
          'A fee is a negative rate, so it compounds in exactly the same way. Take £200 a month for 30 years at a 7% return before charges. With fees of 0.2% a year, a typical low-cost index fund, you end with about £234,600. With 1% a year you end with about £200,900. The 0.8% difference costs about £33,700, close to half of everything you paid in.',
          'In the UK, investing inside a stocks and shares ISA keeps growth free of tax; the ISA allowance for 2026/27 is £20,000. Outside an ISA, gains above the £3,000 capital gains allowance and dividends above £500 can be taxed, which acts like another drag on the rate.',
        ],
      },
    ],
    faq: [
      { q: 'How much will £200 a month be worth in 30 years?', a: 'About £139,000 at 4%, £201,000 at 6% and £298,000 at 8%, before fees and tax, from £72,000 paid in.' },
      { q: 'Is monthly compounding much better than annual?', a: 'Slightly. £10,000 at 5% for 30 years is £43,219 with annual compounding and £44,677 with monthly. The rate and the number of years matter far more.' },
      { q: 'What is the Rule of 72?', a: 'A shortcut for doubling time: 72 divided by the annual rate. At 6% money doubles in about 12 years.' },
    ],
    related: ['what-is-a-fire-number', 'what-does-1000-in-your-pension-really-cost-uk'],
  },

  {
    slug: 'student-loan-repayments-explained',
    title: 'UK Student Loan Repayments: Thresholds and What You Repay in Total | JoinCalc',
    h1: 'UK Student Loan Repayments: Monthly Amounts and What You Repay in Total',
    description: 'Plan 2 repayments are 9% above £29,385. On a £50,000 loan, a graduate starting on £40,000 repays about £64,000 and still has the rest written off; one starting on £75,000 repays about £79,000 and clears it.',
    keywords: 'student loan repayment uk, plan 2 student loan threshold, how much student loan will i repay, should i overpay student loan, plan 5 repayment',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 8,
    tool: { path: '/student-loan', label: 'Student Loan Repayment Calculator', cta: 'Project your own loan' },
    intro: 'The monthly repayment is easy to work out: 9% of what you earn above your plan threshold. The more useful question is how much you will repay in total, because for most graduates on Plan 2 the answer is not the balance. It depends almost entirely on your salary, and the relationship is not the one most people expect. Middle earners repay the most.',
    sections: [
      {
        h2: 'Thresholds and rates for 2026/27',
        table: {
          headers: ['Plan', 'Threshold a year', 'You repay', 'Written off after'],
          rows: [
            ['Plan 1', '£26,900', '9% above threshold', '25 years, or age 65 for older loans'],
            ['Plan 2', '£29,385', '9% above threshold', '30 years'],
            ['Plan 4 (Scotland)', '£33,795', '9% above threshold', '30 years, or age 65 for older loans'],
            ['Plan 5', '£25,000', '9% above threshold', '40 years'],
            ['Postgraduate', '£21,000', '6% above threshold', '30 years'],
          ],
          note: 'Plan 2 is for courses in England or Wales started from September 2012 to July 2023; Plan 5 is for courses in England started from August 2023.',
        },
      },
      {
        h2: 'Monthly repayment at common salaries (Plan 2)',
        list: [
          '£30,000: about £5 a month.',
          '£35,000: about £42 a month.',
          '£40,000: about £80 a month.',
          '£50,000: about £155 a month.',
          '£60,000: about £230 a month.',
        ],
        body: ['Each figure is 9% of salary above £29,385, divided by twelve. The balance on your statement does not change the monthly amount at all.'],
      },
      {
        h2: 'What you repay in total',
        body: [
          'The table follows a £50,000 balance over the life of the loan. Salary grows 3% a year, thresholds 2% a year, and interest stays at the 2026/27 levels: on Plan 2, 4.1% at or below the lower threshold rising to 6% at £52,885 and above; on Plan 5, 4.1%. Real interest will move with inflation, so treat this as a shape, not a forecast.',
        ],
        table: {
          headers: ['Starting salary', 'Plan 2: total repaid', 'Plan 2: outcome', 'Plan 5: total repaid', 'Plan 5: outcome'],
          rows: [
            ['£25,000', '£4,000', 'Rest written off', '£34,000', 'Rest written off'],
            ['£30,000', '£21,000', 'Rest written off', '£68,000', 'Rest written off'],
            ['£35,000', '£43,000', 'Rest written off', '£102,000', 'Rest written off'],
            ['£40,000', '£64,000', 'Rest written off', '£117,000', 'Cleared in year 37'],
            ['£50,000', '£107,000', 'Rest written off', '£84,000', 'Cleared in year 24'],
            ['£60,000', '£104,000', 'Cleared in year 24', '£72,000', 'Cleared in year 17'],
            ['£75,000', '£79,000', 'Cleared in year 15', '£64,000', 'Cleared in year 12'],
          ],
        },
      },
      {
        h2: 'Why middle earners repay the most',
        body: [
          'A low earner repays little and has most of the loan written off. A high earner repays fast, so interest has less time to build, and clears it early. In between, a graduate earns enough to repay a lot every year but not enough to get ahead of the interest, and keeps paying until the write-off date. On Plan 2 the peak in this model is a starting salary around £50,000, repaying more than twice the original balance.',
          'Plan 5 moves the peak down and makes it bigger. The threshold is lower and the term is ten years longer, so a graduate starting on £35,000 to £40,000 repays over £100,000 on a £50,000 loan, more than twice what a £35,000 starter repays on Plan 2.',
        ],
      },
      {
        h2: 'Should you overpay?',
        list: [
          'If your projected outcome is "written off", every pound you overpay is a pound you would never have had to pay. On these numbers that covers most Plan 2 graduates starting below about £50,000.',
          'If you are on track to clear the loan, overpaying saves interest at the plan rate, up to 6% on Plan 2. Compare that with what the money would earn elsewhere, and keep it accessible until you are sure.',
          'Plan 5 graduates on middle incomes are the group most likely to clear the loan eventually, which makes the overpayment question closer than it is on Plan 2.',
          'The monthly repayment is not a debt in the usual sense: it does not appear on your credit file, but lenders do count it in mortgage affordability checks.',
        ],
      },
    ],
    faq: [
      { q: 'How much will I repay on a £35,000 salary?', a: 'On Plan 2, about £505 a year, or £42 a month. Over the life of a £50,000 loan with 3% pay rises, that adds up to roughly £43,000 before the rest is written off.' },
      { q: 'Will my Plan 2 loan be written off?', a: 'For most graduates, yes. In the projection above it is written off for starting salaries up to about £50,000 and repaid in full above that.' },
      { q: 'Is it worth overpaying a Plan 2 student loan?', a: 'Usually not if you are on track for a write-off, because the overpayment simply reduces the amount that would have been cancelled. It can be worth it for high earners who would clear the loan anyway.' },
    ],
    related: ['does-a-pay-rise-affect-my-student-loan-repayment', 'uk-marginal-tax-rate-by-income-2026'],
  },

  {
    slug: 'how-much-can-i-borrow-for-a-mortgage',
    title: 'How Much Can I Borrow for a Mortgage? By Salary, UK 2026 | JoinCalc',
    h1: 'How Much Can I Borrow for a Mortgage? Figures by Salary and Monthly Budget',
    description: 'On £30,000 most lenders go to £120,000 to £135,000; on £50,000, £200,000 to £225,000. Tables by salary and by monthly payment, plus what the repayment does to your take-home pay.',
    keywords: 'how much can i borrow mortgage uk, what mortgage can i afford on 30k, how much mortgage on 50k salary, what mortgage can i get for 800 a month, how much can a couple borrow mortgage',
    updated: 'December 2026',
    source: 'standard lender affordability rules',
    readMins: 7,
    tool: { path: '/mortgage', label: 'Mortgage Affordability Calculator', cta: 'Put in your own income, deposit and rate' },
    intro: 'There are two ways to answer this, and they often give different numbers. Lenders start from a multiple of your income. You might prefer to start from the monthly payment you can live with. Neither tells you what a full-size mortgage does to your monthly budget, and that is what decides whether the payments feel comfortable.',
    sections: [
      {
        h2: 'By salary: the lender view',
        body: [
          'Most UK lenders cap the loan at around 4 to 4.5 times gross annual income, after checking your outgoings and credit record. Some go higher for larger incomes or particular professions, and many go lower if you have car finance, credit card balances or childcare costs. Treat the 4.5x column as the top of the normal range, not a promise.',
          'The payment column uses 4.5x at an illustrative 4.5% over 25 years on a repayment mortgage. The last column compares it with take-home pay after income tax and National Insurance for 2026/27, with no pension or student loan deducted.',
        ],
        table: {
          headers: ['Salary', '4x income', '4.5x income', 'Monthly payment at 4.5x', 'Share of take-home pay'],
          rows: [
            ['£20,000', '£80,000', '£90,000', '£500', '33%'],
            ['£25,000', '£100,000', '£112,500', '£625', '35%'],
            ['£30,000', '£120,000', '£135,000', '£750', '36%'],
            ['£35,000', '£140,000', '£157,500', '£875', '37%'],
            ['£40,000', '£160,000', '£180,000', '£1,000', '37%'],
            ['£50,000', '£200,000', '£225,000', '£1,251', '38%'],
            ['£60,000', '£240,000', '£270,000', '£1,501', '40%'],
            ['£70,000', '£280,000', '£315,000', '£1,751', '41%'],
            ['£80,000', '£320,000', '£360,000', '£2,001', '42%'],
            ['£100,000', '£400,000', '£450,000', '£2,501', '44%'],
          ],
          note: 'The share rises with income because tax takes a bigger slice of higher salaries while the loan grows in a straight line with gross pay.',
        },
      },
      {
        h2: 'By monthly payment: the budget view',
        body: ['If you know what you can pay each month, this table shows the loan that payment supports. Figures are rounded to the nearest £1,000 and are for a repayment mortgage.'],
        table: {
          headers: ['Monthly payment', '4%, 25 years', '4%, 30 years', '5%, 25 years', '5%, 30 years'],
          rows: [
            ['£600', '£114,000', '£126,000', '£103,000', '£112,000'],
            ['£700', '£133,000', '£147,000', '£120,000', '£130,000'],
            ['£800', '£152,000', '£168,000', '£137,000', '£149,000'],
            ['£900', '£171,000', '£189,000', '£154,000', '£168,000'],
            ['£1,000', '£189,000', '£209,000', '£171,000', '£186,000'],
            ['£1,200', '£227,000', '£251,000', '£205,000', '£224,000'],
            ['£1,500', '£284,000', '£314,000', '£257,000', '£279,000'],
          ],
          note: 'Add your deposit to the loan to get the price you could pay. Stamp duty, legal fees and a survey come on top.',
        },
      },
      {
        h2: 'What the tables say when you put them together',
        list: [
          'At £800 a month you can borrow roughly £137,000 to £168,000 depending on rate and term. That is close to what a single £30,000 to £35,000 salary gets from a lender, so for most people on those incomes the lender limit and a comfortable payment line up.',
          'Above about £60,000 the lender limit starts to run ahead of comfort. A full 4.5x loan on £80,000 costs about £2,000 a month, 42% of take-home pay before any pension or student loan.',
          'One percentage point of interest matters about as much as five extra years of term. On £225,000 over 25 years the payment is £1,188 at 4%, £1,251 at 4.5%, £1,315 at 5% and £1,382 at 5.5%.',
        ],
      },
      {
        h2: 'Couples: why two incomes go further than one',
        body: [
          'Lenders usually add both incomes together and apply the multiple to the total. Two people on £35,000 and one person on £70,000 both reach £315,000 at 4.5x, and both face a payment of about £1,751 at 4.5% over 25 years.',
          'The difference is take-home pay. Two £35,000 earners each use a personal allowance and pay basic-rate tax only, so together they take home about £4,787 a month. A single £70,000 earner takes home about £4,263. The same mortgage is 37% of the couple\'s take-home pay and 41% of the single earner\'s.',
        ],
      },
      {
        h2: 'What moves the lender number',
        list: [
          'Existing debts: lenders count monthly loan and car finance payments against you, often pound for pound.',
          'Bonuses, overtime and commission: some lenders count part of these, others only basic salary.',
          'Self-employed income: usually an average of the last two or three years of accounts or tax calculations.',
          'Deposit: a larger deposit lowers the loan-to-value and normally gets a lower rate, which improves affordability, but the income multiple still caps the loan.',
          'Term: a longer term lowers the payment and can raise the maximum, at the cost of more interest in total.',
        ],
      },
    ],
    faq: [
      { q: 'How much can I borrow on a £30,000 salary?', a: 'Typically £120,000 to £135,000 at 4 to 4.5 times income, before checks on your outgoings. At 4.5% over 25 years the larger figure costs about £750 a month, around 36% of take-home pay.' },
      { q: 'What mortgage can I get for £800 a month?', a: 'About £137,000 to £168,000, depending on rate and term: £152,000 at 4% over 25 years, £137,000 at 5% over 25 years, and £168,000 at 4% over 30 years.' },
      { q: 'How much can a couple borrow?', a: 'Usually 4 to 4.5 times combined income, so two £35,000 earners could borrow around £280,000 to £315,000, subject to the lender\'s checks on both applicants.' },
      { q: 'How much can I borrow on £50,000?', a: 'Typically £200,000 to £225,000. The higher figure costs about £1,251 a month at 4.5% over 25 years, roughly 38% of take-home pay on that salary.' },
    ],
    related: ['stamp-duty-on-every-house-price-uk-2026', 'take-home-pay-on-30k-40k-50k-60k-uk-2026'],
  },

  {
    slug: 'what-is-a-fire-number',
    title: 'What Is a FIRE Number? 25x Rule, Years to Retire by Savings Rate | JoinCalc',
    h1: 'What Is a FIRE Number, and How Long Does It Take to Reach?',
    description: 'Your FIRE number is about 25 times your yearly spending. Saving 50% of take-home pay gets you there in about 17 years at a 5% real return. Full table, plus what the UK State Pension is worth in pot terms.',
    keywords: 'fire number, what is a fire number, 4 percent rule uk, how long to retire early savings rate, fire uk state pension',
    updated: 'December 2026',
    source: 'the 4% rule methodology',
    readMins: 7,
    tool: { path: '/fire', label: 'FIRE Calculator', cta: 'Work out your own FIRE number and date' },
    intro: 'FIRE stands for financial independence, retire early. Your FIRE number is the size of investment pot that could cover your spending indefinitely. The usual rule of thumb is 25 times your annual spending, which comes from a 4% withdrawal rate. The more interesting number is how long it takes to get there, and that depends on one thing more than any other: the share of your income you save.',
    sections: [
      {
        h2: 'The 25x rule and where it comes from',
        body: [
          'US research in the 1990s, usually called the Trinity study, looked at how much retirees could withdraw from a stock and bond portfolio each year, rising with inflation, without running out over 30 years. Withdrawing 4% of the starting pot survived most historical periods. Dividing by 4% is the same as multiplying by 25, so £30,000 of spending implies a £750,000 pot.',
          'Two cautions. The research covered 30-year retirements, and someone retiring at 40 needs the money for longer, so many people use 3.5% (about 29 times spending) instead. And it was based on US market history, which was unusually strong.',
        ],
      },
      {
        h2: 'Years to reach it, by savings rate',
        body: ['Starting from nothing, saving a fixed share of take-home pay, spending the rest, and investing at a real return after inflation. The target is 25 times what you spend. Because a higher savings rate both builds the pot faster and lowers the target, the effect is much stronger than it looks.'],
        table: {
          headers: ['Share of take-home pay saved', 'Years at 5% real return', 'Years at 3% real return'],
          rows: [
            ['10%', '52', '70'],
            ['20%', '37', '47'],
            ['30%', '28', '35'],
            ['40%', '22', '26'],
            ['50%', '17', '19'],
            ['60%', '13', '14'],
            ['70%', '9', '10'],
          ],
          note: 'Income level does not appear in this table at all. Two people saving half their pay reach independence in the same time whether they earn £30,000 or £150,000.',
        },
      },
      {
        h2: 'The UK State Pension shrinks the target',
        body: [
          'The full new State Pension is £241.30 a week in 2026/27, about £12,548 a year, for someone with 35 qualifying years of National Insurance. Valued with the same 25x rule, that income is worth roughly £314,000 of pot.',
          'So you need the full 25x only until State Pension age. After that, the pot only has to cover spending above the State Pension. Someone spending £25,000 a year needs £625,000 in theory, but from State Pension age only £12,452 a year has to come from savings. Plan the bridge years separately and the total required can be far lower than 25x.',
          'Keep paying in to protect it. Years spent not working can leave gaps in your National Insurance record, and voluntary contributions to fill them are often cheap compared with the pension they buy. Check your forecast on GOV.UK.',
        ],
      },
      {
        h2: 'The UK access problem',
        list: [
          'Private and workplace pensions cannot normally be drawn until 55, rising to 57 from April 2028. Money you need before then has to sit outside pensions.',
          'ISAs are the usual bridge: up to £20,000 a year, with no tax on growth or withdrawals and access at any age.',
          'Pensions still win on tax relief for money you will not touch until later, so most UK FIRE plans split saving between an ISA for the early years and a pension for after 57.',
        ],
      },
    ],
    faq: [
      { q: 'How do I calculate my FIRE number?', a: 'Multiply your expected annual spending in retirement by 25, or by about 29 if you want the safer 3.5% withdrawal rate. £30,000 a year gives £750,000 or about £857,000.' },
      { q: 'Is the 4% rule safe for early retirement?', a: 'It was tested for 30-year retirements. For 40 or 50 years many planners suggest 3 to 3.5%, or flexibility to cut spending in bad years.' },
      { q: 'Does the State Pension count towards FIRE?', a: 'Yes, from State Pension age. The full rate of about £12,548 a year is worth roughly £314,000 at 25x, so you need less saved for the years after you can claim it.' },
    ],
    related: ['how-compound-interest-works', 'what-does-1000-in-your-pension-really-cost-uk'],
  },

  {
    slug: 'how-to-pay-off-credit-card-debt-fast',
    title: 'How to Pay Off Credit Card Debt Fast: What £3,000 Costs at Each Payment | JoinCalc',
    h1: 'How to Pay Off Credit Card Debt Fast',
    description: '£3,000 on a 24% card takes over 15 years and costs about £4,900 in interest on minimum payments. At £150 a month it is gone in 26 months for £870. The table, plus when a 0% balance transfer is worth the fee.',
    keywords: 'how to pay off credit card debt fast uk, credit card minimum payment how long, pay off 3000 credit card, balance transfer worth it, credit card payoff plan',
    updated: 'December 2026',
    source: 'standard loan amortisation',
    readMins: 6,
    tool: { path: '/credit-card-payoff', label: 'Credit Card Payoff Calculator', cta: 'Put in your own balance, rate and payment' },
    intro: 'The single biggest lever on credit card debt is the monthly payment, and the minimum payment is set up to keep you paying for a very long time. On a typical balance the difference between paying the minimum and paying a fixed £150 is thirteen years.',
    sections: [
      {
        h2: '£3,000 at 24% APR: payment against time and cost',
        body: ['Interest is added monthly at a twelfth of the APR and no new spending goes on the card. The minimum payment row uses a common UK formula: the month\'s interest plus 1% of the balance, with a £25 floor. Your card\'s formula may differ; it is printed on your statement.'],
        table: {
          headers: ['Monthly payment', 'Time to clear', 'Total interest'],
          rows: [
            ['Minimum (interest + 1%)', '15 years 3 months', '£4,887'],
            ['£100 fixed', '3 years 11 months', '£1,627'],
            ['£150 fixed', '2 years 2 months', '£870'],
            ['£200 fixed', '1 year 7 months', '£602'],
            ['£300 fixed', '1 year', '£381'],
          ],
          note: 'The minimum payment starts at £90 and falls as the balance falls, which is why it takes so long. Fixing the payment at the first month\'s minimum and never letting it drop is one of the simplest fixes there is.',
        },
      },
      {
        h2: 'Moves that shorten it',
        list: [
          'Fix the payment, by Direct Debit, at an amount you can sustain. Moving from the minimum to £100 a month on this balance saves over £3,200 in interest and eleven years.',
          'Stop adding to the card while you clear it, or every month resets part of the progress.',
          'Pay the highest-rate card first if you have several. The comparison of the avalanche and snowball methods shows how much that is worth.',
          'If you are stuck paying mostly interest, your card provider has to help: under FCA rules, people in persistent debt must be offered ways to repay faster. Free debt advice is available from MoneyHelper and StepChange.',
        ],
      },
      {
        h2: 'Is a 0% balance transfer worth the fee?',
        body: [
          'Balance transfer cards typically charge a one-off fee of around 3% and then no interest for a fixed period. On £3,000 a 3% fee is £90. Clearing the £3,090 over a 24-month 0% period takes about £129 a month and costs only the fee.',
          'The same £129 a month left on the 24% card would cost about £1,000 in interest over those 24 months and still leave about £900 owing, so the transfer wins easily, as long as you clear it before the 0% period ends. If you do not, the remaining balance moves to the card\'s standard rate, which is often similar to what you left.',
        ],
      },
    ],
    faq: [
      { q: 'How long will it take to pay off £3,000 on minimum payments?', a: 'With a minimum of interest plus 1% at 24% APR, about 15 years and £4,900 of interest. Paying a fixed £150 a month clears it in 26 months for about £870.' },
      { q: 'Should I pay off my credit card or save?', a: 'Keep a small emergency buffer, then pay down card debt first. A 24% card costs far more than almost any savings account pays.' },
      { q: 'Does a balance transfer hurt my credit score?', a: 'The application leaves a hard search, which can have a small short-term effect. Clearing the debt and keeping balances low helps your file more over time.' },
    ],
    related: ['avalanche-vs-snowball-debt-payoff', 'how-compound-interest-works'],
  },

  {
    slug: 'avalanche-vs-snowball-debt-payoff',
    title: 'Avalanche vs Snowball: A Worked Example With Real Numbers | JoinCalc',
    h1: 'Avalanche vs Snowball: Which Pays Off Debt Faster?',
    description: 'On £10,000 across three debts at £500 a month, the avalanche method saves about £365 and a month. The snowball clears the first debt 13 months sooner. Here is the full comparison.',
    keywords: 'avalanche vs snowball, debt avalanche method, debt snowball method uk, which debt to pay off first, best way to pay off debt',
    updated: 'December 2026',
    source: 'standard loan amortisation',
    readMins: 5,
    tool: { path: '/credit-card-payoff', label: 'Credit Card Payoff Calculator', cta: 'Model your own payoff plan' },
    intro: 'Both methods work the same way: pay the minimum on every debt, and put everything extra on one target debt until it is gone, then move to the next. The avalanche targets the highest interest rate first. The snowball targets the smallest balance first. One saves money; the other gives you an early win. This is how big the difference actually is.',
    sections: [
      {
        h2: 'The example',
        table: {
          headers: ['Debt', 'Balance', 'APR', 'Minimum'],
          rows: [
            ['Card A', '£6,000', '23%', '£150'],
            ['Card B', '£2,500', '19%', '£60'],
            ['Personal loan', '£1,500', '9%', '£60'],
          ],
          note: 'Total £10,000. The budget is £500 a month throughout, so £230 above the minimums goes to the target debt, and each cleared debt\'s payment rolls onto the next.',
        },
      },
      {
        h2: 'The result',
        table: {
          headers: ['', 'Avalanche (highest rate first)', 'Snowball (smallest balance first)'],
          rows: [
            ['Order', 'Card A, Card B, loan', 'Loan, Card B, Card A'],
            ['First debt cleared', 'Month 19', 'Month 6'],
            ['Debt-free', 'Month 25', 'Month 26'],
            ['Total interest', '£2,167', '£2,532'],
          ],
        },
        body: ['Worked month by month with interest at a twelfth of the APR. The avalanche saves £365 and finishes a month earlier. The snowball closes the loan more than a year before the avalanche closes anything.'],
      },
      {
        h2: 'Which to choose',
        list: [
          'If you will stick to the plan whatever happens, use the avalanche. It always costs the same or less.',
          'If you have tried before and lost momentum, the snowball\'s early win may be worth the extra cost. £365 over two years is cheaper than giving up.',
          'When the smallest debt also has the highest rate, the two methods are identical.',
          'Either way, the bigger lever is the budget. In this example, raising it from £500 to £600 a month saves more interest than switching method.',
        ],
      },
    ],
    faq: [
      { q: 'Is the avalanche or snowball method better?', a: 'The avalanche saves more money because it pays off expensive debt first. The snowball gives quicker wins. In our £10,000 example the difference is £365 of interest and one month.' },
      { q: 'Should I include my mortgage or student loan?', a: 'Usually not. Both are low-rate, long-term debts, and a UK student loan is repaid as a share of income rather than as a fixed debt. These methods are for cards, overdrafts and personal loans.' },
      { q: 'What if I cannot afford the minimums?', a: 'Talk to your lenders and to a free debt adviser such as MoneyHelper or StepChange before missing payments. There are formal and informal options that a payoff method cannot replace.' },
    ],
    related: ['how-to-pay-off-credit-card-debt-fast', 'how-compound-interest-works'],
  },

  {
    slug: 'how-much-car-can-i-afford',
    title: 'How Much Car Can I Afford on My Salary? Payments and Interest Tables | JoinCalc',
    h1: 'How Much Car Can I Afford Based on My Income?',
    description: 'A £20,000 car loan costs about £396 a month over five years at 7%, and £3,761 in interest. Payment tables by loan, rate and term, and a budget by take-home pay.',
    keywords: 'how much car can i afford based on salary uk, how much car can i afford based on my income, car loan monthly payment, car finance interest cost',
    updated: 'December 2026',
    source: 'standard loan amortisation',
    readMins: 6,
    tool: { path: '/auto-loan', label: 'Auto Loan Calculator', cta: 'Work out the payment on a specific car' },
    intro: 'There is no official rule for how much to spend on a car. Lenders will usually approve more than is comfortable, because they look at whether you can make the payment, not at what else you want to do with your money. A practical approach is to start from the monthly cost you can carry, then see what loan that buys and what it costs in interest.',
    sections: [
      {
        h2: 'Monthly payment and total interest',
        body: ['Fixed-rate loan, equal monthly payments, no deposit, no balloon payment. Rates shown are illustrative: a personal loan for a borrower with a good record and dealer finance often fall somewhere between them.'],
        table: {
          headers: ['Amount borrowed', '7% over 3 years', '7% over 5 years', '11% over 5 years'],
          rows: [
            ['£10,000', '£309 a month, £1,116 interest', '£198 a month, £1,881 interest', '£217 a month, £3,045 interest'],
            ['£15,000', '£463 a month, £1,674 interest', '£297 a month, £2,821 interest', '£326 a month, £4,568 interest'],
            ['£20,000', '£618 a month, £2,232 interest', '£396 a month, £3,761 interest', '£435 a month, £6,091 interest'],
            ['£30,000', '£926 a month, £3,347 interest', '£594 a month, £5,642 interest', '£652 a month, £9,136 interest'],
          ],
          note: 'Stretching from three years to five cuts the payment by about a third but adds roughly 70% to the interest.',
        },
      },
      {
        h2: 'A budget from take-home pay',
        body: [
          'A common rule of thumb is to keep the total cost of running a car, finance plus insurance, fuel, tax and servicing, under 15 to 20% of take-home pay, and the finance payment itself under about 10%. It is a starting point, not a regulation.',
          'On a £30,000 salary, take-home pay in 2026/27 is about £2,093 a month after income tax and National Insurance. 10% is about £209 a month, which supports roughly £10,500 borrowed over five years at 7%. On £50,000, take-home is about £3,293, and 10% supports about £16,600.',
          'If the car you want needs more than that, the usual levers are a bigger deposit, a cheaper or older car, or a longer term. The longer term is the only one of the three that costs you more.',
        ],
      },
      {
        h2: 'PCP: lower payments, but you do not own it',
        list: [
          'Personal Contract Purchase keeps monthly payments low by deferring a large final "balloon" payment. If you do not pay it, you hand the car back.',
          'Compare the total amount payable, which the finance company must show you, rather than the monthly figure.',
          'Mileage limits and condition charges apply when you return the car.',
          'Hire Purchase costs more per month but you own the car at the end.',
        ],
      },
    ],
    faq: [
      { q: 'How much car can I afford on £30,000?', a: 'With finance payments at about 10% of take-home pay, roughly £209 a month, which supports around £10,500 borrowed over five years at 7%, plus any deposit.' },
      { q: 'Is a longer car loan a bad idea?', a: 'It lowers the payment but increases total interest: on £20,000 at 7%, five years costs £3,761 in interest against £2,232 over three years.' },
      { q: 'What is the monthly payment on a £20,000 car loan?', a: 'About £396 over five years at 7%, £618 over three years at 7%, or £435 over five years at 11%.' },
    ],
    related: ['how-much-can-i-borrow-for-a-mortgage', 'how-to-pay-off-credit-card-debt-fast'],
  },

  {
    slug: 'should-i-refinance-my-mortgage',
    title: 'Should I Refinance My Mortgage? Break-Even and Lifetime Cost, Worked Out | JoinCalc',
    h1: 'Should I Refinance My Mortgage?',
    description: 'On $300,000 with 25 years left, going from 7% to 6% saves $187 a month and repays $6,000 of closing costs in 32 months. Resetting to 30 years cuts the payment more but costs $17,400 extra in interest.',
    keywords: 'should i refinance my mortgage, is refinancing worth it, refinance break even, refinance 30 year vs 15 year, remortgage or product transfer',
    updated: 'December 2026',
    source: 'standard loan amortisation',
    readMins: 6,
    tool: { path: '/refinance', label: 'Mortgage Refinance Calculator', cta: 'Run your own break-even' },
    intro: 'Refinancing replaces your mortgage with a new one, usually at a lower rate. It costs money to do, so two questions decide it: how long until the monthly saving repays the costs, and whether the new loan costs less over its whole life. The second question is the one people skip. One example, worked through four ways, shows why.',
    sections: [
      {
        h2: 'The example',
        body: ['A $300,000 balance with 25 years left at 7%, a payment of $2,120 a month. Refinancing costs $6,000 in closing costs. Lifetime interest includes those costs.'],
        table: {
          headers: ['Option', 'Monthly payment', 'Interest from now, incl. costs', 'Break-even on costs'],
          rows: [
            ['Keep current loan, 7%, 25 years', '$2,120', '$336,100', '-'],
            ['Refinance to 6%, 25 years', '$1,933', '$285,900', '32 months'],
            ['Refinance to 6%, 30 years', '$1,799', '$353,500', '19 months on payment, never on total cost'],
            ['Refinance to 5.5%, 15 years', '$2,451', '$147,200', 'Payment rises; saves $189,000 of interest'],
          ],
          note: 'Rates are illustrative. A 15-year loan is usually priced below a 30-year one, which is why it is shown at 5.5%.',
        },
      },
      {
        h2: 'What the example shows',
        list: [
          'Keeping the same remaining term is the clean comparison: $187 a month less, costs repaid in 32 months, $50,000 less interest overall. If you expect to keep the loan for more than three years, it is worth doing.',
          'Resetting to 30 years makes the payment look best, $321 lower, but you pay for five extra years and the total interest is $17,400 higher than not refinancing at all.',
          'A smaller drop can still work, but slowly. From 7% to 6.5% the saving is $95 a month and $6,000 of costs takes 63 months to recover. Move house or refinance again before then and you lose money.',
          'Shortening the term is where the large savings are, if the higher payment is affordable.',
        ],
      },
      {
        h2: 'In the UK it is called remortgaging',
        body: [
          'Most UK mortgages are fixed for two to five years and then move to the lender\'s standard variable rate, so the decision usually comes around when a fix ends. The two routes are a product transfer, a new deal with your current lender, often with no fees and minimal checks, or a remortgage to another lender, which can be cheaper but involves legal work and a fresh affordability assessment.',
          'Check for early repayment charges before leaving a fixed deal early. They are commonly a few percent of the balance and can wipe out the saving on their own.',
        ],
      },
    ],
    faq: [
      { q: 'Is it worth refinancing for 1%?', a: 'Usually, if you keep the same remaining term and stay put past the break-even. In the example, 7% to 6% on $300,000 repays $6,000 of costs in 32 months.' },
      { q: 'Does refinancing restart my mortgage?', a: 'Only if you choose a new full term. Going back to 30 years lowers the payment but can raise total interest above what you would pay by not refinancing.' },
      { q: 'How do I work out the break-even?', a: 'Divide the total refinancing costs by the monthly saving. $6,000 divided by $187 is 32 months.' },
    ],
    related: ['how-much-can-i-borrow-for-a-mortgage', 'how-compound-interest-works'],
  },

  {
    slug: 'do-i-pay-tax-on-a-bonus-uk',
    title: 'Do I Pay Tax on a Bonus in the UK? What You Keep of £5,000 (2026/27) | JoinCalc',
    h1: 'Do I Pay Tax on a Bonus in the UK? What You Actually Keep',
    description: 'A bonus is taxed like salary, so how much you keep depends on where it lands: £3,600 of a £5,000 bonus at £45,000, £2,900 at £60,000, £1,900 between £100,000 and £125,140. Plus the student loan refund most people miss.',
    keywords: 'do i pay tax on a bonus uk, how much tax on a 5000 bonus, bonus tax uk 2026, is bonus taxed more, bonus student loan refund',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'Add your bonus to your salary and see the difference' },
    intro: 'Yes. There is no separate bonus tax in the UK: a bonus is earnings, taxed through PAYE with income tax, National Insurance and any student loan repayment, at the rates for the band it lands in. Two things make it feel different. The month it is paid, the payslip looks heavily taxed. And because NI and student loans are worked out month by month, the annual result is not quite the same as if the bonus had been spread over the year.',
    sections: [
      {
        h2: 'What you keep of a £5,000 bonus',
        body: ['Annual effect of a £5,000 bonus at each salary, 2026/27, standard tax code, England, Wales and Northern Ireland. Figures are worked out on the annual totals; the next section explains why the month-by-month result can be a little better.'],
        table: {
          headers: ['Base salary', 'You keep', 'You keep with a Plan 2 loan'],
          rows: [
            ['£30,000', '£3,600', '£3,150'],
            ['£45,000', '£3,600', '£3,150'],
            ['£50,000', '£2,937', '£2,487'],
            ['£60,000', '£2,900', '£2,450'],
            ['£95,000', '£2,900', '£2,450'],
            ['£100,000', '£1,900', '£1,450'],
            ['£120,000', '£1,900', '£1,450'],
          ],
          note: 'At £95,000 the bonus takes income to exactly £100,000, so none of it falls in the band where the personal allowance is withdrawn. £1 more and it would.',
        },
      },
      {
        h2: 'The bonus month: why the payslip looks wrong',
        body: [
          'Income tax under PAYE is cumulative. In the month your bonus is paid, the tax is worked out on your pay so far this year against your allowance so far, and a large month can be pushed into the 40% band for that month. On a normal cumulative tax code (one without "W1", "M1" or "X") the following months correct it, so you are not overtaxed over the year.',
          'National Insurance is not cumulative. Each month stands alone, with the 8% rate stopping at £4,189 of monthly pay and 2% above that. A big bonus month therefore pays 2% on most of the bonus even if your annual income is well under £50,270. That is why the NI on a bonus is often lower than the annual sum suggests, not higher.',
        ],
      },
      {
        h2: 'The student loan refund most people miss',
        body: [
          'Student loan repayments through payroll also work month by month. On Plan 2 the monthly threshold is about £2,449. Someone earning £24,000, £2,000 a month, who gets a £5,000 bonus in one month will have about £410 taken for their student loan that month, even though their income for the year, £29,000, is below the £29,385 annual threshold.',
          'GOV.UK says you can ask for a refund if you made repayments but your income over the whole tax year was below your plan threshold, and that income includes bonuses and overtime. It is not automatic. Keep your payslips and P60 and contact the Student Loans Company after the tax year ends.',
        ],
      },
      {
        h2: 'Keeping more of it',
        list: [
          'Bonus sacrifice: many employers let you pay some or all of a bonus straight into your pension. That part avoids income tax, employee NI and student loan repayments, and some employers add their own NI saving.',
          'Watch £100,000: between £100,000 and £125,140 you keep only 38p in the pound, 29p with a Plan 2 loan. Sacrificing the part of a bonus that falls in that band is the most valuable use of a pension.',
          'Watch £60,000 if you get Child Benefit: above that, part of the Child Benefit is clawed back, on top of 40% tax.',
          'Timing: a bonus paid on 5 April counts for one tax year and on 6 April for the next. If next year your income will be lower, later can be cheaper.',
        ],
      },
    ],
    faq: [
      { q: 'How much tax will I pay on a £5,000 bonus?', a: 'For a basic rate taxpayer, about £1,400 in income tax and NI, leaving £3,600. For a higher rate taxpayer about £2,100, leaving £2,900. Between £100,000 and £125,140, about £3,100, leaving £1,900.' },
      { q: 'Is a bonus taxed at a higher rate than salary?', a: 'No. It uses the same bands. The bonus month can look over-taxed, but on a cumulative tax code income tax corrects itself over the rest of the year.' },
      { q: 'Can I get back student loan repayments taken from a bonus?', a: 'Yes, if your total income for the tax year was below your plan threshold. You have to ask the Student Loans Company; it is not refunded automatically.' },
    ],
    related: ['uk-marginal-tax-rate-by-income-2026', 'what-does-1000-in-your-pension-really-cost-uk'],
  },

  {
    slug: 'do-i-pay-national-insurance-on-my-pension',
    title: 'Do You Pay National Insurance on Pension Income? Under 67, Retiring Early, Working On | JoinCalc',
    h1: 'Do I Pay National Insurance on My Pension?',
    description: 'No. Pension income carries no National Insurance at any age, including before State Pension age. NI only applies to earnings from work, and stops at State Pension age. Income tax still applies.',
    keywords: 'do you pay ni on pension income, do you pay national insurance on pension if under 67, ni on pension income before state pension age, are pension contributions exempt from ni',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 5,
    tool: { path: '/national-insurance', label: 'National Insurance Calculator', cta: 'Check the NI on your earnings' },
    intro: 'No. National Insurance is charged on earnings from work. Pension income is not earnings, so a workplace pension, a private pension or the State Pension has no NI taken from it, whether you are 55, 62 or 70. That is true before State Pension age as well as after. Income tax is a different matter: pension income is taxable in the normal way.',
    sections: [
      {
        h2: 'Under State Pension age and still working',
        body: [
          'If you draw a pension before State Pension age and keep a job, NI applies to the wages only. The pension sits outside it.',
          'Someone of 62 earning £30,000 who also takes £10,000 a year from a pension pays employee NI of £1,394, the same as on the salary alone. If the whole £40,000 were salary, NI would be £2,194. The pension half saves £800 a year in NI. Income tax is £5,486 either way, because tax counts both incomes together.',
        ],
      },
      {
        h2: 'When NI stops altogether',
        body: ['GOV.UK says employees stop paying Class 1 NI when they reach State Pension age, and self-employed people stop paying Class 4 from the 6 April after they reach it. From then on, wages from a job carry no employee NI either, although an employer still pays its own NI on your pay.'],
      },
      {
        h2: 'Contributions going in are a different question',
        list: [
          'Employer contributions to your pension carry no tax or NI for you.',
          'Your own contributions taken through a net pay arrangement reduce income tax, but NI is still charged on your full pay.',
          'Contributions made through salary sacrifice reduce your pay before NI is worked out, so they save NI as well as tax.',
          'Contributions to a personal pension from your take-home pay get basic-rate tax relief added by the provider but no NI saving.',
        ],
      },
      {
        h2: 'The tax side, briefly',
        list: [
          'You can usually take 25% of a pension tax-free, up to a lifetime lump sum allowance of £268,275.',
          'The rest is added to your income for the year and taxed at your normal rates, using your personal allowance first.',
          'The first flexible withdrawal is often taxed on an emergency code and can be far too high. HMRC has forms to reclaim it within the tax year (P55, P53Z or P50Z, depending on what you took), or it is corrected after the year ends.',
        ],
      },
    ],
    faq: [
      { q: 'Is a workplace pension taxed when I draw it?', a: 'Yes, for Income Tax, it is added to your taxable income and taxed at your normal rate above the personal allowance. It is just exempt from National Insurance.' },
      { q: 'Do employer pension contributions count towards NI?', a: 'Employer pension contributions are not subject to NI for either the employer or employee, which is one reason salary sacrifice into a pension is tax-efficient.' },
    ],
    related: ['how-is-national-insurance-calculated-uk', 'what-does-1000-in-your-pension-really-cost-uk'],
  },

  {
    slug: 'is-redundancy-pay-taxed-if-i-get-a-new-job',
    title: 'Is Redundancy Pay Taxed If I Start a New Job? | JoinCalc',
    h1: 'Is Redundancy Pay Taxed If I Get a New Job Straight Away?',
    description: 'No, the £30,000 tax-free redundancy allowance applies regardless of whether you start a new job immediately. Here\'s exactly how it works.',
    keywords: 'is redundancy pay taxed if i get a new job, redundancy pay new job same year, tax free redundancy allowance, redundancy pay and new employment',
    updated: 'July 2026',
    source: "HMRC & GOV.UK",
    readMins: 4,
    tool: { path: '/redundancy', label: 'Redundancy Pay Calculator', cta: 'Work out your redundancy entitlement' },
    intro: 'No, finding a new job straight away does not affect the tax treatment of your redundancy pay. The first £30,000 of a genuine redundancy payment is tax-free regardless of what you do next, including starting a new job the very next day.',
    sections: [
      {
        h2: 'The £30,000 exemption is about the payment, not your employment status',
        body: ['HMRC\'s £30,000 tax-free threshold applies to the redundancy payment itself, based on it being compensation for loss of employment, not on you remaining unemployed afterwards. Whether you are out of work for six months or start a new role on Monday, the same tax-free treatment applies to a genuine redundancy payment.'],
      },
      {
        h2: 'What this does NOT cover',
        list: [
          'Anything above £30,000 is still taxed as income at your normal rate, regardless of your new job status.',
          'Pay in lieu of notice (PILON), unpaid wages and accrued holiday pay are taxed as normal income and are separate from the £30,000 exemption.',
          'If your new job starts in the same tax year, your redundancy payment and new salary are simply both added to your income for that tax year when working out your overall Income Tax, the redundancy exemption itself does not shrink because of the new job.',
        ],
      },
      {
        h2: 'A common misconception',
        body: ['Some people believe redundancy pay becomes taxable if you are re-employed quickly, perhaps confusing it with unemployment benefit rules. There is no such rule for redundancy pay, the £30,000 exemption is a fixed feature of a genuine redundancy payment and does not depend on your subsequent employment.'],
      },
    ],
    faq: [
      { q: 'Do I have to tell HMRC I got a new job after redundancy?', a: 'Your new employer will collect tax through PAYE using your tax code as normal. You do not need to inform HMRC specifically about the redundancy payment, your employer reports it, and the £30,000 exemption is applied automatically by your former employer\'s payroll.' },
      { q: 'Does redundancy pay affect my tax code at my new job?', a: 'It can temporarily, if the redundancy payment and new salary land in the same tax month and push your income unusually high, similar to a large bonus. Any overpaid tax is generally corrected automatically over the rest of the tax year.' },
      { q: 'Is redundancy pay taxed differently if I retire instead of getting a new job?', a: 'No, the tax treatment of the £30,000 exemption is the same whether you retire, take time off, or start a new job immediately. It depends on the nature of the payment, not what you do afterwards.' },
    ],
    related: ['how-much-redundancy-pay-uk', 'how-to-calculate-take-home-pay-uk'],
  },

  {
    slug: 'how-much-can-i-earn-before-40-percent-tax-uk',
    title: 'How Much Can I Earn Before I Pay 40% Tax? £50,270 Explained (2026/27) | JoinCalc',
    h1: 'How Much Can I Earn Before I Pay 40% Tax in the UK?',
    description: '£50,270 a year, or £4,189 a month, in 2026/27. Only income above it is taxed at 40%. What it costs you, how a pension keeps you under it, and the Child Benefit charge that starts at £60,000.',
    keywords: 'how much can i earn before 40 tax, 40 percent tax threshold uk, when do you start paying 40 tax, 50270 threshold monthly, higher rate tax threshold 2026',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 6,
    tool: { path: '/salary', label: 'Salary & Take-Home Pay Calculator', cta: 'See where your own salary sits' },
    intro: 'In England, Wales and Northern Ireland the 40% higher rate starts at £50,270 of income in 2026/27, which is £4,189 a month in a steady salary. That is the £12,570 personal allowance plus the £37,700 basic rate band. Crossing it does not put your whole salary into 40%: only the part above £50,270 is taxed at the higher rate. Scotland has different bands.',
    sections: [
      {
        h2: 'The bands for 2026/27',
        table: {
          headers: ['Band', 'Income', 'Income tax', 'Employee NI'],
          rows: [
            ['Personal allowance', 'Up to £12,570', '0%', '0%'],
            ['Basic rate', '£12,570 to £50,270', '20%', '8%'],
            ['Higher rate', '£50,270 to £125,140', '40%', '2%'],
            ['Additional rate', 'Above £125,140', '45%', '2%'],
          ],
          note: 'Between £100,000 and £125,140 the personal allowance is withdrawn, which makes the real rate 62% in that range.',
        },
      },
      {
        h2: 'What crossing the line actually costs',
        body: [
          'On £55,000 the slice above £50,270 is £4,730. That slice pays 40% income tax, £1,892, where it would have paid £946 at 20%. The difference, £946 a year, is what being a higher rate taxpayer costs at this salary. National Insurance moves the other way on that slice, from 8% to 2%, which gives back £284.',
          'The next £1,000 you earn below £50,270 leaves you £720. Above it, £580.',
        ],
      },
      {
        h2: 'How a pension keeps you under it',
        body: [
          'Pension contributions taken through a net pay arrangement or salary sacrifice reduce the income that is taxed. Someone earning £55,000 who sacrifices £4,730 into a pension is taxed on £50,270, and the whole contribution escapes 40% tax and 2% NI. Their take-home pay falls by £2,743 while £4,730 goes into the pension.',
          'Relief at source pensions work differently in the payslip but end up in a similar place: the basic rate band is extended by the gross contribution, and the extra relief is claimed through Self Assessment or by contacting HMRC.',
          'A percentage contribution shifts the point at which you hit 40%. With 5% of salary going into a net pay or salary sacrifice pension, your taxed income reaches £50,270 only at a salary of about £52,900.',
        ],
      },
      {
        h2: 'The Child Benefit charge sits just above',
        body: [
          'If you or your partner get Child Benefit and one of you has adjusted net income over £60,000, GOV.UK says you repay 1% of the Child Benefit for every £200 over, and all of it from £80,000.',
          'In 2026/27 Child Benefit is £27.05 a week for the eldest child and £17.90 for each other child. For two children that is about £2,337 a year, lost over £20,000 of income, or nearly 12p of every extra pound. Add 40% tax and 2% NI and the real marginal rate between £60,000 and £80,000 is about 54% with two children and 58% with three. Pension contributions reduce adjusted net income, so they reduce this charge too.',
        ],
      },
      {
        h2: 'Why more people cross it each year',
        body: ['£50,270 has not risen with inflation since 2021/22. A pay rise that only keeps pace with prices still pushes more of your income over the line, so the share of people paying 40% keeps growing without any change in the rates. This is usually called fiscal drag.'],
      },
    ],
    faq: [
      { q: 'What is £50,270 a month?', a: '£4,189 a month before tax. A monthly salary above that, on a standard tax code, means part of each month\'s pay is taxed at 40%.' },
      { q: 'Do I pay 40% on all my income if I earn £55,000?', a: 'No. Only the £4,730 above £50,270 is taxed at 40%. The rest is taxed at 0% and 20% as before.' },
      { q: 'Can a pension contribution get me out of the 40% band?', a: 'Yes. Contributions through salary sacrifice or a net pay scheme reduce taxed income directly; relief at source contributions extend the basic rate band. Either way income tax is worked out as if your income were lower.' },
      { q: 'Is the 40% threshold the same in Scotland?', a: 'No. Scotland has its own bands and rates, with a higher rate above 40%, so this page does not apply there.' },
    ],
    related: ['uk-marginal-tax-rate-by-income-2026', 'what-does-1000-in-your-pension-really-cost-uk'],
  },

  {
    slug: 'do-i-pay-tax-on-dividends-from-my-own-company',
    title: 'Salary or Dividends From My Own Company? 2026/27 Figures | JoinCalc',
    h1: 'Do I Pay Tax on Dividends From My Own Company? Salary vs Dividends in 2026/27',
    description: 'Yes, at 10.75% or 35.75% after a £500 allowance. On £50,000 of company profit a sole director keeps about £38,900 with a £12,570 salary plus dividends, against £35,300 taking it all as salary.',
    keywords: 'do i pay tax on dividends from my own company, salary vs dividends 2026/27, director salary 12570 or 5000, limited company dividend tax, how much should i pay myself director',
    updated: 'December 2026',
    source: 'GOV.UK',
    readMins: 8,
    tool: { path: '/dividend', label: 'Dividend Income Calculator', cta: 'Work out the tax on your own dividends' },
    intro: 'Dividends from your own limited company are taxed on you personally, at dividend rates that are lower than income tax on salary, with no National Insurance. But the company has already paid Corporation Tax on the profit before it can pay a dividend, so the comparison is never just 10.75% against 20%.',
    sections: [
      {
        h2: 'The rates that apply in 2026/27',
        table: {
          headers: ['Tax', 'Rate', 'Applies to'],
          rows: [
            ['Dividend allowance', '£500 tax-free', 'Your dividends'],
            ['Dividend tax, basic rate', '10.75%', 'Dividends within the basic rate band'],
            ['Dividend tax, higher rate', '35.75%', 'Dividends above £50,270 of total income'],
            ['Dividend tax, additional rate', '39.35%', 'Dividends above £125,140'],
            ['Corporation Tax', '19% to 25%', 'Company profit; 19% up to £50,000, 25% from £250,000, marginal relief between'],
            ['Employer NI', '15%', 'Salary above £5,000 a year'],
          ],
          note: 'Employer NI threshold and the 15% rate are from GOV.UK rates and thresholds for employers 2026 to 2027. The £10,500 Employment Allowance is not available to a company whose only employee paid above the threshold is a director, so it is not used here.',
        },
      },
      {
        h2: 'What a sole director keeps',
        body: ['Profit is before any salary. Each column takes the whole profit out in the same year, with no pension contributions, no other income and no student loan. Corporation Tax uses the small profits rate and marginal relief.'],
        table: {
          headers: ['Company profit', 'All as salary', '£12,570 salary + dividends', '£5,000 salary + dividends'],
          rows: [
            ['£30,000', '£22,771', '£24,403', '£23,941'],
            ['£50,000', '£35,293', '£38,862', '£38,399'],
            ['£80,000', '£51,283', '£55,765', '£55,012'],
            ['£100,000', '£61,371', '£65,210', '£64,457'],
          ],
        },
      },
      {
        h2: 'What the table shows',
        list: [
          'A salary of £12,570 plus dividends beats taking everything as salary by £1,600 to £4,500 a year across these profits. The gap comes from National Insurance: salary carries 15% employer NI and 8% or 2% employee NI, dividends carry none.',
          'A £12,570 salary beats £5,000 by about £460 to £750, even though the higher salary triggers £1,136 of employer NI. Salary and employer NI are both deductible for Corporation Tax, and the salary is covered by your personal allowance, so the extra £7,570 reaches you with no income tax or employee NI.',
          'A £5,000 salary is also below the £6,708 lower earnings limit, so it does not earn a qualifying year for the State Pension. £12,570 does, which is another reason it is the common choice for a sole director.',
          'On £50,000 of profit the £12,570 route breaks down like this: £1,136 employer NI, £6,896 Corporation Tax, £29,399 of dividends and £3,107 of dividend tax.',
        ],
      },
      {
        h2: 'Rules you cannot skip',
        list: [
          'Dividends can only be paid out of retained profits after Corporation Tax. A dividend paid without enough profit is unlawful and can be treated as a loan or salary.',
          'Keep board minutes and a dividend voucher for each payment.',
          'Dividend income above £10,000, or any untaxed income, normally means filing a Self Assessment return.',
          'If there are two shareholders, for example a spouse, the figures change because each has their own allowance and bands. Get advice on whether the shares and the work behind them support that split.',
        ],
      },
    ],
    faq: [
      { q: 'How much tax do I pay on dividends from my own company?', a: 'Nothing on the first £500, then 10.75% within the basic rate band, 35.75% in the higher rate band and 39.35% above £125,140, in 2026/27. The company will already have paid Corporation Tax on that profit.' },
      { q: 'Should I take a £12,570 or £5,000 salary in 2026/27?', a: 'For a sole director with no Employment Allowance, our figures favour £12,570 by about £460 to £750 a year, and it counts towards the State Pension. A company that can claim the Employment Allowance has more room still.' },
      { q: 'Is it always better to take dividends than salary?', a: 'For a profitable single-director company, mostly yes, but a pension contribution from the company is often more efficient again, because it is deductible for Corporation Tax and carries no NI at all.' },
    ],
    related: ['uk-marginal-tax-rate-by-income-2026', 'how-is-national-insurance-calculated-uk'],
  },

  {
    slug: 'does-a-pay-rise-affect-my-student-loan-repayment',
    title: 'Does a Pay Rise Affect My Student Loan Repayment? | JoinCalc',
    h1: 'Does a Pay Rise Affect My Student Loan Repayment?',
    description: 'Yes, student loan repayments are 9% of income above your plan\'s threshold, so a pay rise increases your monthly repayment. See exactly how much.',
    keywords: 'does a pay rise affect my student loan, student loan repayment goes up, pay rise student loan uk, how much more do i repay student loan',
    updated: 'July 2026',
    source: "GOV.UK",
    readMins: 4,
    tool: { path: '/student-loan', label: 'Student Loan Repayment Calculator', cta: 'See your new repayment after a pay rise' },
    intro: 'Yes, because UK student loan repayments are calculated as 9% of your income above your plan\'s threshold (6% for Postgraduate loans), any pay rise that keeps you above the threshold increases your monthly repayment. The increase is smaller than you might expect, since only the amount above the threshold is used in the calculation.',
    sections: [
      {
        h2: 'How the increase is calculated',
        body: ['A pay rise adds to your income, and if you are already above your plan\'s repayment threshold, 9% (or 6% for Postgraduate loans) of the full pay rise goes toward extra repayment. For example, on Plan 2 (threshold £29,385), a £2,000 pay rise for someone already earning £35,000 adds £180 a year (£15 a month) to their repayment, not 9% of your whole new salary.'],
      },
      {
        h2: 'Repayment thresholds by plan (2026)',
        table: {
          headers: ['Plan', 'Threshold', 'Rate'],
          rows: [
            ['Plan 1', '£26,900', '9%'],
            ['Plan 2', '£29,385', '9%'],
            ['Plan 4 (Scotland)', '£33,795', '9%'],
            ['Plan 5', '£25,000', '9%'],
            ['Postgraduate', '£21,000', '6%'],
          ],
        },
      },
      {
        h2: 'What if the pay rise pushes me above the threshold for the first time?',
        list: [
          'If you were earning below the threshold and a pay rise takes you above it, you only start repaying on the amount above the threshold, not the whole salary.',
          'If you have both a Plan and a Postgraduate loan simultaneously, both repayments (9% and 6%) apply on top of each other above their respective thresholds, which can add up to 15% combined.',
          'A bonus is treated the same way as a pay rise for that pay period, it can temporarily increase that month\'s repayment.',
        ],
      },
    ],
    faq: [
      { q: 'Will my student loan repayment go up every time I get a raise?', a: 'Only if the raise keeps your income above your plan\'s threshold. If you are already above it, yes, 9% (or 6% for Postgraduate) of the extra income goes to repayment automatically through PAYE.' },
      { q: 'Can I choose to repay less after a pay rise?', a: 'No, the repayment percentage is fixed by law based on your plan and income; you cannot opt to repay less unless your income actually falls or you have finished repaying the loan.' },
      { q: 'Does overpaying my student loan voluntarily reduce future repayments?', a: 'Voluntary overpayments reduce your outstanding balance and can shorten how long you repay, but they do not change the 9%/6% rate applied to your income each month unless your balance is fully cleared.' },
    ],
    related: ['student-loan-repayments-explained', 'how-to-calculate-take-home-pay-uk'],
  },
]

export const GUIDE_SLUGS = GUIDES.map(g => g.slug)
export const getGuide = (slug) => GUIDES.find(g => g.slug === slug)
