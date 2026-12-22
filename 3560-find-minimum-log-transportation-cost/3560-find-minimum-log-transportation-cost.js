var minCuttingCost = function (log1_size, log2_size, truck_size) {
    let cost = 0

    cost += getCost(log1_size, truck_size)
    cost += getCost(log2_size, truck_size)

    return cost
};

function getCost(log_size, truck_size) {
    let cost = 0

    while (log_size > truck_size) {
        cost += truck_size * (log_size - truck_size)
        log_size = log_size - truck_size
    }

    return cost
}