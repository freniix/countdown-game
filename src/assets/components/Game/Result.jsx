import { useRef, useImperativeHandle } from "react";
import styled from "styled-components";

const Dialog = styled.dialog`
  border: none;
  border-radius: 8px;
  padding: 2rem;
  background-color: #d7fcf8;

  &[open] {
    animation: slide-in-from-top 0.35s ease-out;
  }

  &::backdrop {
    background: rgba(0, 0, 0, 0.9);
  }

  & h2 {
    font-family: "Handjet", monospace;
    margin: 0 0 0.25rem 0;
    font-size: 3rem;
    text-transform: uppercase;
  }
    & .center{
    text-align: center;
    font-weight: 600;
    font-size: 1.2rem;

    }
    & progress {
  width: 100%;
  height: 1.5rem;
  margin: 0;
  accent-color: #46cebe;
}



& p {
  margin: 0.5rem 0;
  font-size: 1.2rem;
}



& p strong {
  color: #10655b;
}



& form {
  text-align: right;
}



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


`;
export default function Result({ time, timeRemaining, onReset, ref }) {
  //timerstatus if clicked before expired would be false
  const timerExpired = timeRemaining <= 0;
  const dialogRef = useRef(null);
  const score = Math.round((1-timeRemaining / (time*1000) ) *100)
  useImperativeHandle(
    ref,
    () => {
      return {
        open() {
          dialogRef.current.showModal();
        },
      };
    },
    []
  );
  return (
    <Dialog ref={dialogRef} onClose={onReset}>
      <h2>You {timerExpired ? "Lost" : "Won"}</h2>
      <p>
        Initial timer was{" "}
        <strong>
          {time} second{time <= 1 ? "" : "s"}
        </strong>
      </p>
      {timerExpired ? (
        <>
          <p style={{ color: "red" }}>
            <strong>Timer Expired!</strong>
          </p>
          
        </>
      ) : (<>
        <p>
          You stopped the timer on{" "}
          <strong>{(time - (timeRemaining / 1000)).toFixed(2)} seconds</strong>
        </p>
        <p className="center"><strong>Score: {score}</strong></p>
        <progress value={score} max="100"></progress>
        </>
      )}

      <form method="dialog" onSubmit={onReset}>
        <button>Close</button>
      </form>
    </Dialog>
  );
}

// { (((time * 1000) -timeRemaining)/1000).toFixed(2)}
