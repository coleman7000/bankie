class Bank{

constructor(balance) {

    this.balance=balance
}


withdraw(amount) {

if(this.balance - amount<=0 ){
    console.log('no !!! you cant withdraw below your current balance')
    return
}
    this.balance -= amount
    console.log('withdrew',`$${amount}`)
    console.log({balance:this.balance})
}



deposit(amount){

    this.balance += amount 
    console.log('deposited',`$${amount}`)
    console.log({balance:this.balance})
}
}
const olaleyeChecking = new Bank(100)
console.log(olaleyeChecking.balance) 
olaleyeChecking.deposit(100)
olaleyeChecking.withdraw(100)
olaleyeChecking.deposit(50000)
olaleyeChecking.deposit(20000)
olaleyeChecking.withdraw(8000)
olaleyeChecking.withdraw(80000)
console.log(olaleyeChecking.balance) 

const depositButton = document.getElementById('deposit')
const withdrawButton = document.getElementById('withdraw')
const amountInput = (document.getElementById('amount'))
const balanceDiv=(document.getElementById('balance'))


depositButton.onclick=() =>{ 
    const amount=Number(amountInput.value)
    olaleyeChecking.deposit(Number(amountInput.value))
    balanceDiv.innerText=`Balance:${olaleyeChecking.balance}`

  
}

withdrawButton.onclick=() =>{ 
    const amount=Number(amountInput.value)
    olaleyeChecking.withdraw(Number(amountInput.value))
    balanceDiv.innerText=`Balance:${olaleyeChecking.balance}`
  

}
