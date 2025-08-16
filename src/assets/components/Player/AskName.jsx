import styled from "styled-components";
const Input = styled.input`
  font: inherit;

  border: 1px solid #54a399;
  background-color: #192f2b;
  border-radius: 4px;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  padding: 0.25rem;
  color: #d1f0ec;
  &:focus{
  outline: none;
  }

`
export default function AskName({...props}){
    return(
        <Input {...props} />
    )
}