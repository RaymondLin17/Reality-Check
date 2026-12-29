# Reality-Check

A student comparing internship offers has two questions. How much can I save over the summer? Can I cover rent and a deposit before my first paycheck?

Reality Check is an independent Handshake student concept. The employers and cities ground the demo in familiar settings. All job offers, costs, tax rates and student details are fictional.

## Run locally

Open [index.html](index.html) in a modern browser. The app has no runtime dependencies, server, trackers, or API keys. The repository root is ready for static hosting. To run the calculation tests, use `node --test` with Node.js 20 or later.

## Try the prototype

1. Compare the three sample offers. The Seattle example pays $42 per hour and saves about $10,911. San Francisco pays $52 per hour and saves about $8,634.
2. Choose **Upfront costs**. With $3,200 on hand, the student can cover Seattle's move-in costs but falls $1,215 short in New York.
3. In **What if?**, switch New York to **Live rent-free**. Its savings increase from $8,390 to $15,740. Apply the scenario to change the comparison.
4. Edit **My profile** to adjust starting cash, obligations and the term savings goal. Changing starting cash affects move-in coverage without adding to earnings.
5. Click any offer to edit its details. Use its menu to duplicate or remove it. Compare up to three at once and keep additional offers in **Saved offers**.

## How estimates work

| Result | Calculation |
| --- | --- |
| Gross pay | Hourly wage × hours per week × weeks |
| Take-home pay | Gross pay less a single user-supplied withholding percentage |
| Savings | Take-home pay plus net stipend less living and moving expenses |
| Cash needed before payday | Rent due plus deposit, moving and living costs through payday less any advance stipend, floored at zero |
| Break-even wage | Uncovered expenses divided by paid hours and the fraction of wages retained, rounded up to a cent |
| Rent limit | The lower of the rent ceilings imposed by available move-in cash and the term savings goal, rounded down to whole dollars |

A month means four weeks. Rent is due in advance and prorated for partial periods. Living costs accrue weekly for the duration of the internship. A refundable deposit affects upfront cash only. Sharing housing halves rent and the deposit. The estimate assumes a constant wage, full deposit return and a fixed withholding rate. It does not calculate a tax return, model overtime, fetch actual rents, or guarantee cash flow after the first paycheck. Confirm pay dates, deposits, stipends and withholding with the relevant parties.

## Data and code

- `model.js` contains the example records and calculation functions.
- `app.js` manages the comparison, scenario previews, browser storage and CSV export.
- `cities.png` contains the three illustrated city panoramas. Other cities use `town.svg`.
- `budget.test.js` checks the budget model, including partial periods, zero wages and cash constraints.

Edits stay in local storage in the current browser when available. Browser privacy settings may restrict persistence for local files. The profile menu restores the original examples. This prototype does not connect to a Handshake account or transmit personal budgets.

## Personalized scores and guided demo

Choose **Quick demo** or open the app with `#demo` to play the three-part example. The tour uses a temporary sample profile. It leaves saved data untouched.

Open **My profile** to enter your available cash, savings goal, recurring costs, minimum hourly pay, weekly availability, maximum internship length and optional city. Use the live preview to compare the selected offers. Save to apply those preferences to every offer in this browser. Click any match badge for the point breakdown.

| Factor | Points | How the score works |
| --- | ---: | --- |
| Savings | 35 | Projected savings divided by the target. A zero target means breaking even. |
| Upfront cash | 30 | Available cash divided by costs due before payday. No upfront cost earns full credit. |
| Hourly pay | 15 | Offered rate divided by the desired minimum. A zero minimum earns full credit. |
| Schedule | 10 | Five points for staying within the weekly hours limit and five for fitting the available weeks. |
| Location | 10 | City names are compared without state or case. A blank preference removes the factor. |

Each fraction is capped between zero and one. Choosing a top priority doubles its weight. Earned points are divided by the available points, then rounded to a percentage. Only an offer meeting every selected target gets 100%. The score describes personal fit. It does not estimate hiring odds. The optional name is for display only.

In the demo, Jamie has $2,800 for move-in, wants to save $12,000 and prefers New York. The New York match rises from 78% to 100% when Jamie splits rent and the deposit.
