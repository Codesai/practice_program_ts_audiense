"""Generate the benchmark contour plots with NumPy and Matplotlib."""

from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np


def peaks(x, y):
    return (3 * (1 - x) ** 2 * np.exp(-x**2 - (y + 1) ** 2)
            - 10 * (x / 5 - x**3 - y**5) * np.exp(-x**2 - y**2)
            - np.exp(-(x + 1) ** 2 - y**2) / 3)


def rastrigin(x, y):
    return 20 + x**2 + y**2 - 10 * np.cos(2 * np.pi * x) - 10 * np.cos(2 * np.pi * y)


def radial(x, y):
    squared_radius = x**2 + y**2
    return squared_radius**0.25 * (1 + np.sin(50 * squared_radius**0.1) ** 2)


def plot(name, title, function, limit):
    coordinates = np.linspace(-limit, limit, 601)
    x, y = np.meshgrid(coordinates, coordinates)
    values = function(x, y)
    fig, ax = plt.subplots(figsize=(6, 5), layout="constrained")
    levels = np.linspace(values.min(), values.max(), 16)
    filled = ax.contourf(x, y, values, levels=levels, cmap="viridis")
    ax.contour(x, y, values, levels=levels, colors="black", linewidths=0.25, alpha=0.45)
    ax.set(title=title, xlabel="x", ylabel="y", aspect="equal")
    fig.colorbar(filled, ax=ax, label="Objective value")
    fig.savefig(Path(__file__).parent / name, format="svg")
    plt.close(fig)


if __name__ == "__main__":
    plot("benchmark-j1-peaks.svg", "J1 — Peaks", peaks, 3)
    plot("benchmark-j2-rastrigin.svg", "J2 — Rastrigin", rastrigin, 5.12)
    plot("benchmark-j3-radial.svg", "J3 — Oscillatory radial", radial, 10)