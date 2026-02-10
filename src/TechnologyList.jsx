function TechnologyList() {
  const tecnologias = [
    { id: 1, nombre: "React" },
    { id: 2, nombre: "Node.js" },
    { id: 3, nombre: "Docker" },
    { id: 4, nombre: "GitHub" },
  ];

  return (
    <div>
      <h2>Tecnologías utilizadas</h2>
      <ul>
        {tecnologias.map((tecnologia) => (
          <li key={tecnologia.id}>{tecnologia.nombre}</li>
        ))}
      </ul>
    </div>
  );
}

export default TechnologyList;
