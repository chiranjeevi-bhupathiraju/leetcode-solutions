var getIntersectionNode = function (head1, head2) {
    let l1 = getLinkedListLength(head1)
    let l2 = getLinkedListLength(head2)

    // make head1 is smaller
    if (l1 > l2) {
        [head1, head2] = [head2, head1]; // important
        [l1, l2] = [l2, l1]
    }

    let diff = l2 - l1

    // move longer list ahead by diff
    while (diff--) {
        head2 = head2.next
    }

    // skip unequals (intersection => equal)
    while (head1 !== head2) {
        head1 = head1.next
        head2 = head2.next
    }

    return head2
}

var getLinkedListLength = function (head) {
    let len = 0

    while (head) {
        len++
        head = head.next
    }

    return len
}
