import {Component} from 'react'
import './index.css'

class StopWatch extends Component {
  state={isTimerRunning:false,mins:0,secs:0}


  start=()=>{
    this.setState({isTimerRunning:true})
    this.intervalId=setInterval(this.tick,1000)
  }
  tick=()=>{
    this.setState(prevState=>{
      if (prevState.secs>=60){
        return(
          {mins:prevState.mins+1,
           secs:0}
          )
      }
      return ({secs:prevState.secs+1})
    })
  }
  stop=()=>{
    clearInterval(this.intervalId)
    this.setState({isTimerRunning:false})
  }
  reset=()=>{
    clearInterval(this.intervalId)
    this.setState({isTimerRunning:false, mins:0, secs:0})
  }
  getStringedFormat=()=>{
    const{mins, secs}=this.state
    const rem=mins*60 + secs
    const minutes=Math.floor(rem/60)
    const seconds=Math.floor(rem%60)
    const stringedMins=minutes>9? minutes: `0${minutes}`
    const stringedSecs=seconds>9?seconds: `0${seconds}`

    return `${stringedMins}:${stringedSecs}`
  }
  render() {
     const{mins,secs,isTimerRunning}=this.state
    return (
      <div className="container">
        <h1 className="heading">StopWatch</h1>
        <div className="card">
          <div className="title-box">
            <img
              src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
              alt="stopwatch"
              className="stopwatch-icon"
            />
            <p className="para">Timer</p>
          </div>
          <h1 className="timer">{this.getStringedFormat()}</h1>
          <div className="buttons">
            <button type="button" className="btn start-btn" onClick={this.start} disabled={isTimerRunning}>
              Start
            </button>
            <button type="button" className="btn stop-btn"  onClick={this.stop}>
              Stop
            </button>
            <button type="button" className="btn reset-btn"  onClick={this.reset}>
              Reset
            </button>
          </div>
        </div>
      </div>
    )
  }
}
export default StopWatch
