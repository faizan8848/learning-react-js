import React from "react";

function App() {
  const [openNav, setOpenNav] = React.useState(false);
  const [theme, setTheme] = React.useState("light");
  const onToggleNavBar = () => {
    setOpenNav(!openNav);
  };
  const onToggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  return (
    <div
      className={`${theme} min-h-screen dark:bg-slate-900 text-slate-900 dark:text-white`}
    >
      {/* NavBar */}
      <div className="flex items-center justify-between p-3">
        <div className="font-bold">Logo</div>
        {/* Desktop Nav */}
        <div className="hidden sm:flex gap-2">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
          <button
            className="text-xl cursor-pointer pb-4"
            onClick={onToggleTheme}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
        <button
          className="text-xl cursor-pointer sm:hidden"
          onClick={onToggleNavBar}
        >
          ☰
        </button>
      </div>
      {/* Mobile Nav */}
      {openNav && (
        <div className="flex flex-col items-center gap-2 p-3 dark:bg-slate-900 text-slate-900 dark:text-white sm:hidden">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
          <button
            className="text-xl cursor-pointer sm:hidden"
            onClick={onToggleTheme}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 dark:bg-slate-900 text-white p-6 gap-6 font-semibold text-2xl sm:text-sm">
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature One
        </div>
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Two
        </div>
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Three
        </div>
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Four
        </div>
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Five
        </div>
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-105 transition-all duration-500">
          Feature Six
        </div>
      </div>
    </div>
  );
}

export default App;
