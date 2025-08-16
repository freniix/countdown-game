import { useRef , useImperativeHandle} from "react";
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
`;
export default function Result({ timerGotExpired, time, timeRemaining, ref }) {
  //timerstatus if clicked before expired would be false
  const dialogRef = useRef(null)
  useImperativeHandle(
    ref,
    () => {
        return{

      open(){
        dialogRef.current.showModal();
        }
      }
    },
    [],
  )
  return (
    <Dialog ref={dialogRef}>
      <h2>You {timerGotExpired ? "Lost" : "Won"}</h2>
      <p>
        Initial timer was{" "}
        <strong>
          {time} second{time <= 1 ? "" : "s"}
        </strong>
      </p>
      {timerGotExpired ? (
        <p style={{ color: "red" }}><strong>Timer Expired!</strong></p>
      ) : (
        <p>
          You stopped the timer on <strong>{timeRemaining} seconds</strong>{" "}
        </p>
      )}

      <form method="dialog">
        <button>Close</button>
      </form>
    </Dialog>
  );
}
