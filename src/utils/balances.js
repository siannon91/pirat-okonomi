export function getTransferTarget(movement) {
   if (movement.toAccount) return movement.toAccount
   return movement.account === 'card' ? 'cash' : 'card'
}

export function calculateBalance(startBalance, movements, account, today) {
    let balance = startBalance

    for (const movement of movements) {
      if (movement.date > today) continue

      if (movement.type === 'transfer') {
         if (movement.account === account) {
            balance = balance - movement.amount
         }
         if (getTransferTarget(movement) === account) {
            balance = balance + movement.amount
         }
         continue
      }

      if (movement.account !== account) continue

         if (movement.type === 'income') {
            balance = balance + movement.amount
         } else {
            balance = balance - movement.amount
         }
    }

    return balance
}

