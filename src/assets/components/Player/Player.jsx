import { useState, useRef } from "react";
import { styled } from "styled-components";
import AskName from "./AskName";
const Section = styled.section`
  text-align: center;

  & h2 {
    color: #54a399;
  }
    & h2 span{
    color: white;
    }
`;
const InputWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

   & button {
    cursor: pointer;
    background-color: #54a399;
    border: 1px solid #54a399;
    padding: 0.38rem 1rem;
    color: #061e1a;
    border-top-right-radius: 4px;
    border-bottom-right-radius: 4px;
  }

  & button:hover {
    background-color: #3c8379;
    border-color: #3c8379;
  }

`;
export default function Player() {
    const [name, setName] = useState(null);
    const inputRef = useRef(null);
    
    function handleSetName(){
        setName(inputRef.current.value);
        inputRef.current.value = "";
    }
  return (
    <Section>
      <h2>Welcome <span>{name ?? "Unknown Entity"}</span></h2>
      <InputWrapper>
        <AskName type="text" ref={inputRef}/>
        <button onClick={handleSetName}>Set Name</button>
      </InputWrapper>
    </Section>
  );
}
