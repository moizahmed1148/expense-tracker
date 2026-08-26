import React, { useState } from "react";
import { db } from '../utilis/firebaseConfig.js'
import { addDoc, collection } from 'firebase/firestore';
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

const AddTransaction = () => {
  const scheme = yup.object({
    title:yup.string().required(),
    amount: yup.number().positive("Amount must be greater than 0").required("Amount is required"),
    type:yup.string().required(),
    category:yup.string().required()
  })
  const { register,
  handleSubmit,
  reset,
  formState:{errors} 
  } 
  = useForm({
  resolver:yupResolver(scheme)
  })
    
  function SubmitTransaction(data){
    console.log(data);
    AddTransactionInDb(data)
    reset();
  }

  async function AddTransactionInDb(data){
    try {
      let docRef = await addDoc(collection(db, "transactions"), data)
      console.log("successfully transaction added in db with id =>", docRef.id)
    } catch (error) {
      console.log(error);
    }
  }

    return(
        <>
          <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm space-y-5">
            <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <span>➕</span> Add Transaction
            </h2>

            <form className="space-y-4" onSubmit={handleSubmit(SubmitTransaction)}>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Title / Description
                </label>
                <input
                  type="text"
                  placeholder="e.g. Grocery Shopping, Salary"
                  {...register("title")}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                />
            {errors.title && (
            <p className="text-red-400 text-sm mt-1">
              {errors.title.message}
            </p>
          )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Amount ($)
                  </label>
                  <input
                    type="number"
                    {...register("amount",{ valueAsNumber: true })}
                    placeholder="0.00"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  />
                  {errors.amount && (
              <p className="text-red-400 text-sm mt-1">
                Amount Field is required
              </p>
            )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Type
                  </label>
                  <select
                  {...register("type")}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition">
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                        {errors.type && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.type.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Category
                </label>
                <select 
                {...register("category")}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition">
                  <option value="Food">Food & Dining</option>
                  <option value="Utilities">Bills & Utilities</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Salary">Salary / Earnings</option>
                  <option value="Other">Other</option>
                </select>
                {errors.category && (
  <p className="text-red-400 text-sm mt-1">
    {errors.category.message}
  </p>
)}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center justify-center gap-2 mt-2"
              >
                <span>Add Entry</span>
              </button>
            </form>
          </div>
        </>
    )
}

export default AddTransaction