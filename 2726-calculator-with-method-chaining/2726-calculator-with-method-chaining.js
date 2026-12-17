class Calculator {
    x;
    constructor(value) {
        this.x = value
    }
    getResult() {
        return this.x
    }
    add(value) {
        this.x += value
        return this
        // return this.x += value, this
    }
    subtract(value) {
        return this.x -= value, this
    }
    multiply(value) {
        return this.x *= value, this
    }
    divide(value) {
        if (!value) throw new Error("Division by zero is not allowed")
        return this.x /= value, this
    }
    power(value) {
        return this.x **= value, this
    }
}