"""What makes rivals keep an agreement? The model of 10Billion, https://10billion.org/research

Several rivals race for a powerful technology. The race follows a model by
Armstrong, Bostrom and Shulman (Racing to the Precipice, AI & Society, 2016).
10Billion has added an agreement and checks.

  n   number of rivals
  c   skill of a rival, any number between 0 and 1 with the same chance. No one knows it before
      the race, not even the rival itself. Only the last function, tempted, changes this.
  s   how careful a rival is, between 0 and 1
  e   how bad it is to come second. With e = 1, it is as bad as a disaster.
  p   chance that a cheater is caught before the end. Then it can no longer win. In the main case,
      it still gets as much as everyone who comes second.

The speed of a rival is c + 1 - s. The fastest one wins.
With the chance 1 - s of the winner, a disaster follows. Then everyone gets 0.
After a safe race, the winner gets 1 and the others get 1 - e.

The chart on the page shows a minimum out of 100 cheaters. So it rounds up: 8.144 per cent becomes 9.

Run it with: python3 rivals.py
"""
import math
import random


def danger(n, e):
    """Chance of a disaster if there is no agreement."""
    return 1 - min(1, 1 / (n * e))


def win(d, n):
    """Chance that a cheater wins if it takes a shortcut of size d and all others are fully careful."""
    return (1 - d ** n) / n + d


def shortcut(n, e, steps=10000):
    """The shortcut that brings a cheater the most."""
    return max((k / steps for k in range(steps + 1)), key=lambda d: win(d, n) * (e - d))


def caught(n, e, share=True):
    """Share of cheaters that have to be caught before the end, so that cheating does not pay off.
    share: a cheater that is caught gets 1 - e like everyone who comes second. If not, it gets 0."""
    d = shortcut(n, e)
    rest = 0 if share else 1 - e
    return max(0, 1 - (rest + e / n) / (rest + win(d, n) * (e - d)))


def out_of_100(p):
    """The smallest whole number of 100 cheaters that is enough."""
    return math.ceil(round(100 * p, 6))


def play(n, e, d, p, share=True, rounds=400000, seed=1):
    """Average result of a rival with the shortcut d if cheaters are caught with the chance p."""
    r = random.Random(seed)
    total = 0
    for _ in range(rounds):
        if d > 0 and r.random() < p:  # caught: it can no longer win
            total += 1 - e if share else 0
        elif r.random() + d <= max(r.random() for _ in range(n - 1)):  # another rival is faster
            total += 1 - e
        elif r.random() >= d:  # it wins and there is no disaster
            total += 1
    return total / rounds


def tempted(n, p, e=1, steps=10000):
    """Share of rivals that gain from a shortcut although cheaters are caught with the chance p.
    Here, each rival knows its own skill c before it decides. All others are fully careful."""
    total = 0
    for i in range(steps):
        c = (i + 0.5) / steps
        d = max(0, min(1 - c, ((n - 1) * e - c) / n))  # the best shortcut for this skill
        total += (1 - p) * (c + d) ** (n - 1) * (e - d) > e * c ** (n - 1)
    return total / steps


if __name__ == '__main__':
    for e in (1, 0.5, 0.25):
        print(f'\nComing second is {e} times as bad as a disaster')
        print('rivals   disaster without an agreement   cheaters to catch, in per cent   at least, out of 100   result with the agreement   result of a cheater')
        for n in (2, 3, 4, 5, 10):
            p, d = caught(n, e), shortcut(n, e)
            line = f'{n:6}{danger(n, e):32.0%}{100 * p:33.3f}{out_of_100(p):23}{play(n, e, 0, p):28.3f}'
            print(line + (f'{play(n, e, d, p):22.3f}' if d else '   no shortcut pays off, even without checks'))
    print('\nThe same if a cheater that is caught gets nothing. Coming second is half as bad as a disaster')
    print('rivals   cheaters to catch, in per cent   at least, out of 100   result with the agreement   result of a cheater')
    for n in (2, 3, 4, 5, 10):
        p, d = caught(n, 0.5, share=False), shortcut(n, 0.5)
        line = f'{n:6}{100 * p:33.3f}{out_of_100(p):23}{play(n, 0.5, 0, p, False):28.3f}'
        print(line + (f'{play(n, 0.5, d, p, False):22.3f}' if d else '   no shortcut pays off, even without checks'))
    print('\nEach rival knows its own skill. Coming second is as bad as a disaster')
    print('rivals   still gain from a shortcut if 25, 50, 75 or 90 per cent of cheaters are caught')
    for n in (2, 3, 5):
        print(f'{n:6}' + ''.join(f'{tempted(n, p):10.0%}' for p in (0.25, 0.5, 0.75, 0.9)))
