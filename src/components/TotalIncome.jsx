import { collection,onSnapshot } from "firebase/firestore"
import { db } from "../utilis/firebaseConfig"
import { useEffect, useState } from "react"
const TotalIncome = () => {
  const [income,setIncome] = useState(0);

  function calculateIncome(){
    const unsubscribe = onSnapshot(collection(db,"transactions"),(querySnapshot) => {
    let price = 0
    let data = querySnapshot.docs.filter((data) => {
        return data.data().type == "income" 
    })
    data.forEach(e => {
      price += e.data().amount
    })
    setIncome(price)
  })
  return unsubscribe
  }

  useEffect(() => {
   const unsubscribe = calculateIncome()
   return () => unsubscribe()
  },[])
    return(
        <>
         <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl"></div>
            <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Total Income
            </p>
            <p className="text-3xl font-extrabold text-emerald-400 mt-2">+${income}</p>
            <p className="text-xs text-slate-500 mt-2">3 income entries</p>
          </div>
        </>
    )
}

export default TotalIncome