import React, { Component } from 'react'

export default class ComponentLife extends Component {
    constructor(props){
        super(props);
        this.state={
            name:"Hero",
        };
        console.log("Constructor called");
    }
  render() {
    console.log("Render Called");
    return (
      <div>
        <h1>Component Life Cycle</h1>
        <h2></h2>
      </div>
    )
  }
}
