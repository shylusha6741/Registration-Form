// import React from 'react'

// export default function ConditionalRenderingEx() {
//     let name = "";
//     if(false){
//         name="Hero";
//     } else {
//         name="zero";
//     }
//   return (
//     <div>
//       <h1>Conditional rendering</h1>
//       <h2>Name:{name}</h2>
//     </div>
//   )
// }

// import React from 'react'

// export default function ConditionalRenderingEx() {
//     if(false) {
//         return (
//             <div>
//                 <h1>Welcome To conditional rendering</h1>
//                 <h2>Condition:TRUE</h2>
//             </div>
//         );
//     }
//   return (
//     <div>
//       <h1>Welcome to conditional Rendering</h1>
//       <h2>Condition:False</h2>
//     </div>
//   )
// }


// import React from 'react';
// import TrueComp from "./TrueComp";
// import FalseComp from "./FalseComp";
// export default function ConditionalRenderingEx() {
//     let [ans,setAns]=useState(true);
//     if(true){
//         return <TrueComp/>;
//     } else{
//         return <FalseComp/>;

//     }
// }

// import React from 'react';
// import TrueComp from "./TrueComp";
// import FalseComp from "./FalseComp";
// export default function ConditionalRenderingEx() {
//     let [ans,setAns]=useState(true);
//     if(ans){
//         return (
//             <div>
//                 <TrueComp/>
//                 <button onClick={()=>setAns(false)}>Change</button>
//             </div>
//         );
//     } else{
//         return (
//             <div>
//                 <FalseComp/>
//                 <button onClick={()=>setAns(true)}>Change</button>
//             </div>
//         )

//     }
// }

// import React from 'react'

// export default function ConditionalRenderingEx() {
//     let ans=false;
//   return (
//     <div>
//       {ans ? <h1>Hello Hero</h1>:<h1>Hello zero</h1>}
//     </div>
//   )
// }


//logical And
// import React from 'react'

// export default function ConditionalRenderingEx() {
//     let ans = true;
//   return (
//     <div>
//       <h1>Conditional Rendering</h1>
//       <h2>{ans && <h1>Hero</h1>}</h2>
//     </div>
//   )
// }


//logical OR :Displaying Default values
// If the left side data has value  ( and it is true), it will be displayed and if left side value is falsy --> right side value will be displayed
import React from 'react'

export default function ConditionalRenderingEx() {
    let age="0";
  return (
    <div>
      <h1>Conditional Rendering</h1>
      <h2>{age || <h1>Age={age}</h1>}</h2>
    </div>
  );
}

