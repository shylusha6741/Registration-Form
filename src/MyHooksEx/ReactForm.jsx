// import React, { Component } from 'react'

// export default class ReactForm extends Component {
//     handleName = (e) => {
//         console.log(e.target.value);
//     }
//   render() {
//     return (
//         <div>
//             <h1>React Form</h1>
//             <form>
//                 <label>User Name:</label>
//                 <input type="text" onChange={this.handleName} /> <br/>
//                 <input type="submit" value="Login" />
//             </form>
//         </div>
//       <div>
        
//       </div>
//     )
//   }
// }

// import React, { Component } from 'react'

// export default class ReactForm extends Component {
//     constructor (props){
//         super(props);
//         this.state={
//             uname:"",
//         };
//     }
//     handleName = (e) => {
//         this.setState({uname: e.target.value});
//     };
//     handleSubmit=(e)=>{
//         e.preventDefault();
//         console.log("User Name:",this.state.uname);
//     };
//   render() {
//     return (
//       <div>
//         <h1>React Form</h1>
//         <form onSubmit={this.handleSubmit}>
//             <label>User Name:</label>
//             <input type="text" onChange={this.handleName}/><br/>
//             <input type="submit" value="login"/>
//         </form>
//       </div>
//     )
//   }
// }

// import React,{useState} from 'react'

// export default function ReactForm() {
//   let [uname, setName]=useState("");
//   let handleName=(e)=>{
//     setName(e.target.value);
//   };
//   let handleSubmit=(e)=>{
//     e.preventDefault();
//     console.log("UserName: ",uname);
//   };
//   return (
//     <div>
//       <h1>From Handling with Functional Component</h1>
//       <form onSubmit={handleSubmit}>
//         <label>User Name:</label>
//         <input type="text" onChange={handleName}/>
//         <br/>
//         <input type="submit" value="Login"/>

//       </form>
//     </div>
//   )
// }


// import React,{useState} from 'react'

// export default function ReactForm() {
//   let [uname, setName]=useState("");
//   let [email,setEmail]=useState("");
//   let handleName=(e)=>{
//     setName(e.target.value);
//   };
//   let handleEmail=(e)=>{
//     setEmail(e.target.value);
//   }
//   let handleSubmit=(e)=>{
//     e.preventDefault();
//     console.log("UserName: ",uname);
//     console.log("Email:",email);
//   };
//   return (
//     <div>
//       <h1>From Handling with Functional Component</h1>
//       <form onSubmit={handleSubmit}>
//         <label>User Name:</label>
//         <input type="text" onChange={handleName}/>
//         <br/>
//         <label>Email:</label>
//         <input type="email" name="email" onChange={handleEmail}/>
//         <br/>
//         <input type="submit" value="Login"/>

//       </form>
//     </div>
//   )
// }



// import React, { Component } from 'react'

// export default class ReactForm extends Component {
//     constructor (props){
//         super(props);
//         this.state={
//             uname:"",
//             email:"",
//             branch:"",
//         };
//     }
//     handleName = (e) => {
//         this.setState({uname: e.target.value});
//     };
//     handleEmail = (e) => {
//       this.setState({email: e.target.value});
//     }
//     handleBranch = (e) => {
//       this.setState({branch:e.target.value})
//     }
//     handleSubmit=(e)=>{
//         e.preventDefault();
//         console.log("User Name:",this.state.uname);
//         console.log("Email:",this.state.email);
//         console.log("branch:",this.state.branch)
//     };
//   render() {
//     return (
//       <div>
//         <h1>React class Comp</h1>
//         <form onSubmit={this.handleSubmit}>
//             <label>User Name:</label>
//             <input type="text" onChange={this.handleName}/><br/>
//             <label>Email:</label>
//             <input type="email" onChange={this.handleEmail}/><br/>
//             <label>Branch:</label>
//             <input type="branch" onChange={this.handleBranch}/> <br/>
//             <input type="submit" value="login"/>
//         </form>
//       </div>
//     )
//   }
// }


// import React, {useState} from 'react';

// export default function ReactForm() {
//     let [uname,setUname] = useState("");
//     let [submited, setSubmit] = useState("false");
//     let handleName=(e)=>{
//         setUname(e.target.value);
//     };
//     let handleSubmit=(event)=>{
//         event.preventDefault();
//         console.log("user Name:",uname);
//         setSubmit(true);
//     };
//   return (
//     <>
//       <h1>Form</h1>
//       <form onSubmit={handleSubmit}>
//         <label>UserName:</label>
//         <input type="text" onChange={handleName}/> <br />
//         <input type="submit" value="Login"/> <br/>
//       </form>
//         {submited ? (
//         <div>
//         <h1>Output:</h1>
//         <h3>UserName:{uname}</h3>
//         </div>
//     ):(
//         <h1>Please Enter Details</h1>
//     )}
//     </>
//     );
// }



// import React, {useState} from 'react';

// export default function ReactForm() {
//     let [uname,setUname] = useState("");
//     let [submited, setSubmit] = useState("false");
//     let [displayName, setDisplayName] = useState("");

//     let handleName=(e)=>{
//         setUname(e.target.value);
//     };
//     let handleSubmit=(event)=>{
//         event.preventDefault();
//         console.log("user Name:",uname);
//         setSubmit(true);
//         setDisplayName(uname);
//     };
//   return (
//     <>
//       <h1>Form</h1>
//       {submited ? <h2>Welcome {displayName}</h2>:<h2>Welcome</h2>}
//       <form onSubmit={handleSubmit}>
//         <label>UserName:</label>
//         <input type="text" onChange={handleName}/> <br />
//         {/* <input type="submit" value="Login"/> <br/> */}
//         <label>Email:</label>
//         <input type="text" onChange={handleEmail}/> <br />
//         <input type="submit" value="Login"/> <br/>

//       </form>
//         {submited ? (
//         <div>
//         <h1>Output:</h1>
//         <h3>UserName:{uname}</h3>
//         <h3>Email:{email}</h3>
//         </div>
//     ):(
//         <h1>Please Enter Details</h1>
//     )}
//     </>
//     );
// }


// import React,{useState} from 'react';

// export default function ReactForm() {
//     let [formData, setForm]=useState({uname:"",mail:""});
//     let handleName=(e)=>{
//         setForm({...formData,uname:e.target.value});
//     };
//     let handleMail=(e)=>{
//         setForm({...formData,mail:e.target.value});
//     };
//     let handleSubmit=(e)=>{
//         e.preventDefault();
//         console.log("UserName:",formData.uname);
//         console.log("Email",formData.mail);
//     };
//   return (
//     <div>
      
//     </div>
//   )
// }
