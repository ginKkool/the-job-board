const Box = (props) => {
  return (
    <div className={"box " + props.className}>
      <h2>{props.title}</h2>
      <h3>
        {props.contractType} - {props.country} - {props.city}
      </h3>
    </div>
  );
};

export default Box;
