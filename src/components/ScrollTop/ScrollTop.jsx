import { useEffect, useState } from "react";
import "./ScrollTop.css";

function ScrollTop() {

    const [visible,setVisible]=useState(false);

    useEffect(()=>{
        const toggle=()=>{ setVisible(window.scrollY>400); 
        };
        window.addEventListener("scroll",toggle);
        return ()=>window.removeEventListener("scroll",toggle);
    },[]);

    return(
        
        visible && ( 
        <button className="scroll-top" onClick={()=>window.scrollTo({
            top:0,
            behavior:"smooth"
        })} > ↑ </button>
    )
)

}

export default ScrollTop;