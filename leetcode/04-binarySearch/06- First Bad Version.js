var solution = function(isBadVersion) {
    return function(n) {
         let l = 1, r = n;
        let result = n;

        while (l <= r) {
            const mid = l + Math.floor((r - l) / 2);

            if (isBadVersion(mid)) {
                result = mid;
                r = mid - 1;
            } else {
                l = mid + 1;
            }
        }

        return result;
    };
};