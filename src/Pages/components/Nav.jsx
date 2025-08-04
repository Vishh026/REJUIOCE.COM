import React from 'react'

const Nav = () => {
  return (
    <div className="pagecontent2 relative w-full bg-[#000000] translate-y-[-100%] ">
          {/* ✅ Sticky Transparent Navbar */}
          <nav className="px-12 py-6 pb-3 flex justify-between font-rheadline text-sm sticky top-0 z-10  ">
            <h1 className="logo ">The Growth Accelerator</h1>

            <div className="routing flex justify-between gap-40">
              <div className="routes flex gap-2">
                <h2> Home</h2>
                <h2>Work</h2>
                <h2>About</h2>
                <h2>Services</h2>
                <h2>Contact</h2>
              </div>
              <h2>Let's talk</h2>
            </div>
          </nav>
          </div>
  )
}

export default Nav