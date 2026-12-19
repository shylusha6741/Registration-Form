// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App


// import React from 'react'
// import MyUseStateEx from './MyHooksEx/MyUseStateEx'
// export default function App() {
//   return (
//     <div>
//       <MyUseStateEx />
//     </div>
//   );
// }



// import React, { Component } from 'react'
// import ReactForm from './MyHooksEx/ReactForm'
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <ReactForm/>
//       </div>
//     )
//   }
// }


// import React, { Component } from 'react'
// import ConditionalRenderingEx from './MyHooksEx/ConditionalRenderingEx'
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <ConditionalRenderingEx/>
//       </div>
//     )
//   }
// }



// import React, { Component } from 'react';
// import RegistrationForm from './MyHooksEx/RegistrationForm';

// export default class App extends Component {
//   render() {
//     return (
//       <div className="forms-wrapper">
//         <RegistrationForm />
//       </div>
//     );
//   }
// }


// import React from 'react'
// import ComponentLife from './MyHooksEx/ComponentLife';

// export default function App() {
//   return (
//     <div>
//       <ComponentLife/>
//     </div>
//   )
// }

// import React, { Component } from 'react'

// export default class App extends Component {
//   constructor(props) {
//     this.state={
//       count:0,
//     };
//     console.log("Render method is called");
//   }

//   render() {
//     return (
//       <>
//         <h1>Welcome to</h1>
//       </>
//     )
//   }
// }

import React, { Component } from 'react'

export default class App extends Component {
  render() {
    constructor(props);
    this.state={
      count:0,
    };
    console.log("App Constructor is called....");
  }
  componentDidMount(){
    console.log("App Component Dis Mount is called.")
  }
  render(){
    console.log("App Render Method is called");
    return (
      <>
        <h1>Welcome Hero</h1>
        <ComponentLife/>
      </>
    )
  }
}
