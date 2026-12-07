class Solution:
    def firstBadVersion(self, n):
        start, end = 1, n
        ans = -1

        while start <= end:
            mid = start + (end - start) // 2

            if isBadVersion(mid):
                ans = mid
                end = mid - 1
            else:
                start = mid + 1

        return ans
