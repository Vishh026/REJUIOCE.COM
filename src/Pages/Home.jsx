import { gsap } from "gsap";
import { useRef } from 'react';

const Home = () => {
    const cursorRef = useRef(null)
    
    const handleMove = (dets) => {
        const cursor = cursorRef.current
       if (!cursor) return;
        // const rect = e.currentTarget.getBoundingClientRect()
        // const x = e.clientX - rect.left
        // const y = e.clientY - rect.top

        // cursor.style.left = `${x}px`
        // cursor.style.top = `${y}px`
        gsap.to(cursor,{
            x: dets.clientX,
            y: dets.clientY
        })  
    }
    const handleMouseEnter = () => {
        gsap.to(cursorRef.current,{
            scale:1,
           
        })
    }
    const handleMouseleave = () => {
        gsap.to(cursorRef.current,{
            scale:0,
           
        })
    }
    

  return (
    <div>
      <div className="page1 w-full h-screen relative" 
      onMouseMove={handleMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseleave}
      >
        <div ref={cursorRef} className="cursor h-24 w-24 rounded-[50%] bg-[#ed4f34] flex items-center justify-center absolute z-20"  style={{
            transform: 'translate(-50%, -50%)',
          }}>
            <h1>Play Reel</h1>
        </div>
        <video
          autoPlay
          muted
          loop
          src="/src/assets/Z2BbT5bqstJ98kk6_REJOUICE-PORTFOLIO-LOOP-PROJECTS.mp4"
          className="w-full h-screen object-cover absolute z-[2]"
        ></video>
        <div className="page-content relative h-[100vh] w-full z-40 flex justify-between text-white flex-col py-0 my-0">
            <nav className="nav flex justify-between px-10 py-8 font-nb">
                <h1>The Growth Accelerator</h1>
                <h3>Menu</h3>
            </nav>
            <h3 className="rejoye text-center text-[24vw]">
                <span>r</span><span>e</span><span>j</span><span>o</span><span>u</span><span>i</span><span>c</span><span>e</span>
            </h3>
        </div>
        
      </div>
    </div>
  );
};

export default Home;
