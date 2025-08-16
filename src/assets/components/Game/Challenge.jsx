import { useRef, useState } from "react";
import styled from "styled-components";
import Result from "./Result";

const ChallengeWrapper = styled.div`
  width: 22rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  margin: 2rem auto;
  background: linear-gradient(#4df8df, #4df0f8);
  color: #221c18;
  box-shadow: 0 2px 8px rgba(35, 34, 34, 0.6);
  border-radius: 6px;


  & button {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  background: #12352f;
  color: #edfcfa;
  font-size: 1.2rem;
  cursor: pointer;
}

& button:hover {
  background: #051715;
}

& h2 {
  font-size: 1.5rem;
  letter-spacing: 0.1em;
  margin: 0;
  text-align: center;
  text-transform: uppercase;
  color: #221c18;
}

& .challenge-time {
  border: 1px solid #46cebe;
  border-radius: 4px;
  padding: 0.25rem 0.5rem;
  margin: 0.5rem;
}
& .active {
  animation: flash 1s infinite;
}
`

function Challenge({title, time}){
    const timer = useRef(null);
    const countDown = useRef(null);
    const timeCount = useRef(null)
    const dialogRef = useRef(null);
    const [timerRunning, setTimerRunning] = useState(false);
    const [timerExpired, setTimerExpired] = useState(false);

    function handleStart(){
        timeCount.current = 0;
        setTimerExpired(false)
        setTimerRunning(true);

        countDown.current = setInterval(() => {
            timeCount.current +=1;
        }, 1000);


        timer.current = setTimeout(()=>{
            setTimerExpired(true);
            handleStop();
        }, time*1000); 
    }

    function handleStop(){
        clearInterval(countDown.current);
        setTimerRunning(false)
        clearTimeout(timer.current);
        dialogRef.current.open();
    }
    return(
        <ChallengeWrapper>
           <Result timerGotExpired={timerExpired} time={time} timeRemaining={timeCount.current} ref={dialogRef}/>
            <h2>{title}</h2>
            <p className="challenge-time">{time} second{time<=1 ? "": "s"}</p>
            <button onClick={timerRunning? handleStop: handleStart}>{timerRunning ? "Stop" :"Start"} Timer</button>
            <p>{timerRunning ? "Timer is running" : "Timer inactive"}</p>
        </ChallengeWrapper>
    )
}

export default Challenge;