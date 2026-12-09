export function calculateBalance(startBalance, movements, account, today) {
    let balance = startBalance

    for (const movement of movements) {
        if (movement.account !== account) continue
        if (movement.date > today) continue

         if (movement.type === 'income') {
            balance = balance + movement.amount
         } else {
            balance = balance - movement.amount
         }
    }

    return balance
}

