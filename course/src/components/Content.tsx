import { Part } from "./Part";
import { type CoursePart } from "../types";

interface ContentProps {
  courseParts: CoursePart[];
}

export const Content = (props: ContentProps) => {
  return props.courseParts.map((part) => (
    <div key={part.name}>
      <Part {...part} />
    </div>
  ));
};
