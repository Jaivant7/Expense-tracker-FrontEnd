import { useEffect, useState } from "react";

const BalanceCointainer = (props) => {
    const {transactions}=props
    const [income,setIncome]=useState(0)
    const [expence,setExpence]=useState(0)
    const [balance,setBalance]=useState(0)

    useEffect(()=>{
        let inc=0
        let exp=0
        transactions.forEach((txn)=>{
            if(txn.amount < 0){
                exp+=Number(txn.amount)
            }
            else{
                inc+=Number(txn.amount)
            }
        })
        setIncome(inc)
        setExpence(exp)
        setBalance(inc+exp)
    },[transactions])

    return (
        <div className="balance-container">
            <div className="currency-item">
                <div className="title">Income</div>
                <div className="amount green">${income}</div>  
            </div>
             <div className="currency-item">
                <div className="title">Expence</div>
                <div className="amount red">${expence}</div>
            </div>
             <div className="currency-item">
                <div className="title">Balance</div>
                <div className="amount">${balance}</div>
            </div>
        </div>
    )
}

export default BalanceCointainer;