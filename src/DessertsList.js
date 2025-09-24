function DessertsList(props) {
  const lowCalorieDesserts = props.data
    .filter((dessert) => dessert.calories < 500)
    .sort((a, b) => a.calories - b.calories)
    .map((dessert, index) => {
      return (
        <li key={index}>
          {dessert.name} - {dessert.calories} cal
        </li>
      );
    });

  return <ul> {lowCalorieDesserts} </ul>;
}

export default DessertsList;
