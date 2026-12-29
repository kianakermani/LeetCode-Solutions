function maxProfit(n: number, edges: number[][], score: number[]): number {
    // نگهداری ماسک پیش‌نیازهای هر گره
    const prereq = new Array<number>(n).fill(0);
    for (const [u, v] of edges) {
        prereq[v] |= (1 << u);
    }

    const totalMasks = 1 << n;
    // استفاده از -Infinity برای پشتیبانی از هر مقدار امتیازی
    const dp = new Float64Array(totalMasks).fill(-Infinity);
    dp[0] = 0;

    // آرایه کمکی برای نگه‌داشتن تعداد بیت‌های ۱ (popcount)
    const popcount = new Int32Array(totalMasks);
    for (let mask = 1; mask < totalMasks; mask++) {
        popcount[mask] = popcount[mask >> 1] + (mask & 1);
    }

    for (let mask = 0; mask < totalMasks; mask++) {
        if (dp[mask] === -Infinity) continue;

        // جایگاه 1-based گره بعدی
        const pos = popcount[mask] + 1;

        for (let i = 0; i < n; i++) {
            const bit = 1 << i;
            // اگر گره i هنوز پردازش نشده و همه پیش‌نیازهایش انجام شده‌اند
            if ((mask & bit) === 0 && (prereq[i] & mask) === prereq[i]) {
                const nextMask = mask | bit;
                const newProfit = dp[mask] + score[i] * pos;
                if (newProfit > dp[nextMask]) {
                    dp[nextMask] = newProfit;
                }
            }
        }
    }

    return dp[totalMasks - 1];
}