import React, { Component } from 'react';
import './RegistrationForm.css';

export default class ReactForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      password: '',
      gender: '',
      skills: [],
      course: '',
      city: '',
    };
  }

  handleName = (e) => {
    this.setState({ name: e.target.value });
  };

  handleEmail = (e) => {
    this.setState({ email: e.target.value });
  };

  handlePassword = (e) => {
    this.setState({ password: e.target.value });
  };

  handleGender = (e) => {
    this.setState({ gender: e.target.value });
  };

  handleSkills = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      this.setState({ skills: [...this.state.skills, value] });
    } else {
      this.setState({
        skills: this.state.skills.filter((skill) => skill !== value),
      });
    }
  };

  handleCourse = (e) => {
    this.setState({ course: e.target.value });
  };

  handleCity = (e) => {
    this.setState({ city: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    console.log('=== React Class Component ===');
    console.log('Name:', this.state.name);
    console.log('Email:', this.state.email);
    console.log('Password:', this.state.password);
    console.log('Gender:', this.state.gender);
    console.log('Skills:', this.state.skills);
    console.log('Course:', this.state.course);
    console.log('City:', this.state.city);
  };

  render() {
    return (
      <div className="form-card">
        <div className="form-header">
          <h2>Registration Form</h2>
        </div>

        <form onSubmit={this.handleSubmit}>
          <div className="form-group">
            <label className="field-label">Name:</label>
            <input
              type="text"
              placeholder="Enter your name"
              onChange={this.handleName}
              required
            />
          </div>

          <div className="form-group">
            <label className="field-label">Email:</label>
            <input
              type="email"
              placeholder="Enter your email"
              onChange={this.handleEmail}
              required
            />
          </div>

          <div className="form-group">
            <label className="field-label">Password:</label>
            <input
              type="password"
              placeholder="Enter your password"
              onChange={this.handlePassword}
              required
            />
          </div>

          <div className="form-group">
            <label className="field-label">Gender:</label>
            <div className="options-group">
              <label className="option-item">
                <input
                  type="radio"
                  name="cls-gender"
                  value="Male"
                  onChange={this.handleGender}
                  required
                />
                Male
              </label>
              <label className="option-item">
                <input
                  type="radio"
                  name="cls-gender"
                  value="Female"
                  onChange={this.handleGender}
                />
                Female
              </label>
              <label className="option-item">
                <input
                  type="radio"
                  name="cls-gender"
                  value="Other"
                  onChange={this.handleGender}
                />
                Other
              </label>
            </div>
          </div>

          <div className="form-group">
            <label className="field-label">Skills:</label>
            <div className="options-group">
              {['HTML', 'CSS', 'JavaScript', 'React', 'Python'].map((skill) => (
                <label key={skill} className="option-item">
                  <input
                    type="checkbox"
                    value={skill}
                    onChange={this.handleSkills}
                  />
                  {skill}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="field-label">Course:</label>
            <select onChange={this.handleCourse} required>
              <option value="">-- Select Course --</option>
              <option value="Full Stack Development">Full Stack Development</option>
              <option value="ReactJS">ReactJS</option>
              <option value="Python with AI">Python with AI</option>
              <option value="Java">Java</option>
            </select>
          </div>

          <div className="form-group">
            <label className="field-label">City:</label>
            <input
              type="text"
              placeholder="Enter your city"
              onChange={this.handleCity}
              required
            />
          </div>

          <input type="submit" value="Register" className="register-btn" />
        </form>
      </div>
    );
  }
}