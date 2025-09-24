function DessertsList(props) {
  const desserts = props.data
    .filter((dessert) => dessert.calories < 500)
    .sort((a, b) => a.calories - b.calories);
  return (
    <ul>
      {desserts.map((dessert, index) => {
        return (
          <li key={index}>
            {dessert.name} - {dessert.calories} cal
          </li>
        );
      })}
    </ul>
  );
}

export default DessertsList;
