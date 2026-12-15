# Keyword plan (December 2026)

How targets are chosen: not by search volume alone, but by whether a new site
can rank. Evidence used:

- Bing Webmaster Tools, 90 days: the site already ranks around position 2-7
  on Bing for specific question searches ("how much can I earn before 40%
  tax", "do you pay NI on pension income if under 67").
- Google Search Console, 90 days: impressions come mostly from broad head
  terms ("how much can I borrow mortgage", "stamp duty calculator") at
  position 60-95, where gov.uk, MoneySavingExpert and banks hold page one.
- Google autocomplete (UK, en-GB), 2,043 suggestions collected from 292
  question seeds on 8 Dec 2026. Autocomplete proves people search a phrase;
  it does not give volume. Check volumes in Google Ads Keyword Planner.

Rule: target the question, not the head term. Each article answers one
question in its first two sentences, then adds a worked table nobody else
has.

## Covered

| Question cluster | Article |
|---|---|
| how much can I earn before 40% tax | /guides/how-much-can-i-earn-before-40-percent-tax-uk/ |
| do I pay NI on my pension / if under 67 | /guides/do-i-pay-national-insurance-on-my-pension/ |
| how much stamp duty on £X | /guides/stamp-duty-on-every-house-price-uk-2026/ |
| tax on bonus, NI calculation, marginal rates, take-home tables | existing guides |
| is marriage allowance worth it / how much does it save / backdated | /guides/is-marriage-allowance-worth-it-uk/ (8 Dec) |

## Next, in order

Publish two a week at most. A burst of new pages reads as scaled content.

| # | Question cluster (autocomplete evidence) | Angle |
|---|---|---|
| done | why is my tax code BR / 0T / so low / 1263L / wrong | One page per common code is thin; one page covering what each code does to a £30k payslip, and how to fix it |
| done | how much tax on a second job / second job calculator | BR code on job two, what it costs, when to move the allowance |
| done | do I pay tax on savings interest / ISA interest | Personal Savings Allowance by band, starting rate for savings, interest at today's rates that uses it up |
| done | do I pay tax on side hustle / Vinted / eBay / tips | £1,000 trading allowance, platform reporting to HMRC, worked examples |
| done | how is rental income taxed UK / NI on rental income | Property allowance, mortgage interest 20% credit, worked example by band |
| done | do I pay tax on redundancy / NI on redundancy pay | Already partly covered; add NI on redundancy and PILON specifically |
| done | is statutory sick pay / maternity pay / holiday pay taxed | One page: which statutory payments are taxable and NIC-able |
| done | when do I pay self assessment / payments on account | Dates and the January double payment, worked example |
| done | do I pay tax on crypto UK | CGT on disposals, £3,000 allowance, examples |
| done | how much tax when selling a house / second home | Private Residence Relief vs CGT on second homes, 60-day rule |
| done | do I pay tax on my state pension / how much tax on my pension | Full State Pension uses almost all of the personal allowance; tax on private pension on top, how it is collected |
| done | is child benefit taxable / means tested | High Income Child Benefit Charge from £60,000 to £80,000, by number of children |
| done | how much is inheritance tax on a house UK | Nil-rate band plus residence nil-rate band, tax on common house values, spouse transfer |
| done | can I claim tax back for working from home / washing uniform / glasses | Flat rate job expenses, what a claim is worth by tax band, backdating |
| done | how much can I earn before paying national insurance | Weekly and monthly thresholds, the lower earnings limit and NI credits |

Every figure in a new article must come from GOV.UK (fetch and read the page)
or from the tested calculation engine in src/lib.
