import { collection , onSnapshot } from "firebase/firestore"
import { db } from "../utilis/firebaseConfig"
import { useEffect, useState } from "react"
const TotalBalance = () => {
    let [amount ,  setAmount] = useState(0)
    const totalAmount = () => {
        let unsubscribe = onSnapshot(collection(db,"transactions"),(querySnapshot) => {
            let price = 0
            querySnapshot.docs.forEach((e) => (
              price += e.data().amount  
            ))
            setAmount(price);
        })
    }
    useEffect(() => {
        totalAmount()
    },[])


    return(
        <>
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl"></div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Balance</p>
            <p className="text-3xl font-extrabold text-white mt-2">${amount}</p>
            <p className="text-xs text-slate-500 mt-2">Updated automatically</p>
          </div>
        </>
    )
}

export default TotalBalance