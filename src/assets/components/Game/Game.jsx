
import styled from "styled-components";
import Challenge from "./Challenge";
const Section = styled.section`
  max-width: 50rem;
  margin: 3rem auto;
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;

`

export default function Game(){
    return(
        <Section>
            <Challenge title={"Easy"} time={1}/>
            <Challenge title={"Medium"} time={5}/>
            <Challenge title={"Hard"} time={10}/>
            <Challenge title={"Pros Only"} time={15}/>
        </Section>
    )
}