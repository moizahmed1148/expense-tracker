const Header = () => {
    return(
        <>
        <header className="flex items-center justify-between border-b border-slate-800 pb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
              <span className="bg-indigo-600 text-white p-2 rounded-xl text-lg">💳</span>
              Expense Tracker
            </h1>
            <p className="text-sm text-slate-400 mt-1">Manage your personal finances and budget</p>
          </div>
        
        </header>
        </>
    )
}

export default Header