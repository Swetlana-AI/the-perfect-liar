# The Perfect Liar

**You write the rules. The machine finds the loopholes.**

[Play The Perfect Liar](https://swetlana-ai.github.io/the-perfect-liar/) · [Swetlana AI](https://swetlanaai.com/)

[![The Perfect Liar’s first puzzle. A grinning pixel devil returns an empty list when asked to sort five numbers.](preview.png)](https://swetlana-ai.github.io/the-perfect-liar/)

Ask a machine to sort five numbers and it hands you an empty list. Technically, nothing is out of order.

> “You didn’t say I couldn’t.”

## How to play

Read the machine’s answer, choose up to two extra rules, then select **Test my rules**. If the machine finds another loophole, deselect a rule and try a different combination. Each case has a hint and unlimited attempts.

Eight cases take you from sorting numbers and correcting spelling to road safety, wealth, hospital outcomes, employment, engagement and happiness. By the last case, you might want to change the question.

## How it works

The game checks your rules against a finite set of scripted counterexamples. Each counterexample lists the rules that would prevent it. The machine picks the first one still allowed. Closing a case means you blocked every example in that case. An unforeseen loophole could still exist.

The scenarios and figures are fictional. There is no live AI or formal proof checker in the browser.

## Run locally

Download [index.html](index.html) and open it in a browser. All the HTML, CSS, JavaScript and pixel art are in that file. No installation, API key or server required. Progress stays in your browser when local storage is available.

To test all 88 rule selections, level progression and restart, run `node check.cjs` from this directory. The script also checks the companion example’s arithmetic across all 65,536 pairs of unsigned bytes.

## The Rattle experiment

Inspired by [Anthropic’s Rattle](https://github.com/anthropics/rattle), the [optional companion](perfect_liar/README.md) asks for the larger of two bytes. A function that always returns 255 satisfies the requirement that its result be at least as large as both inputs. What happens when you require the answer to be one of the inputs?

The Rattle and AnTT files are experimental source. They have not been compiled or formally verified.

Made by [Swetlana AI](https://swetlanaai.com/).
