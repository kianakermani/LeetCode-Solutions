function toggleLightBulbs(bulbs: number[]): number[] {
    const onBulbs = new Set<number>();

    for (const bulb of bulbs) {
        if (onBulbs.has(bulb)) {
            onBulbs.delete(bulb);
        } else {
            onBulbs.add(bulb);
        }
    }

    return Array.from(onBulbs).sort((a, b) => a - b);
}