// import React,{useState} from 'react'

// export default function MyUseStateEx() {
//     let [count,setCount]=useState(0);
//     let handleIncrement=()=>{
//         setCount(count+1)
//     };
//   return (
//     <div>
//       <h1>Count:{count}</h1>
//       <button onClick={handleIncrement}>Increment</button>
//     </div>
//   )
// }


// import React,{useState} from 'react'

// export default function MyUseStateEx() {
//   return (
//     <div>
      
//     </div>
//   )
// }



// import React from 'react'

// export default function MyUseStateEx(props) {
//   return (
//     <div>
//       <h1>Name: {props.name}</h1>
//       <button onClick={handleProp}>Change</button>
//     </div>
//   );
// }


// //storing props in state
// import React, {useState} from "react";
// function MyUseStateEx(props) {
//   let [state, setState] = useState(props.name);
//   let handleState = () => {
//     setState("FEA");
//   };
//   return (
//     <div>
//       <h1>Name:{state}</h1>
//       <button onClick={handleState}>Change</button>
//     </div>
    
//   )
// }
// export default MyUseStateEx;



// import React,{useState} from 'react'

// export default function MyUseStateEx() {
//   // let person = {
//   //   name:"Hero",
//   //   age: 21,
//   // };
//   // let [myObj] = useState(person);
//   let [myObj, setObj]=useState({name:"Hero",age:25});
//   let handleObj = () => {
//     setObj({name:"Zero",age:28});
    
//   }
//   return (
//     <div>
//       <h1>Name:{myObj.name}</h1>
//       <h2>Age:{myObj.age}</h2>
//       <button onClick={handleObj}>Change Object</button>
//     </div>
//   );
// }



// import React,{useState} from 'react'

// export default function MyUseStateEx() {
//   let [myObj, setObj]=useState({name:"Hero",age:25,course:"Backend"});
//   let handleObj = () => {
//     let newObj = {...myObj};
//     newObj.course="Frontend";
//     setObj(newObj);
    
//   }
//   return (
//     <div>
//       <h1>Name:{myObj.name}</h1>
//       <h2>Age:{myObj.age}</h2>
//       <h2>Course:{myObj.course}</h2>
//       <button onClick={handleObj}>Change Object</button>
//     </div>
//   );
// }

// import React,{useState} from 'react'

// export default function MyUseStateEx() {
//   let [myObj, setObj]=useState({name:"watch",price:2500,brand:"Titan",color:"silver"});
//   let handleObj = () => {
//     let newObj = {...myObj};
//     newObj.brand="Fossil";
//     setObj(newObj);
//     newObj.color="rosegold";
//     setObj(newObj);
//   }
//   return (
//     <div>
//       <h1>Displaying product details</h1>
//       <h2>Name:{myObj.name}</h2>
//       <h2>Price:{myObj.price}</h2>
//       <h2>Course:{myObj.brand}</h2>
//       <h2>Color:{myObj.color}</h2>
//       <button onClick={handleObj}>Change Object</button>
//     </div>
//   );
// }


//store Array in state
import React,{useState} from 'react'

export default function MyUseStateEx() {
  let [arr, setArr] = useState(["A","B","C"]);
  let handleArr=()=>{
    let newArr=[...arr]
    newArr[1]="Hero"
    setArr(newArr)
  
  }
  return (
    <div>
      <h1>Array</h1>
      <ol>
        {arr.map((cv,i)=>{
          return <li key={i}>{cv}</li>;
        })}
      </ol>
      <button onClick={handleArr}>Change Array</button>
    </div>
  );
}
