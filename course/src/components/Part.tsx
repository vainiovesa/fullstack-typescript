import { type CoursePart } from "../types";

const assertNever = (value: never): never => {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`,
  );
};

export const Part = (props: CoursePart) => {
  switch (props.kind) {
    case "basic":
      return (
        <p>
          <b>
            {props.name} {props.exerciseCount}
          </b>
          <br />
          {props.description}
        </p>
      );
    case "group":
      return (
        <p>
          <b>
            {props.name} {props.exerciseCount}
          </b>
          <br />
          Project exercises {props.groupProjectCount}
        </p>
      );
    case "background":
      return (
        <p>
          <b>
            {props.name} {props.exerciseCount}
          </b>
          <br />
          {props.description} <br />
          {props.backgroundMaterial}
        </p>
      );
    case "special":
      return (
        <p>
          <b>
            {props.name} {props.exerciseCount}
          </b>
          <br />
          {props.description} <br />
          required skills: {props.requirements.join(", ")}
        </p>
      );
    default:
      return assertNever(props);
  }
};
