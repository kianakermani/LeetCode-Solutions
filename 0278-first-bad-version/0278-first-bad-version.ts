var solution = function(isBadVersion: any) {

    return function(n: number): number {
        let left = 1;
        let right = n;

        while (left < right) {
            // محاسبه mid به این روش از سرریز عدد (Overflow) جلوگیری می‌کند
            const mid = left + Math.floor((right - left) / 2);

            if (isBadVersion(mid)) {
                // اگر mid خراب است، یا خودش اولین نسخه خراب است یا نسخه‌ای قبل از آن
                right = mid;
            } else {
                // اگر mid سالم است، اولین نسخه خراب قطعاً بعد از آن قرار دارد
                left = mid + 1;
            }
        }

        // در پایان حلقه، left و right هر دو به اولین نسخه خراب اشاره می‌کنند
        return left;
    };
};