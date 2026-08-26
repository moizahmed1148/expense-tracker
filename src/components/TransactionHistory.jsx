import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from '../utilis/firebaseConfig.js';
import { useEffect, useState } from "react";


const TransactionHistory = () => {
   const [transactions,setTransactions] = useState([])
   const [filterCategory,setFilterCategory] = useState("all")
   const [deleteId,setDeleteId] = useState(null);
    
    const getTransactions = () => {
      try {
        const unsubscribe = onSnapshot(collection(db, "transactions"),(querySnapshot) => {
          const data = querySnapshot.docs.map((doc) => (
            {
              id:doc.id,
              ...doc.data()
            }
          ))
          setTransactions(data)
        })
        return unsubscribe
      } catch (error) {
        console.log(error);
      }
    }
    console.log(deleteId);
    
    const deleteTransaction = async () => {
       try {
         if(deleteId){
           await deleteDoc(doc(db,"transactions",deleteId))
          console.log("one item deleted");
         }
       } catch (error) {
        console.log(error);
       }
    }

    const FilteredTransaction = transactions.filter((data) => {
      if(filterCategory == "all"){
         return true
      }

      return data.type == filterCategory
    })

    useEffect(() => {
      const unsubscribe = getTransactions()
      return () => unsubscribe();
    },[])

    useEffect(() => {
      deleteTransaction()
    },[deleteId])
    return(
        <>
        <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>📋</span> Transaction History
              </h2>
              <select onChange={(e) => setFilterCategory(e.target.value)} className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg px-3 py-1.5 focus:outline-none">
                <option value="all">All Categories</option>
                <option value="income">Income Only</option>
                <option value="expense">Expenses Only</option>
              </select>
            </div>

            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
              
               {
                (FilteredTransaction.map((data , index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl hover:border-slate-700 transition group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center font-bold">
                    🛒
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white"> {data.title} </p>
                    <span className="text-xs text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 mt-1 inline-block">
                      {data.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-sm font-bold ${data.type == "income" ? "text-emerald-400" : "text-rose-400"}`}>{data.type == "income" ? `+$${data.amount}` : `-$${data.amount}` }</span>
                  <button onClick={() => setDeleteId(data.id)} className="text-slate-500 cursor-pointer hover:text-rose-400 transition text-sm p-1">
                    🗑️
                  </button>
                </div>
                </div>
                )))
              }

              

            </div>
          </div>
        </>
    )
}

export default TransactionHistory