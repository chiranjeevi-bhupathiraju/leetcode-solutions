class KthLargest {
    a;
    k;
    leftMaxPq = new PriorityQueue<number>((a, b) => a - b);
    rightMinPq = new PriorityQueue<number>((a, b) => b - a);

    constructor(k: number, a: number[]) {
        this.k = k
        this.a = a
        let { leftMaxPq, rightMinPq } = this

        for (let e of a) {
            rightMinPq.enqueue(e)
        }
        while (rightMinPq.size() && leftMaxPq.size() < k) {
            leftMaxPq.enqueue(rightMinPq.dequeue())
        }
        return null
    }

    add(e: number): number {
        let { leftMaxPq, rightMinPq } = this

        leftMaxPq.enqueue(e)

        if (leftMaxPq.size() > this.k) {
            rightMinPq.enqueue(leftMaxPq.dequeue())
        }

        return leftMaxPq.front()
    }
}

/**
 * Your KthLargest object will be instantiated and called as such:
 * var obj = new KthLargest(k, nums)
 * var param_1 = obj.add(val)
 */
