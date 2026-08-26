import { collection , onSnapshot } from "firebase/firestore";
import { db } from "../utilis/firebaseConfig";
import { useEffect, useState } from "react";
const TotalExpense = () => {
  const [expense,setExpense] = useState(0);

  const calculateExpense = () => {
    let unsubscribe = onSnapshot(collection(db,"transactions"),(querySnapshot) => {
        let price = 0
        let data = querySnapshot.docs.filter((data) => {
            return data.data().type == "expense"
        })
        data.forEach((e)=> {
          price += e.data().amount
        })
        setExpense(price)
    })
    return unsubscribe
  }
  useEffect(() => {
      let unsubscribe = calculateExpense()
      return () => unsubscribe()
  },[])
    return(
        <>
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/10 rounded-full blur-2xl"></div>
            <p className="text-xs font-semibold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400"></span> Total Expenses
            </p>
            <p className="text-3xl font-extrabold text-rose-400 mt-2">-${expense}</p>
            <p className="text-xs text-slate-500 mt-2">5 expense entries</p>
          </div>
        </>
    )
}
export default TotalExpense