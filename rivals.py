"""What keeps rivals careful? The model of 10Billion, https://10billion.org/research

Several rivals race for a powerful technology. The race follows a model by
Armstrong, Bostrom and Shulman (Racing to the Precipice, AI & Society, 2016).
10Billion has added a promise and checks.

  n   number of rivals
  c   skill of a rival, any number between 0 and 1 with the same chance. Only the rival knows it.
  s   how careful a rival is, between 0 and 1
  e   how bad it is to come second. With e = 1, it is as bad as a disaster.

The speed of a rival is c + 1 - s. The fastest one wins.
With the chance 1 - s of the winner, a disaster follows. Then everyone gets 0.
After a safe race, the winner gets 1 and the others get 1 - e.

Run it with: python3 rivals.py
"""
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


def caught(n, e):
    """Share of cheaters that have to be caught before the end, so that cheating does not pay off."""
    d = shortcut(n, e)
    return max(0, 1 - (e / n) / (win(d, n) * (e - d)))


def play(n, e, d, p, rounds=400000, seed=1):
    """Average result of a rival with the shortcut d if cheaters are caught with the chance p."""
    r = random.Random(seed)
    total = 0
    for _ in range(rounds):
        first = d == 0 or r.random() >= p  # a cheater that is caught leaves the race
        fast = first and r.random() + d > max(r.random() for _ in range(n - 1))
        if not fast:
            total += 1 - e
        elif r.random() >= d:
            total += 1
    return total / rounds


if __name__ == '__main__':
    for e in (1, 0.5, 0.25):
        print(f'\nComing second is {e} times as bad as a disaster')
        print('rivals   disaster without an agreement   cheaters that have to be caught   keep the promise   cheat')
        for n in (2, 3, 4, 5, 10):
            p = caught(n, e)
            print(f'{n:6}{danger(n, e):28.0%}{p:33.0%}{play(n, e, 0, p):21.3f}{play(n, e, shortcut(n, e), p):10.3f}')
